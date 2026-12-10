import { ImageResponse } from 'next/og'

export const alt = 'Bintang Fajar Putra Pamungkas — Xantares Portfolio'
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
				justifyContent: 'space-between',
				padding: '64px 72px',
				backgroundColor: '#090611',
				backgroundImage:
					'radial-gradient(60% 70% at 85% 15%, rgba(168, 85, 247, 0.28), transparent 70%), radial-gradient(50% 60% at 10% 90%, rgba(109, 40, 217, 0.22), transparent 70%)',
				color: '#ffffff',
				fontFamily: 'sans-serif'
			}}
		>
			<div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
				<span
					style={{
						fontSize: 20,
						letterSpacing: '0.14em',
						textTransform: 'uppercase',
						color: '#d8b4fe'
					}}
				>
					{'// PORTFOLIO'}
				</span>
				<span
					style={{
						fontSize: 18,
						color: '#a3a3a3',
						border: '1px solid rgba(255,255,255,0.14)',
						borderRadius: 999,
						padding: '8px 18px'
					}}
				>
					xantares.vercel.app
				</span>
			</div>

			<div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
				<div style={{ fontSize: 84, fontWeight: 700, letterSpacing: '-0.04em', lineHeight: 1 }}>Xantares</div>
				<div style={{ fontSize: 32, color: '#e5e5e5', lineHeight: 1.25 }}>Bintang Fajar Putra Pamungkas</div>
				<div style={{ fontSize: 24, color: '#a3a3a3', maxWidth: 820, lineHeight: 1.4 }}>
					Fullstack Developer &amp; Machine Learning — Ilmu Komputer UPI, Bandung.
				</div>
			</div>

			<div style={{ display: 'flex', gap: 14, fontSize: 18, color: '#d8b4fe' }}>
				{['Next.js', 'TypeScript', 'Go', 'PyTorch', 'AWS Certified AI'].map((tag) => (
					<span
						key={tag}
						style={{
							border: '1px solid rgba(216, 180, 254, 0.28)',
							backgroundColor: 'rgba(216, 180, 254, 0.08)',
							borderRadius: 999,
							padding: '8px 18px'
						}}
					>
						{tag}
					</span>
				))}
			</div>
		</div>,
		{ ...size }
	)
}
