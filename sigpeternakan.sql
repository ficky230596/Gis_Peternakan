-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Waktu pembuatan: 11 Apr 2026 pada 11.34
-- Versi server: 10.4.32-MariaDB
-- Versi PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `sig_peternakan`
--

-- --------------------------------------------------------

--
-- Struktur dari tabel `admin_users`
--

CREATE TABLE `admin_users` (
  `id` int(11) NOT NULL,
  `username` varchar(50) DEFAULT NULL,
  `password_hash` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `admin_users`
--

INSERT INTO `admin_users` (`id`, `username`, `password_hash`) VALUES
(1, 'admin', '$2y$10$HsZ8XoQh6UjVAlvc4UqzMetDsFN75HrLXyHzoU8StEeTdcEg3GqvO');

-- --------------------------------------------------------

--
-- Struktur dari tabel `peternakan`
--

CREATE TABLE `peternakan` (
  `id` int(11) NOT NULL,
  `nama` varchar(100) DEFAULT NULL,
  `pemilik` varchar(100) DEFAULT NULL,
  `no_hp` varchar(30) DEFAULT NULL,
  `kecamatan` varchar(100) DEFAULT NULL,
  `desa` varchar(100) DEFAULT NULL,
  `lat` varchar(50) DEFAULT NULL,
  `lng` varchar(50) DEFAULT NULL,
  `alamat` text DEFAULT NULL,
  `jumlah_ternak` int(11) DEFAULT NULL,
  `status` varchar(20) DEFAULT NULL,
  `foto` varchar(255) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `peternakan`
--

INSERT INTO `peternakan` (`id`, `nama`, `pemilik`, `no_hp`, `kecamatan`, `desa`, `lat`, `lng`, `alamat`, `jumlah_ternak`, `status`, `foto`, `created_at`) VALUES
(2, 'Coba', 'Ficky', '24125423556', 'TondanoUtara', 'Wulauan', '1.3111183245171092', '124.9162002947578', 'Jalan Raden Soeprapto, Ranowangko, Tondano, Minahasa, Sulawesi Utara, Sulawesi, 95614, Indonesia', 20, 'aktif', 'uploads/1775891931_69d9f5db70dd3.png,uploads/1775891931_69d9f5db70ff2.jpg', '2026-04-10 19:07:46'),
(3, 'B2 MAJU', 'Friska', '082237890', 'TondanoTimur', 'Toulour', '1.2879103089472137', '124.91432980240891', 'Kiniar, Toulour, Minahasa, Sulawesi Utara, Sulawesi, 95617, Indonesia', 20, 'tidak aktif', 'uploads/1775891641_69d9f4b9aa6ba.png,uploads/1775891641_69d9f4b9aa89d.jpeg', '2026-04-11 06:20:42'),
(4, 'Bukan main', 'Yanti', '6378568979', 'TondanoSelatan', 'Peleloan', '1.246506235148038', '124.89596311741806', 'Peleloan, Minahasa, Sulawesi Utara, Sulawesi, 95618, Indonesia', 30, 'aktif', 'uploads/1775890835_IMG-20221124-WA0029.jpg', '2026-04-11 06:59:46'),
(5, 'Buruh Babi', 'Angga', '54546', 'TondanoTimur', 'Liningaan', '1.3001007444395694', '124.91411792654603', 'Jalan Raden Soeprapto, Liningaan, Tondano, Minahasa, Sulawesi Utara, Sulawesi, 95617, Indonesia', 67, 'aktif', 'uploads/1775891534_69d9f44ea45a2.png,uploads/1775891534_69d9f44ea4762.png', '2026-04-11 07:12:14');

--
-- Indexes for dumped tables
--

--
-- Indeks untuk tabel `admin_users`
--
ALTER TABLE `admin_users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `username` (`username`);

--
-- Indeks untuk tabel `peternakan`
--
ALTER TABLE `peternakan`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT untuk tabel yang dibuang
--

--
-- AUTO_INCREMENT untuk tabel `admin_users`
--
ALTER TABLE `admin_users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT untuk tabel `peternakan`
--
ALTER TABLE `peternakan`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
