import {
  Scan,
  Languages,
  GitPullRequest,
  FileDown,
  Layers,
  Building2,
} from 'lucide-react'

const features = [
  {
    title: 'Extraccion AI inteligente',
    description:
      'Sube un plano tecnico y obten datos estructurados al instante. Sin introduccion manual.',
    icon: Scan,
  },
  {
    title: 'Descripciones en 4 idiomas',
    description:
      'Genera descripciones comerciales en espanol, ingles, frances y aleman automaticamente.',
    icon: Languages,
  },
  {
    title: 'Workflow de revision',
    description:
      'Flujo Borrador, Revision, Aprobado y Publicado con roles y permisos.',
    icon: GitPullRequest,
  },
  {
    title: 'Export PDF con branding',
    description:
      'PDFs profesionales con tu logo, colores corporativos y plantillas personalizadas.',
    icon: FileDown,
  },
  {
    title: 'Procesamiento por lotes',
    description:
      'Sube cientos de PDFs a la vez. Monitoreo en tiempo real del progreso.',
    icon: Layers,
  },
  {
    title: 'Multi-organizacion',
    description:
      'Cada empresa tiene su espacio con esquemas de datos configurables por vertical.',
    icon: Building2,
  },
]

export function FeatureGrid() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <p className="mb-4 text-center text-sm font-semibold uppercase tracking-widest text-emerald-500">
          Funcionalidades
        </p>
        <h2 className="text-center text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Todo lo que necesitas para tu catalogo
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-slate-600">
          Herramientas disenadas para equipos de producto y marketing industrial.
        </p>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-xl border border-slate-200 bg-white p-8 shadow-sm transition-shadow duration-300 hover:shadow-md"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-emerald-50">
                <feature.icon
                  className="h-6 w-6 text-emerald-500"
                  aria-hidden="true"
                />
              </div>
              <h3 className="mt-5 text-lg font-semibold text-slate-900">
                {feature.title}
              </h3>
              <p className="mt-2 text-base leading-7 text-slate-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
