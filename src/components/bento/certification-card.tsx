'use client'

import { Award, Download, ExternalLink, Trophy, X } from 'lucide-react'
import * as React from 'react'

import { cn } from '@/lib/utils'

type Credential = {
	title: string
	shortTitle: string
	issuer: string
	date: string
	detail?: string
	file?: string
	kind: 'cert' | 'award'
}

const CREDENTIALS: Credential[] = [
	{
		title: 'AWS Certified AI Practitioner (AIF-C01)',
		shortTitle: 'AWS AI Practitioner',
		issuer: 'Amazon Web Services',
		date: 'Nov 2026',
		detail: 'Validation ID: f4a1d7d98524407e8c2fab03d5f9b8cf · Valid until Nov 2029',
		file: '/documents/aws-certified-ai-practitioner.pdf',
		kind: 'cert'
	},
	{
		title: 'Database Programming with SQL',
		shortTitle: 'Oracle SQL',
		issuer: 'Oracle Academy',
		date: 'Nov 2026',
		file: '/documents/oracle-database-programming-with-sql.pdf',
		kind: 'cert'
	},
	{
		title: 'Juara 2 Web Development Competition',
		shortTitle: 'Juara 2 Web Dev',
		issuer: 'ITASE Fest 7.0',
		date: 'Nov 2026',
		detail: 'No. 3660/PS08/SI-000/XI/2026',
		file: '/documents/itase-fest-7-juara-2-web-dev.png',
		kind: 'award'
	}
]

/** Ringkasan sertifikasi & prestasi di bento grid; klik untuk membuka detail & berkas sertifikat. */
function CertificationCard({ className, ...props }: React.ComponentProps<'button'>) {
	const [open, setOpen] = React.useState(false)
	const dialogRef = React.useRef<HTMLDialogElement>(null)

	React.useEffect(() => {
		const dialog = dialogRef.current
		if (!dialog || !open) return
		if (!dialog.open) dialog.showModal()

		const root = document.documentElement
		const previousOverflow = root.style.overflow
		root.style.overflow = 'hidden'
		return () => {
			root.style.overflow = previousOverflow
		}
	}, [open])

	const close = () => dialogRef.current?.close()

	return (
		<>
			<button
				type="button"
				aria-haspopup="dialog"
				onClick={() => setOpen(true)}
				className={cn(
					'group flex w-full cursor-pointer flex-col justify-between rounded-2xl p-3.5 text-left transition-colors hover:bg-neutral-900/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400 lg:p-4',
					className
				)}
				{...props}
			>
				<div className="flex w-full items-center justify-between gap-2">
					<span className="font-mono text-xs text-neutral-500">{'// sertifikasi'}</span>
					<span className="font-mono text-[10px] text-purple-300/80 transition-colors group-hover:text-purple-200">
						Detail ↗
					</span>
				</div>

				<ul className="mt-2 flex flex-col gap-1.5">
					{CREDENTIALS.map((item) => {
						const Icon = item.kind === 'award' ? Trophy : Award
						return (
							<li key={item.title} className="flex items-center gap-2 text-xs">
								<Icon
									className={cn(
										'size-3.5 shrink-0',
										item.kind === 'award' ? 'text-amber-300' : 'text-purple-300'
									)}
									aria-hidden="true"
								/>
								<span className="truncate font-medium text-neutral-100">{item.shortTitle}</span>
								<span className="ml-auto shrink-0 font-mono text-[10px] text-neutral-500">
									{item.date}
								</span>
							</li>
						)
					})}
				</ul>
			</button>

			{/* biome-ignore lint/a11y/useKeyWithClickEvents: klik backdrop cuma jalan pintas mouse; keyboard menutup lewat Esc bawaan <dialog>. */}
			<dialog
				ref={dialogRef}
				onClose={() => setOpen(false)}
				onClick={(event) => {
					if (event.target === event.currentTarget) close()
				}}
				aria-labelledby="cert-modal-title"
				className="project-modal m-auto max-h-[calc(100dvh-3rem)] w-[min(600px,calc(100%-2rem))] max-w-none overflow-y-auto overscroll-contain rounded-2xl border border-neutral-800 bg-neutral-950 p-0 text-white shadow-[0_32px_80px_-20px_rgba(0,0,0,0.85)] backdrop:bg-black/70 backdrop:backdrop-blur-sm"
			>
				{open && (
					<div className="p-6 sm:p-7">
						<div className="flex items-start justify-between gap-4">
							<div>
								<p className="font-mono text-xs tracking-[0.09em] text-purple-300 uppercase">
									{'// sertifikasi & prestasi'}
								</p>
								<h3
									id="cert-modal-title"
									className="mt-1.5 font-serif text-3xl leading-none text-white"
								>
									Sertifikasi &amp; Penghargaan
								</h3>
							</div>
							<button
								type="button"
								onClick={close}
								aria-label="Tutup"
								className="flex size-9 shrink-0 items-center justify-center rounded-full border border-neutral-800 bg-neutral-900 text-neutral-300 transition-colors hover:border-neutral-600 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400"
							>
								<X className="size-4" />
							</button>
						</div>

						<ul className="mt-6 flex flex-col gap-3">
							{CREDENTIALS.map((item) => {
								const Icon = item.kind === 'award' ? Trophy : Award
								return (
									<li
										key={item.title}
										className="flex flex-col gap-3 rounded-xl border border-neutral-800 bg-neutral-900/60 p-4"
									>
										<div className="flex items-start gap-3">
											<span
												className={cn(
													'flex size-10 shrink-0 items-center justify-center rounded-xl border border-neutral-800 bg-neutral-950',
													item.kind === 'award' ? 'text-amber-300' : 'text-purple-300'
												)}
											>
												<Icon className="size-5" aria-hidden="true" />
											</span>
											<div className="min-w-0 flex-1">
												<p className="text-sm font-semibold text-white sm:text-base">
													{item.title}
												</p>
												<p className="mt-0.5 text-xs text-neutral-400">
													{item.issuer} · {item.date}
												</p>
												{item.detail && (
													<p className="mt-1 font-mono text-[11px] break-all text-neutral-500">
														{item.detail}
													</p>
												)}
											</div>
										</div>

										{item.file && (
											<div className="flex flex-wrap gap-2 pl-[52px]">
												<a
													href={item.file}
													target="_blank"
													rel="noopener noreferrer"
													className="inline-flex items-center gap-1.5 rounded-full border border-neutral-700 bg-neutral-950 px-3 py-1.5 text-xs font-medium text-neutral-200 transition-colors hover:border-purple-400/60 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400"
												>
													<ExternalLink className="size-3.5" aria-hidden="true" />
													Preview
												</a>
												<a
													href={item.file}
													download
													className="inline-flex items-center gap-1.5 rounded-full border border-neutral-800 px-3 py-1.5 text-xs text-neutral-400 transition-colors hover:border-neutral-600 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400"
												>
													<Download className="size-3.5" aria-hidden="true" />
													Download
												</a>
											</div>
										)}
									</li>
								)
							})}
						</ul>
					</div>
				)}
			</dialog>
		</>
	)
}

export { CertificationCard }
