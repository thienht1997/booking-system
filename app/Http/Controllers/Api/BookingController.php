<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreBookingRequest;
use App\Http\Resources\BookingResource;
use App\Services\BookingService;
use Illuminate\Http\JsonResponse;

class BookingController extends Controller
{
    public function __construct(
        private BookingService $bookingService,
    ) {}

    public function store(StoreBookingRequest $request): BookingResource
    {
        $booking = $this->bookingService->createBooking($request->validated());

        return new BookingResource($booking);
    }

    public function destroy(int $id): JsonResponse
    {
        $this->bookingService->deleteBooking($id);

        return response()->json(['message' => 'Booking deleted successfully.'], 200);
    }
}
