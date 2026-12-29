import type { Metadata, Viewport } from 'next'
import { Bricolage_Grotesque, Figtree, Geist_Mono } from 'next/font/google'
import './globals.css'
import AppNavbar from '@/components/layout/app-navbar'

const bricolage = Bricolage_Grotesque({
	variable: '--font-bricolage',
	subsets: ['latin']
})

const figtree = Figtree({
	variable: '--font-figtree',
	subsets: ['latin']
})

const geistMono = Geist_Mono({
	variable: '--font-geist-mono',
	subsets: ['latin']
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
		siteName: 'Xantares',
		title: 'Bintang Fajar Putra Pamungkas | Xantares',
		description: 'Fullstack developer dan machine learning, mahasiswa Ilmu Komputer UPI Bandung.'
	},
	twitter: {
		card: 'summary_large_image',
		title: 'Bintang Fajar Putra Pamungkas | Xantares',
		description: 'Fullstack developer dan machine learning, mahasiswa Ilmu Komputer UPI Bandung.'
	}
}

export const viewport: Viewport = {
	themeColor: '#1c1f57'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
	return (
		<html lang="id">
			<body className={`${bricolage.variable} ${figtree.variable} ${geistMono.variable} font-sans antialiased`}>
				<AppNavbar />
				{children}
			</body>
		</html>
	)
}
