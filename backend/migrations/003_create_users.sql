-- migrations/003_create_users.sql
CREATE TABLE IF NOT EXISTS admin_users (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  email         VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  name          VARCHAR(100),
  created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS newsletter_emails (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  email      VARCHAR(255) UNIQUE NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insert default admin user (email: admin@edonatravel.com, password: admin123)
-- Password hash for 'admin123' using ARGON2ID
INSERT INTO admin_users (email, password_hash, name) VALUES
('admin@edonatravel.com', '$argon2id$v=19$m=65536,t=4,p=1$VFBzMkdIQkRGVVFyUGpyOQ$iHSDMw7gE3FvJFvhEZPqhUUJpMGhQCxH0qVCzFjCqKE', 'Admin User');
