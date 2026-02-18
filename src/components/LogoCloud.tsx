export function LogoCloud() {
  const logos = Array.from({ length: 6 }, (_, i) => i + 1)

  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <p className="text-center text-sm font-semibold uppercase tracking-widest text-slate-400">
          Empresas que confian en DOSSIER
        </p>
        <div className="mx-auto mt-10 grid max-w-4xl grid-cols-3 items-center gap-x-8 gap-y-10 sm:grid-cols-6">
          {logos.map((i) => (
            <div
              key={i}
              className="flex h-12 items-center justify-center rounded-md bg-slate-100 opacity-40 grayscale transition-all hover:opacity-100 hover:grayscale-0"
            >
              <span className="text-xs font-medium text-slate-400">Logo {i}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
