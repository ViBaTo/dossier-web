import Link from 'next/link'
import Image from 'next/image'

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-white py-20 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-emerald-500">
            by VIBATO
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Digitaliza tus fichas tecnicas con{' '}
            <span className="text-emerald-500">Inteligencia Artificial</span>
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-600">
            Sube un PDF tecnico y obten datos estructurados + descripciones
            comerciales en segundos. En 4 idiomas.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <Link
              href="https://app.vibato.io"
              className="rounded-lg bg-[#1e3a5f] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#2a5a8f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1e3a5f]"
            >
              Empieza gratis
            </Link>
            <Link
              href="/demo"
              className="text-sm font-semibold leading-6 text-slate-900 transition-colors hover:text-[#1e3a5f]"
            >
              Solicitar demo <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </div>
        <div className="mt-16 sm:mt-20">
          <div className="mx-auto max-w-5xl overflow-hidden rounded-xl border border-slate-200 shadow-2xl">
            <Image
              src="/dashboard-preview.png"
              alt="Dossier Dashboard - Vista general del catálogo de fichas técnicas"
              width={2048}
              height={1280}
              className="w-full h-auto"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  )
}
