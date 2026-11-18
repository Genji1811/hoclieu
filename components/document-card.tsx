import Link from 'next/link'
import { ArrowRight, Clock, Star } from 'lucide-react'
import type { Document } from '@/lib/data'

const matchStyles: Record<string, string> = {
  'Giáo trình': 'bg-emerald-50 text-emerald-700',
  'Bài thực hành': 'bg-sky-50 text-sky-700',
  Video: 'bg-sky-50 text-sky-700',
}

export function DocumentCard({ doc }: { doc: Document }) {
  return (
    <article className="flex flex-col rounded-xl border border-border bg-white p-4 shadow-xs">
      <div className="flex items-center justify-between gap-2">
        <span className="rounded-md bg-secondary px-2 py-0.5 text-[11px] font-medium text-secondary-foreground">
          {doc.format}
        </span>
        <span
          className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${matchStyles[doc.format] ?? 'bg-emerald-50 text-emerald-700'}`}
        >
          {doc.match}% phù hợp
        </span>
      </div>
      <h3 className="mt-3 text-base font-semibold text-balance text-foreground">{doc.title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{doc.summary}</p>
      <div className="mt-3 flex items-center justify-between border-t border-border pt-3 text-xs">
        <span className="flex items-center gap-1 font-semibold text-foreground">
          <Star className="size-4 fill-amber-400 text-amber-400" aria-hidden="true" />
          <span className="sr-only">Đánh giá</span>
          {doc.rating}
        </span>
        <span className="flex items-center gap-1 text-muted-foreground">
          <Clock className="size-3.5" aria-hidden="true" />
          {doc.duration}
        </span>
      </div>
      <Link
        href={`/documents/${doc.id}`}
        className="mt-4 flex h-10 items-center justify-center gap-2 rounded-lg bg-slate-900 text-sm font-semibold text-white hover:bg-slate-800"
      >
        Xem chi tiết
        <span className="sr-only">: {doc.title}</span>
        <ArrowRight className="size-4" aria-hidden="true" />
      </Link>
    </article>
  )
}
