import type { Metadata } from 'next'
import { PricingCards } from '@/components/PricingCards'
import { ComparisonTable } from '@/components/ComparisonTable'
import { FAQAccordion } from '@/components/FAQAccordion'
import { CTASection } from '@/components/CTASection'
import { AnimatedSection } from '@/components/AnimatedSection'

export const metadata: Metadata = {
  title: 'Precios',
  description:
    'Empieza gratis con 2 fichas. Planes de pago desde 259€/mes. Prueba gratis 14 dias. Sin tarjeta de credito.',
  openGraph: {
    title: 'Precios — DOSSIER by VIBATO',
    description:
      'Empieza gratis con 2 fichas. Planes de pago desde 259€/mes. Prueba gratis 14 dias. Sin tarjeta de credito.',
    images: ['/og-image.png'],
    type: 'website',
    siteName: 'DOSSIER by VIBATO',
  },
  twitter: { card: 'summary_large_image' },
}

export default function PricingPage() {
  return (
    <>
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <p className="mb-4 text-center text-sm font-semibold uppercase tracking-widest text-emerald-500">
            Precios
          </p>
          <h1 className="text-center text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Un plan para cada equipo
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-slate-600">
            Empieza gratis. Sin tarjeta de credito. Actualiza cuando lo necesites.
          </p>
          <div className="mt-16">
            <PricingCards />
          </div>
        </div>
      </section>

      <AnimatedSection>
        <section className="bg-slate-50 py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <h2 className="mb-12 text-center text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Comparativa detallada
            </h2>
            <ComparisonTable />
          </div>
        </section>
      </AnimatedSection>

      <AnimatedSection>
        <section className="bg-white py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <h2 className="mb-4 text-center text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Preguntas frecuentes
            </h2>
            <p className="mx-auto mb-12 max-w-2xl text-center text-lg text-slate-600">
              Resolvemos tus dudas sobre planes, seguridad y funcionalidades.
            </p>
            <FAQAccordion />
          </div>
        </section>
      </AnimatedSection>

      <CTASection />
    </>
  )
}
