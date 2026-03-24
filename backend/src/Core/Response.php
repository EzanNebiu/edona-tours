<?php

namespace App\Core;

class Response
{
    public static function json(array $data, int $statusCode = 200): void
    {
        http_response_code($statusCode);
        header('Content-Type: application/json');
        echo json_encode($data);
        exit;
    }

    public static function success($data = null, string $message = null, int $statusCode = 200): void
    {
        $response = ['success' => true];
        if ($data !== null) {
            $response['data'] = $data;
        }
        if ($message !== null) {
            $response['message'] = $message;
        }
        self::json($response, $statusCode);
    }

    public static function error(string $error, int $statusCode = 400, int $code = null): void
    {
        $response = [
            'success' => false,
            'error' => $error
        ];
        if ($code !== null) {
            $response['code'] = $code;
        }
        self::json($response, $statusCode);
    }
}
