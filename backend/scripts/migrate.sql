-- Minimal schema for core entities (simplified)
CREATE TABLE IF NOT EXISTS users (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(190) UNIQUE,
  phone VARCHAR(40),
  google_id VARCHAR(120),
  role ENUM('guest','manager','admin') DEFAULT 'guest',
  password_hash VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS hotels (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  owner_id BIGINT UNSIGNED,
  name VARCHAR(160) NOT NULL,
  address VARCHAR(255),
  city VARCHAR(120),
  rating DECIMAL(3,2) DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX (owner_id),
  UNIQUE KEY unique_owner_name (owner_id, name)
);

CREATE TABLE IF NOT EXISTS rooms (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  hotel_id BIGINT UNSIGNED NOT NULL,
  room_type VARCHAR(100) NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  capacity INT NOT NULL DEFAULT 1,
  description TEXT,
  INDEX (hotel_id),
  UNIQUE KEY unique_hotel_room_type (hotel_id, room_type)
);

CREATE TABLE IF NOT EXISTS room_inventory (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  room_id BIGINT UNSIGNED NOT NULL,
  date DATE NOT NULL,
  status ENUM('available','booked','blocked') DEFAULT 'available',
  price_override DECIMAL(10,2),
  UNIQUE KEY room_date_unique (room_id, date)
);

CREATE TABLE IF NOT EXISTS bookings (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id BIGINT UNSIGNED NOT NULL,
  hotel_id BIGINT UNSIGNED NOT NULL,
  room_id BIGINT UNSIGNED NOT NULL,
  check_in DATE NOT NULL,
  check_out DATE NOT NULL,
  total_price DECIMAL(10,2) NOT NULL,
  status ENUM('pending','confirmed','cancelled') DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX (user_id),
  INDEX (hotel_id),
  INDEX (room_id)
);

CREATE TABLE IF NOT EXISTS payments (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  booking_id BIGINT UNSIGNED NOT NULL,
  amount DECIMAL(10,2) NOT NULL,
  method VARCHAR(60),
  status ENUM('initiated','success','failed') DEFAULT 'initiated',
  tx_ref VARCHAR(120),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX (booking_id)
);

CREATE TABLE IF NOT EXISTS otps (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id BIGINT UNSIGNED,
  phone VARCHAR(40),
  code VARCHAR(20) NOT NULL,
  expires_at DATETIME NOT NULL,
  purpose VARCHAR(40) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS notifications (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  type VARCHAR(20) NOT NULL,
  `to` VARCHAR(190) NOT NULL,
  payload JSON,
  status ENUM('queued','sent','failed') DEFAULT 'queued',
  sent_at DATETIME,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Seed data
INSERT INTO hotels (owner_id, name, address, city, rating) VALUES
  (1, 'Grand Plaza', '123 City Rd', 'Lagos', 4.5),
  (1, 'Sea Breeze Resort', '45 Beach Ave', 'Accra', 4.2)
ON DUPLICATE KEY UPDATE name = VALUES(name);

INSERT INTO rooms (hotel_id, room_type, price, capacity, description) VALUES
  (1, 'Deluxe', 120.00, 2, 'Comfortable room with city view'),
  (1, 'Suite', 220.00, 3, 'Spacious suite with lounge area'),
  (2, 'Standard', 80.00, 2, 'Cozy room near the beach')
ON DUPLICATE KEY UPDATE price = VALUES(price);

-- Seed some inventory for next 10 days for room 1 and 2
INSERT INTO room_inventory (room_id, date, status)
SELECT 1, DATE_ADD(CURDATE(), INTERVAL seq DAY), 'available'
FROM (
  SELECT 0 AS seq UNION ALL SELECT 1 UNION ALL SELECT 2 UNION ALL SELECT 3 UNION ALL SELECT 4
  UNION ALL SELECT 5 UNION ALL SELECT 6 UNION ALL SELECT 7 UNION ALL SELECT 8 UNION ALL SELECT 9
) AS days
ON DUPLICATE KEY UPDATE status = VALUES(status);

INSERT INTO room_inventory (room_id, date, status)
SELECT 2, DATE_ADD(CURDATE(), INTERVAL seq DAY), 'available'
FROM (
  SELECT 0 AS seq UNION ALL SELECT 1 UNION ALL SELECT 2 UNION ALL SELECT 3 UNION ALL SELECT 4
  UNION ALL SELECT 5 UNION ALL SELECT 6 UNION ALL SELECT 7 UNION ALL SELECT 8 UNION ALL SELECT 9
) AS days
ON DUPLICATE KEY UPDATE status = VALUES(status);



