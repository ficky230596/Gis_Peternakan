let map, userMarker, routeLine, targetMarker;
let kabGeo, kecamatanGeo, desaGeo;
let peternakanData = [];

const isAdminMap = document.getElementById("mapAdmin");
const mapId = isAdminMap ? "mapAdmin" : "map";

const kecSelect = document.getElementById("kecamatanSelect");
const desaSelect = document.getElementById("desaSelect");

// Layer batas wilayah
let batasKabLayer, batasKecLayer, batasDesaLayer;
let layerControl;

function pointInPolygon(point, vs) {
  let x = point[0], y = point[1], inside = false;
  for (let i=0, j=vs.length-1; i<vs.length; j=i++) {
    let xi = vs[i][0], yi = vs[i][1];
    let xj = vs[j][0], yj = vs[j][1];
    let intersect = ((yi>y)!==(yj>y)) && (x < (xj-xi)*(y-yi)/(yj-yi)+xi);
    if (intersect) inside = !inside;
  }
  return inside;
}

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
  map = L.map(mapId).setView([1.33, 124.83], 10);
  const osm = L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png");
  osm.addTo(map);
  layerControl = L.control.layers({ "OpenStreetMap": osm }, {}).addTo(map);
}

function drawBatasWilayah() {
  const styleKab = { color: "#e83e8c", weight: 2, fillOpacity: 0.03 };
  const styleKec = { color: "#0d6efd", weight: 1.5, fillOpacity: 0.02 };
  const styleDesa = { color: "#198754", weight: 1, fillOpacity: 0.02 };

  if (batasKabLayer) map.removeLayer(batasKabLayer);
  if (batasKecLayer) map.removeLayer(batasKecLayer);
  if (batasDesaLayer) map.removeLayer(batasDesaLayer);

  batasKabLayer = L.geoJSON(kabGeo, {
    style: styleKab,
    onEachFeature: (f, layer) => layer.bindPopup(`<strong>${f?.properties?.NAME_2 || "Kabupaten Minahasa"}</strong>`)
  }).addTo(map);

  batasKecLayer = L.geoJSON(kecamatanGeo, {
    style: styleKec,
    onEachFeature: (f, layer) => layer.bindPopup(`<strong>${f?.properties?.NAME_3 || "Kecamatan"}</strong>`)
  });

  batasDesaLayer = L.geoJSON(desaGeo, {
    style: styleDesa,
    onEachFeature: (f, layer) => layer.bindPopup(`<strong>${f?.properties?.NAME_4 || "Desa"}</strong><br><small>${f?.properties?.NAME_3 || ""}</small>`)
  });

  layerControl.addOverlay(batasKabLayer, "Batas Kab. Minahasa");
  layerControl.addOverlay(batasKecLayer, "Batas Kecamatan");
  layerControl.addOverlay(batasDesaLayer, "Batas Desa");

  // Default tampilkan kabupaten saja
  map.fitBounds(batasKabLayer.getBounds(), { padding: [24,24] });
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

      marker.bindPopup(`
        <b>${p.nama}</b><br/>
        Pemilik: ${p.pemilik}<br/>
        Kecamatan: ${p.kecamatan}<br/>
        Desa: ${p.desa}<br/>
        Jumlah: ${p.jumlah_ternak}<br/>
        Status: ${p.status}
      `);

      if (!isAdminMap) marker.on("click", () => setTarget(p));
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
    } else {
      userMarker.setLatLng([lat,lng]);
    }
    map.setView([lat,lng], 14);
    updateRoute();
  });
}

async function init() {
  await loadGeo();
  initMap();
  drawBatasWilayah();

  const res = await axios.get(isAdminMap ? "../api/get_peternakan.php" : "api/get_peternakan.php");
  peternakanData = res.data;
  renderMarkers();

  kecSelect.onchange = () => { fillDesa(); renderMarkers(); };
  desaSelect.onchange = renderMarkers;

  if (!isAdminMap) {
    document.getElementById("btnLocate")?.addEventListener("click", watchUser);
  }
}

init();