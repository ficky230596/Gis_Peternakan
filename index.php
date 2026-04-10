<?php session_start(); ?>
<!doctype html>
<html lang="id">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>SIG Peternakan Babi Minahasa</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css" rel="stylesheet">
  <link rel="stylesheet" href="assets/css/index.css">
</head>
<body class="bg-gray-50 text-gray-800">
  <?php include "includes/user_header.php"; ?>

  <section class="max-w-7xl mx-auto px-4 py-8 fade-in">
    <div class="grid md:grid-cols-2 gap-6 items-center">
      <div>
        <h2 class="text-3xl font-bold">Sistem Informasi Geografis Peternakan Babi</h2>
        <p class="mt-3 text-gray-600">Kabupaten Minahasa — Navigasi real-time, filter kecamatan/desa, dan rekomendasi peternakan aktif.</p>
        <div class="mt-4 flex gap-2">
          <button id="btnLocate" class="px-4 py-2 bg-green-600 text-white rounded">Ambil Lokasi Saya</button>
          <a href="map.php" class="px-4 py-2 bg-pink-600 text-white rounded">Lihat Peta</a>
        </div>
      </div>
      <div class="bg-white rounded shadow p-4">
        <div id="miniMap" class="h-64 rounded"></div>
        <p class="text-xs text-gray-500 mt-2">Mini map wilayah Minahasa.</p>
      </div>
    </div>

    <div class="grid md:grid-cols-4 gap-4 mt-8">
      <div class="stat-card">
        <div class="stat-title">Total Peternakan</div>
        <div id="statTotal" class="stat-value">0</div>
      </div>
      <div class="stat-card">
        <div class="stat-title">Aktif</div>
        <div id="statAktif" class="stat-value">0</div>
      </div>
      <div class="stat-card">
        <div class="stat-title">Tidak Aktif</div>
        <div id="statNonaktif" class="stat-value">0</div>
      </div>
      <div class="stat-card">
        <div class="stat-title">Rekomendasi Aktif</div>
        <div id="statRekom" class="stat-value">0</div>
      </div>
    </div>

    <div class="bg-white rounded shadow p-4 mt-8">
      <div class="flex flex-wrap gap-3 items-center">
        <input id="searchInput" class="border rounded px-3 py-2 w-full md:w-1/3" placeholder="Cari peternakan / pemilik">
        <select id="kecamatanSelect" class="border rounded px-3 py-2 w-full md:w-1/4">
          <option value="">Semua Kecamatan</option>
        </select>
        <select id="desaSelect" class="border rounded px-3 py-2 w-full md:w-1/4">
          <option value="">Semua Desa</option>
        </select>
      </div>
      <div class="mt-4">
        <h3 class="font-semibold">Rekomendasi Peternakan Aktif (terdekat)</h3>
        <div id="listRekom" class="mt-2 grid md:grid-cols-2 gap-3"></div>
      </div>
    </div>
  </section>

  <?php include "includes/user_footer.php"; ?>

  <script src="https://cdn.jsdelivr.net/npm/axios@1.6.8/dist/axios.min.js"></script>
  <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
  <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
  <script src="assets/js/geo-minahasa.js"></script>
  <script src="assets/js/index.js"></script>
</body>
</html>