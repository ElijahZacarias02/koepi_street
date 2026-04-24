<?php

namespace Database\Seeders;

use App\Models\ContactMessage;
use Illuminate\Database\Seeder;

class ContactMessageSeeder extends Seeder
{
    /**
     * Sample rows for local / staging. Not run in production by default.
     */
    public function run(): void
    {
        if (ContactMessage::query()->exists()) {
            return;
        }

        ContactMessage::create([
            'name' => 'Local dev',
            'email' => 'dev@example.test',
            'message' => 'Seeded example message. Safe to delete after verifying the contact form saves to the database.',
        ]);

        ContactMessage::create([
            'name' => 'Weekend pickup',
            'email' => 'orders@example.test',
            'message' => 'Do you take pre-orders for Saturday morning? Looking for about six pastries.',
        ]);
    }
}
