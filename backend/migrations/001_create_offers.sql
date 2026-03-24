-- migrations/001_create_offers.sql
CREATE TABLE IF NOT EXISTS offers (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  title         VARCHAR(255) NOT NULL,
  destination   VARCHAR(100) NOT NULL,
  country       VARCHAR(100) NOT NULL,
  flag          VARCHAR(10)  NOT NULL,
  description   TEXT,
  image_url     VARCHAR(500) NOT NULL,
  duration_nights INT NOT NULL DEFAULT 7,
  duration_days   INT NOT NULL DEFAULT 8,
  price_from    DECIMAL(10,2) NOT NULL,
  currency      VARCHAR(3) NOT NULL DEFAULT 'EUR',
  badge         VARCHAR(50),
  badge_type    ENUM('hot','default','luxury') DEFAULT 'default',
  is_featured   TINYINT(1) NOT NULL DEFAULT 0,
  is_active     TINYINT(1) NOT NULL DEFAULT 1,
  sort_order    INT NOT NULL DEFAULT 0,
  created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_active (is_active),
  INDEX idx_sort (sort_order)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insert sample data
INSERT INTO offers (title, destination, country, flag, description, image_url, duration_nights, duration_days, price_from, badge, badge_type, is_featured) VALUES
('Paketa Ekskluzive në Stamboll', 'Stamboll', 'Turqi', '🇹🇷', 'Zbuloni qytetin magjik ku lindja takon perëndimin. Vizitë e guiduar në Xhaminë Blu, Pallatin Topkapi dhe Bazarin e Madh.', 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?q=80&w=2942', 7, 8, 399, 'Super Ofertë', 'hot', 1),
('Pushime në Antalya', 'Antalya', 'Turqi', '🇹🇷', 'Shijoni plazhet e mrekullueshme të Rivierës Turke me hotel 5 yje me gjithçka të përfshirë.', 'https://images.unsplash.com/photo-1605641461615-b153780c64c4?q=80&w=2940', 7, 8, 450, 'Limituar', 'default', 0),
('Eksploroni Dubaiin', 'Dubai', 'Emiratet e Bashkuara Arabe', '🇦🇪', 'Një përvojë luksoze në qytetin e ardhmërisë. Burj Khalifa, Dubai Mall dhe safari në shkretëtirë.', 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=2940', 5, 6, 899, 'Premium', 'luxury', 0);
