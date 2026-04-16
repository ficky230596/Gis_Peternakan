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
  <title>Data Peternakan - Admin</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css" rel="stylesheet">
  <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css" />
  <link rel="stylesheet" href="../assets/css/admin-peternakan.css">
  <style>
    ::-webkit-scrollbar {
      width: 6px;
      height: 6px;
    }

    ::-webkit-scrollbar-thumb {
      background: #cbd5e1;
      border-radius: 4px;
    }
  </style>
</head>

<body class="bg-gray-50 text-gray-800 font-sans overflow-x-hidden">

  <?php include "../includes/admin_header.php"; ?>

  <div class="flex">
    <?php include "../includes/admin_sidebar.php"; ?>

    <main class="flex-1 p-4 md:p-8 overflow-hidden w-full flex flex-col gap-6">

      <!-- Header Halaman -->
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 class="text-2xl md:text-3xl font-bold text-gray-800">Manajemen Peternakan</h1>
          <p class="text-sm text-gray-500 mt-1">Kelola data, lokasi, dan status peternakan babi.</p>
        </div>
        <button id="btnTambah" class="px-5 py-2.5 bg-pink-600 hover:bg-pink-700 text-white font-bold rounded-xl shadow-lg hover:shadow-pink-500/30 transition-all flex items-center justify-center gap-2">
          <i class="fa-solid fa-plus"></i> Tambah Data
        </button>
      </div>

      <!-- Kotak Utama Data -->
      <div class="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex-1 mb-8">
        <div class="flex flex-col md:flex-row gap-3 mb-4">
          <div class="relative flex-grow">
            <i class="fa-solid fa-search absolute left-3 top-3 text-gray-400"></i>
            <input id="searchInput" class="border-2 border-gray-200 rounded-xl pl-10 pr-4 py-2 w-full focus:border-pink-500 focus:ring-0 outline-none" placeholder="Cari nama atau pemilik...">
          </div>
          <select id="kecamatanSelect" class="border-2 border-gray-200 rounded-xl px-4 py-2 bg-gray-50 focus:border-pink-500 outline-none md:w-48">
            <option value="">Semua Kecamatan</option>
          </select>
          <select id="desaSelect" class="border-2 border-gray-200 rounded-xl px-4 py-2 bg-gray-50 focus:border-pink-500 outline-none md:w-48">
            <option value="">Semua Desa</option>
          </select>
        </div>

        <div class="overflow-x-auto rounded-xl border border-gray-200">
          <table class="min-w-full text-sm text-left">
            <thead class="bg-gray-50 text-gray-600">
              <tr>
                <th class="p-4 font-bold border-b">Nama Peternakan</th>
                <th class="p-4 font-bold border-b">Pemilik</th>
                <th class="p-4 font-bold border-b">Lokasi</th>
                <th class="p-4 font-bold border-b text-center">Jml Ternak</th>
                <th class="p-4 font-bold border-b text-center">Status</th>
                <th class="p-4 font-bold border-b text-center">Aksi</th>
              </tr>
            </thead>
            <tbody id="tableBody" class="divide-y divide-gray-100"></tbody>
          </table>
        </div>
      </div>

    </main>
  </div>

  <!-- Modal Tambah/Edit -->
  <div id="modal" class="fixed inset-0 bg-gray-900/60 hidden items-center justify-center z-50 backdrop-blur-sm p-4 overflow-y-auto">
    <div class="bg-white w-full max-w-5xl rounded-2xl shadow-2xl animate__animated animate__zoomIn animate__faster my-auto">

      <div class="flex justify-between items-center p-5 border-b border-gray-100 bg-gray-50 rounded-t-2xl">
        <h3 id="modalTitle" class="text-xl font-bold text-gray-800"><i class="fa-solid fa-pen-to-square text-pink-600 mr-2"></i> Form Peternakan</h3>
        <button id="btnClose" class="text-gray-400 hover:text-red-500 text-2xl transition-colors">&times;</button>
      </div>

      <div class="p-5 overflow-y-auto max-h-[70vh]">
        <div class="grid md:grid-cols-2 gap-6">

          <div class="space-y-4">
            <div><label class="text-xs font-bold text-gray-500 uppercase">Nama Peternakan</label><input id="nama" class="w-full border-2 rounded-lg px-3 py-2 mt-1 focus:border-pink-500 outline-none"></div>
            <div><label class="text-xs font-bold text-gray-500 uppercase">Nama Pemilik</label><input id="pemilik" class="w-full border-2 rounded-lg px-3 py-2 mt-1 focus:border-pink-500 outline-none"></div>
            <div><label class="text-xs font-bold text-gray-500 uppercase">No HP/Kontak</label><input id="no_hp" type="number" class="w-full border-2 rounded-lg px-3 py-2 mt-1 focus:border-pink-500 outline-none"></div>
            <div class="grid grid-cols-2 gap-3">
              <div><label class="text-xs font-bold text-gray-500 uppercase">Jumlah Ternak</label><input id="jumlah_ternak" type="number" class="w-full border-2 rounded-lg px-3 py-2 mt-1 focus:border-pink-500 outline-none"></div>
              <div>
                <label class="text-xs font-bold text-gray-500 uppercase">Status</label>
                <select id="status" class="w-full border-2 rounded-lg px-3 py-2 mt-1 focus:border-pink-500 outline-none bg-gray-50">
                  <option value="aktif">Aktif</option>
                  <option value="tidak aktif">Tidak Aktif</option>
                </select>
              </div>
            </div>

            <div><label class="text-xs font-bold text-gray-500 uppercase">Alamat Lengkap</label><textarea id="alamat" rows="2" class="w-full border-2 rounded-lg px-3 py-2 mt-1 focus:border-pink-500 outline-none"></textarea></div>

            <!-- TEMPAT UPLOAD FOTO BERTAHAP -->
            <div class="border-2 border-dashed border-gray-300 rounded-xl p-4 bg-gray-50">
              <div class="flex justify-between items-center mb-2">
                <label class="text-xs font-bold text-gray-600 uppercase"><i class="fa-solid fa-images text-pink-500"></i> Galeri Foto</label>
                <button type="button" onclick="document.getElementById('foto').click()" class="text-xs bg-pink-100 text-pink-700 font-bold px-3 py-1 rounded-lg hover:bg-pink-200 transition">
                  <i class="fa-solid fa-plus"></i> Tambah Foto
                </button>
              </div>
              <!-- Input file disembunyikan, dipanggil via tombol di atas -->
              <input id="foto" type="file" multiple class="hidden" accept="image/*">

              <!-- Wadah Foto Baru -->
              <div id="fotoPreviewContainer" class="flex flex-wrap gap-3 mt-3"></div>

              <!-- Keterangan (Opsional) -->
              <p class="text-[10px] text-gray-400 mt-2">*Anda bisa menambahkan foto satu per satu tanpa menghapus yang sudah dipilih sebelumnya.</p>
            </div>
          </div>

          <div class="space-y-4 flex flex-col">
            <div class="grid grid-cols-2 gap-3">
              <div><label class="text-xs font-bold text-gray-500 uppercase">Kecamatan</label><select id="kecamatan" class="w-full border-2 rounded-lg px-3 py-2 mt-1 bg-gray-50 focus:border-pink-500 outline-none">
                  <option value="">Pilih</option>
                </select></div>
              <div><label class="text-xs font-bold text-gray-500 uppercase">Desa</label><select id="desa" class="w-full border-2 rounded-lg px-3 py-2 mt-1 bg-gray-50 focus:border-pink-500 outline-none">
                  <option value="">Pilih</option>
                </select></div>
            </div>
            <div class="grid grid-cols-2 gap-3">
              <div><label class="text-xs font-bold text-gray-500 uppercase">Latitude</label><input id="lat" class="w-full border-2 rounded-lg px-3 py-2 mt-1 bg-gray-100 focus:border-pink-500 outline-none"></div>
              <div><label class="text-xs font-bold text-gray-500 uppercase">Longitude</label><input id="lng" class="w-full border-2 rounded-lg px-3 py-2 mt-1 bg-gray-100 focus:border-pink-500 outline-none"></div>
            </div>
            <div class="mt-2 flex-1 flex flex-col">
              <label class="text-xs font-bold text-pink-600 uppercase mb-2 block"><i class="fa-solid fa-location-dot"></i> Tandai Lokasi di Peta</label>
              <div id="mapPick" class="w-full h-full min-h-[300px] border-2 border-gray-200 rounded-xl z-0"></div>
            </div>
          </div>

        </div>
      </div>

      <div class="p-5 border-t border-gray-100 flex justify-end gap-3 bg-gray-50 rounded-b-2xl">
        <button id="btnCancelModal" class="px-5 py-2.5 bg-white border border-gray-300 text-gray-700 font-bold rounded-xl hover:bg-gray-100 transition-colors">Batal</button>
        <button id="btnSave" class="px-5 py-2.5 bg-pink-600 text-white font-bold rounded-xl hover:bg-pink-700 shadow-md transition-colors"><i class="fa-solid fa-save mr-2"></i> Simpan Data</button>
      </div>

    </div>
  </div>

  <?php include "../includes/admin_footer.php"; ?>

  <script src="https://cdn.jsdelivr.net/npm/axios@1.6.8/dist/axios.min.js"></script>
  <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/sweetalert2@11"></script>
  <script src="../assets/js/geo-minahasa.js"></script>
  <script src="../assets/js/admin-peternakan.js"></script>
</body>

</html>