'use client'

import { useActionState } from 'react'
import { IconSend } from '@tabler/icons-react'

import { sendMessage, type ContactState } from './send-message'

const inputClass =
	'w-full rounded-xl border-2 border-ink/20 bg-white px-4 py-3 text-base text-ink placeholder:text-ink/50 focus:border-dusk focus:outline-2 focus:outline-dusk'

function ContactForm() {
	const [state, action, pending] = useActionState<ContactState, FormData>(sendMessage, null)

	return (
		<form
			action={action}
			className="space-y-4 rounded-3xl border-[3px] border-ink bg-white p-6 text-ink shadow-[8px_8px_0_var(--color-ink)] sm:p-8"
		>
			<div className="grid gap-4 sm:grid-cols-2">
				<label className="space-y-2 text-sm font-semibold">
					Nama
					<input
						name="name"
						required
						maxLength={100}
						autoComplete="name"
						defaultValue={state?.fields?.name}
						placeholder="Nama kamu"
						className={inputClass}
					/>
				</label>
				<label className="space-y-2 text-sm font-semibold">
					Email
					<input
						name="email"
						type="email"
						required
						maxLength={200}
						autoComplete="email"
						defaultValue={state?.fields?.email}
						placeholder="kamu@perusahaan.com"
						className={inputClass}
					/>
				</label>
			</div>

			<label className="block space-y-2 text-sm font-semibold">
				Pesan
				<textarea
					name="message"
					required
					minLength={10}
					maxLength={2000}
					rows={5}
					defaultValue={state?.fields?.message}
					placeholder="Ceritakan singkat soal peluang atau kolaborasinya..."
					className={`${inputClass} resize-y`}
				/>
			</label>

			{/* Honeypot: disembunyikan dari manusia & screen reader, bot biasanya mengisinya. */}
			<input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

			<div className="flex flex-wrap items-center gap-4">
				<button
					type="submit"
					disabled={pending}
					className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-sun px-6 py-3.5 font-bold disabled:opacity-60"
				>
					<IconSend className="size-5" aria-hidden="true" />
					{pending ? 'Mengirim...' : 'Kirim pesan'}
				</button>
				{state && (
					<p role="status" className={state.ok ? 'font-semibold text-green-800' : 'font-semibold text-red-700'}>
						{state.message}
					</p>
				)}
			</div>
		</form>
	)
}

export { ContactForm }
