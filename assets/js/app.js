let miniMap;
let kecamatanGeo = null;
let desaGeo = null;
let userPos = null;
let peternakanData = [];

const kecSelect = document.getElementById("kecamatanSelect");
const desaSelect = document.getElementById("desaSelect");

async function loadGeoJSON() {
  const {kec, desa} = await getMinahasaOnly();
  kecamatanGeo = kec;
  desaGeo = desa;
}

function fillKecamatan() {
  const names = [...new Set(kecamatanGeo.features.map(f => f.properties.NAME_3))].sort();
  names.forEach(n => {
    const opt = document.createElement("option");
    opt.value = n; opt.textContent = n;
    kecSelect.appendChild(opt);
  });
}

function fillDesa(kecName="") {
  desaSelect.innerHTML = `<option value="">Semua Desa</option>`;
  const feats = desaGeo.features.filter(f => !kecName || f.properties.NAME_3 === kecName);
  const names = [...new Set(feats.map(f => f.properties.NAME_4))].sort();
  names.forEach(n => {
    const opt = document.createElement("option");
    opt.value = n; opt.textContent = n;
    desaSelect.appendChild(opt);
  });
}

function initMiniMap() {
  miniMap = L.map("miniMap").setView([1.33, 124.83], 10);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png").addTo(miniMap);
}

async function loadStats() {
  const res = await axios.get("api/get_statistik.php");
  document.getElementById("statTotal").textContent = res.data.total;
  document.getElementById("statAktif").textContent = res.data.aktif;
  document.getElementById("statNonaktif").textContent = res.data.nonaktif;
  document.getElementById("statRekom").textContent = res.data.aktif;
}

function haversine(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = (lat2-lat1) * Math.PI/180;
  const dLon = (lon2-lon1) * Math.PI/180;
  const a = Math.sin(dLat/2)**2 + Math.cos(lat1*Math.PI/180)*Math.cos(lat2*Math.PI/180)*Math.sin(dLon/2)**2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
}

function renderRekomendasi() {
  const list = document.getElementById("listRekom");
  let data = peternakanData.filter(p => p.status === "aktif");

  const kec = kecSelect.value;
  const desa = desaSelect.value;
  const q = document.getElementById("searchInput").value.toLowerCase();

  if (kec) data = data.filter(p => p.kecamatan === kec);
  if (desa) data = data.filter(p => p.desa === desa);
  if (q) data = data.filter(p => (p.nama+p.pemilik).toLowerCase().includes(q));

  if (userPos) {
    data.forEach(p => p.jarak = haversine(userPos.lat, userPos.lng, parseFloat(p.lat), parseFloat(p.lng)));
    data.sort((a,b)=>a.jarak-b.jarak);
  }

  list.innerHTML = "";
  data.slice(0,6).forEach(p => {
    const div = document.createElement("div");
    div.className = "border rounded p-3";
    div.innerHTML = `<div class="font-semibold">${p.nama}</div>
      <div class="text-sm text-gray-600">${p.kecamatan} - ${p.desa}</div>
      <div class="text-xs text-gray-500">Status: ${p.status}</div>
      ${userPos ? `<div class="text-xs mt-1">Jarak: ${p.jarak.toFixed(2)} km</div>` : ""}`;
    list.appendChild(div);
  });
}

async function init() {
  await loadGeoJSON();
  initMiniMap();
  fillKecamatan();
  fillDesa();
  await loadStats();

  const res = await axios.get("api/get_peternakan.php");
  peternakanData = res.data;
  renderRekomendasi();

  document.getElementById("btnLocate").onclick = async () => {
    navigator.geolocation.getCurrentPosition(async pos => {
      userPos = {lat: pos.coords.latitude, lng: pos.coords.longitude};
      if (!(await isInsideMinahasa(userPos.lat, userPos.lng))) {
        alert("Lokasi Anda di luar Minahasa.");
      }
      renderRekomendasi();
    });
  };

  kecSelect.onchange = () => { fillDesa(kecSelect.value); renderRekomendasi(); };
  desaSelect.onchange = renderRekomendasi;
  document.getElementById("searchInput").oninput = renderRekomendasi;
}

init();