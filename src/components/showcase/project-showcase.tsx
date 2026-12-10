'use client'

import { IconArrowUpRight } from '@tabler/icons-react'
import Image from 'next/image'
import * as React from 'react'

import { MetallicPaint } from '@/components/ui/metallic-paint'
import { cn } from '@/lib/utils'
import { bebasNeue, spaceGrotesk } from './fonts'
import { ProjectModal } from './project-modal'

type ProjectHighlight = {
	title: string
	body: string
}

type Project = {
	title: string
	tags: string[]
	/** Ringkasan singkat (sekitar 120 karakter supaya muat di kartu kecil). Muncul saat kartu di-hover. */
	description?: string
	/** Kalimat pembuka satu baris di bawah judul modal. */
	tagline?: string
	/** Masalah atau konteks yang melatarbelakangi proyek. Pisah paragraf dengan "\n\n". */
	problem?: string
	/** Penjelasan cara kerja proyek di modal. Kosong = kartu tidak bisa diklik (placeholder). */
	overview?: string
	/** Peran kamu di proyek ini. Kosong = bagian "Peran saya" disembunyikan. */
	role?: string
	/** Ukuran atau konteks tim (misalnya "Proyek individu" atau "Tim 3 orang"). */
	team?: string
	/** Poin-poin teknis dengan judul dan penjelasan. */
	highlights?: ProjectHighlight[]
	stack?: string[]
	/** Tautan repositori GitHub. Kosong = modal menampilkan "Repo privat". */
	repo?: string
	/** Warna latar cover. */
	color: string
	/** Isi cover (logo atau visual proyek). Kosong = cover warna solid sebagai placeholder. */
	cover?: React.ReactNode
}

/**
 * Posisi setiap karya sengaja ditentukan sendiri, bukan dibagi rata per kolom.
 */
const PROJECTS: Project[] = [
	{
		title: 'TenderSeal',
		tags: ['Fullstack', 'Blockchain', 'Cryptography'],
		description:
			'E-procurement dengan penawaran tertutup. Harga dienkripsi di browser, dikunci lewat skema commit-reveal, dan dicatat di smart contract Ethereum.',
		tagline:
			'Sistem e-procurement terdesentralisasi dengan penawaran tertutup berbasis kriptografi zero-knowledge dan skema commit-reveal.',
		problem:
			'Proses pengadaan konvensional rentan terhadap kebocoran harga, manipulasi penawaran, dan kolusi karena panitia atau administrator server bisa melihat angka penawaran peserta sebelum batas waktu tender berakhir.',
		overview:
			'TenderSeal memindahkan kepercayaan dari admin server ke kriptografi dan blockchain.\n\nVendor mengenkripsi harga penawaran beserta dokumennya langsung di browser sebelum dikirim. Selama tender berlangsung, server hanya berperan sebagai relayer yang mencatat hash komitmen ke smart contract Ethereum. Saat tahap reveal dibuka, vendor mendekripsi penawaran dengan PIN lokalnya, sistem memverifikasi kecocokan hash on-chain, lalu memeringkat vendor otomatis memakai formula Z-Score.',
		role: 'Fullstack & Blockchain Developer — membangun arsitektur aplikasi, enkripsi client-side, integrasi smart contract Solidity, dan modul backend ElysiaJS.',
		team: 'Tim 3 orang (kontributor utama)',
		highlights: [
			{
				title: 'Enkripsi Client-Side & Commit-Reveal',
				body: 'Harga penawaran dan dokumen dienkripsi lokal di browser menggunakan AES-GCM 256-bit dengan derivasi kunci Argon2id. PIN dekripsi tetap offline di sisi vendor sehingga admin server pun tidak pernah melihat angka aslinya.'
			},
			{
				title: 'Audit On-Chain (Hybrid Blockchain)',
				body: 'Status tender dan hash komitmen dicatat secara permanen di smart contract Solidity (EVM) lewat Ethers.js, menjamin penawaran tidak bisa diubah diam-diam dan dapat diaudit secara publik.'
			},
			{
				title: 'Mesin Evaluasi Z-Score Otomatis',
				body: 'Setelah fase dekripsi selesai, sistem menghitung dan menyusun peringkat vendor terbaik secara transparan menggunakan formula Z-Score terstandarisasi.'
			},
			{
				title: 'RBAC Multi-Peran & Audit Log',
				body: 'Dashboard dan hak akses terpisah untuk System Admin, Procurement Officer, dan Vendor dengan Better-Auth, manajemen undangan organisasi, serta pencatatan audit log.'
			}
		],
		stack: [
			'Next.js',
			'React',
			'Tailwind CSS',
			'ElysiaJS',
			'Bun',
			'PostgreSQL',
			'Drizzle ORM',
			'Better-Auth',
			'Supabase Storage',
			'Solidity',
			'Ethers.js',
			'Web Crypto API'
		],
		repo: 'https://github.com/Xantares-nvrdie/tenderseal',
		color: '#0a0a0a',
		cover: (
			<>
				{/* Glow emerald, warna aksen brand TenderSeal */}
				<div
					className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_45%,rgb(16_185_129/0.28),transparent_70%)]"
					aria-hidden="true"
				/>
				<div className="relative size-full">
					<Image
						src="/projects/tenderseal.png"
						alt=""
						fill
						sizes="(min-width: 768px) 25vw, 70vw"
						className="object-contain invert"
					/>
				</div>
			</>
		)
	},
	{
		title: 'Inklusa',
		tags: ['Fullstack', 'EdTech'],
		description:
			'Asisten guru kelas inklusif: mengubah hambatan belajar yang diamati jadi intervensi terstruktur, lalu memantau hasilnya.',
		tagline:
			'Web-based decision support system untuk membantu guru kelas inklusif mengubah pengamatan hambatan belajar menjadi intervensi terstruktur.',
		problem:
			'Guru reguler di kelas inklusif kerap menemui siswa dengan hambatan belajar spesifik, tetapi kesulitan menentukan strategi pendampingan yang konkret dan berbasis bukti tanpa melangkahi ranah diagnosis medis atau psikologis.',
		overview:
			'Inklusa dirancang mengikuti siklus Observe → Understand → Act → Reflect dengan prinsip learning difficulty ≠ lack of understanding.\n\nAlih-alih mendiagnosis siswa, sistem membantu guru mencatat hambatan belajar yang tampak di kelas (Observed Learning Barrier), menyarankan strategi berbasis prinsip Universal Design for Learning (UDL), lalu menyusunnya menjadi Action Plan yang dievaluasi dampaknya secara berkala.',
		role: 'Fullstack Developer — merancang alur Quick Check, basis pengetahuan intervensi, backend API ElysiaJS + OpenAPI, skema Drizzle, dan antarmuka responsif dwibahasa.',
		team: 'Tim 2 orang (kontributor utama)',
		highlights: [
			{
				title: 'Quick Check 4 Tahap (< 2 Menit)',
				body: 'Guru memilih konteks siswa, kategori hambatan, dan klarifikasi perilaku untuk langsung menerima rekomendasi 2–3 Possible Supports lengkap dengan alasan kecocokan (Why it fits) dan riwayat efektivitasnya.'
			},
			{
				title: 'Action Plan & Evaluasi Longitudinal',
				body: 'Setiap intervensi punya tujuan terukur, siklus status (Planned, In Progress, Needs Reflection, Completed), dan refleksi 4 tingkat yang terekam di timeline profil siswa.'
			},
			{
				title: 'Portal Admin & Kurasi Pengetahuan',
				body: 'Pengelolaan akun guru dengan alur persetujuan pendaftaran, manajemen kelas/siswa, kurasi pustaka intervensi, serta pemantauan agregat efektivitas strategi.'
			},
			{
				title: 'Mobile-First & Dwibahasa',
				body: 'Antarmuka responsif dengan Mobile Tab Bar dan Bottom-Sheet, dukungan Bahasa Indonesia dan Inggris, serta dokumentasi API interaktif berbasis Swagger/OpenAPI.'
			}
		],
		stack: [
			'Next.js 16',
			'React 19',
			'TypeScript',
			'Tailwind CSS 4',
			'Framer Motion',
			'ElysiaJS',
			'PostgreSQL',
			'Drizzle ORM',
			'Better-Auth',
			'OpenAPI',
			'Bun'
		],
		repo: 'https://github.com/Xantares-nvrdie/inklusa',
		color: '#dff1ed',
		cover: (
			<div className="relative size-full">
				<Image
					src="/projects/inklusa.png"
					alt=""
					fill
					sizes="(min-width: 768px) 17vw, 70vw"
					className="object-contain"
				/>
			</div>
		)
	},
	{
		title: 'Lost & Found',
		tags: ['Fullstack', 'Next.js', 'Elysia'],
		description:
			'Platform untuk melaporkan dan mencari barang hilang, yang mempertemukan barang temuan dengan pemiliknya secara cepat dan aman.',
		tagline:
			'Platform pelaporan dan klaim barang hilang–temuan dengan verifikasi admin agar barang kembali ke pemilik yang tepat.',
		problem:
			'Informasi barang hilang dan temuan sering tercecer di banyak grup pesan tanpa katalog yang bisa dicari dan tanpa proses verifikasi, sehingga rawan diklaim oleh pihak yang bukan pemilik aslinya.',
		overview:
			'Lost & Found menyatukan laporan kehilangan dan laporan barang temuan dalam satu katalog terstruktur.\n\nPengguna dapat melaporkan barang hilang atau temuan beserta detail lokasinya, mencari kecocokan di daftar barang, lalu mengajukan claim request yang harus diverifikasi terlebih dahulu melalui panel admin sebelum barang diserahterimakan.',
		role: 'Solo Fullstack Developer — merancang skema relasional PostgreSQL, API modular ElysiaJS dengan klien type-safe Eden, autentikasi admin, dan seluruh antarmuka Next.js.',
		team: 'Proyek individu',
		highlights: [
			{
				title: 'Alur Klaim Terverifikasi',
				body: 'Memisahkan entitas lost reports, found items, dan claim requests sehingga setiap pengajuan klaim barang ditinjau dan disetujui admin terlebih dahulu.'
			},
			{
				title: 'API Modular & Type-Safe End-to-End',
				body: 'Backend ElysiaJS dibagi per modul domain (lost-reports, found-items, claim-requests, admin-users) dan dikonsumsi langsung dari Next.js lewat Eden dengan dokumentasi OpenAPI otomatis.'
			},
			{
				title: 'Dashboard Admin Terproteksi',
				body: 'Panel khusus admin dengan middleware autentikasi untuk memoderasi laporan masuk, mengelola barang temuan, dan memproses status klaim.'
			}
		],
		stack: [
			'Next.js 16',
			'React 19',
			'TypeScript',
			'Tailwind CSS',
			'ElysiaJS',
			'Eden',
			'PostgreSQL',
			'Drizzle ORM',
			'Better-Auth',
			'OpenAPI'
		],
		repo: 'https://github.com/Xantares-nvrdie/lost-and-found',
		color: '#120b1d',
		// Logo cairan logam yang bergerak, parameternya sama dengan hero di repo OSTRICT.
		// (tintColor di sana "#562ba4ff" yang 8 digit, sehingga efektifnya putih.)
		cover: (
			<MetallicPaint
				imageSrc="/projects/lost-and-found.png"
				speed={0.25}
				scale={2.5}
				refraction={1}
				liquid={0.6}
				chromaticSpread={2}
				angle={10}
				brightness={1}
				contrast={1.1}
				tintColor="#ffffff"
				fallbackClassName="invert"
				// Gambar logonya punya ruang kosong di sekeliling, jadi canvas dibuat lebih lebar dari area cover.
				className="w-[130%] max-w-[28rem] shrink-0"
			/>
		)
	},
	{
		title: 'NusaRoute',
		tags: ['Microservices', 'Go', 'Kafka'],
		description:
			'Platform logistik dari 10 microservice Go yang terhubung lewat Kafka: cek tarif, dispatch kurir otomatis, dan pelacakan paket.',
		tagline:
			'Platform logistik terdistribusi berbasis arsitektur microservices Go dan event-driven Apache Kafka, dari cek tarif hingga pelacakan paket real-time.',
		problem:
			'Operasi logistik mencakup banyak proses paralel—perhitungan ongkir, pembayaran, penugasan kurir, penyortiran di hub, dan pelacakan paket—yang mudah menjadi bottleneck serta sulit diskalakan jika digabung dalam satu layanan monolitik.',
		overview:
			'NusaRoute memecah proses logistik ke dalam 10+ microservice Go (Clean Architecture) yang masing-masing memegang bounded context dan database sendiri, dihubungkan oleh custom API Gateway dan Apache Kafka.\n\nDibangun sebagai tugas besar Distributed, Parallel & Cloud Computing, sistem ini menerapkan pola keandalan terdistribusi seperti Outbox Pattern, Saga Pattern untuk auto-cancel pembayaran, at-least-once delivery, serta Redis Distributed Lock untuk cron job di Kubernetes.',
		role: 'Backend & Data Engineer — menginisialisasi skema Data Warehouse dan integrasi database untuk Analytics Service, merapikan layanan Order & User, serta perbaikan pipeline CI/CD Jenkins.',
		team: 'Tim 5 orang (Tugas Besar DPCC — UPI)',
		highlights: [
			{
				title: 'Event-Driven Microservices & gRPC',
				body: 'Layanan User, Payment, Pricing, Order, Courier, Dispatch, Hub, Tracking, Notification, Resolution, dan Analytics berkomunikasi asinkron lewat Kafka serta gRPC untuk pencarian kurir terdekat.'
			},
			{
				title: 'Pola Keandalan Sistem Terdistribusi',
				body: 'Menerapkan Outbox Pattern (tulis event ke tabel outbox secara ACID sebelum publish ke Kafka), Saga Pattern untuk orkestrasi gagal bayar, dan Redis Distributed Lock agar cron SLA tidak bentrok antar-pod.'
			},
			{
				title: 'Polyglot Persistence (Database-per-Service)',
				body: 'PostgreSQL untuk data transaksional dan OLAP Data Warehouse, MongoDB untuk ledger tracking real-time & notifikasi, serta Redis untuk caching dan rate limiting di API Gateway.'
			},
			{
				title: 'Infrastruktur Cloud-Native & Observability',
				body: 'Dikontainerisasi dengan Docker, diorkestrasi di Kubernetes (Azure AKS, HPA, Istio), provisi IaC lewat Terraform, CI/CD Jenkins, serta monitoring Prometheus & Grafana.'
			}
		],
		stack: [
			'Go',
			'Apache Kafka',
			'gRPC',
			'Next.js',
			'PostgreSQL',
			'MongoDB',
			'Redis',
			'Docker',
			'Kubernetes',
			'Terraform',
			'Jenkins',
			'Prometheus'
		],
		repo: 'https://github.com/Iqbaalz28/NusaRoute',
		color: '#fdfbf7',
		// Logo aslinya digambar lewat CSS di navbar NusaRoute: belah ketupat coral + wordmark Space Grotesk.
		cover: (
			<>
				<div
					className="absolute inset-0 bg-[radial-gradient(60%_45%_at_50%_50%,rgb(255_107_74/0.16),transparent_70%)]"
					aria-hidden="true"
				/>
				<div
					className={cn(
						spaceGrotesk.className,
						'relative flex items-center gap-[0.45em] text-[14cqw] leading-none font-bold tracking-tight text-[#2d3142]'
					)}
				>
					<span className="size-[0.62em] shrink-0 rotate-45 rounded-[0.12em] bg-[#ff6b4a] shadow-[0_10px_24px_-6px_rgb(255_107_74/0.7)] transition-transform duration-700 group-hover:rotate-[135deg]" />
					NusaRoute
				</div>
			</>
		)
	},
	{
		title: 'Kalkurasa',
		tags: ['Fullstack', 'Next.js', 'Go'],
		description:
			'Sistem keputusan pesanan dan kapasitas untuk UMKM kuliner pre-order: evaluasi 4 gerbang (kapasitas, margin, kas, lead time) otomatis.',
		tagline:
			'Kalkulasi + Rasa — sistem keputusan pesanan, kapasitas dapur, dan proyeksi kas untuk UMKM kuliner berbasis pre-order (GTNIC 2026).',
		problem:
			'UMKM kuliner pre-order biasanya menerima pesanan lewat chat sambil menebak apakah dapur masih muat, harga masih untung, dan kas cukup untuk belanja bahan. Akibatnya pesanan menumpuk di satu hari, margin tergerus diskon, dan kas kering sebelum pelunasan masuk.',
		overview:
			'Kalkurasa mengubah tebakan operasional itu menjadi empat gerbang keputusan otomatis (G1 Kapasitas, G2 Margin, G3 Kas, G4 Lead Time) yang dihitung di engine Go deterministik.\n\nPesanan kecil yang lolos keempat gerbang diterima otomatis. Bila ada gerbang yang gagal, sistem menyusun tawaran balik—tanggal produksi terdekat yang muat, harga minimal, dan DP dinamis—supaya pemilik bisa memutuskan langsung lewat DecisionCard.',
		role: 'Fullstack Developer — membangun UI operasional responsif (proyeksi kas 14 hari, feed audit mobile, jadwal karyawan), alur demo interaktif multi-peran, serta konfigurasi CORS & integrasi frontend Next.js ke backend Go.',
		team: 'Tim 2 orang (Proyek GTNIC 2026)',
		highlights: [
			{
				title: 'Decision Engine 4 Gerbang (Deterministik)',
				body: 'Seluruh rumus bisnis dipusatkan di paket backend/internal/engine (Go) menggunakan shopspring/decimal agar perhitungan uang dan kapasitas bebas error floating-point, serta mengunci kapasitas harian dengan PostgreSQL SELECT ... FOR UPDATE.'
			},
			{
				title: 'DecisionCard & Tawaran Balik Otomatis',
				body: 'Menampilkan status 4 gerbang dan dampak pesanan terhadap utilisasi, margin, serta titik terendah kas—lengkap dengan saran tanggal alternatif, harga minimal, dan DP dinamis.'
			},
			{
				title: 'Operasional Dapur & Proyeksi Kas 14 Hari',
				body: 'Kalender kapasitas per sumber daya (oven, tenaga kerja), daftar belanja bahan dari pesanan terkonfirmasi, manajemen tugas karyawan, KPI operasional, dan proyeksi kas harian.'
			},
			{
				title: 'RBAC Multi-Peran & Sesi Satu Origin',
				body: 'Dashboard terpisah untuk Pemilik, Manajer, Karyawan, Admin, dan Pelanggan dengan JWT HttpOnly cookie yang diteruskan lewat Next.js rewrites; karyawan tidak pernah menerima data harga, margin, atau kas.'
			}
		],
		stack: [
			'Next.js 15',
			'React 19',
			'TypeScript',
			'Tailwind CSS',
			'Go',
			'Gin',
			'PostgreSQL',
			'Supabase',
			'pgx',
			'JWT'
		],
		repo: 'https://github.com/Xantares-nvrdie/kalkurasa',
		color: '#fff8ee',
		cover: (
			<>
				<div
					className="absolute inset-0 bg-[radial-gradient(65%_55%_at_50%_48%,rgb(251_146_60/0.22),transparent_72%)]"
					aria-hidden="true"
				/>
				<div className="relative flex flex-col items-center gap-[5cqw]">
					<div className="relative size-[44cqw] max-w-[140px] max-h-[140px] transition-transform duration-500 group-hover:scale-105">
						<Image
							src="/projects/kalkurasa.svg"
							alt=""
							fill
							sizes="(min-width: 768px) 18vw, 45vw"
							className="object-contain"
						/>
					</div>
					<span
						className={cn(
							spaceGrotesk.className,
							'text-[13cqw] leading-none font-bold tracking-tight text-[#12100e]'
						)}
					>
						Kalkurasa
					</span>
				</div>
			</>
		)
	},
	{
		title: 'Data Slayer 4.0',
		tags: ['Computer Vision', 'Deep Learning', 'PyTorch'],
		description:
			'Deteksi kecurangan ujian berbasis video multi-stream (VideoMAE, Swin3D, KeypointRCNN, DINOv2) dengan ensemble MLP Stacker — Rank 25 Leaderboard (Macro F1: 0.8699).',
		tagline:
			'Sistem deteksi kecurangan ujian berbasis video (1.515 sequence 30 frame) menggunakan ensemble multi-stream Computer Vision — Rank 25 Kaggle Leaderboard.',
		problem:
			'Data latih berupa 416 video penuh (16 detik, 1280×720) yang hanya berlabel per video, sedangkan data uji berupa 1.515 potongan 1 detik (30 frame, 640×360) dari subjek baru. Tantangan utamanya adalah label noise temporal, domain shift resolusi, serta pasangan kelas yang hampir identik pada frame tunggal seperti Checking Smartwatch vs Using Smartwatch dan Looking Around vs Repeated Peeking.',
		overview:
			'Pipeline dibangun dengan validasi GroupKFold 5-fold ketat per subjek agar identitas peserta tidak bocor antar fold, dilengkapi simulasi domain test (downscale 640×360 + kompresi JPEG) dan deteksi posisi peserta berbasis FasterRCNN untuk menghasilkan crop adaptif (square 360×360, wide 460×360, serta split-canvas fokus mata dan tangan).\n\nUntuk mengatasi label noise temporal, tim melakukan anotasi manual video front, mentransfer segmen aktif ke kamera side dengan estimasi lag gerak, dan menerapkan profil onset-7. Prediksi Out-Of-Fold dari seluruh stream video dan pose lalu digabungkan lewat MLP Stacker dengan optimasi threshold berbasis Macro F1 hingga mencapai skor 0.8699 (Rank 25).',
		team: 'Tim Raurus (3 orang) · Rank 25 Leaderboard (Macro F1: 0.8699)',
		highlights: [
			{
				title: 'Multi-Stream Video Backbones',
				body: 'Menggabungkan VideoMAE-Large, VideoMAE-Base, dan Swin3D-Base pada variasi crop (square, wide 460×360, dan split-canvas mata/tangan) sehingga tiap stream menangkap konteks berbeda dari gerak mikro hingga area meja.'
			},
			{
				title: 'Pose Kinematics & DINOv2 ROI Features',
				body: 'Mengekstrak 17 keypoint tubuh lewat KeypointRCNN menjadi vektor kinematika 96 dimensi serta embedding 768 dimensi DINOv2 pada patch kepala dan tangan di sepanjang 30 frame.'
			},
			{
				title: 'Anotasi Temporal & Transfer Lag Front–Side',
				body: 'Menangani label video yang noisy lewat anotasi manual segmen curang, sinkronisasi lag kurva gerak kamera front ke side, dan pelunakan target onset-7.'
			},
			{
				title: 'Anti-Leakage GroupKFold & MLP Stacker',
				body: 'Seluruh 26 subjek dipisah ketat dalam 5-fold GroupKFold; prediksi OOF seluruh stream digabung menggunakan MLP Stacker dan threshold Macro F1 yang dikalibrasi.'
			}
		],
		stack: [
			'Python',
			'PyTorch',
			'VideoMAE',
			'Swin3D',
			'DINOv2',
			'FasterRCNN',
			'KeypointRCNN',
			'OpenCV',
			'Scikit-learn'
		],
		repo: undefined,
		color: '#13111c',
		cover: (
			<>
				<div
					className="absolute inset-0 bg-[radial-gradient(65%_55%_at_50%_45%,rgb(139_92_246/0.32),transparent_72%)]"
					aria-hidden="true"
				/>
				<div className="relative flex flex-col items-center gap-[5cqw] text-center">
					<span className="rounded-full border border-violet-300/30 bg-violet-400/10 px-[0.8em] py-[0.3em] font-mono text-[6cqw] tracking-[0.16em] text-violet-200 uppercase">
						ML Competition
					</span>
					<span
						className={cn(
							bebasNeue.className,
							'text-[22cqw] leading-[0.88] tracking-[0.04em] text-[#f6f1ff]'
						)}
					>
						DATA SLAYER <span className="text-violet-400">4.0</span>
					</span>
				</div>
			</>
		)
	}
]

function MobileProjectCard({
	project,
	index,
	onOpen
}: {
	project: Project
	index: number
	onOpen: (project: Project) => void
}) {
	return (
		<button
			type="button"
			aria-haspopup="dialog"
			onClick={() => onOpen(project)}
			className="project-card group flex cursor-pointer flex-col gap-3.5 rounded-[22px] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6d28d9]"
		>
			<div
				className="project-cover relative aspect-[16/11] w-full overflow-hidden rounded-[22px] [container-type:inline-size]"
				style={{ backgroundColor: project.color }}
			>
				{project.cover && (
					<div className="project-cover-art absolute inset-0 z-[1] flex items-center justify-center p-[14%] [container-type:inline-size]">
						{project.cover}
					</div>
				)}
				<div className="project-cover-grain" aria-hidden="true" />
				<div className="project-cover-shine" aria-hidden="true" />
			</div>

			<div className="flex flex-col gap-1.5 px-0.5">
				<div className="flex items-center justify-between gap-2">
					<span className="font-mono text-[10px] leading-none tracking-[0.09em] text-[#523d69] uppercase">
						{String(index + 1).padStart(2, '0')} · {project.tags.join(' / ')}
					</span>
					<IconArrowUpRight className="size-4 shrink-0 text-[#523d69]" aria-hidden="true" />
				</div>
				<span className="font-serif text-[26px] leading-none text-[#2b1741]">{project.title}</span>
				{project.description && (
					<p className="mt-0.5 line-clamp-2 text-sm leading-relaxed text-[#523d69]">{project.description}</p>
				)}
			</div>
		</button>
	)
}

/** Riak tepi section merespons scroll tanpa mengubah posisi atau bentuk cursor. */
function useWaterRipple() {
	const sectionRef = React.useRef<HTMLElement>(null)

	React.useEffect(() => {
		const section = sectionRef.current
		if (!section) return

		let fadeTimeout: number | undefined
		const flashWater = () => {
			const rect = section.getBoundingClientRect()
			const visible = Math.min(window.innerHeight, rect.bottom) - Math.max(0, rect.top)
			const exposure = Math.max(0, Math.min(1, visible / Math.min(window.innerHeight, rect.height)))
			section.style.setProperty('--water-strength', String(0.2 + exposure * 0.55))
			if (fadeTimeout) window.clearTimeout(fadeTimeout)
			fadeTimeout = window.setTimeout(() => section.style.setProperty('--water-strength', '0'), 180)
		}

		section.style.setProperty('--water-strength', '0')
		window.addEventListener('scroll', flashWater, { passive: true })
		return () => {
			window.removeEventListener('scroll', flashWater)
			if (fadeTimeout) window.clearTimeout(fadeTimeout)
		}
	}, [])

	return React.useCallback((node: HTMLElement | null) => {
		sectionRef.current = node
	}, [])
}

/** Interactive editorial project index dengan live preview di desktop dan grid bersih di mobile. */
function ProjectShowcase({ className, ...props }: React.ComponentProps<'section'>) {
	const setSectionNode = useWaterRipple()
	const [previewIndex, setPreviewIndex] = React.useState(0)
	const [activeProject, setActiveProject] = React.useState<Project | null>(null)
	const previewProject = PROJECTS[previewIndex] ?? PROJECTS[0]

	const handlePreviewPointerMove = (event: React.PointerEvent<HTMLElement>) => {
		const bounds = event.currentTarget.getBoundingClientRect()
		event.currentTarget.style.setProperty('--card-x', `${event.clientX - bounds.left}px`)
		event.currentTarget.style.setProperty('--card-y', `${event.clientY - bounds.top}px`)
	}

	return (
		<section
			ref={setSectionNode}
			className={cn('project-showcase relative isolate overflow-hidden py-24 sm:py-32', className)}
			{...props}
		>
			{/* Riak tipis di batas atas/bawah hanya muncul saat section ini sedang di-scroll. */}
			<svg
				className="water-surface water-surface--top"
				viewBox="0 0 1440 180"
				preserveAspectRatio="none"
				aria-hidden="true"
			>
				<defs>
					<filter id="showcase-water-ripple" x="-10%" y="-60%" width="120%" height="220%">
						<feTurbulence
							type="turbulence"
							baseFrequency="0.008 0.045"
							numOctaves="2"
							seed="7"
							result="noise"
						>
							<animate
								attributeName="baseFrequency"
								dur="7s"
								values="0.008 0.045;0.014 0.025;0.008 0.045"
								repeatCount="indefinite"
							/>
						</feTurbulence>
						<feDisplacementMap
							in="SourceGraphic"
							in2="noise"
							scale="18"
							xChannelSelector="R"
							yChannelSelector="G"
						/>
					</filter>
				</defs>
				<g filter="url(#showcase-water-ripple)">
					<path d="M-80 92 C180 34 326 150 548 90 S956 35 1166 92 S1358 145 1520 72" />
					<path d="M-80 126 C142 80 370 178 590 119 S940 76 1160 126 S1370 177 1520 106" />
					<path d="M-80 158 C170 109 344 197 563 151 S950 104 1180 158 S1375 197 1520 143" />
				</g>
			</svg>
			<svg
				className="water-surface water-surface--bottom"
				viewBox="0 0 1440 180"
				preserveAspectRatio="none"
				aria-hidden="true"
			>
				<g filter="url(#showcase-water-ripple)">
					<path d="M-80 25 C180 83 326 -33 548 27 S956 82 1166 25 S1358 -28 1520 45" />
					<path d="M-80 59 C142 105 370 7 590 66 S940 109 1160 59 S1370 8 1520 79" />
					<path d="M-80 93 C170 142 344 54 563 100 S950 147 1180 93 S1375 54 1520 108" />
				</g>
			</svg>

			<div className="relative z-10 container mx-auto px-6">
				<header className="mb-14 grid grid-cols-1 gap-y-5 sm:mb-18 sm:grid-cols-12 sm:items-start">
					<h2 className="font-serif sm:col-span-3 text-[clamp(3rem,6vw,6rem)] leading-[0.78] text-[#2b1741]">
						SOME
					</h2>

					<div className="sm:col-span-4 sm:col-start-4">
						<h2 className="font-serif text-[clamp(3.5rem,6.2vw,6.8rem)] leading-[0.68] text-[#2b1741] italic">
							Of our
						</h2>
						<p className="mt-7 max-w-[255px] font-mono text-[10px] leading-[1.15] tracking-[0.09em] text-[#523d69] uppercase">
							A selection of projects where design, technology, and strategy come together
						</p>
					</div>

					<h2 className="font-serif sm:col-span-4 sm:col-start-9 sm:text-right text-[clamp(3rem,6vw,6rem)] leading-[0.78] text-[#2b1741]">
						PROJECTS
					</h2>
				</header>

				{/* Mobile & tablet: daftar kartu rapi 1–2 kolom. */}
				<div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:hidden">
					{PROJECTS.map((project, index) => (
						<MobileProjectCard
							key={project.title}
							project={project}
							index={index}
							onOpen={setActiveProject}
						/>
					))}
				</div>

				{/* Desktop: index proyek interaktif di kiri + live cover preview di kanan. */}
				<div className="hidden lg:grid lg:grid-cols-12 lg:items-start lg:gap-12">
					<ol className="divide-y divide-[#2b1741]/15 border-y border-[#2b1741]/15 lg:col-span-7">
						{PROJECTS.map((project, index) => {
							const isSelected = index === previewIndex
							return (
								<li key={project.title}>
									<button
										type="button"
										aria-haspopup="dialog"
										onMouseEnter={() => setPreviewIndex(index)}
										onFocus={() => setPreviewIndex(index)}
										onClick={() => setActiveProject(project)}
										className={cn(
											'group flex w-full cursor-pointer items-center justify-between gap-6 px-4 py-6 text-left transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6d28d9]',
											isSelected ? 'bg-white/65' : 'hover:bg-white/40'
										)}
									>
										<div className="flex min-w-0 items-baseline gap-5">
											<span
												className={cn(
													'w-6 shrink-0 font-mono text-xs transition-colors duration-300',
													isSelected ? 'font-semibold text-[#6d28d9]' : 'text-[#523d69]/70'
												)}
											>
												{String(index + 1).padStart(2, '0')}
											</span>
											<div className="min-w-0">
												<span
													className={cn(
														'block font-serif text-[clamp(1.9rem,2.9vw,2.75rem)] leading-none text-[#2b1741] transition-transform duration-300 ease-out',
														isSelected && 'translate-x-2'
													)}
												>
													{project.title}
												</span>
											</div>
										</div>

										<div className="flex shrink-0 items-center gap-5">
											<span className="hidden font-mono text-[10px] tracking-[0.1em] text-[#523d69] uppercase xl:inline">
												{project.tags.slice(0, 2).join(' / ')}
											</span>
											<span
												className={cn(
													'flex size-10 items-center justify-center rounded-full border transition-all duration-300',
													isSelected
														? 'border-[#2b1741] bg-[#2b1741] text-[#f6f1ff]'
														: 'border-[#2b1741]/20 text-[#2b1741]/70 group-hover:border-[#2b1741]/50'
												)}
												aria-hidden="true"
											>
												<IconArrowUpRight
													className={cn(
														'size-4 transition-transform duration-300',
														isSelected && 'translate-x-0.5 -translate-y-0.5'
													)}
												/>
											</span>
										</div>
									</button>
								</li>
							)
						})}
					</ol>

					<div className="lg:sticky lg:top-28 lg:col-span-5">
						<button
							type="button"
							aria-haspopup="dialog"
							onClick={() => setActiveProject(previewProject)}
							onPointerMove={handlePreviewPointerMove}
							className="project-card group flex w-full cursor-pointer flex-col gap-5 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6d28d9]"
						>
							<div
								key={previewProject.title}
								className="project-cover project-preview-swap relative aspect-[4/3] w-full overflow-hidden rounded-[24px] [container-type:inline-size]"
								style={{ backgroundColor: previewProject.color }}
							>
								{previewProject.cover && (
									<div className="project-cover-art absolute inset-0 z-[1] flex items-center justify-center p-[14%] [container-type:inline-size]">
										{previewProject.cover}
									</div>
								)}
								<div className="project-cover-grain" aria-hidden="true" />
								<div className="project-cover-shine" aria-hidden="true" />
							</div>

							<div
								key={`${previewProject.title}-meta`}
								className="project-preview-swap flex flex-col gap-3 px-1"
							>
								<div className="flex items-center justify-between gap-3">
									<span className="font-mono text-[10px] leading-none tracking-[0.1em] text-[#523d69] uppercase">
										{String(previewIndex + 1).padStart(2, '0')} · {previewProject.tags.join(' / ')}
									</span>
									<span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold tracking-[0.1em] text-[#6d28d9] uppercase transition-transform duration-300 group-hover:translate-x-0.5">
										Lihat detail
										<IconArrowUpRight className="size-3.5" aria-hidden="true" />
									</span>
								</div>

								{previewProject.description && (
									<p className="text-[15px] leading-relaxed text-[#3b2752]">
										{previewProject.description}
									</p>
								)}

								{previewProject.stack && previewProject.stack.length > 0 && (
									<ul className="flex flex-wrap gap-1.5 pt-0.5">
										{previewProject.stack.slice(0, 5).map((item) => (
											<li
												key={item}
												className="rounded-full border border-[#2b1741]/15 bg-white/70 px-2.5 py-1 font-mono text-[10px] text-[#2b1741]"
											>
												{item}
											</li>
										))}
										{previewProject.stack.length > 5 && (
											<li className="rounded-full border border-[#2b1741]/10 bg-white/40 px-2.5 py-1 font-mono text-[10px] text-[#523d69]">
												+{previewProject.stack.length - 5}
											</li>
										)}
									</ul>
								)}
							</div>
						</button>
					</div>
				</div>
			</div>

			<ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
		</section>
	)
}

export { ProjectShowcase }
export type { Project }
