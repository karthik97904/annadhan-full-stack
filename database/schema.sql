CREATE DATABASE IF NOT EXISTS annadhan_db;
USE annadhan_db;

CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('ADMIN','DONOR','NGO','VOLUNTEER') NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS donations (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    donor_id BIGINT NOT NULL,
    food_name VARCHAR(200) NOT NULL,
    quantity VARCHAR(100) NOT NULL,
    description TEXT,
    pickup_address VARCHAR(300),
    pickup_latitude DOUBLE,
    pickup_longitude DOUBLE,
    status ENUM('AVAILABLE','ACCEPTED','PICKED_UP','DELIVERED') DEFAULT 'AVAILABLE',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (donor_id) REFERENCES users(id)
);

CREATE TABLE IF NOT EXISTS delivery_tasks (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    donation_id BIGINT NOT NULL UNIQUE,
    ngo_id BIGINT NOT NULL,
    volunteer_id BIGINT,
    status ENUM('ASSIGNED','PICKED_UP','DELIVERED') DEFAULT 'ASSIGNED',
    assigned_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    delivered_at DATETIME,
    FOREIGN KEY (donation_id) REFERENCES donations(id),
    FOREIGN KEY (ngo_id) REFERENCES users(id),
    FOREIGN KEY (volunteer_id) REFERENCES users(id)
);
