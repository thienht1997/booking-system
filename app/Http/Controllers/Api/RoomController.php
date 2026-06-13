<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\BookingResource;
use App\Http\Resources\RoomResource;
use App\Repositories\RoomRepository;
use App\Services\BookingService;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;

class RoomController extends Controller
{
    public function __construct(
        private RoomRepository $roomRepository,
        private BookingService $bookingService,
    ) {}

    public function index(): AnonymousResourceCollection
    {
        return RoomResource::collection($this->roomRepository->all());
    }

    public function bookings(int $id): AnonymousResourceCollection
    {
        $this->roomRepository->findOrFail($id);

        return BookingResource::collection(
            $this->bookingService->getBookingsForRoom($id)
        );
    }
}
