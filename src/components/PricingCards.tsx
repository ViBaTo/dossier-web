'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Check } from 'lucide-react'

interface Plan {
  name: string
  monthlyPrice: number | null
  description: string
  features: string[]
  cta: string
  ctaHref: string
  highlighted: boolean
}

const plans: Plan[] = [
  {
    name: 'Free',
    monthlyPrice: 0,
    description: 'Para probar DOSSIER sin compromiso. Crea tu cuenta en segundos.',
    features: [
      '2 fichas gratis',
      '1 usuario',
      '1 template PDF',
      '2 idiomas',
      'Soporte por email',
    ],
    cta: 'Crear cuenta gratis',
    ctaHref: 'https://app.vibato.io',
    highlighted: false,
  },
  {
    name: 'Starter',
    monthlyPrice: 259,
    description: 'Para equipos pequenos que empiezan a digitalizar su catalogo.',
    features: [
      '50 fichas/mes',
      '3 usuarios',
      '1 template PDF',
      '2 idiomas',
      'Agente de IA integrado',
      'Soporte por email',
      'Branding basico',
    ],
    cta: 'Empieza gratis',
    ctaHref: 'https://app.vibato.io',
    highlighted: false,
  },
  {
    name: 'Professional',
    monthlyPrice: 559,
    description: 'Para empresas con catalogos medianos y equipos colaborativos.',
    features: [
      '500 fichas/mes',
      '10 usuarios',
      '5 templates PDF',
      '4 idiomas',
      'Agente de IA integrado',
      'Batch processing',
      'Custom schemas',
      'Soporte prioritario',
      'Branding completo',
    ],
    cta: 'Comenzar prueba',
    ctaHref: 'https://app.vibato.io',
    highlighted: true,
  },
  {
    name: 'Enterprise',
    monthlyPrice: null,
    description: 'Para grandes fabricantes con necesidades a medida.',
    features: [
      'Fichas ilimitadas',
      'Usuarios ilimitados',
      'Templates ilimitados',
      '4 idiomas + custom',
      'Batch processing',
      'Custom schemas',
      'API access',
      'Soporte dedicado',
      'White-label',
    ],
    cta: 'Contactar ventas',
    ctaHref: '/contact',
    highlighted: false,
  },
]

export function PricingCards() {
  const [annual, setAnnual] = useState(false)

  function getPrice(plan: Plan) {
    if (plan.monthlyPrice === null) return null
    if (annual) {
      return Math.round(plan.monthlyPrice * 0.8)
    }
    return plan.monthlyPrice
  }

  return (
    <div>
      {/* Toggle */}
      <div className="flex items-center justify-center gap-3">
        <span
          className={`text-sm font-medium ${!annual ? 'text-slate-900' : 'text-slate-500'}`}
        >
          Mensual
        </span>
        <button
          type="button"
          role="switch"
          aria-checked={annual}
          aria-label="Alternar entre facturacion mensual y anual"
          onClick={() => setAnnual(!annual)}
          className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 ${
            annual ? 'bg-emerald-500' : 'bg-slate-200'
          }`}
        >
          <span
            className={`pointer-events-none inline-block h-5 w-5 rounded-full bg-white shadow-sm ring-0 transition-transform duration-200 ${
              annual ? 'translate-x-5' : 'translate-x-0'
            }`}
          />
        </button>
        <span
          className={`text-sm font-medium ${annual ? 'text-slate-900' : 'text-slate-500'}`}
        >
          Anual{' '}
          <span className="text-xs font-semibold text-emerald-500">-20%</span>
        </span>
      </div>

      {/* Cards */}
      <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {plans.map((plan) => {
          const price = getPrice(plan)
          return (
            <div
              key={plan.name}
              className={`relative rounded-2xl border p-8 ${
                plan.highlighted
                  ? 'border-emerald-500 shadow-lg ring-1 ring-emerald-500'
                  : 'border-slate-200 shadow-sm'
              }`}
            >
              {plan.highlighted && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-emerald-500 px-4 py-1 text-xs font-semibold text-white">
                  Mas popular
                </span>
              )}
              <h3 className="text-lg font-semibold text-slate-900">{plan.name}</h3>
              <p className="mt-2 text-sm text-slate-500">{plan.description}</p>
              <div className="mt-6">
                {price === null ? (
                  <span className="text-4xl font-bold tracking-tight text-slate-900">
                    A medida
                  </span>
                ) : price === 0 ? (
                  <span className="text-4xl font-bold tracking-tight text-slate-900">
                    Gratis
                  </span>
                ) : (
                  <>
                    <span className="text-4xl font-bold tracking-tight text-slate-900">
                      {price}&euro;
                    </span>
                    <span className="text-sm text-slate-500">/mes</span>
                    {annual && (
                      <p className="mt-1 text-xs text-slate-400">
                        Facturado anualmente ({price * 12}&euro;/ano)
                      </p>
                    )}
                  </>
                )}
              </div>
              <ul className="mt-8 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm text-slate-600">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Link
                href={plan.ctaHref}
                className={`mt-8 block w-full rounded-lg px-4 py-3 text-center text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${
                  plan.highlighted
                    ? 'bg-emerald-500 text-white hover:bg-emerald-600 focus-visible:outline-emerald-500'
                    : 'bg-[#1e3a5f] text-white hover:bg-[#2a5a8f] focus-visible:outline-[#1e3a5f]'
                }`}
              >
                {plan.cta}
              </Link>
            </div>
          )
        })}
      </div>
    </div>
  )
}
