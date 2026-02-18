import { Check, X } from 'lucide-react'

interface Row {
  feature: string
  free: string | boolean
  starter: string | boolean
  professional: string | boolean
  enterprise: string | boolean
}

const rows: Row[] = [
  { feature: 'Fichas/mes', free: '2', starter: '50', professional: '500', enterprise: 'Ilimitadas' },
  { feature: 'Usuarios', free: '1', starter: '3', professional: '10', enterprise: 'Ilimitados' },
  { feature: 'Templates PDF', free: '1', starter: '1', professional: '5', enterprise: 'Ilimitados' },
  { feature: 'Idiomas', free: '2', starter: '2', professional: '4', enterprise: '4 + custom' },
  { feature: 'Agente de IA integrado', free: false, starter: true, professional: true, enterprise: true },
  { feature: 'Batch processing', free: false, starter: false, professional: true, enterprise: true },
  { feature: 'Custom schemas', free: false, starter: false, professional: true, enterprise: true },
  { feature: 'API access', free: false, starter: false, professional: false, enterprise: true },
  { feature: 'Soporte', free: 'Email', starter: 'Email', professional: 'Prioritario', enterprise: 'Dedicado' },
  { feature: 'Branding custom', free: false, starter: 'Basico', professional: 'Completo', enterprise: 'White-label' },
]

function CellValue({ value }: { value: string | boolean }) {
  if (typeof value === 'boolean') {
    return value ? (
      <Check className="mx-auto h-5 w-5 text-emerald-500" aria-label="Incluido" />
    ) : (
      <X className="mx-auto h-5 w-5 text-slate-300" aria-label="No incluido" />
    )
  }
  return <span>{value}</span>
}

export function ComparisonTable() {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-slate-200">
            <th className="py-4 pr-4 text-left font-semibold text-slate-900">
              Funcionalidad
            </th>
            <th className="px-4 py-4 text-center font-semibold text-slate-900">
              Free
            </th>
            <th className="px-4 py-4 text-center font-semibold text-slate-900">
              Starter
            </th>
            <th className="px-4 py-4 text-center font-semibold text-emerald-600">
              Professional
            </th>
            <th className="px-4 py-4 text-center font-semibold text-slate-900">
              Enterprise
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.feature} className="border-b border-slate-100">
              <td className="py-4 pr-4 text-slate-600">{row.feature}</td>
              <td className="px-4 py-4 text-center text-slate-600">
                <CellValue value={row.free} />
              </td>
              <td className="px-4 py-4 text-center text-slate-600">
                <CellValue value={row.starter} />
              </td>
              <td className="px-4 py-4 text-center text-slate-600">
                <CellValue value={row.professional} />
              </td>
              <td className="px-4 py-4 text-center text-slate-600">
                <CellValue value={row.enterprise} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
