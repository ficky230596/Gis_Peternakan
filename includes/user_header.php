<?php
$currentPage = basename($_SERVER['PHP_SELF']);
?>
<header class="bg-white shadow-sm sticky top-0 z-50 border-b border-gray-100">
  <div class="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
    <!-- Logo & Title -->
    <a href="index.php" class="flex items-center gap-3 group">
      <!-- MENGGUNAKAN GAMBAR LOGO KUSTOM (FIX TERPOTONG) -->
      <div class="w-10 h-10 flex items-center justify-center group-hover:scale-105 transition-transform rounded-xl shadow-sm border border-gray-100 bg-white p-1">
        <!-- Mengubah object-cover menjadi object-contain agar logo tampil utuh -->
        <img src="assets/img/logo.png" alt="Logo SIG" class="w-full h-full object-contain">
      </div>
      <div>
        <h1 class="text-lg font-extrabold text-gray-800 leading-tight group-hover:text-pink-600 transition-colors">SIG Peternakan Babi</h1>
        <p class="text-[10px] text-pink-500 uppercase font-bold tracking-widest">Kab. Minahasa</p>
      </div>
    </a>

    <!-- Menu Desktop -->
    <nav class="hidden md:flex gap-6 text-sm font-bold text-gray-600 items-center">
      <a href="index.php" class="<?= ($currentPage == 'index.php') ? 'text-pink-600' : 'hover:text-pink-600 transition-colors' ?>">
        <i class="fa-solid fa-house mr-1"></i> Beranda
      </a>
      <a href="map.php" class="<?= ($currentPage == 'map.php') ? 'text-pink-600' : 'hover:text-pink-600 transition-colors' ?>">
        <i class="fa-solid fa-map-location-dot mr-1"></i> Peta Eksplorasi
      </a>
      <a href="tentang.php" class="<?= ($currentPage == 'tentang.php') ? 'text-pink-600' : 'hover:text-pink-600 transition-colors' ?>">
        <i class="fa-solid fa-circle-info mr-1"></i> Tentang
      </a>
      <div class="w-px h-5 bg-gray-200 mx-2"></div>
      <!-- <a href="login.php" class="bg-blue-50 text-blue-600 px-4 py-2 rounded-lg hover:bg-blue-600 hover:text-white transition-all shadow-sm">
        <i class="fa-solid fa-right-to-bracket mr-1"></i> Admin
      </a> -->
    </nav>

    <!-- Tombol Hamburger Mobile -->
    <button id="btnMobileMenu" class="md:hidden text-gray-600 hover:text-pink-600 text-2xl focus:outline-none">
      <i class="fa-solid fa-bars"></i>
    </button>
  </div>
</header>

<!-- Mobile Menu Overlay -->
<div id="mobileMenu" class="fixed inset-0 bg-white/95 backdrop-blur-md z-40 hidden flex-col justify-center items-center gap-6 animate__animated animate__fadeIn animate__faster md:hidden">
  <button id="btnCloseMenu" class="absolute top-5 right-5 text-gray-500 hover:text-red-500 text-3xl">
    <i class="fa-solid fa-times"></i>
  </button>

  <a href="index.php" class="text-2xl font-extrabold flex items-center gap-3 <?= ($currentPage == 'index.php') ? 'text-pink-600' : 'text-gray-800' ?>">
    <i class="fa-solid fa-house w-8 text-center text-xl <?= ($currentPage == 'index.php') ? 'text-pink-500' : 'text-gray-400' ?>"></i> Beranda
  </a>
  <a href="map.php" class="text-2xl font-extrabold flex items-center gap-3 <?= ($currentPage == 'map.php') ? 'text-pink-600' : 'text-gray-800' ?>">
    <i class="fa-solid fa-map-location-dot w-8 text-center text-xl <?= ($currentPage == 'map.php') ? 'text-pink-500' : 'text-gray-400' ?>"></i> Peta Eksplorasi
  </a>
  <a href="tentang.php" class="text-2xl font-extrabold flex items-center gap-3 <?= ($currentPage == 'tentang.php') ? 'text-pink-600' : 'text-gray-800' ?>">
    <i class="fa-solid fa-circle-info w-8 text-center text-xl <?= ($currentPage == 'tentang.php') ? 'text-pink-500' : 'text-gray-400' ?>"></i> Tentang Aplikasi
  </a>

  <div class="w-20 h-1 bg-gray-200 rounded-full my-4"></div>

  <!-- <a href="login.php" class="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold shadow-lg text-lg flex items-center gap-2">
    <i class="fa-solid fa-user-shield"></i> Login Admin
  </a> -->
</div>

<script>
  // Script Toggle Menu Mobile
  const btnMenu = document.getElementById('btnMobileMenu');
  const btnClose = document.getElementById('btnCloseMenu');
  const mobileMenu = document.getElementById('mobileMenu');

  if (btnMenu && btnClose && mobileMenu) {
    btnMenu.addEventListener('click', () => {
      mobileMenu.classList.remove('hidden');
      mobileMenu.classList.add('flex');
      document.body.style.overflow = 'hidden'; // Kunci scroll
    });

    btnClose.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
      mobileMenu.classList.remove('flex');
      document.body.style.overflow = 'auto'; // Buka scroll
    });
  }
</script>