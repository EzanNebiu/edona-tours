<?php

namespace App\Models;

use App\Core\Database;

class Booking
{
    private Database $db;

    public function __construct()
    {
        $this->db = Database::getInstance();
    }

    public function create(array $data): int
    {
        $sql = "INSERT INTO bookings (
            booking_ref, offer_id, customer_name, customer_email, customer_phone,
            num_adults, num_children, travel_date, special_requests,
            unit_price, total_amount, currency, stripe_payment_intent, payment_status, booking_status
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";

        $this->db->query($sql, [
            $data['booking_ref'],
            $data['offer_id'],
            $data['customer_name'],
            $data['customer_email'],
            $data['customer_phone'],
            $data['num_adults'],
            $data['num_children'],
            $data['travel_date'],
            $data['special_requests'] ?? null,
            $data['unit_price'],
            $data['total_amount'],
            $data['currency'] ?? 'EUR',
            $data['stripe_payment_intent'] ?? null,
            $data['payment_status'] ?? 'pending',
            $data['booking_status'] ?? 'pending',
        ]);

        return (int) $this->db->lastInsertId();
    }

    public function getById(int $id): ?array
    {
        $sql = "SELECT b.*, 
                       o.title as offer_title, o.destination as offer_destination, 
                       o.country as offer_country, o.flag as offer_flag,
                       o.image_url as offer_image_url, o.duration_nights as offer_duration_nights,
                       o.duration_days as offer_duration_days
                FROM bookings b
                LEFT JOIN offers o ON b.offer_id = o.id
                WHERE b.id = ?";
        return $this->db->fetch($sql, [$id]);
    }

    public function getByRef(string $ref): ?array
    {
        $sql = "SELECT b.*, 
                       o.title as offer_title, o.destination as offer_destination, 
                       o.country as offer_country, o.flag as offer_flag,
                       o.image_url as offer_image_url, o.duration_nights as offer_duration_nights,
                       o.duration_days as offer_duration_days
                FROM bookings b
                LEFT JOIN offers o ON b.offer_id = o.id
                WHERE b.booking_ref = ?";
        return $this->db->fetch($sql, [$ref]);
    }

    public function getByPaymentIntent(string $intentId): ?array
    {
        $sql = "SELECT * FROM bookings WHERE stripe_payment_intent = ?";
        return $this->db->fetch($sql, [$intentId]);
    }

    public function getAll(): array
    {
        $sql = "SELECT b.*, 
                       o.title as offer_title, o.destination as offer_destination, 
                       o.country as offer_country, o.flag as offer_flag
                FROM bookings b
                LEFT JOIN offers o ON b.offer_id = o.id
                ORDER BY b.created_at DESC";
        return $this->db->fetchAll($sql);
    }

    public function updatePaymentStatus(int $id, string $status, string $intentId = null): bool
    {
        if ($intentId) {
            $sql = "UPDATE bookings SET payment_status = ?, stripe_payment_intent = ? WHERE id = ?";
            $this->db->query($sql, [$status, $intentId, $id]);
        } else {
            $sql = "UPDATE bookings SET payment_status = ? WHERE id = ?";
            $this->db->query($sql, [$status, $id]);
        }
        return true;
    }

    public function updateBookingStatus(int $id, string $status): bool
    {
        $sql = "UPDATE bookings SET booking_status = ? WHERE id = ?";
        $this->db->query($sql, [$status, $id]);
        return true;
    }

    public function generateBookingRef(): string
    {
        // Get the last ID to generate next ref
        $result = $this->db->fetch("SELECT MAX(id) as max_id FROM bookings");
        $nextId = ($result['max_id'] ?? 0) + 1;
        
        return 'EDT-' . date('Y') . '-' . str_pad($nextId, 5, '0', STR_PAD_LEFT);
    }
}
