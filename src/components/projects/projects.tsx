'use client'

import Image from 'next/image'
import * as React from 'react'
import { Chibi } from '@/components/chibi/chibi'
import { cn } from '@/lib/utils'
import { PROJECTS, type Project } from './data'
import { ProjectModal } from './project-modal'

/** Sampul: screenshot aplikasi, logo, atau nama proyek kalau belum ada gambar. */
function Cover({ project, sizes }: { project: Project; sizes: string }) {
	const { image } = project
	if (!image) {
		const dark = project.color === '#2a2566'
		return (
			<span
				className={cn(
					'font-display absolute inset-0 flex items-center justify-center p-6 text-center text-[13cqw] leading-none font-extrabold tracking-tight',
					dark ? 'text-white' : 'text-ink'
				)}
			>
				{project.title}
			</span>
		)
	}
	return (
		<Image
			src={image.src}
			alt={image.kind === 'screenshot' ? `Tampilan aplikasi ${project.title}` : ''}
			fill
			sizes={sizes}
			className={cn(image.kind === 'screenshot' ? 'object-cover object-top' : 'object-contain p-[12%]', image.className)}
		/>
	)
}

function ProjectCard({
	project,
	large,
	flip,
	onOpen
}: {
	project: Project
	large?: boolean
	/** Sampul di sisi kanan (desktop). */
	flip?: boolean
	onOpen: (project: Project) => void
}) {
	return (
		<button
			type="button"
			aria-haspopup="dialog"
			onClick={() => onOpen(project)}
			className={cn(
				'group focus-visible:outline-ink relative flex cursor-pointer flex-col text-left focus-visible:rounded-3xl focus-visible:outline-3 focus-visible:outline-offset-4',
				large && 'md:grid md:grid-cols-12 md:items-center md:gap-10'
			)}
		>
			<div className={cn('relative', large && 'md:col-span-7', flip && 'md:order-2')}>
				{/* Chibi ngintip dari balik kartu saat di-hover. */}
				<Chibi
					pose="peek"
					className="absolute -top-[4.6rem] right-8 w-24 translate-y-16 opacity-0 transition duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 motion-reduce:transition-none"
				/>
				<div
					className="border-ink relative aspect-[16/10] overflow-hidden rounded-3xl border-[3px] shadow-[8px_8px_0_var(--color-ink)] transition-transform duration-300 [container-type:inline-size] group-hover:-translate-y-1 motion-reduce:transition-none"
					style={{ backgroundColor: project.color }}
				>
					<Cover project={project} sizes={large ? '(min-width: 768px) 55vw, 90vw' : '(min-width: 768px) 30vw, 90vw'} />
				</div>
			</div>
			<div className={cn('mt-6 flex flex-col items-start gap-2', large && 'md:col-span-5 md:mt-0')}>
				<h3 className={cn('leading-none font-extrabold tracking-tight', large ? 'text-4xl sm:text-5xl' : 'text-2xl')}>
					{project.title}
				</h3>
				<p className={cn('leading-relaxed', large ? 'text-lg' : 'text-base')}>{project.description}</p>
				{large && <p className="text-dusk text-sm font-semibold">{project.team}</p>}
				<ul className="mt-1 flex flex-wrap gap-2" aria-label="Kategori">
					{project.tags.map((tag) => (
						<li key={tag} className="border-ink/25 rounded-full border bg-white/70 px-3 py-1 text-xs font-medium">
							{tag}
						</li>
					))}
				</ul>
				{large && (
					<span className="bg-ink mt-3 rounded-full px-5 py-2.5 text-sm font-semibold text-white">Baca ceritanya</span>
				)}
			</div>
		</button>
	)
}

function Projects() {
	const [active, setActive] = React.useState<Project | null>(null)

	return (
		<section id="proyek" aria-labelledby="proyek-heading" className="bg-sky pt-20 pb-28">
			<div className="mx-auto max-w-6xl px-6">
				<header className="mb-20 flex items-end justify-between gap-6">
					<div>
						<h2 id="proyek-heading" className="text-5xl font-extrabold tracking-tight sm:text-7xl">
							Yang sudah saya bangun
						</h2>
						<p className="mt-4 max-w-xl text-lg">Klik salah satu untuk melihat masalahnya, peran saya, dan cara kerjanya.</p>
					</div>
					<Chibi pose="laptop" className="w-28 shrink-0 max-sm:hidden lg:w-44" />
				</header>

				<div className="flex flex-col gap-24">
					{PROJECTS.filter((project) => project.featured).map((project, index) => (
						<ProjectCard key={project.title} project={project} large flip={index % 2 === 1} onOpen={setActive} />
					))}
				</div>

				<h3 className="mt-28 mb-12 text-3xl font-extrabold tracking-tight">Proyek lainnya</h3>
				<div className="grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
					{PROJECTS.filter((project) => !project.featured).map((project) => (
						<ProjectCard key={project.title} project={project} onOpen={setActive} />
					))}
				</div>
			</div>
			<ProjectModal project={active} onClose={() => setActive(null)} />
		</section>
	)
}

export { Projects }
