document.addEventListener("DOMContentLoaded", async () => {
  try {
    const res = await axios.get("../api/get_peternakan.php");
    const data = res.data;

    // Hitung Statistik
    const total = data.length;
    const aktif = data.filter(d => d.status === "aktif").length;
    const nonaktif = total - aktif;
    const totalPopulasi = data.reduce((sum, d) => sum + (parseInt(d.jumlah_ternak) || 0), 0);

    // Render Angka ke DOM
    document.getElementById("statTotal").textContent = total;
    document.getElementById("statAktif").textContent = aktif;
    document.getElementById("statNonAktif").textContent = nonaktif;
    document.getElementById("statPopulasi").textContent = totalPopulasi.toLocaleString('id-ID');

    // Render Tabel Terbaru (5 data terakhir)
    const recentTable = document.getElementById("recentTable");
    recentTable.innerHTML = "";
    const latestData = [...data].reverse().slice(0, 5); // Asumsi data terbaru ada di bawah/akhir

    if (latestData.length === 0) {
      recentTable.innerHTML = `<tr><td colspan="4" class="text-center py-4 text-gray-400">Belum ada data peternakan.</td></tr>`;
    } else {
      latestData.forEach(d => {
        const badge = d.status === 'aktif'
          ? '<span class="bg-green-100 text-green-700 px-2 py-1 rounded text-[10px] font-bold uppercase">Aktif</span>'
          : '<span class="bg-red-100 text-red-700 px-2 py-1 rounded text-[10px] font-bold uppercase">Tdk Aktif</span>';

        recentTable.innerHTML += `
           <tr class="hover:bg-gray-50 transition-colors">
             <td class="py-3 px-4 font-bold text-gray-700"><i class="fa-solid fa-piggy-bank text-pink-500 mr-2"></i>${d.nama}</td>
             <td class="py-3 px-4 text-gray-600">${d.kecamatan}</td>
             <td class="py-3 px-4 text-center font-bold">${d.jumlah_ternak}</td>
             <td class="py-3 px-4 text-center">${badge}</td>
           </tr>
         `;
      });
    }

    // Persiapkan Data untuk Chart (Kecamatan)
    const kecCount = {};
    data.forEach(d => {
      kecCount[d.kecamatan] = (kecCount[d.kecamatan] || 0) + 1;
    });
    const labelsKec = Object.keys(kecCount);
    const dataKec = Object.values(kecCount);

    // Chart 1: Bar Chart Kecamatan
    new Chart(document.getElementById("barChart"), {
      type: "bar",
      data: {
        labels: labelsKec,
        datasets: [{
          label: "Jumlah Peternakan",
          data: dataKec,
          backgroundColor: "#ec4899", // pink-500
          borderRadius: 6,
        }]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: { y: { beginAtZero: true, ticks: { stepSize: 1 } } }
      }
    });

    // Chart 2: Doughnut Chart Status
    new Chart(document.getElementById("pieChart"), {
      type: "doughnut",
      data: {
        labels: ["Aktif", "Tidak Aktif"],
        datasets: [{
          data: [aktif, nonaktif],
          backgroundColor: ["#10b981", "#ef4444"], // green-500, red-500
          borderWidth: 0,
          hoverOffset: 4
        }]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { position: 'bottom' } },
        cutout: '70%'
      }
    });

  } catch (error) {
    console.error("Gagal memuat data dashboard:", error);
    document.getElementById("recentTable").innerHTML = `<tr><td colspan="4" class="text-center py-4 text-red-500">Gagal memuat data. Periksa koneksi atau database.</td></tr>`;
  }
}); 