<?php

namespace Database\Seeders;

use App\Models\Booking;
use App\Models\Room;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    public function run(): void
    {
        $admin = User::factory()->create([
            'name' => 'Admin User',
            'email' => 'admin@example.com',
            'password' => bcrypt('password'),
        ]);

        $rooms = collect([
            ['name' => 'Conference Room A', 'capacity' => 12],
            ['name' => 'Conference Room B', 'capacity' => 8],
            ['name' => 'Meeting Pod 1', 'capacity' => 4],
            ['name' => 'Meeting Pod 2', 'capacity' => 4],
            ['name' => 'Open Workspace', 'capacity' => 20],
            ['name' => 'Board Room', 'capacity' => 16],
        ])->map(fn ($data) => Room::create($data));

        $names = ['Alice Johnson', 'Bob Smith', 'Carol Williams', 'David Brown'];
        $baseDate = now()->startOfDay()->addDay();

        foreach ($rooms->take(3) as $room) {
            for ($i = 0; $i < 2; $i++) {
                $startHour = 9 + ($i * 3);
                Booking::create([
                    'room_id' => $room->id,
                    'user_name' => $names[array_rand($names)],
                    'start_time' => $baseDate->copy()->addHours($startHour),
                    'end_time' => $baseDate->copy()->addHours($startHour + 2),
                ]);
            }
        }
    }
}
