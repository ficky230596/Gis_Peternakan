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

// CRUD + MAP PICK
let modal = document.getElementById("modal");
let editId = null;
let mapPick, pickMarker;

const els = {
  nama: document.getElementById("nama"),
  pemilik: document.getElementById("pemilik"),
  no_hp: document.getElementById("no_hp"),
  jumlah_ternak: document.getElementById("jumlah_ternak"),
  status: document.getElementById("status"),
  alamat: document.getElementById("alamat"),
  kecamatan: document.getElementById("kecamatan"),
  desa: document.getElementById("desa"),
  lat: document.getElementById("lat"),
  lng: document.getElementById("lng"),
  foto: document.getElementById("foto"),
};

async function reverseGeocode(lat, lng) {
  const r = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}`);
  const j = await r.json();
  return j.display_name || "";
}

async function loadGeo() {
  const {kec} = await getMinahasaOnly();
  const names = [...new Set(kec.features.map(f=>f.properties.NAME_3))].sort();
  names.forEach(n => {
    const opt = document.createElement("option"); opt.value=n; opt.textContent=n;
    els.kecamatan.appendChild(opt);
    document.getElementById("kecamatanSelect").appendChild(opt.cloneNode(true));
  });
}

function fillDesa(kecName="") {
  getMinahasaOnly().then(({desa})=>{
    els.desa.innerHTML = `<option value="">Pilih Desa</option>`;
    const feats = desa.features.filter(f => !kecName || f.properties.NAME_3===kecName);
    const names = [...new Set(feats.map(f=>f.properties.NAME_4))].sort();
    names.forEach(n => {
      const opt = document.createElement("option"); opt.value=n; opt.textContent=n;
      els.desa.appendChild(opt);
    });

    const desaSelect = document.getElementById("desaSelect");
    desaSelect.innerHTML = `<option value="">Semua Desa</option>`;
    names.forEach(n => {
      const opt = document.createElement("option"); opt.value=n; opt.textContent=n;
      desaSelect.appendChild(opt);
    });
  });
}

function initMapPick() {
  mapPick = L.map("mapPick").setView([1.33, 124.83], 10);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png").addTo(mapPick);

  mapPick.on("click", async (e) => {
    const {lat, lng} = e.latlng;
    if (!(await isInsideMinahasa(lat,lng))) {
      Swal.fire("Lokasi di luar Minahasa", "", "error");
      return;
    }
    if (!pickMarker) pickMarker = L.marker([lat,lng]).addTo(mapPick);
    pickMarker.setLatLng([lat,lng]);

    els.lat.value = lat; els.lng.value = lng;

    const wilayah = await matchWilayah(lat,lng);
    els.kecamatan.value = wilayah.kec;
    fillDesa(wilayah.kec);
    els.desa.value = wilayah.desa;

    els.alamat.value = await reverseGeocode(lat,lng);
  });
}

async function loadTable() {
  const res = await axios.get("../api/get_peternakan.php");
  window._data = res.data;
  renderTable();
}

function renderTable() {
  const tbody = document.getElementById("tableBody");
  const q = document.getElementById("searchInput").value.toLowerCase();
  const kec = document.getElementById("kecamatanSelect").value;
  const desa = document.getElementById("desaSelect").value;

  const data = window._data.filter(d =>
    (!q || (d.nama+d.pemilik).toLowerCase().includes(q)) &&
    (!kec || d.kecamatan===kec) &&
    (!desa || d.desa===desa)
  );

  tbody.innerHTML = "";
  data.forEach(d => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td class="p-2">${d.nama}</td>
      <td class="p-2">${d.pemilik}</td>
      <td class="p-2">${d.kecamatan}</td>
      <td class="p-2">${d.desa}</td>
      <td class="p-2">${d.jumlah_ternak}</td>
      <td class="p-2">${d.status}</td>
      <td class="p-2">
        <button class="text-blue-600" onclick='detail(${JSON.stringify(d)})'>Detail</button> |
        <button class="text-green-600" onclick='edit(${JSON.stringify(d)})'>Edit</button> |
        <button class="text-red-600" onclick='hapus(${d.id})'>Hapus</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function openModal(title="Tambah") {
  document.getElementById("modalTitle").textContent = title;
  modal.classList.remove("hidden");
  modal.classList.add("flex");
  setTimeout(()=>{ if (mapPick) mapPick.invalidateSize(); }, 200);
}

function closeModal() {
  modal.classList.add("hidden");
  modal.classList.remove("flex");
  editId = null;
}

function resetForm() {
  Object.values(els).forEach(el => { if (el && el.type!=="file") el.value=""; });
}

async function detail(d) {
  Swal.fire({
    title: d.nama,
    html: `
      <p><b>Pemilik:</b> ${d.pemilik}</p>
      <p><b>Kecamatan:</b> ${d.kecamatan}</p>
      <p><b>Desa:</b> ${d.desa}</p>
      <p><b>Jumlah:</b> ${d.jumlah_ternak}</p>
      <p><b>Status:</b> ${d.status}</p>
      <p><b>Alamat:</b> ${d.alamat}</p>
      ${d.foto ? `<img src="../${d.foto}" class="mt-2 rounded"/>` : ""}
    `
  });
}

function edit(d) {
  editId = d.id;
  openModal("Edit Peternakan");
  els.nama.value = d.nama;
  els.pemilik.value = d.pemilik;
  els.no_hp.value = d.no_hp;
  els.jumlah_ternak.value = d.jumlah_ternak;
  els.status.value = d.status;
  els.alamat.value = d.alamat;
  els.kecamatan.value = d.kecamatan;
  fillDesa(d.kecamatan);
  els.desa.value = d.desa;
  els.lat.value = d.lat;
  els.lng.value = d.lng;
  if (!pickMarker && mapPick) pickMarker = L.marker([d.lat,d.lng]).addTo(mapPick);
  if (pickMarker) pickMarker.setLatLng([d.lat,d.lng]);
}

async function hapus(id) {
  const ok = await Swal.fire({title:"Hapus?", showCancelButton:true, confirmButtonText:"Ya"});
  if (ok.isConfirmed) {
    await axios.post("../api/hapus_peternakan.php", new URLSearchParams({id}));
    await loadTable();
  }
}

async function save() {
  const form = new FormData();
  if (!(await isInsideMinahasa(parseFloat(els.lat.value), parseFloat(els.lng.value)))) {
    Swal.fire("Lokasi di luar Minahasa", "", "error");
    return;
  }
  form.append("nama", els.nama.value);
  form.append("pemilik", els.pemilik.value);
  form.append("no_hp", els.no_hp.value);
  form.append("kecamatan", els.kecamatan.value);
  form.append("desa", els.desa.value);
  form.append("lat", els.lat.value);
  form.append("lng", els.lng.value);
  form.append("alamat", els.alamat.value);
  form.append("jumlah_ternak", els.jumlah_ternak.value);
  form.append("status", els.status.value);
  if (els.foto.files[0]) form.append("foto", els.foto.files[0]);

  if (editId) {
    form.append("id", editId);
    await axios.post("../api/edit_peternakan.php", form);
  } else {
    await axios.post("../api/tambah_peternakan.php", form);
  }
  closeModal();
  await loadTable();
}

document.getElementById("btnTambah").onclick = () => { resetForm(); openModal(); };
document.getElementById("btnClose").onclick = closeModal;
document.getElementById("btnSave").onclick = save;

document.getElementById("searchInput").oninput = renderTable;
document.getElementById("kecamatanSelect").onchange = () => { fillDesa(document.getElementById("kecamatanSelect").value); renderTable(); };
document.getElementById("desaSelect").onchange = renderTable;

els.kecamatan.onchange = () => fillDesa(els.kecamatan.value);

loadGeo().then(() => {
  initMapPick();
  loadTable();
});