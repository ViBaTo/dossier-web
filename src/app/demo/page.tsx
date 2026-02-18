import type { Metadata } from 'next'
import { CheckCircle } from 'lucide-react'
import { DemoRequestForm } from '@/components/DemoRequestForm'

export const metadata: Metadata = {
  title: 'Solicitar Demo',
  description:
    'Solicita una demo personalizada de DOSSIER. Te contactamos en 24h.',
  openGraph: {
    title: 'Solicitar Demo — DOSSIER by VIBATO',
    description:
      'Solicita una demo personalizada de DOSSIER. Te contactamos en 24h.',
    images: ['/og-image.png'],
    type: 'website',
    siteName: 'DOSSIER by VIBATO',
  },
  twitter: { card: 'summary_large_image' },
}

const benefits = [
  'Demo personalizada de 30 minutos',
  'Probamos con tus propios PDFs',
  'Sin compromiso ni tarjeta de credito',
  'Configuracion asistida incluida',
]

export default function DemoPage() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-emerald-500">
            Demo
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Solicita una demo gratuita
          </h1>
          <p className="mt-4 text-lg text-slate-600">
            Descubre como DOSSIER puede transformar tu proceso de documentacion
            tecnica.
          </p>
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Form */}
          <div>
            <DemoRequestForm />
          </div>

          {/* Benefits */}
          <div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-8">
              <h3 className="text-lg font-semibold text-slate-900">
                Te contactamos en menos de 24 horas
              </h3>
              <ul className="mt-6 space-y-4">
                {benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3">
                    <CheckCircle
                      className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500"
                      aria-hidden="true"
                    />
                    <span className="text-base text-slate-600">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Calendly placeholder */}
            <div className="mt-8 flex aspect-video items-center justify-center rounded-xl border border-slate-200 bg-slate-100">
              <p className="text-sm text-slate-400">Calendario de reserva</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
