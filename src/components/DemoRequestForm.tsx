'use client'

import { useState, type FormEvent } from 'react'
import { Send } from 'lucide-react'

const sectors = [
  'Iluminacion',
  'Mobiliario',
  'Componentes industriales',
  'Ingenieria',
  'Otro',
]

const productRanges = ['1–50', '51–200', '201–1000', '+1000']

export function DemoRequestForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('sending')

    const formData = new FormData(e.currentTarget)
    const data = Object.fromEntries(formData)

    try {
      const res = await fetch('/api/demo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (res.ok) {
        setStatus('sent')
        e.currentTarget.reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="demo-name" className="block text-sm font-medium text-slate-900">
          Nombre completo <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          id="demo-name"
          name="name"
          required
          className="mt-2 block w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 focus:outline-none"
          placeholder="Tu nombre completo"
        />
      </div>

      <div>
        <label htmlFor="demo-email" className="block text-sm font-medium text-slate-900">
          Email corporativo <span className="text-red-500">*</span>
        </label>
        <input
          type="email"
          id="demo-email"
          name="email"
          required
          className="mt-2 block w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 focus:outline-none"
          placeholder="tu@empresa.com"
        />
      </div>

      <div>
        <label htmlFor="demo-company" className="block text-sm font-medium text-slate-900">
          Empresa <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          id="demo-company"
          name="company"
          required
          className="mt-2 block w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 focus:outline-none"
          placeholder="Nombre de tu empresa"
        />
      </div>

      <div>
        <label htmlFor="demo-role" className="block text-sm font-medium text-slate-900">
          Cargo
        </label>
        <input
          type="text"
          id="demo-role"
          name="role"
          className="mt-2 block w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 focus:outline-none"
          placeholder="Tu cargo en la empresa"
        />
      </div>

      <div>
        <label htmlFor="demo-sector" className="block text-sm font-medium text-slate-900">
          Sector industrial
        </label>
        <select
          id="demo-sector"
          name="sector"
          className="mt-2 block w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 focus:outline-none"
        >
          <option value="">Selecciona un sector</option>
          {sectors.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="demo-products" className="block text-sm font-medium text-slate-900">
          N.&ordm; aproximado de productos
        </label>
        <select
          id="demo-products"
          name="products"
          className="mt-2 block w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 focus:outline-none"
        >
          <option value="">Selecciona un rango</option>
          {productRanges.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="demo-message" className="block text-sm font-medium text-slate-900">
          Mensaje
        </label>
        <textarea
          id="demo-message"
          name="message"
          rows={4}
          className="mt-2 block w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 focus:outline-none resize-none"
          placeholder="Cuentanos sobre tu caso de uso"
        />
      </div>

      <button
        type="submit"
        disabled={status === 'sending'}
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-500 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-600 disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500"
      >
        <Send className="h-4 w-4" aria-hidden="true" />
        {status === 'sending' ? 'Enviando...' : 'Solicitar demo gratuita'}
      </button>

      {status === 'sent' && (
        <p className="text-sm font-medium text-emerald-600">
          Solicitud enviada. Te contactaremos en menos de 24 horas.
        </p>
      )}
      {status === 'error' && (
        <p className="text-sm font-medium text-red-600">
          Error al enviar. Intentalo de nuevo o escribenos a info@vibato.io.
        </p>
      )}
    </form>
  )
}
