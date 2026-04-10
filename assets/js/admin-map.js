// sidebar toggle
const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("sidebarOverlay");
const hamburger = document.getElementById("btnHamburger");

hamburger?.addEventListener("click", () => {
  sidebar.classList.toggle("open");
  overlay.classList.toggle("show");
  hamburger.classList.toggle("active");
});
overlay?.addEventListener("click", () => {
  sidebar.classList.remove("open");
  overlay.classList.remove("show");
  hamburger.classList.remove("active");
});

// MAP ADMIN
let map, kabGeo, kecGeo, desaGeo;
let peternakanData = [];
let batasKabLayer, batasKecLayer, batasDesaLayer, layerControl;
let selectedKecLayer, selectedDesaLayer;

const kecSelect = document.getElementById("kecamatanSelect");
const desaSelect = document.getElementById("desaSelect");

async function loadGeo() {
  const {kab, kec, desa} = await getMinahasaOnly();
  kabGeo = kab; kecGeo = kec; desaGeo = desa;

  const names = [...new Set(kecGeo.features.map(f => f.properties.NAME_3))].sort();
  names.forEach(n => {
    const opt = document.createElement("option"); opt.value=n; opt.textContent=n;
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
    const opt = document.createElement("option"); opt.value=n; opt.textContent=n;
    desaSelect.appendChild(opt);
  });
}

function initMap() {
  map = L.map("mapAdmin").setView([1.33, 124.83], 10);
  const osm = L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png");
  osm.addTo(map);
  layerControl = L.control.layers({ "OpenStreetMap": osm }, {}).addTo(map);
}

function drawBatasWilayah() {
  const styleKab = { color: "#e83e8c", weight: 2, fillOpacity: 0.03 };
  const styleKec = { color: "#0d6efd", weight: 1.5, fillOpacity: 0.02 };
  const styleDesa = { color: "#198754", weight: 1, fillOpacity: 0.02 };

  batasKabLayer = L.geoJSON(kabGeo, { style: styleKab }).addTo(map);
  batasKecLayer = L.geoJSON(kecGeo, { style: styleKec });
  batasDesaLayer = L.geoJSON(desaGeo, { style: styleDesa });

  layerControl.addOverlay(batasKabLayer, "Batas Kab. Minahasa");
  layerControl.addOverlay(batasKecLayer, "Batas Kecamatan");
  layerControl.addOverlay(batasDesaLayer, "Batas Desa");

  map.fitBounds(batasKabLayer.getBounds(), { padding: [24,24] });

  // Legend
  const legend = L.control({ position: "bottomright" });
  legend.onAdd = function() {
    const div = L.DomUtil.create("div", "bg-white p-3 rounded shadow text-xs");
    div.innerHTML = `
      <div class="font-semibold mb-1">Legenda Batas</div>
      <div><span style="display:inline-block;width:10px;height:10px;background:#e83e8c;margin-right:6px;"></span> Kab. Minahasa</div>
      <div><span style="display:inline-block;width:10px;height:10px;background:#0d6efd;margin-right:6px;"></span> Kecamatan</div>
      <div><span style="display:inline-block;width:10px;height:10px;background:#198754;margin-right:6px;"></span> Desa</div>
      <div><span style="display:inline-block;width:10px;height:10px;background:#facc15;margin-right:6px;"></span> Highlight Kecamatan</div>
      <div><span style="display:inline-block;width:10px;height:10px;background:#f97316;margin-right:6px;"></span> Highlight Desa</div>
    `;
    return div;
  };
  legend.addTo(map);
}

function highlightKecamatan(kecName) {
  if (selectedKecLayer) map.removeLayer(selectedKecLayer);
  if (!kecName) return;

  const filtered = {
    type: "FeatureCollection",
    features: kecGeo.features.filter(f => f.properties.NAME_3 === kecName)
  };

  selectedKecLayer = L.geoJSON(filtered, {
    style: { color:"#facc15", weight:3, fillOpacity:0.05 }
  }).addTo(map);

  map.fitBounds(selectedKecLayer.getBounds(), { padding:[20,20] });
}

function highlightDesa(desaName) {
  if (selectedDesaLayer) map.removeLayer(selectedDesaLayer);
  if (!desaName) return;

  const filtered = {
    type: "FeatureCollection",
    features: desaGeo.features.filter(f => f.properties.NAME_4 === desaName)
  };

  selectedDesaLayer = L.geoJSON(filtered, {
    style: { color:"#f97316", weight:3, fillOpacity:0.06 }
  }).addTo(map);

  map.fitBounds(selectedDesaLayer.getBounds(), { padding:[20,20] });
}

function renderMarkers() {
  if (window.markerLayer) map.removeLayer(window.markerLayer);
  window.markerLayer = L.layerGroup().addTo(map);

  const kec = kecSelect.value;
  const desa = desaSelect.value;

  peternakanData
    .filter(p => !kec || p.kecamatan===kec)
    .filter(p => !desa || p.desa===desa)
    .forEach(p => {
      const color = p.status === "aktif" ? "green" : "red";
      const marker = L.circleMarker([p.lat, p.lng], {
        radius: 8, color, fillColor: color, fillOpacity: .9
      }).addTo(window.markerLayer);

      marker.bindPopup(`<b>${p.nama}</b><br/>${p.kecamatan} - ${p.desa}<br/>Status: ${p.status}`);
    });
}

async function init() {
  await loadGeo();
  initMap();
  drawBatasWilayah();

  const res = await axios.get("../api/get_peternakan.php");
  peternakanData = res.data;
  renderMarkers();

  kecSelect.onchange = () => { 
    fillDesa(); renderMarkers(); 
    highlightKecamatan(kecSelect.value);
  };

  desaSelect.onchange = () => { 
    renderMarkers(); 
    highlightDesa(desaSelect.value);
  };
}
init();