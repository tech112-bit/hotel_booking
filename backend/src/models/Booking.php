<?php
declare(strict_types=1);

namespace App\Models;

final class Booking
{
    public int $id;
    public int $userId;
    public int $hotelId;
    public int $roomId;
    public string $checkIn;  // YYYY-MM-DD
    public string $checkOut; // YYYY-MM-DD
    public float $totalPrice;
    public string $status; // pending | confirmed | cancelled
    public ?string $createdAt;
}


