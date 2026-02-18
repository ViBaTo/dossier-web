import type { Metadata } from 'next'
import { Mail, Phone, MapPin, Clock } from 'lucide-react'
import { ContactForm } from '@/components/ContactForm'

export const metadata: Metadata = {
  title: 'Contacto',
  description:
    'Contacta con el equipo de DOSSIER. Consultas, demos y soporte.',
  openGraph: {
    title: 'Contacto — DOSSIER by VIBATO',
    description:
      'Contacta con el equipo de DOSSIER. Consultas, demos y soporte.',
    images: ['/og-image.png'],
    type: 'website',
    siteName: 'DOSSIER by VIBATO',
  },
  twitter: { card: 'summary_large_image' },
}

const contactInfo = [
  { icon: Mail, label: 'Email', value: 'info@vibato.io' },
  { icon: Phone, label: 'Telefono', value: '+34 XXX XXX XXX' },
  { icon: MapPin, label: 'Direccion', value: 'Valencia, Espana' },
  { icon: Clock, label: 'Horario', value: 'Lunes a Viernes, 9:00 – 18:00 CET' },
]

export default function ContactPage() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-emerald-500">
            Contacto
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Hablemos
          </h1>
          <p className="mt-4 text-lg text-slate-600">
            Cuentanos que necesitas y te responderemos lo antes posible.
          </p>
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Form */}
          <div>
            <ContactForm />
          </div>

          {/* Info */}
          <div>
            <div className="space-y-8">
              {contactInfo.map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-50">
                    <item.icon
                      className="h-5 w-5 text-emerald-500"
                      aria-hidden="true"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      {item.label}
                    </p>
                    <p className="mt-1 text-sm text-slate-600">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Map placeholder */}
            <div className="mt-10 flex aspect-video items-center justify-center rounded-xl border border-slate-200 bg-slate-100">
              <p className="text-sm text-slate-400">Mapa</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
