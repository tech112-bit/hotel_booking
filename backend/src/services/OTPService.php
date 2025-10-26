<?php
declare(strict_types=1);

namespace App\Services;

use App\Config\Config;
use PDO;

final class OTPService
{
    public function __construct(private PDO $pdo)
    {
    }

    public static function generateCode(int $length = 6): string
    {
        $digits = '';
        for ($i = 0; $i < $length; $i++) {
            $digits .= random_int(0, 9);
        }
        return $digits;
    }

    public function send(string $phone, string $purpose, int $ttlSeconds = 300): array
    {
        $code = self::generateCode();
        $expiresAt = date('Y-m-d H:i:s', time() + $ttlSeconds);
        $stmt = $this->pdo->prepare('INSERT INTO otps (phone, code, expires_at, purpose) VALUES (?, ?, ?, ?)');
        $stmt->execute([$phone, $code, $expiresAt, $purpose]);
        // In real implementation, integrate SMS provider here
        return ['status' => 'queued', 'phone' => $phone, 'purpose' => $purpose];
    }

    public function verify(string $phone, string $code, string $purpose): bool
    {
        $stmt = $this->pdo->prepare('SELECT id FROM otps WHERE phone = ? AND code = ? AND purpose = ? AND expires_at > NOW() ORDER BY id DESC LIMIT 1');
        $stmt->execute([$phone, $code, $purpose]);
        $row = $stmt->fetch();
        return (bool)$row;
    }
}


