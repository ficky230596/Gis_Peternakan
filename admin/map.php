<?php
session_start();
if (!isset($_SESSION["admin_id"])) { header("Location: ../login.php"); exit; }
?>
<!doctype html>
<html lang="id">
<head>
  <meta charset="utf-8" />
  <title>Map Admin</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css" rel="stylesheet">
  <link rel="stylesheet" href="../assets/css/admin-map.css">
  <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
</head>
<body class="bg-gray-50">
  <?php include "../includes/admin_header.php"; ?>
  <?php include "../includes/admin_sidebar.php"; ?>

  <main class="md:ml-[260px] p-6">
    <h1 class="text-2xl font-bold mb-3">Map Admin</h1>
    <div class="flex gap-2 mb-3">
      <select id="kecamatanSelect" class="border rounded px-3 py-2"><option value="">Semua Kecamatan</option></select>
      <select id="desaSelect" class="border rounded px-3 py-2"><option value="">Semua Desa</option></select>
    </div>
    <div id="mapAdmin" class="h-[75vh] rounded bg-white shadow"></div>
  </main>

  <?php include "../includes/admin_footer.php"; ?>

  <script src="https://cdn.jsdelivr.net/npm/axios@1.6.8/dist/axios.min.js"></script>
  <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
  <script src="../assets/js/geo-minahasa.js"></script>
  <script src="../assets/js/admin-map.js"></script>
</body>
</html>