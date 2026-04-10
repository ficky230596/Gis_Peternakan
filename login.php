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
  $error = "Username atau password salah.";
}
?>
<!doctype html>
<html lang="id">
<head>
  <meta charset="utf-8" />
  <title>Login Admin</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="stylesheet" href="assets/css/login.css">
</head>
<body class="bg-gray-100 flex items-center justify-center h-screen">
  <form method="post" class="bg-white p-6 rounded shadow w-96 login-card">
    <h1 class="text-xl font-bold mb-4">Login Admin</h1>
    <?php if ($error): ?>
      <div class="bg-red-100 text-red-700 p-2 rounded mb-3"><?php echo $error; ?></div>
    <?php endif; ?>
    <input name="username" class="border rounded px-3 py-2 w-full mb-3" placeholder="Username" required>
    <input name="password" type="password" class="border rounded px-3 py-2 w-full mb-3" placeholder="Password" required>
    <button class="bg-pink-600 text-white px-4 py-2 rounded w-full">Masuk</button>
    <a href="index.php" class="block text-center text-sm text-gray-500 mt-3">Kembali</a>
  </form>
  <script src="assets/js/login.js"></script>
</body>
</html>