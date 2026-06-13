<?php

namespace Database\Factories;

use App\Models\Booking;
use App\Models\Room;
use Illuminate\Database\Eloquent\Factories\Factory;

class BookingFactory extends Factory
{
    protected $model = Booking::class;

    public function definition(): array
    {
        $startTime = fake()->dateTimeBetween('now', '+7 days');
        $endTime = (clone $startTime)->modify('+' . fake()->numberBetween(1, 3) . ' hours');

        return [
            'room_id' => Room::factory(),
            'user_name' => fake()->name(),
            'start_time' => $startTime,
            'end_time' => $endTime,
        ];
    }
}
