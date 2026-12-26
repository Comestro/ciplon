<?php

use App\Models\Doctor;
use App\Models\Notification;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;

uses(RefreshDatabase::class);

test('mr can create and update a doctor with birthday and anniversary dates', function () {
    $mr = User::factory()->create(['role' => 'mr']);

    $birthday = Carbon::today()->subYears(40)->format('Y-m-d');
    $anniversary = Carbon::today()->addDays(15)->subYears(10)->format('Y-m-d');

    $storeResponse = $this->actingAs($mr)
        ->postJson('/api/v1/mr/doctors', [
            'name' => 'Dr. Asha Verma',
            'specialization' => 'Cardiology',
            'clinic_hospital_name' => 'Heart Care Clinic',
            'territory' => 'South Delhi',
            'phone' => '+91 98100 11223',
            'birthday' => $birthday,
            'anniversary' => $anniversary,
            'tier' => 'core',
            'target_frequency_per_month' => 4,
        ]);

    $storeResponse->assertCreated()
        ->assertJsonPath('data.birthday', $birthday)
        ->assertJsonPath('data.anniversary', $anniversary);

    $doctorId = $storeResponse->json('data.id');

    $newBirthday = Carbon::today()->addDays(3)->subYears(41)->format('Y-m-d');

    $this->actingAs($mr)
        ->putJson("/api/v1/mr/doctors/{$doctorId}", [
            'birthday' => $newBirthday,
        ])
        ->assertOk()
        ->assertJsonPath('data.birthday', $newBirthday)
        ->assertJsonPath('data.anniversary', $anniversary);
});

test('reminder command sends birthday and anniversary notifications without duplicates', function () {
    $mr = User::factory()->create(['role' => 'mr']);
    $otherMr = User::factory()->create(['role' => 'mr']);

    $doctor = Doctor::create([
        'user_id' => $mr->id,
        'name' => 'Dr. Rajesh Kumar',
        'specialization' => 'General Medicine',
        'clinic_hospital_name' => 'City Clinic',
        'territory' => 'Okhla',
        'phone' => '+91 98100 22334',
        'birthday' => Carbon::today()->subYears(38)->format('Y-m-d'),
        'anniversary' => Carbon::today()->addDays(3)->subYears(12)->format('Y-m-d'),
        'tier' => 'core',
        'target_frequency_per_month' => 4,
        'status' => 'active',
    ]);

    Doctor::create([
        'user_id' => $otherMr->id,
        'name' => 'Dr. Inactive',
        'specialization' => 'Pediatrics',
        'clinic_hospital_name' => 'Kids Clinic',
        'territory' => 'Noida',
        'phone' => '+91 98100 99999',
        'birthday' => Carbon::today()->subYears(35)->format('Y-m-d'),
        'tier' => 'class_a',
        'target_frequency_per_month' => 2,
        'status' => 'inactive',
    ]);

    $this->artisan('doctors:send-celebration-reminders --days=7')
        ->assertSuccessful();

    $notifications = Notification::where('user_id', $mr->id)->get();

    expect($notifications)->toHaveCount(2)
        ->and($notifications->pluck('type')->all())->toContain('doctor_birthday', 'doctor_anniversary')
        ->and(Notification::where('user_id', $otherMr->id)->count())->toBe(0);

    // Running again should not duplicate reminders
    $this->artisan('doctors:send-celebration-reminders --days=7')
        ->assertSuccessful();

    expect(Notification::where('user_id', $mr->id)->count())->toBe(2);
    expect($notifications->first()->link)->toBe('/mr/celebrations');
    expect($doctor->id)->not->toBeNull();
});

test('mr celebrations page lists only authenticated mr upcoming doctor events sorted by date', function () {
    $mr = User::factory()->create(['role' => 'mr']);
    $otherMr = User::factory()->create(['role' => 'mr']);

    Doctor::create([
        'user_id' => $mr->id,
        'name' => 'Dr. Later',
        'specialization' => 'Orthopedics',
        'clinic_hospital_name' => 'Ortho Care',
        'territory' => 'South Delhi',
        'phone' => '+91 98100 10001',
        'birthday' => Carbon::today()->addDays(10)->subYears(40)->format('Y-m-d'),
        'tier' => 'class_a',
        'target_frequency_per_month' => 2,
        'status' => 'active',
    ]);

    Doctor::create([
        'user_id' => $mr->id,
        'name' => 'Dr. Today',
        'specialization' => 'Cardiology',
        'clinic_hospital_name' => 'Heart Care',
        'territory' => 'South Delhi',
        'phone' => '+91 98100 10002',
        'anniversary' => Carbon::today()->subYears(15)->format('Y-m-d'),
        'tier' => 'core',
        'target_frequency_per_month' => 4,
        'status' => 'active',
    ]);

    Doctor::create([
        'user_id' => $otherMr->id,
        'name' => 'Dr. Other MR',
        'specialization' => 'Dermatology',
        'clinic_hospital_name' => 'Skin Clinic',
        'territory' => 'North Delhi',
        'phone' => '+91 98100 10003',
        'birthday' => Carbon::today()->subYears(32)->format('Y-m-d'),
        'tier' => 'class_b',
        'target_frequency_per_month' => 2,
        'status' => 'active',
    ]);

    $this->actingAs($mr)
        ->get('/mr/celebrations?days=30')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('mr/DoctorCelebrations')
            ->has('events', 2)
            ->where('events.0.doctor_name', 'Dr. Today')
            ->where('events.0.type', 'anniversary')
            ->where('events.0.days_until', 0)
            ->where('events.1.doctor_name', 'Dr. Later')
            ->where('events.1.type', 'birthday')
            ->where('events.1.days_until', 10)
            ->where('summary.today_count', 1)
            ->where('summary.week_count', 1)
        );
});
