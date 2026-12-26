<?php

namespace App\Console\Commands;

use App\Models\Doctor;
use App\Models\Notification;
use Carbon\Carbon;
use Illuminate\Console\Command;

class SendDoctorCelebrationReminders extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'doctors:send-celebration-reminders {--days=7 : Notify for celebrations within this many days}';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Send birthday and anniversary notifications to MRs for their assigned doctors';

    /**
     * Execute the console command.
     */
    public function handle(): int
    {
        $maxDays = max(0, (int) $this->option('days'));
        $today = Carbon::today();

        $doctors = Doctor::active()
            ->where(function ($query) {
                $query->whereNotNull('birthday')
                    ->orWhereNotNull('anniversary');
            })
            ->get();

        $sentCount = 0;

        foreach ($doctors as $doctor) {
            $sentCount += static::sendForDoctor($doctor, $maxDays, $today);
        }

        $this->info("Sent {$sentCount} doctor celebration reminder(s).");

        return self::SUCCESS;
    }

    /**
     * Send birthday and anniversary reminder notifications for a single doctor if due.
     */
    public static function sendForDoctor(Doctor $doctor, int $maxDays = 7, ?Carbon $today = null): int
    {
        if ($doctor->status !== 'active') {
            return 0;
        }

        $today = ($today ? $today->copy() : Carbon::today())->startOfDay();
        $milestones = array_values(array_filter([0, 1, 3, 7], fn (int $d) => $d <= $maxDays));
        $sentCount = 0;

        foreach (['birthday', 'anniversary'] as $eventType) {
            $date = $doctor->{$eventType};
            if (! $date) {
                continue;
            }

            $daysUntil = Doctor::daysUntilNextOccurrence($date, $today);
            if ($daysUntil === null || ! in_array($daysUntil, $milestones, true)) {
                continue;
            }

            $nextDate = Doctor::safeAnnualDate($today->year, (int) $date->month, (int) $date->day);
            if ($nextDate->lt($today)) {
                $nextDate = Doctor::safeAnnualDate($today->year + 1, (int) $date->month, (int) $date->day);
            }

            $notificationType = $eventType === 'birthday' ? 'doctor_birthday' : 'doctor_anniversary';
            $eventYear = (int) $nextDate->year;

            $alreadySent = Notification::where('user_id', $doctor->user_id)
                ->where('type', $notificationType)
                ->where('data->doctor_id', $doctor->id)
                ->where('data->event_year', $eventYear)
                ->where('data->days_until', $daysUntil)
                ->exists();

            if ($alreadySent) {
                continue;
            }

            $label = $eventType === 'birthday' ? 'Birthday' : 'Anniversary';
            $whenText = match ($daysUntil) {
                0 => 'today',
                1 => 'tomorrow',
                default => "in {$daysUntil} days ({$nextDate->format('d M')})",
            };

            $title = $daysUntil === 0
                ? "Doctor {$label} Today: {$doctor->name}"
                : "Upcoming Doctor {$label}: {$doctor->name}";

            $message = $daysUntil === 0
                ? "{$doctor->name} ({$doctor->clinic_hospital_name}) celebrates their {$eventType} today! Don't forget to send your wishes."
                : "{$doctor->name} ({$doctor->clinic_hospital_name}) has a {$eventType} {$whenText}.";

            Notification::sendToUser(
                $doctor->user_id,
                $notificationType,
                $title,
                $message,
                '/mr/celebrations',
                [
                    'doctor_id' => $doctor->id,
                    'event_type' => $eventType,
                    'event_year' => $eventYear,
                    'event_date' => $nextDate->format('Y-m-d'),
                    'days_until' => $daysUntil,
                ]
            );

            $sentCount++;
        }

        return $sentCount;
    }
}
