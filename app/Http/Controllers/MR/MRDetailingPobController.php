<?php

namespace App\Http\Controllers\MR;

use App\Http\Controllers\Controller;
use App\Models\Doctor;
use App\Models\Gift;
use App\Models\MRSchedule;
use App\Models\Product;
use App\Models\Visit;
use Carbon\Carbon;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class MRDetailingPobController extends Controller
{
    /**
     * Render the full-screen Detailing / POB & Input (Gifts) creation page.
     */
    public function create(Request $request): Response
    {
        $userId = $request->user()->id;
        $scheduleId = $request->query('schedule_id') ? (int) $request->query('schedule_id') : null;

        $selectedDoctorId = $request->query('doctor_id') ? (string) $request->query('doctor_id') : '';

        return Inertia::render('mr/DetailingPob', [
            ...$this->getSharedProps($userId),
            'initialDoctorId' => $selectedDoctorId,
            'scheduleId' => $scheduleId,
            'todayDate' => Carbon::today()->toDateString(),
            'existingVisit' => null,
        ]);
    }

    /**
     * Render the Detailing / POB & Input edit page for an existing saved Visit.
     */
    public function edit(Request $request, Visit $visit): Response
    {
        $userId = $request->user()->id;

        if ($visit->user_id !== $userId && ! $request->user()->isAdmin()) {
            abort(403);
        }

        return Inertia::render('mr/DetailingPob', [
            ...$this->getSharedProps($visit->user_id),
            'initialDoctorId' => (string) $visit->doctor_id,
            'scheduleId' => null,
            'todayDate' => Carbon::today()->toDateString(),
            'existingVisit' => [
                'id' => $visit->id,
                'doctor_id' => $visit->doctor_id,
                'visit_date' => $visit->visit_date?->format('Y-m-d'),
                'no_pob' => (bool) $visit->no_pob,
                'no_input' => (bool) $visit->no_input,
                'detailing_items' => $visit->detailing_items ?? [],
                'input_gifts' => $visit->input_gifts ?? [],
                'remarks' => $visit->remarks ?? '',
                'next_visit_date' => $visit->next_visit_date?->format('Y-m-d') ?? '',
            ],
        ]);
    }

    /**
     * Save a new Detailing / POB & Input (Gifts) entry as a completed Visit and sync pob_orders.
     */
    public function store(Request $request): RedirectResponse
    {
        $validated = $this->validatePayload($request);
        $userId = $request->user()->id;
        $doctor = Doctor::forUser($userId)->findOrFail($validated['doctor_id']);

        [$noPob, $noInput, $detailingItems, $inputGifts, $productsDetailed, $sampleSummary] = $this->normalizeItems($validated);

        $visit = Visit::create([
            'user_id' => $userId,
            'doctor_id' => $doctor->id,
            'visit_date' => $validated['visit_date'],
            'visit_time' => now()->format('h:i A'),
            'call_type' => 'routine_detailing',
            'status' => 'completed',
            'products_detailed' => $productsDetailed,
            'samples_given' => $sampleSummary !== '' ? $sampleSummary : null,
            'detailing_items' => $detailingItems,
            'input_gifts' => $inputGifts,
            'no_pob' => $noPob,
            'no_input' => $noInput,
            'remarks' => $validated['remarks'] ?? null,
            'next_visit_date' => $validated['next_visit_date'] ?? null,
        ]);

        if (! empty($validated['schedule_id'])) {
            $schedule = MRSchedule::where('user_id', $userId)->find($validated['schedule_id']);
            if ($schedule) {
                $schedule->update([
                    'visit_id' => $visit->id,
                    'status' => 'completed',
                    'completed_at' => $schedule->completed_at ?: now(),
                    'outcome_note' => filled($schedule->outcome_note)
                        ? $schedule->outcome_note
                        : ($validated['remarks'] ?? 'Completed with Detailing / POB'),
                ]);
            }
        }

        $this->syncPobOrder($visit, $doctor, $detailingItems, $noPob, $validated['remarks'] ?? null);

        return redirect('/mr/visits?view=detailing')->with('success', 'Detailing / POB saved successfully.');
    }

    /**
     * Update an existing Detailing / POB & Input visit and sync its linked pob_orders record.
     */
    public function update(Request $request, Visit $visit): RedirectResponse
    {
        $userId = $request->user()->id;

        if ($visit->user_id !== $userId && ! $request->user()->isAdmin()) {
            abort(403);
        }

        $validated = $this->validatePayload($request);
        $doctor = Doctor::forUser($visit->user_id)->findOrFail($validated['doctor_id']);

        [$noPob, $noInput, $detailingItems, $inputGifts, $productsDetailed, $sampleSummary] = $this->normalizeItems($validated);

        $visit->update([
            'doctor_id' => $doctor->id,
            'visit_date' => $validated['visit_date'],
            'products_detailed' => $productsDetailed,
            'samples_given' => $sampleSummary !== '' ? $sampleSummary : null,
            'detailing_items' => $detailingItems,
            'input_gifts' => $inputGifts,
            'no_pob' => $noPob,
            'no_input' => $noInput,
            'remarks' => $validated['remarks'] ?? null,
            'next_visit_date' => $validated['next_visit_date'] ?? null,
        ]);

        $this->syncPobOrder($visit, $doctor, $detailingItems, $noPob, $validated['remarks'] ?? null);

        return redirect('/mr/visits?view=detailing')->with('success', 'Detailing / POB updated successfully.');
    }

    /**
     * Shared Inertia props for create/edit pages.
     *
     * @return array<string, mixed>
     */
    private function getSharedProps(int $userId): array
    {
        return [
            'doctors' => Doctor::where('user_id', $userId)
                ->where('status', 'active')
                ->select('id', 'name', 'qualification', 'specialization', 'clinic_hospital_name', 'territory', 'city', 'phone', 'tier')
                ->orderBy('name')
                ->get(),
            'products' => Product::where('status', 'active')
                ->select('id', 'brand_name', 'dosage_form', 'strength')
                ->orderBy('brand_name')
                ->get(),
            'gifts' => Gift::active()
                ->select('id', 'name', 'category', 'description')
                ->orderBy('category')
                ->orderBy('name')
                ->get(),
        ];
    }

    /**
     * Validate detailing/POB payload.
     *
     * @return array<string, mixed>
     */
    private function validatePayload(Request $request): array
    {
        return $request->validate([
            'doctor_id' => ['required', 'integer', 'exists:doctors,id'],
            'schedule_id' => ['nullable', 'integer', 'exists:mr_schedules,id'],
            'visit_date' => ['required', 'date'],
            'no_pob' => ['boolean'],
            'no_input' => ['boolean'],
            'detailing_items' => ['nullable', 'array'],
            'detailing_items.*.product_id' => ['required', 'integer', 'exists:products,id'],
            'detailing_items.*.brand_name' => ['required', 'string', 'max:255'],
            'detailing_items.*.sample_qty' => ['nullable', 'integer', 'min:0'],
            'detailing_items.*.pob_qty' => ['nullable', 'integer', 'min:0'],
            'detailing_items.*.rx_qty' => ['nullable', 'integer', 'min:0'],
            'input_gifts' => ['nullable', 'array'],
            'input_gifts.*.gift_id' => ['required', 'integer', 'exists:gifts,id'],
            'input_gifts.*.name' => ['required', 'string', 'max:255'],
            'input_gifts.*.category' => ['nullable', 'string', 'max:100'],
            'input_gifts.*.qty' => ['required', 'integer', 'min:1'],
            'remarks' => ['nullable', 'string', 'max:1000'],
            'next_visit_date' => ['nullable', 'date'],
        ]);
    }

    /**
     * Normalize detailing medicine items and gift items.
     *
     * @param  array<string, mixed>  $validated
     * @return array{0: bool, 1: bool, 2: array<int, array<string, mixed>>, 3: array<int, array<string, mixed>>, 4: array<int, string>, 5: string}
     */
    private function normalizeItems(array $validated): array
    {
        $noPob = (bool) ($validated['no_pob'] ?? false);
        $noInput = (bool) ($validated['no_input'] ?? false);

        $detailingItems = $noPob ? [] : array_values(array_map(fn (array $item) => [
            'product_id' => (int) $item['product_id'],
            'brand_name' => (string) $item['brand_name'],
            'sample_qty' => (int) ($item['sample_qty'] ?? 0),
            'pob_qty' => (int) ($item['pob_qty'] ?? 0),
            'rx_qty' => (int) ($item['rx_qty'] ?? 0),
        ], $validated['detailing_items'] ?? []));

        $inputGifts = $noInput ? [] : array_values(array_map(fn (array $item) => [
            'gift_id' => (int) $item['gift_id'],
            'name' => (string) $item['name'],
            'category' => (string) ($item['category'] ?? 'Others'),
            'qty' => (int) ($item['qty'] ?? 1),
        ], $validated['input_gifts'] ?? []));

        $productsDetailed = array_values(array_unique(array_column($detailingItems, 'brand_name')));

        $sampleSummary = collect($detailingItems)
            ->filter(fn (array $item) => $item['sample_qty'] > 0)
            ->map(fn (array $item) => "{$item['brand_name']} ({$item['sample_qty']})")
            ->implode(', ');

        return [$noPob, $noInput, $detailingItems, $inputGifts, $productsDetailed, $sampleSummary];
    }

    /**
     * Create, update, or remove the linked pob_orders record so entries appear on /mrconnect/pob-order.
     *
     * @param  array<int, array<string, mixed>>  $detailingItems
     */
    private function syncPobOrder(Visit $visit, Doctor $doctor, array $detailingItems, bool $noPob, ?string $remarks): void
    {
        $pobItems = collect($detailingItems)
            ->filter(fn (array $item) => $item['pob_qty'] > 0)
            ->map(fn (array $item) => [
                'product_id' => $item['product_id'],
                'product_name' => $item['brand_name'],
                'quantity' => $item['pob_qty'],
                'sample_qty' => $item['sample_qty'],
                'rx_qty' => $item['rx_qty'],
                'unit_price' => 0,
                'subtotal' => 0,
            ])
            ->values()
            ->all();

        $existingOrder = DB::table('pob_orders')->where('visit_id', $visit->id)->first();

        if ($noPob || empty($pobItems)) {
            if ($existingOrder) {
                DB::table('pob_orders')->where('id', $existingOrder->id)->delete();
            }

            return;
        }

        $payload = [
            'user_id' => $visit->user_id,
            'doctor_id' => $doctor->id,
            'visit_id' => $visit->id,
            'chemist_name' => $doctor->clinic_hospital_name ?: $doctor->name,
            'total_amount' => 0,
            'items_count' => count($pobItems),
            'items_json' => json_encode($pobItems),
            'notes' => $remarks ?: 'Booked via Detailing / POB flow',
            'updated_at' => now(),
        ];

        if ($existingOrder) {
            DB::table('pob_orders')->where('id', $existingOrder->id)->update($payload);
        } else {
            DB::table('pob_orders')->insert([
                ...$payload,
                'order_no' => 'POB-'.date('Y').'-'.random_int(1000, 9999),
                'status' => 'submitted',
                'created_at' => now(),
            ]);
        }
    }
}
