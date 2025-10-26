<?php
declare(strict_types=1);

// Bootstrap application
require_once __DIR__ . '/../src/bootstrap.php';
require_once __DIR__ . '/../src/routes.php';

$requestUri = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?: '/';
$requestMethod = strtoupper($_SERVER['REQUEST_METHOD'] ?? 'GET');

// CORS for dev (Vite on 5173). Adjust or tighten for production.
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin === 'http://localhost:5173' || $origin === 'http://127.0.0.1:5173') {
    header('Access-Control-Allow-Origin: ' . $origin);
    header('Vary: Origin');
    header('Access-Control-Allow-Credentials: true');
    header('Access-Control-Allow-Headers: Content-Type');
    header('Access-Control-Allow-Methods: GET,POST,OPTIONS');
}

// Handle preflight
if ($requestMethod === 'OPTIONS') {
    http_response_code(204);
    exit;
}

// Simple router dispatch with basic error handling for API routes
try {
    $responseHandled = App\Routes\dispatch($requestMethod, $requestUri);
} catch (Throwable $e) {
    if (str_starts_with($requestUri, '/api/')) {
        http_response_code(500);
        header('Content-Type: application/json');
        echo json_encode(['error' => 'Server error']);
        exit;
    }
    throw $e; // let PHP show error for non-API in dev
}

if (!$responseHandled) {
    // Fallback: basic health endpoint and 404
    if ($requestUri === '/' || $requestUri === '/health') {
        header('Content-Type: application/json');
        echo json_encode(['status' => 'ok', 'app' => 'online-hotel-booking']);
        exit;
    }

    http_response_code(404);
    header('Content-Type: application/json');
    echo json_encode(['error' => 'Not Found']);
}


