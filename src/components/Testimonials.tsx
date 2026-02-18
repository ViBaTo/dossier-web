const testimonials = [
  {
    quote:
      'Pasamos de dedicar 2 personas a tiempo completo a las fichas tecnicas a generar todo el catalogo en una tarde. DOSSIER ha transformado nuestro departamento.',
    name: 'Carlos Mendoza',
    role: 'Director de Producto',
    company: 'Lumina Industrial',
  },
  {
    quote:
      'La calidad de las descripciones generadas por la IA es impresionante. Las usamos directamente en nuestro catalogo sin apenas edicion.',
    name: 'Maria Fernandez',
    role: 'Responsable de Marketing',
    company: 'MetalCraft Solutions',
  },
  {
    quote:
      'Implementamos DOSSIER en 3 dias. La extraccion automatica de datos de los planos nos ahorra mas de 40 horas al mes.',
    name: 'Javier Ruiz',
    role: 'CEO',
    company: 'DesignTech Manufacturing',
  },
]

export function Testimonials() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <p className="mb-4 text-center text-sm font-semibold uppercase tracking-widest text-emerald-500">
          Testimonios
        </p>
        <h2 className="text-center text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Lo que dicen nuestros clientes
        </h2>

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="rounded-xl border border-slate-200 bg-white p-8 shadow-sm"
            >
              <blockquote className="text-base leading-7 text-slate-600">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <div className="mt-6 flex items-center gap-4">
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-200"
                  aria-hidden="true"
                >
                  <span className="text-sm font-semibold text-slate-500">
                    {t.name
                      .split(' ')
                      .map((n) => n[0])
                      .join('')}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">{t.name}</p>
                  <p className="text-sm text-slate-500">
                    {t.role}, {t.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
