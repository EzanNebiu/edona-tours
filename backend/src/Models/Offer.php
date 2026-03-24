<?php

namespace App\Models;

use App\Core\Database;

class Offer
{
    private Database $db;

    public function __construct()
    {
        $this->db = Database::getInstance();
    }

    public function getAll(): array
    {
        $sql = "SELECT * FROM offers WHERE is_active = 1 ORDER BY sort_order ASC, created_at DESC";
        return $this->db->fetchAll($sql);
    }

    public function getAllIncludingInactive(): array
    {
        $sql = "SELECT * FROM offers ORDER BY sort_order ASC, created_at DESC";
        return $this->db->fetchAll($sql);
    }

    public function getById(int $id): ?array
    {
        $sql = "SELECT * FROM offers WHERE id = ?";
        return $this->db->fetch($sql, [$id]);
    }

    public function create(array $data): int
    {
        $sql = "INSERT INTO offers (
            title, destination, country, flag, description, image_url,
            duration_nights, duration_days, price_from, currency,
            badge, badge_type, is_featured, is_active, sort_order
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";

        $this->db->query($sql, [
            $data['title'],
            $data['destination'],
            $data['country'],
            $data['flag'],
            $data['description'],
            $data['image_url'],
            $data['duration_nights'],
            $data['duration_days'],
            $data['price_from'],
            $data['currency'] ?? 'EUR',
            $data['badge'] ?? null,
            $data['badge_type'] ?? 'default',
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
        $sql = "UPDATE offers SET " . implode(', ', $fields) . " WHERE id = ?";
        
        $this->db->query($sql, $values);
        return true;
    }

    public function delete(int $id): bool
    {
        // Soft delete
        $sql = "UPDATE offers SET is_active = 0 WHERE id = ?";
        $this->db->query($sql, [$id]);
        return true;
    }

    public function updateSortOrder(int $id, int $sortOrder): bool
    {
        $sql = "UPDATE offers SET sort_order = ? WHERE id = ?";
        $this->db->query($sql, [$sortOrder, $id]);
        return true;
    }
}
