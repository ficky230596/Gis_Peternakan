<?php
session_start();
require_once __DIR__ . "/api/koneksi.php";

$error = "";
if ($_SERVER["REQUEST_METHOD"] === "POST") {
  $username = $_POST["username"] ?? "";
  $password = $_POST["password"] ?? "";

  $stmt = $conn->prepare("SELECT id, username, password_hash FROM admin_users WHERE username=? LIMIT 1");
  $stmt->bind_param("s", $username);
  $stmt->execute();
  $res = $stmt->get_result();
  if ($row = $res->fetch_assoc()) {
    if (password_verify($password, $row["password_hash"])) {
      $_SESSION["admin_id"] = $row["id"];
      $_SESSION["admin_username"] = $row["username"];
      header("Location: admin/dashboard.php");
      exit;
    }
  }
  $error = "Username atau password salah. Silakan coba lagi.";
}
?>
<!doctype html>
<html lang="id">

<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
  <title>Login Administrator - SIG Minahasa</title>

  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css" rel="stylesheet">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css" />

  <!-- CSS Kustom bawaan Anda tetap di-load jika ada tambahan efek khusus -->
  <link rel="stylesheet" href="assets/css/login.css">
</head>

<body class="bg-gray-50 flex items-center justify-center min-h-screen font-sans p-4 selection:bg-pink-200 selection:text-pink-900">

  <!-- Container Utama -->
  <div class="bg-white w-full max-w-4xl flex flex-col md:flex-row rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-gray-100 overflow-hidden animate__animated animate__zoomIn animate__faster">

    <!-- Sisi Kiri: Gambar Branding/Ilustrasi -->
    <div class="md:w-1/2 bg-gray-900 relative hidden md:flex flex-col justify-between p-12 text-white">
      <div class="absolute inset-0 bg-cover bg-center opacity-40 mix-blend-overlay" style="background-image: url('https://images.unsplash.com/photo-1594770281698-f2ad5ee24a2e?q=80&w=1000&auto=format&fit=crop');"></div>
      <!-- Efek Gradient Warna SIG -->
      <div class="absolute inset-0 bg-gradient-to-br from-pink-600/60 to-purple-900/80"></div>

      <!-- Top Branding -->
      <div class="relative z-10 flex items-center gap-3">
        <div class="w-12 h-12 bg-white rounded-xl flex items-center justify-center p-1.5 shadow-lg">
          <img src="assets/img/logo.png" alt="Logo SIG" class="w-full h-full object-contain">
        </div>
        <div>
          <h2 class="text-lg font-extrabold tracking-wide">SIG Peternakan</h2>
          <p class="text-[10px] text-pink-200 uppercase tracking-widest font-bold">Kabupaten Minahasa</p>
        </div>
      </div>

      <!-- Bottom Text -->
      <div class="relative z-10 mt-auto pt-20">
        <h3 class="text-3xl font-bold mb-4 leading-tight">Portal Manajemen<br>Data Spasial</h3>
        <p class="text-sm text-gray-300 leading-relaxed font-light">
          Akses eksklusif administrator untuk mengelola titik lokasi peternakan, memperbarui kapasitas ternak, dan memantau status operasional secara real-time.
        </p>
      </div>
    </div>

    <!-- Sisi Kanan: Form Login -->
    <div class="md:w-1/2 p-8 md:p-12 flex flex-col justify-center bg-white relative">

      <!-- Tombol Kembali Absolut -->
      <a href="index.php" class="absolute top-6 right-6 text-gray-400 hover:text-pink-600 transition-colors text-sm font-bold flex items-center gap-2 bg-gray-50 hover:bg-pink-50 px-4 py-2 rounded-full border border-gray-100">
        <i class="fa-solid fa-arrow-left"></i> Kembali
      </a>

      <!-- Header Form (Muncul Logo di Mobile saja) -->
      <div class="mb-8 md:mt-0 mt-8">
        <div class="md:hidden flex items-center gap-3 mb-6">
          <div class="w-12 h-12 bg-white rounded-xl flex items-center justify-center p-1.5 shadow-md border border-gray-100">
            <img src="assets/img/logo.png" alt="Logo SIG" class="w-full h-full object-contain">
          </div>
          <div>
            <h2 class="text-lg font-extrabold text-gray-800 tracking-wide">SIG Minahasa</h2>
            <p class="text-[10px] text-pink-500 uppercase tracking-widest font-bold">Portal Admin</p>
          </div>
        </div>
        <h1 class="text-3xl font-extrabold text-gray-900">Selamat Datang!</h1>
        <p class="text-sm text-gray-500 mt-2">Silakan masukkan kredensial administrator Anda.</p>
      </div>

      <!-- Pesan Error -->
      <?php if ($error): ?>
        <div class="bg-red-50 border-l-4 border-red-500 text-red-700 p-4 rounded-r-lg mb-6 flex items-start gap-3 animate__animated animate__headShake">
          <i class="fa-solid fa-triangle-exclamation mt-0.5"></i>
          <span class="text-sm font-semibold"><?php echo $error; ?></span>
        </div>
      <?php endif; ?>

      <!-- Form Login -->
      <form method="post" class="space-y-5 login-card">

        <div>
          <label class="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">Username</label>
          <div class="relative">
            <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
              <i class="fa-solid fa-user"></i>
            </div>
            <input name="username" type="text" class="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-pink-500 focus:border-pink-500 outline-none transition-all" placeholder="Ketik username Anda..." required autofocus>
          </div>
        </div>

        <div>
          <label class="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">Password</label>
          <div class="relative">
            <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
              <i class="fa-solid fa-lock"></i>
            </div>
            <input name="password" id="passwordField" type="password" class="w-full pl-11 pr-12 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-pink-500 focus:border-pink-500 outline-none transition-all" placeholder="Ketik sandi rahasia..." required>

            <!-- Tombol Intip Password -->
            <button type="button" onclick="togglePassword()" class="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-pink-600 focus:outline-none transition-colors">
              <i class="fa-solid fa-eye" id="eyeIcon"></i>
            </button>
          </div>
        </div>

        <button type="submit" class="w-full bg-pink-600 hover:bg-pink-700 text-white font-bold text-sm py-3.5 rounded-xl shadow-[0_10px_20px_rgba(236,72,153,0.3)] hover:shadow-[0_10px_20px_rgba(236,72,153,0.4)] transition-all transform hover:-translate-y-0.5 flex justify-center items-center gap-2 mt-4">
          <i class="fa-solid fa-right-to-bracket"></i> Masuk Dashboard
        </button>

      </form>

      <!-- Footer Info -->
      <p class="text-center text-[10px] text-gray-400 font-semibold mt-8 uppercase tracking-widest">
        &copy; 2026 Admin SIG Minahasa. Secure Login.
      </p>

    </div>
  </div>

  <script src="assets/js/login.js"></script>

  <script>
    // Fitur Intip Password (Eye Icon Toggle)
    function togglePassword() {
      const pwd = document.getElementById("passwordField");
      const icon = document.getElementById("eyeIcon");
      if (pwd.type === "password") {
        pwd.type = "text";
        icon.classList.remove("fa-eye");
        icon.classList.add("fa-eye-slash");
        icon.classList.add("text-pink-500");
      } else {
        pwd.type = "password";
        icon.classList.remove("fa-eye-slash");
        icon.classList.remove("text-pink-500");
        icon.classList.add("fa-eye");
      }
    }
  </script>
</body>

</html>