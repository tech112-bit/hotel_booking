<?php
declare(strict_types=1);

namespace App\Repositories;

use PDO;

final class RoomInventoryRepository
{
    public function __construct(private PDO $pdo) {}

    public function countAvailableDaysInRange(int $roomId, string $checkIn, string $checkOut): int
    {
        $sql = 'SELECT COUNT(*) AS cnt
                FROM room_inventory
                WHERE room_id = ?
                  AND date >= ? AND date < ?
                  AND status = "available"';
        $stmt = $this->pdo->prepare($sql);
        $stmt->execute([$roomId, $checkIn, $checkOut]);
        $row = $stmt->fetch();
        return (int)($row['cnt'] ?? 0);
    }

    public function setStatus(int $roomId, string $date, string $status): bool
    {
        $stmt = $this->pdo->prepare('INSERT INTO room_inventory (room_id, date, status) VALUES (?, ?, ?)
            ON DUPLICATE KEY UPDATE status = VALUES(status)');
        return $stmt->execute([$roomId, $date, $status]);
    }

    public function listInRange(int $roomId, string $start, string $end): array
    {
        $sql = 'SELECT room_id, date, status, price_override
                FROM room_inventory
                WHERE room_id = ? AND date >= ? AND date < ?
                ORDER BY date ASC';
        $stmt = $this->pdo->prepare($sql);
        $stmt->execute([$roomId, $start, $end]);
        return $stmt->fetchAll() ?: [];
    }
}


