'use client'

import { useEffect, useRef } from 'react'

export function SwanFooter() {
	const videoRef = useRef<HTMLVideoElement>(null)

	useEffect(() => {
		const video = videoRef.current
		if (!video) return

		const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
		let visible = false

		const updatePlayback = () => {
			if (visible && !reducedMotion.matches) {
				// Poster tetap terlihat jika browser memblokir pemutaran otomatis.
				video.play().catch(() => {})
			} else {
				video.pause()
			}
		}

		const observer = new IntersectionObserver(([entry]) => {
			visible = entry.isIntersecting
			updatePlayback()
		})
		observer.observe(video)
		reducedMotion.addEventListener('change', updatePlayback)

		return () => {
			observer.disconnect()
			reducedMotion.removeEventListener('change', updatePlayback)
		}
	}, [])

	return (
		<footer aria-hidden="true" className="swan-footer isolate bg-neutral-950">
			<video
				ref={videoRef}
				className="block h-auto w-full mix-blend-screen"
				width={1616}
				height={598}
				poster="/footer/angsa.webp"
				src="/footer/angsa.mp4"
				preload="none"
				muted
				loop
				playsInline
			/>
		</footer>
	)
}
