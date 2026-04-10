<?php
require_once "koneksi.php";
$sql = "SELECT * FROM peternakan WHERE status='aktif'";
$res = $conn->query($sql);
$data = [];
while ($row = $res->fetch_assoc()) $data[] = $row;
echo json_encode($data);