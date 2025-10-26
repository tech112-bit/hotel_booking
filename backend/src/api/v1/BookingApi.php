<?php
declare(strict_types=1);

namespace App\Api\V1;

use App\Config\Config;
use App\Repositories\HotelRepository;
use App\Repositories\RoomRepository;
use App\Repositories\BookingRepository;
use App\Repositories\RoomInventoryRepository;
use App\Http\Request;
use App\Http\Response;
use App\Support\Validator;
use App\Services\SessionService;

final class BookingApi
{
    public static function listHotels(array $params = []): void
    {
        $pdo = Config::pdo();
        $repo = new HotelRepository($pdo);
        $hotels = $repo->listAll();
        echo json_encode(['hotels' => $hotels]);
    }

    public static function listRooms(array $params = []): void
    {
        $hotelId = (int)($params['id'] ?? 0);
        $pdo = Config::pdo();
        $repo = new RoomRepository($pdo);
        $rooms = $repo->listByHotel($hotelId);
        echo json_encode(['hotelId' => $hotelId, 'rooms' => $rooms]);
    }

    public static function createBooking(array $params = []): void
    {
        $input = Request::json();
        $pdo = Config::pdo();
        $repo = new BookingRepository($pdo);
        $session = new SessionService();
        $currentUser = $session->user();
        if (!$currentUser) { Response::json(['error' => 'Unauthorized'], 401); return; }
    // Ensure server-side authenticated user id is present in the payload
    $input['user_id'] = (int)($currentUser['id'] ?? 0);

    $roomId = (int)($input['room_id'] ?? 0);
        $checkIn = (string)($input['check_in'] ?? '');
        $checkOut = (string)($input['check_out'] ?? '');

        // Basic input validation (PSR style: early returns)
        $errors = Validator::validateBookingPayload($input);
        if ($errors) { Response::json(['errors' => $errors], 400); return; }
        if ($checkIn >= $checkOut) { Response::json(['error' => 'Invalid dates'], 400); return; }

        if (!$repo->isRoomAvailable($roomId, $checkIn, $checkOut)) {
            Response::json(['error' => 'Room is not available for selected dates'], 409); return;
        }

        // Inventory check: ensure every day in range is available
        $inventory = new RoomInventoryRepository($pdo);
        $days = (new \DateTime($checkIn))->diff(new \DateTime($checkOut))->days;
        if ($days <= 0) { Response::json(['error' => 'Stay must be at least 1 night'], 400); return; }
        $availableDays = $inventory->countAvailableDaysInRange($roomId, $checkIn, $checkOut);
        if ($availableDays < $days) { Response::json(['error' => 'Insufficient inventory for selected dates'], 409); return; }

        $bookingId = $repo->create([
            'user_id' => (int)($currentUser['id'] ?? 0),
            'hotel_id' => (int)($input['hotel_id'] ?? 0),
            'room_id' => $roomId,
            'check_in' => $checkIn,
            'check_out' => $checkOut,
            'total_price' => (float)($input['total_price'] ?? 0),
            'status' => 'pending',
        ]);
        $booking = $repo->findById($bookingId) ?: ['id' => $bookingId];
        Response::json(['message' => 'Booking created', 'booking' => $booking]);
    }
}


