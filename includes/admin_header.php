<header class="bg-white shadow-sm sticky top-0 z-40 border-b border-gray-200">
  <div class="px-4 py-3 flex items-center justify-between">
    <div class="flex items-center gap-4">
      <!-- Tombol Hamburger untuk Mobile (Memanggil onclick langsung) -->
      <button id="btnHamburger" onclick="toggleSidebarGlobal()" class="md:hidden text-gray-600 hover:text-pink-600 focus:outline-none text-2xl transition-colors">
        <i class="fa-solid fa-bars"></i>
      </button>

      <div class="flex items-center gap-3">
        <!-- MENGGUNAKAN GAMBAR LOGO KUSTOM (Path menggunakan ../ karena berada di folder admin) -->
        <div class="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-md border border-gray-100 overflow-hidden p-1">
          <img src="../assets/img/logo.png" alt="Logo SIG Admin" class="w-full h-full object-contain">
        </div>
        <div>
          <h1 class="text-lg font-bold text-gray-800 leading-tight">Admin SIG</h1>
          <p class="text-[10px] text-pink-600 uppercase tracking-wider font-bold">Minahasa</p>
        </div>
      </div>
    </div>

    <div class="flex items-center gap-4">
      <div class="hidden md:block text-right">
        <div class="text-sm font-bold text-gray-800">Administrator</div>
        <div class="text-xs text-green-500 font-semibold"><i class="fa-solid fa-circle text-[8px] mr-1"></i>Online</div>
      </div>
      <!-- Tombol Logout di Header -->
      <a href="#" onclick="confirmLogout(event)" class="w-10 h-10 bg-red-50 text-red-600 rounded-full flex items-center justify-center hover:bg-red-600 hover:text-white transition-all shadow-sm" title="Logout">
        <i class="fa-solid fa-power-off"></i>
      </a>
    </div>
  </div>
</header>

<!-- SCRIPT GLOBAL (Berlaku di Semua Halaman) -->
<script src="https://cdn.jsdelivr.net/npm/sweetalert2@11"></script>
<script>
  // Fungsi Buka/Tutup Sidebar Mobile
  function toggleSidebarGlobal() {
    const sidebar = document.getElementById("sidebar");
    const overlay = document.getElementById("sidebarOverlay");
    if (sidebar && overlay) {
      sidebar.classList.toggle("-translate-x-full");
      overlay.classList.toggle("hidden");
    }
  }

  // Fungsi Konfirmasi Keluar (Logout)
  function confirmLogout(e) {
    e.preventDefault();
    Swal.fire({
      title: 'Yakin ingin keluar?',
      text: "Sesi admin Anda akan diakhiri.",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#ef4444',
      cancelButtonColor: '#6b7280',
      confirmButtonText: '<i class="fa-solid fa-right-from-bracket"></i> Ya, Keluar',
      cancelButtonText: 'Batal'
    }).then((result) => {
      if (result.isConfirmed) {
        Swal.fire({
          title: 'Membuka Sesi...',
          allowOutsideClick: false,
          showConfirmButton: false,
          didOpen: () => {
            Swal.showLoading();
          }
        });
        window.location.href = "../logout.php";
      }
    });
  }
</script>