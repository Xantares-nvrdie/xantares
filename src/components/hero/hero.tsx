import { IconBrandGithub, IconBrandLinkedin, IconDownload, IconMail } from '@tabler/icons-react'
import { HeroChibi } from '@/components/chibi/mascots'
import { CV_FILENAME, CV_PATH, LINKS } from '@/lib/site'

/** [x %, y %, ukuran px, delay s] */
const STARS = [
	[6, 16, 10, 0],
	[18, 9, 6, 1.2],
	[31, 22, 8, 0.5],
	[47, 11, 5, 2],
	[58, 19, 9, 1.6],
	[69, 8, 6, 0.3],
	[93, 30, 7, 2.3],
	[3, 46, 5, 1.9],
	[52, 36, 4, 0.9]
]

const SPARKLE = 'M12 0C13 8 16 11 24 12C16 13 13 16 12 24C11 16 8 13 0 12C8 11 11 8 12 0Z'

const SOCIALS = [
	{ name: 'GitHub', href: LINKS.github, icon: IconBrandGithub },
	{ name: 'LinkedIn', href: LINKS.linkedin, icon: IconBrandLinkedin },
	{ name: 'Email', href: LINKS.email, icon: IconMail }
]

/** Langit sebelum fajar: bintang pagi (Bintang Fajar) terbit di belakang chibi. */
function Hero() {
	return (
		<section
			id="beranda"
			aria-labelledby="hero-heading"
			className="relative flex min-h-svh flex-col overflow-hidden bg-[linear-gradient(180deg,#1c1f57_0%,#3b3484_45%,#9a6ab0_72%,#ffb59e_92%,#ffdccb_100%)] text-white"
		>
			<div aria-hidden="true" className="pointer-events-none absolute inset-0">
				{STARS.map(([x, y, size, delay]) => (
					<svg
						key={`${x}-${y}`}
						viewBox="0 0 24 24"
						className="twinkle absolute fill-white"
						style={{ left: `${x}%`, top: `${y}%`, width: size * 1.6, height: size * 1.6, animationDelay: `${delay}s` }}
					>
						<path d={SPARKLE} />
					</svg>
				))}
				<div className="sunrise absolute top-[13%] right-[9%] max-md:top-[12%] max-md:right-[8%]">
					<svg viewBox="0 0 24 24" className="fill-sun size-14 drop-shadow-[0_0_24px_#ffc94d] sm:size-20">
						<path d={SPARKLE} />
					</svg>
				</div>
			</div>

			<div className="relative z-10 mx-auto grid w-full max-w-6xl flex-1 items-center gap-10 px-6 pt-24 pb-32 max-md:gap-6 md:grid-cols-12 md:pt-28">
				<div className="md:col-span-7">
					<p className="text-lg font-semibold">Halo, saya</p>
					<h1
						id="hero-heading"
						className="mt-2 text-[clamp(2.75rem,7vw,5.25rem)] leading-[0.95] font-extrabold tracking-tight"
					>
						Bintang Fajar Putra Pamungkas
					</h1>
					<p className="mt-6 max-w-lg text-lg leading-relaxed sm:text-xl">
						Mahasiswa Ilmu Komputer UPI Bandung. Saya membangun aplikasi web fullstack dan proyek machine learning.
					</p>
					<p className="mt-5 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold">
						<span className="size-2.5 rounded-full bg-[#4ade80]" aria-hidden="true" />
						Terbuka untuk magang dan freelance
					</p>

					<div className="mt-7 flex flex-wrap items-center gap-3">
						<a
							href="#proyek"
							className="bg-sun text-ink rounded-full px-6 py-3.5 font-bold transition-transform hover:-translate-y-0.5"
						>
							Lihat proyek
						</a>
						<a
							href={CV_PATH}
							download={CV_FILENAME}
							className="inline-flex items-center gap-2 rounded-full border-2 border-white/60 px-5 py-3 font-semibold hover:bg-white/10"
						>
							<IconDownload className="size-5" aria-hidden="true" />
							Unduh CV
						</a>
						<div className="flex gap-2">
							{SOCIALS.map(({ name, href, icon: Icon }) => (
								<a
									key={name}
									href={href}
									target={href.startsWith('http') ? '_blank' : undefined}
									rel="noopener noreferrer"
									aria-label={name}
									className="flex size-12 items-center justify-center rounded-full bg-white/15 hover:bg-white/30"
								>
									<Icon className="size-6" />
								</a>
							))}
						</div>
					</div>
				</div>

				<HeroChibi className="mx-auto w-36 max-md:order-first md:col-span-5 md:w-full md:max-w-[min(22rem,44svh)]" />
			</div>

			{/* Bukit di cakrawala, menyambung ke section proyek. */}
			<svg
				aria-hidden="true"
				viewBox="0 0 1440 140"
				preserveAspectRatio="none"
				className="absolute inset-x-0 -bottom-px h-20 w-full sm:h-28"
			>
				<path fill="#8a7cc4" d="M0 90C200 20 380 30 600 80S1040 130 1440 30V140H0Z" />
				<path className="fill-sky" d="M0 115C240 70 470 75 720 108S1200 135 1440 85V140H0Z" />
			</svg>
		</section>
	)
}

export { Hero }
