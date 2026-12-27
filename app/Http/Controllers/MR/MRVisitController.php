<?php

namespace App\Http\Controllers\MR;

use App\Http\Controllers\Controller;
use App\Models\Doctor;
use App\Models\MRSchedule;
use App\Models\Product;
use App\Models\User;
use App\Models\Visit;
use Carbon\Carbon;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class MRVisitController extends Controller
{
    /**
     * Render the unified MR Visits & Daily Planner page.
     */
    public function show(Request $request): Response
    {
        $userId = $request->user()->id;
        $today = Carbon::today()->toDateString();

        $tab = $request->query('tab', 'today'); // today, upcoming, history, all
        $actionFilter = $request->query('action_type', 'all'); // all, visit, call
        $statusFilter = $request->query('status', 'all'); // all, pending, completed, missed
        $search = trim($request->query('search', ''));
        $activeView = $request->query('view', 'planner'); // 'planner' or 'detailing'

        $query = MRSchedule::where('user_id', $userId)
            ->with(['doctor:id,name,specialization,clinic_hospital_name,phone,city,tier,visiting_hours']);

        if ($tab === 'all' && $statusFilter === 'all') {
            $query->withTrashed();
        } elseif ($statusFilter === 'deleted') {
            $query->onlyTrashed();
        }

        // Tab Filter
        if ($tab === 'today') {
            $query->whereDate('scheduled_date', $today);
        } elseif ($tab === 'upcoming') {
            $query->whereDate('scheduled_date', '>', $today);
        } elseif ($tab === 'history') {
            $query->whereDate('scheduled_date', '<', $today);
        }

        // Action Filter
        if ($actionFilter !== 'all') {
            $query->where('action_type', $actionFilter);
        }

        // Status Filter
        if ($statusFilter !== 'all' && $statusFilter !== 'deleted') {
            $query->where('status', $statusFilter);
        }

        // Search Filter
        if ($search !== '') {
            $query->where(function ($q) use ($search) {
                $q->where('purpose', 'like', "%{$search}%")
                    ->orWhere('custom_contact_name', 'like', "%{$search}%")
                    ->orWhere('notes', 'like', "%{$search}%")
                    ->orWhereHas('doctor', function ($dq) use ($search) {
                        $dq->where('name', 'like', "%{$search}%")
                            ->orWhere('clinic_hospital_name', 'like', "%{$search}%")
                            ->orWhere('specialization', 'like', "%{$search}%");
                    });
            });
        }

        $schedules = $query->orderByRaw("CASE WHEN status = 'pending' THEN 1 ELSE 2 END")
            ->orderBy('scheduled_date', $tab === 'history' ? 'desc' : 'asc')
            ->orderBy('id', 'asc')
            ->get();

        // Calculate Today's Performance Metrics
        $todayAll = MRSchedule::where('user_id', $userId)
            ->whereDate('scheduled_date', $today)
            ->get();

        $todayTotal = $todayAll->count();
        $todayCompleted = $todayAll->where('status', 'completed')->count();
        $todayPending = $todayAll->where('status', 'pending')->count();
        $todayVisits = $todayAll->where('action_type', 'visit')->count();
        $todayCalls = $todayAll->where('action_type', 'call')->count();

        $metrics = [
            'today_total' => $todayTotal,
            'today_completed' => $todayCompleted,
            'today_pending' => $todayPending,
            'today_visits' => $todayVisits,
            'today_calls' => $todayCalls,
            'completion_rate' => $todayTotal > 0 ? (int) round(($todayCompleted / $todayTotal) * 100) : 0,
            'upcoming_count' => MRSchedule::where('user_id', $userId)->whereDate('scheduled_date', '>', $today)->count(),
        ];

        // Active Doctors List
        $doctors = Doctor::where('user_id', $userId)
            ->where('status', 'active')
            ->select('id', 'name', 'specialization', 'clinic_hospital_name', 'phone', 'visiting_hours', 'tier')
            ->orderBy('name')
            ->get();

        // Active Products List
        $products = Product::where('status', 'active')
            ->select('id', 'brand_name', 'dosage_form')
            ->orderBy('brand_name')
            ->get();

        return Inertia::render('mr/Visits', [
            'schedules' => $schedules,
            'metrics' => $metrics,
            'doctors' => $doctors,
            'products' => $products,
            'todayDate' => $today,
            'activeView' => $activeView,
            'filters' => [
                'tab' => $tab,
                'action_type' => $actionFilter,
                'status' => $statusFilter,
                'search' => $search,
                'view' => $activeView,
            ],
            'initialFilters' => [
                'status' => $request->query('status', 'all'),
                'date' => $request->query('date', 'all'),
                'doctor_id' => $request->query('doctor_id', 'all'),
            ],
        ]);
    }

    /**
     * Render the full-screen step-by-step Create Visit / Call wizard page.
     */
    public function create(Request $request): Response
    {
        $userId = $request->user()->id;
        $today = Carbon::today()->toDateString();

        $lastVisitDates = Visit::forUser($userId)
            ->where('status', 'completed')
            ->selectRaw('doctor_id, MAX(visit_date) as last_visited_at')
            ->groupBy('doctor_id')
            ->pluck('last_visited_at', 'doctor_id');

        $doctors = Doctor::where('user_id', $userId)
            ->where('status', 'active')
            ->select('id', 'name', 'qualification', 'specialization', 'clinic_hospital_name', 'territory', 'city', 'phone', 'visiting_hours', 'tier')
            ->orderBy('name')
            ->get()
            ->map(function (Doctor $doctor) use ($lastVisitDates) {
                return [
                    ...$doctor->toArray(),
                    'last_visited_at' => $lastVisitDates->get($doctor->id),
                ];
            })
            ->values();

        $colleagues = User::where('id', '!=', $userId)
            ->select('id', 'name', 'role', 'email')
            ->orderBy('name')
            ->get();

        return Inertia::render('mr/VisitCreate', [
            'doctors' => $doctors,
            'colleagues' => $colleagues,
            'todayDate' => $today,
            'initialActionType' => in_array($request->query('action_type'), ['call', 'visit'], true)
                ? $request->query('action_type')
                : null,
        ]);
    }

    /**
     * Render the full-screen Edit Visit / Call page.
     */
    public function edit(Request $request, MRSchedule $schedule): Response
    {
        if ($schedule->user_id !== $request->user()->id) {
            abort(403);
        }

        $userId = $request->user()->id;
        $today = Carbon::today()->toDateString();

        $lastVisitDates = Visit::forUser($userId)
            ->where('status', 'completed')
            ->selectRaw('doctor_id, MAX(visit_date) as last_visited_at')
            ->groupBy('doctor_id')
            ->pluck('last_visited_at', 'doctor_id');

        $doctors = Doctor::where('user_id', $userId)
            ->where('status', 'active')
            ->select('id', 'name', 'qualification', 'specialization', 'clinic_hospital_name', 'territory', 'city', 'phone', 'visiting_hours', 'tier')
            ->orderBy('name')
            ->get()
            ->map(function (Doctor $doctor) use ($lastVisitDates) {
                return [
                    ...$doctor->toArray(),
                    'last_visited_at' => $lastVisitDates->get($doctor->id),
                ];
            })
            ->values();

        $colleagues = User::where('id', '!=', $userId)
            ->select('id', 'name', 'role', 'email')
            ->orderBy('name')
            ->get();

        $schedule->load('doctor:id,name,qualification,specialization,clinic_hospital_name,territory,city,phone,visiting_hours,tier');

        return Inertia::render('mr/VisitCreate', [
            'doctors' => $doctors,
            'colleagues' => $colleagues,
            'todayDate' => $today,
            'initialActionType' => $schedule->action_type,
            'schedule' => [
                'id' => $schedule->id,
                'doctor_id' => $schedule->doctor_id,
                'custom_contact_name' => $schedule->custom_contact_name,
                'contact_type' => $schedule->contact_type,
                'action_type' => $schedule->action_type,
                'scheduled_date' => $schedule->scheduled_date?->format('Y-m-d'),
                'priority' => $schedule->priority,
                'purpose' => $schedule->purpose,
                'notes' => $schedule->notes,
                'work_with' => $schedule->work_with ?? [],
                'status' => $schedule->status,
                'outcome_note' => $schedule->outcome_note,
                'doctor' => $schedule->doctor ? [
                    ...$schedule->doctor->toArray(),
                    'last_visited_at' => $lastVisitDates->get($schedule->doctor->id),
                ] : null,
            ],
        ]);
    }

    /**
     * API: List visits for the authenticated MR with filters.
     */
    public function index(Request $request): JsonResponse
    {
        $userId = $request->user()->id;

        $statusFilter = $request->query('status');
        $dateFilter = $request->query('date');

        $query = Visit::forUser($userId)
            ->with(['doctor:id,name,qualification,specialization,clinic_hospital_name,territory,tier,phone'])
            ->filterByDate($dateFilter)
            ->filterByDoctor($request->query('doctor_id'));

        if ($statusFilter === 'deleted') {
            $query->onlyTrashed();
        } else {
            if (blank($statusFilter) || $statusFilter === 'all') {
                $query->withTrashed();
            }
            $query->filterByStatus($statusFilter);
        }

        if ($request->filled('search')) {
            $term = trim($request->query('search'));
            $query->whereHas('doctor', function ($q) use ($term) {
                $q->where('name', 'like', "%{$term}%")
                    ->orWhere('clinic_hospital_name', 'like', "%{$term}%")
                    ->orWhere('specialization', 'like', "%{$term}%");
            });
        }

        $sortOrder = $request->query('sort_order', 'desc');
        $query->orderBy('visit_date', $sortOrder)->orderBy('visit_time', 'asc');

        $visits = $query->get();

        $today = Carbon::today()->toDateString();
        $totalAll = Visit::forUser($userId)->count();
        $todayTotal = Visit::forUser($userId)->whereDate('visit_date', $today)->count();
        $todayCompleted = Visit::forUser($userId)->whereDate('visit_date', $today)->where('status', 'completed')->count();
        $todayPending = Visit::forUser($userId)->whereDate('visit_date', $today)->where('status', 'scheduled')->count();
        $allCompleted = Visit::forUser($userId)->where('status', 'completed')->count();
        $allScheduled = Visit::forUser($userId)->where('status', 'scheduled')->count();
        $allMissed = Visit::forUser($userId)->where('status', 'missed')->count();

        $meta = [
            'total' => $totalAll,
            'today_total' => $todayTotal,
            'today_completed' => $todayCompleted,
            'today_pending' => $todayPending,
            'all_completed' => $allCompleted,
            'all_scheduled' => $allScheduled,
            'all_missed' => $allMissed,
            'doctors_list' => Doctor::forUser($userId)->active()->select('id', 'name', 'specialization', 'clinic_hospital_name', 'tier')->get(),
        ];

        return response()->json([
            'success' => true,
            'data' => $visits,
            'meta' => $meta,
        ]);
    }

    /**
     * API: Schedule or log a new doctor visit.
     */
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'doctor_id' => ['required', 'exists:doctors,id'],
            'visit_date' => ['required', 'date'],
            'visit_time' => ['nullable', 'string', 'max:50'],
            'call_type' => ['required', 'in:routine_detailing,new_product_launch,sample_delivery,cme_invite,follow_up'],
            'status' => ['nullable', 'in:scheduled,completed,missed,cancelled'],
            'products_detailed' => ['nullable', 'array'],
            'doctor_feedback' => ['nullable', 'string', 'max:100'],
            'samples_given' => ['nullable', 'string', 'max:255'],
            'remarks' => ['nullable', 'string', 'max:1000'],
            'next_visit_date' => ['nullable', 'date'],
        ]);

        $validated['status'] = $validated['status'] ?? 'scheduled';

        $doctor = Doctor::forUser($request->user()->id)->findOrFail($validated['doctor_id']);
        $validated['user_id'] = $request->user()->id;

        $visit = Visit::create($validated);
        $visit->load('doctor:id,name,qualification,specialization,clinic_hospital_name,territory,tier,phone');

        return response()->json([
            'success' => true,
            'message' => $visit->status === 'completed' ? 'Doctor call logged successfully.' : 'Visit scheduled successfully.',
            'data' => $visit,
        ], 201);
    }

    /**
     * API: Get single visit details.
     */
    public function showVisit(Request $request, int $id): JsonResponse
    {
        $visit = Visit::forUser($request->user()->id)
            ->with(['doctor'])
            ->findOrFail($id);

        return response()->json([
            'success' => true,
            'data' => $visit,
        ]);
    }

    /**
     * API: Update visit details or complete a scheduled call.
     */
    public function update(Request $request, int $id): JsonResponse
    {
        $visit = Visit::forUser($request->user()->id)->findOrFail($id);

        $validated = $request->validate([
            'doctor_id' => ['sometimes', 'required', 'exists:doctors,id'],
            'visit_date' => ['sometimes', 'required', 'date'],
            'visit_time' => ['nullable', 'string', 'max:50'],
            'call_type' => ['sometimes', 'required', 'in:routine_detailing,new_product_launch,sample_delivery,cme_invite,follow_up'],
            'status' => ['sometimes', 'required', 'in:scheduled,completed,missed,cancelled'],
            'products_detailed' => ['nullable', 'array'],
            'doctor_feedback' => ['nullable', 'string', 'max:100'],
            'samples_given' => ['nullable', 'string', 'max:255'],
            'remarks' => ['nullable', 'string', 'max:1000'],
            'next_visit_date' => ['nullable', 'date'],
        ]);

        if (isset($validated['doctor_id'])) {
            Doctor::forUser($request->user()->id)->findOrFail($validated['doctor_id']);
        }

        $visit->update($validated);
        $visit->load('doctor:id,name,qualification,specialization,clinic_hospital_name,territory,tier,phone');

        return response()->json([
            'success' => true,
            'message' => 'Visit record updated successfully.',
            'data' => $visit,
        ]);
    }

    /**
     * API: Soft-delete a visit record.
     */
    public function destroy(Request $request, int $id): JsonResponse
    {
        $visit = Visit::forUser($request->user()->id)->findOrFail($id);
        $visit->delete();

        return response()->json([
            'success' => true,
            'message' => 'Visit moved to deleted.',
        ]);
    }

    /**
     * API: Restore a soft-deleted visit record.
     */
    public function restore(Request $request, int $id): JsonResponse
    {
        $visit = Visit::withTrashed()->forUser($request->user()->id)->findOrFail($id);
        $visit->restore();

        return response()->json([
            'success' => true,
            'message' => 'Visit record restored successfully.',
            'data' => $visit,
        ]);
    }
}
