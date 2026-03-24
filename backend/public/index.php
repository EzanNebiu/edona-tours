<?php

// Load environment variables from .env file
$envFile = __DIR__ . '/../.env';
if (file_exists($envFile)) {
    $lines = file($envFile, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
    foreach ($lines as $line) {
        // Skip comments
        if (strpos(trim($line), '#') === 0) {
            continue;
        }
        
        // Parse KEY=VALUE
        if (strpos($line, '=') !== false) {
            list($key, $value) = explode('=', $line, 2);
            $key = trim($key);
            $value = trim($value);
            
            // Set environment variable if not already set
            if (!getenv($key)) {
                putenv("$key=$value");
                $_ENV[$key] = $value;
                $_SERVER[$key] = $value;
            }
        }
    }
}

// No Composer? No problem! Use our manual autoloader
if (file_exists(__DIR__ . '/../vendor/autoload.php')) {
    require_once __DIR__ . '/../vendor/autoload.php';
} else {
    require_once __DIR__ . '/../autoload.php';
}

use App\Core\Router;
use App\Middleware\CorsMiddleware;
use App\Controllers\OfferController;
use App\Controllers\DestinationController;
use App\Controllers\AuthController;
use App\Controllers\BookingController;
use App\Controllers\WebhookController;

// Initialize router
$router = new Router();

// Add CORS middleware
$router->addMiddleware([CorsMiddleware::class, 'handle']);

// Initialize controllers
$offerController = new OfferController();
$destinationController = new DestinationController();
$authController = new AuthController();
$bookingController = new BookingController();
$webhookController = new WebhookController();

// Public routes - Offers
$router->get('/offers', [$offerController, 'getAll']);
$router->get('/offers/:id', [$offerController, 'getById']);

// Public routes - Destinations
$router->get('/destinations', [$destinationController, 'getAll']);
$router->get('/destinations/:id', [$destinationController, 'getById']);

// Public routes - Bookings
$router->post('/bookings/create-intent', [$bookingController, 'createPaymentIntent']);
$router->get('/bookings/:ref', [$bookingController, 'getByRef']);

// Stripe Webhook (NO JWT required - verified by Stripe signature)
$router->post('/bookings/webhook', [$webhookController, 'handle']);

// Public routes - Newsletter
$router->post('/newsletter', [$authController, 'subscribeNewsletter']);

// Auth routes
$router->post('/auth/login', [$authController, 'login']);
$router->post('/auth/logout', [$authController, 'logout']);
$router->get('/auth/me', [$authController, 'me']);

// Admin routes - Offers
$router->post('/admin/offers', [$offerController, 'create']);
$router->post('/admin/offers/:id', [$offerController, 'update']); // POST for multipart/form-data
$router->delete('/admin/offers/:id', [$offerController, 'delete']);
$router->patch('/admin/offers/:id/reorder', [$offerController, 'reorder']);

// Admin routes - Destinations
$router->post('/admin/destinations', [$destinationController, 'create']);
$router->post('/admin/destinations/:id', [$destinationController, 'update']);
$router->delete('/admin/destinations/:id', [$destinationController, 'delete']);

// Admin routes - Bookings
$router->get('/admin/bookings', [$bookingController, 'getAllForAdmin']);
$router->patch('/admin/bookings/:id/status', [$bookingController, 'updateStatus']);

// Run the router
$router->run();
