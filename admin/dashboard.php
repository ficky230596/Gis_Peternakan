<?php
session_start();
if (!isset($_SESSION["admin_id"])) { header("Location: ../login.php"); exit; }
?>
<!doctype html>
<html lang="id">
<head>
  <meta charset="utf-8" />
  <title>Admin Dashboard</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css" rel="stylesheet">
  <link rel="stylesheet" href="../assets/css/admin-dashboard.css">
</head>
<body class="bg-gray-50">
  <?php include "../includes/admin_header.php"; ?>
  <?php include "../includes/admin_sidebar.php"; ?>

  <main class="md:ml-[260px] p-6">
    <h1 class="text-2xl font-bold mb-4">Dashboard</h1>
    <div class="grid md:grid-cols-4 gap-4 mb-6">
      <div class="stat-card"><div class="stat-title">Total Peternakan</div><div id="statTotal" class="stat-value">0</div></div>
      <div class="stat-card"><div class="stat-title">Aktif</div><div id="statAktif" class="stat-value">0</div></div>
      <div class="stat-card"><div class="stat-title">Tidak Aktif</div><div id="statNonaktif" class="stat-value">0</div></div>
      <div class="stat-card"><div class="stat-title">Total Ternak</div><div id="statTernak" class="stat-value">0</div></div>
    </div>
    <div class="bg-white rounded shadow p-4">
      <canvas id="chartStatus" height="120"></canvas>
    </div>
  </main>

  <?php include "../includes/admin_footer.php"; ?>

  <script src="https://cdn.jsdelivr.net/npm/axios@1.6.8/dist/axios.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.1/dist/chart.umd.min.js"></script>
  <script src="../assets/js/chart.js"></script>
  <script src="../assets/js/admin-dashboard.js"></script>
</body>
</html>