import Link from 'next/link'

const productLinks = [
  { href: '/features', label: 'Funcionalidades' },
  { href: '/pricing', label: 'Precios' },
  { href: '/demo', label: 'Solicitar demo' },
  { href: '/blog', label: 'Blog' },
]

const companyLinks = [
  { href: '/about', label: 'Sobre nosotros' },
  { href: '/contact', label: 'Contacto' },
  { href: 'https://vibato.io', label: 'VIBATO', external: true },
]

const legalLinks = [
  { href: '/legal/privacy', label: 'Privacidad' },
  { href: '/legal/terms', label: 'Terminos' },
]

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white" aria-label="Pie de pagina">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <span className="text-lg font-bold tracking-tight text-slate-900">
                DOSSIER
              </span>
              <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-slate-500">
                by VIBATO
              </span>
            </Link>
            <p className="mt-4 text-sm leading-6 text-slate-500">
              Digitaliza tus fichas tecnicas de producto con inteligencia artificial.
            </p>
          </div>

          {/* Product */}
          <div>
            <h3 className="text-sm font-semibold text-slate-900">Producto</h3>
            <ul className="mt-4 space-y-3">
              {productLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-500 transition-colors hover:text-slate-900"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-semibold text-slate-900">Empresa</h3>
            <ul className="mt-4 space-y-3">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  {'external' in link && link.external ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-slate-500 transition-colors hover:text-slate-900"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link
                      href={link.href}
                      className="text-sm text-slate-500 transition-colors hover:text-slate-900"
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-sm font-semibold text-slate-900">Legal</h3>
            <ul className="mt-4 space-y-3">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-500 transition-colors hover:text-slate-900"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-slate-200 pt-8">
          <p className="text-center text-sm text-slate-400">
            DOSSIER es un producto de VIBATO &middot;{' '}
            <a
              href="https://vibato.io"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-slate-600"
            >
              vibato.io
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
