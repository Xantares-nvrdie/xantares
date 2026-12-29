'use client'

import { VARIANTS } from '@/components/chibi/variants'

/** Halaman sementara untuk memilih desain chibi. Hapus setelah dipilih. */
export default function ChibiPicker() {
	return (
		<main className="min-h-screen bg-[linear-gradient(180deg,#1c1f57,#3b3484_60%,#9a6ab0)] px-6 pt-28 pb-16 text-white">
			<h1 className="mx-auto max-w-6xl text-4xl font-extrabold tracking-tight">Pilih chibi</h1>
			<ul className="mx-auto mt-8 grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
				{VARIANTS.map(({ id, name, note, Figure }) => (
					<li key={id} className="rounded-3xl bg-white/10 p-6">
						<div className="h-80">
							<Figure />
						</div>
						<h2 className="mt-5 text-2xl font-bold">
							{id}. {name}
						</h2>
						<p className="mt-1 text-white/85">{note}</p>
					</li>
				))}
			</ul>
		</main>
	)
}
