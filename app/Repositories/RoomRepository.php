<?php

namespace App\Repositories;

use App\Models\Room;
use Illuminate\Database\Eloquent\Collection;

class RoomRepository
{
    public function all(): Collection
    {
        return Room::all();
    }

    public function findOrFail(int $id): Room
    {
        return Room::findOrFail($id);
    }
}
