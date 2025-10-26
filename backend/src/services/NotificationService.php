<?php
declare(strict_types=1);

namespace App\Services;

final class NotificationService
{
    public function queue(string $type, string $to, array $payload): bool
    {
        // Placeholder: push to DB table notifications or external service
        return true;
    }
}


