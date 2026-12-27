<?php

namespace Database\Seeders;

use App\Models\Gift;
use Illuminate\Database\Seeder;

class GiftSeeder extends Seeder
{
    public function run(): void
    {
        $items = [
            ['name' => 'All Brand Reminder Card', 'category' => 'Others', 'description' => 'Pocket reminder card covering Ciplon flagship brands'],
            ['name' => 'Marketing Backpack / MR Bag', 'category' => 'Others', 'description' => 'Standard branded field kit bag'],
            ['name' => 'Visual Aid Folder', 'category' => 'Others', 'description' => 'Printed product detailing visual aid'],
            ['name' => 'Clinic Desk Poster', 'category' => 'Others', 'description' => 'Patient awareness wall poster'],
            ['name' => 'Prescription Pad', 'category' => 'Others', 'description' => 'Branded Rx pad for doctors'],
            ['name' => 'CIPLON-D Branded Pen', 'category' => 'CIPLON-D', 'description' => 'Ballpoint pen with CIPLON-D branding'],
            ['name' => 'CIPLOMAX CD3 Reminder Card', 'category' => 'CIPLOMAX CD3', 'description' => 'Nerve care dosage reminder card'],
            ['name' => 'Vitos Gold Desk Stand', 'category' => 'VITOS GOLD', 'description' => 'Compact nutrition awareness standee'],
        ];

        foreach ($items as $item) {
            Gift::firstOrCreate(
                ['name' => $item['name']],
                [
                    'category' => $item['category'],
                    'description' => $item['description'],
                    'status' => 'active',
                ]
            );
        }
    }
}
