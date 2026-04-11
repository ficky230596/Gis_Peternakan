<?php session_start(); ?>
<!doctype html>
<html lang="id">

<head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
    <title>Tentang Kami - SIG Peternakan Babi Minahasa</title>

    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css" />
</head>

<body class="bg-gray-50 text-gray-800 font-sans flex flex-col min-h-screen selection:bg-pink-200 selection:text-pink-900">

    <?php include "includes/user_header.php"; ?>

    <main class="flex-1">

        <!-- HERO SECTION (Header Utama yang Mewah) -->
        <section class="relative bg-gradient-to-br from-pink-600 to-rose-400 py-20 lg:py-32 overflow-hidden">
            <!-- Ornamen Dekorasi Background -->
            <div class="absolute top-0 left-0 w-full h-full overflow-hidden opacity-10 pointer-events-none">
                <svg viewBox="0 0 100 100" preserveAspectRatio="none" class="absolute w-[200%] h-[200%] top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 animate-[spin_60s_linear_infinite]">
                    <path d="M0,50 a1,1 0 0,0 100,0" fill="none" stroke="white" stroke-width="0.2"></path>
                    <path d="M0,50 a1,1 0 0,1 100,0" fill="none" stroke="white" stroke-width="0.2"></path>
                </svg>
            </div>

            <div class="relative z-10 max-w-5xl mx-auto px-4 text-center animate__animated animate__fadeInDown">
                <div class="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-2 rounded-full border border-white/30 text-white text-xs font-bold uppercase tracking-widest mb-6 shadow-sm">
                    <i class="fa-solid fa-satellite-dish"></i> Tentang Sistem
                </div>
                <h1 class="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
                    Sistem Informasi Geografis <br class="hidden md:block"> Pemetaan Peternakan
                </h1>
                <p class="text-pink-50 text-lg md:text-xl font-medium max-w-2xl mx-auto leading-relaxed">
                    Mengintegrasikan data lokasi, populasi, dan status operasional peternakan di Kabupaten Minahasa menjadi satu platform visual cerdas dan terpadu.
                </p>
            </div>
        </section>

        <!-- SECTION 2: LATAR BELAKANG & TUJUAN (Split Layout Kiri-Kanan) -->
        <section class="max-w-6xl mx-auto px-4 py-16 lg:py-24 -mt-10 lg:-mt-16 relative z-20">
            <div class="bg-white rounded-[2.5rem] shadow-xl border border-gray-100 p-8 md:p-12 lg:p-16 flex flex-col lg:flex-row items-center gap-12">

                <!-- Kolom Teks -->
                <div class="lg:w-1/2 animate__animated animate__fadeInLeft">
                    <div class="w-14 h-14 bg-pink-100 text-pink-600 rounded-2xl flex items-center justify-center text-2xl font-bold mb-6 shadow-sm">
                        <i class="fa-solid fa-bullseye"></i>
                    </div>
                    <h2 class="text-3xl font-extrabold text-gray-900 mb-6 leading-tight">Misi Kami untuk Potensi Peternakan Daerah</h2>
                    <div class="space-y-4 text-gray-600 text-sm md:text-base leading-relaxed">
                        <p>
                            Sektor peternakan babi merupakan salah satu roda penggerak ekonomi yang sangat potensial bagi masyarakat di Kabupaten Minahasa. Namun, persebaran lokasi dan data operasional yang tidak terpusat seringkali menjadi kendala dalam pemantauan.
                        </p>
                        <p>
                            Berangkat dari tantangan tersebut, platform <strong>Sistem Informasi Geografis (SIG)</strong> ini dirancang khusus untuk memecahkan kebuntuan informasi. Kami menyajikan pangkalan data visual yang transparan, mudah diakses, dan akurat secara <i>real-time</i>.
                        </p>
                        <p>
                            Tujuan akhirnya adalah mempermudah para pelaku usaha peternakan, masyarakat, konsumen, serta pemerintah dalam menganalisis persebaran sentra produksi dan mengambil keputusan strategis demi kemajuan daerah.
                        </p>
                    </div>
                </div>

                <!-- Kolom Gambar/Ilustrasi -->
                <div class="lg:w-1/2 w-full animate__animated animate__fadeInRight">
                    <div class="relative rounded-3xl overflow-hidden shadow-2xl bg-gray-100 aspect-[4/3] group border-4 border-white">
                        <img src="assets/img/bener.jpeg" alt="Ilustrasi Peternakan Babi" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700">
                        <!-- Overlay Gradient -->
                        <div class="absolute inset-0 bg-gradient-to-t from-gray-900/60 via-transparent to-transparent"></div>
                        <!-- Badge Pojok Kiri Bawah -->
                        <div class="absolute bottom-4 left-4 bg-white/90 backdrop-blur px-4 py-2 rounded-xl shadow-lg border border-white flex items-center gap-3">
                            <i class="fa-solid fa-location-dot text-pink-600 text-xl"></i>
                            <div>
                                <p class="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Cakupan Wilayah</p>
                                <p class="text-sm font-extrabold text-gray-800">Kabupaten Minahasa</p>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </section>

        <!-- SECTION 3: FUNGSI DAN MANFAAT (Kartu Grid Modern) -->
        <section class="max-w-6xl mx-auto px-4 pb-20 lg:pb-32">
            <div class="text-center max-w-2xl mx-auto mb-12 animate__animated animate__fadeInUp">
                <h2 class="text-3xl font-extrabold text-gray-900 mb-4">Fitur dan Nilai Guna</h2>
                <p class="text-gray-500 text-sm">Bagaimana platform pemetaan ini memberikan kemudahan bagi masyarakat dan pemerintah melalui sistem yang saling terhubung.</p>
            </div>

            <div class="grid md:grid-cols-2 lg:grid-cols-2 gap-6">

                <!-- Card 1 -->
                <div class="bg-white p-8 rounded-3xl border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(236,72,153,0.1)] transition-all duration-300 group">
                    <div class="flex items-start gap-5">
                        <div class="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center shrink-0 text-2xl group-hover:scale-110 transition-transform">
                            <i class="fa-solid fa-map-location-dot"></i>
                        </div>
                        <div>
                            <h3 class="font-extrabold text-gray-900 text-lg mb-2 group-hover:text-blue-600 transition-colors">Visualisasi Sebaran Wilayah</h3>
                            <p class="text-sm text-gray-500 leading-relaxed">Menyajikan titik pasti persebaran lokasi peternakan di atas peta interaktif. Memudahkan pemantauan sentra produksi dari tingkat desa hingga kecamatan secara jelas.</p>
                        </div>
                    </div>
                </div>

                <!-- Card 2 -->
                <div class="bg-white p-8 rounded-3xl border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(249,115,22,0.1)] transition-all duration-300 group">
                    <div class="flex items-start gap-5">
                        <div class="w-14 h-14 bg-orange-50 text-orange-500 rounded-2xl flex items-center justify-center shrink-0 text-2xl group-hover:scale-110 transition-transform">
                            <i class="fa-solid fa-route"></i>
                        </div>
                        <div>
                            <h3 class="font-extrabold text-gray-900 text-lg mb-2 group-hover:text-orange-500 transition-colors">Navigasi Pemandu Rute Cerdas</h3>
                            <p class="text-sm text-gray-500 leading-relaxed">Mendeteksi lokasi pengguna secara otomatis dan mencarikan opsi rute jalan raya terpendek menuju peternakan, layaknya sistem GPS profesional.</p>
                        </div>
                    </div>
                </div>

                <!-- Card 3 -->
                <div class="bg-white p-8 rounded-3xl border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(16,185,129,0.1)] transition-all duration-300 group">
                    <div class="flex items-start gap-5">
                        <div class="w-14 h-14 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center shrink-0 text-2xl group-hover:scale-110 transition-transform">
                            <i class="fa-solid fa-chart-pie"></i>
                        </div>
                        <div>
                            <h3 class="font-extrabold text-gray-900 text-lg mb-2 group-hover:text-green-600 transition-colors">Monitoring Status & Populasi</h3>
                            <p class="text-sm text-gray-500 leading-relaxed">Memiliki statistik terpusat untuk mengetahui kapasitas (populasi ternak) secara transparan, serta memantau mana peternakan yang sedang aktif atau tidak aktif.</p>
                        </div>
                    </div>
                </div>

                <!-- Card 4 -->
                <div class="bg-white p-8 rounded-3xl border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(236,72,153,0.1)] transition-all duration-300 group">
                    <div class="flex items-start gap-5">
                        <div class="w-14 h-14 bg-pink-50 text-pink-600 rounded-2xl flex items-center justify-center shrink-0 text-2xl group-hover:scale-110 transition-transform">
                            <i class="fa-solid fa-search"></i>
                        </div>
                        <div>
                            <h3 class="font-extrabold text-gray-900 text-lg mb-2 group-hover:text-pink-600 transition-colors">Pencarian Terstruktur</h3>
                            <p class="text-sm text-gray-500 leading-relaxed">Direktori lengkap yang dapat disaring berdasarkan nama pemilik, kecamatan, maupun desa. Pencarian informasi menjadi lebih spesifik, akurat, dan hemat waktu.</p>
                        </div>
                    </div>
                </div>

            </div>
        </section>

        <!-- SECTION 4: CALL TO ACTION -->
        <section class="max-w-4xl mx-auto px-4 pb-20 animate__animated animate__fadeInUp animate__delay-1s">
            <div class="bg-gray-900 rounded-[2rem] p-10 md:p-14 text-center relative overflow-hidden shadow-2xl">
                <!-- Ornamen -->
                <div class="absolute top-0 right-0 -mr-10 -mt-10 w-40 h-40 bg-pink-500 rounded-full blur-3xl opacity-30"></div>
                <div class="absolute bottom-0 left-0 -ml-10 -mb-10 w-40 h-40 bg-blue-500 rounded-full blur-3xl opacity-30"></div>

                <h2 class="relative z-10 text-2xl md:text-3xl font-extrabold text-white mb-4">Ingin mulai menjelajah?</h2>
                <p class="relative z-10 text-gray-400 text-sm md:text-base mb-8 max-w-lg mx-auto">
                    Temukan peternakan terdekat dengan lokasi Anda saat ini dan gunakan fitur navigasi jalan cerdas kami.
                </p>
                <a href="map.php" class="relative z-10 inline-flex items-center gap-2 bg-pink-600 hover:bg-pink-500 text-white font-bold py-3 px-8 rounded-full transition-all shadow-[0_0_20px_rgba(236,72,153,0.5)] hover:shadow-[0_0_30px_rgba(236,72,153,0.8)]">
                    <i class="fa-solid fa-map-location-dot"></i> Buka Peta Interaktif
                </a>
            </div>
        </section>

    </main>

    <?php include "includes/user_footer.php"; ?>

</body>

</html>