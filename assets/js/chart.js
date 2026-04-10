axios.get("../api/get_statistik.php").then(res => {
  document.getElementById("statTotal").textContent = res.data.total;
  document.getElementById("statAktif").textContent = res.data.aktif;
  document.getElementById("statNonaktif").textContent = res.data.nonaktif;
  document.getElementById("statTernak").textContent = res.data.ternak;

  const ctx = document.getElementById("chartStatus");
  new Chart(ctx, {
    type: "doughnut",
    data: {
      labels: ["Aktif", "Tidak Aktif"],
      datasets: [{
        data: [res.data.aktif, res.data.nonaktif],
        backgroundColor: ["#22c55e", "#ef4444"]
      }]
    }
  });
});