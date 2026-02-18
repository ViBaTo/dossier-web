import Link from 'next/link'

interface CTASectionProps {
  headline?: string
  subtitle?: string
  buttonText?: string
  buttonHref?: string
}

export function CTASection({
  headline = '¿Listo para automatizar tus fichas tecnicas?',
  subtitle = 'Empieza gratis. Sin tarjeta de credito. Configura en 5 minutos.',
  buttonText = 'Empieza gratis',
  buttonHref = 'https://app.vibato.io',
}: CTASectionProps) {
  return (
    <section className="bg-[#1e3a5f] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 text-center lg:px-8">
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          {headline}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-300">
          {subtitle}
        </p>
        <div className="mt-10">
          <Link
            href={buttonHref}
            className="rounded-lg bg-emerald-500 px-8 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
          >
            {buttonText}
          </Link>
        </div>
      </div>
    </section>
  )
}
