-- migrations/002_create_destinations.sql
CREATE TABLE IF NOT EXISTS destinations (
  id                    INT AUTO_INCREMENT PRIMARY KEY,
  name                  VARCHAR(100) NOT NULL,
  country               VARCHAR(100) NOT NULL,
  flag                  VARCHAR(10)  NOT NULL,
  region                VARCHAR(100),
  image_url             VARCHAR(500) NOT NULL,
  offer_title           VARCHAR(255),
  offer_description     TEXT,
  offer_duration_nights INT DEFAULT 5,
  offer_duration_days   INT DEFAULT 6,
  offer_price_from      DECIMAL(10,2),
  currency              VARCHAR(3) DEFAULT 'EUR',
  is_featured           TINYINT(1) DEFAULT 0,
  is_active             TINYINT(1) DEFAULT 1,
  sort_order            INT DEFAULT 0,
  created_at            TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at            TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_active (is_active),
  INDEX idx_sort (sort_order)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insert sample data
INSERT INTO destinations (name, country, flag, region, image_url, offer_title, offer_description, offer_duration_nights, offer_duration_days, offer_price_from) VALUES
('Paris', 'Francë', '🇫🇷', 'Europa Perëndimore', 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=2946', 'Ëndërr Pariziane', 'Vizitoni qytetin e dashurisë. Kulla Eiffel, Louvre, Champs-Élysées dhe më shumë.', 5, 6, 549),
('Santorini', 'Greqi', '🇬🇷', 'Ishujt Grekë', 'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?q=80&w=2835', 'Perla e Egjeut', 'Shijoni perendimin më të bukur në botë dhe arkitekturën unike të Santorinis.', 7, 8, 699),
('Barcelona', 'Spanjë', '🇪🇸', 'Europa Jugore', 'https://images.unsplash.com/photo-1583422409516-2895a77efded?q=80&w=2940', 'Art dhe Kulturë', 'Eksplorojeni artin e Gaudít, plazhet e Mesdheut dhe jetën e natës katalane.', 5, 6, 479),
('Maldive', 'Maldive', '🇲🇻', 'Oqeani Indian', 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=2865', 'Parajsa Tropikale', 'Pushime luksoze në ujërat kristalore me villa mbi ujë dhe shërbim VIP.', 7, 8, 1299),
('Roma', 'Itali', '🇮🇹', 'Europa Jugore', 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?q=80&w=2896', 'Qyteti i Përjetshëm', 'Udhëtoni nëpër histori. Koloseu, Vatikani, Fontana di Trevi dhe kuzhinën italiane.', 5, 6, 529),
('Bali', 'Indonezi', '🇮🇩', 'Azia Juglindore', 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=2938', 'Ishulli i Perëndive', 'Tempuj mistikë, plazhe të mahnitshme dhe kulturë unike balineze.', 7, 8, 799);
