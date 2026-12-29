import { AboutSection } from '@/components/about/about-section'
import { Chibi } from '@/components/chibi/chibi'
import { Sleeper, Walker } from '@/components/chibi/mascots'
import { ContactForm } from '@/components/contact/contact-form'
import { Hero } from '@/components/hero/hero'
import { Projects } from '@/components/projects/projects'
import { LINKS } from '@/lib/site'

export default function Home() {
	return (
		<>
			<main>
				<Hero />
				<Projects />
				<AboutSection />

				<section id="kontak" aria-labelledby="kontak-heading" className="bg-dusk py-24 text-white">
					<div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-2">
						<div className="flex flex-col items-start">
							<h2 id="kontak-heading" className="text-5xl font-extrabold tracking-tight sm:text-7xl">
								Mari ngobrol
							</h2>
							<p className="mt-4 max-w-md text-lg leading-relaxed">
								Punya lowongan magang, proyek freelance, atau ajakan kolaborasi? Kirim lewat form ini, atau email ke{' '}
								<a href={LINKS.email} className="font-semibold underline underline-offset-4">
									bintangfajarputra@gmail.com
								</a>
								.
							</p>
							<Chibi pose="mail" className="mt-10 w-40 self-center lg:w-56" />
						</div>
						<ContactForm />
					</div>
				</section>
			</main>

			<footer className="bg-night flex flex-col items-center px-6 pt-14 pb-8 text-center text-white">
				<Sleeper className="w-32" />
				<p className="mt-6 text-sm text-white/80">
					Dibuat dengan Next.js oleh Bintang Fajar Putra Pamungkas.
				</p>
			</footer>
			<Walker />
		</>
	)
}
