<?php
require_once "koneksi.php";
$id = $_POST["id"] ?? 0;
$stmt = $conn->prepare("DELETE FROM peternakan WHERE id=?");
$stmt->bind_param("i", $id);
$ok = $stmt->execute();
echo json_encode(["success"=>$ok]);