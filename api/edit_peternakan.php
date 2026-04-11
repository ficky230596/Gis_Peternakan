<?php
error_reporting(0);
header('Content-Type: application/json');
require_once "koneksi.php";

try {
  $id = isset($_POST["id"]) ? (int)$_POST["id"] : 0;
  if (empty($id)) throw new Exception("ID Peternakan tidak ditemukan.");

  $nama = $_POST["nama"] ?? "";
  $pemilik = $_POST["pemilik"] ?? "";
  $no_hp = $_POST["no_hp"] ?? "";
  $kecamatan = $_POST["kecamatan"] ?? "";
  $desa = $_POST["desa"] ?? "";
  $lat = $_POST["lat"] ?? "";
  $lng = $_POST["lng"] ?? "";
  $alamat = $_POST["alamat"] ?? "";
  $jumlah = isset($_POST["jumlah_ternak"]) ? (int)$_POST["jumlah_ternak"] : 0;
  $status = $_POST["status"] ?? "aktif";

  $hasNewPhoto = false;
  $fotoPathArray = [];

  // Proses jika ADA foto baru yang diunggah
  if (isset($_FILES["foto"]) && is_array($_FILES["foto"]["name"]) && !empty($_FILES["foto"]["name"][0])) {
    $hasNewPhoto = true;
    $dir = "../uploads/";
    if (!is_dir($dir)) mkdir($dir, 0777, true);

    $totalFiles = count($_FILES["foto"]["name"]);
    for ($i = 0; $i < $totalFiles; $i++) {
      if ($_FILES["foto"]["error"][$i] === 0) {
        $fileTmp = $_FILES["foto"]["tmp_name"][$i];
        $fileName = $_FILES["foto"]["name"][$i];

        $ext = strtolower(pathinfo($fileName, PATHINFO_EXTENSION));
        $allowed = ['jpg', 'jpeg', 'png', 'gif', 'webp'];

        if (in_array($ext, $allowed)) {
          $newFilename = time() . "_" . uniqid() . "." . $ext;
          if (move_uploaded_file($fileTmp, $dir . $newFilename)) {
            $fotoPathArray[] = "uploads/" . $newFilename;
          }
        }
      }
    }
  }

  if ($hasNewPhoto) {
    // Jika ada foto baru, timpa foto lama di database
    $fotoString = implode(",", $fotoPathArray);
    $stmt = $conn->prepare("UPDATE peternakan SET nama=?, pemilik=?, no_hp=?, kecamatan=?, desa=?, lat=?, lng=?, alamat=?, jumlah_ternak=?, status=?, foto=? WHERE id=?");
    if (!$stmt) throw new Exception("Database Error: " . $conn->error);
    $stmt->bind_param("ssssssssissi", $nama, $pemilik, $no_hp, $kecamatan, $desa, $lat, $lng, $alamat, $jumlah, $status, $fotoString, $id);
  } else {
    // Jika TIDAK ADA foto baru, biarkan foto lama utuh (update data lainnya saja)
    $stmt = $conn->prepare("UPDATE peternakan SET nama=?, pemilik=?, no_hp=?, kecamatan=?, desa=?, lat=?, lng=?, alamat=?, jumlah_ternak=?, status=? WHERE id=?");
    if (!$stmt) throw new Exception("Database Error: " . $conn->error);
    $stmt->bind_param("ssssssssisi", $nama, $pemilik, $no_hp, $kecamatan, $desa, $lat, $lng, $alamat, $jumlah, $status, $id);
  }

  if ($stmt->execute()) {
    echo json_encode(["success" => true, "message" => "Data berhasil diperbarui"]);
  } else {
    throw new Exception("Gagal mengupdate data di database.");
  }
} catch (Exception $e) {
  http_response_code(400);
  echo json_encode(["error" => true, "message" => $e->getMessage()]);
}
