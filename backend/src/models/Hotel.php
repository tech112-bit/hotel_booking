<?php
declare(strict_types=1);

namespace App\Models;

final class Hotel
{
    public int $id;
    public int $ownerId;
    public string $name;
    public ?string $address;
    public ?string $city;
    public float $rating;
    public ?string $createdAt;
}


