import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, Check, ChevronRight, Clock, NotebookText, Star } from 'lucide-react'
import { SiteFooter, SiteHeader } from '@/components/site-header'
import { documents, getDocument } from '@/lib/data'
import { getLessons } from '@/lib/lessons'

export function generateStaticParams() {
  return documents.map((doc) => ({ id: doc.id }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>
}): Promise<Metadata> {
  const doc = getDocument((await params).id)
  return { title: doc ? `${doc.title} · Tìm Học` : 'Tìm Học', description: doc?.summary }
}

export default async function DocumentPage({ params }: { params: Promise<{ id: string }> }) {
  const doc = getDocument((await params).id)
  if (!doc) notFound()
  const lessons = getLessons(doc.id)

  return (
    <>
      <SiteHeader pageLabel="Chi tiết tài liệu" />
      <main className="mx-auto max-w-3xl px-4 pt-8 sm:px-6">
        <Link
          href={`/search?q=${doc.courseCode}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700 hover:text-foreground"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Quay lại kết quả
        </Link>

        <article className="mt-5 rounded-2xl border border-border bg-white p-6 shadow-sm sm:p-7">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <div className="flex flex-wrap gap-2 text-[11px] font-semibold">
                <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-emerald-700">
                  {doc.courseCode} · {doc.courseName}
                </span>
                <span className="rounded-full bg-secondary px-2.5 py-1 text-secondary-foreground">
                  {doc.format}
                </span>
              </div>
              <h1 className="mt-3 text-2xl font-bold text-balance text-slate-900 sm:text-[1.75rem]">
                {doc.title}
              </h1>
              <div className="mt-3 flex flex-wrap items-center gap-4 text-sm">
                <span className="flex items-center gap-1 text-muted-foreground">
                  <Star className="size-4 fill-amber-400 text-amber-400" aria-hidden="true" />
                  <span className="font-semibold text-foreground">{doc.rating}</span>(
                  {doc.reviews.length} đánh giá)
                </span>
                <span className="flex items-center gap-1 text-muted-foreground">
                  <Clock className="size-4" aria-hidden="true" />
                  {doc.duration}
                </span>
                <span className="font-semibold text-emerald-700">{doc.match}% phù hợp</span>
              </div>
            </div>
            <Link
              href={`/journal/new?keyword=${encodeURIComponent(doc.title)}`}
              className="flex h-10 shrink-0 items-center gap-2 self-start rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
            >
              <NotebookText className="size-4" aria-hidden="true" />
              Ghi chú tài liệu
            </Link>
          </div>

          <div className="mt-6 grid gap-6 border-t border-border pt-6 md:grid-cols-[1fr_15rem]">
            <div>
              <h2 className="text-base font-semibold text-slate-900">Tóm tắt nội dung</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{doc.summary}</p>
              <h2 className="mt-6 text-base font-semibold text-slate-900">Mục tiêu học tập</h2>
              <ul className="mt-3 flex flex-col gap-3">
                {doc.objectives.map((objective) => (
                  <li key={objective} className="flex items-center gap-3 text-sm text-slate-700">
                    <span className="flex size-5 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                      <Check className="size-3" aria-hidden="true" />
                    </span>
                    {objective}
                  </li>
                ))}
              </ul>
            </div>
            <aside className="rounded-xl bg-secondary p-4">
              <h2 className="text-base font-semibold text-slate-900">Kiến thức cần có</h2>
              <ul className="mt-3 flex flex-col gap-2">
                {doc.prerequisites.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-slate-700">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-amber-500" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-4 rounded-lg border border-emerald-200 bg-white p-3">
                <p className="text-[11px] font-semibold tracking-wide text-primary uppercase">
                  Gợi ý trước khi học
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                  Đọc mục tiêu trước, thử ví dụ nhỏ và ghi lại phần chưa phù hợp vào nhật ký.
                </p>
              </div>
            </aside>
          </div>
        </article>

        {lessons.length > 0 && (
          <section className="mt-8" aria-labelledby="lessons-heading">
            <div className="flex items-end justify-between gap-4">
              <h2 id="lessons-heading" className="text-lg font-semibold text-slate-900">
                Nội dung bài học
              </h2>
              <span className="text-xs text-muted-foreground">{lessons.length} bài</span>
            </div>
            <ol className="mt-3 flex flex-col overflow-hidden rounded-xl border border-border bg-white">
              {lessons.map((lesson, index) => (
                <li key={lesson.id} className="border-b border-border last:border-b-0">
                  <Link
                    href={`/documents/${doc.id}/lessons/${lesson.id}`}
                    className="group flex items-center gap-4 p-4 hover:bg-secondary/60"
                  >
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-sm font-semibold text-emerald-700">
                      {index + 1}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold text-slate-900">{lesson.title}</span>
                      <span className="mt-0.5 block text-sm leading-relaxed text-muted-foreground">
                        {lesson.summary}
                      </span>
                    </span>
                    <span className="hidden shrink-0 items-center gap-1 text-xs text-muted-foreground sm:flex">
                      <Clock className="size-3.5" aria-hidden="true" />
                      {lesson.duration}
                    </span>
                    <ChevronRight
                      className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ol>
          </section>
        )}

        <section className="mt-8" aria-labelledby="reviews-heading">
          <h2 id="reviews-heading" className="text-lg font-semibold text-slate-900">
            Nhận xét từ khóa trước
          </h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {doc.reviews.map((review) => (
              <figure key={review.name} className="rounded-xl border border-border bg-white p-4">
                <div className="flex items-start justify-between">
                  <figcaption>
                    <p className="text-sm font-semibold text-slate-900">{review.name}</p>
                    <p className="text-xs text-muted-foreground">{review.cohort}</p>
                  </figcaption>
                  <span className="flex items-center gap-1 text-sm font-semibold">
                    <Star className="size-4 fill-amber-400 text-amber-400" aria-hidden="true" />
                    {review.rating}
                  </span>
                </div>
                <blockquote className="mt-3 text-sm leading-relaxed text-slate-700">
                  “{review.comment}”
                </blockquote>
              </figure>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
