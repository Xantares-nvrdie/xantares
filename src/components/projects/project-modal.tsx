'use client'

import { IconBrandGithub, IconExternalLink, IconLock, IconX } from '@tabler/icons-react'
import * as React from 'react'
import type { Project } from './data'

const linkClass =
	'inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-dusk'

/** Detail proyek dalam <dialog> native: Esc, focus trap, dan pengembalian fokus ditangani browser. */
function ProjectModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
	const dialogRef = React.useRef<HTMLDialogElement>(null)

	React.useEffect(() => {
		const dialog = dialogRef.current
		if (!dialog || !project) return
		if (!dialog.open) dialog.showModal()
		dialog.scrollTop = 0
		const root = document.documentElement
		const previousOverflow = root.style.overflow
		root.style.overflow = 'hidden'
		return () => {
			root.style.overflow = previousOverflow
		}
	}, [project])

	const close = () => dialogRef.current?.close()

	return (
		// biome-ignore lint/a11y/useKeyWithClickEvents: klik backdrop cuma jalan pintas mouse; keyboard menutup lewat Esc bawaan <dialog>.
		<dialog
			ref={dialogRef}
			onClose={onClose}
			onClick={(event) => {
				if (event.target === event.currentTarget) close()
			}}
			aria-labelledby="project-modal-title"
			className="modal text-ink border-ink backdrop:bg-night/70 m-auto max-h-[calc(100dvh-3rem)] w-[min(860px,calc(100%-1.5rem))] max-w-none overflow-y-auto overscroll-contain rounded-3xl border-[3px] bg-white p-0"
		>
			{project && (
				<div>
					<div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-black/10 bg-white px-6 py-4 sm:px-10">
						<h3 id="project-modal-title" className="text-3xl font-extrabold tracking-tight">
							{project.title}
						</h3>
						<button
							type="button"
							onClick={close}
							aria-label="Tutup"
							className="bg-sky focus-visible:outline-dusk flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full focus-visible:outline-3"
						>
							<IconX className="size-5" />
						</button>
					</div>

					<div className="flex flex-col gap-9 px-6 pt-6 pb-10 sm:px-10">
						<p className="text-xl leading-snug">{project.tagline}</p>

						<div className="flex flex-wrap gap-3">
							{project.demo && (
								<a href={project.demo} target="_blank" rel="noopener noreferrer" className={`${linkClass} bg-sun`}>
									<IconExternalLink className="size-4" />
									Buka demo
								</a>
							)}
							{project.repo ? (
								<a href={project.repo} target="_blank" rel="noopener noreferrer" className={`${linkClass} bg-ink text-white`}>
									<IconBrandGithub className="size-4" />
									Lihat di GitHub
								</a>
							) : (
								<span className={`${linkClass} bg-black/5`}>
									<IconLock className="size-4" />
									Repo privat
								</span>
							)}
						</div>

						<dl className="bg-sky grid gap-4 rounded-2xl p-5 sm:grid-cols-[1.6fr_1fr]">
							{project.role && (
								<div>
									<dt className="font-bold">Peran saya</dt>
									<dd className="mt-1 leading-relaxed">{project.role}</dd>
								</div>
							)}
							<div>
								<dt className="font-bold">Tim</dt>
								<dd className="mt-1 leading-relaxed">{project.team}</dd>
							</div>
						</dl>

						<Section label="Masalahnya">
							<Prose text={project.problem} />
						</Section>
						<Section label="Cara kerjanya">
							<Prose text={project.overview} />
						</Section>
						<Section label="Detail teknis">
							<ul className="flex flex-col gap-4">
								{project.highlights.map((item) => (
									<li key={item.title}>
										<span className="font-semibold">{item.title}</span>
										<p className="mt-0.5 max-w-prose leading-relaxed">{item.body}</p>
									</li>
								))}
							</ul>
						</Section>
						<ul className="flex flex-wrap gap-2" aria-label="Tech stack">
							{project.stack.map((item) => (
								<li key={item} className="border-ink/20 rounded-full border px-3 py-1 text-sm">
									{item}
								</li>
							))}
						</ul>
					</div>
				</div>
			)}
		</dialog>
	)
}

/** Paragraf dipisah dengan baris kosong ("\n\n") di data. */
function Prose({ text }: { text: string }) {
	return (
		<div className="flex max-w-prose flex-col gap-3">
			{text.split('\n\n').map((paragraph) => (
				<p key={paragraph} className="leading-relaxed">
					{paragraph}
				</p>
			))}
		</div>
	)
}

function Section({ label, children }: { label: string; children: React.ReactNode }) {
	return (
		<section className="flex flex-col gap-3">
			<h4 className="font-display text-xl font-bold">{label}</h4>
			{children}
		</section>
	)
}

export { ProjectModal }
