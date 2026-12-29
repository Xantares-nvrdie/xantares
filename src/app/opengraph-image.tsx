import { ImageResponse } from 'next/og'

export const alt = 'Bintang Fajar Putra Pamungkas, portfolio Xantares'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpenGraphImage() {
	return new ImageResponse(
		<div
			style={{
				width: '100%',
				height: '100%',
				display: 'flex',
				flexDirection: 'column',
				justifyContent: 'center',
				gap: 28,
				padding: '72px 88px',
				backgroundImage: 'linear-gradient(180deg, #1c1f57 0%, #3b3484 55%, #ff9f95 100%)',
				color: '#ffffff',
				fontFamily: 'sans-serif'
			}}
		>
			<svg width="72" height="72" viewBox="0 0 24 24">
				<path fill="#ffc94d" d="M12 0C13 8 16 11 24 12C16 13 13 16 12 24C11 16 8 13 0 12C8 11 11 8 12 0Z" />
			</svg>
			<div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.05, maxWidth: 900 }}>Bintang Fajar Putra Pamungkas</div>
			<div style={{ fontSize: 30 }}>Fullstack developer dan machine learning. Ilmu Komputer UPI, Bandung.</div>
			<div style={{ fontSize: 24, color: '#ffc94d' }}>xantares.vercel.app</div>
		</div>,
		{ ...size }
	)
}
