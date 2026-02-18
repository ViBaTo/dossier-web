import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Terminos de Servicio',
  description: 'Terminos y condiciones de uso de DOSSIER.',
  openGraph: {
    title: 'Terminos de Servicio — DOSSIER by VIBATO',
    description: 'Terminos y condiciones de uso de DOSSIER.',
    images: ['/og-image.png'],
    type: 'website',
    siteName: 'DOSSIER by VIBATO',
  },
  twitter: { card: 'summary_large_image' },
}

export default function TermsPage() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Terminos de Servicio
        </h1>
        <p className="mt-4 text-sm text-slate-500">
          Ultima actualizacion: 15 de febrero de 2026
        </p>

        <div className="mt-10 space-y-8 text-base leading-7 text-slate-600">
          <section>
            <h2 className="text-xl font-semibold text-slate-900">
              1. Definiciones
            </h2>
            <p className="mt-3">
              &ldquo;DOSSIER&rdquo; se refiere a la plataforma SaaS de
              digitalizacion de fichas tecnicas desarrollada y operada por VIBATO.
              &ldquo;Usuario&rdquo; se refiere a cualquier persona o entidad que
              accede o utiliza el servicio. &ldquo;Contenido&rdquo; se refiere a
              los documentos, datos y materiales subidos por el usuario a la
              plataforma.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-900">
              2. Descripcion del servicio
            </h2>
            <p className="mt-3">
              DOSSIER es una plataforma que permite a empresas industriales
              digitalizar fichas tecnicas de producto mediante inteligencia
              artificial. El servicio incluye extraccion automatica de datos de
              documentos PDF, generacion de descripciones comerciales en
              multiples idiomas, gestion de fichas tecnicas y exportacion en
              formato PDF.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-900">
              3. Registro y cuenta
            </h2>
            <p className="mt-3">
              Para acceder al servicio, el usuario debe crear una cuenta
              proporcionando informacion veraz y actualizada. El usuario es
              responsable de mantener la confidencialidad de sus credenciales de
              acceso y de todas las actividades realizadas bajo su cuenta.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-900">
              4. Uso aceptable
            </h2>
            <p className="mt-3">
              El usuario se compromete a utilizar DOSSIER unicamente para fines
              legitimos y conforme a estos terminos. Queda prohibido: usar el
              servicio para actividades ilegales, intentar acceder a datos de
              otros usuarios, realizar ingenieria inversa del software, o enviar
              contenido malicioso a traves de la plataforma.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-900">
              5. Propiedad intelectual
            </h2>
            <p className="mt-3">
              El usuario mantiene la propiedad de todo el contenido que sube a
              DOSSIER. VIBATO mantiene la propiedad intelectual sobre la
              plataforma, incluyendo software, diseno, marca y documentacion.
              El usuario concede a VIBATO una licencia limitada para procesar su
              contenido con el fin de prestar el servicio.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-900">
              6. Limitacion de responsabilidad
            </h2>
            <p className="mt-3">
              VIBATO no sera responsable de danos indirectos, incidentales o
              consecuentes derivados del uso del servicio. La responsabilidad
              total de VIBATO se limita al importe pagado por el usuario en los
              12 meses anteriores al evento que genero la reclamacion. El
              servicio se proporciona &ldquo;tal cual&rdquo; sin garantias
              implicitas de comerciabilidad o adecuacion a un fin particular.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-900">
              7. Cancelacion
            </h2>
            <p className="mt-3">
              El usuario puede cancelar su cuenta en cualquier momento desde la
              configuracion de la plataforma. No hay permanencia ni
              penalizaciones. Los datos del usuario se conservan durante 30 dias
              tras la cancelacion, periodo en el que se puede solicitar la
              reactivacion de la cuenta. Pasado este plazo, los datos se
              eliminan permanentemente.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-900">
              8. Ley aplicable
            </h2>
            <p className="mt-3">
              Estos terminos se rigen por la legislacion espanola. Para la
              resolucion de cualquier controversia, las partes se someten a los
              juzgados y tribunales de Valencia, Espana, salvo que la normativa
              de proteccion al consumidor establezca un fuero distinto.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-900">
              9. Contacto
            </h2>
            <p className="mt-3">
              Para cualquier consulta sobre estos terminos, contacta con nosotros
              en{' '}
              <a
                href="mailto:info@vibato.io"
                className="font-medium text-[#1e3a5f] underline"
              >
                info@vibato.io
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </section>
  )
}
