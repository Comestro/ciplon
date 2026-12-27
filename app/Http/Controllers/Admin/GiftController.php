<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Gift;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class GiftController extends Controller
{
    /**
     * Display the list of promotional gifts and inputs.
     */
    public function index(Request $request): Response
    {
        $search = trim((string) $request->query('search', ''));
        $status = (string) $request->query('status', 'all');

        $query = Gift::query();

        if ($search !== '') {
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                    ->orWhere('category', 'like', "%{$search}%")
                    ->orWhere('description', 'like', "%{$search}%");
            });
        }

        if (in_array($status, ['active', 'inactive'], true)) {
            $query->where('status', $status);
        }

        $gifts = $query->orderBy('category')->orderBy('name')->get();

        $categories = Gift::query()
            ->whereNotNull('category')
            ->distinct()
            ->orderBy('category')
            ->pluck('category')
            ->values();

        return Inertia::render('admin/gifts/GiftsIndex', [
            'gifts' => $gifts,
            'categories' => $categories,
            'filters' => [
                'search' => $search,
                'status' => $status,
            ],
        ]);
    }

    /**
     * Store a new gift/input item.
     */
    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'category' => ['nullable', 'string', 'max:100'],
            'description' => ['nullable', 'string', 'max:1000'],
            'status' => ['required', 'in:active,inactive'],
        ]);

        $validated['category'] = filled($validated['category']) ? trim($validated['category']) : 'Others';

        Gift::create($validated);

        return redirect()->back()->with('success', 'Gift / Input added successfully.');
    }

    /**
     * Update an existing gift/input item.
     */
    public function update(Request $request, Gift $gift): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'category' => ['nullable', 'string', 'max:100'],
            'description' => ['nullable', 'string', 'max:1000'],
            'status' => ['required', 'in:active,inactive'],
        ]);

        $validated['category'] = filled($validated['category']) ? trim($validated['category']) : 'Others';

        $gift->update($validated);

        return redirect()->back()->with('success', 'Gift / Input updated successfully.');
    }

    /**
     * Delete a gift/input item.
     */
    public function destroy(Gift $gift): RedirectResponse
    {
        $gift->delete();

        return redirect()->back()->with('success', 'Gift / Input removed successfully.');
    }
}
