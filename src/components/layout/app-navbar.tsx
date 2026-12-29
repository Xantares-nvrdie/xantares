import { LogoStar } from '@/components/brand/logo'
import { CV_PATH } from '@/lib/site'

const NAV = [
	{ name: 'Proyek', link: '#proyek' },
	{ name: 'Tentang', link: '#tentang' },
	{ name: 'Kontak', link: '#kontak' }
]

export default function AppNavbar() {
	return (
		<header className="fixed inset-x-0 top-3 z-40 px-3 sm:top-4">
			<nav
				aria-label="Utama"
				className="bg-night/85 mx-auto flex max-w-3xl items-center justify-between gap-2 rounded-full py-1.5 pr-1.5 pl-4 text-white shadow-lg backdrop-blur-md"
			>
				<a href="#beranda" className="font-display flex items-center gap-2 py-2 text-lg font-bold">
					<LogoStar className="size-6" />
					<span className="max-[380px]:sr-only">Xantares</span>
				</a>
				<div className="flex items-center text-sm font-semibold">
					{NAV.map((item) => (
						<a key={item.link} href={item.link} className="hover:bg-white/10 rounded-full px-3 py-2.5 sm:px-4">
							{item.name}
						</a>
					))}
					<a
						href={CV_PATH}
						target="_blank"
						rel="noopener noreferrer"
						className="bg-sun text-ink ml-1 rounded-full px-5 py-2.5 max-sm:hidden"
					>
						Lihat CV
					</a>
				</div>
			</nav>
		</header>
	)
}
