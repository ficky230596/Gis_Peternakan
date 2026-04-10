<!doctype html>
<html lang="id">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Peta Peternakan - SIG Minahasa</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css" rel="stylesheet">
  <link rel="stylesheet" href="assets/css/map.css">
  <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
</head>
<body class="bg-gray-50">
  <?php include "includes/user_header.php"; ?>

  <section class="max-w-7xl mx-auto px-4 py-4 map-wrap">
    <div class="bg-white rounded shadow p-4">
      <div class="flex flex-wrap gap-3 mb-3">
        <select id="kecamatanSelect" class="border rounded px-3 py-2">
          <option value="">Semua Kecamatan</option>
        </select>
        <select id="desaSelect" class="border rounded px-3 py-2">
          <option value="">Semua Desa</option>
        </select>
        <button id="btnLocate" class="px-3 py-2 bg-green-600 text-white rounded">
          <i class="fa-solid fa-location-crosshairs"></i> Lokasi Saya
        </button>
      </div>
      <div id="map" class="h-[70vh] rounded"></div>
    </div>
  </section>

  <?php include "includes/user_footer.php"; ?>

  <script src="https://cdn.jsdelivr.net/npm/axios@1.6.8/dist/axios.min.js"></script>
  <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
  <script src="assets/js/geo-minahasa.js"></script>
  <script src="assets/js/map-user.js"></script>
</body>
</html>