CREATE DATABASE if not EXISTS shopease 
CHARACTER SET utf8mb4;

create TABLE if not EXISTS users (
    id int AUTO_INCREMENT PRIMARY key,
    name VARCHAR(50) NOT null,
    email VARCHAR(254) not null UNIQUE,
    password_hash VARCHAR(255) not NULL,
    is_verified BOOLEAN not NULL DEFAULT FALSE,
    created_at TIMESTAMP not NULL DEFAULT CURRENT_TIMESTAMP
);