let adminMap;
let peternakanData = [];
let batasKabLayer;
let markerClusterGroup;

// --- DEFINISI CUSTOM ICONS ---
const iconFarmAktif = L.divIcon({
  html: '<div class="bg-green-600 text-white rounded-full w-8 h-8 flex items-center justify-center border-2 border-white shadow-md hover:scale-110 transition-transform"><i class="fa-solid fa-piggy-bank text-sm"></i></div>',
  className: '', iconSize: [32, 32], iconAnchor: [16, 16], popupAnchor: [0, -16]
});
const iconFarmNonAktif = L.divIcon({
  html: '<div class="bg-red-600 text-white rounded-full w-8 h-8 flex items-center justify-center border-2 border-white shadow-md hover:scale-110 transition-transform"><i class="fa-solid fa-piggy-bank text-sm"></i></div>',
  className: '', iconSize: [32, 32], iconAnchor: [16, 16], popupAnchor: [0, -16]
});

async function initAdminMap() {
  adminMap = L.map("adminMap", { zoomControl: false }).setView([1.25, 124.85], 10);

  // Pindahkan Zoom Control ke kanan bawah agar tidak tertutup panel filter
  L.control.zoom({ position: 'bottomright' }).addTo(adminMap);

  L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
    maxZoom: 19
  }).addTo(adminMap);

  // Ambil data geoJSON Minahasa
  const { kab, kec } = await getMinahasaOnly();

  batasKabLayer = L.geoJSON(kab, {
    style: { color: "#ec4899", weight: 2, fillOpacity: 0.05, dashArray: '5, 5' }
  }).addTo(adminMap);

  // Inisialisasi Group Cluster
  markerClusterGroup = L.markerClusterGroup({
    spiderfyOnMaxZoom: true,
    showCoverageOnHover: false,
    zoomToBoundsOnClick: true,
    maxClusterRadius: 40
  });
  adminMap.addLayer(markerClusterGroup);

  // Isi Dropdown Filter Kecamatan
  const kecSelect = document.getElementById("mapKecamatan");
  const namesKec = [...new Set(kec.features.map(f => f.properties.NAME_3))].sort();
  namesKec.forEach(n => {
    const opt = document.createElement("option"); opt.value = n; opt.textContent = n;
    kecSelect.appendChild(opt);
  });
}

function renderMapMarkers() {
  markerClusterGroup.clearLayers();

  const q = document.getElementById("mapSearch").value.toLowerCase();
  const k = document.getElementById("mapKecamatan").value;
  const s = document.getElementById("mapStatus").value;

  const filtered = peternakanData.filter(p => {
    const matchQ = !q || p.nama.toLowerCase().includes(q) || (p.pemilik && p.pemilik.toLowerCase().includes(q));
    const matchK = !k || p.kecamatan === k;
    const matchS = !s || p.status === s;
    return matchQ && matchK && matchS;
  });

  const latLngs = [];

  filtered.forEach(p => {
    const mIcon = p.status === "aktif" ? iconFarmAktif : iconFarmNonAktif;
    const marker = L.marker([p.lat, p.lng], { icon: mIcon });

    // Desain Popup Card Modern
    const statusBg = p.status === 'aktif' ? 'bg-green-500' : 'bg-red-500';
    const statusTxt = p.status === 'aktif' ? 'Aktif' : 'Tidak Aktif';

    // Ambil foto pertama jika ada, jika tidak pakai gambar placeholder
    let imgCover = "https://via.placeholder.com/250x120?text=Tanpa+Foto";
    if (p.foto) {
      const fotos = p.foto.split(',');
      if (fotos[0].trim()) imgCover = `../${fotos[0].trim()}`;
    }

    const popupContent = `
      <div class="flex flex-col bg-white">
        <div class="h-24 w-full bg-cover bg-center relative" style="background-image: url('${imgCover}')">
          <div class="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
          <div class="absolute bottom-2 left-3 right-2">
            <h3 class="text-white font-bold text-sm leading-tight shadow-sm">${p.nama}</h3>
          </div>
          <span class="absolute top-2 right-2 ${statusBg} text-white text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider shadow-md">${statusTxt}</span>
        </div>
        <div class="p-3 text-xs text-gray-700 space-y-1 bg-white">
          <p><i class="fa-solid fa-user text-gray-400 w-4 text-center"></i> <b>Pemilik:</b> ${p.pemilik || '-'}</p>
          <p><i class="fa-solid fa-map-pin text-gray-400 w-4 text-center"></i> <b>Kec:</b> ${p.kecamatan}</p>
          <p><i class="fa-solid fa-piggy-bank text-gray-400 w-4 text-center"></i> <b>Jumlah:</b> <span class="font-bold text-blue-600">${p.jumlah_ternak}</span></p>
          <div class="mt-3 pt-2 border-t border-gray-100 text-center">
             <a href="peternakan.php" class="text-[10px] text-pink-600 font-bold hover:underline">Kelola Data Ini &rarr;</a>
          </div>
        </div>
      </div>
    `;

    marker.bindPopup(popupContent);
    markerClusterGroup.addLayer(marker);
    latLngs.push([p.lat, p.lng]);
  });

  if (latLngs.length > 0 && (q || k || s)) {
    // Jika ada filter dan ada hasil, zoom pas ke marker yang terfilter
    const bounds = L.latLngBounds(latLngs);
    adminMap.fitBounds(bounds, { padding: [40, 40], maxZoom: 14 });
  } else if (!q && !k && !s && batasKabLayer) {
    // Jika reset/awal, kembali ke view kab minahasa
    adminMap.fitBounds(batasKabLayer.getBounds(), { padding: [20, 20] });
  }
}

async function init() {
  try {
    await initAdminMap();

    // Fetch Data
    const res = await axios.get("../api/get_peternakan.php");
    peternakanData = res.data;

    renderMapMarkers();

    // Event Listener Filter
    document.getElementById("mapSearch").addEventListener("input", renderMapMarkers);
    document.getElementById("mapKecamatan").addEventListener("change", renderMapMarkers);
    document.getElementById("mapStatus").addEventListener("change", renderMapMarkers);

    document.getElementById("btnResetMap").addEventListener("click", () => {
      document.getElementById("mapSearch").value = "";
      document.getElementById("mapKecamatan").value = "";
      document.getElementById("mapStatus").value = "";
      renderMapMarkers();
    });

  } catch (error) {
    console.error("Gagal load Map Admin:", error);
    alert("Gagal mengambil data dari server.");
  }
}

init();