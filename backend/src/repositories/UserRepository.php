<?php
declare(strict_types=1);

namespace App\Repositories;

use PDO;

final class UserRepository
{
    public function __construct(private PDO $pdo) {}

    public function findById(int $id): ?array
    {
        $stmt = $this->pdo->prepare('SELECT * FROM users WHERE id = ?');
        $stmt->execute([$id]);
        $row = $stmt->fetch();
        return $row ?: null;
    }

    public function findByGoogleId(string $googleId): ?array
    {
        $stmt = $this->pdo->prepare('SELECT * FROM users WHERE google_id = ?');
        $stmt->execute([$googleId]);
        $row = $stmt->fetch();
        return $row ?: null;
    }

    public function upsertGoogleUser(string $googleId, string $name, string $email): array
    {
        $existing = $this->findByGoogleId($googleId);
        if ($existing) { return $existing; }
        $stmt = $this->pdo->prepare('INSERT INTO users (name, email, google_id, role) VALUES (?, ?, ?, "guest")');
        $stmt->execute([$name, $email, $googleId]);
        $id = (int)$this->pdo->lastInsertId();
        return $this->findById($id) ?? ['id' => $id, 'name' => $name, 'email' => $email, 'google_id' => $googleId];
    }
}


