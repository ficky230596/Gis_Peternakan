<?php session_start(); ?>
<!doctype html>
<html lang="id">

<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
  <title>SIG Peternakan Babi Minahasa</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css" rel="stylesheet">
  <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css" />
</head>

<body class="bg-gray-50 text-gray-800 font-sans">

  <?php include "includes/user_header.php"; ?>

  <!-- Hero Section -->
  <section class="max-w-7xl mx-auto px-4 py-8 md:py-16">
    <div class="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden flex flex-col md:flex-row">
      <div class="p-8 md:p-12 md:w-1/2 flex flex-col justify-center">
        <div class="inline-block bg-pink-100 text-pink-600 text-[10px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full mb-4 w-max">
          Sistem Informasi Geografis
        </div>
        <h2 class="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight mb-4">Pemetaan Peternakan Babi di Minahasa</h2>
        <p class="text-gray-500 mb-8 leading-relaxed">Platform digital untuk memantau sebaran populasi, status operasional, dan navigasi rute jalan raya (Dijkstra) menuju peternakan secara real-time.</p>
        <div class="flex flex-wrap gap-3">
          <a href="map.php" class="px-6 py-3 bg-pink-600 hover:bg-pink-700 text-white font-bold rounded-xl shadow-lg hover:shadow-pink-500/30 transition-all flex items-center gap-2">
            <i class="fa-solid fa-map-location-dot"></i> Buka Peta
          </a>
          <button id="btnLocate" class="px-6 py-3 bg-blue-50 hover:bg-blue-100 text-blue-600 font-bold rounded-xl border border-blue-200 transition-all flex items-center gap-2">
            <i class="fa-solid fa-location-crosshairs"></i> Lokasi Saya
          </button>
        </div>
      </div>
      <div class="md:w-1/2 bg-gray-100 relative min-h-[300px] md:min-h-full">
        <div id="miniMap" class="absolute inset-0 z-0"></div>
        <div class="absolute bottom-4 right-4 bg-white/90 backdrop-blur px-3 py-2 rounded-lg text-[10px] font-bold text-gray-600 shadow-md border border-white z-10">
          <i class="fa-solid fa-satellite text-pink-500 mr-1"></i> Live Map Preview
        </div>
      </div>
    </div>
  </section>

  <!-- Statistik -->
  <section class="max-w-7xl mx-auto px-4 pb-8">
    <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
      <div class="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-center items-center text-center hover:-translate-y-1 transition-transform">
        <i class="fa-solid fa-layer-group text-blue-500 text-2xl mb-2"></i>
        <p class="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Total Data</p>
        <h3 id="statTotal" class="text-2xl font-extrabold text-gray-800 mt-1">0</h3>
      </div>
      <div class="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-center items-center text-center hover:-translate-y-1 transition-transform">
        <i class="fa-solid fa-check-circle text-green-500 text-2xl mb-2"></i>
        <p class="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Peternakan Aktif</p>
        <h3 id="statAktif" class="text-2xl font-extrabold text-gray-800 mt-1">0</h3>
      </div>
      <div class="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-center items-center text-center hover:-translate-y-1 transition-transform">
        <i class="fa-solid fa-times-circle text-red-500 text-2xl mb-2"></i>
        <p class="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Tidak Aktif</p>
        <h3 id="statNonaktif" class="text-2xl font-extrabold text-gray-800 mt-1">0</h3>
      </div>
      <div class="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-center items-center text-center hover:-translate-y-1 transition-transform">
        <i class="fa-solid fa-piggy-bank text-orange-500 text-2xl mb-2"></i>
        <p class="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Total Ternak</p>
        <h3 id="statPopulasi" class="text-2xl font-extrabold text-gray-800 mt-1">0</h3>
      </div>
    </div>
  </section>

  <!-- Filter & Rekomendasi Terdekat -->
  <section class="max-w-7xl mx-auto px-4 pb-16">
    <div class="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 md:p-8">

      <div class="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <div>
          <h3 class="text-xl font-extrabold text-gray-800">Direktori Peternakan</h3>
          <p class="text-xs text-gray-500 mt-1">Cari dan temukan peternakan terdekat dengan Anda.</p>
        </div>

        <div class="flex flex-col sm:flex-row gap-2 w-full md:w-auto">
          <div class="relative w-full sm:w-48">
            <i class="fa-solid fa-search absolute left-3 top-2.5 text-gray-400 text-xs"></i>
            <input id="searchInput" class="w-full text-xs pl-8 pr-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:border-pink-500 outline-none" placeholder="Cari nama/pemilik...">
          </div>
          <select id="kecamatanSelect" class="w-full sm:w-36 text-xs px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg outline-none">
            <option value="">Kecamatan</option>
          </select>
          <select id="desaSelect" class="w-full sm:w-36 text-xs px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg outline-none">
            <option value="">Desa</option>
          </select>
        </div>
      </div>

      <div id="listRekom" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <!-- Loader / Data dirender dari JS -->
        <div class="col-span-full text-center py-10 text-gray-400 text-sm">
          <i class="fa-solid fa-spinner fa-spin text-2xl mb-2 text-pink-400"></i><br>Menyiapkan data...
        </div>
      </div>

    </div>
  </section>

  <?php include "includes/user_footer.php"; ?>

  <script src="https://cdn.jsdelivr.net/npm/axios@1.6.8/dist/axios.min.js"></script>
  <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/sweetalert2@11"></script>
  <script src="assets/js/geo-minahasa.js"></script>

  <!-- Script Khusus Index/Beranda -->
  <script>
    let map, userMarker;
    let peternakanData = [];

    async function initMiniMap() {
      map = L.map("miniMap", {
        zoomControl: false,
        scrollWheelZoom: false
      }).setView([1.25, 124.85], 9);
      L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png').addTo(map);

      const {
        kab
      } = await getMinahasaOnly();
      L.geoJSON(kab, {
        style: {
          color: "#ec4899",
          weight: 2,
          fillOpacity: 0.05
        }
      }).addTo(map);
    }

    async function loadData() {
      try {
        const res = await axios.get("api/get_peternakan.php");
        peternakanData = res.data;

        const aktif = peternakanData.filter(d => d.status === 'aktif');
        document.getElementById('statTotal').innerText = peternakanData.length;
        document.getElementById('statAktif').innerText = aktif.length;
        document.getElementById('statNonaktif').innerText = peternakanData.length - aktif.length;
        document.getElementById('statPopulasi').innerText = peternakanData.reduce((sum, d) => sum + (parseInt(d.jumlah_ternak) || 0), 0);

        // Render Marker Mini Map
        peternakanData.forEach(p => {
          const color = p.status === 'aktif' ? 'green' : 'red';
          L.circleMarker([p.lat, p.lng], {
            radius: 3,
            color,
            fillColor: color,
            fillOpacity: 1
          }).addTo(map);
        });

        // Filter Select
        const {
          kec,
          desa
        } = await getMinahasaOnly();
        const kecSelect = document.getElementById("kecamatanSelect");
        const desaSelect = document.getElementById("desaSelect");

        [...new Set(kec.features.map(f => f.properties.NAME_3))].sort().forEach(n => {
          kecSelect.innerHTML += `<option value="${n}">${n}</option>`;
        });

        kecSelect.onchange = () => {
          desaSelect.innerHTML = `<option value="">Desa</option>`;
          const feats = desa.features.filter(f => !kecSelect.value || f.properties.NAME_3 === kecSelect.value);
          [...new Set(feats.map(f => f.properties.NAME_4))].sort().forEach(n => {
            desaSelect.innerHTML += `<option value="${n}">${n}</option>`;
          });
          renderList();
        };

        desaSelect.onchange = renderList;
        document.getElementById("searchInput").oninput = renderList;

        renderList();
      } catch (e) {
        console.error(e);
      }
    }

    function renderList(userLat = null, userLng = null) {
      const q = document.getElementById("searchInput").value.toLowerCase();
      const k = document.getElementById("kecamatanSelect").value;
      const d = document.getElementById("desaSelect").value;

      let filtered = peternakanData.filter(p => {
        return (!q || p.nama.toLowerCase().includes(q) || (p.pemilik || "").toLowerCase().includes(q)) &&
          (!k || p.kecamatan === k) && (!d || p.desa === d);
      });

      // Jika GPS Nyala, urutkan dari yang terdekat (garis lurus)
      if (userLat && userLng) {
        filtered = filtered.map(p => {
          const R = 6371;
          const dLat = (p.lat - userLat) * Math.PI / 180;
          const dLon = (p.lng - userLng) * Math.PI / 180;
          const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(userLat * Math.PI / 180) * Math.cos(p.lat * Math.PI / 180) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
          const jarakKm = R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
          return {
            ...p,
            jarakLurus: jarakKm
          };
        }).sort((a, b) => a.jarakLurus - b.jarakLurus);
      } else {
        // Default sort by status Aktif
        filtered.sort((a, b) => a.status === 'aktif' ? -1 : 1);
      }

      const listDiv = document.getElementById("listRekom");
      listDiv.innerHTML = "";

      if (filtered.length === 0) {
        listDiv.innerHTML = `<div class="col-span-full text-center text-gray-400 text-sm">Tidak ada peternakan ditemukan.</div>`;
        return;
      }

      // Ambil maksimal 9 data untuk ditampilkan di beranda
      filtered.slice(0, 9).forEach(p => {
        let img = "https://via.placeholder.com/300x150?text=Tanpa+Foto";
        if (p.foto) {
          const f = p.foto.split(',');
          if (f[0].trim()) img = f[0].trim();
        }

        const badge = p.status === 'aktif' ? '<span class="bg-green-500 text-white px-2 py-1 rounded text-[9px] font-bold uppercase shadow">Aktif</span>' : '<span class="bg-red-500 text-white px-2 py-1 rounded text-[9px] font-bold uppercase shadow">Nonaktif</span>';

        let jarakInfo = '';
        if (p.jarakLurus !== undefined) {
          jarakInfo = `<span class="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded-lg"><i class="fa-solid fa-location-arrow"></i> ${p.jarakLurus.toFixed(1)} km</span>`;
        }

        listDiv.innerHTML += `
          <div class="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group flex flex-col">
            <div class="h-32 w-full bg-cover bg-center relative" style="background-image: url('${img}')">
              <div class="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
              <div class="absolute top-2 right-2">${badge}</div>
              <div class="absolute bottom-2 left-3 right-2">
                <h3 class="text-white font-extrabold text-sm leading-tight group-hover:text-pink-300 transition-colors">${p.nama}</h3>
                <p class="text-gray-300 text-[10px] font-bold uppercase"><i class="fa-solid fa-map-pin"></i> ${p.kecamatan}, ${p.desa}</p>
              </div>
            </div>
            <div class="p-4 flex-1 flex flex-col justify-between">
              <div class="text-xs text-gray-500 space-y-1 mb-3">
                <div class="flex justify-between items-center"><span class="font-bold uppercase text-[9px] text-gray-400">Pemilik:</span> <span class="text-gray-700 font-semibold">${p.pemilik||'-'}</span></div>
                <div class="flex justify-between items-center"><span class="font-bold uppercase text-[9px] text-gray-400">Populasi:</span> <span class="text-blue-600 font-extrabold">${p.jumlah_ternak} Ekor</span></div>
              </div>
              <div class="flex items-center justify-between mt-auto pt-3 border-t border-gray-50">
                 ${jarakInfo}
                 <a href="map.php?lat=${p.lat}&lng=${p.lng}&autoRoute=true" class="bg-pink-50 hover:bg-pink-100 text-pink-600 text-xs font-bold py-1.5 px-3 rounded-lg ml-auto transition-colors">
                   Buka Rute &rarr;
                 </a>
              </div>
            </div>
          </div>
        `;
      });
    }

    // Tombol Ambil Lokasi GPS
    document.getElementById("btnLocate").addEventListener("click", () => {
      Swal.fire({
        title: 'Mencari Lokasi...',
        toast: true,
        position: 'top-end',
        showConfirmButton: false,
        didOpen: () => Swal.showLoading()
      });

      navigator.geolocation.getCurrentPosition((pos) => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;
        Swal.close();

        if (userMarker) map.removeLayer(userMarker);

        const iconUser = L.divIcon({
          html: '<div class="bg-blue-500 text-white rounded-full w-4 h-4 border-2 border-white shadow-lg animate-ping"></div>',
          className: ''
        });
        userMarker = L.marker([lat, lng], {
          icon: iconUser
        }).addTo(map);
        map.flyTo([lat, lng], 13);

        renderList(lat, lng);

        Swal.fire({
          icon: 'success',
          title: 'Lokasi Terdeteksi',
          text: 'Daftar di bawah kini diurutkan dari yang terdekat.',
          timer: 3000,
          showConfirmButton: false,
          toast: true,
          position: 'top-end'
        });
      }, (err) => {
        Swal.close();
        Swal.fire({
          icon: 'error',
          title: 'Gagal',
          text: 'Pastikan GPS menyala dan izin browser diberikan.'
        });
      });
    });

    initMiniMap().then(loadData);
  </script>
</body>

</html>