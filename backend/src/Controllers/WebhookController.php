<?php

namespace App\Controllers;

use App\Models\Booking;
use App\Core\Response;

class WebhookController
{
    private Booking $bookingModel;

    public function __construct()
    {
        $this->bookingModel = new Booking();
    }

    public function handle(): void
    {
        $payload = file_get_contents('php://input');
        $sigHeader = $_SERVER['HTTP_STRIPE_SIGNATURE'] ?? '';
        
        $config = require __DIR__ . '/../Config/config.php';
        $secret = $config['stripe']['webhook_secret'];

        try {
            // Skip verification if webhook secret is placeholder (for testing)
            if ($secret !== 'whsec_xxxx' && $secret !== 'whsec_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx') {
                // Verify webhook signature manually (no SDK needed)
                if (!$this->verifyStripeSignature($payload, $sigHeader, $secret)) {
                    http_response_code(400);
                    exit();
                }
            }
            // If webhook secret is placeholder, skip verification (TESTING ONLY)

            $event = json_decode($payload, true);
        } catch (\Exception $e) {
            http_response_code(400);
            exit();
        }

        // Handle the event
        if ($event['type'] === 'payment_intent.succeeded') {
            $intent = $event['data']['object'];
            $bookingRef = $intent['metadata']['booking_ref'] ?? null;

            if ($bookingRef) {
                $booking = $this->bookingModel->getByRef($bookingRef);
                
                if ($booking) {
                    // Update booking status
                    $this->bookingModel->updatePaymentStatus($booking['id'], 'paid');
                    $this->bookingModel->updateBookingStatus($booking['id'], 'confirmed');

                    // Send confirmation email
                    $this->sendConfirmationEmail($booking);
                }
            }
        }

        if ($event['type'] === 'payment_intent.payment_failed') {
            $intent = $event['data']['object'];
            $bookingRef = $intent['metadata']['booking_ref'] ?? null;

            if ($bookingRef) {
                $booking = $this->bookingModel->getByRef($bookingRef);
                
                if ($booking) {
                    $this->bookingModel->updatePaymentStatus($booking['id'], 'failed');
                }
            }
        }

        // Return 200 to acknowledge receipt
        http_response_code(200);
        echo json_encode(['received' => true]);
        exit();
    }

    private function verifyStripeSignature($payload, $sigHeader, $secret): bool
    {
        $elements = explode(',', $sigHeader);
        $timestamp = null;
        $signatures = [];

        foreach ($elements as $element) {
            list($key, $value) = explode('=', $element, 2);
            if ($key === 't') {
                $timestamp = $value;
            } elseif ($key === 'v1') {
                $signatures[] = $value;
            }
        }

        if (!$timestamp || empty($signatures)) {
            return false;
        }

        $signedPayload = $timestamp . '.' . $payload;
        $expectedSignature = hash_hmac('sha256', $signedPayload, $secret);

        foreach ($signatures as $signature) {
            if (hash_equals($expectedSignature, $signature)) {
                return true;
            }
        }

        return false;
    }

    private function sendConfirmationEmail(array $booking): void
    {
        $to = $booking['customer_email'];
        $subject = "✈️ Konfirmimi i Rezervimit — Edona Travel [{$booking['booking_ref']}]";
        
        $htmlMessage = $this->getEmailTemplate($booking);
        
        // Headers for HTML email
        $headers = "MIME-Version: 1.0" . "\r\n";
        $headers .= "Content-type:text/html;charset=UTF-8" . "\r\n";
        $headers .= "From: Edona Travel <info@edonatravel.com>" . "\r\n";

        // Send email
        mail($to, $subject, $htmlMessage, $headers);
    }

    private function getEmailTemplate(array $booking): string
    {
        $travelDate = date('d/m/Y', strtotime($booking['travel_date']));
        $totalTravelers = $booking['num_adults'] + $booking['num_children'];
        $totalAmount = number_format($booking['total_amount'], 2, '.', ',');

        return <<<HTML
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: #0a2240; color: white; padding: 30px; text-align: center; }
        .header h1 { margin: 0; font-size: 24px; }
        .content { padding: 30px; background: #f8f5f0; }
        .booking-ref { background: white; border: 2px solid #c9a84c; padding: 20px; text-align: center; margin: 20px 0; }
        .booking-ref .label { font-size: 12px; color: #666; }
        .booking-ref .value { font-size: 24px; font-weight: bold; color: #0a2240; margin-top: 5px; }
        .details { background: white; padding: 20px; margin: 20px 0; border-radius: 5px; }
        .details table { width: 100%; }
        .details td { padding: 8px 0; }
        .details .label { color: #666; }
        .details .value { font-weight: bold; color: #0a2240; text-align: right; }
        .footer { background: #0a2240; color: white; padding: 20px; text-align: center; font-size: 12px; }
        .footer a { color: #c9a84c; text-decoration: none; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>✈️ Edona Travel</h1>
        </div>
        
        <div class="content">
            <h2 style="color: #0a2240; text-align: center;">Rezervimi juaj u konfirmua!</h2>
            <p style="text-align: center;">Faleminderit që zgjodhët Edona Travel për udhëtimin tuaj.</p>
            
            <div class="booking-ref">
                <div class="label">Numri i Rezervimit</div>
                <div class="value">{$booking['booking_ref']}</div>
            </div>
            
            <div class="details">
                <h3 style="color: #0a2240; margin-top: 0;">Detajet e Rezervimit</h3>
                <table>
                    <tr>
                        <td class="label">Destinacioni:</td>
                        <td class="value">{$booking['offer_destination']}</td>
                    </tr>
                    <tr>
                        <td class="label">Oferta:</td>
                        <td class="value">{$booking['offer_title']}</td>
                    </tr>
                    <tr>
                        <td class="label">Data e Nisjes:</td>
                        <td class="value">{$travelDate}</td>
                    </tr>
                    <tr>
                        <td class="label">Numri i Udhëtarëve:</td>
                        <td class="value">{$totalTravelers}</td>
                    </tr>
                    <tr>
                        <td class="label">Totali i Paguar:</td>
                        <td class="value">€{$totalAmount}</td>
                    </tr>
                </table>
            </div>
            
            <p style="background: #eef4fb; padding: 15px; border-left: 4px solid #c9a84c;">
                <strong>Çfarë ndodh tani?</strong><br>
                Ekipi ynë do t'ju kontaktojë brenda 24 orëve për të finalizuar detajet e udhëtimit tuaj.
                Ju lutem mbani këtë email për referencë.
            </p>
        </div>
        
        <div class="footer">
            <p><strong>Kontakti</strong></p>
            <p>
                📞 +383 44 123 456<br>
                ✉️ <a href="mailto:info@edonatravel.com">info@edonatravel.com</a><br>
                📍 Prishtinë, Kosovë
            </p>
            <p style="margin-top: 20px; color: #999;">
                &copy; 2026 Edona Travel. Të gjitha të drejtat e rezervuara.
            </p>
        </div>
    </div>
</body>
</html>
HTML;
    }
}
