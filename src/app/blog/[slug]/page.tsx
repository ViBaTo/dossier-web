import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { blogPosts } from '@/data/blog'

interface BlogPostPageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params
  const post = blogPosts.find((p) => p.slug === slug)
  if (!post) return {}

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: `${post.title} — DOSSIER by VIBATO`,
      description: post.excerpt,
      images: ['/og-image.png'],
      type: 'article',
      siteName: 'DOSSIER by VIBATO',
    },
    twitter: { card: 'summary_large_image' },
  }
}

const categoryColors: Record<string, string> = {
  AI: 'bg-blue-50 text-blue-700',
  Industria: 'bg-amber-50 text-amber-700',
  Tutoriales: 'bg-purple-50 text-purple-700',
  Producto: 'bg-emerald-50 text-emerald-700',
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params
  const post = blogPosts.find((p) => p.slug === slug)

  if (!post) {
    notFound()
  }

  return (
    <article className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        {/* Image placeholder */}
        <div className="flex aspect-video items-center justify-center rounded-xl bg-slate-100">
          <p className="text-sm text-slate-300">Imagen del articulo</p>
        </div>

        {/* Meta */}
        <div className="mt-8 flex items-center gap-3">
          <span
            className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
              categoryColors[post.category] ?? 'bg-slate-100 text-slate-600'
            }`}
          >
            {post.category}
          </span>
          <span className="text-sm text-slate-400">{post.date}</span>
          <span className="text-sm text-slate-400">
            &middot; {post.readTime} de lectura
          </span>
        </div>

        {/* Title */}
        <h1 className="mt-6 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          {post.title}
        </h1>

        {/* Content */}
        <div className="mt-10 space-y-6">
          {post.content.map((paragraph, i) => (
            <p key={i} className="text-base leading-8 text-slate-600">
              {paragraph}
            </p>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 rounded-xl border border-slate-200 bg-slate-50 p-8 text-center">
          <h3 className="text-xl font-semibold text-slate-900">
            ¿Quieres probarlo?
          </h3>
          <p className="mt-2 text-sm text-slate-600">
            Empieza gratis y transforma tu documentacion tecnica con IA.
          </p>
          <Link
            href="https://app.vibato.io"
            className="mt-6 inline-block rounded-lg bg-[#1e3a5f] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#2a5a8f]"
          >
            Empieza gratis
          </Link>
        </div>

        {/* Back link */}
        <div className="mt-10">
          <Link
            href="/blog"
            className="text-sm font-medium text-[#1e3a5f] transition-colors hover:text-[#2a5a8f]"
          >
            <span aria-hidden="true">&larr;</span> Volver al blog
          </Link>
        </div>
      </div>
    </article>
  )
}
