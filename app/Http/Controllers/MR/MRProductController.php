<?php

namespace App\Http\Controllers\MR;

use App\Enums\ProductStatus;
use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Product;
use App\Models\Setting;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class MRProductController extends Controller
{
    /**
     * Render the MR Digital Detailing & Products catalog page.
     */
    public function show(Request $request): Response
    {
        return Inertia::render('mr/Products', [
            'initialFilters' => [
                'search' => $request->query('search', ''),
                'category' => $request->query('category', 'all'),
                'dosage_form' => $request->query('dosage_form', 'all'),
            ],
        ]);
    }

    /**
     * API: List active Ciplon products for MR detailing.
     */
    public function index(Request $request): JsonResponse
    {
        $query = Product::where('status', ProductStatus::ACTIVE)
            ->with([
                'category:id,name,slug',
                'compositions:id,product_id,ingredient_name,strength,unit',
                'primaryImage',
                'images',
            ]);

        // Filter by Category
        if ($request->filled('category') && $request->query('category') !== 'all') {
            $cat = $request->query('category');
            $query->whereHas('category', function ($q) use ($cat) {
                if (is_numeric($cat)) {
                    $q->where('id', $cat);
                } else {
                    $q->where('slug', $cat);
                }
            });
        }

        // Filter by Dosage Form
        if ($request->filled('dosage_form') && $request->query('dosage_form') !== 'all') {
            $query->where('dosage_form', $request->query('dosage_form'));
        }

        // Filter by Search Query
        if ($request->filled('search')) {
            $term = trim($request->query('search'));
            $query->where(function ($q) use ($term) {
                $q->where('brand_name', 'like', "%{$term}%")
                    ->orWhere('generic_name', 'like', "%{$term}%")
                    ->orWhere('product_code', 'like', "%{$term}%")
                    ->orWhere('indications', 'like', "%{$term}%")
                    ->orWhereHas('compositions', function ($cq) use ($term) {
                        $cq->where('ingredient_name', 'like', "%{$term}%");
                    });
            });
        }

        $sortField = $request->query('sort_by', 'brand_name');
        $sortOrder = $request->query('sort_order', 'asc');
        $allowedSorts = ['brand_name', 'generic_name', 'created_at', 'dosage_form'];

        if (in_array($sortField, $allowedSorts, true)) {
            $query->orderBy($sortField, $sortOrder === 'desc' ? 'desc' : 'asc');
        } else {
            $query->orderBy('brand_name', 'asc');
        }

        $products = $query->get()->map(function (Product $product) {
            return $this->attachBackImage($product);
        });

        // Calculate metadata for MR filter pills and metrics
        $allActive = Product::where('status', ProductStatus::ACTIVE)->get();
        $categories = Category::has('products')
            ->select('id', 'name', 'slug')
            ->withCount(['products' => function ($q) {
                $q->where('status', ProductStatus::ACTIVE);
            }])
            ->get();

        $dosageForms = $allActive->pluck('dosage_form')->filter()->unique()->values()->all();

        $meta = [
            'total' => $allActive->count(),
            'filtered_total' => $products->count(),
            'categories' => $categories,
            'dosage_forms' => $dosageForms,
            'featured_count' => $allActive->where('is_featured', true)->count(),
            'corporate_slides' => $this->getCorporateIntroSlides(),
            'greeting' => $this->getGreetingConfigForUser($request->user()?->id),
        ];

        return response()->json([
            'success' => true,
            'data' => $products,
            'meta' => $meta,
        ]);
    }

    /**
     * API: Display single product detailing guide & visual aid slides.
     */
    public function showProduct(Request $request, int $id): JsonResponse
    {
        $product = Product::where('status', ProductStatus::ACTIVE)
            ->with([
                'category',
                'compositions',
                'primaryImage',
                'images',
            ])
            ->findOrFail($id);

        $this->attachBackImage($product);
        $frontImageUrl = $product->primaryImage?->url
            ?? $product->images->first()?->url
            ?? url('/images/ciplon_d.png');
        $backImageUrl = $product->back_image_url;

        $compositionBullets = $product->compositions && $product->compositions->count() > 0
            ? $product->compositions
                ->map(fn ($c) => trim("{$c->ingredient_name}: {$c->strength} {$c->unit}"))
                ->values()
                ->all()
            : array_values(array_filter([
                "Generic Salt: {$product->generic_name}",
                "Dosage Form: {$product->dosage_form}".($product->strength ? " ({$product->strength})" : ''),
                $product->pack_size ? "Packaging: {$product->pack_size}" : null,
            ]));

        // Pre-structure e-detailing visual presentation slides
        $slides = [
            [
                'slide_number' => 1,
                'title' => 'Molecule Intro & Composition',
                'subtitle' => "{$product->brand_name} • {$product->generic_name}",
                'headline' => "Next-Generation Formulation: {$product->brand_name}",
                'content' => $product->short_description
                    ?: $product->description
                    ?: "Delivers targeted therapeutic efficacy with advanced {$product->dosage_form} matrix for sustained clinical stability and bioavailability.",
                'compositions' => $product->compositions,
                'dosage_form' => $product->dosage_form,
                'strength' => $product->strength,
                'image_url' => $frontImageUrl,
                'back_image_url' => $backImageUrl,
                'bullet_points' => $compositionBullets,
                'type' => 'intro',
                'enabled' => true,
            ],
            [
                'slide_number' => 2,
                'title' => 'Clinical Indications & Pharmacology',
                'subtitle' => 'Target Patient Spectrum & Therapeutic Guidelines',
                'headline' => 'Proven Symptomatic Alleviation & Clinical Control',
                'content' => $product->indications
                    ?: 'Indicated for acute symptomatic relief and long-term clinical maintenance therapy in designated patient cohorts.',
                'directions' => $product->directions,
                'image_url' => $frontImageUrl,
                'back_image_url' => $backImageUrl,
                'bullet_points' => [
                    'High clinical response rate across diverse patient cohorts',
                    'Proven safety and hemodynamic tolerability in evaluations',
                    'Recommended first-line regimen in modern clinical management',
                ],
                'type' => 'indications',
                'enabled' => true,
            ],
            [
                'slide_number' => 3,
                'title' => 'Dosage Guidelines & Safety Profile',
                'subtitle' => 'Administration, Regimen & Patient Tolerability',
                'headline' => 'Convenient Schedule Maximizing Patient Compliance',
                'content' => $product->directions ?: 'Take as prescribed by consulting physician or healthcare specialist.',
                'precautions' => $product->precautions,
                'storage' => $product->storage,
                'prescription_type' => $product->prescription_type,
                'image_url' => $frontImageUrl,
                'back_image_url' => $backImageUrl,
                'bullet_points' => [
                    'Administration: '.($product->directions ?: 'As advised by specialist'),
                    'Consistent systemic tolerability profile',
                    $product->precautions
                        ? "Precaution: {$product->precautions}"
                        : 'Follow standard clinical monitoring guidelines',
                ],
                'type' => 'dosage_safety',
                'enabled' => true,
            ],
            [
                'slide_number' => 4,
                'title' => 'The Ciplon Competitive Edge',
                'subtitle' => 'Why Prescribe Ciplon Formulations?',
                'headline' => 'Gold-Standard Bioequivalence & Manufacturing Purity',
                'content' => 'Manufactured in world-class WHO-GMP & ISO 9001 certified facilities ensuring highest clinical consistency in every batch.',
                'image_url' => $frontImageUrl,
                'back_image_url' => $backImageUrl,
                'bullet_points' => [
                    'Higher bioavailability ensuring rapid and predictable therapeutic action',
                    'Stringent HPLC assays confirm active molecule potency in every batch',
                    'Tropical barrier packaging safeguarding stability in humid climates',
                    'Patient-friendly pricing structure supporting complete therapy adherence',
                ],
                'type' => 'competitive_edge',
                'enabled' => true,
            ],
        ];

        return response()->json([
            'success' => true,
            'data' => $product,
            'corporate_slides' => $this->getCorporateIntroSlides(),
            'greeting' => $this->getGreetingConfigForUser($request->user()?->id),
            'visual_aid_slides' => $slides,
        ]);
    }

    /**
     * API: Get corporate intro slides and shared presentation media URLs.
     */
    public function corporateSlides(Request $request): JsonResponse
    {
        return response()->json([
            'success' => true,
            'data' => $this->getCorporateIntroSlides(),
            'greeting' => $this->getGreetingConfigForUser($request->user()?->id),
        ]);
    }

    /**
     * API: Get current MR's custom greeting slide configuration.
     */
    public function getGreeting(Request $request): JsonResponse
    {
        return response()->json([
            'success' => true,
            'data' => $this->getGreetingConfigForUser($request->user()?->id),
        ]);
    }

    /**
     * API: Save current MR's custom greeting slide configuration.
     */
    public function updateGreeting(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'enabled' => ['required', 'boolean'],
            'message' => ['nullable', 'string', 'max:500'],
        ]);

        $userId = $request->user()?->id;
        $payload = [
            'enabled' => (bool) $validated['enabled'],
            'message' => (string) ($validated['message'] ?? ''),
        ];

        if ($userId) {
            Setting::set(
                key: "mr_greeting_{$userId}",
                value: $payload,
                group: 'mr_detailing',
                type: 'json',
                isPublic: false,
                description: 'Per-MR custom detailing greeting slide configuration'
            );
        }

        return response()->json([
            'success' => true,
            'message' => 'Greeting slide configuration saved.',
            'data' => array_merge($payload, [
                'logo_url' => url('/images/ciplon_logo.png'),
            ]),
        ]);
    }

    private function attachBackImage(Product $product): Product
    {
        $secondaryImage = $product->images?->get(1);
        $backUrl = $secondaryImage?->url ?: url('/images/ciplon_box_back.jpg');

        $product->setAttribute('back_image_url', $backUrl);
        $product->setAttribute('back_image', [
            'id' => $secondaryImage?->id ?? 0,
            'url' => $backUrl,
        ]);

        return $product;
    }

    private function getGreetingConfigForUser(?int $userId): array
    {
        $default = [
            'enabled' => false,
            'message' => '',
        ];

        $saved = $userId
            ? Setting::get("mr_greeting_{$userId}", $default)
            : $default;

        if (! is_array($saved)) {
            $saved = $default;
        }

        return [
            'enabled' => (bool) ($saved['enabled'] ?? false),
            'message' => (string) ($saved['message'] ?? ''),
            'logo_url' => url('/images/ciplon_logo.png'),
        ];
    }

    private function getCorporateIntroSlides(): array
    {
        return [
            [
                'slide_number' => 1,
                'title' => 'Brand Logo & Heritage',
                'subtitle' => 'Science Into Smiles',
                'headline' => 'Ciplon Pharma Private Limited',
                'type' => 'brand_intro',
                'logo_url' => url('/images/ciplon_logo.png'),
                'enabled' => true,
            ],
            [
                'slide_number' => 2,
                'title' => 'Walpar Wellness (WHO-GMP)',
                'subtitle' => 'WALPAR WELLNESS PVT. LTD.',
                'headline' => 'Leading Brands Made At This Facility',
                'type' => 'manufacturing_competitors',
                'logo_url' => url('/images/walpar_logo.png'),
                'box_image_url' => url('/images/mfg_box_walpar.jpg'),
                'image_url' => url('/images/mfg_box_walpar.jpg'),
                'badge_text' => 'Manufacturer',
                'partner_brands' => [
                    ['name' => 'Sun Pharma', 'sub' => 'Specialty Formulations'],
                    ['name' => 'Cipla', 'sub' => 'Respiratory & Critical'],
                    ['name' => 'Alkem Labs', 'sub' => 'Anti-Infectives'],
                    ['name' => 'Torrent Pharma', 'sub' => 'Cardiovascular'],
                    ['name' => 'Mankind', 'sub' => 'Primary Care'],
                    ['name' => 'Abbott', 'sub' => 'Nutritional & GI'],
                    ['name' => 'Intas Pharma', 'sub' => 'Biologics & Specialty'],
                    ['name' => 'Lupin', 'sub' => 'Complex Formulations'],
                    ['name' => 'Dr. Reddy’s', 'sub' => 'Therapeutic Lines'],
                ],
                'enabled' => true,
            ],
            [
                'slide_number' => 3,
                'title' => 'Pure & Cure (Akums Drugs)',
                'subtitle' => 'Pure & Cure Healthcare Pvt. Ltd. (Akums Group)',
                'headline' => 'Leading Brands Made By Akums',
                'type' => 'manufacturing_akums',
                'logo_url' => url('/images/akums_logo.png'),
                'box_image_url' => url('/images/mfg_box_akums.jpg'),
                'image_url' => url('/images/mfg_box_akums.jpg'),
                'badge_text' => 'Manufacturer & Parent Group',
                'partner_brands' => [
                    ['name' => 'Sun Pharma', 'sub' => 'Specialty Formulations'],
                    ['name' => 'Abbott', 'sub' => 'Global Nutritional & GI'],
                    ['name' => 'Cipla', 'sub' => 'Critical & Pulmonary Care'],
                    ['name' => 'Dr. Reddy’s', 'sub' => 'Oncology & Therapeutic'],
                    ['name' => 'Lupin', 'sub' => 'Cardiovascular Lines'],
                    ['name' => 'Mankind', 'sub' => 'Primary Therapeutic Care'],
                    ['name' => 'Glenmark', 'sub' => 'Dermatology & Respiratory'],
                    ['name' => 'Torrent Pharma', 'sub' => 'Neuro & Cardiac Lines'],
                    ['name' => 'Alkem Labs', 'sub' => 'Anti-Infective Regimens'],
                ],
                'enabled' => true,
            ],
        ];
    }
}
