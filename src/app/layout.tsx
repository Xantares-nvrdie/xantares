import type { Metadata } from 'next'
import { Geist_Mono, Instrument_Serif, Syne } from 'next/font/google'
import './globals.css'
import AppNavbar from '@/components/layout/app-navbar'
import { SwanFooter } from '@/components/layout/swan-footer'

const syne = Syne({
	variable: '--font-syne',
	subsets: ['latin'],
	weight: ['400', '500', '600', '700', '800']
})

const geistMono = Geist_Mono({
	variable: '--font-geist-mono',
	subsets: ['latin']
})

/** Serif aksen buat headline editorial (dipakai di showcase & judul hero). */
const instrumentSerif = Instrument_Serif({
	variable: '--font-instrument-serif',
	subsets: ['latin'],
	weight: ['400'],
	style: ['normal', 'italic']
})

export const metadata: Metadata = {
	metadataBase: new URL('https://xantares.vercel.app'),
	title: 'Bintang Fajar Putra Pamungkas | Xantares',
	description:
		'Portfolio Bintang Fajar Putra Pamungkas (Xantares), mahasiswa Ilmu Komputer UPI Bandung yang membangun aplikasi web fullstack serta proyek data science dan machine learning.',
	openGraph: {
		type: 'website',
		locale: 'id_ID',
		url: 'https://xantares.vercel.app',
		siteName: 'Xantares — Portfolio',
		title: 'Bintang Fajar Putra Pamungkas | Xantares',
		description:
			'Fullstack Developer & Machine Learning Enthusiast — Mahasiswa Ilmu Komputer UPI Bandung. Lihat proyek, pengalaman, sertifikasi, dan CV.'
	},
	twitter: {
		card: 'summary_large_image',
		title: 'Bintang Fajar Putra Pamungkas | Xantares',
		description: 'Fullstack Developer & Machine Learning Enthusiast — Mahasiswa Ilmu Komputer UPI Bandung.'
	}
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
	return (
		<html lang="id">
			<body
				className={`${syne.variable} ${geistMono.variable} ${instrumentSerif.variable} min-h-screen font-sans antialiased`}
			>
				<AppNavbar />
				<div className="relative min-h-screen">
					<main className="relative z-10">{children}</main>
				</div>
				<SwanFooter />
			</body>
		</html>
	)
}
