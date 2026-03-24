<?php

return [
    'db' => [
        'host' => getenv('DB_HOST') ?: 'localhost',
        'name' => getenv('DB_NAME') ?: 'edona_travel',
        'user' => getenv('DB_USER') ?: 'root',
        'pass' => getenv('DB_PASS') ?: '',
        'charset' => 'utf8mb4'
    ],
    'jwt' => [
        'secret' => getenv('JWT_SECRET') ?: 'your-secret-key-change-this-in-production',
        'expiry' => 86400 * 7 // 7 days
    ],
    'cors' => [
        'allowed_origins' => ['http://localhost:5173', 'http://localhost:3000']
    ],
    'upload' => [
        'max_size' => 5 * 1024 * 1024, // 5MB
        'allowed_types' => ['image/jpeg', 'image/png', 'image/webp'],
        'upload_dir' => __DIR__ . '/../../public/uploads/'
    ],
    'stripe' => [
        'publishable_key' => getenv('STRIPE_PUBLISHABLE_KEY') ?: 'pk_test_xxxx',
        'secret_key' => getenv('STRIPE_SECRET_KEY') ?: 'sk_test_xxxx',
        'webhook_secret' => getenv('STRIPE_WEBHOOK_SECRET') ?: 'whsec_xxxx',
    ]
];
