<?php
declare(strict_types=1);

namespace App\Services;

final class SessionService
{
    private const USER_KEY = 'auth_user';

    public function login(array $user): void
    {
        $_SESSION[self::USER_KEY] = [
            'id' => $user['id'] ?? null,
            'name' => $user['name'] ?? null,
            'email' => $user['email'] ?? null,
            'role' => $user['role'] ?? 'guest',
        ];
    }

    public function user(): ?array
    {
        return $_SESSION[self::USER_KEY] ?? null;
    }

    public function logout(): void
    {
        unset($_SESSION[self::USER_KEY]);
    }
}


