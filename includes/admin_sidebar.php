<?php
// Mengambil nama file halaman yang sedang diakses (contoh: dashboard.php)
$currentPage = basename($_SERVER['PHP_SELF']);
?>

<!-- Sidebar -->
<aside id="sidebar" class="bg-white w-64 h-[calc(100vh-64px)] fixed md:sticky top-[64px] left-0 z-30 border-r border-gray-200 transform -translate-x-full md:translate-x-0 transition-transform duration-300 ease-in-out flex flex-col shadow-lg md:shadow-none">
  <div class="p-5 flex-1 overflow-y-auto">
    <h2 class="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Menu Pengelolaan</h2>
    <nav class="flex flex-col gap-2 text-sm font-semibold">

      <!-- Menu Dashboard -->
      <a href="dashboard.php" class="flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 <?= ($currentPage == 'dashboard.php') ? 'bg-pink-50 text-pink-600 shadow-sm border border-pink-100' : 'text-gray-600 hover:bg-gray-50 hover:text-pink-600 border border-transparent' ?>">
        <i class="fa-solid fa-chart-pie w-5 text-center"></i> Dashboard
      </a>

      <!-- Menu Data Peternakan -->
      <a href="peternakan.php" class="flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 <?= ($currentPage == 'peternakan.php') ? 'bg-pink-50 text-pink-600 shadow-sm border border-pink-100' : 'text-gray-600 hover:bg-gray-50 hover:text-pink-600 border border-transparent' ?>">
        <i class="fa-solid fa-table-list w-5 text-center"></i> Data Peternakan
      </a>

      <!-- Menu Map Admin -->
      <a href="map.php" class="flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 <?= ($currentPage == 'map.php') ? 'bg-pink-50 text-pink-600 shadow-sm border border-pink-100' : 'text-gray-600 hover:bg-gray-50 hover:text-pink-600 border border-transparent' ?>">
        <i class="fa-solid fa-map-location-dot w-5 text-center"></i> Map Admin
      </a>

    </nav>
  </div>

  <!-- Tombol Logout Khusus Mobile -->
  <div class="p-5 border-t border-gray-100 md:hidden">
    <a href="#" onclick="confirmLogout(event)" class="flex items-center justify-center gap-2 w-full px-4 py-3 bg-red-50 hover:bg-red-100 text-red-600 rounded-xl font-bold transition-colors">
      <i class="fa-solid fa-power-off"></i> Logout
    </a>
  </div>
</aside>

<!-- Overlay Latar Belakang Gelap untuk Mobile -->
<div id="sidebarOverlay" class="fixed inset-0 bg-gray-900/50 z-20 hidden md:hidden backdrop-blur-sm transition-opacity"></div>