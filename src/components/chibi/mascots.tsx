'use client'

import * as React from 'react'
import { cn } from '@/lib/utils'
import { Chibi } from './chibi'

const LINES = [
	'Halo! Coba klik aku.',
	'Aku suka bikin web yang benar-benar dipakai.',
	'Lagi belajar machine learning juga, lho.',
	'Kalau ada lowongan magang, kabari ya!'
]

/** Chibi di hero: mata ngikut kursor, diklik dia lompat dan ganti omongan. */
function HeroChibi({ className }: { className?: string }) {
	const [line, setLine] = React.useState(0)
	const [happy, setHappy] = React.useState(false)
	const timer = React.useRef<number>(undefined)

	React.useEffect(() => () => window.clearTimeout(timer.current), [])

	const poke = () => {
		setLine((value) => (value + 1) % LINES.length)
		setHappy(true)
		window.clearTimeout(timer.current)
		timer.current = window.setTimeout(() => setHappy(false), 1400)
	}

	return (
		<div className={cn('flex flex-col items-center', className)}>
			<p
				key={line}
				aria-live="polite"
				className="pop-in border-ink text-ink relative mb-4 w-max max-w-[min(16rem,80vw)] rounded-2xl border-[3px] bg-white px-5 py-3 text-center text-base font-semibold"
			>
				{LINES[line]}
				<span
					aria-hidden="true"
					className="border-ink absolute -bottom-[11px] left-1/2 size-4 -translate-x-1/2 rotate-45 border-r-[3px] border-b-[3px] bg-white"
				/>
			</p>
			<button
				type="button"
				onClick={poke}
				aria-label="Sapa chibi Bintang"
				className="pop-in focus-visible:outline-sun w-full cursor-pointer rounded-[3rem] [animation-delay:0.35s] focus-visible:outline-3"
			>
				<Chibi pose={happy ? 'cheer' : 'wave'} className="w-full" />
			</button>
		</div>
	)
}

/** Chibi kecil yang berjalan di tepi bawah layar saat di-scroll. Menghilang saat berhenti, supaya tidak menutupi bacaan. */
function Walker() {
	const ref = React.useRef<HTMLDivElement>(null)
	const [walking, setWalking] = React.useState(false)

	React.useEffect(() => {
		const node = ref.current
		if (!node) return
		let stop: number
		let hide: number
		const onScroll = () => {
			const max = document.documentElement.scrollHeight - window.innerHeight
			const progress = max > 0 ? window.scrollY / max : 0
			node.style.setProperty('--progress', String(progress))
			// Tidak muncul di hero (sudah ada chibi besar) dan di ujung halaman (ada chibi tidur).
			node.dataset.show = String(window.scrollY > window.innerHeight * 0.6 && progress < 0.95)
			setWalking(true)
			window.clearTimeout(stop)
			window.clearTimeout(hide)
			stop = window.setTimeout(() => setWalking(false), 180)
			hide = window.setTimeout(() => {
				node.dataset.show = 'false'
			}, 900)
		}
		window.addEventListener('scroll', onScroll, { passive: true })
		return () => {
			window.removeEventListener('scroll', onScroll)
			window.clearTimeout(stop)
			window.clearTimeout(hide)
		}
	}, [])

	return (
		<div
			ref={ref}
			aria-hidden="true"
			className="pointer-events-none fixed bottom-1 left-[calc(var(--progress,0)*(100%-4.5rem))] z-30 w-11 opacity-0 transition-opacity duration-300 data-[show=true]:opacity-100 sm:w-16"
		>
			<Chibi pose="walk" walking={walking} className="w-full" />
		</div>
	)
}

/** Tidur di footer, bangun kalau didekati. */
function Sleeper({ className }: { className?: string }) {
	const [awake, setAwake] = React.useState(false)
	return (
		<button
			type="button"
			onPointerEnter={() => setAwake(true)}
			onPointerLeave={() => setAwake(false)}
			onClick={() => setAwake((value) => !value)}
			aria-label={awake ? 'Tidurkan chibi' : 'Bangunkan chibi'}
			className={cn('focus-visible:outline-sun cursor-pointer rounded-3xl text-white focus-visible:outline-3', className)}
		>
			<Chibi pose={awake ? 'cheer' : 'sleep'} className="w-full" />
		</button>
	)
}

export { HeroChibi, Sleeper, Walker }
