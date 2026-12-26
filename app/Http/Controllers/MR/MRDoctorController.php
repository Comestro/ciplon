<?php

namespace App\Http\Controllers\MR;

use App\Console\Commands\SendDoctorCelebrationReminders;
use App\Http\Controllers\Controller;
use App\Models\Doctor;
use App\Models\Visit;
use Carbon\Carbon;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class MRDoctorController extends Controller
{
    // Render the MR Doctors list view.
    public function show(Request $request): Response
    {
        return Inertia::render('mr/Doctors', [
            'initialFilters' => [
                'search' => $request->query('search', ''),
                'specialization' => $request->query('specialization', 'all'),
                'tier' => $request->query('tier', 'all'),
                'territory' => $request->query('territory', 'all'),
            ],
        ]);
    }

    /**
     * Render the dedicated Create Doctor page.
     */
    public function create(): Response
    {
        return Inertia::render('mr/DoctorForm', [
            'mode' => 'create',
        ]);
    }

    // Render the dedicated Edit Doctor page.
    public function edit(Request $request, int $id): Response
    {
        // Ensure doctor exists and belongs to authenticated MR
        Doctor::forUser($request->user()->id)->findOrFail($id);

        return Inertia::render('mr/DoctorForm', [
            'mode' => 'edit',
            'doctorId' => $id,
        ]);
    }

    /**
     * Render the one-shot Doctor Profile view with visit, POB, sample, schedule, and sponsorship history.
     */
    public function view(Request $request, int $id): Response
    {
        $userId = $request->user()->id;
        $doctor = Doctor::forUser($userId)->findOrFail($id);

        $visits = Visit::forUser($userId)
            ->where('doctor_id', $doctor->id)
            ->orderByDesc('visit_date')
            ->orderByDesc('id')
            ->get();

        $pobOrders = DB::table('pob_orders')
            ->where('user_id', $userId)
            ->where('doctor_id', $doctor->id)
            ->orderByDesc('created_at')
            ->get();

        $schedules = DB::table('mr_schedules')
            ->where('user_id', $userId)
            ->where('doctor_id', $doctor->id)
            ->orderByDesc('scheduled_date')
            ->orderByDesc('id')
            ->get();

        $sponsorships = DB::table('sponsorships')
            ->where('user_id', $userId)
            ->where('doctor_id', $doctor->id)
            ->orderByDesc('event_date')
            ->orderByDesc('id')
            ->get();

        $samples = $visits
            ->filter(fn (Visit $visit) => filled($visit->samples_given))
            ->values()
            ->map(fn (Visit $visit) => [
                'id' => $visit->id,
                'visit_date' => $visit->visit_date?->format('Y-m-d'),
                'visit_time' => $visit->visit_time,
                'call_type' => $visit->call_type,
                'samples_given' => $visit->samples_given,
                'products_detailed' => $visit->products_detailed ?? [],
                'remarks' => $visit->remarks,
            ]);

        $completedVisitsThisMonth = $visits
            ->filter(fn (Visit $visit) => $visit->status === 'completed'
                && $visit->visit_date
                && $visit->visit_date->isSameMonth(Carbon::today()))
            ->count();

        $stats = [
            'total_visits' => $visits->count(),
            'completed_visits' => $visits->where('status', 'completed')->count(),
            'completed_this_month' => $completedVisitsThisMonth,
            'pob_count' => $pobOrders->count(),
            'pob_total_amount' => (float) $pobOrders->sum('total_amount'),
            'samples_count' => $samples->count(),
            'schedules_pending' => $schedules->where('status', 'pending')->count(),
            'sponsorships_count' => $sponsorships->count(),
            'sponsorships_total' => (float) $sponsorships->sum('amount'),
        ];

        return Inertia::render('mr/DoctorView', [
            'doctor' => [
                ...$doctor->toArray(),
                'birthday_days_until' => Doctor::daysUntilNextOccurrence($doctor->birthday),
                'anniversary_days_until' => Doctor::daysUntilNextOccurrence($doctor->anniversary),
            ],
            'visits' => $visits,
            'pobOrders' => $pobOrders->map(function ($order) {
                $order->items = is_string($order->items_json)
                    ? (json_decode($order->items_json, true) ?? [])
                    : ($order->items_json ?? []);

                return $order;
            })->values(),
            'samples' => $samples,
            'schedules' => $schedules,
            'sponsorships' => $sponsorships,
            'stats' => $stats,
        ]);
    }

    /**
     * Render the Upcoming Doctor Birthdays & Anniversaries page.
     */
    public function celebrations(Request $request): Response
    {
        $days = (int) $request->query('days', 30);
        if (! in_array($days, [7, 30, 60, 90, 365], true)) {
            $days = 30;
        }

        $events = $this->buildCelebrationsData($request->user()->id, $days);

        return Inertia::render('mr/DoctorCelebrations', [
            'events' => $events['items'],
            'summary' => $events['summary'],
            'selectedDays' => $days,
        ]);
    }

    /**
     * API: List upcoming doctor birthdays and anniversaries for the authenticated MR.
     */
    public function celebrationsApi(Request $request): JsonResponse
    {
        $days = max(1, min(365, (int) $request->query('days', 30)));
        $events = $this->buildCelebrationsData($request->user()->id, $days);

        return response()->json([
            'success' => true,
            'data' => $events['items'],
            'summary' => $events['summary'],
        ]);
    }

    /**
     * Build sorted upcoming birthday and anniversary events for an MR.
     *
     * @return array{items: array<int, array<string, mixed>>, summary: array<string, int>}
     */
    private function buildCelebrationsData(int $userId, int $days): array
    {
        $today = Carbon::today();

        $doctors = Doctor::forUser($userId)
            ->active()
            ->where(function ($query) {
                $query->whereNotNull('birthday')
                    ->orWhereNotNull('anniversary');
            })
            ->get([
                'id',
                'name',
                'qualification',
                'specialization',
                'clinic_hospital_name',
                'territory',
                'city',
                'phone',
                'email',
                'tier',
                'birthday',
                'anniversary',
            ]);

        $items = [];
        $todayCount = 0;
        $weekCount = 0;
        $birthdayCount = 0;
        $anniversaryCount = 0;

        foreach ($doctors as $doctor) {
            foreach (['birthday', 'anniversary'] as $type) {
                $date = $doctor->{$type};
                if (! $date) {
                    continue;
                }

                $daysUntil = Doctor::daysUntilNextOccurrence($date, $today);
                if ($daysUntil === null) {
                    continue;
                }

                $nextDate = Doctor::safeAnnualDate($today->year, (int) $date->month, (int) $date->day);
                if ($nextDate->lt($today)) {
                    $nextDate = Doctor::safeAnnualDate($today->year + 1, (int) $date->month, (int) $date->day);
                }

                if ($daysUntil === 0) {
                    $todayCount++;
                }
                if ($daysUntil <= 7) {
                    $weekCount++;
                }
                if ($type === 'birthday') {
                    $birthdayCount++;
                } else {
                    $anniversaryCount++;
                }

                if ($daysUntil <= $days) {
                    $items[] = [
                        'id' => "{$doctor->id}-{$type}",
                        'doctor_id' => $doctor->id,
                        'doctor_name' => $doctor->name,
                        'qualification' => $doctor->qualification,
                        'specialization' => $doctor->specialization,
                        'clinic_hospital_name' => $doctor->clinic_hospital_name,
                        'territory' => $doctor->territory,
                        'city' => $doctor->city,
                        'phone' => $doctor->phone,
                        'email' => $doctor->email,
                        'tier' => $doctor->tier,
                        'type' => $type,
                        'original_date' => $date->format('Y-m-d'),
                        'upcoming_date' => $nextDate->format('Y-m-d'),
                        'display_date' => $nextDate->format('d M'),
                        'days_until' => $daysUntil,
                        'years_count' => $nextDate->year > $date->year ? ($nextDate->year - $date->year) : null,
                    ];
                }
            }
        }

        usort($items, function (array $a, array $b): int {
            if ($a['days_until'] !== $b['days_until']) {
                return $a['days_until'] <=> $b['days_until'];
            }

            return strcmp($a['doctor_name'], $b['doctor_name']);
        });

        return [
            'items' => $items,
            'summary' => [
                'today_count' => $todayCount,
                'week_count' => $weekCount,
                'birthday_count' => $birthdayCount,
                'anniversary_count' => $anniversaryCount,
                'total_doctors_with_dates' => $doctors->count(),
            ],
        ];
    }

    // API: List doctors belonging to the authenticated MR with filters.
    public function index(Request $request): JsonResponse
    {
        $userId = $request->user()->id;

        $query = Doctor::forUser($userId)
            ->search($request->query('search'))
            ->bySpecialization($request->query('specialization'))
            ->byTier($request->query('tier'))
            ->byTerritory($request->query('territory'));

        if ($request->query('status') && $request->query('status') !== 'all') {
            $query->where('status', $request->query('status'));
        }

        $sortField = $request->query('sort_by', 'name');
        $sortOrder = $request->query('sort_order', 'asc');
        $allowedSorts = ['name', 'specialization', 'tier', 'target_frequency_per_month', 'created_at'];

        if (in_array($sortField, $allowedSorts, true)) {
            $query->orderBy($sortField, $sortOrder === 'desc' ? 'desc' : 'asc');
        } else {
            $query->orderBy('name', 'asc');
        }

        $doctors = $query->get();

        // Calculate metadata & metrics across all active doctors for this MR
        $allUserDoctors = Doctor::forUser($userId)->get();

        $meta = [
            'total' => $allUserDoctors->count(),
            'active_count' => $allUserDoctors->where('status', 'active')->count(),
            'core_count' => $allUserDoctors->where('tier', 'core')->count(),
            'class_a_count' => $allUserDoctors->where('tier', 'class_a')->count(),
            'class_b_count' => $allUserDoctors->where('tier', 'class_b')->count(),
            'class_c_count' => $allUserDoctors->where('tier', 'class_c')->count(),
            'total_monthly_target_visits' => (int) $allUserDoctors->where('status', 'active')->sum('target_frequency_per_month'),
            'specializations' => $allUserDoctors->pluck('specialization')->unique()->values()->all(),
            'territories' => $allUserDoctors->pluck('territory')->unique()->values()->all(),
        ];

        return response()->json([
            'success' => true,
            'data' => $doctors,
            'meta' => $meta,
        ]);
    }

    /**
     * API: Store a new doctor under the authenticated MR.
     */
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'qualification' => ['nullable', 'string', 'max:255'],
            'specialization' => ['required', 'string', 'max:255'],
            'clinic_hospital_name' => ['required', 'string', 'max:255'],
            'address' => ['nullable', 'string', 'max:500'],
            'territory' => ['required', 'string', 'max:255'],
            'city' => ['nullable', 'string', 'max:255'],
            'phone' => ['required', 'string', 'max:50'],
            'email' => ['nullable', 'email', 'max:255'],
            'birthday' => ['nullable', 'date'],
            'anniversary' => ['nullable', 'date'],
            'visiting_hours' => ['nullable', 'string', 'max:255'],
            'visiting_days' => ['nullable', 'string', 'max:255'],
            'tier' => ['required', 'in:core,class_a,class_b,class_c'],
            'target_frequency_per_month' => ['required', 'integer', 'min:1', 'max:30'],
            'notes' => ['nullable', 'string', 'max:1000'],
            'status' => ['nullable', 'in:active,inactive'],
        ]);

        $validated['user_id'] = $request->user()->id;
        $validated['status'] = $validated['status'] ?? 'active';

        $doctor = Doctor::create($validated);
        SendDoctorCelebrationReminders::sendForDoctor($doctor);

        return response()->json([
            'success' => true,
            'message' => 'Doctor successfully added to your field directory.',
            'data' => $doctor,
        ], 201);
    }

    /**
     * API: Display doctor profile details.
     */
    public function showDoctor(Request $request, int $id): JsonResponse
    {
        $doctor = Doctor::forUser($request->user()->id)->findOrFail($id);

        return response()->json([
            'success' => true,
            'data' => $doctor,
        ]);
    }

    /**
     * API: Update doctor profile.
     */
    public function update(Request $request, int $id): JsonResponse
    {
        $doctor = Doctor::forUser($request->user()->id)->findOrFail($id);

        $validated = $request->validate([
            'name' => ['sometimes', 'required', 'string', 'max:255'],
            'qualification' => ['nullable', 'string', 'max:255'],
            'specialization' => ['sometimes', 'required', 'string', 'max:255'],
            'clinic_hospital_name' => ['sometimes', 'required', 'string', 'max:255'],
            'address' => ['nullable', 'string', 'max:500'],
            'territory' => ['sometimes', 'required', 'string', 'max:255'],
            'city' => ['nullable', 'string', 'max:255'],
            'phone' => ['sometimes', 'required', 'string', 'max:50'],
            'email' => ['nullable', 'email', 'max:255'],
            'birthday' => ['nullable', 'date'],
            'anniversary' => ['nullable', 'date'],
            'visiting_hours' => ['nullable', 'string', 'max:255'],
            'visiting_days' => ['nullable', 'string', 'max:255'],
            'tier' => ['sometimes', 'required', 'in:core,class_a,class_b,class_c'],
            'target_frequency_per_month' => ['sometimes', 'required', 'integer', 'min:1', 'max:30'],
            'notes' => ['nullable', 'string', 'max:1000'],
            'status' => ['sometimes', 'required', 'in:active,inactive'],
        ]);

        $doctor->update($validated);
        $freshDoctor = $doctor->fresh();
        SendDoctorCelebrationReminders::sendForDoctor($freshDoctor);

        return response()->json([
            'success' => true,
            'message' => 'Doctor details updated successfully.',
            'data' => $freshDoctor,
        ]);
    }

    /**
     * API: Delete / remove doctor from directory.
     */
    public function destroy(Request $request, int $id): JsonResponse
    {
        $doctor = Doctor::forUser($request->user()->id)->findOrFail($id);
        $doctor->delete();

        return response()->json([
            'success' => true,
            'message' => 'Doctor removed from your directory successfully.',
        ]);
    }
}
