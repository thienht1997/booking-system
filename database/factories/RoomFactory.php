<?php

namespace Database\Factories;

use App\Models\Room;
use Illuminate\Database\Eloquent\Factories\Factory;

class RoomFactory extends Factory
{
    protected $model = Room::class;

    public function definition(): array
    {
        return [
            'name' => fake()->unique()->randomElement([
                'Conference Room A',
                'Conference Room B',
                'Meeting Pod 1',
                'Meeting Pod 2',
                'Open Workspace',
                'Private Office 1',
                'Private Office 2',
                'Board Room',
            ]),
            'capacity' => fake()->randomElement([4, 6, 8, 10, 12, 20]),
        ];
    }
}
