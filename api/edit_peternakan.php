<?php
require_once "koneksi.php";

$id = $_POST["id"] ?? 0;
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
$foto = $_POST["foto_lama"] ?? "";

if (!empty($_FILES["foto"]["name"])) {
  $dir = "../uploads/";
  if (!is_dir($dir)) mkdir($dir, 0777, true);
  $filename = time() . "_" . basename($_FILES["foto"]["name"]);
  move_uploaded_file($_FILES["foto"]["tmp_name"], $dir.$filename);
  $foto = "uploads/".$filename;
}

$stmt = $conn->prepare("UPDATE peternakan SET nama=?, pemilik=?, no_hp=?, kecamatan=?, desa=?, lat=?, lng=?, alamat=?, jumlah_ternak=?, status=?, foto=? WHERE id=?");
$stmt->bind_param("sssssssdsssi", $nama, $pemilik, $no_hp, $kecamatan, $desa, $lat, $lng, $alamat, $jumlah, $status, $foto, $id);
$ok = $stmt->execute();

echo json_encode(["success"=>$ok]);