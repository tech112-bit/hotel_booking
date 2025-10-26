<?php
declare(strict_types=1);

namespace App\Controllers;

final class HotelController
{
    public static function publicList(array $params = []): void
    {
        $hotels = [
            ['id' => 1, 'name' => 'Grand Plaza', 'city' => 'Lagos'],
            ['id' => 2, 'name' => 'Sea Breeze Resort', 'city' => 'Accra'],
        ];

        $title = 'Hotels';
        $viewFile = __DIR__ . '/../views/public/hotels.php';
        if (file_exists($viewFile)) {
            // Variables exposed to the template: $title, $hotels
            require $viewFile;
            return;
        }
        header('Content-Type: text/plain');
        echo "Template not found.";
    }
}


