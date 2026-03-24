<?php

namespace App\Controllers;

use App\Models\User;
use App\Core\Response;
use App\Middleware\AuthMiddleware;

class AuthController
{
    private User $model;

    public function __construct()
    {
        $this->model = new User();
    }

    public function login(): void
    {
        $input = json_decode(file_get_contents('php://input'), true);

        if (empty($input['email']) || empty($input['password'])) {
            Response::error('Email dhe fjalëkalimi janë të detyrueshëm', 422);
        }

        $user = $this->model->findByEmail($input['email']);

        if (!$user || !$this->model->verifyPassword($user, $input['password'])) {
            Response::error('Email ose fjalëkalim i pasaktë', 401);
        }

        // Generate JWT token
        $token = AuthMiddleware::generateToken([
            'id' => $user['id'],
            'email' => $user['email']
        ]);

        // Set HTTP-only cookie
        AuthMiddleware::setAuthCookie($token);

        Response::success([
            'id' => $user['id'],
            'email' => $user['email'],
            'name' => $user['name']
        ], 'Login successful');
    }

    public function logout(): void
    {
        AuthMiddleware::clearAuthCookie();
        Response::success(null, 'Logout successful');
    }

    public function me(): void
    {
        $userData = AuthMiddleware::handle();
        
        $user = $this->model->findById($userData['data']->id);

        if (!$user) {
            Response::error('User not found', 404);
        }

        Response::success($user);
    }

    public function subscribeNewsletter(): void
    {
        $input = json_decode(file_get_contents('php://input'), true);

        if (empty($input['email']) || !filter_var($input['email'], FILTER_VALIDATE_EMAIL)) {
            Response::error('Email i vlefshëm është i detyrueshëm', 422);
        }

        $this->model->saveNewsletterEmail($input['email']);
        Response::success(null, 'Faleminderit për abonimin!');
    }
}
