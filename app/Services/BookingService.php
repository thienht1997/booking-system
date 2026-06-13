<?php

namespace App\Services;

use App\Models\Booking;
use App\Repositories\BookingRepository;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Validation\ValidationException;

class BookingService
{
    public function __construct(
        private BookingRepository $bookingRepository,
    ) {}

    public function getBookingsForRoom(int $roomId): Collection
    {
        return $this->bookingRepository->findByRoom($roomId);
    }

    public function createBooking(array $data): Booking
    {
        if ($this->bookingRepository->hasOverlap($data['room_id'], $data['start_time'], $data['end_time'])) {
            throw ValidationException::withMessages([
                'start_time' => ['This time slot overlaps with an existing booking for this room.'],
            ]);
        }

        return $this->bookingRepository->create($data);
    }

    public function deleteBooking(int $id): void
    {
        $booking = $this->bookingRepository->findOrFail($id);
        $this->bookingRepository->delete($booking);
    }
}
