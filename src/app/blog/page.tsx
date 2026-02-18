import type { Metadata } from 'next'
import { blogPosts } from '@/data/blog'
import { BlogCard } from '@/components/BlogCard'

export const metadata: Metadata = {
  title: 'Blog',
  description:
    'Articulos sobre IA aplicada a la industria, fichas tecnicas y documentacion de producto.',
  openGraph: {
    title: 'Blog — DOSSIER by VIBATO',
    description:
      'Articulos sobre IA aplicada a la industria, fichas tecnicas y documentacion de producto.',
    images: ['/og-image.png'],
    type: 'website',
    siteName: 'DOSSIER by VIBATO',
  },
  twitter: { card: 'summary_large_image' },
}

export default function BlogPage() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-emerald-500">
            Blog
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Recursos y novedades
          </h1>
          <p className="mt-4 text-lg text-slate-600">
            Articulos sobre IA aplicada a la industria, fichas tecnicas y
            documentacion de producto.
          </p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      </div>
    </section>
  )
}
