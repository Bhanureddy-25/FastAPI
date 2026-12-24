show tables;

SELECT * from users;
desc users;
SHOW COLUMNS FROM users;

ALTER TABLE users
    ADD COLUMN otp_hash VARCHAR(255) NULL,
    ADD COLUMN otp_expires_at DATETIME NULL,
    ADD COLUMN otp_sent_at DATETIME NULL,
    ADD COLUMN otp_attempts INT UNSIGNED NOT NULL DEFAULT 0;


SELECT email, is_verified, otp_sent_at, otp_expires_at
FROM users
WHERE email = 'saketh@codegnan.com';

select * from users;

CREATE TABLE IF NOT EXISTS catalog_products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    brand VARCHAR(60) NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    image VARCHAR(255) NOT NULL,
    category VARCHAR(50) NOT NULL,
    budget VARCHAR(20) NOT NULL,
    rating DECIMAL(2, 1) NOT NULL
);
show tables;