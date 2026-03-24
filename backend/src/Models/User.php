<?php

namespace App\Models;

use App\Core\Database;

class User
{
    private Database $db;

    public function __construct()
    {
        $this->db = Database::getInstance();
    }

    public function findByEmail(string $email): ?array
    {
        $sql = "SELECT * FROM admin_users WHERE email = ?";
        return $this->db->fetch($sql, [$email]);
    }

    public function findById(int $id): ?array
    {
        $sql = "SELECT id, email, name, created_at FROM admin_users WHERE id = ?";
        return $this->db->fetch($sql, [$id]);
    }

    public function create(string $email, string $password, string $name = ''): int
    {
        $passwordHash = password_hash($password, PASSWORD_ARGON2ID);
        
        $sql = "INSERT INTO admin_users (email, password_hash, name) VALUES (?, ?, ?)";
        $this->db->query($sql, [$email, $passwordHash, $name]);

        return (int) $this->db->lastInsertId();
    }

    public function verifyPassword(array $user, string $password): bool
    {
        return password_verify($password, $user['password_hash']);
    }

    public function saveNewsletterEmail(string $email): bool
    {
        try {
            $sql = "INSERT INTO newsletter_emails (email) VALUES (?)";
            $this->db->query($sql, [$email]);
            return true;
        } catch (\PDOException $e) {
            // Email already exists (unique constraint)
            if ($e->getCode() == 23000) {
                return true; // Already subscribed
            }
            throw $e;
        }
    }

    public function getNewsletterCount(): int
    {
        $sql = "SELECT COUNT(*) as count FROM newsletter_emails";
        $result = $this->db->fetch($sql);
        return (int) ($result['count'] ?? 0);
    }
}
