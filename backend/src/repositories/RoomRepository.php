<?php
declare(strict_types=1);

namespace App\Repositories;

use PDO;

final class RoomRepository
{
    public function __construct(private PDO $pdo) {}

    public function listByHotel(int $hotelId): array
    {
        $stmt = $this->pdo->prepare('SELECT id, room_type, price, capacity FROM rooms WHERE hotel_id = ? ORDER BY id');
        $stmt->execute([$hotelId]);
        return $stmt->fetchAll() ?: [];
    }
}


