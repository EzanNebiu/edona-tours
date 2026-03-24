<?php

namespace App\Models;

use App\Core\Database;

class Destination
{
    private Database $db;

    public function __construct()
    {
        $this->db = Database::getInstance();
    }

    public function getAll(): array
    {
        $sql = "SELECT * FROM destinations WHERE is_active = 1 ORDER BY sort_order ASC, created_at DESC";
        return $this->db->fetchAll($sql);
    }

    public function getAllIncludingInactive(): array
    {
        $sql = "SELECT * FROM destinations ORDER BY sort_order ASC, created_at DESC";
        return $this->db->fetchAll($sql);
    }

    public function getById(int $id): ?array
    {
        $sql = "SELECT * FROM destinations WHERE id = ?";
        return $this->db->fetch($sql, [$id]);
    }

    public function create(array $data): int
    {
        $sql = "INSERT INTO destinations (
            name, country, flag, region, image_url,
            offer_title, offer_description, offer_duration_nights, offer_duration_days,
            offer_price_from, currency, is_featured, is_active, sort_order
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";

        $this->db->query($sql, [
            $data['name'],
            $data['country'],
            $data['flag'],
            $data['region'] ?? '',
            $data['image_url'],
            $data['offer_title'] ?? '',
            $data['offer_description'] ?? '',
            $data['offer_duration_nights'] ?? 5,
            $data['offer_duration_days'] ?? 6,
            $data['offer_price_from'] ?? 0,
            $data['currency'] ?? 'EUR',
            $data['is_featured'] ?? false,
            $data['is_active'] ?? true,
            $data['sort_order'] ?? 0
        ]);

        return (int) $this->db->lastInsertId();
    }

    public function update(int $id, array $data): bool
    {
        $fields = [];
        $values = [];

        foreach ($data as $key => $value) {
            $fields[] = "$key = ?";
            $values[] = $value;
        }

        $values[] = $id;
        $sql = "UPDATE destinations SET " . implode(', ', $fields) . " WHERE id = ?";
        
        $this->db->query($sql, $values);
        return true;
    }

    public function delete(int $id): bool
    {
        // Soft delete
        $sql = "UPDATE destinations SET is_active = 0 WHERE id = ?";
        $this->db->query($sql, [$id]);
        return true;
    }
}
