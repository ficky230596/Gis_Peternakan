<?php
require_once "koneksi.php";
$sql = "SELECT * FROM peternakan";
$res = $conn->query($sql);
$data = [];
while ($row = $res->fetch_assoc()) $data[] = $row;
header("Content-Type: application/json");
echo json_encode($data);