<?php

namespace App\Middleware;

use App\Core\Response;

class AuthMiddleware
{
    private static function base64UrlEncode($data) {
        return rtrim(strtr(base64_encode($data), '+/', '-_'), '=');
    }

    private static function base64UrlDecode($data) {
        return base64_decode(strtr($data, '-_', '+/'));
    }

    public static function handle(): ?array
    {
        $config = require __DIR__ . '/../Config/config.php';
        
        // Check for JWT in cookie
        $token = $_COOKIE['auth_token'] ?? null;

        if (!$token) {
            Response::error('Unauthorized', 401);
            exit;
        }

        try {
            $parts = explode('.', $token);
            if (count($parts) !== 3) {
                throw new \Exception('Invalid token format');
            }

            list($header, $payload, $signature) = $parts;

            // Verify signature
            $expectedSignature = self::base64UrlEncode(
                hash_hmac('sha256', $header . "." . $payload, $config['jwt']['secret'], true)
            );

            if ($signature !== $expectedSignature) {
                throw new \Exception('Invalid signature');
            }

            $payloadData = json_decode(self::base64UrlDecode($payload), true);

            // Check expiration
            if (isset($payloadData['exp']) && $payloadData['exp'] < time()) {
                throw new \Exception('Token expired');
            }

            return $payloadData;
        } catch (\Exception $e) {
            Response::error('Invalid token', 401);
            exit;
        }
    }

    public static function generateToken(array $payload): string
    {
        $config = require __DIR__ . '/../Config/config.php';
        
        $issuedAt = time();
        $expire = $issuedAt + $config['jwt']['expiry'];

        $header = json_encode(['typ' => 'JWT', 'alg' => 'HS256']);
        
        $tokenPayload = [
            'iat' => $issuedAt,
            'exp' => $expire,
            'data' => $payload
        ];

        $base64UrlHeader = self::base64UrlEncode($header);
        $base64UrlPayload = self::base64UrlEncode(json_encode($tokenPayload));

        $signature = hash_hmac('sha256', $base64UrlHeader . "." . $base64UrlPayload, $config['jwt']['secret'], true);
        $base64UrlSignature = self::base64UrlEncode($signature);

        return $base64UrlHeader . "." . $base64UrlPayload . "." . $base64UrlSignature;
    }

    public static function setAuthCookie(string $token): void
    {
        $config = require __DIR__ . '/../Config/config.php';
        
        setcookie(
            'auth_token',
            $token,
            [
                'expires' => time() + $config['jwt']['expiry'],
                'path' => '/',
                'domain' => '',
                'secure' => false, // Set to true in production with HTTPS
                'httponly' => true,
                'samesite' => 'Lax'
            ]
        );
    }

    public static function clearAuthCookie(): void
    {
        setcookie(
            'auth_token',
            '',
            [
                'expires' => time() - 3600,
                'path' => '/',
                'httponly' => true
            ]
        );
    }
}
