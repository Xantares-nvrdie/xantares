'use client'

import * as React from 'react'

import { cn } from '@/lib/utils'
import { drawHorse } from './horse-dots'

const FRAME_MS = 1000 / 30
/** Pose diam untuk pengunjung dengan "reduce motion" (dan titik awal animasi). */
const STATIC_TIME = 0

function HorseCard({ className, ...props }: React.ComponentProps<'div'>) {
	const canvasRef = React.useRef<HTMLCanvasElement>(null)

	React.useEffect(() => {
		const canvas = canvasRef.current
		const ctx = canvas?.getContext('2d')
		if (!canvas || !ctx) return

		const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
		let visible = false
		const start = performance.now()
		let width = 0
		let height = 0
		let time = STATIC_TIME
		let frame = 0
		let last = 0

		const draw = () => drawHorse(ctx, width, height, time)

		// Sediakan cukup piksel untuk huruf kecil, termasuk saat kartu menyempit.
		const resizeObserver = new ResizeObserver(() => {
			width = canvas.clientWidth
			height = canvas.clientHeight
			if (!width || !height) return
			const dpr = Math.min(4, Math.max(2, 600 / width))
			canvas.width = Math.round(width * dpr)
			canvas.height = Math.round(height * dpr)
			ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
			draw()
		})
		resizeObserver.observe(canvas)

		const tick = (now: number) => {
			frame = requestAnimationFrame(tick)
			if (now - last < FRAME_MS) return
			last = now - ((now - last) % FRAME_MS)
			time = STATIC_TIME + (now - start) / 1000
			draw()
		}

		// Hanya animasi saat kartu terlihat, supaya hemat baterai saat di-scroll jauh.
		const updateAnimation = () => {
			cancelAnimationFrame(frame)
			if (reducedMotion.matches) {
				time = STATIC_TIME
				draw()
			} else if (visible) {
				frame = requestAnimationFrame(tick)
			}
		}
		const intersectionObserver = new IntersectionObserver(([entry]) => {
			visible = entry.isIntersecting
			updateAnimation()
		})
		reducedMotion.addEventListener('change', updateAnimation)
		intersectionObserver.observe(canvas)

		return () => {
			reducedMotion.removeEventListener('change', updateAnimation)
			resizeObserver.disconnect()
			intersectionObserver.disconnect()
			cancelAnimationFrame(frame)
		}
	}, [])

	return (
		<div
			role="img"
			aria-label="Kuda berlari dengan surai berkibar, digambar dari karakter ASCII"
			className={cn(
				'relative min-h-[150px] flex-1 overflow-hidden rounded-2xl border border-neutral-800 bg-black bg-[radial-gradient(ellipse_at_50%_60%,rgb(139_70_246/0.2),transparent_70%)]',
				className
			)}
			{...props}
		>
			<canvas
				ref={canvasRef}
				className="pointer-events-none absolute inset-0 size-full drop-shadow-[0_0_6px_rgb(178_111_255/0.38)]"
			/>
		</div>
	)
}

export { HorseCard }
