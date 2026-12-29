'use client'

import * as React from 'react'
import { cn } from '@/lib/utils'

export type Pose = 'wave' | 'laptop' | 'walk' | 'mail' | 'trophy' | 'cheer' | 'sleep' | 'peek' | 'head'

const SKIN = '#ffd5b5'
const HAIR = '#251d36'
const SHINE = '#6b5a92'
const SUIT = '#34305a'
const PANTS = '#27233f'
const LINE = '#1a1430'

/** Sudut lengan [kiri, kanan] dalam derajat. 0 = menggantung; kiri positif = keluar, kanan negatif = keluar. */
const ARMS: Record<Pose, [number, number]> = {
	wave: [22, -126],
	laptop: [-18, 18],
	walk: [24, -24],
	mail: [-42, 42],
	trophy: [2, -2],
	cheer: [116, -116],
	sleep: [-18, 18],
	peek: [0, 0],
	head: [0, 0]
}

/** Arah pandang ditulis ke CSS var --lx/--ly, jadi mata ngikut kursor tanpa re-render React. */
function useLook(ref: React.RefObject<SVGSVGElement | null>) {
	React.useEffect(() => {
		const node = ref.current
		if (!node) return
		const move = (event: PointerEvent) => {
			const box = node.getBoundingClientRect()
			const dx = event.clientX - (box.left + box.width / 2)
			const dy = event.clientY - (box.top + box.height * 0.4)
			const distance = Math.hypot(dx, dy) || 1
			const reach = Math.min(1, distance / 200)
			node.style.setProperty('--lx', `${(dx / distance) * reach * 5}px`)
			node.style.setProperty('--ly', `${(dy / distance) * reach * 4}px`)
		}
		window.addEventListener('pointermove', move, { passive: true })
		return () => window.removeEventListener('pointermove', move)
	}, [ref])
}

/** Tungkai bergaris tepi: dua path bertumpuk. */
function Limb({ d, color, width = 17 }: { d: string; color: string; width?: number }) {
	return (
		<>
			<path d={d} stroke={LINE} strokeWidth={width + 5} strokeLinecap="round" fill="none" />
			<path d={d} stroke={color} strokeWidth={width} strokeLinecap="round" fill="none" />
		</>
	)
}

function Arm({ x, angle, className, children }: { x: number; angle: number; className?: string; children?: React.ReactNode }) {
	const reach = Math.abs(angle) > 90 ? 13 : 0
	return (
		<g transform={`rotate(${angle} ${x} 168)`}>
			<g className={className} style={{ transformOrigin: `${x}px 168px` }}>
				<Limb d={`M${x} 168 L${x} ${195 + reach}`} color={SUIT} />
				<circle cx={x} cy={204 + reach} r={10} fill={SKIN} stroke={LINE} strokeWidth={2.5} />
				{children}
			</g>
		</g>
	)
}

function Head({ pose, happy }: { pose: Pose; happy: boolean }) {
	const asleep = pose === 'sleep'
	return (
		<g className="chibi-bob">
			<path
				d="M44 108C34 46 74 20 110 22C150 20 188 48 176 108C176 122 172 132 164 138L160 100H60L56 138C48 132 44 120 44 108Z"
				fill={HAIR}
				stroke={LINE}
				strokeWidth={2.5}
				strokeLinejoin="round"
			/>
			<circle cx={50} cy={110} r={11} fill={SKIN} stroke={LINE} strokeWidth={2.5} />
			<circle cx={170} cy={110} r={11} fill={SKIN} stroke={LINE} strokeWidth={2.5} />
			<ellipse cx={110} cy={101} rx={60} ry={56} fill={SKIN} stroke={LINE} strokeWidth={2.5} />
			<ellipse cx={73} cy={127} rx={11} ry={6.5} fill="#ff8f9c" opacity={0.6} />
			<ellipse cx={147} cy={127} rx={11} ry={6.5} fill="#ff8f9c" opacity={0.6} />

			<path d="M76 90Q85 85 95 89M125 89Q135 85 144 90" stroke={LINE} strokeWidth={3} strokeLinecap="round" fill="none" />

			{asleep || happy ? (
				<path
					d={happy ? 'M76 113Q86 100 96 113M124 113Q134 100 144 113' : 'M76 108Q86 118 96 108M124 108Q134 118 144 108'}
					stroke={LINE}
					strokeWidth={4}
					strokeLinecap="round"
					fill="none"
				/>
			) : (
				<g className="chibi-look">
					<g className="chibi-blink">
						{[86, 134].map((x) => (
							<g key={x}>
								<ellipse cx={x} cy={110} rx={9.5} ry={12.5} fill={LINE} />
								<circle cx={x - 3} cy={105} r={3.6} fill="#fff" />
								<circle cx={x + 3.5} cy={115} r={1.8} fill="#fff" />
							</g>
						))}
					</g>
				</g>
			)}

			{happy ? (
				<path d="M99 128Q110 150 121 128Z" fill="#8c3050" stroke={LINE} strokeWidth={2.5} strokeLinejoin="round" />
			) : asleep ? (
				<ellipse cx={110} cy={134} rx={4} ry={5} fill="#8c3050" />
			) : (
				<path d="M101 131Q110 140 119 131" stroke={LINE} strokeWidth={3} strokeLinecap="round" fill="none" />
			)}

			{/* Poni belah tengah */}
			<path
				d="M48 114C40 60 70 30 110 30C150 30 180 60 172 114C168 98 163 88 156 80C156 89 153 96 147 100C145 82 132 63 113 50Q110 56 107 50C88 63 75 82 73 100C67 96 64 89 64 80C57 88 52 98 48 114Z"
				fill={HAIR}
				stroke={LINE}
				strokeWidth={2.5}
				strokeLinejoin="round"
			/>
			<path d="M68 58Q80 42 98 39M123 39Q136 41 146 50" stroke={SHINE} strokeWidth={5} strokeLinecap="round" fill="none" />
			<path
				className="chibi-tuft"
				d="M106 32C100 16 114 3 130 10C119 13 115 21 118 31Z"
				fill={HAIR}
				stroke={LINE}
				strokeWidth={2.5}
				strokeLinejoin="round"
			/>
		</g>
	)
}

/** Chibi Bintang: rambut belah tengah, jas gelap, dasi biru. Semua pose dari satu SVG. */
function Chibi({
	pose = 'wave',
	walking = false,
	className,
	title
}: {
	pose?: Pose
	walking?: boolean
	className?: string
	title?: string
}) {
	const ref = React.useRef<SVGSVGElement>(null)
	useLook(ref)
	const [left, right] = ARMS[pose]
	const sitting = pose === 'laptop' || pose === 'sleep'
	const bust = pose === 'peek' || pose === 'head'
	const viewBox = pose === 'peek' ? '24 0 172 156' : pose === 'head' ? '30 0 160 162' : '0 0 220 250'

	return (
		<svg
			ref={ref}
			viewBox={viewBox}
			className={cn('chibi overflow-visible', className)}
			role={title ? 'img' : undefined}
			aria-label={title}
			aria-hidden={title ? undefined : true}
		>
			<g className={pose === 'cheer' ? 'chibi-jump' : undefined}>
				{!bust && (
					<>
						{[97, 123].map((x, i) => (
							<g key={x} transform={sitting ? `rotate(${i ? -68 : 68} ${x} 206)` : undefined}>
								<g
									className={walking ? (i ? 'chibi-step-b' : 'chibi-step-a') : undefined}
									style={{ transformOrigin: `${x}px 206px` }}
								>
									<Limb d={`M${x} 206 L${x} 229`} color={PANTS} width={19} />
									<ellipse cx={x + (i ? 3 : -3)} cy={237} rx={15} ry={9} fill={LINE} />
								</g>
							</g>
						))}

						<path
							d="M84 158Q110 148 136 158L148 208Q110 220 72 208Z"
							fill={SUIT}
							stroke={LINE}
							strokeWidth={2.5}
							strokeLinejoin="round"
						/>
						<path d="M94 154L110 184L126 154Z" fill="#fff" stroke={LINE} strokeWidth={2} strokeLinejoin="round" />
						<path d="M106 162H114L118 190L110 199L102 190Z" fill="#3563b8" stroke={LINE} strokeWidth={2} strokeLinejoin="round" />
						<path d="M110 170h.1M107 180h.1M113 188h.1" stroke="#fff" strokeWidth={3} strokeLinecap="round" />
						<path d="M94 155L103 186L110 204M126 155L117 186L110 204" stroke={LINE} strokeWidth={2.5} fill="none" />
					</>
				)}

				<Head pose={pose} happy={pose === 'cheer'} />

				{pose === 'laptop' && (
					<g className="chibi-type">
						<Arm x={86} angle={left} />
						<Arm x={134} angle={right} />
					</g>
				)}
				{pose === 'laptop' && (
					<>
						<rect x={66} y={183} width={88} height={54} rx={7} fill="#d8dcf5" stroke={LINE} strokeWidth={2.5} />
						<path d="M110 198l3.5 9 9 3.5-9 3.5-3.5 9-3.5-9-9-3.5 9-3.5z" fill="#ffc94d" stroke={LINE} strokeWidth={1.5} />
						<rect x={54} y={235} width={112} height={8} rx={4} fill="#aab0d8" stroke={LINE} strokeWidth={2.5} />
					</>
				)}

				{(pose === 'wave' || pose === 'walk' || pose === 'cheer') && (
					<>
						<Arm x={86} angle={left} className={walking ? 'chibi-step-b' : undefined} />
						<Arm
							x={134}
							angle={right}
							className={walking ? 'chibi-step-a' : pose === 'wave' ? 'chibi-wave' : undefined}
						/>
					</>
				)}

				{pose === 'trophy' && (
					<>
						<Arm x={86} angle={left} />
						<Arm x={134} angle={right} />
						<g transform="translate(110 196) scale(1.45)" stroke={LINE} strokeWidth={1.8} strokeLinejoin="round">
							<path d="M-18 -16C-31 -16 -29 0 -15 -2M18 -16C31 -16 29 0 15 -2" fill="none" />
							<path d="M-18 -20H18V-10C18 4 10 12 0 12S-18 4 -18 -10Z" fill="#ffc94d" />
							<path d="M-4 12H4V20H12V26H-12V20H-4Z" fill="#e9a92a" />
							<path d="M0 -13l2.5 5 5.5.7-4 3.8 1 5.5-5-2.7-5 2.7 1-5.5-4-3.8 5.5-.7z" fill="#fff" stroke="none" />
						</g>
						{[87, 133].map((x) => (
							<circle key={x} cx={x} cy={196} r={9} fill={SKIN} stroke={LINE} strokeWidth={2.5} />
						))}
					</>
				)}

				{pose === 'mail' && (
					<>
						<g stroke={LINE} strokeWidth={2.5} strokeLinejoin="round">
							<rect x={72} y={176} width={76} height={50} rx={6} fill="#fff" />
							<path d="M74 180L110 206L146 180" fill="none" />
							<circle cx={110} cy={205} r={7} fill="#ff6f8b" />
						</g>
						<Arm x={86} angle={left} />
						<Arm x={134} angle={right} />
					</>
				)}

				{pose === 'sleep' && (
					<>
						<Arm x={86} angle={left} />
						<Arm x={134} angle={right} />
						<g fill="currentColor" fontWeight={800} fontFamily="var(--font-display)">
							<text className="chibi-z" x={176} y={60} fontSize={22}>
								z
							</text>
							<text className="chibi-z" x={192} y={38} fontSize={28} style={{ animationDelay: '0.8s' }}>
								Z
							</text>
						</g>
					</>
				)}

				{pose === 'peek' &&
					[62, 158].map((x) => (
						<g key={x} stroke={LINE} strokeWidth={2.5} fill={SKIN}>
							<ellipse cx={x} cy={152} rx={15} ry={11} />
							<path d={`M${x - 5} 156v6M${x + 5} 156v6`} strokeLinecap="round" />
						</g>
					))}
			</g>
		</svg>
	)
}

export { Chibi, useLook }
