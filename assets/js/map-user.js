// KUNCI API OPENROUTESERVICE (ORS) - DIJKSTRA ROUTING
const ORS_KEY = "eyJvcmciOiI1YjNjZTM1OTc4NTExMTAwMDFjZjYyNDgiLCJpZCI6IjM1YjEwNzIwZTEzNzQ0NTA5ODljYTNjNGJiY2M3MTVlIiwiaCI6Im11cm11cjY0In0=";

let map, userMarker, routeLine, targetMarker;
let kabGeo, kecamatanGeo, desaGeo;
let peternakanData = [];
let batasKabLayer, batasKecLayer, batasDesaLayer, layerControl;
let selectedKecLayer, selectedDesaLayer;

const kecSelect = document.getElementById("kecamatanSelect");
const desaSelect = document.getElementById("desaSelect");
const searchInput = document.getElementById("searchInput");

// --- DEFINISI CUSTOM ICONS ---
const iconUser = L.divIcon({
  html: '<div class="bg-blue-600 text-white rounded-full w-10 h-10 flex items-center justify-center border-[3px] border-white shadow-[0_0_15px_rgba(37,99,235,0.5)] animate-bounce"><i class="fa-solid fa-person-walking text-lg"></i></div>',
  className: '', iconSize: [40, 40], iconAnchor: [20, 40], popupAnchor: [0, -40]
});
const iconTarget = L.divIcon({
  html: '<div class="bg-orange-500 text-white rounded-full w-10 h-10 flex items-center justify-center border-[3px] border-white shadow-lg"><i class="fa-solid fa-flag-checkered text-lg"></i></div>',
  className: '', iconSize: [40, 40], iconAnchor: [20, 40], popupAnchor: [0, -40]
});
const iconFarmAktif = L.divIcon({
  html: '<div class="bg-green-600 text-white rounded-full w-8 h-8 flex items-center justify-center border-2 border-white shadow-md hover:scale-110 transition-transform"><i class="fa-solid fa-piggy-bank text-sm"></i></div>',
  className: '', iconSize: [32, 32], iconAnchor: [16, 16], popupAnchor: [0, -16]
});
const iconFarmNonAktif = L.divIcon({
  html: '<div class="bg-red-600 text-white rounded-full w-8 h-8 flex items-center justify-center border-2 border-white shadow-md hover:scale-110 transition-transform"><i class="fa-solid fa-piggy-bank text-sm"></i></div>',
  className: '', iconSize: [32, 32], iconAnchor: [16, 16], popupAnchor: [0, -16]
});

async function loadGeo() {
  const { kab, kec, desa } = await getMinahasaOnly();
  kabGeo = kab; kecamatanGeo = kec; desaGeo = desa;

  const names = [...new Set(kecamatanGeo.features.map(f => f.properties.NAME_3))].sort();
  names.forEach(n => {
    const opt = document.createElement("option"); opt.value = n; opt.textContent = n;
    kecSelect.appendChild(opt);
  });
  fillDesa();
}

function fillDesa() {
  desaSelect.innerHTML = `<option value="">Semua Desa</option>`;
  const kec = kecSelect.value;
  const feats = desaGeo.features.filter(f => !kec || f.properties.NAME_3 === kec);
  const names = [...new Set(feats.map(f => f.properties.NAME_4))].sort();
  names.forEach(n => {
    const opt = document.createElement("option"); opt.value = n; opt.textContent = n;
    desaSelect.appendChild(opt);
  });
}

function initMap() {
  map = L.map("map", { zoomControl: false }).setView([1.33, 124.83], 10);
  L.control.zoom({ position: 'topright' }).addTo(map);

  const osm = L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: '&copy; OpenStreetMap' });
  const googleStreets = L.tileLayer('http://{s}.google.com/vt/lyrs=m&x={x}&y={y}&z={z}', { maxZoom: 20, subdomains: ['mt0', 'mt1', 'mt2', 'mt3'], attribution: 'Google' });
  const googleHybrid = L.tileLayer('http://{s}.google.com/vt/lyrs=s,h&x={x}&y={y}&z={z}', { maxZoom: 20, subdomains: ['mt0', 'mt1', 'mt2', 'mt3'], attribution: 'Google' });
  const cartoLight = L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', { maxZoom: 19, attribution: 'CARTO' });

  googleStreets.addTo(map);

  layerControl = L.control.layers({
    "Google Maps (Standar)": googleStreets,
    "Google Satelit": googleHybrid,
    "OpenStreetMap": osm,
    "Peta Terang (Carto)": cartoLight
  }, {}, { position: 'topright' }).addTo(map);

  setTimeout(() => { map.invalidateSize(); }, 500);
}

window.addEventListener("resize", () => {
  if (map) { setTimeout(() => { map.invalidateSize(); }, 300); }
});

function drawBatasWilayah() {
  const styleKab = { color: "#ec4899", weight: 2.5, fillOpacity: 0.05, dashArray: '5, 5' };
  const styleKec = { color: "#3b82f6", weight: 1.5, fillOpacity: 0.02 };
  const styleDesa = { color: "#10b981", weight: 1, fillOpacity: 0.02 };

  batasKabLayer = L.geoJSON(kabGeo, { style: styleKab }).addTo(map);
  batasKecLayer = L.geoJSON(kecamatanGeo, { style: styleKec });
  batasDesaLayer = L.geoJSON(desaGeo, { style: styleDesa });

  layerControl.addOverlay(batasKabLayer, "Batas Kab. Minahasa");
  layerControl.addOverlay(batasKecLayer, "Batas Kecamatan");
  layerControl.addOverlay(batasDesaLayer, "Batas Desa");
}

function highlightKecamatan(kecName) {
  if (selectedKecLayer) map.removeLayer(selectedKecLayer);
  if (!kecName) return;
  const filtered = { type: "FeatureCollection", features: kecamatanGeo.features.filter(f => f.properties.NAME_3 === kecName) };
  selectedKecLayer = L.geoJSON(filtered, { style: { color: "#eab308", weight: 3, fillOpacity: 0.1 } }).addTo(map);
}

function highlightDesa(desaName) {
  if (selectedDesaLayer) map.removeLayer(selectedDesaLayer);
  if (!desaName) return;
  const filtered = { type: "FeatureCollection", features: desaGeo.features.filter(f => f.properties.NAME_4 === desaName) };
  selectedDesaLayer = L.geoJSON(filtered, { style: { color: "#f97316", weight: 3, fillOpacity: 0.15 } }).addTo(map);
}

function renderMarkers() {
  if (window.markerLayer) map.removeLayer(window.markerLayer);
  window.markerLayer = L.layerGroup().addTo(map);

  const kec = kecSelect.value;
  const desa = desaSelect.value;
  const query = searchInput ? searchInput.value.toLowerCase() : "";

  const filteredData = peternakanData
    .filter(p => !kec || p.kecamatan === kec)
    .filter(p => !desa || p.desa === desa)
    .filter(p => {
      if (!query) return true;
      return (
        p.nama.toLowerCase().includes(query) ||
        p.kecamatan.toLowerCase().includes(query) ||
        p.desa.toLowerCase().includes(query) ||
        (p.pemilik && p.pemilik.toLowerCase().includes(query))
      );
    });

  const validPoints = []; // Array untuk menyimpan titik-titik yang akan dimasukkan ke layar

  filteredData.forEach(p => {
    // Validasi agar koordinat kosong/salah tidak merusak peta
    if (!p.lat || !p.lng) return;

    validPoints.push([p.lat, p.lng]);

    const mIcon = p.status === "aktif" ? iconFarmAktif : iconFarmNonAktif;
    const marker = L.marker([p.lat, p.lng], { icon: mIcon }).addTo(window.markerLayer);

    const statusBg = p.status === 'aktif' ? 'bg-green-500' : 'bg-red-500';
    let imgCover = "https://via.placeholder.com/280x120?text=Peternakan+Babi";
    if (p.foto) {
      const fotos = p.foto.split(',');
      if (fotos[0].trim()) imgCover = fotos[0].trim();
    }

    const popupHTML = `
      <div class="flex flex-col bg-white w-full">
        <div class="h-28 w-full bg-cover bg-center relative" style="background-image: url('${imgCover}')">
          <div class="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
          <div class="absolute bottom-2 left-3 right-2">
            <h3 class="text-white font-extrabold text-[15px] leading-tight shadow-sm">${p.nama}</h3>
            <p class="text-pink-300 text-[10px] font-bold"><i class="fa-solid fa-map-pin"></i> ${p.kecamatan}</p>
          </div>
          <span class="absolute top-2 right-2 ${statusBg} text-white text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider shadow-md">${p.status}</span>
        </div>
        <div class="p-3 text-xs text-gray-700 space-y-1">
          <p><i class="fa-solid fa-user text-gray-400 w-4 text-center"></i> <b>Pemilik:</b> ${p.pemilik || '-'}</p>
          <p><i class="fa-solid fa-phone text-gray-400 w-4 text-center"></i> <b>No HP:</b> ${p.no_hp || '-'}</p>
          <p><i class="fa-solid fa-piggy-bank text-gray-400 w-4 text-center"></i> <b>Populasi:</b> <span class="font-bold text-blue-600">${p.jumlah_ternak || 0} Ekor</span></p>
        </div>
        <button onclick='showFarmDetail(${JSON.stringify(p).replace(/'/g, "&apos;")})' class="w-full bg-pink-600 hover:bg-pink-700 text-white font-bold py-2 text-xs transition-colors">
          Lihat Info Lengkap & Rute &rarr;
        </button>
      </div>
    `;

    marker.bindPopup(popupHTML);
  });

  renderFarmList(filteredData);

  // AUTO-FIT BOUNDS: Otomatis Zoom Peta agar semua titik yang difilter muat di layar
  setTimeout(() => {
    if (validPoints.length > 0) {
      const bounds = L.latLngBounds(validPoints);
      // Jangan zoom terlalu rapat (maxZoom 14) agar konteks sekitar tetap terlihat
      map.fitBounds(bounds, { padding: [40, 40], maxZoom: 14, animate: true });
    } else if (batasKabLayer) {
      // Jika kosong, kembalikan pandangan ke batas kabupaten
      map.fitBounds(batasKabLayer.getBounds(), { padding: [24, 24] });
    }
  }, 100); // Delay sedikit agar marker sempat tergambar
}

function renderFarmList(data) {
  const container = document.getElementById("farmListContainer");
  container.innerHTML = "";

  if (data.length === 0) {
    container.innerHTML = `
      <div class="flex flex-col items-center justify-center text-center text-gray-400 mt-10 p-4 border-2 border-dashed border-gray-200 rounded-2xl">
        <i class="fa-solid fa-search text-3xl mb-2 text-gray-300"></i>
        <span class="text-sm font-semibold text-gray-500">Peternakan tidak ditemukan</span>
      </div>`;
    return;
  }

  data.forEach(p => {
    const div = document.createElement("div");
    const isAktif = p.status === "aktif";
    const statusColor = isAktif ? "text-green-600 bg-green-100" : "text-red-600 bg-red-100";
    const iconBorder = isAktif ? "border-green-200 text-green-500 bg-green-50" : "border-red-200 text-red-500 bg-red-50";

    div.className = "bg-white p-4 rounded-2xl shadow-sm border border-gray-100 cursor-pointer hover:shadow-md hover:border-pink-300 transition-all duration-300 transform hover:-translate-y-0.5 group flex gap-3 items-center";
    div.innerHTML = `
      <div class="w-12 h-12 rounded-xl border-2 ${iconBorder} flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
        <i class="fa-solid fa-piggy-bank text-xl"></i>
      </div>
      <div class="flex-1 min-w-0">
        <div class="flex justify-between items-start mb-0.5">
          <h3 class="font-extrabold text-gray-800 text-sm truncate pr-2 group-hover:text-pink-600 transition-colors">${p.nama}</h3>
          <span class="text-[9px] px-2 py-0.5 rounded-md font-bold uppercase tracking-wider shrink-0 ${statusColor}">${p.status}</span>
        </div>
        <div class="text-xs text-gray-500 truncate mb-1"><i class="fa-solid fa-user text-gray-400 w-3"></i> ${p.pemilik || '-'}</div>
        <div class="text-[10px] text-gray-400"><i class="fa-solid fa-map-pin text-pink-400 w-3"></i> Kec. ${p.kecamatan}, ${p.desa}</div>
      </div>
    `;

    div.onclick = () => {
      map.flyTo([p.lat, p.lng], 16, { duration: 1.5 });
      setTimeout(() => { showFarmDetail(p); }, 800);
    };

    container.appendChild(div);
  });
}

function showFarmDetail(p) {
  const statusBadge = p.status === 'aktif'
    ? `<span class="bg-green-100 text-green-700 px-4 py-1.5 rounded-lg text-xs font-bold uppercase shadow-sm"><i class="fa-solid fa-check-circle mr-1"></i> ${p.status}</span>`
    : `<span class="bg-red-100 text-red-700 px-4 py-1.5 rounded-lg text-xs font-bold uppercase shadow-sm"><i class="fa-solid fa-times-circle mr-1"></i> ${p.status}</span>`;

  let imgHTML = "";
  if (p.foto) {
    const fotos = p.foto.split(',');
    imgHTML = `<div class="flex gap-2 mt-4 overflow-x-auto pb-2 snap-x custom-scrollbar">`;
    fotos.forEach(ft => {
      if (ft.trim()) {
        const urlFoto = ft.trim();
        imgHTML += `<img src="${urlFoto}" onclick="previewImage('${urlFoto}')" title="Klik untuk memperbesar" class="snap-center shrink-0 w-32 h-24 object-cover rounded-xl shadow-sm border border-gray-200 cursor-pointer hover:opacity-80 transition-opacity"/>`;
      }
    });
    imgHTML += `</div>`;
  }

  Swal.fire({
    title: `<div class="text-2xl font-extrabold text-gray-800 border-b border-gray-100 pb-3"><i class="fa-solid fa-piggy-bank text-pink-500 mr-2"></i>${p.nama}</div>`,
    html: `
      <div class="text-left mt-4 text-sm font-sans">
        <div class="grid grid-cols-2 gap-3 bg-gray-50 p-4 rounded-xl border border-gray-100 mb-2">
          <div><p class="text-[10px] text-gray-400 uppercase font-bold mb-0.5"><i class="fa-solid fa-user mr-1"></i>Pemilik</p><p class="font-semibold text-gray-700">${p.pemilik || '-'}</p></div>
          <div><p class="text-[10px] text-gray-400 uppercase font-bold mb-0.5"><i class="fa-solid fa-phone mr-1"></i>Kontak</p><p class="font-semibold text-gray-700">${p.no_hp || '-'}</p></div>
          <div><p class="text-[10px] text-gray-400 uppercase font-bold mb-0.5"><i class="fa-solid fa-map-pin mr-1"></i>Kecamatan</p><p class="font-semibold text-gray-700">${p.kecamatan}</p></div>
          <div><p class="text-[10px] text-gray-400 uppercase font-bold mb-0.5"><i class="fa-solid fa-location-dot mr-1"></i>Desa</p><p class="font-semibold text-gray-700">${p.desa}</p></div>
          
          <div class="col-span-2 bg-blue-50 p-3 rounded-lg border border-blue-100 flex items-center justify-between mt-1">
             <div>
                 <p class="text-[10px] text-blue-400 uppercase font-bold mb-0.5"><i class="fa-solid fa-layer-group mr-1"></i>Populasi</p>
                <p class="font-extrabold text-blue-700 text-lg">${p.jumlah_ternak || 0} <span class="text-sm font-semibold">Ekor</span></p>
             </div>
             <i class="fa-solid fa-piggy-bank text-blue-200 text-3xl"></i>
          </div>
          
          <div class="col-span-2"><p class="text-[10px] text-gray-400 uppercase font-bold mb-0.5 mt-2"><i class="fa-solid fa-home mr-1"></i>Alamat Lengkap</p><p class="font-semibold text-gray-700">${p.alamat || '-'}</p></div>
        </div>
        ${imgHTML}
      </div>
    `,
    width: '500px',
    showCancelButton: true,
    confirmButtonColor: '#3b82f6',
    cancelButtonColor: '#9ca3af',
    confirmButtonText: '<i class="fa-solid fa-route mr-1"></i> Buat Rute Navigasi',
    cancelButtonText: 'Tutup',
    customClass: { popup: 'rounded-3xl p-6' }
  }).then((result) => {
    if (result.isConfirmed) {
      if (!userMarker) {
        Swal.fire({ icon: 'info', title: 'Akses Lokasi', text: 'Mencari posisi GPS Anda...', toast: true, position: 'top-end', showConfirmButton: false, timer: 3000 });
        setTarget(p, true);
        watchUser();
      } else {
        setTarget(p, true);
      }
    }
  });
}

function setTarget(p, autoFit = true) {
  if (targetMarker) map.removeLayer(targetMarker);
  targetMarker = L.marker([p.lat, p.lng], { icon: iconTarget }).addTo(map);
  updateRoute(autoFit);
}

function updateRoute(autoFit = false) {
  if (!userMarker || !targetMarker) return;
  const a = userMarker.getLatLng();
  const b = targetMarker.getLatLng();

  const url = `https://api.openrouteservice.org/v2/directions/driving-car?api_key=${ORS_KEY}&start=${a.lng},${a.lat}&end=${b.lng},${b.lat}`;

  fetch(url)
    .then(r => r.json())
    .then(data => {
      if (routeLine) map.removeLayer(routeLine);

      if (data.features && data.features.length > 0) {
        const coords = data.features[0].geometry.coordinates.map(c => [c[1], c[0]]);

        routeLine = L.polyline(coords, {
          color: "#3b82f6", weight: 6, opacity: 0.8,
          dashArray: '10, 10', lineCap: 'round', className: 'animate-pulse'
        }).addTo(map);

        if (autoFit) {
          map.fitBounds(routeLine.getBounds(), { padding: [50, 50], animate: true });
        }
      }
    }).catch(e => {
      console.warn("Gagal menggambar rute jalan dari ORS:", e);
    });
}

function watchUser() {
  if (!navigator.geolocation) {
    Swal.fire({ icon: 'error', title: 'Oops', text: 'Browser Anda tidak mendukung fitur GPS.' }); return;
  }
  Swal.fire({ title: 'Mendeteksi Sinyal GPS...', toast: true, position: 'top-end', showConfirmButton: false, didOpen: () => Swal.showLoading() });

  navigator.geolocation.watchPosition(async pos => {
    const lat = pos.coords.latitude;
    const lng = pos.coords.longitude;
    Swal.close();

    if (!userMarker) {
      userMarker = L.marker([lat, lng], { icon: iconUser }).addTo(map);
      Swal.fire({ icon: 'success', title: 'Lokasi Terkunci', text: 'Posisi Anda ditandai dengan ikon biru.', timer: 3000, showConfirmButton: false, toast: true, position: 'top-end' });
      if (!targetMarker) map.flyTo([lat, lng], 15, { duration: 1 });
    } else {
      userMarker.setLatLng([lat, lng]);
    }

    updateRoute(false);
  }, (err) => {
    Swal.close();
    Swal.fire({ icon: 'error', title: 'Akses GPS Ditolak', text: 'Pastikan GPS menyala dan berikan izin lokasi.' });
  }, { enableHighAccuracy: true });
}

function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  return R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
}

// ==============================================================
// PENENTUAN REKOMENDASI MENGGUNAKAN API ORS (ALGORITMA DIJKSTRA)
// ==============================================================
async function cariPeternakanTerdekat() {
  if (!userMarker) {
    Swal.fire({ icon: 'info', title: 'Lokasi Belum Diketahui', text: 'Klik tombol "Lokasi Saya" terlebih dahulu.', confirmButtonColor: '#3b82f6' });
    return;
  }

  Swal.fire({
    title: 'Menganalisis Rute Aspal...',
    html: 'Algoritma Dijkstra sedang menghitung bobot jalur jalan raya terdekat...',
    allowOutsideClick: false,
    didOpen: () => { Swal.showLoading(); }
  });

  try {
    const userLat = userMarker.getLatLng().lat;
    const userLng = userMarker.getLatLng().lng;
    const aktifFarms = peternakanData.filter(p => p.status === 'aktif');

    if (aktifFarms.length === 0) {
      Swal.fire({ icon: 'warning', title: 'Perhatian', text: 'Tidak ada peternakan berstatus AKTIF saat ini.' });
      return;
    }

    let farmsWithDistance = aktifFarms.map(p => ({
      ...p, jarakLurus: calculateDistance(userLat, userLng, p.lat, p.lng)
    })).sort((a, b) => a.jarakLurus - b.jarakLurus);

    const topFarms = farmsWithDistance.slice(0, 3);

    let terdekat = null;
    let jarakTerpendek = Infinity;

    for (let farm of topFarms) {
      try {
        const url = `https://api.openrouteservice.org/v2/directions/driving-car?api_key=${ORS_KEY}&start=${userLng},${userLat}&end=${farm.lng},${farm.lat}`;
        const res = await fetch(url);

        if (!res.ok) throw new Error("Gagal mengambil data rute dari ORS");

        const data = await res.json();

        if (data.features && data.features.length > 0) {
          const currentRoadDistance = data.features[0].properties.summary.distance; // meter
          if (currentRoadDistance < jarakTerpendek) {
            jarakTerpendek = currentRoadDistance;
            terdekat = farm;
          }
        }

        await new Promise(resolve => setTimeout(resolve, 500));

      } catch (err) {
        console.warn(`Gagal menghitung Dijkstra ORS untuk ${farm.nama}:`, err);
      }
    }

    if (terdekat && jarakTerpendek !== Infinity) {
      const jarakKm = (jarakTerpendek / 1000).toFixed(2);

      setTarget(terdekat, true);

      Swal.fire({
        icon: 'success', title: 'Ditemukan via Dijkstra!',
        html: `Peternakan AKTIF terdekat adalah <b>${terdekat.nama}</b>.<br><br>Jarak aspal tempuh: <b>${jarakKm} km</b>.<br><span class="text-xs text-blue-600 mt-2 block">Silakan ikuti garis putus-putus biru di peta.</span>`,
        confirmButtonColor: '#10b981', confirmButtonText: 'Oke, Paham!'
      });
    } else {
      const fallbackTarget = topFarms[0];
      setTarget(fallbackTarget, true);
      Swal.fire({
        icon: 'warning', title: 'Mode Darurat',
        html: `Koneksi server sibuk. Menampilkan peternakan terdekat secara garis lurus (<b>${fallbackTarget.nama}</b>).`,
        confirmButtonColor: '#f59e0b', confirmButtonText: 'Oke'
      });
    }

  } catch (error) {
    console.error(error);
    Swal.fire({ icon: 'error', title: 'Terjadi Kesalahan', text: 'Gagal memproses algoritma rute.' });
  }
}

async function init() {
  Swal.fire({ title: 'Memuat Peta Minahasa...', allowOutsideClick: false, didOpen: () => { Swal.showLoading(); } });

  try {
    await loadGeo();
    initMap();
    drawBatasWilayah();

    const res = await axios.get("api/get_peternakan.php");
    peternakanData = res.data;

    setTimeout(() => {
      map.invalidateSize();
      // renderMarkers SEKARANG akan otomatis memanggil map.fitBounds() agar semua titik masuk frame
      renderMarkers();
      Swal.close();
    }, 800);

    kecSelect.onchange = () => {
      fillDesa(); renderMarkers(); highlightKecamatan(kecSelect.value);
      if (!kecSelect.value) { if (selectedKecLayer) map.removeLayer(selectedKecLayer); }
    };
    desaSelect.onchange = () => {
      renderMarkers(); highlightDesa(desaSelect.value);
      if (!desaSelect.value) { if (selectedDesaLayer) map.removeLayer(selectedDesaLayer); }
    };

    if (searchInput) searchInput.addEventListener("input", renderMarkers);
    if (document.getElementById("btnLocate")) document.getElementById("btnLocate").addEventListener("click", watchUser);
    if (document.getElementById("btnTerdekat")) document.getElementById("btnTerdekat").addEventListener("click", cariPeternakanTerdekat);

    const urlParams = new URLSearchParams(window.location.search);
    const targetLat = urlParams.get('lat');
    const targetLng = urlParams.get('lng');
    const autoRoute = urlParams.get('autoRoute');

    if (targetLat && targetLng) {
      const farmToOpen = peternakanData.find(p => p.lat == targetLat && p.lng == targetLng);
      if (farmToOpen) {
        setTimeout(() => {
          map.flyTo([targetLat, targetLng], 16, { duration: 1.5 });
          setTarget(farmToOpen, true);
          if (autoRoute === 'true') {
            Swal.fire({ icon: 'info', title: 'Memulai Navigasi', text: 'Meminta akses GPS...', toast: true, position: 'top-end', showConfirmButton: false, timer: 3000 });
            watchUser();
          } else {
            setTimeout(() => { showFarmDetail(farmToOpen); }, 1500);
          }
        }, 1000);
      }
    }
  } catch (error) {
    console.error("Gagal inisialisasi:", error);
    Swal.fire({ icon: 'error', title: 'Sistem Bermasalah', text: 'Gagal memuat peta atau server tidak merespon.' });
  }
}

init();

// Fungsi untuk memunculkan foto full screen (Lightbox)
window.previewImage = function (url) {
  // Buat elemen overlay hitam transparan
  const overlay = document.createElement("div");
  overlay.className = "fixed inset-0 z-[99999] bg-black/90 flex justify-center items-center backdrop-blur-sm cursor-pointer p-4 animate__animated animate__fadeIn animate__faster";

  // Buat elemen gambar
  const img = document.createElement("img");
  img.src = url;
  img.className = "max-w-full max-h-full rounded-2xl shadow-2xl cursor-default object-contain scale-95 transition-transform duration-300";

  // Buat tombol tutup (X)
  const closeBtn = document.createElement("button");
  closeBtn.className = "absolute top-6 right-6 text-white bg-white/20 hover:bg-white/40 rounded-full w-10 h-10 flex items-center justify-center transition-colors backdrop-blur-md";
  closeBtn.innerHTML = '<i class="fa-solid fa-times text-xl"></i>';

  // Logika untuk menutup overlay
  const closeOverlay = () => {
    overlay.classList.replace("animate__fadeIn", "animate__fadeOut");
    setTimeout(() => overlay.remove(), 300); // Hapus elemen setelah animasi selesai
  };

  // Tutup jika klik latar hitam atau tombol X
  overlay.onclick = (e) => {
    if (e.target === overlay || e.target === closeBtn || closeBtn.contains(e.target)) {
      closeOverlay();
    }
  };

  // Tampilkan ke layar
  overlay.appendChild(img);
  overlay.appendChild(closeBtn);
  document.body.appendChild(overlay);

  // Sedikit animasi membesar saat gambar muncul
  setTimeout(() => img.classList.replace("scale-95", "scale-100"), 50);
};