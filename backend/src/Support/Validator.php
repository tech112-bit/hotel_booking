<?php
declare(strict_types=1);

namespace App\Support;

use Respect\Validation\Validator as V;

final class Validator
{
    public static function requireKeys(array $data, array $keys): array
    {
        $errors = [];
        foreach ($keys as $key) {
            if (!isset($data[$key]) || $data[$key] === '') {
                $errors[$key] = 'required';
            }
        }
        return $errors;
    }

    public static function validateBookingPayload(array $data): array
    {
        $errors = self::requireKeys($data, ['user_id','hotel_id','room_id','check_in','check_out','total_price']);
        if ($errors) { return $errors; }

        if (!V::intVal()->positive()->validate($data['user_id'])) { $errors['user_id'] = 'must be positive integer'; }
        if (!V::intVal()->positive()->validate($data['hotel_id'])) { $errors['hotel_id'] = 'must be positive integer'; }
        if (!V::intVal()->positive()->validate($data['room_id'])) { $errors['room_id'] = 'must be positive integer'; }
        if (!V::date('Y-m-d')->validate($data['check_in'])) { $errors['check_in'] = 'invalid date format YYYY-MM-DD'; }
        if (!V::date('Y-m-d')->validate($data['check_out'])) { $errors['check_out'] = 'invalid date format YYYY-MM-DD'; }
        if (!V::number()->min(0)->validate($data['total_price'])) { $errors['total_price'] = 'must be non-negative number'; }
        return $errors;
    }

    public static function validateOtpPayload(array $data, bool $verify = false): array
    {
        $keys = $verify ? ['phone','code'] : ['phone'];
        $errors = self::requireKeys($data, $keys);
        if ($errors) { return $errors; }
        if (!V::phone()->validate($data['phone'])) { $errors['phone'] = 'invalid phone'; }
        if ($verify && !V::stringType()->digit()->length(4, 8)->validate((string)$data['code'])) {
            $errors['code'] = 'invalid code';
        }
        return $errors;
    }
}


