<?php
declare(strict_types=1);

namespace App\Repositories;

use PDO;

final class BookingRepository
{
    public function __construct(private PDO $pdo) {}

    public function isRoomAvailable(int $roomId, string $checkIn, string $checkOut): bool
    {
        // Overlap if (A.start < B.end) AND (A.end > B.start)
        $sql = 'SELECT COUNT(*) AS cnt FROM bookings 
                WHERE room_id = ? AND status <> "cancelled"
                  AND (check_in < ? AND check_out > ?)';
        $stmt = $this->pdo->prepare($sql);
        $stmt->execute([$roomId, $checkOut, $checkIn]);
        $row = $stmt->fetch();
        return ((int)($row['cnt'] ?? 0)) === 0;
    }

    public function create(array $data): int
    {
        $stmt = $this->pdo->prepare('INSERT INTO bookings (user_id, hotel_id, room_id, check_in, check_out, total_price, status) VALUES (?, ?, ?, ?, ?, ?, ?)');
        $stmt->execute([
            $data['user_id'],
            $data['hotel_id'],
            $data['room_id'],
            $data['check_in'],
            $data['check_out'],
            $data['total_price'],
            $data['status'] ?? 'pending',
        ]);
        return (int)$this->pdo->lastInsertId();
    }

    public function findById(int $id): ?array
    {
        $stmt = $this->pdo->prepare('SELECT * FROM bookings WHERE id = ?');
        $stmt->execute([$id]);
        $row = $stmt->fetch();
        return $row ?: null;
    }
}


