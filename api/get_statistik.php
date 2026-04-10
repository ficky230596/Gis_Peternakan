<?php
require_once "koneksi.php";
$total = $conn->query("SELECT COUNT(*) c FROM peternakan")->fetch_assoc()["c"];
$aktif = $conn->query("SELECT COUNT(*) c FROM peternakan WHERE status='aktif'")->fetch_assoc()["c"];
$nonaktif = $conn->query("SELECT COUNT(*) c FROM peternakan WHERE status='tidak aktif'")->fetch_assoc()["c"];
$ternak = $conn->query("SELECT SUM(jumlah_ternak) s FROM peternakan")->fetch_assoc()["s"] ?? 0;

echo json_encode([
  "total" => (int)$total,
  "aktif" => (int)$aktif,
  "nonaktif" => (int)$nonaktif,
  "ternak" => (int)$ternak
]);