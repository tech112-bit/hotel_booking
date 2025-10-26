<?php
declare(strict_types=1);

namespace App\Repositories;

use PDO;

final class HotelRepository
{
    public function __construct(private PDO $pdo) {}

    public function listAll(): array
    {
        $stmt = $this->pdo->prepare('SELECT id, name, city, rating FROM hotels ORDER BY id');
        $stmt->execute();
        return $stmt->fetchAll() ?: [];
    }
}


