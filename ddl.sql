CREATE DATABASE IF NOT EXISTS nutech_wallet;
USE nutech_wallet;

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    password VARCHAR(255) NOT NULL,
    profile_image VARCHAR(255) DEFAULT 'https://yoururl.com/profile.jpeg',
    balance INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE services (
    service_code VARCHAR(50) PRIMARY KEY,
    service_name VARCHAR(100) NOT NULL,
    service_icon VARCHAR(255) NOT NULL,
    service_tariff INT NOT NULL
);

CREATE TABLE banners (
    banner_name VARCHAR(100) NOT NULL,
    banner_image VARCHAR(255) NOT NULL,
    description TEXT NOT NULL
);

CREATE TABLE transactions (
    invoice_number VARCHAR(100) PRIMARY KEY,
    user_id INT NOT NULL,
    transaction_type ENUM('TOPUP', 'PAYMENT') NOT NULL,
    description VARCHAR(255) NOT NULL,
    total_amount INT NOT NULL,
    created_on TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Masukkan data dummy untuk Services dan Banner
INSERT INTO services (service_code, service_name, service_icon, service_tariff) VALUES 
('PAJAK', 'Pajak PBB', 'https://nutech-integrasi.app/dummy.jpg', 40000),
('PLN', 'Listrik', 'https://nutech-integrasi.app/dummy.jpg', 10000),
('PULSA', 'Pulsa', 'https://nutech-integrasi.app/dummy.jpg', 40000);

INSERT INTO banners (banner_name, banner_image, description) VALUES
('Banner 1', 'https://nutech-integrasi.app/dummy.jpg', 'Banner 1'),
('Banner 2', 'https://nutech-integrasi.app/dummy.jpg', 'Banner 2');