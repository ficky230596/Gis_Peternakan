<?php
session_start();
if (!isset($_SESSION["admin_id"])) {
  header("Location: ../login.php");
  exit;
}
?>
<!doctype html>
<html lang="id">

<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Map Area - Admin</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css" rel="stylesheet">
  <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
  <link rel="stylesheet" href="https://unpkg.com/leaflet.markercluster@1.5.3/dist/MarkerCluster.css" />
  <link rel="stylesheet" href="https://unpkg.com/leaflet.markercluster@1.5.3/dist/MarkerCluster.Default.css" />
  <style>
    /* Hilangkan scroll body agar peta full screen */
    body {
      overflow: hidden;
    }

    .leaflet-popup-content-wrapper {
      border-radius: 1rem;
      padding: 0;
      overflow: hidden;
    }

    .leaflet-popup-content {
      margin: 0;
      width: 250px !important;
    }
  </style>
</head>

<body class="bg-gray-50 text-gray-800 font-sans">

  <?php include "../includes/admin_header.php"; ?>

  <div class="flex h-[calc(100vh-64px)]">
    <?php include "../includes/admin_sidebar.php"; ?>

    <main class="flex-1 relative w-full h-full">
      <!-- Peta Full Area -->
      <div id="adminMap" class="w-full h-full z-0"></div>

      <!-- Panel Filter Melayang di atas Peta -->
      <div class="absolute top-4 left-4 right-4 md:left-auto md:right-4 md:w-80 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-2xl z-10 border border-white/50 transition-all">
        <h3 class="text-sm font-bold text-gray-800 mb-3 border-b pb-2"><i class="fa-solid fa-filter text-pink-600 mr-2"></i>Filter Peta</h3>

        <div class="space-y-3">
          <div class="relative">
            <i class="fa-solid fa-search absolute left-3 top-2.5 text-gray-400 text-xs"></i>
            <input type="text" id="mapSearch" class="w-full text-xs pl-8 pr-3 py-2 rounded-lg bg-white border border-gray-200 outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500 shadow-sm" placeholder="Cari peternakan...">
          </div>

          <select id="mapKecamatan" class="w-full text-xs px-3 py-2 rounded-lg bg-white border border-gray-200 outline-none shadow-sm cursor-pointer">
            <option value="">Semua Kecamatan</option>
          </select>

          <select id="mapStatus" class="w-full text-xs px-3 py-2 rounded-lg bg-white border border-gray-200 outline-none shadow-sm cursor-pointer">
            <option value="">Semua Status</option>
            <option value="aktif">Aktif (Hijau)</option>
            <option value="tidak aktif">Tidak Aktif (Merah)</option>
          </select>

          <button id="btnResetMap" class="w-full py-2 bg-gray-100 hover:bg-gray-200 text-gray-600 text-xs font-bold rounded-lg transition-colors">
            <i class="fa-solid fa-rotate-right mr-1"></i> Reset Tampilan
          </button>
        </div>
      </div>

    </main>
  </div>

  <script src="https://cdn.jsdelivr.net/npm/axios@1.6.8/dist/axios.min.js"></script>
  <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
  <script src="https://unpkg.com/leaflet.markercluster@1.5.3/dist/leaflet.markercluster.js"></script>
  <script src="../assets/js/geo-minahasa.js"></script>
  <script src="../assets/js/admin-map.js"></script>
</body>

</html>