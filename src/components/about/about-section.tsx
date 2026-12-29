import { IconDownload, IconExternalLink } from '@tabler/icons-react'
import { TerminalCard } from '@/components/bento/terminal-card'
import { GithubCard } from '@/components/bento/github-card'
import { Chibi } from '@/components/chibi/chibi'
import { cn } from '@/lib/utils'

const HIGHLIGHTS = [
	{ value: '3.91', label: 'IPK dari 4.00, S1 Ilmu Komputer UPI', className: 'bg-white -rotate-2' },
	{ value: '170+', label: 'Mahasiswa dibimbing di 3 praktikum', className: 'bg-sun rotate-2' },
	{ value: 'Juara 2', label: 'Web Development, ITASE Fest 7.0 (2026)', className: 'bg-sky -rotate-1' },
	{ value: 'Top 18', label: 'Finalis nasional GELARASA Data Science (2025)', className: 'bg-white rotate-1' }
]

const EXPERIENCES = [
	{
		period: 'Aug 2026 – sekarang',
		role: 'Asisten Praktikum Pemrograman Berorientasi Objek',
		org: 'Universitas Pendidikan Indonesia, Bandung',
		summary:
			'Membimbing mahasiswa dalam arsitektur perangkat lunak, desain modular, dan pemodelan data OOP, sekaligus code review dan penilaian tugas.'
	},
	{
		period: 'Nov 2025 – sekarang',
		role: 'Freelance Full-Stack Web Developer',
		org: 'Self-employed, remote',
		summary:
			'Merancang dan mendeploy aplikasi web responsif beserta skema database relasional (PostgreSQL, MySQL) dan REST API dengan TypeScript, Next.js, dan ElysiaJS.'
	},
	{
		period: 'Jan 2026 – Aug 2026',
		role: 'Asisten Praktikum Struktur Data & Algoritma',
		org: 'Universitas Pendidikan Indonesia, Bandung',
		summary:
			'Memfasilitasi kelas praktikum mingguan untuk 85+ mahasiswa serta menyusun modul latihan, soal mesin, dan persiapan ujian.'
	},
	{
		period: 'Aug 2025 – Jan 2026',
		role: 'Asisten Praktikum Dasar Pemrograman',
		org: 'Universitas Pendidikan Indonesia, Bandung',
		summary:
			'Mengajar 85+ mahasiswa tingkat awal tentang logika komputasi, struktur kontrol, pemrograman C, dan debugging.'
	}
]

const CREDENTIALS = [
	{
		title: 'AWS Certified AI Practitioner (AIF-C01)',
		meta: 'Amazon Web Services, Nov 2026. Berlaku sampai Nov 2029.',
		detail: 'Validation ID: f4a1d7d98524407e8c2fab03d5f9b8cf',
		file: '/documents/aws-certified-ai-practitioner.pdf'
	},
	{
		title: 'Database Programming with SQL',
		meta: 'Oracle Academy, Nov 2026.',
		file: '/documents/oracle-database-programming-with-sql.pdf'
	},
	{
		title: 'Juara 2 Web Development Competition',
		meta: 'ITASE Fest 7.0, Nov 2026.',
		detail: 'No. 3660/PS08/SI-000/XI/2026',
		file: '/documents/itase-fest-7-juara-2-web-dev.png'
	}
]

const heading = 'text-4xl font-extrabold tracking-tight sm:text-5xl'

function AboutSection() {
	return (
		<>
			<section id="tentang" aria-labelledby="tentang-heading" className="bg-dawn pt-24 pb-28">
				<div className="mx-auto max-w-6xl px-6">
					<div className="grid gap-10 lg:grid-cols-2 lg:items-end">
						<h2 id="tentang-heading" className="text-5xl font-extrabold tracking-tight sm:text-7xl">
							Sedikit tentang saya
						</h2>
						<p className="text-lg leading-relaxed">
							Saya Bintang, mahasiswa Ilmu Komputer semester 5 di Universitas Pendidikan Indonesia. Di sisi web saya
							memakai Next.js, TypeScript, Go, dan Elysia serta mendalami keamanan aplikasi. Di sisi data saya tertarik
							pada data science dan machine learning.
						</p>
					</div>

					<dl className="mt-16 grid grid-cols-2 gap-5 lg:grid-cols-4">
						{HIGHLIGHTS.map((item) => (
							<div
								key={item.label}
								className={cn(
									'border-ink flex flex-col rounded-3xl border-[3px] p-5 shadow-[6px_6px_0_var(--color-ink)] transition-transform duration-200 hover:rotate-0 motion-reduce:transition-none',
									item.className
								)}
							>
								<dt className="order-2 mt-2 text-sm leading-snug font-medium">{item.label}</dt>
								<dd className="font-display order-1 text-4xl leading-none font-extrabold sm:text-5xl">{item.value}</dd>
							</div>
						))}
					</dl>

					<h3 className={cn(heading, 'mt-28')}>Pengalaman</h3>
					<ol className="border-ink/25 mt-10 ml-2 flex flex-col gap-10 border-l-[3px] border-dashed">
						{EXPERIENCES.map((exp) => (
							<li key={exp.role} className="relative grid gap-2 pl-8 md:grid-cols-[220px_1fr] md:gap-8">
								<span aria-hidden="true" className="border-ink bg-sun absolute top-1 -left-[11.5px] size-5 rounded-full border-[3px]" />
								<p className="text-dusk font-semibold">{exp.period}</p>
								<div>
									<h4 className="font-display text-xl font-bold">{exp.role}</h4>
									<p className="text-sm font-medium">{exp.org}</p>
									<p className="mt-2 max-w-prose leading-relaxed">{exp.summary}</p>
								</div>
							</li>
						))}
					</ol>

					<div className="mt-28 flex items-end justify-between gap-6 max-sm:flex-col-reverse max-sm:items-start">
						<h3 className={heading}>Sertifikat dan penghargaan</h3>
						<Chibi pose="trophy" className="w-24 shrink-0 sm:w-36" />
					</div>
					<ul className="mt-8 grid gap-5 md:grid-cols-3">
						{CREDENTIALS.map((item) => (
							<li key={item.title} className="border-ink flex flex-col rounded-3xl border-[3px] bg-white p-6">
								<h4 className="font-display text-xl leading-tight font-bold">{item.title}</h4>
								<p className="mt-2 text-sm leading-relaxed">{item.meta}</p>
								{item.detail && <p className="mt-1 text-xs break-all opacity-75">{item.detail}</p>}
								<div className="mt-auto flex gap-2 pt-5">
									<a
										href={item.file}
										target="_blank"
										rel="noopener noreferrer"
										aria-label={`Lihat ${item.title}`}
										className="bg-ink inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-semibold text-white"
									>
										<IconExternalLink className="size-4" aria-hidden="true" />
										Lihat
									</a>
									<a
										href={item.file}
										download
										aria-label={`Unduh ${item.title}`}
										className="border-ink/25 inline-flex items-center gap-1.5 rounded-full border px-4 py-2.5 text-sm font-semibold"
									>
										<IconDownload className="size-4" aria-hidden="true" />
										Unduh
									</a>
								</div>
							</li>
						))}
					</ul>
				</div>
			</section>

			<section aria-labelledby="main-heading" className="bg-night py-24 text-white">
				<div className="mx-auto max-w-6xl px-6">
					<h2 id="main-heading" className={heading}>
						Mau main sebentar?
					</h2>
					<p className="mt-3 text-lg text-white/80">
						Ketik <code className="font-mono">help</code> di terminal, atau intip repo yang terakhir saya kerjakan.
					</p>
					<div className="mt-10 grid gap-5 lg:grid-cols-[1.6fr_1fr]">
						<TerminalCard className="h-80" />
						<div className="flex min-h-52 flex-col rounded-2xl border border-neutral-700 bg-neutral-950/80">
							<GithubCard className="flex-1" />
						</div>
					</div>
				</div>
			</section>
		</>
	)
}

export { AboutSection }
