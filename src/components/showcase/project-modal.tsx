'use client'

import { IconBrandGithub, IconLock, IconX } from '@tabler/icons-react'
import * as React from 'react'

import type { Project } from './project-showcase'

type ProjectModalProps = {
	project: Project | null
	onClose: () => void
}

/** Detail proyek dalam <dialog> native: Esc, focus trap, dan pengembalian fokus ditangani browser. */
function ProjectModal({ project, onClose }: ProjectModalProps) {
	const dialogRef = React.useRef<HTMLDialogElement>(null)

	React.useEffect(() => {
		const dialog = dialogRef.current
		if (!dialog || !project) return
		if (!dialog.open) dialog.showModal()
		dialog.scrollTop = 0

		// Kunci scroll halaman di belakang modal.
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
			// Wrapper di dalam memenuhi seluruh dialog, jadi klik yang mendarat di <dialog> sendiri = klik backdrop.
			onClick={(event) => {
				if (event.target === event.currentTarget) close()
			}}
			aria-labelledby="project-modal-title"
			className="project-modal m-auto max-h-[calc(100dvh-4rem)] w-[min(960px,calc(100%-2rem))] max-w-none overflow-y-auto overscroll-contain rounded-[28px] bg-[#f6f1ff] p-0 text-[#2b1741] shadow-[0_40px_90px_-30px_rgb(22_11_36/0.7)] backdrop:bg-[#160b24]/60 backdrop:backdrop-blur-sm max-sm:h-dvh max-sm:max-h-none max-sm:w-full max-sm:rounded-none"
		>
			{project && (
				<div className="relative">
					<div className="pointer-events-none sticky top-0 z-10 flex h-0 justify-end overflow-visible">
						<button
							type="button"
							onClick={close}
							aria-label="Tutup"
							className="pointer-events-auto mt-4 mr-4 flex size-10 items-center justify-center rounded-full bg-[#f6f0ff]/90 text-[#281340] shadow-sm transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6d28d9]"
						>
							<IconX className="size-5" />
						</button>
					</div>

					<div
						className="relative flex aspect-[21/9] items-center justify-center overflow-hidden [container-type:inline-size] max-sm:aspect-[4/3]"
						style={{ backgroundColor: project.color }}
					>
						{project.cover && (
							<div className="absolute inset-0 flex items-center justify-center p-[10%] [container-type:inline-size] max-sm:p-[14%]">
								<div className="relative flex size-full max-w-[420px] items-center justify-center [container-type:inline-size]">
									{project.cover}
								</div>
							</div>
						)}
					</div>

					<div className="px-6 pt-8 pb-10 sm:px-10">
						<header className="flex flex-col gap-2">
							<span className="font-mono text-[10px] leading-none tracking-[0.09em] text-[#523d69] uppercase">
								{project.tags.join(' / ')}
							</span>
							<h3
								id="project-modal-title"
								className="font-serif text-[clamp(2.25rem,5vw,3.5rem)] leading-none"
							>
								{project.title}
							</h3>
							{project.tagline && (
								<p className="mt-1 max-w-prose text-lg leading-snug text-[#3b2752]">
									{project.tagline}
								</p>
							)}
						</header>

						<div className="mt-10 grid gap-10 md:grid-cols-[minmax(0,1fr)_240px] md:gap-12">
							<div className="flex flex-col gap-9">
								{project.problem && (
									<Section label="Latar belakang">
										<Prose text={project.problem} />
									</Section>
								)}

								{project.overview && (
									<Section label="Cara kerja">
										<Prose text={project.overview} />
									</Section>
								)}

								{project.highlights && project.highlights.length > 0 && (
									<Section label="Detail teknis">
										<ul className="flex flex-col gap-5">
											{project.highlights.map((item) => (
												<li key={item.title} className="flex gap-3">
													<span
														className="mt-[0.55em] size-1.5 shrink-0 rounded-full bg-[#6d28d9]"
														aria-hidden="true"
													/>
													<div className="flex flex-col gap-1">
														<span className="font-medium text-[#2b1741]">{item.title}</span>
														<span className="text-[15px] leading-relaxed text-[#3b2752]">
															{item.body}
														</span>
													</div>
												</li>
											))}
										</ul>
									</Section>
								)}
							</div>

							<aside className="flex flex-col gap-8 md:sticky md:top-6 md:self-start">
								{project.role && (
									<Section label="Peran saya">
										<p className="text-[15px] leading-relaxed text-[#3b2752]">{project.role}</p>
									</Section>
								)}

								{project.team && (
									<Section label="Tim">
										<p className="text-[15px] leading-relaxed text-[#3b2752]">{project.team}</p>
									</Section>
								)}

								{project.stack && project.stack.length > 0 && (
									<Section label="Tech stack">
										<ul className="flex flex-wrap gap-1.5">
											{project.stack.map((item) => (
												<li
													key={item}
													className="rounded-full border border-[#2b1741]/15 bg-white/60 px-2.5 py-1 font-mono text-[11px] text-[#2b1741]"
												>
													{item}
												</li>
											))}
										</ul>
									</Section>
								)}

								{project.repo ? (
									<a
										href={project.repo}
										target="_blank"
										rel="noopener noreferrer"
										className="inline-flex items-center justify-center gap-2 rounded-full bg-[#2b1741] px-5 py-3 text-sm font-medium text-[#f6f1ff] transition-colors hover:bg-[#3d2259] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6d28d9]"
									>
										<IconBrandGithub className="size-4" />
										Lihat di GitHub
									</a>
								) : (
									<span className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.09em] text-[#523d69] uppercase">
										<IconLock className="size-4" />
										Repo privat
									</span>
								)}
							</aside>
						</div>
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
				<p key={paragraph} className="text-base leading-relaxed text-[#3b2752]">
					{paragraph}
				</p>
			))}
		</div>
	)
}

function Section({ label, children }: { label: string; children: React.ReactNode }) {
	return (
		<section className="flex flex-col gap-3">
			<h4 className="font-mono text-[10px] leading-none tracking-[0.09em] text-[#523d69] uppercase">{label}</h4>
			{children}
		</section>
	)
}

export { ProjectModal }
