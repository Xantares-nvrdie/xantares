'use client'

import * as React from 'react'
import { useLook } from './chibi'

/**
 * Kandidat desain chibi "versi keren" (proporsi lebih tinggi, mata lebih tajam, cel shading).
 * File ini dan halaman /chibi hanya untuk memilih. Setelah dipilih, versi lain dihapus.
 */

const SKIN = '#ffd9bd'
const SHADE = '#eeb093'
const HAIR = '#1e1830'
const LINE = '#140f28'
const SPARKLE = 'M12 0C13 8 16 11 24 12C16 13 13 16 12 24C11 16 8 13 0 12C8 11 11 8 12 0Z'

const BANGS =
	'M66 112C58 58 84 28 122 28C160 28 186 56 174 112C171 99 167 90 161 83C162 92 159 99 154 104C153 86 143 68 128 55C126 61 123 65 119 68C119 62 117 58 114 54C99 64 89 80 87 102C82 98 79 91 79 84C73 91 68 100 66 112Z'
const FACE =
	'M71 84C71 52 92 42 120 42C148 42 169 52 169 84C169 106 163 119 149 130C139 138 130 143 120 143C110 143 101 138 91 130C77 119 71 106 71 84Z'

function Star({ x, y, size, fill = '#ffc94d', className }: { x: number; y: number; size: number; fill?: string; className?: string }) {
	return (
		<g transform={`translate(${x - size / 2} ${y - size / 2}) scale(${size / 24})`}>
			<path className={className} style={{ transformOrigin: '12px 12px' }} d={SPARKLE} fill={fill} />
		</g>
	)
}

function Limb({ d, color, width = 20 }: { d: string; color: string; width?: number }) {
	return (
		<>
			<path d={d} stroke={LINE} strokeWidth={width + 5} strokeLinecap="round" strokeLinejoin="round" fill="none" />
			<path d={d} stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" fill="none" />
		</>
	)
}

function Hand({ x, y, color = SKIN }: { x: number; y: number; color?: string }) {
	return <circle cx={x} cy={y} r={10.5} fill={color} stroke={LINE} strokeWidth={2.5} />
}

function HairBack() {
	return (
		<g className="chibi-bob">
			<path
				d="M64 108C52 54 80 18 122 18C166 18 190 52 176 108C175 118 171 126 164 132L160 96H80L76 132C69 126 65 118 64 108Z"
				fill={HAIR}
				stroke={LINE}
				strokeWidth={2.5}
				strokeLinejoin="round"
			/>
		</g>
	)
}

function Face({ shine = '#6b5fa8', smile, gaze = 0, children }: { shine?: string; smile?: boolean; gaze?: number; children?: React.ReactNode }) {
	const clip = React.useId()
	return (
		<g className="chibi-bob">
			{[70, 170].map((x) => (
				<ellipse key={x} cx={x} cy={101} rx={8.5} ry={11} fill={SKIN} stroke={LINE} strokeWidth={2.5} />
			))}
			<path d={FACE} fill={SKIN} />
			<clipPath id={clip}>
				<path d={FACE} />
			</clipPath>
			{/* Bayangan poni di dahi */}
			<path d={BANGS} transform="translate(0 7)" fill={SHADE} clipPath={`url(#${clip})`} />
			<path d={FACE} fill="none" stroke={LINE} strokeWidth={2.5} />

			<path d="M87 100Q98 91 112 99Q110 113 100 113Q90 112 87 100ZM153 100Q142 91 128 99Q130 113 140 113Q150 112 153 100Z" fill="#fff" />
			<g transform={`translate(${gaze} 0)`}>
				<g style={{ transform: 'translate(calc(var(--lx, 0px) * 0.5), calc(var(--ly, 0px) * 0.4))' }}>
					<g className="chibi-blink">
						{[100, 140].map((x) => (
							<g key={x}>
								<ellipse cx={x} cy={103} rx={6.8} ry={8.6} fill="#2b1d4a" />
								<ellipse cx={x} cy={106} rx={4} ry={3.6} fill="#8a6ad0" />
								<circle cx={x - 2.6} cy={99.5} r={2.6} fill="#fff" />
								<circle cx={x + 2.8} cy={108} r={1.2} fill="#fff" />
							</g>
						))}
					</g>
				</g>
			</g>
			<path d="M84 101Q97 87 114 99M156 101Q143 87 126 99" stroke={LINE} strokeWidth={4.5} strokeLinecap="round" fill="none" />
			<path d="M86 85Q98 81 111 89M154 85Q142 81 129 89" stroke={LINE} strokeWidth={3.6} strokeLinecap="round" fill="none" />
			<path d="M121 113l-2.5 5h3.5" stroke="#c4826b" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" fill="none" />
			<path
				d={smile ? 'M109 126Q120 135 132 125' : 'M109 128Q122 132 134 122'}
				stroke={LINE}
				strokeWidth={3}
				strokeLinecap="round"
				fill="none"
			/>

			<path d={BANGS} fill={HAIR} stroke={LINE} strokeWidth={2.5} strokeLinejoin="round" />
			<path
				d="M104 30C104 16 118 8 136 12C126 15 122 21 122 29ZM150 33C163 28 176 35 181 49C171 43 163 43 156 45Z"
				fill={HAIR}
				stroke={LINE}
				strokeWidth={2.5}
				strokeLinejoin="round"
			/>
			<path d="M78 60Q89 41 110 37M134 37Q151 41 161 56" stroke={shine} strokeWidth={5} strokeLinecap="round" fill="none" />
			{children}
		</g>
	)
}

function Neck() {
	return <path d="M108 132H132V154H108Z" fill={SHADE} stroke={LINE} strokeWidth={2.5} />
}

function Frame({ label, glow, children }: { label: string; glow?: string; children: React.ReactNode }) {
	const ref = React.useRef<SVGSVGElement>(null)
	useLook(ref)
	return (
		<svg
			ref={ref}
			viewBox="0 0 240 310"
			role="img"
			aria-label={label}
			className="chibi h-full w-full overflow-visible"
			style={glow ? { filter: `drop-shadow(0 0 2px ${glow}) drop-shadow(0 0 10px ${glow}88)` } : undefined}
		>
			{children}
		</svg>
	)
}

/** A. Hoodie oversized, headphone, tangan di saku. */
function HoodieChibi() {
	return (
		<Frame label="Chibi versi hoodie">
			<path d="M86 150C62 112 92 96 120 100C148 96 178 112 154 150Z" fill="#1b1930" stroke={LINE} strokeWidth={2.5} />
			<HairBack />
			<Limb d="M101 226L96 282" color="#3a3761" width={25} />
			<Limb d="M139 226L144 282" color="#3a3761" width={25} />
			<path d="M88 236L85 272M152 236L155 272" stroke="#fff" strokeWidth={3} strokeLinecap="round" />
			{[false, true].map((mirror) => (
				<g key={String(mirror)} transform={mirror ? 'matrix(-1 0 0 1 240 0)' : undefined} stroke={LINE} strokeWidth={2.5} strokeLinejoin="round">
					<path d="M80 280C92 272 106 276 110 284C114 292 112 301 104 301H76C68 301 68 288 80 280Z" fill="#fff" />
					<path d="M70 293H112C111 298 108 301 104 301H76C72 301 70 298 70 293Z" fill="#ffc94d" />
					<path d="M88 281l10 6" fill="none" />
				</g>
			))}
			<Neck />
			<path d="M84 150C100 141 140 141 156 150C167 170 173 200 175 230C150 241 90 241 65 230C67 200 73 170 84 150Z" fill="#2a2748" stroke={LINE} strokeWidth={2.5} strokeLinejoin="round" />
			<path d="M150 151C163 172 170 202 172 230L152 235C154 202 151 172 142 150Z" fill="#1b1930" />
			<Limb d="M84 162C66 180 66 204 94 215" color="#2a2748" width={23} />
			<Limb d="M156 162C174 180 174 204 146 215" color="#1f1c38" width={23} />
			<path d="M92 199H148L161 229C135 237 105 237 79 229Z" fill="#332f56" stroke={LINE} strokeWidth={2.5} strokeLinejoin="round" />
			<path d="M88 146C92 166 148 166 152 146C144 140 137 143 132 148C125 154 115 154 108 148C103 143 96 140 88 146Z" fill="#3d3968" stroke={LINE} strokeWidth={2.5} />
			<path d="M111 159v20M130 159v15" stroke="#fff" strokeWidth={3} strokeLinecap="round" />
			<Star x={120} y={187} size={22} />
			{[
				[82, 152, 22],
				[158, 152, -22]
			].map(([x, y, angle]) => (
				<g key={x} transform={`translate(${x} ${y}) rotate(${angle})`} stroke={LINE} strokeWidth={2.5}>
					<rect x={-12} y={-18} width={24} height={36} rx={12} fill="#ffc94d" />
					<rect x={-6} y={-11} width={12} height={22} rx={6} fill="#3d3968" />
				</g>
			))}
			<Face />
			<g className="float" fill="#8fe3ff" stroke={LINE} strokeWidth={1.5}>
				<path d="M194 70v-24l20-5v22a7 6 0 1 1-4-5V48l-12 3v21a7 6 0 1 1-4-2Z" />
			</g>
		</Frame>
	)
}

/** B. Techwear neon dengan visor dan panel hologram. */
function NeonChibi() {
	const cyan = '#38e8ff'
	const pink = '#ff4fa3'
	return (
		<Frame label="Chibi versi neon hacker" glow={cyan}>
			<HairBack />
			<Limb d="M101 224L94 280" color="#1c1a30" width={27} />
			<Limb d="M139 224L146 280" color="#1c1a30" width={27} />
			<path d="M84 250l21 4M135 254l21-4" stroke={pink} strokeWidth={6} />
			{[false, true].map((mirror) => (
				<g key={String(mirror)} transform={mirror ? 'matrix(-1 0 0 1 240 0)' : undefined}>
					<path d="M80 272H106L112 301H70C68 290 74 284 80 282Z" fill="#14121f" stroke={LINE} strokeWidth={2.5} strokeLinejoin="round" />
					<path d="M71 299H111" stroke={cyan} strokeWidth={5} strokeLinecap="round" />
					<path d="M84 279h18M83 287h21" stroke="#4a466e" strokeWidth={3} strokeLinecap="round" />
				</g>
			))}
			<Neck />
			<path d="M82 150C100 140 140 140 158 150L172 226L142 232L120 220L98 232L68 226Z" fill="#1a1830" stroke={LINE} strokeWidth={2.5} strokeLinejoin="round" />
			<path d="M148 150C158 172 164 198 170 225L150 229Z" fill="#100f20" />
			<path d="M120 164V219" stroke={cyan} strokeWidth={3.5} />
			<path d="M76 214l26 4M164 214l-26 4" stroke={cyan} strokeWidth={3} strokeLinecap="round" />
			<path d="M88 158L156 212" stroke={LINE} strokeWidth={14} />
			<path d="M88 158L156 212" stroke={pink} strokeWidth={9} />
			<rect x={112} y={178} width={17} height={15} rx={3} transform="rotate(38 120 185)" fill="#d9ddf5" stroke={LINE} strokeWidth={2} />
			<Limb d="M84 160C70 180 68 198 72 214" color="#22203c" />
			<path d="M63 196l19 3" stroke={cyan} strokeWidth={5} />
			<Hand x={73} y={222} color="#2f2c4d" />
			<Limb d="M156 160C172 182 188 182 196 164" color="#22203c" />
			<path d="M178 168l8 17" stroke={cyan} strokeWidth={5} />
			<Hand x={199} y={156} />
			<path d="M90 136L106 170L120 157L134 170L150 136C142 152 98 152 90 136Z" fill="#2b2848" stroke={LINE} strokeWidth={2.5} strokeLinejoin="round" />
			<path d="M92 139L106 167L120 155L134 167L148 139" stroke={cyan} strokeWidth={2.5} fill="none" />
			<Face shine={cyan}>
				<path d="M76 93H164L158 112L131 114L120 105L109 114L82 112Z" fill={cyan} fillOpacity={0.22} stroke={cyan} strokeWidth={3} strokeLinejoin="round" />
				<path d="M84 97h16M106 97h5" stroke="#fff" strokeWidth={2.5} strokeLinecap="round" />
				<circle cx={168} cy={101} r={8} fill="#1a1830" stroke={cyan} strokeWidth={3} />
			</Face>
			<g className="float">
				<rect x={186} y={104} width={52} height={40} rx={6} fill={cyan} fillOpacity={0.18} stroke={cyan} strokeWidth={2.5} />
				<path d="M186 115h52" stroke={cyan} strokeWidth={1.5} />
				<path d="M201 123l-7 6 7 6M223 123l7 6-7 6M216 121l-8 17" stroke="#fff" strokeWidth={2.8} strokeLinecap="round" strokeLinejoin="round" fill="none" />
			</g>
		</Frame>
	)
}

/** C. Jubah panjang berkibar, memegang bintang fajar. */
function HeroCoatChibi() {
	const gold = '#ffc94d'
	const navy = '#2c2d72'
	return (
		<Frame label="Chibi versi jubah Bintang Fajar">
			<g className="sway">
				<path d="M88 150C68 196 54 248 14 284C48 278 68 296 96 272L120 214L144 272C170 294 196 268 230 266C198 240 176 192 152 150Z" fill="#20215a" stroke={LINE} strokeWidth={2.5} strokeLinejoin="round" />
				<path d="M92 160C78 204 62 248 34 274C56 272 74 280 92 264L112 210ZM148 160C162 204 178 244 208 262C186 264 166 280 148 264L128 210Z" fill="#8b3f86" />
				<path d="M14 284C48 278 68 296 96 272M144 272C170 294 196 268 230 266" stroke={gold} strokeWidth={4} fill="none" strokeLinecap="round" />
			</g>
			<HairBack />
			<Limb d="M104 224L98 282" color="#1d1b33" width={23} />
			<Limb d="M136 224L142 282" color="#1d1b33" width={23} />
			{[false, true].map((mirror) => (
				<g key={String(mirror)} transform={mirror ? 'matrix(-1 0 0 1 240 0)' : undefined}>
					<path d="M87 262H109L108 301H76C74 292 80 288 88 285Z" fill="#14121f" stroke={LINE} strokeWidth={2.5} strokeLinejoin="round" />
					<path d="M87 266h22" stroke={gold} strokeWidth={5} />
				</g>
			))}
			<Neck />
			<path d="M92 148H148L152 228H88Z" fill="#1f1d3d" stroke={LINE} strokeWidth={2.5} />
			<path d="M104 147L120 184L136 147Z" fill="#fff" stroke={LINE} strokeWidth={2} />
			<path d="M115 152h10l4 36-9 10-9-10Z" fill="#3b72d6" stroke={LINE} strokeWidth={2} strokeLinejoin="round" />
			<path d="M90 204H150" stroke={gold} strokeWidth={8} />
			<Star x={120} y={204} size={18} fill="#fff" />
			{[false, true].map((mirror) => (
				<g key={String(mirror)} transform={mirror ? 'matrix(-1 0 0 1 240 0)' : undefined}>
					<path d="M92 146L110 156L104 196L102 236L74 244C76 204 80 168 92 146Z" fill={mirror ? '#242562' : navy} stroke={LINE} strokeWidth={2.5} strokeLinejoin="round" />
					<path d="M109 158L103 196L101 234" stroke={gold} strokeWidth={3.5} fill="none" />
					<path d="M86 146L104 166L112 154L96 140Z" fill={navy} stroke={gold} strokeWidth={2.5} strokeLinejoin="round" />
				</g>
			))}
			<Limb d="M86 160C62 172 60 194 86 202" color={navy} />
			<path d="M76 190l-4 18" stroke={gold} strokeWidth={5} />
			<Hand x={92} y={203} />
			<Limb d="M154 160C178 172 192 164 196 142" color="#242562" />
			<path d="M184 147l21 5" stroke={gold} strokeWidth={5} />
			<Hand x={197} y={132} />
			<Star x={94} y={164} size={16} />
			<Face />
			<g className="float">
				<g className="glow">
					<Star x={204} y={92} size={46} />
				</g>
				<Star x={227} y={62} size={14} fill="#fff" className="twinkle" />
				<Star x={180} y={66} size={10} fill="#fff" className="twinkle" />
			</g>
		</Frame>
	)
}

/** D. Pose dari foto: mengancingkan jas, jam di pergelangan, pandangan ke samping. */
function SuitChibi() {
	return (
		<Frame label="Chibi versi jas seperti foto">
			<circle cx={120} cy={150} r={118} fill="#5f84a8" />
			<circle cx={96} cy={122} r={82} fill="#7ba0c0" opacity={0.55} />
			<HairBack />
			<Limb d="M104 226L101 284" color="#1c1b27" width={24} />
			<Limb d="M136 226L139 284" color="#1c1b27" width={24} />
			{[false, true].map((mirror) => (
				<path
					key={String(mirror)}
					transform={mirror ? 'matrix(-1 0 0 1 240 0)' : undefined}
					d="M91 283H111C115 290 114 301 108 301H82C74 301 76 288 91 283Z"
					fill="#0d0c14"
					stroke={LINE}
					strokeWidth={2.5}
				/>
			))}
			<Neck />
			<path d="M86 148C102 141 138 141 154 148C163 172 167 204 169 232L124 239L120 228L116 239L71 232C73 204 77 172 86 148Z" fill="#1c1b27" stroke={LINE} strokeWidth={2.5} strokeLinejoin="round" />
			<path d="M148 149C158 176 162 206 164 231L148 234C150 200 148 172 140 148Z" fill="#121119" />
			<path d="M103 146L120 194L137 146Z" fill="#fff" stroke={LINE} strokeWidth={2} />
			<path d="M114 151h12l5 40-11 12-11-12Z" fill="#24427f" stroke={LINE} strokeWidth={2} strokeLinejoin="round" />
			<path d="M118 164h.1M123 174h.1M116 182h.1M122 190h.1" stroke="#bcd4ff" strokeWidth={3} strokeLinecap="round" />
			<path d="M103 147L92 164L101 170L96 176L118 208M137 147L148 164L139 170L144 176L122 208" stroke="#3a3850" strokeWidth={3} strokeLinejoin="round" fill="none" />
			<path d="M140 184l18-4" stroke="#3a3850" strokeWidth={5} strokeLinecap="round" />
			<Limb d="M86 160C66 188 74 214 108 205" color="#232231" />
			<path d="M96 198l5 18" stroke="#fff" strokeWidth={6} />
			<Limb d="M154 160C174 188 166 214 132 205" color="#1c1b27" />
			<path d="M145 197l-4 19" stroke="#fff" strokeWidth={6} />
			<path d="M137 195l-4 19" stroke="#c9ced9" strokeWidth={9} />
			<circle cx={135} cy={204} r={6.5} fill="#eef1f7" stroke={LINE} strokeWidth={2} />
			<path d="M135 201v3h3" stroke={LINE} strokeWidth={1.5} fill="none" />
			<Hand x={113} y={205} />
			<Hand x={125} y={208} />
			<Face smile gaze={3} />
			<Star x={147} y={192} size={14} fill="#fff" className="twinkle" />
		</Frame>
	)
}

/** Separuh kiri sprite 24×31; separuh kanan dicerminkan. */
const PIXELS = [
	'........kkkk',
	'......kkhhhh',
	'.....khhhhhh',
	'....khhHHhhh',
	'...khhHhhhhh',
	'...khhhhhhhs',
	'..khhhhhhsss',
	'..khhhhhssss',
	'..khhskkssss',
	'..khhssskkss',
	'..khhssweess',
	'..khSsseeess',
	'..kkSsbbssss',
	'...kkssssssm',
	'.....kSsssss',
	'......kkSSSS',
	'....kkjjkwtt',
	'...kjjjjjkwt',
	'..kjjjJjjjkt',
	'..kjjkJjjjkt',
	'..kjjkJjjjjk',
	'.kjjjkJjgjjj',
	'.ksskkJjjjjj',
	'.ksskkkkkkkk',
	'..kk.kpppppk',
	'.....kppppk.',
	'.....kppppk.',
	'.....kppppk.',
	'....kkppppk.',
	'...kwwwwwwk.',
	'...kkkkkkkk.'
]

const PALETTE: Record<string, string> = {
	k: LINE,
	h: '#2a2144',
	H: '#6b5fa8',
	s: SKIN,
	S: SHADE,
	e: '#2b1d4a',
	w: '#ffffff',
	b: '#ff9ba4',
	m: '#a8465a',
	j: '#34305a',
	J: '#221f3f',
	t: '#3b72d6',
	g: '#ffc94d',
	p: '#27233f'
}

/** E. Pixel art, gaya sprite game. */
function PixelChibi() {
	return (
		<svg viewBox="0 0 24 31" role="img" aria-label="Chibi versi pixel art" shapeRendering="crispEdges" className="pixel-bob h-full w-full">
			{PIXELS.flatMap((half, y) =>
				[...half, ...[...half].reverse()].map((key, x) =>
					// Kunci posisi aman: grid statis, tidak pernah diurutkan ulang.
					key === '.' ? null : <rect key={`${x}-${y}`} x={x} y={y} width={1.02} height={1.02} fill={PALETTE[key]} />
				)
			)}
		</svg>
	)
}

export const VARIANTS = [
	{ id: 'A', name: 'Hoodie', note: 'Santai dan modern. Headphone, tangan di saku.', Figure: HoodieChibi },
	{ id: 'B', name: 'Neon hacker', note: 'Techwear, visor, panel kode hologram.', Figure: NeonChibi },
	{ id: 'C', name: 'Bintang Fajar', note: 'Jubah berkibar sambil memegang bintang.', Figure: HeroCoatChibi },
	{ id: 'D', name: 'Jas seperti foto', note: 'Pose mengancingkan jas dari foto Anda.', Figure: SuitChibi },
	{ id: 'E', name: 'Pixel art', note: 'Gaya sprite game retro.', Figure: PixelChibi }
]
