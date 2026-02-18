import type { Metadata } from 'next'
import {
  Scan,
  Languages,
  GitPullRequest,
  FileDown,
  Layers,
  BarChart3,
} from 'lucide-react'
import { AnimatedSection } from '@/components/AnimatedSection'
import { CTASection } from '@/components/CTASection'

export const metadata: Metadata = {
  title: 'Funcionalidades',
  description:
    'Extraccion AI, descripciones multi-idioma, workflow de revision, export PDF y mas.',
  openGraph: {
    title: 'Funcionalidades — DOSSIER by VIBATO',
    description:
      'Extraccion AI, descripciones multi-idioma, workflow de revision, export PDF y mas.',
    images: ['/og-image.png'],
    type: 'website',
    siteName: 'DOSSIER by VIBATO',
  },
  twitter: { card: 'summary_large_image' },
}

const features = [
  {
    badge: 'Extraccion AI',
    title: 'Extraccion AI con Claude Vision',
    description:
      'Sube un plano tecnico en PDF y obten datos estructurados al instante.',
    bullets: [
      'Esquemas personalizables por tipo de producto (iluminacion, mobiliario, componentes...)',
      'Re-extraccion si necesitas corregir o actualizar campos',
      'La IA detecta: codigo proyecto, materiales, dimensiones, peso, especificaciones tecnicas y componentes',
    ],
    icon: Scan,
  },
  {
    badge: 'Multi-idioma',
    title: 'Descripciones Comerciales Inteligentes',
    description:
      '4 idiomas: espanol, ingles, frances y aleman.',
    bullets: [
      'Configurable: tono (formal/casual), longitud, enfoque (tecnico/comercial)',
      'Keywords de marca integradas automaticamente',
      'Score de calidad automatico con sugerencias de mejora',
    ],
    icon: Languages,
  },
  {
    badge: 'Workflow',
    title: 'Workflow Colaborativo',
    description:
      'Roles definidos: Administrador, Editor, Revisor.',
    bullets: [
      'Estados claros: Borrador, Revision, Aprobado y Publicado',
      'Actividad en tiempo real: sabe quien hizo que y cuando',
      'Permisos granulares por accion',
    ],
    icon: GitPullRequest,
  },
  {
    badge: 'Export PDF',
    title: 'Export PDF Profesional',
    description:
      'Templates con tu branding: logo, colores corporativos, tipografia.',
    bullets: [
      'Formato A4 optimizado para catalogos',
      'Imagen del producto incluida desde el plano original',
      'Descarga individual o masiva (ZIP)',
    ],
    icon: FileDown,
  },
  {
    badge: 'Batch',
    title: 'Procesamiento por Lotes',
    description:
      'Sube cientos de PDFs a la vez.',
    bullets: [
      'Regenera descripciones en masa para todo el catalogo',
      'Monitoreo en tiempo real del progreso de cada archivo',
      'Ideal para migraciones de catalogo o actualizaciones masivas',
    ],
    icon: Layers,
  },
  {
    badge: 'Dashboard',
    title: 'Dashboard Operativo',
    description:
      'Metricas clave: fichas totales, pendientes, publicadas, coste IA.',
    bullets: [
      'Graficos de tendencia y distribucion por estado',
      'Actividad reciente del equipo',
      'Vista rapida de fichas que requieren atencion',
    ],
    icon: BarChart3,
  },
]

export default function FeaturesPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <p className="mb-4 text-center text-sm font-semibold uppercase tracking-widest text-emerald-500">
            Funcionalidades
          </p>
          <h1 className="text-center text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Todo lo que necesitas para digitalizar tu catalogo
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-slate-600">
            Herramientas disenadas para equipos de producto y marketing industrial.
          </p>
        </div>
      </section>

      {/* Feature sections — alternating layout */}
      {features.map((feature, index) => {
        const isEven = index % 2 === 0
        const bgClass = isEven ? 'bg-slate-50' : 'bg-white'

        return (
          <AnimatedSection key={feature.title}>
            <section className={`${bgClass} py-20 sm:py-28`}>
              <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div
                  className={`grid items-center gap-12 lg:grid-cols-2 lg:gap-16 ${
                    !isEven ? 'lg:[direction:rtl]' : ''
                  }`}
                >
                  {/* Visual placeholder */}
                  <div className={!isEven ? 'lg:[direction:ltr]' : ''}>
                    <div className="flex aspect-video items-center justify-center rounded-xl border border-slate-200 bg-slate-100">
                      <feature.icon
                        className="h-16 w-16 text-slate-300"
                        aria-hidden="true"
                      />
                    </div>
                  </div>

                  {/* Text */}
                  <div className={!isEven ? 'lg:[direction:ltr]' : ''}>
                    <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-emerald-500">
                      {feature.badge}
                    </p>
                    <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                      {feature.title}
                    </h2>
                    <p className="mt-4 text-lg leading-8 text-slate-600">
                      {feature.description}
                    </p>
                    <ul className="mt-6 space-y-3">
                      {feature.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-3 text-base leading-7 text-slate-600"
                        >
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500"
                            aria-hidden="true"
                          />
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </section>
          </AnimatedSection>
        )
      })}

      <CTASection />
    </>
  )
}
