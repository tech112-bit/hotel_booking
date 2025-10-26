<?php
declare(strict_types=1);

namespace App\Controllers;

use App\Config\Config;
use App\Services\SessionService;

final class AdminController
{
    public static function dashboard(): void
    {
        header('Content-Type: application/json');
        echo json_encode(['message' => 'Admin dashboard placeholder']);
    }

    public static function bookings(): void
    {
        $session = new SessionService();
        $user = $session->user();
        if (!$user || ($user['role'] ?? 'guest') !== 'admin') {
            http_response_code(401);
            header('Content-Type: text/plain');
            echo 'Unauthorized';
            return;
        }
        $pdo = Config::pdo();
        $stmt = $pdo->prepare('SELECT * FROM bookings ORDER BY id DESC');
        $stmt->execute();
        $rows = $stmt->fetchAll() ?: [];
        $bookings = $rows;
        $view = __DIR__ . '/../views/admin/bookings.php';
        if (file_exists($view)) { require $view; return; }
        header('Content-Type: application/json');
        echo json_encode(['bookings' => $bookings]);
    }
}


