'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

interface FAQItem {
  question: string
  answer: string
}

const faqs: FAQItem[] = [
  {
    question: '¿Puedo cambiar de plan en cualquier momento?',
    answer:
      'Si, puedes actualizar o reducir tu plan en cualquier momento desde la configuracion de tu cuenta. Los cambios se aplican en el siguiente ciclo de facturacion.',
  },
  {
    question: '¿Hay periodo de prueba gratuito?',
    answer:
      'Si, todos los planes incluyen 14 dias de prueba gratuita con todas las funcionalidades del plan Professional.',
  },
  {
    question: '¿Que pasa si supero el limite de fichas?',
    answer:
      'Te notificaremos al alcanzar el 80% de tu limite. Puedes actualizar tu plan o comprar fichas adicionales a 0,50€/ficha.',
  },
  {
    question: '¿Los datos estan seguros?',
    answer:
      'Absolutamente. Usamos cifrado AES-256 en reposo y TLS 1.3 en transito. Los datos se almacenan en servidores de la UE y cumplimos con el RGPD.',
  },
  {
    question: '¿Puedo cancelar en cualquier momento?',
    answer:
      'Si, sin permanencia ni penalizaciones. Tus datos se conservan 30 dias tras la cancelacion por si cambias de opinion.',
  },
  {
    question: '¿Que formatos de PDF soportais?',
    answer:
      'Aceptamos cualquier PDF, incluyendo planos tecnicos escaneados, dibujos CAD exportados a PDF y fichas tecnicas existentes.',
  },
  {
    question: '¿En que idiomas genera descripciones?',
    answer:
      'Actualmente soportamos espanol, ingles, frances y aleman. En el plan Enterprise se pueden anadir idiomas adicionales bajo demanda.',
  },
  {
    question: '¿Necesito conocimientos tecnicos?',
    answer:
      'No. DOSSIER esta disenado para perfiles tecnico-comerciales. Sube un PDF, revisa los datos extraidos y exporta. Asi de simple.',
  },
]

export function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <div className="mx-auto max-w-3xl divide-y divide-slate-200">
      {faqs.map((faq, index) => (
        <div key={index} className="py-6">
          <button
            type="button"
            className="flex w-full items-center justify-between text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500"
            onClick={() => setOpenIndex(openIndex === index ? null : index)}
            aria-expanded={openIndex === index}
          >
            <span className="text-base font-semibold text-slate-900">
              {faq.question}
            </span>
            <ChevronDown
              className={`ml-4 h-5 w-5 shrink-0 text-slate-400 transition-transform duration-200 ${
                openIndex === index ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>
          <div
            className={`overflow-hidden transition-all duration-300 ${
              openIndex === index ? 'mt-4 max-h-96 opacity-100' : 'max-h-0 opacity-0'
            }`}
          >
            <p className="text-base leading-7 text-slate-600">{faq.answer}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
