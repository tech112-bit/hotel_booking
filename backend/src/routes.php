<?php
declare(strict_types=1);

namespace App\Routes;

use App\Api\V1\AuthApi;
use App\Api\V1\BookingApi;
use App\Api\V1\AdminApi;
use App\Controllers\HotelController;

/**
 * Register routes and dispatch simple requests.
 */
function routes(): array
{
    return [
        // Auth
        ['POST', '/api/v1/auth/google', [AuthApi::class, 'googleSignIn']],
        ['POST', '/api/v1/auth/otp/send', [AuthApi::class, 'sendOtp']],
        ['POST', '/api/v1/auth/otp/verify', [AuthApi::class, 'verifyOtp']],
        ['GET', '/api/v1/auth/me', [AuthApi::class, 'me']],
        ['POST', '/api/v1/auth/logout', [AuthApi::class, 'logout']],

        // Hotels / Rooms
        ['GET', '/api/v1/hotels', [BookingApi::class, 'listHotels']],
        ['GET', '/api/v1/hotels/(?P<id>\d+)/rooms', [BookingApi::class, 'listRooms']],

        // Bookings
        ['POST', '/api/v1/bookings', [BookingApi::class, 'createBooking']]
        ,
        // Public HTML route
        ['GET', '/hotels', [HotelController::class, 'publicList']],
        ['GET', '/admin/bookings', [\App\Controllers\AdminController::class, 'bookings']],
        // Admin API
        ['POST', '/api/v1/admin/inventory/status', [AdminApi::class, 'setInventoryStatus']],
        ['POST', '/api/v1/admin/inventory/list', [AdminApi::class, 'listInventory']]
    ];
}

function dispatch(string $method, string $path): bool
{
    foreach (routes() as [$routeMethod, $routePattern, $handler]) {
        if ($method !== $routeMethod) {
            continue;
        }
        $regex = '#^' . $routePattern . '$#';
        if (preg_match($regex, $path, $matches)) {
            $params = array_filter($matches, 'is_string', ARRAY_FILTER_USE_KEY);
            // Apply default headers by convention: JSON for /api/*, leave others to handlers
            if (str_starts_with($path, '/api/')) {
                header('Content-Type: application/json');
            }
            call_user_func($handler, $params);
            return true;
        }
    }
    return false;
}


