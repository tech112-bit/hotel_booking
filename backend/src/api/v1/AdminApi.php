<?php
declare(strict_types=1);

namespace App\Api\V1;

use App\Config\Config;
use App\Http\Request;
use App\Http\Response;
use App\Repositories\RoomInventoryRepository;
use App\Services\SessionService;

final class AdminApi
{
    public static function setInventoryStatus(array $params = []): void
    {
        $session = new SessionService();
        $user = $session->user();
        if (!$user || ($user['role'] ?? 'guest') !== 'admin') { Response::json(['error' => 'Unauthorized'], 401); return; }
        $input = Request::json();
        $roomId = (int)($input['room_id'] ?? 0);
        $date = (string)($input['date'] ?? '');
        $status = (string)($input['status'] ?? 'available');
        if ($roomId <= 0 || $date === '' || !in_array($status, ['available','booked','blocked'], true)) {
            Response::json(['error' => 'Invalid payload'], 400); return;
        }
        $repo = new RoomInventoryRepository(Config::pdo());
        $ok = $repo->setStatus($roomId, $date, $status);
        Response::json(['ok' => $ok]);
    }

    public static function listInventory(array $params = []): void
    {
        $session = new SessionService();
        $user = $session->user();
        if (!$user || ($user['role'] ?? 'guest') !== 'admin') { Response::json(['error' => 'Unauthorized'], 401); return; }
        $input = Request::json();
        $roomId = (int)($input['room_id'] ?? 0);
        $start = (string)($input['start'] ?? '');
        $end = (string)($input['end'] ?? '');
        if ($roomId <= 0 || $start === '' || $end === '' || $start >= $end) { Response::json(['error' => 'Invalid payload'], 400); return; }
        $repo = new RoomInventoryRepository(Config::pdo());
        $rows = $repo->listInRange($roomId, $start, $end);
        Response::json(['inventory' => $rows]);
    }
}


