import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Politica de Privacidad',
  description:
    'Politica de privacidad y tratamiento de datos de DOSSIER.',
  openGraph: {
    title: 'Politica de Privacidad — DOSSIER by VIBATO',
    description:
      'Politica de privacidad y tratamiento de datos de DOSSIER.',
    images: ['/og-image.png'],
    type: 'website',
    siteName: 'DOSSIER by VIBATO',
  },
  twitter: { card: 'summary_large_image' },
}

export default function PrivacyPage() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Politica de Privacidad
        </h1>
        <p className="mt-4 text-sm text-slate-500">
          Ultima actualizacion: 15 de febrero de 2026
        </p>

        <div className="mt-10 space-y-8 text-base leading-7 text-slate-600">
          <section>
            <h2 className="text-xl font-semibold text-slate-900">
              1. Responsable del tratamiento
            </h2>
            <p className="mt-3">
              VIBATO (en adelante, &ldquo;la Empresa&rdquo;), con domicilio en Valencia,
              Espana, es responsable del tratamiento de los datos personales
              recogidos a traves de DOSSIER, un servicio de VIBATO accesible
              desde vibato.io.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-900">
              2. Datos que recopilamos
            </h2>
            <p className="mt-3">Recopilamos los siguientes tipos de datos:</p>
            <ul className="mt-3 list-disc space-y-2 pl-6">
              <li>
                <strong>Datos de registro:</strong> nombre, email corporativo,
                empresa, cargo.
              </li>
              <li>
                <strong>Datos de uso:</strong> documentos subidos, fichas
                generadas, actividad en la plataforma.
              </li>
              <li>
                <strong>Datos tecnicos:</strong> direccion IP, tipo de
                navegador, sistema operativo, cookies.
              </li>
              <li>
                <strong>Datos de facturacion:</strong> informacion de pago
                procesada a traves de proveedores seguros.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-900">
              3. Finalidad del tratamiento
            </h2>
            <p className="mt-3">
              Los datos se utilizan para prestar el servicio DOSSIER, gestionar
              la cuenta del usuario, procesar pagos, enviar comunicaciones
              relacionadas con el servicio, mejorar la plataforma y cumplir con
              obligaciones legales.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-900">
              4. Base legal
            </h2>
            <p className="mt-3">
              El tratamiento se basa en la ejecucion de un contrato (prestacion
              del servicio), el consentimiento del usuario (para comunicaciones
              comerciales), el interes legitimo (mejora del servicio) y el
              cumplimiento de obligaciones legales.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-900">
              5. Destinatarios
            </h2>
            <p className="mt-3">
              Los datos pueden compartirse con proveedores de servicios que
              actuan como encargados del tratamiento (hosting, procesamiento de
              pagos, servicios de email). No vendemos datos personales a
              terceros.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-900">
              6. Transferencias internacionales
            </h2>
            <p className="mt-3">
              Los datos se almacenan en servidores ubicados en la Union Europea.
              En caso de transferencias fuera del EEE, se garantizan las
              salvaguardas adecuadas conforme al RGPD (clausulas contractuales
              tipo, decisiones de adecuacion).
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-900">
              7. Derechos del usuario
            </h2>
            <p className="mt-3">
              El usuario puede ejercer sus derechos de acceso, rectificacion,
              supresion, limitacion, portabilidad y oposicion enviando un email a{' '}
              <a
                href="mailto:info@vibato.io"
                className="font-medium text-[#1e3a5f] underline"
              >
                info@vibato.io
              </a>
              . Tambien tiene derecho a presentar una reclamacion ante la Agencia
              Espanola de Proteccion de Datos (AEPD).
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-900">8. Cookies</h2>
            <p className="mt-3">
              Utilizamos cookies estrictamente necesarias para el funcionamiento
              del servicio y cookies analiticas para mejorar la experiencia del
              usuario. El usuario puede gestionar sus preferencias de cookies en
              cualquier momento.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-900">
              9. Cambios en esta politica
            </h2>
            <p className="mt-3">
              Nos reservamos el derecho de modificar esta politica de privacidad.
              Cualquier cambio se notificara a traves de la plataforma o por
              email. La fecha de ultima actualizacion se indica al inicio de
              este documento.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-900">
              10. Contacto
            </h2>
            <p className="mt-3">
              Para cualquier consulta relacionada con la privacidad de tus datos,
              contacta con nosotros en{' '}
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
