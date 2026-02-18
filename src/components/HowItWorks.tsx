import { Upload, Cpu, FileCheck } from 'lucide-react'

const steps = [
  {
    number: '1',
    title: 'Sube tu PDF',
    description:
      'Arrastra el PDF tecnico de tu producto. Aceptamos planos de fabricacion, dibujos tecnicos y fichas existentes.',
    icon: Upload,
  },
  {
    number: '2',
    title: 'La IA extrae los datos',
    description:
      'Nuestra IA analiza el documento y extrae automaticamente todos los datos tecnicos estructurados.',
    icon: Cpu,
  },
  {
    number: '3',
    title: 'Obten fichas profesionales',
    description:
      'Recibe fichas completas con descripciones comerciales en 4 idiomas, listas para exportar a PDF.',
    icon: FileCheck,
  },
]

export function HowItWorks() {
  return (
    <section className="bg-slate-50 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <p className="mb-4 text-center text-sm font-semibold uppercase tracking-widest text-emerald-500">
          Como funciona
        </p>
        <h2 className="text-center text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          De PDF a ficha tecnica en 3 pasos
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-slate-600">
          Sin configuracion compleja. Sube, revisa y exporta.
        </p>

        <div className="relative mt-16">
          {/* Dotted connector line - desktop only */}
          <div
            className="absolute top-16 left-[16.67%] right-[16.67%] hidden border-t-2 border-dashed border-slate-300 lg:block"
            aria-hidden="true"
          />

          <div className="grid gap-12 lg:grid-cols-3 lg:gap-8">
            {steps.map((step) => (
              <div key={step.number} className="relative text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50">
                  <step.icon className="h-7 w-7 text-emerald-500" aria-hidden="true" />
                </div>
                <span className="mt-4 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#1e3a5f] text-sm font-bold text-white">
                  {step.number}
                </span>
                <h3 className="mt-4 text-xl font-semibold text-slate-900 sm:text-2xl">
                  {step.title}
                </h3>
                <p className="mt-3 text-base leading-7 text-slate-600">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
