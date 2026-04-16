

// --- CRUD & MAP PICKER ---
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

// --- LOGIKA MULTIPLE FOTO BERTAHAP ---
let selectedFiles = [];

els.foto.addEventListener("change", function () {
  if (this.files && this.files.length > 0) {
    for (let i = 0; i < this.files.length; i++) {
      selectedFiles.push(this.files[i]);
    }
    renderPhotoPreview();
  }
  this.value = "";
});

function renderPhotoPreview() {
  const container = document.getElementById("fotoPreviewContainer");
  container.innerHTML = "";

  if (selectedFiles.length === 0) {
    container.innerHTML = `<span class="text-xs text-gray-400 italic block mt-1 w-full">Belum ada foto ditambahkan.</span>`;
    return;
  }

  selectedFiles.forEach((file, index) => {
    const reader = new FileReader();
    reader.onload = function (e) {
      const div = document.createElement("div");
      div.className = "relative inline-block animate__animated animate__fadeIn animate__faster";
      div.innerHTML = `
        <img src="${e.target.result}" class="w-20 h-20 object-cover rounded-xl border border-gray-200 shadow-sm" />
        <button type="button" onclick="removePhoto(${index})" class="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs hover:bg-red-600 shadow-md">
          <i class="fa-solid fa-times"></i>
        </button>
      `;
      container.appendChild(div);
    }
    reader.readAsDataURL(file);
  });
}

window.removePhoto = function (index) {
  selectedFiles.splice(index, 1);
  renderPhotoPreview();
}

// --- LOGIKA PETA & API ---
async function reverseGeocode(lat, lng) {
  try {
    const r = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}`);
    const j = await r.json();
    return j.display_name || "";
  } catch (e) { return ""; }
}

async function loadGeo() {
  const { kec } = await getMinahasaOnly();
  const names = [...new Set(kec.features.map(f => f.properties.NAME_3))].sort();
  names.forEach(n => {
    const opt = document.createElement("option"); opt.value = n; opt.textContent = n;
    els.kecamatan.appendChild(opt);
    document.getElementById("kecamatanSelect").appendChild(opt.cloneNode(true));
  });
}

function fillDesa(kecName = "") {
  getMinahasaOnly().then(({ desa }) => {
    els.desa.innerHTML = `<option value="">Pilih Desa</option>`;
    const feats = desa.features.filter(f => !kecName || f.properties.NAME_3 === kecName);
    const names = [...new Set(feats.map(f => f.properties.NAME_4))].sort();
    names.forEach(n => {
      const opt = document.createElement("option"); opt.value = n; opt.textContent = n;
      els.desa.appendChild(opt);
    });

    const desaSelect = document.getElementById("desaSelect");
    desaSelect.innerHTML = `<option value="">Semua Desa</option>`;
    names.forEach(n => {
      const opt = document.createElement("option"); opt.value = n; opt.textContent = n;
      desaSelect.appendChild(opt);
    });
  });
}

// Buat fungsi baru untuk memproses titik lokasi secara otomatis (dipakai oleh map & input manual)
async function prosesLokasi(lat, lng) {
  if (!(await isInsideMinahasa(lat, lng))) {
    Swal.fire("Lokasi Tidak Valid", "Silakan tandai titik di dalam wilayah Kabupaten Minahasa.", "warning");
    return;
  }

  // Update peta & marker
  if (!pickMarker) pickMarker = L.marker([lat, lng]).addTo(mapPick);
  pickMarker.setLatLng([lat, lng]);
  mapPick.setView([lat, lng], 15);

  // Set nilai ke input
  els.lat.value = lat;
  els.lng.value = lng;

  // Animasi loading pencarian alamat
  Swal.fire({ title: 'Menganalisis Titik...', toast: true, position: 'top-end', showConfirmButton: false, didOpen: () => Swal.showLoading() });

  // Cari kecamatan dan desa berdasarkan GeoJSON Minahasa
  const wilayah = await matchWilayah(lat, lng);
  if (wilayah.kec) {
    els.kecamatan.value = wilayah.kec;
    fillDesa(wilayah.kec);
    setTimeout(() => { els.desa.value = wilayah.desa; }, 100);
  }

  // Cari detail alamat via API (OpenStreetMap Nominatim)
  els.alamat.value = "Sedang mencari detail alamat...";
  els.alamat.value = await reverseGeocode(lat, lng);
  Swal.close();
}

function initMapPick() {
  mapPick = L.map("mapPick").setView([1.33, 124.83], 10);
  L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png').addTo(mapPick);

  // 1. Trigger saat peta diklik (seperti aslinya)
  mapPick.on("click", async (e) => {
    const { lat, lng } = e.latlng;
    await prosesLokasi(lat, lng);
  });
}

// 2. Trigger saat Latitude atau Longitude diketik manual (setelah selesai ketik/pindah kolom)
function handleInputManual() {
  const inputLat = parseFloat(els.lat.value);
  const inputLng = parseFloat(els.lng.value);

  // Jika input bukan angka (kosong/salah ketik), abaikan
  if (!isNaN(inputLat) && !isNaN(inputLng)) {
    prosesLokasi(inputLat, inputLng);
  }
}

// Pasang event "change" agar saat user selesai ngetik dan klik ke luar kolom, datanya ke proses
els.lat.addEventListener("change", handleInputManual);
els.lng.addEventListener("change", handleInputManual);

// Tambahkan parameter showLoading = true. Agar bisa dipanggil diam-diam saat save selesai
async function loadTable(showLoading = true) {
  if (showLoading) {
    Swal.fire({ title: 'Memuat Data...', allowOutsideClick: false, showConfirmButton: false, didOpen: () => { Swal.showLoading(); } });
  }
  try {
    const res = await axios.get("../api/get_peternakan.php");
    window._data = res.data;
    renderTable();
    if (showLoading) Swal.close();
  } catch (error) {
    if (showLoading) Swal.fire('Gagal!', 'Tidak dapat memuat data dari server.', 'error');
  }
}

function renderTable() {
  const tbody = document.getElementById("tableBody");
  const q = document.getElementById("searchInput").value.toLowerCase();
  const kec = document.getElementById("kecamatanSelect").value;
  const desa = document.getElementById("desaSelect").value;

  const data = window._data.filter(d =>
    (!q || (d.nama + d.pemilik).toLowerCase().includes(q)) &&
    (!kec || d.kecamatan === kec) &&
    (!desa || d.desa === desa)
  );

  tbody.innerHTML = "";

  if (data.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" class="p-8 text-center text-gray-400">Tidak ada data ditemukan.</td></tr>`;
    return;
  }

  data.forEach(d => {
    const statusBadge = d.status === 'aktif'
      ? '<span class="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Aktif</span>'
      : '<span class="bg-red-100 text-red-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Tdk Aktif</span>';

    const tr = document.createElement("tr");
    tr.className = "hover:bg-gray-50 transition-colors group";
    tr.innerHTML = `
      <td class="p-4">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-xl bg-pink-100 text-pink-600 flex items-center justify-center font-bold shadow-sm">
            <i class="fa-solid fa-piggy-bank"></i>
          </div>
          <div>
            <p class="font-bold text-gray-800 text-sm">${d.nama}</p>
            <p class="text-xs text-gray-500">${d.jumlah_ternak} Ekor</p>
          </div>
        </div>
      </td>
      <td class="p-4 text-sm text-gray-700 font-semibold">${d.pemilik || '-'}</td>
      <td class="p-4"><div class="text-sm font-bold text-gray-700">${d.kecamatan}</div><div class="text-xs text-gray-500">${d.desa}</div></td>
      <td class="p-4 text-center font-bold text-gray-700">${d.jumlah_ternak}</td>
      <td class="p-4 text-center">${statusBadge}</td>
      <td class="p-4 text-center">
        <div class="flex items-center justify-center gap-2">
          <button class="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white transition-colors" title="Detail" onclick='detail(${JSON.stringify(d).replace(/'/g, "&apos;")})'><i class="fa-solid fa-eye"></i></button>
          <button class="w-8 h-8 rounded-lg bg-yellow-50 text-yellow-600 hover:bg-yellow-500 hover:text-white transition-colors" title="Edit" onclick='konfirmasiEdit(${JSON.stringify(d).replace(/'/g, "&apos;")})'><i class="fa-solid fa-pen"></i></button>
          <button class="w-8 h-8 rounded-lg bg-red-50 text-red-600 hover:bg-red-600 hover:text-white transition-colors" title="Hapus" onclick='hapus(${d.id})'><i class="fa-solid fa-trash"></i></button>
        </div>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function openModal(title = "Tambah Peternakan") {
  document.getElementById("modalTitle").innerHTML = `<i class="fa-solid fa-pen-to-square text-pink-600 mr-2"></i> ${title}`;
  modal.classList.remove("hidden");
  modal.classList.add("flex");
  setTimeout(() => { if (mapPick) mapPick.invalidateSize(); }, 300);
}

function closeModal() {
  modal.classList.add("hidden");
  modal.classList.remove("flex");
  editId = null;
  if (pickMarker) { mapPick.removeLayer(pickMarker); pickMarker = null; }
}

function resetForm() {
  Object.values(els).forEach(el => { if (el && el.type !== "file") el.value = ""; });
  els.foto.value = "";
  selectedFiles = [];
  renderPhotoPreview();
}

function detail(d) {
  let imgHTML = "";
  if (d.foto) {
    const fotos = d.foto.split(',');
    imgHTML = `<div class="flex gap-3 mt-5 overflow-x-auto pb-2 snap-x">`;
    fotos.forEach(ft => {
      if (ft.trim()) {
        imgHTML += `<img src="../${ft.trim()}" class="snap-center shrink-0 w-48 h-32 object-cover rounded-xl shadow-sm border border-gray-200 hover:opacity-90 transition-opacity cursor-pointer"/>`;
      }
    });
    imgHTML += `</div>`;
  } else {
    imgHTML = `
      <div class="mt-5 flex flex-col items-center justify-center p-6 bg-gray-50 rounded-xl border border-dashed border-gray-300">
        <i class="fa-solid fa-image fa-2x text-gray-300 mb-2"></i>
        <p class="text-xs text-gray-400">Tidak ada foto peternakan</p>
      </div>`;
  }

  const badge = d.status === 'aktif'
    ? '<span class="text-green-700 font-bold bg-green-100 px-3 py-1 rounded-lg">Aktif</span>'
    : '<span class="text-red-700 font-bold bg-red-100 px-3 py-1 rounded-lg">Tidak Aktif</span>';

  Swal.fire({
    width: '600px',
    html: `
      <div class="text-left font-sans">
        <h2 class="text-2xl font-extrabold text-gray-800 leading-tight">${d.nama}</h2>
        <div class="text-sm text-pink-600 font-bold mb-4 mt-1"><i class="fa-solid fa-map-pin mr-1"></i> Kec. ${d.kecamatan}, Desa ${d.desa}</div>
        
        <div class="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm grid grid-cols-2 gap-y-4 gap-x-3 text-sm">
          <div><p class="text-[10px] text-gray-400 uppercase font-bold mb-0.5"><i class="fa-solid fa-user mr-1"></i>Pemilik</p><p class="font-semibold text-gray-700">${d.pemilik || '-'}</p></div>
          <div><p class="text-[10px] text-gray-400 uppercase font-bold mb-0.5"><i class="fa-solid fa-phone mr-1"></i>Kontak HP</p><p class="font-semibold text-gray-700">${d.no_hp || '-'}</p></div>
          <div class="col-span-2"><p class="text-[10px] text-gray-400 uppercase font-bold mb-0.5"><i class="fa-solid fa-location-dot mr-1"></i>Alamat Lengkap</p><p class="font-semibold text-gray-700 leading-snug">${d.alamat || '-'}</p></div>
          <div><p class="text-[10px] text-gray-400 uppercase font-bold mb-0.5"><i class="fa-solid fa-piggy-bank mr-1"></i>Jml Ternak</p><p class="font-extrabold text-lg text-blue-600">${d.jumlah_ternak || 0} Ekor</p></div>
          <div class="flex flex-col justify-center"><div class="mt-1">${badge}</div></div>
        </div>
        ${imgHTML}
      </div>
    `,
    showConfirmButton: true, confirmButtonText: 'Tutup Detail', confirmButtonColor: '#4b5563', customClass: { popup: 'rounded-3xl p-6' }
  });
}

function konfirmasiEdit(d) {
  Swal.fire({
    title: 'Edit Peternakan?',
    text: `Ubah data ${d.nama}?`,
    icon: 'question',
    showCancelButton: true,
    confirmButtonColor: '#3b82f6',
    cancelButtonColor: '#9ca3af',
    confirmButtonText: 'Ya, Edit'
  }).then((result) => {
    if (result.isConfirmed) {
      editId = d.id;
      resetForm();
      openModal("Edit Peternakan");
      els.nama.value = d.nama;
      els.pemilik.value = d.pemilik;
      els.no_hp.value = d.no_hp;
      els.jumlah_ternak.value = d.jumlah_ternak;
      els.status.value = d.status;
      els.alamat.value = d.alamat;
      els.kecamatan.value = d.kecamatan;
      fillDesa(d.kecamatan);
      setTimeout(() => { els.desa.value = d.desa; }, 100);
      els.lat.value = d.lat;
      els.lng.value = d.lng;

      const container = document.getElementById("fotoPreviewContainer");
      if (d.foto) {
        const pHint = document.createElement("p");
        pHint.className = "text-xs text-orange-500 w-full mb-1 font-bold";
        pHint.innerHTML = "Foto lama (Di Database):";
        container.appendChild(pHint);

        const fotos = d.foto.split(',');
        fotos.forEach(ft => {
          if (ft.trim()) {
            const img = document.createElement("img");
            img.src = `../${ft.trim()}`;
            img.className = "w-16 h-16 object-cover rounded-lg border-2 border-gray-300 opacity-60";
            container.appendChild(img);
          }
        });
      } else {
        renderPhotoPreview();
      }

      if (!pickMarker && mapPick) pickMarker = L.marker([d.lat, d.lng]).addTo(mapPick);
      if (pickMarker) pickMarker.setLatLng([d.lat, d.lng]);
      if (mapPick) mapPick.setView([d.lat, d.lng], 15);
    }
  });
}

async function hapus(id) {
  const ok = await Swal.fire({
    title: "Hapus Data?",
    text: "Data dan foto peternakan ini akan dihapus permanen!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#dc2626",
    cancelButtonColor: "#6b7280",
    confirmButtonText: "Ya, Hapus!"
  });

  if (ok.isConfirmed) {
    Swal.fire({ title: 'Menghapus...', text: 'Memproses penghapusan', showConfirmButton: false, allowOutsideClick: false, didOpen: () => Swal.showLoading() });
    try {
      const response = await axios.post("../api/hapus_peternakan.php", new URLSearchParams({ id }));

      if (response.data && response.data.error) throw new Error(response.data.error);

      // Load table diam-diam tanpa memanggil loading animasi baru
      await loadTable(false);

      // Setelah loadTable selesai, baru tampilkan pop-up berhasil
      Swal.fire({ icon: "success", title: "Terhapus!", text: "Data berhasil dihapus dari sistem.", timer: 2000, showConfirmButton: false });
    } catch (e) {
      let errorMsg = e.response?.data?.message || e.message || "Kesalahan pada server saat menghapus.";
      Swal.fire({ icon: "error", title: "Gagal Menghapus!", text: errorMsg });
    }
  }
}

async function save() {
  if (!els.nama.value || !els.lat.value || !els.lng.value) {
    Swal.fire("Data Belum Lengkap", "Nama peternakan dan titik lokasi di peta wajib diisi.", "warning");
    return;
  }

  Swal.fire({ title: "Menyimpan...", text: "Mengirim data ke server...", showConfirmButton: false, allowOutsideClick: false, didOpen: () => Swal.showLoading() });

  const form = new FormData();
  form.append("nama", els.nama.value);
  form.append("pemilik", els.pemilik.value);
  form.append("no_hp", els.no_hp.value);
  form.append("kecamatan", els.kecamatan.value);
  form.append("desa", els.desa.value);
  form.append("lat", els.lat.value);
  form.append("lng", els.lng.value);
  form.append("alamat", els.alamat.value || "");
  form.append("jumlah_ternak", els.jumlah_ternak.value || 0);
  form.append("status", els.status.value);

  if (selectedFiles.length > 0) {
    for (let i = 0; i < selectedFiles.length; i++) {
      form.append("foto[]", selectedFiles[i]);
    }
  }

  try {
    let url = editId ? "../api/edit_peternakan.php" : "../api/tambah_peternakan.php";
    if (editId) form.append("id", editId);

    const response = await axios.post(url, form);

    if (response.data && response.data.error) throw new Error(response.data.message || response.data.error);

    // TUTUP MODAL & REFRESH TABEL SECARA DIAM-DIAM
    closeModal();
    await loadTable(false);

    // MUNCULKAN NOTIF BERHASIL
    Swal.fire({
      icon: "success",
      title: editId ? "Berhasil Diperbarui!" : "Berhasil Ditambahkan!",
      text: response.data.message || "Data peternakan telah berhasil disimpan.",
      timer: 3000,
      showConfirmButton: true,
      confirmButtonColor: '#10b981'
    });

  } catch (error) {
    let errorMsg = error.response?.data?.message || error.message || "Periksa koneksi Anda atau pastikan ukuran foto tidak terlalu besar.";
    Swal.fire({
      icon: "error",
      title: "Gagal Menyimpan",
      html: `<b>Pesan dari server:</b><br><div class="text-sm bg-red-50 p-2 text-red-600 rounded mt-2">${errorMsg}</div>`,
      confirmButtonColor: '#ef4444'
    });
  }
}

document.getElementById("btnTambah").onclick = () => { resetForm(); openModal(); };
document.getElementById("btnClose").onclick = closeModal;
document.getElementById("btnCancelModal").onclick = closeModal;
document.getElementById("btnSave").onclick = save;

document.getElementById("searchInput").oninput = renderTable;
document.getElementById("kecamatanSelect").onchange = () => { fillDesa(document.getElementById("kecamatanSelect").value); renderTable(); };
document.getElementById("desaSelect").onchange = renderTable;

els.kecamatan.onchange = () => fillDesa(els.kecamatan.value);

loadGeo().then(() => {
  initMapPick();
  loadTable();
});