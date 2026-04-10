<?php
require_once "koneksi.php";

$nama = $_POST["nama"] ?? "";
$pemilik = $_POST["pemilik"] ?? "";
$no_hp = $_POST["no_hp"] ?? "";
$kecamatan = $_POST["kecamatan"] ?? "";
$desa = $_POST["desa"] ?? "";
$lat = $_POST["lat"] ?? "";
$lng = $_POST["lng"] ?? "";
$alamat = $_POST["alamat"] ?? "";
$jumlah = $_POST["jumlah_ternak"] ?? 0;
$status = $_POST["status"] ?? "aktif";

$foto = "";
if (!empty($_FILES["foto"]["name"])) {
  $dir = "../uploads/";
  if (!is_dir($dir)) mkdir($dir, 0777, true);
  $filename = time() . "_" . basename($_FILES["foto"]["name"]);
  move_uploaded_file($_FILES["foto"]["tmp_name"], $dir.$filename);
  $foto = "uploads/".$filename;
}

$stmt = $conn->prepare("INSERT INTO peternakan (nama, pemilik, no_hp, kecamatan, desa, lat, lng, alamat, jumlah_ternak, status, foto) VALUES (?,?,?,?,?,?,?,?,?,?,?)");
$stmt->bind_param("ssssssssdss", $nama, $pemilik, $no_hp, $kecamatan, $desa, $lat, $lng, $alamat, $jumlah, $status, $foto);
$ok = $stmt->execute();

echo json_encode(["success"=>$ok]);