<?php
declare(strict_types=1);

namespace App\Models;

final class User
{
    public int $id;
    public string $name;
    public ?string $email;
    public ?string $phone;
    public ?string $googleId;
    public string $role; // guest | manager | admin
    public ?string $passwordHash;
    public ?string $createdAt;
}


