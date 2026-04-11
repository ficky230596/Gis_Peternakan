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
  <title>Dashboard - Admin</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css" rel="stylesheet">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css" />
  <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
</head>

<body class="bg-gray-50 text-gray-800 font-sans overflow-x-hidden">

  <?php include "../includes/admin_header.php"; ?>

  <div class="flex">
    <?php include "../includes/admin_sidebar.php"; ?>

    <main class="flex-1 p-4 md:p-8 overflow-y-auto w-full h-[calc(100vh-64px)]">

      <!-- Welcome Banner -->
      <div class="bg-gradient-to-r from-pink-600 to-rose-400 rounded-3xl p-6 md:p-8 text-white shadow-lg flex flex-col md:flex-row items-center justify-between gap-4 animate__animated animate__fadeInDown">
        <div>
          <h1 class="text-2xl md:text-3xl font-extrabold mb-2">Selamat Datang, Administrator! 👋</h1>
          <p class="text-pink-100 text-sm md:text-base">Pantau statistik, sebaran wilayah, dan kelola seluruh data peternakan babi di Kabupaten Minahasa dari satu tempat.</p>
        </div>
        <div class="bg-white/20 p-3 rounded-2xl backdrop-blur-md border border-white/30 hidden md:block">
          <i class="fa-solid fa-chart-line fa-3x text-white opacity-90"></i>
        </div>
      </div>

      <!-- Statistik Cards -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8 animate__animated animate__fadeInUp">

        <div class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between hover:-translate-y-1 transition-transform">
          <div>
            <p class="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Total Peternakan</p>
            <h3 id="statTotal" class="text-3xl font-extrabold text-gray-800">0</h3>
          </div>
          <div class="w-14 h-14 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center text-2xl shadow-inner"><i class="fa-solid fa-layer-group"></i></div>
        </div>

        <div class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between hover:-translate-y-1 transition-transform">
          <div>
            <p class="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Peternakan Aktif</p>
            <h3 id="statAktif" class="text-3xl font-extrabold text-green-600">0</h3>
          </div>
          <div class="w-14 h-14 bg-green-50 text-green-500 rounded-xl flex items-center justify-center text-2xl shadow-inner"><i class="fa-solid fa-check-circle"></i></div>
        </div>

        <div class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between hover:-translate-y-1 transition-transform">
          <div>
            <p class="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Tidak Aktif</p>
            <h3 id="statNonAktif" class="text-3xl font-extrabold text-red-600">0</h3>
          </div>
          <div class="w-14 h-14 bg-red-50 text-red-500 rounded-xl flex items-center justify-center text-2xl shadow-inner"><i class="fa-solid fa-times-circle"></i></div>
        </div>

        <div class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between hover:-translate-y-1 transition-transform">
          <div>
            <p class="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Total Populasi</p>
            <h3 id="statPopulasi" class="text-3xl font-extrabold text-orange-500">0</h3>
          </div>
          <div class="w-14 h-14 bg-orange-50 text-orange-500 rounded-xl flex items-center justify-center text-2xl shadow-inner"><i class="fa-solid fa-piggy-bank"></i></div>
        </div>

      </div>

      <!-- Charts Section -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6 animate__animated animate__fadeInUp animate__delay-1s">

        <div class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 lg:col-span-2">
          <h2 class="text-base font-bold text-gray-800 mb-4 border-l-4 border-pink-500 pl-3">Sebaran Peternakan per Kecamatan</h2>
          <div class="w-full h-72">
            <canvas id="barChart"></canvas>
          </div>
        </div>

        <div class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h2 class="text-base font-bold text-gray-800 mb-4 border-l-4 border-pink-500 pl-3">Rasio Status Aktif</h2>
          <div class="w-full h-64 flex justify-center">
            <canvas id="pieChart"></canvas>
          </div>
        </div>

      </div>

      <!-- Recent Data -->
      <div class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mt-6 animate__animated animate__fadeInUp animate__delay-1s mb-10">
        <div class="flex justify-between items-center mb-4 border-l-4 border-pink-500 pl-3">
          <h2 class="text-base font-bold text-gray-800">Data Baru Ditambahkan</h2>
          <a href="peternakan.php" class="text-sm text-pink-600 font-bold hover:underline">Lihat Semua &rarr;</a>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-left text-sm whitespace-nowrap">
            <thead class="bg-gray-50 text-gray-500 uppercase text-[10px] tracking-wider">
              <tr>
                <th class="py-3 px-4 rounded-tl-lg rounded-bl-lg">Nama Peternakan</th>
                <th class="py-3 px-4">Kecamatan</th>
                <th class="py-3 px-4 text-center">Jumlah</th>
                <th class="py-3 px-4 rounded-tr-lg rounded-br-lg text-center">Status</th>
              </tr>
            </thead>
            <tbody id="recentTable" class="divide-y divide-gray-100">
              <tr>
                <td colspan="4" class="text-center py-4 text-gray-400">Memuat data...</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

    </main>
  </div>

  <script src="https://cdn.jsdelivr.net/npm/axios@1.6.8/dist/axios.min.js"></script>
  <script src="../assets/js/admin-dashboard.js"></script>
</body>

</html>