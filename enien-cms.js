/**
 * ENIEN STUDIO — Shared CMS Client & Default Data
 * Menghubungkan artikel.html, proyek.html, dan admin.html ke Google Apps Script (GAS)
 */
(function (global) {
    // Tempel URL Web App GAS Anda di sini agar semua pengunjung langsung mendapat update terbaru:
    // Contoh: 'https://script.google.com/macros/s/AKfycb.../exec'
    const DEFAULT_GAS_URL = 'https://script.google.com/macros/s/AKfycbxpLYyOYYrpiZs8dAXx9oA2BatzHrgAzUvgeuHUwaAmR64onHwZ4qiMCzu0SHyzunKLfg/exec';

    const STORAGE_KEYS = {
        GAS_URL: 'enien-gas-url',
        ARTICLES_CACHE: 'enien-cms-articles-cache',
        PROJECTS_CACHE: 'enien-cms-projects-cache',
        ORDERS_CACHE: 'enien-cms-orders-cache'
    };

    const ORDER_STATUSES = {
        'baru': 'Baru',
        'diproses': 'Diproses',
        'selesai': 'Selesai',
        'dibatalkan': 'Dibatalkan'
    };

    const ARTICLE_CATEGORIES = {
        'efek-teks': 'Efek Teks',
        'tekstur': 'Tekstur & Print',
        'ui-web': 'UI/UX & Web',
        'vektor': 'Vektor & Outline'
    };

    const PROJECT_CATEGORIES = {
        'branding': 'Branding',
        'uiux': 'UI/UX Design',
        'web': 'Web Development',
        'graphic': 'Graphic & Poster',
        'packaging': 'Packaging',
        'vector': '3D & Vektor'
    };

    const DEFAULT_ARTICLES = [
        {
            id: 'efek-chrome-3d',
            featured: true,
            category: 'efek-teks',
            categoryLabel: 'Efek Teks',
            level: 'Menengah',
            readTime: '6 menit baca',
            tools: 'Photoshop / Illustrator',
            date: '30 Nov 2026',
            title: 'Cara Membuat Efek Teks Chrome Metalik 3D yang Tajam & Mengilap',
            excerpt: 'Panduan lengkap menyusun kurva refleksi horizon, Bevel & Emboss, serta kilau spekular agar teks terlihat seperti logam krom sungguhan.',
            intro: 'Efek teks chrome atau liquid metal kembali populer di poster musik, sampul album, hingga branding modern. Rahasianya bukan sekadar warna abu-abu, melainkan garis cakrawala (horizon line) yang tajam antara terang di atas dan gelap di bagian tengah.',
            visualHtml: '<div class="fx-demo fx-chrome"><span class="fx-chrome-text">CHROME</span></div>',
            steps: [
                {
                    title: 'Siapkan Teks Tebal & Bentuk Garis Cakrawala',
                    text: 'Gunakan font display tebal atau serif berkarakter. Di Photoshop, ubah teks menjadi Smart Object agar efek tetap bisa diedit kapan saja tanpa merusak huruf asli.',
                    param: 'Font: Syne / Unbounded 800  |  Convert to Smart Object'
                },
                {
                    title: 'Terapkan Gradient Overlay Berpola Horizon',
                    text: 'Kunci kilau metalik ada pada transisi mendadak dari putih-perak ke gelap di tengah (50%), lalu memantul terang lagi di bawah. Gunakan sudut 90 derajat.',
                    param: 'Gradient: #FFFFFF (0%) → #C4B5FD (30%) → #1E1B2E (50%) → #E4E4E7 (75%) → #52525B (100%)'
                },
                {
                    title: 'Tambahkan Bevel & Emboss untuk Kedalaman 3D',
                    text: 'Aktifkan Bevel & Emboss dengan teknik Chisel Hard agar tepi logam terasa tajam. Naikkan Gloss Contour ke bentuk kurva bergelombang (Ring / Double Ring).',
                    param: 'Style: Inner Bevel | Technique: Chisel Hard | Depth: 250% | Size: 18px'
                },
                {
                    title: 'Finishing Outer Glow & Bintang Kilau',
                    text: 'Tambahkan Outer Glow ungu lembut di belakang teks dan letakkan 2–3 titik kilau lens flare di sudut paling terang untuk memperkuat kesan refleksi cahaya.',
                    param: 'Outer Glow: #8B5CF6 | Blend: Screen | Opacity: 45% | Size: 35px'
                }
            ]
        },
        {
            id: 'efek-halftone-riso',
            category: 'tekstur',
            categoryLabel: 'Tekstur & Print',
            level: 'Pemula',
            readTime: '4 menit baca',
            tools: 'Photoshop / CorelDRAW',
            date: '28 Nov 2026',
            title: 'Membuat Efek Halftone & Risograph Retro ala Poster Majalah',
            excerpt: 'Ubah objek polos atau foto menjadi susunan titik-titik cetak klasik yang berkarakter hanya dalam 4 langkah sederhana.',
            intro: 'Efek halftone meniru cara mesin cetak offset dan risograph membentuk gradasi memakai ukuran titik tinta. Sangat efektif untuk memberi nuansa indie, poster acara, maupun desain kaos.',
            visualHtml: '<div class="fx-demo fx-halftone"><div class="fx-halftone-badge">HALFTONE</div></div>',
            steps: [
                {
                    title: 'Ubah Layer Objek ke Grayscale atau Gradient Hitam-Putih',
                    text: 'Pastikan objek atau foto punya kontras gelap-terang yang jelas. Area paling gelap akan menghasilkan titik besar, sedangkan area terang menghasilkan titik kecil.',
                    param: 'Image → Adjustments → Gradient Map (Black #000000 to White #FFFFFF)'
                },
                {
                    title: 'Terapkan Filter Color Halftone / Bitmap Pattern',
                    text: 'Masuk ke menu Filter → Pixelate → Color Halftone. Samakan semua sudut Channel (1–4) ke angka 45 derajat agar pola titik tersusun rapi monokrom, tidak berantakan.',
                    param: 'Filter → Pixelate → Color Halftone | Max Radius: 8px | All Channels: 45°'
                },
                {
                    title: 'Warnai Titik dengan Blend Mode Multiply / Screen',
                    text: 'Letakkan layer warna solid (misalnya ungu #8B5CF6) di atasnya dengan Clipping Mask, atau ubah layer halftone ke Screen di atas latar gelap.',
                    param: 'Blend Mode: Screen (latar gelap) / Multiply (kertas terang)'
                },
                {
                    title: 'Tambahkan Sedikit Offset untuk Kesan Risograph',
                    text: 'Duplikat layer halftone, beri warna kontras kedua, lalu geser 3–4 piksel ke kanan bawah supaya muncul efek misregister khas cetakan manual.',
                    param: 'Offset Duplikat: X +3px, Y +3px | Opacity: 85%'
                }
            ]
        },
        {
            id: 'efek-outline-glow',
            category: 'vektor',
            categoryLabel: 'Vektor & Outline',
            level: 'Menengah',
            readTime: '5 menit baca',
            tools: 'Illustrator / CorelDRAW / CSS',
            date: '25 Nov 2026',
            title: 'Efek Outline Vektor Bersih & Gelombang Energi untuk Web Hero',
            excerpt: 'Cara men-trace ilustrasi tangan/objek menjadi outline bersih tanpa background dan memadukannya dengan gelombang cahaya CSS.',
            intro: 'Ilustrasi garis outline hitam-putih sangat fleksibel dipakai di website karena ringan, tajam, dan mudah dibalik warnanya antara Dark Mode dan Light Mode.',
            visualHtml: '<div class="fx-demo fx-outline"><img src="img/hands_outline_wide.png" alt="Outline Hands"></div>',
            steps: [
                {
                    title: 'Tracing Garis Luar dengan Ketebalan Konsisten',
                    text: 'Gunakan Pen Tool / Bezier di CorelDRAW atau Illustrator untuk menggambar kontur utama. Gunakan ketebalan garis seragam (2pt–3pt) untuk tepi luar dan garis lebih tipis (1pt) untuk detail lipatan dalam.',
                    param: 'Outer Stroke: 2.5pt Round Cap | Inner Detail: 1pt | Warna: #FFFFFF'
                },
                {
                    title: 'Ekspor sebagai PNG Transparan atau SVG',
                    text: 'Pastikan latar belakang benar-benar kosong (Alpha = 0) saat ekspor PNG, sehingga gambar bisa langsung menempel di atas gradient maupun pola dot website.',
                    param: 'Export: PNG 32-bit Transparent (RGB + Alpha) atau SVG Clean'
                },
                {
                    title: 'Tambahkan Pendaran Cahaya & Mode Invert Otomatis',
                    text: 'Di CSS, pakai drop-shadow berlapis untuk memberi pendaran lembut, serta filter: invert(1) saat halaman berada di Light Mode agar garis putih otomatis jadi hitam.',
                    param: 'filter: drop-shadow(0 0 20px rgba(255,255,255,0.25)) drop-shadow(0 0 50px rgba(139,92,246,0.4));'
                }
            ]
        },
        {
            id: 'efek-glassmorphism',
            category: 'ui-web',
            categoryLabel: 'UI/UX & Web',
            level: 'Pemula',
            readTime: '4 menit baca',
            tools: 'Figma / CSS',
            date: '21 Nov 2026',
            title: 'Resep Efek Glassmorphism & Frosted Card yang Tidak Bikin Teks Buram',
            excerpt: 'Rumus cepat mengatur blur, transparansi latar, dan border tipis agar komponen kaca terlihat modern dan tetap mudah dibaca.',
            intro: 'Banyak pemula membuat efek kaca terlalu transparan sehingga teks di dalamnya bertabrakan dengan background. Kuncinya ada pada keseimbangan opacity latar dan garis tepi cahaya (highlight border).',
            visualHtml: '<div class="fx-demo fx-glass"><div class="fx-glass-orb1"></div><div class="fx-glass-orb2"></div><div class="fx-glass-card">FROSTED GLASS UI</div></div>',
            steps: [
                {
                    title: 'Siapkan Objek Berwarna di Belakang Kartu',
                    text: 'Efek kaca baru terlihat jika ada objek atau gradasi warna di belakangnya. Letakkan 1–2 lingkaran cahaya lembut di belakang kartu sebagai sumber bias warna.',
                    param: 'Background Layer: Radial / Mesh Gradient (#8B5CF6 & #EC4899)'
                },
                {
                    title: 'Atur Fill Semi-Transparan & Background Blur',
                    text: 'Di Figma gunakan Fill putih 10–18% dengan Background Blur 16–24. Di CSS gunakan properti backdrop-filter: blur().',
                    param: 'background: rgba(255, 255, 255, 0.14); backdrop-filter: blur(16px);'
                },
                {
                    title: 'Tambahkan Border 1px Semi-Transparan',
                    text: 'Garis tepi tipis putih (opacity 20–30%) memberikan ilusi ketebalan tepi kaca yang menangkap cahaya dari atas.',
                    param: 'border: 1px solid rgba(255, 255, 255, 0.25); box-shadow: 0 12px 30px rgba(0,0,0,0.25);'
                }
            ]
        },
        {
            id: 'efek-film-noise',
            category: 'tekstur',
            categoryLabel: 'Tekstur & Print',
            level: 'Pemula',
            readTime: '3 menit baca',
            tools: 'Photoshop / SVG CSS',
            date: '18 Nov 2026',
            title: 'Menambahkan Efek Film-Grain Noise Matte di Poster & Background Web',
            excerpt: 'Menghilangkan kesan datar (flat) pada gradasi warna gelap dengan tekstur noise analog yang tajam dan ringan.',
            intro: 'Gradasi digital murni sering kali terlihat terlalu licin atau mengalami color banding. Menambahkan sedikit film grain membuat warna gelap terasa lebih taktil, hangat, dan sinematik.',
            visualHtml: '<div class="fx-demo fx-noise"><span class="fx-noise-label">Matte Film Grain</span></div>',
            steps: [
                {
                    title: 'Buat Layer Abu-Abu Netral 50% (Di Photoshop)',
                    text: 'Buat layer baru di posisi paling atas, isi dengan warna abu-abu netral (#808080), lalu ubah menjadi Smart Object.',
                    param: 'Fill: 50% Gray (#808080) | Blend Mode: Overlay / Soft Light'
                },
                {
                    title: 'Tambahkan Filter Add Noise Monochromatic',
                    text: 'Pilih Filter → Noise → Add Noise. Centang Monochromatic agar butiran hanya hitam-putih (tidak muncul bintik warna RGB), lalu atur Amount antara 5%–10%.',
                    param: 'Distribution: Gaussian | Amount: 7% | Monochromatic: ON'
                },
                {
                    title: 'Versi Ringan untuk Background Website (SVG Turbulence)',
                    text: 'Untuk web, gunakan SVG filter feTurbulence sebagai data-URI yang diulang (repeat) ukuran 165px supaya tetap tajam tanpa membebani file gambar.',
                    param: 'background-size: 165px 165px; opacity: 0.08; filter: contrast(155%);'
                }
            ]
        },
        {
            id: 'efek-duotone-poster',
            category: 'efek-teks',
            categoryLabel: 'Efek Teks',
            level: 'Pemula',
            readTime: '4 menit baca',
            tools: 'Photoshop / CorelDRAW',
            date: '14 Nov 2026',
            title: 'Efek Duotone & Gradient Map Kontras Tinggi ala Poster Musik',
            excerpt: 'Cara memetakan bayangan dan sorotan foto ke dua warna kontras agar visual kampanye tampak seragam dan ikonik.',
            intro: 'Teknik Duotone sangat membantu saat Anda punya beberapa foto dengan pencahayaan berbeda-beda namun ingin semuanya menyatu dalam satu palet warna brand.',
            visualHtml: '<div class="fx-demo fx-duotone"><div class="fx-duotone-box">DUOTONE</div></div>',
            steps: [
                {
                    title: 'Tingkatkan Kontras Foto Terlebih Dahulu',
                    text: 'Tambahkan Adjustment Layer Curves atau Levels di bawah Gradient Map agar bagian gelap benar-benar pekat dan highlight tampak tegas.',
                    param: 'Curves: Bentuk kurva "S" halus untuk menaikkan kontras shadow & highlight'
                },
                {
                    title: 'Pasang Gradient Map 2 Warna',
                    text: 'Pilih Adjustment Layer → Gradient Map. Tetapkan warna gelap pekat (#2E1065) di titik kiri (Shadow) dan warna cerah (#F472B6 atau #A78BFA) di titik kanan (Highlight).',
                    param: 'Shadow (0%): #2E1065  |  Midtone (55%): #8B5CF6  |  Highlight (100%): #F472B6'
                },
                {
                    title: 'Padukan Tipografi Tegas dengan Blend Mode',
                    text: 'Letakkan teks putih tebal di atas visual duotone, atau coba blend mode Overlay / Difference pada sebagian kata untuk menciptakan interaksi visual.',
                    param: 'Tipografi: Bold Sans-Serif | Letter-spacing: 2px–4px'
                }
            ]
        }
    ];

    const DEFAULT_PROJECTS = [
        {
            id: 'kohi-roastery',
            title: 'Kōhī Roastery — Luxury Packaging',
            shortTitle: 'Kōhī Roastery Packaging',
            client: 'Kōhī Artisan Coffee & Tea',
            category: 'packaging',
            categoryLabel: 'Packaging',
            tags: ['Packaging', 'Branding', 'Gold Foil', 'Print Design'],
            tools: 'Illustrator · Blender · Photoshop',
            year: 2026,
            likes: 842,
            views: 11400,
            featuredRank: 1,
            image: 'img/project_packaging.jpg',
            extraImage: 'img/project_brand.png',
            desc: 'Perancangan sistem kemasan premium untuk lini kopi single-origin dan teh sencha Jepang. Menggabungkan kertas bertekstur emerald matte dengan tipografi minimalis dan foil emas untuk menonjolkan karakter artisan.',
            headline: 'Material Taktil & Kemewahan Minimalis',
            highlights: [
                { title: 'Identitas Kemasan Terpadu', text: 'Setiap varian pouch kopi dan boks teh dirancang dalam satu bahasa visual seragam dengan hierarki tipografi yang mudah dibaca di rak display.' },
                { title: 'Kontras Foil Emas & Matte', text: 'Penggunaan kertas deep emerald dan krem bertekstur menciptakan pantulan hangat saat dipadukan dengan hot-stamp gold foil.' },
                { title: 'Detail Informasi Asal Biji', text: 'Blok spesifikasi asal daerah, tingkat sangrai, dan berat bersih ditata rapi menyerupai label arsip botani.' }
            ],
            palette: [
                { name: 'Emerald Matte', hex: '#1B4D3E' },
                { name: 'Warm Cream', hex: '#EAE2D0' },
                { name: 'Artisan Gold', hex: '#C8A96A' },
                { name: 'Charcoal Stone', hex: '#232325' }
            ]
        },
        {
            id: 'typo-form-26',
            title: 'TYPO / FORM 26 — Exhibition Posters',
            shortTitle: 'TYPO / FORM 26 Posters',
            client: 'Eksplorasi Tipografi Enien',
            category: 'graphic',
            categoryLabel: 'Graphic & Poster',
            tags: ['Typography', 'Swiss Grid', 'Poster Series', 'Editorial'],
            tools: 'InDesign · Illustrator · Figma',
            year: 2026,
            likes: 961,
            views: 14200,
            featuredRank: 2,
            image: 'img/project_poster.jpg',
            extraImage: 'img/project_vector3d.jpg',
            desc: 'Seri poster pameran desain bergaya Swiss brutalist dengan sistem grid ketat, kontras tipografi tinggi, serta aksen ungu elektrik khas Enien Studio untuk eksplorasi ritme dan komposisi.',
            headline: 'Eksplorasi Grid Swiss & Ritme Tipografi',
            highlights: [
                { title: 'Struktur Grid Modular', text: 'Setiap poster dibangun di atas matriks kolom asimetris agar ukuran huruf besar tetap selaras dengan mikro-tipografi di sudut bidang.' },
                { title: 'Aksen Ungu Elektrik', text: 'Di tengah dominasi hitam-putih monokrom, blok geometri ungu (#7C3AED) berfungsi sebagai jangkar fokus mata.' },
                { title: 'Seri Tiga Panel Galeri', text: 'Dirancang berkesinambungan untuk ditampilkan berdampingan dalam pameran arsitektur dan seni grafis kontemporer.' }
            ],
            palette: [
                { name: 'Gallery Black', hex: '#0D0D10' },
                { name: 'Swiss White', hex: '#F4F4F6' },
                { name: 'Electric Violet', hex: '#7C3AED' },
                { name: 'Concrete Slate', hex: '#2E2E34' }
            ]
        },
        {
            id: 'zenith-finance',
            title: 'Zenith Finance — Mobile App UI/UX',
            shortTitle: 'Zenith Finance App',
            client: 'Zenith FinTech',
            category: 'uiux',
            categoryLabel: 'UI/UX Design',
            tags: ['Mobile App', 'UI/UX Design', 'Fintech', 'Design System'],
            tools: 'Figma · ProtoPie · Design Tokens',
            year: 2026,
            likes: 734,
            views: 9800,
            featuredRank: 3,
            image: 'img/project_uiux.png',
            extraImage: 'img/project_dashboard.png',
            desc: 'Desain antarmuka aplikasi manajemen portofolio aset dan keuangan digital dengan fokus pada kejelasan visualisasi grafik, kartu saldo ringkas, dan alur transaksi cepat.',
            headline: 'Antarmuka Finansial Bersih & Intuitif',
            highlights: [
                { title: 'Ringkasan Portofolio Instan', text: 'Layar utama langsung menyajikan total saldo, tren profit/loss harian, serta tombol aksi cepat Send, Add, dan History dalam jangkauan ibu jari.' },
                { title: 'Alokasi Aset Visual', text: 'Diagram donat dan grafik garis interaktif memecah data Kripto, Saham, dan ETF menjadi informasi yang mudah dicerna.' },
                { title: 'Arsitektur Komponen Skalabel', text: 'Dibangun menggunakan design system berbasis token warna hangat dan kontras tinggi untuk meminimalkan kelelahan mata.' }
            ],
            palette: [
                { name: 'Amber Gold', hex: '#D99B26' },
                { name: 'Pure Surface', hex: '#FFFFFF' },
                { name: 'Obsidian Ink', hex: '#141418' },
                { name: 'Soft Sand', hex: '#F5EFE2' }
            ]
        },
        {
            id: 'orbital-chrome',
            title: 'Orbital Chrome — 3D & Vector Art',
            shortTitle: 'Orbital Chrome 3D',
            client: 'Enien Visual Lab',
            category: 'vector',
            categoryLabel: '3D & Vektor',
            tags: ['3D Art', 'Vektor', 'Iridescent', 'Art Direction'],
            tools: 'Blender · Illustrator · After Effects',
            year: 2026,
            likes: 1120,
            views: 16500,
            featuredRank: 4,
            image: 'img/project_vector3d.jpg',
            extraImage: 'img/project_poster.jpg',
            desc: 'Eksplorasi objek 3D geometris berbahan krom iridesen dan obsidian matte yang dipadukan dengan garis vektor orbital presisi sebagai aset visual identitas futuristik.',
            headline: 'Sintesis Material Krom & Garis Vektor',
            highlights: [
                { title: 'Kontras Krom & Obsidian', text: 'Menggabungkan refleksi metalik iridesen yang dinamis dengan permukaan matte gelap guna mempertegas kedalaman bentuk cincin.' },
                { title: 'Garis Orbit Presisi', text: 'Lintasan vektor tipis mengelilingi inti 3D sebagai simbol pertemuan antara presisi matematika dan ekspresi seni digital.' },
                { title: 'Siap Lintas Media', text: 'Di-render pada resolusi tinggi untuk kebutuhan key visual pameran, hero website, hingga animasi motion bumper.' }
            ],
            palette: [
                { name: 'Deep Violet', hex: '#2D1458' },
                { name: 'Chrome Lilac', hex: '#C4B5FD' },
                { name: 'Obsidian Core', hex: '#121218' },
                { name: 'Neon Iris', hex: '#8B5CF6' }
            ]
        },
        {
            id: 'velvet-core',
            title: 'Velvet & Core — Brand Identity',
            shortTitle: 'Velvet & Core Identity',
            client: 'Velvet & Core Consultants',
            category: 'branding',
            categoryLabel: 'Branding',
            tags: ['Branding', 'Monogram Logo', 'Stationery', 'Visual Identity'],
            tools: 'Illustrator · InDesign · Mockup Studio',
            year: 2025,
            likes: 618,
            views: 7500,
            featuredRank: 5,
            image: 'img/project_brand.png',
            extraImage: 'img/project_packaging.jpg',
            desc: 'Identitas visual korporat bergaya editorial klasik untuk firma konsultan strategis. Mencakup perancangan monogram V&C, sistem kartu nama foil ungu-emas, dan panduan tata letak dokumen resmi.',
            headline: 'Wibawa Klasik dalam Balutan Monogram Modern',
            highlights: [
                { title: 'Monogram V&C Geometris', text: 'Penggabungan huruf V dan C yang saling bertaut menciptakan tanda merek berkarakter kuat bahkan pada ukuran stempel kecil.' },
                { title: 'Sistem Stationery Lengkap', text: 'Mencakup kop surat editorial, amplop hitam embossed, hingga kartu nama berlapis tepi foil ungu.' },
                { title: 'Tipografi Serif Editorial', text: 'Pemilihan serif klasik bertulang tegas memberi kesan kredibel, mapan, dan berkelas internasional.' }
            ],
            palette: [
                { name: 'Velvet Plum', hex: '#3B1E4A' },
                { name: 'Ivory Paper', hex: '#EBEAE4' },
                { name: 'Champagne Foil', hex: '#BFA17A' },
                { name: 'Noir Matte', hex: '#1A191D' }
            ]
        },
        {
            id: 'nexus-ultra',
            title: 'Nexus Ultra — Web Landing Page',
            shortTitle: 'Nexus Ultra Web',
            client: 'Nexus Hardware',
            category: 'web',
            categoryLabel: 'Web Development',
            tags: ['Web Development', 'UI/UX Design', 'Landing Page', 'Responsive'],
            tools: 'Figma · HTML5 · CSS3 · GSAP',
            year: 2025,
            likes: 549,
            views: 6900,
            featuredRank: 6,
            image: 'img/project_web.png',
            extraImage: 'img/project_dashboard.png',
            desc: 'Perancangan sekaligus pengembangan website peluncuran produk hardware mekanik modern dengan atmosfer gelap elegan, hierarki tipografi tajam, dan performa ringan.',
            headline: 'Presentasi Produk Hardware Berperforma Tinggi',
            highlights: [
                { title: 'Hero Fokus Produk', text: 'Visual keyboard mekanik RGB ditempatkan di pusat layar gelap agar detail keycaps dan pencahayaan langsung mencuri perhatian.' },
                { title: 'Micro-Interaction Halus', text: 'Setiap bagian fitur Performance, Design, dan Connectivity merespons scroll secara progresif tanpa membebani kecepatan muat.' },
                { title: 'Konversi CTA Jelas', text: 'Tombol aksen cyan berkarakter ditempatkan strategis di navbar dan area hero untuk memandu pengunjung ke halaman pemesanan.' }
            ],
            palette: [
                { name: 'Deep Carbon', hex: '#101418' },
                { name: 'Cyber Cyan', hex: '#14B8A6' },
                { name: 'Crisp White', hex: '#F8FAFC' },
                { name: 'Slate Mist', hex: '#64748B' }
            ]
        },
        {
            id: 'veridian-eco',
            title: 'Veridian — Eco-Conscious Identity',
            shortTitle: 'Veridian Eco Identity',
            client: 'Veridian Green',
            category: 'branding',
            categoryLabel: 'Branding',
            tags: ['Branding', 'Vektor', 'Ilustrasi Organik', 'Color System'],
            tools: 'Illustrator · Figma · Brand Book',
            year: 2025,
            likes: 685,
            views: 8300,
            featuredRank: 7,
            image: 'img/project_eco.png',
            extraImage: 'img/project_packaging.jpg',
            desc: 'Identitas merek berkelanjutan yang memadukan ilustrasi vektor geometris organik dan sistem palet warna alam (Emerald, Lime, Forest, Teal) untuk kampanye ramah lingkungan.',
            headline: 'Harmoni Vektor Geometris & Ekologi Modern',
            highlights: [
                { title: 'Ilustrasi Vektor Modular', text: 'Bentuk dedaunan, aliran air, dan lingkaran kosentris disusun dengan ketebalan garis konsisten agar mudah diadaptasi ke berbagai ukuran.' },
                { title: 'Palet Warna Ekosistem', text: 'Kombinasi lima spektrum hijau-biru menggambarkan pertumbuhan, energi terbarukan, dan keseimbangan alam.' },
                { title: 'Identitas Kampanye Fleksibel', text: 'Pola utama dapat dipecah menjadi elemen grafis pendukung untuk kemasan, media sosial, dan laporan keberlanjutan.' }
            ],
            palette: [
                { name: 'Emerald', hex: '#059669' },
                { name: 'Lime Leaf', hex: '#A3E635' },
                { name: 'Forest Deep', hex: '#14532D' },
                { name: 'Teal Stream', hex: '#0D9488' }
            ]
        },
        {
            id: 'vitality-os',
            title: 'Vitality OS — Health Analytics UI',
            shortTitle: 'Vitality Dashboard UI',
            client: 'Vitality MedTech',
            category: 'web',
            categoryLabel: 'Web Development',
            tags: ['Web App', 'Dashboard UI', 'Data Viz', 'UI/UX Design'],
            tools: 'Figma · React · D3.js',
            year: 2025,
            likes: 590,
            views: 7200,
            featuredRank: 8,
            image: 'img/project_dashboard.png',
            extraImage: 'img/project_uiux.png',
            desc: 'Dashboard pemantauan biometrik dan analitik kesehatan real-time untuk tenaga medis, dirancang agar metrik tren detak jantung, tidur, dan nutrisi mudah dibaca dalam satu layar lebar.',
            headline: 'Visualisasi Data Biometrik Real-Time',
            highlights: [
                { title: 'Hierarki Informasi Medis', text: 'Skor status optimal, detak jantung, SpO2, dan siklus tidur dikelompokkan dalam kartu modular berbatas tegas.' },
                { title: 'Kontras Tinggi Mode Gelap', text: 'Latar biru-gelap dipadukan dengan aksen magenta dan cyan agar grafik tren 7 hari tetap nyaman dipantau berjam-jam.' },
                { title: 'Sistem Peringatan Cerdas', text: 'Panel Recent Alerts menyorot perubahan kondisi pasien secara langsung tanpa mengganggu pembacaan grafik utama.' }
            ],
            palette: [
                { name: 'Midnight Navy', hex: '#0B1324' },
                { name: 'Vital Magenta', hex: '#EC4899' },
                { name: 'Bio Teal', hex: '#2DD4BF' },
                { name: 'Panel Slate', hex: '#162238' }
            ]
        }
    ];

    function clone(obj) {
        return JSON.parse(JSON.stringify(obj));
    }

    function getGasUrl() {
        const stored = (localStorage.getItem(STORAGE_KEYS.GAS_URL) || '').trim();
        return stored || DEFAULT_GAS_URL.trim();
    }

    function setGasUrl(url) {
        const clean = String(url || '').trim();
        if (clean) {
            localStorage.setItem(STORAGE_KEYS.GAS_URL, clean);
        } else {
            localStorage.removeItem(STORAGE_KEYS.GAS_URL);
        }
    }

    function escapeHtml(str) {
        return String(str == null ? '' : str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function sanitizeUrl(url) {
        const val = String(url || '').trim();
        if (!val) return '';
        if (/^(https?:\/\/|img\/|\/|data:image\/)/i.test(val)) return val;
        return '';
    }

    function articleStepsToMarkdown(steps) {
        if (!Array.isArray(steps) || !steps.length) return '';
        return steps.map(st => {
            const parts = [];
            if (st.title) parts.push('## ' + String(st.title).trim());
            if (st.text) parts.push(String(st.text).trim());
            if (st.param) parts.push('> **Catatan / Parameter:** `' + String(st.param).trim() + '`');
            return parts.join('\n\n');
        }).filter(Boolean).join('\n\n');
    }

    function formatInlineProse_(escapedText) {
        return escapedText
            .replace(/&lt;span style=(?:&quot;|&#39;)([^&]+)(?:&quot;|&#39;)&gt;([\s\S]*?)&lt;\/span&gt;/g, function (_, rawStyle, inner) {
                const safeProps = [];
                rawStyle.split(';').forEach(function (decl) {
                    const idx = decl.indexOf(':');
                    if (idx === -1) return;
                    const prop = decl.slice(0, idx).trim().toLowerCase();
                    const val = decl.slice(idx + 1).trim();
                    if (prop === 'font-family' && /^[a-zA-Z0-9\s,'"-]+$/.test(val)) {
                        safeProps.push('font-family:' + val);
                    } else if (prop === 'font-size' && /^\d{1,2}px$/.test(val)) {
                        safeProps.push('font-size:' + val);
                    }
                });
                return safeProps.length ? '<span style="' + escapeHtml(safeProps.join(';')) + '">' + inner + '</span>' : inner;
            })
            .replace(/`([^`]+)`/g, '<code>$1</code>')
            .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
            .replace(/\*([^*]+)\*/g, '<em>$1</em>')
            .replace(/\[([^\]]+)\]\(([^)]+)\)/g, function (_, label, rawUrl) {
                const decoded = rawUrl.replace(/&amp;/g, '&');
                const safe = sanitizeUrl(decoded);
                if (!safe) return label;
                return '<a href="' + escapeHtml(safe) + '" target="_blank" rel="noopener noreferrer">' + label + '</a>';
            });
    }

    function renderArticleProse(rawContent, fallbackSteps, draftMap) {
        const source = String(rawContent || '').trim() || articleStepsToMarkdown(fallbackSteps);
        if (!source) return '<p>Belum ada isi artikel.</p>';

        const lines = source.replace(/\r\n/g, '\n').split('\n');
        const out = [];
        let listType = '';
        let listItems = [];
        let quoteLines = [];
        let paraLines = [];

        function flushPara() {
            if (!paraLines.length) return;
            const html = paraLines.map(l => formatInlineProse_(escapeHtml(l))).join('<br>');
            out.push('<p>' + html + '</p>');
            paraLines = [];
        }

        function flushList() {
            if (!listItems.length) return;
            const tag = listType === 'ol' ? 'ol' : 'ul';
            out.push('<' + tag + '>' + listItems.map(it => '<li>' + formatInlineProse_(escapeHtml(it)) + '</li>').join('') + '</' + tag + '>');
            listItems = [];
            listType = '';
        }

        function flushQuote() {
            if (!quoteLines.length) return;
            const html = quoteLines.map(l => formatInlineProse_(escapeHtml(l))).join('<br>');
            out.push('<blockquote>' + html + '</blockquote>');
            quoteLines = [];
        }

        for (let i = 0; i < lines.length; i++) {
            const line = lines[i];
            const trimmed = line.trim();

            if (!trimmed) {
                flushPara();
                flushList();
                flushQuote();
                continue;
            }

            if (/^---+$/.test(trimmed)) {
                flushPara();
                flushList();
                flushQuote();
                out.push('<hr>');
                continue;
            }

            const imgMatch = trimmed.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
            if (imgMatch) {
                flushPara();
                flushList();
                flushQuote();
                const rawImgUrl = String(imgMatch[2] || '').trim();
                const draftUrl = (draftMap && rawImgUrl.indexOf('draft://') === 0 && draftMap[rawImgUrl]) ? String(draftMap[rawImgUrl]) : '';
                const isSafeDraft = /^(blob:|data:image\/)/i.test(draftUrl);
                const safeSrc = isSafeDraft ? draftUrl : sanitizeUrl(rawImgUrl);
                if (safeSrc) {
                    const rawMeta = String(imgMatch[1] || '');
                    let align = 'center';
                    let widthPct = 100;
                    const cleanAltParts = [];
                    rawMeta.split('|').forEach(part => {
                        const p = part.trim();
                        if (/^align=(left|center|right)$/i.test(p)) {
                            align = p.split('=')[1].toLowerCase();
                        } else if (/^width=(\d{1,3})$/i.test(p)) {
                            const n = Number(p.split('=')[1]);
                            if (n >= 15 && n <= 100) widthPct = n;
                        } else if (p) {
                            cleanAltParts.push(p);
                        }
                    });
                    const alt = escapeHtml(cleanAltParts.join(' | '));
                    out.push(
                        '<figure class="art-prose-fig align-' + align + '" style="width:' + widthPct + '%;max-width:100%;">' +
                        '<img src="' + escapeHtml(safeSrc) + '" alt="' + alt + '" data-align="' + align + '" data-width="' + widthPct + '" loading="lazy">' +
                        (alt ? '<figcaption>' + alt + '</figcaption>' : '') +
                        '</figure>'
                    );
                }
                continue;
            }

            const alignedMatch = trimmed.match(/^<(p|h[1-6])\s+style=["']text-align:(left|center|right|justify)["']>([\s\S]+)<\/\1>$/i);
            if (alignedMatch) {
                flushPara();
                flushList();
                flushQuote();
                const tag = alignedMatch[1].toLowerCase();
                const align = alignedMatch[2].toLowerCase();
                out.push('<' + tag + ' style="text-align:' + align + ';">' + formatInlineProse_(escapeHtml(alignedMatch[3])) + '</' + tag + '>');
                continue;
            }

            const hMatch = trimmed.match(/^(#{1,6})\s+(.+)$/);
            if (hMatch) {
                flushPara();
                flushList();
                flushQuote();
                const tag = 'h' + hMatch[1].length;
                out.push('<' + tag + '>' + formatInlineProse_(escapeHtml(hMatch[2])) + '</' + tag + '>');
                continue;
            }

            const qMatch = trimmed.match(/^>\s?(.*)$/);
            if (qMatch) {
                flushPara();
                flushList();
                quoteLines.push(qMatch[1]);
                continue;
            }

            const ulMatch = trimmed.match(/^[-*]\s+(.+)$/);
            if (ulMatch) {
                flushPara();
                flushQuote();
                if (listType && listType !== 'ul') flushList();
                listType = 'ul';
                listItems.push(ulMatch[1]);
                continue;
            }

            const olMatch = trimmed.match(/^\d+\.\s+(.+)$/);
            if (olMatch) {
                flushPara();
                flushQuote();
                if (listType && listType !== 'ol') flushList();
                listType = 'ol';
                listItems.push(olMatch[1]);
                continue;
            }

            flushList();
            flushQuote();
            paraLines.push(trimmed);
        }

        flushPara();
        flushList();
        flushQuote();
        return out.join('\n');
    }

    function buildVisualPresetHtml(preset, label, imageUrl) {
        const safeLabel = escapeHtml(label || 'ENIEN');
        const safeImg = sanitizeUrl(imageUrl || 'img/hands_outline_wide.png');
        switch (preset) {
            case 'chrome':
                return `<div class="fx-demo fx-chrome"><span class="fx-chrome-text">${safeLabel}</span></div>`;
            case 'halftone':
                return `<div class="fx-demo fx-halftone"><div class="fx-halftone-badge">${safeLabel}</div></div>`;
            case 'outline':
                return `<div class="fx-demo fx-outline"><img src="${escapeHtml(safeImg)}" alt="${safeLabel}"></div>`;
            case 'glass':
                return `<div class="fx-demo fx-glass"><div class="fx-glass-orb1"></div><div class="fx-glass-orb2"></div><div class="fx-glass-card">${safeLabel}</div></div>`;
            case 'noise':
                return `<div class="fx-demo fx-noise"><span class="fx-noise-label">${safeLabel}</span></div>`;
            case 'duotone':
                return `<div class="fx-demo fx-duotone"><div class="fx-duotone-box">${safeLabel}</div></div>`;
            case 'image':
                return `<div class="fx-demo" style="background:#0e0e12;"><img src="${escapeHtml(safeImg)}" alt="${safeLabel}" style="width:100%;height:100%;object-fit:cover;"></div>`;
            default:
                return `<div class="fx-demo fx-chrome"><span class="fx-chrome-text">${safeLabel}</span></div>`;
        }
    }

    function getCachedArticles() {
        try {
            const raw = localStorage.getItem(STORAGE_KEYS.ARTICLES_CACHE);
            if (raw) {
                const parsed = JSON.parse(raw);
                if (Array.isArray(parsed) && parsed.length) return parsed;
            }
        } catch (_) {}
        return clone(DEFAULT_ARTICLES);
    }

    function getCachedProjects() {
        try {
            const raw = localStorage.getItem(STORAGE_KEYS.PROJECTS_CACHE);
            if (raw) {
                const parsed = JSON.parse(raw);
                if (Array.isArray(parsed) && parsed.length) return parsed;
            }
        } catch (_) {}
        return clone(DEFAULT_PROJECTS);
    }

    function saveLocalArticles(list) {
        localStorage.setItem(STORAGE_KEYS.ARTICLES_CACHE, JSON.stringify(list));
    }

    function saveLocalProjects(list) {
        localStorage.setItem(STORAGE_KEYS.PROJECTS_CACHE, JSON.stringify(list));
    }

    function getCachedOrders() {
        try {
            const raw = localStorage.getItem(STORAGE_KEYS.ORDERS_CACHE);
            if (raw) {
                const parsed = JSON.parse(raw);
                if (Array.isArray(parsed)) return parsed;
            }
        } catch (err) {
            console.warn('Gagal membaca cache pesanan:', err);
        }
        return [];
    }

    function saveLocalOrders(list) {
        localStorage.setItem(STORAGE_KEYS.ORDERS_CACHE, JSON.stringify(list));
    }

    async function submitOrder(order) {
        const now = new Date().toISOString();
        const item = Object.assign({
            id: 'ORD-' + Date.now(),
            clientName: '-',
            brandName: '-',
            contact: '',
            serviceId: '',
            serviceName: '-',
            price: '',
            channel: 'WhatsApp',
            status: 'baru',
            note: '',
            createdAt: now,
            updatedAt: now
        }, order || {});

        const current = getCachedOrders();
        current.unshift(item);
        saveLocalOrders(current);

        const base = getGasUrl();
        if (base) {
            try {
                await fetch(base, {
                    method: 'POST',
                    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                    body: JSON.stringify({ action: 'submitOrder', item: item }),
                    redirect: 'follow',
                    keepalive: true
                });
            } catch (err) {
                console.warn('Pesanan disimpan lokal (GAS belum sinkron):', err);
            }
        }
        return item;
    }

    function wrapFetchError_(err) {
        const msg = String((err && err.message) || err || '');
        if (/failed to fetch|networkerror|load failed/i.test(msg)) {
            return new Error('Gagal terhubung ke GAS (403/CORS). Pastikan Web App di-deploy dengan "Execute as: Me" dan "Who has access: Anyone".');
        }
        return err instanceof Error ? err : new Error(msg);
    }

    async function gasGet(params) {
        const base = getGasUrl();
        if (!base) return null;
        const qs = new URLSearchParams(params || {}).toString();
        const url = base + (base.includes('?') ? '&' : '?') + qs;
        try {
            const res = await fetch(url, { method: 'GET', redirect: 'follow' });
            if (!res.ok) throw new Error('HTTP ' + res.status);
            return await res.json();
        } catch (err) {
            throw wrapFetchError_(err);
        }
    }

    async function gasPost(payload) {
        const base = getGasUrl();
        if (!base) throw new Error('URL Google Apps Script belum diatur.');
        try {
            const res = await fetch(base, {
                method: 'POST',
                headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                body: JSON.stringify(payload),
                redirect: 'follow'
            });
            if (!res.ok) throw new Error('HTTP ' + res.status);
            return await res.json();
        } catch (err) {
            throw wrapFetchError_(err);
        }
    }

    async function fetchArticles() {
        const base = getGasUrl();
        if (!base) return { source: 'local', items: getCachedArticles() };
        const data = await gasGet({ type: 'articles' });
        if (data && data.ok && Array.isArray(data.articles)) {
            if (data.articles.length > 0) {
                saveLocalArticles(data.articles);
                return { source: 'gas', items: data.articles };
            }
            return { source: 'gas-empty', items: getCachedArticles() };
        }
        throw new Error((data && data.error) || 'Gagal mengambil data artikel');
    }

    async function fetchProjects() {
        const base = getGasUrl();
        if (!base) return { source: 'local', items: getCachedProjects() };
        const data = await gasGet({ type: 'projects' });
        if (data && data.ok && Array.isArray(data.projects)) {
            if (data.projects.length > 0) {
                saveLocalProjects(data.projects);
                return { source: 'gas', items: data.projects };
            }
            return { source: 'gas-empty', items: getCachedProjects() };
        }
        throw new Error((data && data.error) || 'Gagal mengambil data proyek');
    }

    function trackVisit(type, targetId, targetTitle) {
        try {
            const base = getGasUrl();
            if (!base) return;
            const kind = type === 'article' ? 'article' : 'page';
            const tid = String(targetId || location.pathname || '/');
            const key = 'enien_vis_' + kind + '_' + tid;
            if (sessionStorage.getItem(key)) return;
            sessionStorage.setItem(key, '1');
            gasPost({
                action: 'trackVisit',
                type: kind,
                targetId: tid,
                targetTitle: String(targetTitle || document.title || ''),
                page: location.pathname || '/'
            }).catch(function () {});
        } catch (err) {}
    }

    if (typeof document !== 'undefined' && !/\/admin(\.html)?$/i.test(location.pathname || '')) {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', function () { trackVisit('page', location.pathname, document.title); });
        } else {
            trackVisit('page', location.pathname, document.title);
        }
    }

    global.EnienCMS = {
        trackVisit,
        DEFAULT_GAS_URL,
        ARTICLE_CATEGORIES,
        PROJECT_CATEGORIES,
        ORDER_STATUSES,
        DEFAULT_ARTICLES,
        DEFAULT_PROJECTS,
        getGasUrl,
        setGasUrl,
        escapeHtml,
        sanitizeUrl,
        articleStepsToMarkdown,
        renderArticleProse,
        buildVisualPresetHtml,
        getCachedArticles,
        getCachedProjects,
        getCachedOrders,
        saveLocalArticles,
        saveLocalProjects,
        saveLocalOrders,
        submitOrder,
        gasGet,
        gasPost,
        fetchArticles,
        fetchProjects,
        clone
    };
})(window);
