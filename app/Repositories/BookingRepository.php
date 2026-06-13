<?php

namespace App\Repositories;

use App\Models\Booking;
use Illuminate\Database\Eloquent\Collection;

class BookingRepository
{
    public function findByRoom(int $roomId): Collection
    {
        return Booking::where('room_id', $roomId)
            ->orderBy('start_time')
            ->get();
    }

    public function findOrFail(int $id): Booking
    {
        return Booking::findOrFail($id);
    }

    public function create(array $data): Booking
    {
        return Booking::create($data);
    }

    public function delete(Booking $booking): void
    {
        $booking->delete();
    }

    public function hasOverlap(int $roomId, string $startTime, string $endTime, ?int $excludeId = null): bool
    {
        return Booking::where('room_id', $roomId)
            ->where('start_time', '<', $endTime)
            ->where('end_time', '>', $startTime)
            ->when($excludeId, fn ($query) => $query->where('id', '!=', $excludeId))
            ->exists();
    }
}
