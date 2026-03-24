<?php

namespace App\Controllers;

use App\Models\Booking;
use App\Models\Offer;
use App\Core\Response;
use App\Middleware\AuthMiddleware;

class BookingController
{
    private Booking $bookingModel;
    private Offer $offerModel;

    public function __construct()
    {
        $this->bookingModel = new Booking();
        $this->offerModel = new Offer();
    }

    public function createPaymentIntent(): void
    {
        $input = json_decode(file_get_contents('php://input'), true);

        // Validate required fields
        $required = ['offer_id', 'customer_name', 'customer_email', 'customer_phone', 'num_adults', 'travel_date'];
        foreach ($required as $field) {
            if (empty($input[$field])) {
                Response::error("Field '$field' is required", 422);
            }
        }

        // Fetch offer and verify it's active
        $offer = $this->offerModel->getById((int) $input['offer_id']);
        if (!$offer || !$offer['is_active']) {
            Response::error('Oferta nuk është e disponueshme', 404);
        }

        // Calculate total price
        $numAdults = (int) $input['num_adults'];
        $numChildren = (int) ($input['num_children'] ?? 0);
        $adultPrice = (float) $offer['price_from'];
        $childPrice = round($adultPrice * 0.70, 2);
        $totalAmount = ($numAdults * $adultPrice) + ($numChildren * $childPrice);
        $stripeAmount = (int) round($totalAmount * 100); // Stripe uses cents

        // Generate booking reference
        $bookingRef = $this->bookingModel->generateBookingRef();

        // Create booking record
        $bookingId = $this->bookingModel->create([
            'booking_ref' => $bookingRef,
            'offer_id' => $offer['id'],
            'customer_name' => $input['customer_name'],
            'customer_email' => $input['customer_email'],
            'customer_phone' => $input['customer_phone'],
            'num_adults' => $numAdults,
            'num_children' => $numChildren,
            'travel_date' => $input['travel_date'],
            'special_requests' => $input['special_requests'] ?? null,
            'unit_price' => $adultPrice,
            'total_amount' => $totalAmount,
            'currency' => $offer['currency'] ?? 'EUR',
            'payment_status' => 'pending',
            'booking_status' => 'pending',
        ]);

        // Create Stripe PaymentIntent
        $config = require __DIR__ . '/../Config/config.php';

        try {
            // Use Stripe API directly via cURL (no SDK needed)
            $stripeSecretKey = $config['stripe']['secret_key'];

            $ch = curl_init();
            curl_setopt($ch, CURLOPT_URL, 'https://api.stripe.com/v1/payment_intents');
            curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
            curl_setopt($ch, CURLOPT_POST, true);
            curl_setopt($ch, CURLOPT_POSTFIELDS, http_build_query([
                'amount' => $stripeAmount,
                'currency' => 'eur',
                'metadata[booking_ref]' => $bookingRef,
                'metadata[booking_id]' => $bookingId,
                'metadata[offer_id]' => $offer['id'],
                'metadata[customer]' => $input['customer_name'],
                'receipt_email' => $input['customer_email'],
                'description' => "Edona Travel — " . $offer['title'],
            ]));
            curl_setopt($ch, CURLOPT_HTTPHEADER, [
                'Authorization: Bearer ' . $stripeSecretKey,
            ]);

            $response = curl_exec($ch);
            $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
            curl_close($ch);

            if ($httpCode !== 200) {
                throw new \Exception('Stripe API error: ' . $response);
            }

            $intent = json_decode($response, true);

            // Update booking with payment intent ID
            $this->bookingModel->updatePaymentStatus($bookingId, 'pending', $intent['id']);

            // Get updated booking
            $booking = $this->bookingModel->getById($bookingId);

            Response::success([
                'clientSecret' => $intent['client_secret'],
                'bookingRef' => $bookingRef,
                'totalAmount' => $totalAmount,
                'currency' => $offer['currency'] ?? 'EUR',
                'booking' => $booking,
            ], 'Payment intent created', 201);

        } catch (\Exception $e) {
            Response::error('Gabim në krijimin e pagesës: ' . $e->getMessage(), 500);
        }
    }

    public function getByRef(string $ref): void
    {
        $booking = $this->bookingModel->getByRef($ref);
        
        if (!$booking) {
            Response::error('Rezervimi nuk u gjet', 404);
        }

        Response::success($booking);
    }

    public function getAllForAdmin(): void
    {
        AuthMiddleware::handle();
        $bookings = $this->bookingModel->getAll();
        Response::success($bookings);
    }

    public function updateStatus(string $id): void
    {
        AuthMiddleware::handle();

        $input = json_decode(file_get_contents('php://input'), true);
        
        if (empty($input['booking_status'])) {
            Response::error('booking_status is required', 422);
        }

        $booking = $this->bookingModel->getById((int) $id);
        if (!$booking) {
            Response::error('Rezervimi nuk u gjet', 404);
        }

        $this->bookingModel->updateBookingStatus((int) $id, $input['booking_status']);
        Response::success(null, 'Statusi u përditësua');
    }
}
