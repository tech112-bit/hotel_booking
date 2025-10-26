<?php
declare(strict_types=1);

namespace App\Config;

use PDO;
use PDOException;

final class Config
{
    public static function env(string $key, ?string $default = null): ?string
    {
        $value = getenv($key);
        return $value === false ? $default : $value;
    }

    public static function db(): array
    {
        return [
            'host' => self::env('DB_HOST', '127.0.0.1'),
            'port' => (int) (self::env('DB_PORT', '3306') ?? 3306),
            'name' => self::env('DB_NAME', 'hotel_booking'),
            'user' => self::env('DB_USER', 'root'),
            'pass' => self::env('DB_PASS', ''),
            'charset' => 'utf8mb4',
        ];
    }

    public static function pdo(): PDO
    {
        $db = self::db();
        $dsn = sprintf('mysql:host=%s;port=%d;dbname=%s;charset=%s', $db['host'], $db['port'], $db['name'], $db['charset']);
        try {
            $options = [
                PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                PDO::ATTR_EMULATE_PREPARES => false, // use native prepares to harden against SQL injection
            ];
            if (defined('PDO::MYSQL_ATTR_MULTI_STATEMENTS')) {
                // prevent stacked queries (mitigates statement injection/"SQL push" attacks)
                $options[PDO::MYSQL_ATTR_MULTI_STATEMENTS] = false;
            }

            $pdo = new PDO($dsn, $db['user'], $db['pass'], $options);
            return $pdo;
        } catch (PDOException $e) {
            http_response_code(500);
            header('Content-Type: application/json');
            echo json_encode(['error' => 'Database connection failed']);
            exit;
        }
    }
}


