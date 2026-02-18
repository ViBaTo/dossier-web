import Link from 'next/link'
import type { BlogPost } from '@/data/blog'

interface BlogCardProps {
  post: BlogPost
}

const categoryColors: Record<string, string> = {
  AI: 'bg-blue-50 text-blue-700',
  Industria: 'bg-amber-50 text-amber-700',
  Tutoriales: 'bg-purple-50 text-purple-700',
  Producto: 'bg-emerald-50 text-emerald-700',
}

export function BlogCard({ post }: BlogCardProps) {
  return (
    <article className="group rounded-xl border border-slate-200 bg-white shadow-sm transition-shadow duration-300 hover:shadow-md">
      {/* Image placeholder */}
      <div className="flex aspect-video items-center justify-center rounded-t-xl bg-slate-100">
        <p className="text-sm text-slate-300">Imagen del articulo</p>
      </div>

      <div className="p-6">
        <div className="flex items-center gap-3">
          <span
            className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
              categoryColors[post.category] ?? 'bg-slate-100 text-slate-600'
            }`}
          >
            {post.category}
          </span>
          <span className="text-xs text-slate-400">{post.date}</span>
          <span className="text-xs text-slate-400">&middot; {post.readTime}</span>
        </div>

        <Link href={`/blog/${post.slug}`}>
          <h3 className="mt-3 text-lg font-semibold text-slate-900 transition-colors group-hover:text-[#1e3a5f]">
            {post.title}
          </h3>
        </Link>

        <p className="mt-2 text-sm leading-6 text-slate-600 line-clamp-3">
          {post.excerpt}
        </p>

        <Link
          href={`/blog/${post.slug}`}
          className="mt-4 inline-block text-sm font-semibold text-[#1e3a5f] transition-colors hover:text-[#2a5a8f]"
        >
          Leer mas <span aria-hidden="true">&rarr;</span>
        </Link>
      </div>
    </article>
  )
}
