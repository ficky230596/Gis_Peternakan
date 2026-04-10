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
  <title>Data Peternakan</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css" rel="stylesheet">
  <link rel="stylesheet" href="../assets/css/admin-peternakan.css">
</head>

<body class="bg-gray-50">
  <?php include "../includes/admin_header.php"; ?>
  <?php include "../includes/admin_sidebar.php"; ?>

  <main class="md:ml-[260px] p-6">
    <div class="flex items-center justify-between">
      <h1 class="text-2xl font-bold">Data Peternakan</h1>
      <button id="btnTambah" class="px-4 py-2 bg-pink-600 text-white rounded"><i class="fa-solid fa-plus"></i> Tambah</button>
    </div>
    <div class="bg-white p-4 rounded shadow mt-4">
      <div class="flex flex-wrap gap-3 mb-3">
        <input id="searchInput" class="border rounded px-3 py-2 w-full md:w-1/3" placeholder="Cari nama/pemilik">
        <select id="kecamatanSelect" class="border rounded px-3 py-2">
          <option value="">Semua Kecamatan</option>
        </select>
        <select id="desaSelect" class="border rounded px-3 py-2">
          <option value="">Semua Desa</option>
        </select>
      </div>
      <div class="overflow-auto">
        <table class="min-w-full text-sm">
          <thead>
            <tr class="bg-gray-100">
              <th class="p-2 text-left">Nama</th>
              <th class="p-2 text-left">Pemilik</th>
              <th class="p-2 text-left">Kecamatan</th>
              <th class="p-2 text-left">Desa</th>
              <th class="p-2 text-left">Jumlah</th>
              <th class="p-2 text-left">Status</th>
              <th class="p-2 text-left">Aksi</th>
            </tr>
          </thead>
          <tbody id="tableBody"></tbody>
        </table>
      </div>
    </div>
  </main>

  <!-- Modal -->
  <div id="modal" class="fixed inset-0 bg-black/50 hidden items-center justify-center z-50">
    <div class="bg-white w-full max-w-2xl rounded p-4">
      <div class="flex justify-between items-center mb-2">
        <h3 id="modalTitle" class="font-bold">Tambah Peternakan</h3>
        <button id="btnClose" class="text-gray-600">&times;</button>
      </div>
      <div class="grid md:grid-cols-2 gap-3">
        <input id="nama" class="border rounded px-3 py-2" placeholder="Nama Peternakan">
        <input id="pemilik" class="border rounded px-3 py-2" placeholder="Pemilik">
        <input id="no_hp" class="border rounded px-3 py-2" placeholder="No HP">
        <input id="jumlah_ternak" type="number" class="border rounded px-3 py-2" placeholder="Jumlah Ternak">
        <select id="status" class="border rounded px-3 py-2">
          <option value="aktif">Aktif</option>
          <option value="tidak aktif">Tidak Aktif</option>
        </select>
        <input id="alamat" class="border rounded px-3 py-2" placeholder="Alamat">
        <select id="kecamatan" class="border rounded px-3 py-2">
          <option value="">Pilih Kecamatan</option>
        </select>
        <select id="desa" class="border rounded px-3 py-2">
          <option value="">Pilih Desa</option>
        </select>
        <input id="lat" class="border rounded px-3 py-2" placeholder="Latitude">
        <input id="lng" class="border rounded px-3 py-2" placeholder="Longitude">
        <input id="foto" type="file" class="border rounded px-3 py-2" accept="image/*">
      </div>
      <div class="mt-3">
        <div id="mapPick" class="h-64 rounded"></div>
        <p class="text-xs text-gray-500 mt-1">Klik peta untuk ambil koordinat.</p>
      </div>
      <div class="flex justify-end gap-2 mt-4">
        <button id="btnSave" class="px-4 py-2 bg-pink-600 text-white rounded">Simpan</button>
      </div>
    </div>
  </div>

  <?php include "../includes/admin_footer.php"; ?>

  <script src="https://cdn.jsdelivr.net/npm/axios@1.6.8/dist/axios.min.js"></script>
  <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
  <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
  <script src="https://cdn.jsdelivr.net/npm/sweetalert2@11"></script>
  <script src="../assets/js/geo-minahasa.js"></script>
  <script src="../assets/js/admin-peternakan.js"></script>
</body>

</html>