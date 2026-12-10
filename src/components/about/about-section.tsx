import type * as React from 'react'

import { cn } from '@/lib/utils'

const labelClass = 'font-mono text-xs tracking-[0.09em] text-neutral-400 uppercase'

const HIGHLIGHTS = [
	{ value: '3.91 / 4.00', label: 'IPK S1 Ilmu Komputer UPI' },
	{ value: '170+', label: 'Mahasiswa dibimbing di 3 praktikum inti' },
	{ value: 'Juara 2', label: 'Web Development — ITASE Fest 7.0 (2026)' },
	{ value: 'Top 18', label: 'Finalis Nasional GELARASA Data Science (2025)' }
]

const EXPERIENCES = [
	{
		period: 'Aug 2026 – Sekarang',
		role: 'Asisten Praktikum Pemrograman Berorientasi Objek (PBO)',
		org: 'Universitas Pendidikan Indonesia · Bandung',
		summary:
			'Membimbing mahasiswa dalam arsitektur perangkat lunak, desain modular, dan pemodelan data OOP, sekaligus melakukan code review dan penilaian tugas.'
	},
	{
		period: 'Nov 2025 – Sekarang',
		role: 'Freelance Full-Stack Web Developer',
		org: 'Self-Employed · Remote',
		summary:
			'Merancang dan mendeploy aplikasi web responsif beserta skema database relasional (PostgreSQL, MySQL) dan REST API berbasis TypeScript, Next.js, dan ElysiaJS.'
	},
	{
		period: 'Jan 2026 – Aug 2026',
		role: 'Asisten Praktikum Struktur Data & Algoritma (DSA)',
		org: 'Universitas Pendidikan Indonesia · Bandung',
		summary:
			'Memfasilitasi kelas praktikum mingguan untuk 85+ mahasiswa dan menyusun modul latihan, soal mesin, serta persiapan ujian berfokus pada efisiensi algoritma.'
	},
	{
		period: 'Aug 2025 – Jan 2026',
		role: 'Asisten Praktikum Dasar Pemrograman',
		org: 'Universitas Pendidikan Indonesia · Bandung',
		summary:
			'Mengajar dan mendampingi 85+ mahasiswa tingkat awal dalam logika komputasi dasar, struktur kontrol, pemrograman C, dan debugging sistematis.'
	}
]

/** Section About Me: ringkas dan scannable, dilengkapi sorotan pencapaian & pengalaman. */
function AboutSection({ className, ...props }: React.ComponentProps<'section'>) {
	return (
		<>
			{/* Gelombang penyambung showcase lilac ke section gelap, pasangan dari divider hero. */}
			<div className="relative -mt-px h-16 overflow-hidden bg-[#f3edff] sm:h-24" aria-hidden="true">
				<svg
					className="absolute inset-0 size-full"
					viewBox="0 0 1440 120"
					preserveAspectRatio="none"
					aria-hidden="true"
				>
					<path
						className="fill-neutral-950"
						d="M0 58C160 18 300 98 480 60c190-40 320 24 500-8 170-30 310 8 460-22V120H0Z"
					/>
				</svg>
			</div>

			<section
				id="about"
				aria-labelledby="about-heading"
				className={cn(
					'relative scroll-mt-20 overflow-hidden bg-neutral-950 pt-10 pb-24 text-white sm:pt-14',
					className
				)}
				{...props}
			>
				<div
					className="pointer-events-none absolute top-40 -right-40 size-[28rem] rounded-full bg-purple-700/15 blur-3xl"
					aria-hidden="true"
				/>

				<div className="relative z-10 container mx-auto px-6">
					<p className={cn(labelClass, 'reveal text-purple-300')} aria-hidden="true">
						{'// about me'}
					</p>

					<div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-x-12">
						<h2
							id="about-heading"
							className="reveal font-serif text-[clamp(2.5rem,5vw,4.25rem)] leading-[1.02] text-balance text-white lg:col-span-7"
						>
							Mahasiswa Ilmu Komputer yang menjelajahi web, data, dan{' '}
							<em className="text-purple-300">machine learning.</em>
						</h2>

						<p className="reveal text-base leading-relaxed text-neutral-400 sm:text-lg lg:col-span-5">
							Saya <strong className="font-semibold text-white">Bintang Fajar Putra Pamungkas</strong>,
							mahasiswa Ilmu Komputer semester 5 di Universitas Pendidikan Indonesia, Bandung. Di sisi
							web, saya membangun aplikasi dengan Next.js, TypeScript, Go, dan Elysia serta mendalami
							keamanan aplikasi web. Di sisi data, saya tertarik pada{' '}
							<span className="text-white">data science dan machine learning</span>, yaitu mengolah data
							menjadi wawasan dan model yang berguna.
						</p>
					</div>

					{/* Sorotan akademik & kompetisi */}
					<dl className="reveal mt-14 grid grid-cols-2 gap-4 border-y border-neutral-800/80 py-8 lg:grid-cols-4 lg:gap-8">
						{HIGHLIGHTS.map((item) => (
							<div key={item.label} className="flex flex-col gap-1.5">
								<dt className="order-2 text-xs leading-snug text-neutral-400 sm:text-sm">
									{item.label}
								</dt>
								<dd className="order-1 font-serif text-3xl leading-none text-white sm:text-4xl">
									{item.value}
								</dd>
							</div>
						))}
					</dl>

					{/* Pengalaman */}
					<div className="reveal mt-16 grid gap-8 lg:grid-cols-12 lg:gap-x-12">
						<div className="lg:col-span-4">
							<p className={cn(labelClass, 'text-purple-300')} aria-hidden="true">
								{'// experience'}
							</p>
							<h3 className="mt-3 font-serif text-3xl leading-tight text-white sm:text-4xl">
								Pengalaman &amp; <em className="text-purple-300">kontribusi.</em>
							</h3>
							<p className="mt-3 max-w-xs text-sm leading-relaxed text-neutral-400">
								Aktif mengajar sebagai asisten praktikum di kampus sekaligus membangun produk web untuk
								klien secara freelance.
							</p>
						</div>

						<ol className="divide-y divide-neutral-800/80 border-y border-neutral-800/80 lg:col-span-8">
							{EXPERIENCES.map((exp) => (
								<li
									key={`${exp.period}-${exp.role}`}
									className="grid gap-2 py-6 sm:grid-cols-12 sm:gap-6"
								>
									<span className="font-mono text-xs text-purple-300/90 sm:col-span-4 sm:pt-1">
										{exp.period}
									</span>
									<div className="flex flex-col gap-1 sm:col-span-8">
										<h4 className="text-base font-semibold text-white">{exp.role}</h4>
										<p className="font-mono text-xs text-neutral-500">{exp.org}</p>
										<p className="mt-1.5 text-sm leading-relaxed text-neutral-400">{exp.summary}</p>
									</div>
								</li>
							))}
						</ol>
					</div>
				</div>
			</section>
		</>
	)
}

export { AboutSection }
