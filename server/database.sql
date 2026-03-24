-- Database: heguru_db
-- Table Structure for table `registrations`

CREATE TABLE IF NOT EXISTS `registrations` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `parent_name` varchar(100) NOT NULL,
  `child_name` varchar(100) DEFAULT NULL,
  `child_dob` date DEFAULT NULL,
  `mobile` varchar(15) NOT NULL,
  `email` varchar(100) DEFAULT NULL,
  `address` text,
  `program_name` varchar(150) NOT NULL,
  `amount` decimal(10,2) NOT NULL,
  `payment_method` varchar(50) NOT NULL,
  `payment_status` enum('PENDING','SUCCESS','FAILED') DEFAULT 'PENDING',
  `registration_date` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Example Insert Query
-- INSERT INTO `registrations` (`parent_name`, `mobile`, `program_name`, `amount`, `payment_method`, `payment_status`) VALUES ('John Doe', '9876543210', 'Right Brain Parenting', 1999.00, 'UPI', 'SUCCESS');
