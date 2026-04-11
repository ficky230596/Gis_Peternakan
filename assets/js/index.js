let miniMap, userMarker;
let peternakanData = [];
let batasKabLayer;
let kabGeo;

// --- DEFINISI CUSTOM ICONS ---
const iconUser = L.divIcon({
  html: '<div class="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center border-2 border-white shadow-lg animate-bounce"><i class="fa-solid fa-person-walking"></i></div>',
  className: '', iconSize: [32, 32], iconAnchor: [16, 32]
});
const iconFarmAktif = L.divIcon({
  html: '<div class="bg-green-600 text-white rounded-full w-8 h-8 flex items-center justify-center border-2 border-white shadow-md hover:scale-110 transition-transform"><i class="fa-solid fa-piggy-bank text-sm"></i></div>',
  className: '', iconSize: [32, 32], iconAnchor: [16, 16], popupAnchor: [0, -16]
});
const iconFarmNonAktif = L.divIcon({
  html: '<div class="bg-red-600 text-white rounded-full w-8 h-8 flex items-center justify-center border-2 border-white shadow-md hover:scale-110 transition-transform"><i class="fa-solid fa-piggy-bank text-sm"></i></div>',
  className: '', iconSize: [32, 32], iconAnchor: [16, 16], popupAnchor: [0, -16]
});

async function initDashboardMap() {
  miniMap = L.map("miniMap", {
    zoomControl: false,
    dragging: true,
    scrollWheelZoom: false
  }).setView([1.33, 124.83], 10);

  L.tileLayer('http://{s}.google.com/vt/lyrs=m&x={x}&y={y}&z={z}', {
    maxZoom: 20, subdomains: ['mt0', 'mt1', 'mt2', 'mt3']
  }).addTo(miniMap);

  const { kab } = await getMinahasaOnly();
  kabGeo = kab;

  batasKabLayer = L.geoJSON(kabGeo, {
    style: { color: "#3b82f6", weight: 2, fillOpacity: 0.05 }
  }).addTo(miniMap);
}

// Menampilkan marker dan memfokuskan zoom ke titik-titik tersebut
function renderMiniMapMarkers() {
  // Buat grup untuk menampung semua marker agar bisa diambil batas/fokusnya
  const markerGroup = L.featureGroup().addTo(miniMap);

  peternakanData.forEach(p => {
    const mIcon = p.status === "aktif" ? iconFarmAktif : iconFarmNonAktif;
    const marker = L.marker([p.lat, p.lng], { icon: mIcon });

    marker.bindTooltip(`<b>${p.nama}</b><br><span class="text-xs text-blue-600 font-bold">Klik untuk mulai navigasi otomatis</span>`, {
      direction: 'top', offset: [0, -15]
    });

    // Jika diklik, redirect ke map.php dengan parameter autoRoute=true
    marker.on("click", () => {
      window.location.href = `map.php?lat=${p.lat}&lng=${p.lng}&autoRoute=true`;
    });

    markerGroup.addLayer(marker);
  });

  // PENTING: Paskan zoom peta agar semua marker terlihat menyebar (tidak bertumpuk 1)
  if (peternakanData.length > 0) {
    miniMap.fitBounds(markerGroup.getBounds(), { padding: [40, 40] });
  }
}

function updateStatistics() {
  const total = peternakanData.length;
  const aktif = peternakanData.filter(p => p.status === "aktif").length;
  const nonaktif = total - aktif;

  document.getElementById("statTotal").textContent = total;
  document.getElementById("statAktif").textContent = aktif;
  document.getElementById("statNonaktif").textContent = nonaktif;
  document.getElementById("statRekom").textContent = 0;
}

function renderList(data) {
  const container = document.getElementById("listRekom");
  container.innerHTML = "";

  if (data.length === 0) {
    container.innerHTML = `<div class="col-span-full text-center text-gray-500 py-8"><i class="fa-solid fa-box-open text-3xl mb-2"></i><br>Tidak ada peternakan yang cocok.</div>`;
    return;
  }

  data.forEach(p => {
    const div = document.createElement("div");
    const statusColor = p.status === "aktif" ? "text-green-600 bg-green-100" : "text-red-600 bg-red-100";

    div.className = "bg-white p-4 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md hover:border-blue-300 transition-all duration-300 hover:-translate-y-1 cursor-pointer flex flex-col justify-between";

    div.innerHTML = `
      <div>
        <div class="flex justify-between items-start mb-2">
          <h3 class="font-bold text-gray-800 leading-tight">${p.nama}</h3>
        </div>
        <div class="text-xs text-gray-500 mb-1"><i class="fa-solid fa-user text-gray-400 w-4"></i> ${p.pemilik || 'Tidak diketahui'}</div>
        <div class="text-xs text-gray-500 mb-3"><i class="fa-solid fa-map-pin text-red-400 w-4"></i> ${p.kecamatan}, ${p.desa}</div>
      </div>
      <div class="flex justify-between items-end mt-2 pt-3 border-t border-gray-50">
        <span class="text-[10px] px-3 py-1 rounded-full font-bold uppercase ${statusColor} shadow-sm">${p.status}</span>
        <button class="text-xs font-bold text-blue-600 hover:text-blue-800 flex items-center gap-1">
          Navigasi <i class="fa-solid fa-route"></i>
        </button>
      </div>
    `;

    // Klik list = mulai autoRoute ke map.php
    div.onclick = () => {
      window.location.href = `map.php?lat=${p.lat}&lng=${p.lng}&autoRoute=true`;
    };

    container.appendChild(div);
  });

  document.getElementById("statRekom").textContent = data.length;
}

function filterData() {
  const kec = document.getElementById("kecamatanSelect").value;
  const desa = document.getElementById("desaSelect").value;
  const query = document.getElementById("searchInput").value.toLowerCase();

  const filtered = peternakanData
    .filter(p => !kec || p.kecamatan === kec)
    .filter(p => !desa || p.desa === desa)
    .filter(p => {
      if (!query) return true;
      return (
        p.nama.toLowerCase().includes(query) ||
        (p.pemilik && p.pemilik.toLowerCase().includes(query)) ||
        p.kecamatan.toLowerCase().includes(query) ||
        p.desa.toLowerCase().includes(query)
      );
    });

  renderList(filtered);
}

function getLocation() {
  if (!navigator.geolocation) {
    alert("Geolocation tidak didukung oleh browser Anda.");
    return;
  }

  const btn = document.getElementById("btnLocate");
  btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Mencari...`;
  btn.disabled = true;

  navigator.geolocation.getCurrentPosition(async pos => {
    const lat = pos.coords.latitude;
    const lng = pos.coords.longitude;

    if (typeof isInsideMinahasa === "function" && !(await isInsideMinahasa(lat, lng))) {
      alert("Lokasi Anda berada di luar wilayah Kabupaten Minahasa.");
      btn.innerHTML = `<i class="fa-solid fa-location-crosshairs"></i> Ambil Lokasi Saya`;
      btn.disabled = false;
      return;
    }

    if (!userMarker) {
      userMarker = L.marker([lat, lng], { icon: iconUser }).addTo(miniMap).bindPopup("Lokasi Anda").openPopup();
    } else {
      userMarker.setLatLng([lat, lng]);
    }

    miniMap.flyTo([lat, lng], 13, { duration: 1.5 });

    btn.innerHTML = `<i class="fa-solid fa-check"></i> Lokasi Ditemukan`;
    btn.classList.replace("bg-green-500", "bg-blue-600");

    sortByDistance(lat, lng);

  }, err => {
    console.error(err);
    alert("Gagal mendapatkan lokasi.");
    btn.innerHTML = `<i class="fa-solid fa-location-crosshairs"></i> Ambil Lokasi Saya`;
    btn.disabled = false;
  }, { enableHighAccuracy: true });
}

function sortByDistance(userLat, userLng) {
  const R = 6371;
  const calcDist = (lat1, lon1, lat2, lon2) => {
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    return R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
  };

  const aktifOnly = peternakanData.filter(p => p.status === 'aktif');

  aktifOnly.forEach(p => {
    p.jarakLurus = calcDist(userLat, userLng, p.lat, p.lng);
  });

  aktifOnly.sort((a, b) => a.jarakLurus - b.jarakLurus);
  renderList(aktifOnly.slice(0, 10));
}

async function populateDropdowns() {
  const { kec, desa } = await getMinahasaOnly();
  const kecSelect = document.getElementById("kecamatanSelect");
  const desaSelect = document.getElementById("desaSelect");

  const namesKec = [...new Set(kec.features.map(f => f.properties.NAME_3))].sort();
  namesKec.forEach(n => {
    const opt = document.createElement("option"); opt.value = n; opt.textContent = n;
    kecSelect.appendChild(opt);
  });

  const fillDesa = () => {
    desaSelect.innerHTML = `<option value="">Semua Desa</option>`;
    const valKec = kecSelect.value;
    const feats = desa.features.filter(f => !valKec || f.properties.NAME_3 === valKec);
    const namesDesa = [...new Set(feats.map(f => f.properties.NAME_4))].sort();
    namesDesa.forEach(n => {
      const opt = document.createElement("option"); opt.value = n; opt.textContent = n;
      desaSelect.appendChild(opt);
    });
  };

  fillDesa();
  kecSelect.addEventListener("change", () => {
    fillDesa();
    filterData();
  });
  desaSelect.addEventListener("change", filterData);
  document.getElementById("searchInput").addEventListener("input", filterData);
}

async function init() {
  try {
    await initDashboardMap();
    await populateDropdowns();

    const res = await axios.get("api/get_peternakan.php");
    peternakanData = res.data;

    updateStatistics();
    renderMiniMapMarkers();

    renderList(peternakanData.slice(0, 8));

    document.getElementById("btnLocate").addEventListener("click", getLocation);
  } catch (error) {
    console.error("Gagal memuat data awal:", error);
  }
}

init();