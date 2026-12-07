'use client'

import { Download, ExternalLink, FileText, X } from 'lucide-react'
import * as React from 'react'

import ScrambledText from '@/components/ui/scrambled-text'
import { cn } from '@/lib/utils'

const WELCOME_MESSAGES = [
	'Selamat datang',
	'Welcome',
	'Bienvenido',
	'Bienvenue',
	'Willkommen',
	'Benvenuto',
	'ようこそ',
	'환영합니다'
]

const CV_PATH = '/documents/cv-bintang-fajar-putra-pamungkas.pdf'
const CV_FILENAME = 'CV-Bintang-Fajar-Putra-Pamungkas.pdf'

/** Tulisan sapaan multibahasa versi besar + tombol preview/download CV, dipakai sebagai tile utama bento grid. */
function GreetingCard({ className, ...props }: React.ComponentProps<'div'>) {
	const [welcomeIndex, setWelcomeIndex] = React.useState(0)
	const [welcomeText, setWelcomeText] = React.useState('')
	const [cvOpen, setCvOpen] = React.useState(false)
	const dialogRef = React.useRef<HTMLDialogElement>(null)

	React.useEffect(() => {
		const message = WELCOME_MESSAGES[welcomeIndex]
		let characterIndex = 0
		let timer: number

		const typeNextCharacter = () => {
			characterIndex += 1
			setWelcomeText(message.slice(0, characterIndex))

			if (characterIndex < message.length) {
				timer = window.setTimeout(typeNextCharacter, 140)
			} else {
				timer = window.setTimeout(() => {
					setWelcomeText('')
					setWelcomeIndex((index) => (index + 1) % WELCOME_MESSAGES.length)
				}, 1800)
			}
		}

		timer = window.setTimeout(typeNextCharacter, 220)

		return () => window.clearTimeout(timer)
	}, [welcomeIndex])

	React.useEffect(() => {
		const dialog = dialogRef.current
		if (!dialog || !cvOpen) return
		if (!dialog.open) dialog.showModal()

		const root = document.documentElement
		const previousOverflow = root.style.overflow
		root.style.overflow = 'hidden'
		return () => {
			root.style.overflow = previousOverflow
		}
	}, [cvOpen])

	const closeCv = () => dialogRef.current?.close()

	return (
		<>
			<div
				className={cn(
					'relative flex flex-col justify-between overflow-hidden rounded-2xl border border-neutral-800 bg-gradient-to-br from-neutral-900 to-neutral-950 p-5 sm:p-7',
					className
				)}
				{...props}
			>
				<div className="flex items-center gap-1" aria-live="polite">
					<ScrambledText
						key={welcomeText}
						className="!m-0 !max-w-none !text-base font-semibold tracking-wide text-purple-200"
						radius={60}
						duration={1.2}
						speed={0.5}
						scrambleChars=".:"
					>
						{welcomeText}
					</ScrambledText>
					<span aria-hidden="true" className="typing-cursor inline-block text-purple-300">
						|
					</span>
				</div>

				<div>
					<h1 className="text-5xl font-bold tracking-tighter text-white sm:text-6xl lg:text-7xl">Xantares</h1>
					<p className="mt-2.5 max-w-md text-base leading-snug text-neutral-300 lg:text-lg">
						I build <span className="text-white">experiences people remember.</span>
					</p>
					<p className="mt-1.5 max-w-md text-sm text-neutral-400">
						<span className="text-white">Fullstack developer</span> dan{' '}
						<span className="text-white">machine learning</span>. Mahasiswa Ilmu Komputer UPI, Bandung.
					</p>

					<div className="mt-4 flex flex-wrap items-center gap-2.5">
						<button
							type="button"
							aria-haspopup="dialog"
							onClick={() => setCvOpen(true)}
							className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-purple-300 px-4 py-2 text-xs font-semibold text-neutral-950 transition-colors hover:bg-purple-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-300"
						>
							<FileText className="size-3.5" aria-hidden="true" />
							Preview CV
						</button>
						<a
							href={CV_PATH}
							download={CV_FILENAME}
							className="inline-flex items-center gap-1.5 rounded-full border border-neutral-700 bg-neutral-950/70 px-4 py-2 text-xs font-medium text-neutral-200 transition-colors hover:border-neutral-500 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-300"
						>
							<Download className="size-3.5" aria-hidden="true" />
							Download CV
						</a>
					</div>
				</div>
			</div>

			{/* biome-ignore lint/a11y/useKeyWithClickEvents: klik backdrop cuma jalan pintas mouse; keyboard menutup lewat Esc bawaan <dialog>. */}
			<dialog
				ref={dialogRef}
				onClose={() => setCvOpen(false)}
				onClick={(event) => {
					if (event.target === event.currentTarget) closeCv()
				}}
				aria-labelledby="cv-modal-title"
				className="project-modal m-auto h-[min(88dvh,920px)] w-[min(920px,calc(100%-2rem))] max-w-none overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-950 p-0 text-white shadow-[0_32px_80px_-20px_rgba(0,0,0,0.85)] backdrop:bg-black/75 backdrop:backdrop-blur-sm max-sm:h-dvh max-sm:w-full max-sm:rounded-none"
			>
				{cvOpen && (
					<div className="flex h-full flex-col">
						<div className="flex items-center justify-between gap-3 border-b border-neutral-800 px-5 py-3.5">
							<div className="min-w-0">
								<p className="font-mono text-[10px] tracking-[0.09em] text-purple-300 uppercase">
									{'// curriculum vitae'}
								</p>
								<h3
									id="cv-modal-title"
									className="truncate text-sm font-semibold text-white sm:text-base"
								>
									Bintang Fajar Putra Pamungkas
								</h3>
							</div>

							<div className="flex shrink-0 items-center gap-2">
								<a
									href={CV_PATH}
									target="_blank"
									rel="noopener noreferrer"
									className="inline-flex items-center gap-1.5 rounded-full border border-neutral-800 px-3 py-1.5 text-xs text-neutral-300 transition-colors hover:border-neutral-600 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400"
								>
									<ExternalLink className="size-3.5" aria-hidden="true" />
									<span className="hidden sm:inline">Tab baru</span>
								</a>
								<a
									href={CV_PATH}
									download={CV_FILENAME}
									className="inline-flex items-center gap-1.5 rounded-full bg-purple-300 px-3.5 py-1.5 text-xs font-semibold text-neutral-950 transition-colors hover:bg-purple-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-300"
								>
									<Download className="size-3.5" aria-hidden="true" />
									Download
								</a>
								<button
									type="button"
									onClick={closeCv}
									aria-label="Tutup"
									className="flex size-8 items-center justify-center rounded-full border border-neutral-800 bg-neutral-900 text-neutral-300 transition-colors hover:border-neutral-600 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400"
								>
									<X className="size-4" />
								</button>
							</div>
						</div>

						<iframe
							src={`${CV_PATH}#view=FitH`}
							title="Preview CV Bintang Fajar Putra Pamungkas"
							className="w-full flex-1 bg-neutral-900"
						/>
					</div>
				)}
			</dialog>
		</>
	)
}

export { GreetingCard }
