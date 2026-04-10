const GEO_BASE = window.location.pathname.includes("/admin/") ? "../geojson/" : "geojson/";
let GADM2 = null, GADM3 = null, GADM4 = null;
let MIN_GID2 = null;

async function fetchJSON(path) {
  const res = await fetch(path);
  if (!res.ok) throw new Error(`HTTP ${res.status} saat fetch ${path}`);
  return res.json();
}
async function loadGADM() {
  if (!GADM2) GADM2 = await fetchJSON(GEO_BASE + "gadm41_IDN_2.json");
  if (!GADM3) GADM3 = await fetchJSON(GEO_BASE + "gadm41_IDN_3.json");
  if (!GADM4) GADM4 = await fetchJSON(GEO_BASE + "gadm41_IDN_4.json");
}
function normName(s) {
  return (s || "").toString().trim().toLowerCase().replace(/\s+regency$/i, "");
}
async function getMinahasaGID2() {
  await loadGADM();
  if (MIN_GID2) return MIN_GID2;
  const kab = (GADM2.features || []).find(f => normName(f?.properties?.NAME_2) === "minahasa");
  if (!kab) throw new Error("Minahasa tidak ditemukan di GADM2");
  MIN_GID2 = kab.properties.GID_2;
  return MIN_GID2;
}
async function getMinahasaOnly() {
  const gid2 = await getMinahasaGID2();
  return {
    kab: { type: "FeatureCollection", features: (GADM2.features || []).filter(f => f?.properties?.GID_2 === gid2) },
    kec: { type: "FeatureCollection", features: (GADM3.features || []).filter(f => f?.properties?.GID_2 === gid2) },
    desa:{ type: "FeatureCollection", features: (GADM4.features || []).filter(f => f?.properties?.GID_2 === gid2) }
  };
}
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
async function isInsideMinahasa(lat, lng) {
  const {kab} = await getMinahasaOnly();
  const f = kab.features[0];
  if (!f) return false;
  const g = f.geometry;
  if (g.type === "Polygon") return pointInPolygon([lng,lat], g.coordinates[0]);
  if (g.type === "MultiPolygon") return g.coordinates.some(p => pointInPolygon([lng,lat], p[0]));
  return false;
}
async function matchWilayah(lat, lng) {
  const {kec, desa} = await getMinahasaOnly();
  let kecName = "", desaName = "";

  for (const f of kec.features) {
    const g = f.geometry;
    if (g.type === "Polygon" && pointInPolygon([lng,lat], g.coordinates[0])) { kecName = f.properties.NAME_3; break; }
    if (g.type === "MultiPolygon" && g.coordinates.some(p => pointInPolygon([lng,lat], p[0]))) { kecName = f.properties.NAME_3; break; }
  }
  for (const f of desa.features) {
    const g = f.geometry;
    if (g.type === "Polygon" && pointInPolygon([lng,lat], g.coordinates[0])) { desaName = f.properties.NAME_4; break; }
    if (g.type === "MultiPolygon" && g.coordinates.some(p => pointInPolygon([lng,lat], p[0]))) { desaName = f.properties.NAME_4; break; }
  }
  return {kec: kecName, desa: desaName};
}