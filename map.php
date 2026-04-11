<!doctype html>
<html lang="id">

<head>
  <meta charset="utf-8" />
  <!-- user-scalable=no mencegah layar zoom otomatis saat di-scroll di HP -->
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <title>Peta Interaktif - SIG Peternakan Babi Minahasa</title>

  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css" rel="stylesheet">
  <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css" />
  <script src="https://cdn.jsdelivr.net/npm/sweetalert2@11"></script>

  <style>
    /* Kunci body 100vh untuk mencegah scroll ganda */
    html,
    body {
      height: 100vh;
      width: 100%;
      margin: 0;
      padding: 0;
      overflow: hidden;
      display: flex;
      flex-direction: column;
    }

    .custom-scrollbar::-webkit-scrollbar {
      width: 5px;
    }

    .custom-scrollbar::-webkit-scrollbar-thumb {
      background-color: #cbd5e1;
      border-radius: 10px;
    }

    .leaflet-popup-content-wrapper {
      border-radius: 1rem;
      overflow: hidden;
      padding: 0;
      box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
    }

    .leaflet-popup-content {
      margin: 0;
      width: 280px !important;
    }

    .leaflet-container {
      font-family: inherit;
    }
  </style>
</head>

<body class="bg-gray-50">

  <!-- Header -->
  <div class="z-50 shrink-0 shadow-sm relative h-[60px]">
    <?php include "includes/user_header.php"; ?>
  </div>

  <!-- Layout Utama -->
  <main class="flex flex-col md:flex-row w-full relative" style="height: calc(100vh - 60px);">

    <!-- AREA PETA (Mobile: 50% Layar atas | Desktop: Sisa Layar Kanan) -->
    <section class="w-full h-[50%] md:h-full md:flex-1 relative z-0 bg-gray-200 order-1 md:order-2 shrink-0">
      <div id="map" class="absolute inset-0 w-full h-full"></div>
    </section>

    <!-- PANEL FILTER & DAFTAR -->
    <!-- PERUBAHAN KUNCI: overflow-y-auto diletakkan di ASIDE ini, sehingga semua isinya ikut ke-scroll -->
    <aside class="w-full h-[50%] md:w-[400px] md:h-full bg-gray-50 shadow-[0_-10px_20px_rgba(0,0,0,0.1)] md:shadow-[4px_0_24px_rgba(0,0,0,0.1)] z-40 order-2 md:order-1 rounded-t-3xl md:rounded-none relative -mt-5 md:mt-0 overflow-y-auto custom-scrollbar pb-10">

      <!-- Bagian Atas: Filter Pencarian -->
      <div class="p-4 bg-white md:rounded-none rounded-t-3xl border-b border-gray-100 pt-3 md:pt-4">
        <!-- Indikator Tarik Mobile (Hanya Visual) -->
        <div class="w-12 h-1.5 bg-gray-200 rounded-full mx-auto mb-4 md:hidden"></div>

        <h2 class="text-lg font-extrabold text-gray-800 mb-3"><i class="fa-solid fa-map-location-dot text-pink-600 mr-2"></i>Eksplorasi Peternakan</h2>

        <div class="space-y-3">
          <div class="relative">
            <i class="fa-solid fa-search absolute left-3 top-2.5 text-gray-400"></i>
            <input type="text" id="searchInput" placeholder="Cari nama atau pemilik..." class="w-full pl-9 pr-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-pink-500 outline-none transition-all">
          </div>

          <div class="flex gap-2">
            <select id="kecamatanSelect" class="w-1/2 px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none cursor-pointer">
              <option value="">Semua Kec</option>
            </select>
            <select id="desaSelect" class="w-1/2 px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none cursor-pointer">
              <option value="">Semua Desa</option>
            </select>
          </div>

          <div class="flex gap-2 pt-1">
            <button id="btnLocate" class="flex-1 flex items-center justify-center gap-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-xl text-xs font-bold shadow-md transition-all active:scale-95">
              <i class="fa-solid fa-crosshairs"></i> Lokasi Saya
            </button>
            <button id="btnTerdekat" class="flex-1 flex items-center justify-center gap-1 bg-orange-500 hover:bg-orange-600 text-white py-2 rounded-xl text-xs font-bold shadow-md transition-all active:scale-95">
              <i class="fa-solid fa-route"></i> Rute Terdekat
            </button>
          </div>
        </div>
      </div>

      <!-- Bagian Bawah: Daftar Peternakan -->
      <!-- Kini div ini tidak punya height khusus, sehingga bisa memanjang ke bawah dan ditarik bersama panel filter -->
      <div id="farmListContainer" class="p-4 space-y-3">
        <div class="text-center text-gray-400 mt-6 text-sm">
          <i class="fa-solid fa-spinner fa-spin text-2xl mb-2 text-pink-400"></i><br>Memuat data...
        </div>
      </div>

    </aside>

  </main>

  <script src="https://cdn.jsdelivr.net/npm/axios@1.6.8/dist/axios.min.js"></script>
  <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
  <script src="assets/js/geo-minahasa.js"></script>
  <script src="assets/js/map-user.js"></script>
</body>

</html>