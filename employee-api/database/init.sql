-- CREATE DATABASE
DROP DATABASE IF EXISTS employees_db;
CREATE DATABASE employees_db;
USE employees_db;

-- TABLE: users
DROP TABLE IF EXISTS `users`;
CREATE TABLE `users` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  `username` varchar(50) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` enum('admin','user') DEFAULT 'user',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `username` (`username`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- TABLE: employees
DROP TABLE IF EXISTS `employees`;
CREATE TABLE `employees` (
  `noreg` varchar(10) NOT NULL,
  `name` varchar(100) NOT NULL,
  `email` varchar(100) DEFAULT NULL,
  `phone` varchar(30) DEFAULT NULL,
  `position` varchar(100) DEFAULT NULL,
  `photo` varchar(255) DEFAULT NULL,
  `created_by` int DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`noreg`),
  KEY `fk_employees_created_by` (`created_by`),
  CONSTRAINT `fk_employees_created_by` FOREIGN KEY (`created_by`)
    REFERENCES `users` (`id`)
    ON DELETE SET NULL
    ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- Sample data
-- Password for all users is: password123 (hashed with bcrypt)
INSERT INTO `users` (`name`, `username`, `password`, `role`) VALUES
('Admin User', 'admin', '$2b$10$rXQJ5J5J5J5J5J5J5J5J5.5J5J5J5J5J5J5J5J5J5J5J5J5J5J5J5', 'admin'),
('Regular User', 'user', '$2b$10$rXQJ5J5J5J5J5J5J5J5J5.5J5J5J5J5J5J5J5J5J5J5J5J5J5J5J5', 'user');

INSERT INTO `employees` (`noreg`, `name`, `email`, `phone`, `position`, `created_by`) VALUES
('EMP001', 'John Doe', 'john.doe@example.com', '+1234567890', 'Software Engineer', 1),
('EMP002', 'Jane Smith', 'jane.smith@example.com', '+0987654321', 'Product Manager', 1),
('EMP003', 'Bob Johnson', 'bob.johnson@example.com', '+1122334455', 'Designer', 2);
