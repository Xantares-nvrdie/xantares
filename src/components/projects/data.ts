export type Project = {
	title: string
	tags: string[]
	/** Ringkasan singkat di kartu. */
	description: string
	/** Kalimat pembuka satu baris di bawah judul modal. */
	tagline: string
	/** Masalah atau konteks yang melatarbelakangi proyek. Pisah paragraf dengan "\n\n". */
	problem: string
	/** Penjelasan cara kerja proyek di modal. */
	overview: string
	role?: string
	team: string
	highlights: { title: string; body: string }[]
	stack: string[]
	/** Kosong = modal menampilkan "Repo privat". */
	repo?: string
	demo?: string
	/** Warna latar sampul. */
	color: string
	/** Screenshot aplikasi (object-cover) atau logo (object-contain). Kosong = sampul tulisan. */
	image?: { src: string; kind: 'screenshot' | 'logo'; className?: string }
	/** Ditampilkan besar di deretan atas. */
	featured?: boolean
}

export const PROJECTS: Project[] = [
	{
		title: 'TenderSeal',
		featured: true,
		tags: ['Fullstack', 'Blockchain', 'Cryptography'],
		description:
			'E-procurement dengan penawaran tertutup. Harga dienkripsi di browser, dikunci dengan commit-reveal, dan dicatat di smart contract.',
		tagline: 'Sistem e-procurement dengan penawaran tertutup memakai enkripsi di browser dan skema commit-reveal.',
		problem:
			'Proses pengadaan konvensional rentan terhadap kebocoran harga, manipulasi penawaran, dan kolusi karena panitia atau administrator server bisa melihat angka penawaran peserta sebelum batas waktu tender berakhir.',
		overview:
			'TenderSeal mengurangi kepercayaan yang harus diberikan ke admin server.\n\nVendor mengenkripsi harga penawaran beserta dokumennya di browser sebelum dikirim. Selama tender berlangsung, server berperan sebagai relayer yang mencatat hash komitmen ke smart contract. Saat tahap reveal dibuka, vendor mendekripsi penawaran dengan PIN miliknya, sistem memverifikasi kecocokan hash, lalu memeringkat vendor dengan formula Z-Score.',
		role: 'Fullstack & Blockchain Developer: membangun arsitektur aplikasi, enkripsi client-side, integrasi smart contract Solidity, dan modul backend ElysiaJS.',
		team: 'Tim 3 orang (kontributor utama)',
		highlights: [
			{
				title: 'Enkripsi Client-Side & Commit-Reveal',
				body: 'Harga penawaran dan dokumen dienkripsi di browser dengan AES-GCM 256-bit. Kunci diturunkan dari PIN vendor memakai PBKDF2-SHA256 (100.000 iterasi), dan PIN tidak dikirim ke server.'
			},
			{
				title: 'Jejak On-Chain',
				body: 'Hash komitmen dicatat di smart contract Solidity lewat Ethers.js, sehingga perubahan penawaran setelah dikirim bisa dideteksi.'
			},
			{
				title: 'Evaluasi Z-Score',
				body: 'Setelah fase dekripsi selesai, sistem menghitung dan menyusun peringkat vendor dengan formula Z-Score.'
			},
			{
				title: 'RBAC Multi-Peran & Audit Log',
				body: 'Dashboard dan hak akses terpisah untuk System Admin, Procurement Officer, dan Vendor dengan Better-Auth, undangan organisasi, serta pencatatan audit log.'
			}
		],
		stack: ['Next.js', 'React', 'Tailwind CSS', 'ElysiaJS', 'Bun', 'PostgreSQL', 'Drizzle ORM', 'Better-Auth', 'Supabase Storage', 'Solidity', 'Ethers.js', 'Web Crypto API'],
		repo: 'https://github.com/Xantares-nvrdie/tenderseal',
		color: '#0d1512',
		image: { src: '/projects/tenderseal.png', kind: 'logo', className: 'invert' }
	},
	{
		title: 'Inklusa',
		featured: true,
		tags: ['Fullstack', 'EdTech'],
		description:
			'Asisten guru kelas inklusif: hambatan belajar yang diamati diubah jadi intervensi terstruktur, lalu hasilnya dipantau.',
		tagline:
			'Decision support system berbasis web untuk membantu guru kelas inklusif mengubah pengamatan hambatan belajar menjadi intervensi terstruktur.',
		problem:
			'Guru reguler di kelas inklusif kerap menemui siswa dengan hambatan belajar spesifik, tetapi kesulitan menentukan strategi pendampingan yang konkret dan berbasis bukti tanpa melangkahi ranah diagnosis medis atau psikologis.',
		overview:
			'Inklusa mengikuti siklus Observe → Understand → Act → Reflect dengan prinsip learning difficulty ≠ lack of understanding.\n\nAlih-alih mendiagnosis siswa, sistem membantu guru mencatat hambatan belajar yang tampak di kelas, menyarankan strategi berbasis prinsip Universal Design for Learning (UDL), lalu menyusunnya menjadi Action Plan yang dievaluasi secara berkala.',
		role: 'Fullstack Developer: merancang alur Quick Check, basis pengetahuan intervensi, backend API ElysiaJS + OpenAPI, skema Drizzle, dan antarmuka responsif dwibahasa.',
		team: 'Tim 2 orang (kontributor utama) · Juara 2 ITASE Fest 7.0',
		highlights: [
			{
				title: 'Quick Check 4 Tahap (< 2 Menit)',
				body: 'Guru memilih konteks siswa, kategori hambatan, dan klarifikasi perilaku untuk menerima 2–3 rekomendasi dukungan lengkap dengan alasan kecocokan dan riwayat efektivitasnya.'
			},
			{
				title: 'Action Plan & Evaluasi Longitudinal',
				body: 'Setiap intervensi punya tujuan terukur, siklus status (Planned, In Progress, Needs Reflection, Completed), dan refleksi 4 tingkat di timeline profil siswa.'
			},
			{
				title: 'Portal Admin & Kurasi Pengetahuan',
				body: 'Pengelolaan akun guru dengan alur persetujuan, manajemen kelas dan siswa, kurasi pustaka intervensi, serta pemantauan agregat efektivitas strategi.'
			},
			{
				title: 'Mobile-First & Dwibahasa',
				body: 'Antarmuka responsif dengan tab bar dan bottom sheet, Bahasa Indonesia dan Inggris, serta dokumentasi API interaktif berbasis OpenAPI.'
			}
		],
		stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS 4', 'Framer Motion', 'ElysiaJS', 'PostgreSQL', 'Drizzle ORM', 'Better-Auth', 'OpenAPI', 'Bun'],
		repo: 'https://github.com/Xantares-nvrdie/inklusa',
		demo: 'https://inklusa-delta.vercel.app',
		color: '#dff1ed',
		image: { src: '/projects/inklusa-app.jpg', kind: 'screenshot' }
	},
	{
		title: 'Data Slayer 4.0',
		featured: true,
		tags: ['Computer Vision', 'Deep Learning', 'PyTorch'],
		description: 'Deteksi kecurangan ujian dari video dengan ensemble multi-stream. Rank 25 leaderboard, Macro F1 0.8699.',
		tagline: 'Deteksi kecurangan ujian berbasis video (1.515 sequence 30 frame) memakai ensemble multi-stream computer vision.',
		problem:
			'Data latih berupa 416 video penuh (16 detik, 1280×720) yang hanya berlabel per video, sedangkan data uji berupa 1.515 potongan 1 detik (30 frame, 640×360) dari subjek baru. Tantangan utamanya label noise temporal, domain shift resolusi, serta pasangan kelas yang hampir identik pada satu frame.',
		overview:
			'Pipeline divalidasi dengan GroupKFold 5-fold per subjek agar identitas peserta tidak bocor antar fold, dengan simulasi domain test (downscale 640×360 + kompresi JPEG) dan deteksi posisi peserta berbasis FasterRCNN untuk membuat crop adaptif.\n\nUntuk mengatasi label noise temporal, tim menganotasi video kamera depan secara manual, memindahkan segmen aktif ke kamera samping dengan estimasi lag gerak, lalu memakai profil onset. Prediksi Out-Of-Fold dari semua stream digabung lewat MLP Stacker dengan threshold yang dioptimasi terhadap Macro F1.',
		team: 'Tim Raurus (3 orang)',
		highlights: [
			{
				title: 'Multi-Stream Video Backbones',
				body: 'VideoMAE-Large, VideoMAE-Base, dan Swin3D-Base pada variasi crop (square, wide, dan split-canvas mata/tangan) sehingga tiap stream menangkap konteks gerak yang berbeda.'
			},
			{
				title: 'Pose Kinematics & DINOv2',
				body: '17 keypoint tubuh dari KeypointRCNN dijadikan vektor kinematika, ditambah embedding DINOv2 pada area kepala dan tangan di sepanjang 30 frame.'
			},
			{
				title: 'Anotasi Temporal',
				body: 'Label video yang noisy ditangani dengan anotasi manual segmen curang, sinkronisasi lag kamera depan ke samping, dan pelunakan target.'
			},
			{
				title: 'Anti-Leakage GroupKFold',
				body: '26 subjek dipisah ketat dalam 5 fold, lalu prediksi OOF semua stream digabung dengan MLP Stacker.'
			}
		],
		stack: ['Python', 'PyTorch', 'VideoMAE', 'Swin3D', 'DINOv2', 'FasterRCNN', 'KeypointRCNN', 'OpenCV', 'Scikit-learn'],
		color: '#2a2566'
	},
	{
		title: 'Kalkurasa',
		tags: ['Fullstack', 'Next.js', 'Go'],
		description: 'Sistem keputusan pesanan untuk UMKM kuliner pre-order: kapasitas, margin, kas, dan lead time dicek otomatis.',
		tagline: 'Sistem keputusan pesanan, kapasitas dapur, dan proyeksi kas untuk UMKM kuliner berbasis pre-order (GTNIC 2026).',
		problem:
			'UMKM kuliner pre-order biasanya menerima pesanan lewat chat sambil menebak apakah dapur masih muat, harga masih untung, dan kas cukup untuk belanja bahan. Akibatnya pesanan menumpuk di satu hari, margin tergerus diskon, dan kas kering sebelum pelunasan masuk.',
		overview:
			'Kalkurasa mengubah tebakan itu menjadi empat gerbang keputusan otomatis (Kapasitas, Margin, Kas, Lead Time) yang dihitung engine Go deterministik.\n\nPesanan yang lolos keempat gerbang diterima otomatis. Bila ada yang gagal, sistem menyusun tawaran balik berisi tanggal produksi terdekat, harga minimal, dan DP dinamis.',
		role: 'Fullstack Developer: membangun UI operasional responsif (proyeksi kas 14 hari, feed audit, jadwal karyawan), alur demo multi-peran, serta integrasi frontend Next.js ke backend Go.',
		team: 'Tim 2 orang (GTNIC 2026)',
		highlights: [
			{
				title: 'Decision Engine 4 Gerbang',
				body: 'Rumus bisnis dipusatkan di engine Go memakai shopspring/decimal, dan kapasitas harian dikunci dengan PostgreSQL SELECT ... FOR UPDATE.'
			},
			{
				title: 'Tawaran Balik Otomatis',
				body: 'Status 4 gerbang dan dampak pesanan ditampilkan lengkap dengan saran tanggal alternatif, harga minimal, dan DP dinamis.'
			},
			{
				title: 'Operasional Dapur & Proyeksi Kas',
				body: 'Kalender kapasitas per sumber daya, daftar belanja bahan dari pesanan terkonfirmasi, tugas karyawan, KPI, dan proyeksi kas harian.'
			},
			{
				title: 'RBAC Multi-Peran',
				body: 'Dashboard terpisah per peran dengan JWT HttpOnly cookie; karyawan tidak menerima data harga, margin, atau kas.'
			}
		],
		stack: ['Next.js 15', 'React 19', 'TypeScript', 'Tailwind CSS', 'Go', 'Gin', 'PostgreSQL', 'Supabase', 'pgx', 'JWT'],
		repo: 'https://github.com/Xantares-nvrdie/kalkurasa',
		color: '#fff0d9',
		image: { src: '/projects/kalkurasa.svg', kind: 'logo' }
	},
	{
		title: 'NusaRoute',
		tags: ['Microservices', 'Go', 'Kafka'],
		description: 'Platform logistik dari microservice Go yang terhubung lewat Kafka: cek tarif, dispatch kurir, dan pelacakan paket.',
		tagline: 'Platform logistik terdistribusi berbasis microservices Go dan Apache Kafka, dari cek tarif hingga pelacakan paket.',
		problem:
			'Operasi logistik mencakup banyak proses paralel (ongkir, pembayaran, penugasan kurir, sortir di hub, pelacakan) yang mudah menjadi bottleneck dan sulit diskalakan jika digabung dalam satu layanan monolitik.',
		overview:
			'NusaRoute memecah proses logistik ke dalam 10+ microservice Go (Clean Architecture) yang masing-masing memegang bounded context dan database sendiri, dihubungkan API Gateway dan Apache Kafka.\n\nDibangun sebagai tugas besar Distributed, Parallel & Cloud Computing dengan Outbox Pattern, Saga Pattern, at-least-once delivery, dan Redis Distributed Lock untuk cron job di Kubernetes.',
		role: 'Backend & Data Engineer: menginisialisasi skema Data Warehouse dan integrasi database Analytics Service, merapikan layanan Order & User, serta memperbaiki pipeline CI/CD Jenkins.',
		team: 'Tim 5 orang (Tugas Besar DPCC, UPI)',
		highlights: [
			{
				title: 'Event-Driven Microservices & gRPC',
				body: 'Layanan berkomunikasi asinkron lewat Kafka serta gRPC untuk pencarian kurir terdekat.'
			},
			{
				title: 'Pola Keandalan Sistem Terdistribusi',
				body: 'Outbox Pattern, Saga Pattern untuk gagal bayar, dan Redis Distributed Lock agar cron SLA tidak bentrok antar pod.'
			},
			{
				title: 'Database-per-Service',
				body: 'PostgreSQL untuk transaksi dan Data Warehouse, MongoDB untuk tracking dan notifikasi, Redis untuk caching dan rate limiting.'
			},
			{
				title: 'Cloud-Native & Observability',
				body: 'Docker, Kubernetes (Azure AKS), Terraform, CI/CD Jenkins, serta monitoring Prometheus dan Grafana.'
			}
		],
		stack: ['Go', 'Apache Kafka', 'gRPC', 'Next.js', 'PostgreSQL', 'MongoDB', 'Redis', 'Docker', 'Kubernetes', 'Terraform', 'Jenkins', 'Prometheus'],
		repo: 'https://github.com/Iqbaalz28/NusaRoute',
		color: '#ffe3da'
	},
	{
		title: 'Lost & Found',
		tags: ['Fullstack', 'Next.js', 'Elysia'],
		description: 'Lapor dan cari barang hilang, dengan klaim yang diverifikasi admin sebelum barang diserahkan.',
		tagline: 'Platform pelaporan dan klaim barang hilang dan temuan dengan verifikasi admin.',
		problem:
			'Informasi barang hilang dan temuan sering tercecer di banyak grup pesan tanpa katalog yang bisa dicari dan tanpa proses verifikasi, sehingga rawan diklaim orang yang bukan pemiliknya.',
		overview:
			'Lost & Found menyatukan laporan kehilangan dan barang temuan dalam satu katalog.\n\nPengguna melaporkan barang beserta lokasinya, mencari kecocokan, lalu mengajukan klaim yang diverifikasi admin sebelum barang diserahterimakan.',
		role: 'Solo Fullstack Developer: merancang skema PostgreSQL, API modular ElysiaJS dengan klien type-safe Eden, autentikasi admin, dan antarmuka Next.js.',
		team: 'Proyek individu',
		highlights: [
			{
				title: 'Alur Klaim Terverifikasi',
				body: 'Entitas lost reports, found items, dan claim requests dipisah sehingga setiap klaim ditinjau admin dulu.'
			},
			{
				title: 'API Type-Safe End-to-End',
				body: 'Backend ElysiaJS per modul domain, dikonsumsi Next.js lewat Eden dengan dokumentasi OpenAPI.'
			},
			{
				title: 'Dashboard Admin',
				body: 'Panel admin dengan middleware autentikasi untuk memoderasi laporan dan memproses klaim.'
			}
		],
		stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS', 'ElysiaJS', 'Eden', 'PostgreSQL', 'Drizzle ORM', 'Better-Auth', 'OpenAPI'],
		repo: 'https://github.com/Xantares-nvrdie/lost-and-found',
		color: '#3a3670',
		image: { src: '/projects/lost-and-found.png', kind: 'logo', className: 'invert' }
	}
]
