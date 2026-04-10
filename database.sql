CREATE DATABASE IF NOT EXISTS sig_peternakan;
USE sig_peternakan;

CREATE TABLE admin_users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) UNIQUE,
  password_hash VARCHAR(255)
);

CREATE TABLE peternakan (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nama VARCHAR(100),
  pemilik VARCHAR(100),
  no_hp VARCHAR(30),
  kecamatan VARCHAR(100),
  desa VARCHAR(100),
  lat VARCHAR(50),
  lng VARCHAR(50),
  alamat TEXT,
  jumlah_ternak INT,
  status VARCHAR(20),
  foto VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO admin_users (username, password_hash)
VALUES ('admin', '$2y$10$9Oa3a8AQkD3W2G63WQ2J5u8Zk5kXQX54n/ELNT6PqZ3aKZ7s7pE8O');