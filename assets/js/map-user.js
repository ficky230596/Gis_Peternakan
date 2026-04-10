let map, userMarker, routeLine, targetMarker;
let kabGeo, kecamatanGeo, desaGeo;
let peternakanData = [];
let batasKabLayer, batasKecLayer, batasDesaLayer, layerControl;
let selectedKecLayer, selectedDesaLayer;

const kecSelect = document.getElementById("kecamatanSelect");
const desaSelect = document.getElementById("desaSelect");

async function loadGeo() {
  const {kab, kec, desa} = await getMinahasaOnly();
  kabGeo = kab; kecamatanGeo = kec; desaGeo = desa;

  const names = [...new Set(kecamatanGeo.features.map(f => f.properties.NAME_3))].sort();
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
  map = L.map("map").setView([1.33, 124.83], 10);
  const osm = L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png");
  osm.addTo(map);
  layerControl = L.control.layers({ "OpenStreetMap": osm }, {}).addTo(map);
}

function drawBatasWilayah() {
  const styleKab = { color: "#e83e8c", weight: 2, fillOpacity: 0.03 };
  const styleKec = { color: "#0d6efd", weight: 1.5, fillOpacity: 0.02 };
  const styleDesa = { color: "#198754", weight: 1, fillOpacity: 0.02 };

  batasKabLayer = L.geoJSON(kabGeo, { style: styleKab }).addTo(map);
  batasKecLayer = L.geoJSON(kecamatanGeo, { style: styleKec });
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
    features: kecamatanGeo.features.filter(f => f.properties.NAME_3 === kecName)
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
      const iconColor = p.status === "aktif" ? "green" : "red";
      const marker = L.circleMarker([p.lat, p.lng], {
        radius: 8, color: iconColor, fillColor: iconColor, fillOpacity: 0.9
      }).addTo(window.markerLayer);

      marker.bindPopup(`<b>${p.nama}</b><br/>${p.kecamatan} - ${p.desa}<br/>Status: ${p.status}`);
      marker.on("click", () => setTarget(p));
    });
}

function setTarget(p) {
  if (targetMarker) map.removeLayer(targetMarker);
  targetMarker = L.marker([p.lat, p.lng]).addTo(map).bindPopup("Tujuan: "+p.nama).openPopup();
  updateRoute();
}

function updateRoute() {
  if (!userMarker || !targetMarker) return;
  const a = userMarker.getLatLng();
  const b = targetMarker.getLatLng();
  fetch(`https://router.project-osrm.org/route/v1/driving/${a.lng},${a.lat};${b.lng},${b.lat}?overview=full&geometries=geojson`)
    .then(r=>r.json()).then(j=>{
      if (routeLine) map.removeLayer(routeLine);
      const coords = j.routes[0].geometry.coordinates.map(c => [c[1], c[0]]);
      routeLine = L.polyline(coords, {color:"blue"}).addTo(map);
    });
}

function watchUser() {
  navigator.geolocation.watchPosition(async pos => {
    const lat = pos.coords.latitude;
    const lng = pos.coords.longitude;
    if (!(await isInsideMinahasa(lat,lng))) return;

    if (!userMarker) {
      userMarker = L.marker([lat,lng]).addTo(map).bindPopup("Anda");
    } else userMarker.setLatLng([lat,lng]);

    map.setView([lat,lng], 14);
    updateRoute();
  });
}

async function init() {
  await loadGeo();
  initMap();
  drawBatasWilayah();

  const res = await axios.get("api/get_peternakan.php");
  peternakanData = res.data;
  renderMarkers();

  kecSelect.onchange = () => { 
    fillDesa(); 
    renderMarkers(); 
    highlightKecamatan(kecSelect.value);
    if (!kecSelect.value) { if (selectedKecLayer) map.removeLayer(selectedKecLayer); }
  };

  desaSelect.onchange = () => { 
    renderMarkers(); 
    highlightDesa(desaSelect.value);
    if (!desaSelect.value) { if (selectedDesaLayer) map.removeLayer(selectedDesaLayer); }
  };

  document.getElementById("btnLocate")?.addEventListener("click", watchUser);
}

init();