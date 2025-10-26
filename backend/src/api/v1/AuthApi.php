<?php
declare(strict_types=1);

namespace App\Api\V1;

use App\Config\Config;
use App\Services\OTPService;
use App\Services\GoogleAuthService;
use App\Repositories\UserRepository;
use App\Services\SessionService;
use App\Http\Request;
use App\Http\Response;
use App\Support\Validator;

final class AuthApi
{
    public static function googleSignIn(array $params = []): void
    {
        $input = Request::json();
        $idToken = (string)($input['id_token'] ?? '');
        $clientId = (string)(getenv('GOOGLE_CLIENT_ID') ?: '');
        if ($idToken === '' || $clientId === '') {
            Response::json(['errors' => ['id_token' => 'required', 'GOOGLE_CLIENT_ID' => 'missing in env']], 400); return;
        }
        $google = new GoogleAuthService();
        $payload = $google->verifyIdToken($idToken, $clientId);
        if (!$payload) { Response::json(['error' => 'Invalid Google token'], 401); return; }
        $pdo = Config::pdo();
        $users = new UserRepository($pdo);
        $user = $users->upsertGoogleUser((string)$payload['sub'], (string)($payload['name'] ?? 'Google User'), (string)($payload['email'] ?? ''));
        (new SessionService())->login($user);
        Response::json(['user' => $user]);
    }

    public static function me(array $params = []): void
    {
        $session = new SessionService();
        $user = $session->user();
        Response::json(['user' => $user], $user ? 200 : 401);
    }

    public static function logout(array $params = []): void
    {
        $session = new SessionService();
        $session->logout();
        Response::json(['ok' => true]);
    }

    public static function sendOtp(array $params = []): void
    {
        $input = json_decode(file_get_contents('php://input') ?: '[]', true) ?: [];
        $phone = (string)($input['phone'] ?? '');
        $purpose = (string)($input['purpose'] ?? 'login');
        $errors = Validator::validateOtpPayload($input, false);
        if ($errors) { Response::json(['errors' => $errors], 400); return; }
        $svc = new OTPService(Config::pdo());
        $res = $svc->send($phone, $purpose);
        Response::json($res);
    }

    public static function verifyOtp(array $params = []): void
    {
        $input = Request::json();
        $phone = (string)($input['phone'] ?? '');
        $code = (string)($input['code'] ?? '');
        $purpose = (string)($input['purpose'] ?? 'login');
        $errors = Validator::validateOtpPayload($input, true);
        if ($errors) { Response::json(['errors' => $errors], 400); return; }
        $svc = new OTPService(Config::pdo());
        $valid = $svc->verify($phone, $code, $purpose);
        Response::json(['valid' => $valid]);
    }
}


