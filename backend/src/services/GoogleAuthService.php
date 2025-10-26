<?php
declare(strict_types=1);

namespace App\Services;

final class GoogleAuthService
{
    public function verifyIdToken(string $idToken, string $expectedClientId): ?array
    {
        if ($idToken === '' || $expectedClientId === '') {
            return null;
        }
        $url = 'https://oauth2.googleapis.com/tokeninfo?id_token=' . urlencode($idToken);
        $ctx = stream_context_create([
            'http' => [
                'method' => 'GET',
                'timeout' => 5,
                'ignore_errors' => true,
            ],
        ]);
        $res = @file_get_contents($url, false, $ctx);
        if ($res === false) {
            return null;
        }
        $payload = json_decode($res, true);
        if (!is_array($payload)) {
            return null;
        }
        // aud must match our client id
        if (($payload['aud'] ?? '') !== $expectedClientId) {
            return null;
        }
        // exp must be in the future if present
        if (isset($payload['exp']) && time() >= (int)$payload['exp']) {
            return null;
        }
        return $payload;
    }
}


