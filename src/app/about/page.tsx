import type { Metadata } from 'next'
import Link from 'next/link'
import { Lightbulb, Shield, Sparkles } from 'lucide-react'
import { AnimatedSection } from '@/components/AnimatedSection'

export const metadata: Metadata = {
  title: 'Sobre Nosotros',
  description:
    'VIBATO desarrolla tecnologia AI para automatizar la documentacion tecnica industrial.',
  openGraph: {
    title: 'Sobre Nosotros — DOSSIER by VIBATO',
    description:
      'VIBATO desarrolla tecnologia AI para automatizar la documentacion tecnica industrial.',
    images: ['/og-image.png'],
    type: 'website',
    siteName: 'DOSSIER by VIBATO',
  },
  twitter: { card: 'summary_large_image' },
}

const values = [
  {
    title: 'Innovacion',
    description:
      'Aplicamos lo ultimo en IA (modelos de vision y lenguaje) a problemas reales de la industria.',
    icon: Lightbulb,
  },
  {
    title: 'Seguridad',
    description:
      'Los datos de nuestros clientes son sagrados. Cifrado, RGPD, servidores en la UE.',
    icon: Shield,
  },
  {
    title: 'Simplicidad',
    description:
      'Tecnologia compleja, interfaz simple. Cualquier persona del equipo puede usarlo.',
    icon: Sparkles,
  },
]

const team = [
  { name: 'Vicente Barbera', role: 'CEO & Co-founder' },
  { name: 'Laura Martinez', role: 'CTO' },
  { name: 'Pablo Navarro', role: 'Head of Product' },
  { name: 'Elena Torres', role: 'Head of AI' },
]

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-emerald-500">
              Sobre nosotros
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
              Tecnologia AI para la industria
            </h1>
            <p className="mt-6 text-lg leading-8 text-slate-600">
              VIBATO desarrolla herramientas de inteligencia artificial que automatizan
              procesos documentales para empresas manufactureras.
            </p>
          </div>
        </div>
      </section>

      {/* History */}
      <AnimatedSection>
        <section className="bg-slate-50 py-20 sm:py-28">
          <div className="mx-auto max-w-3xl px-6 lg:px-8">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Nuestra historia
            </h2>
            <div className="mt-6 space-y-4 text-base leading-7 text-slate-600">
              <p>
                VIBATO nace como empresa de tecnologia AI aplicada al sector industrial.
                Desde el principio, nuestra vision ha sido clara: democratizar la
                digitalizacion de documentacion tecnica industrial.
              </p>
              <p>
                DOSSIER es nuestro producto principal, nacido de la necesidad real de
                fabricantes que dedicaban horas a crear fichas tecnicas manualmente.
                Vimos como equipos de producto y marketing perdian tiempo valioso en
                tareas repetitivas que la inteligencia artificial podia resolver.
              </p>
              <p>
                Hoy, DOSSIER ayuda a empresas industriales de toda Europa a transformar
                sus planos tecnicos en fichas de producto profesionales en minutos, no
                en horas.
              </p>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* Values */}
      <AnimatedSection>
        <section className="bg-white py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <h2 className="text-center text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Nuestros valores
            </h2>
            <div className="mt-12 grid gap-8 sm:grid-cols-3">
              {values.map((value) => (
                <div
                  key={value.title}
                  className="rounded-xl border border-slate-200 bg-white p-8 text-center shadow-sm"
                >
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg bg-emerald-50">
                    <value.icon
                      className="h-6 w-6 text-emerald-500"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-slate-900">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-base leading-7 text-slate-600">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* Team */}
      <AnimatedSection>
        <section className="bg-slate-50 py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <h2 className="text-center text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Nuestro equipo
            </h2>
            <div className="mx-auto mt-12 grid max-w-3xl grid-cols-2 gap-8 sm:grid-cols-4">
              {team.map((member) => (
                <div key={member.name} className="text-center">
                  <div
                    className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-slate-200"
                    aria-hidden="true"
                  >
                    <span className="text-lg font-semibold text-slate-500">
                      {member.name
                        .split(' ')
                        .map((n) => n[0])
                        .join('')}
                    </span>
                  </div>
                  <p className="mt-4 text-sm font-semibold text-slate-900">
                    {member.name}
                  </p>
                  <p className="text-sm text-slate-500">{member.role}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* CTA */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-6 text-center lg:px-8">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            ¿Quieres saber mas?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-slate-600">
            Contacta con nosotros o visita{' '}
            <a
              href="https://vibato.io"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#1e3a5f] underline transition-colors hover:text-[#2a5a8f]"
            >
              vibato.io
            </a>{' '}
            para conocer mas sobre la empresa.
          </p>
          <div className="mt-8">
            <Link
              href="/contact"
              className="rounded-lg bg-[#1e3a5f] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#2a5a8f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1e3a5f]"
            >
              Contactar
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
