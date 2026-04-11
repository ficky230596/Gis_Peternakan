<?php
error_reporting(0); // Mencegah warning merusak format JSON
header('Content-Type: application/json');
require_once "koneksi.php";

try {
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

  if (empty($nama) || empty($lat) || empty($lng)) {
    throw new Exception("Data wajib (Nama, Latitude, Longitude) tidak boleh kosong.");
  }

  $fotoPathArray = [];

  // Proses MULTIPLE UPLOAD FOTO
  if (isset($_FILES["foto"]) && is_array($_FILES["foto"]["name"])) {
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

  // Gabungkan array path foto dengan koma
  $fotoString = implode(",", $fotoPathArray);

  $stmt = $conn->prepare("INSERT INTO peternakan (nama, pemilik, no_hp, kecamatan, desa, lat, lng, alamat, jumlah_ternak, status, foto) VALUES (?,?,?,?,?,?,?,?,?,?,?)");
  if (!$stmt) throw new Exception("Database Error: " . $conn->error);

  // s = string, i = integer
  $stmt->bind_param("ssssssssiss", $nama, $pemilik, $no_hp, $kecamatan, $desa, $lat, $lng, $alamat, $jumlah, $status, $fotoString);

  if ($stmt->execute()) {
    echo json_encode(["success" => true, "message" => "Data berhasil ditambahkan"]);
  } else {
    throw new Exception("Gagal menyimpan ke database.");
  }
} catch (Exception $e) {
  http_response_code(400);
  echo json_encode(["error" => true, "message" => $e->getMessage()]);
}
