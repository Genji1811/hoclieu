import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight, Check, Clock, NotebookText, PencilLine } from 'lucide-react'
import { SiteFooter, SiteHeader } from '@/components/site-header'
import { getDocument } from '@/lib/data'
import { getLesson, getLessons, lessonsByDocument } from '@/lib/lessons'

type Params = Promise<{ id: string; lessonId: string }>

export function generateStaticParams() {
  return Object.entries(lessonsByDocument).flatMap(([id, lessons]) =>
    lessons.map((lesson) => ({ id, lessonId: lesson.id })),
  )
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { id, lessonId } = await params
  const result = getLesson(id, lessonId)
  return {
    title: result ? `${result.lesson.title} · Tìm Học` : 'Tìm Học',
    description: result?.lesson.summary,
  }
}

export default async function LessonPage({ params }: { params: Params }) {
  const { id, lessonId } = await params
  const doc = getDocument(id)
  const result = getLesson(id, lessonId)
  if (!doc || !result) notFound()

  const { lesson, index, total, prev, next } = result
  const lessons = getLessons(id)

  return (
    <>
      <SiteHeader pageLabel="Chi tiết bài học" />
      <main className="mx-auto max-w-5xl px-4 pt-8 sm:px-6">
        <Link
          href={`/documents/${doc.id}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700 hover:text-foreground"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Quay lại tài liệu
        </Link>

        <div className="mt-5 grid gap-6 lg:grid-cols-[1fr_16rem]">
          <article className="min-w-0 rounded-2xl border border-border bg-white p-6 shadow-sm sm:p-7">
            <div className="flex flex-wrap gap-2 text-[11px] font-semibold">
              <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-emerald-700">
                Bài {index + 1}/{total}
              </span>
              <span className="rounded-full bg-secondary px-2.5 py-1 text-secondary-foreground">
                {doc.title}
              </span>
            </div>
            <h1 className="mt-3 text-2xl font-bold text-balance text-slate-900 sm:text-[1.75rem]">
              {lesson.title}
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{lesson.summary}</p>
            <p className="mt-3 flex items-center gap-1 text-sm text-muted-foreground">
              <Clock className="size-4" aria-hidden="true" />
              {lesson.duration}
            </p>

            <div className="mt-6 flex flex-col gap-6 border-t border-border pt-6">
              {lesson.sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="text-base font-semibold text-slate-900">{section.heading}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">{section.body}</p>
                  {section.code && (
                    <pre className="mt-3 overflow-x-auto rounded-lg bg-slate-900 p-4 font-mono text-[13px] leading-relaxed text-slate-100">
                      <code>{section.code}</code>
                    </pre>
                  )}
                </section>
              ))}

              <section className="rounded-xl bg-secondary p-4">
                <h2 className="text-base font-semibold text-slate-900">Ghi nhớ nhanh</h2>
                <ul className="mt-3 flex flex-col gap-2.5">
                  {lesson.keyPoints.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-sm text-slate-700">
                      <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                        <Check className="size-3" aria-hidden="true" />
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>
              </section>

              <section className="rounded-xl border border-amber-200 bg-amber-50 p-4">
                <h2 className="flex items-center gap-2 text-[11px] font-semibold tracking-wide text-amber-800 uppercase">
                  <PencilLine className="size-3.5" aria-hidden="true" />
                  Bài tập thực hành
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-amber-950">{lesson.exercise}</p>
              </section>
            </div>

            <nav
              aria-label="Điều hướng bài học"
              className="mt-6 flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:justify-between"
            >
              {prev ? (
                <Link
                  href={`/documents/${doc.id}/lessons/${prev.id}`}
                  className="flex h-10 items-center gap-2 rounded-lg border border-border px-4 text-sm font-semibold text-slate-800 hover:bg-secondary"
                >
                  <ArrowLeft className="size-4" aria-hidden="true" />
                  <span className="truncate">Bài trước</span>
                </Link>
              ) : (
                <span />
              )}
              {next ? (
                <Link
                  href={`/documents/${doc.id}/lessons/${next.id}`}
                  className="flex h-10 items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 text-sm font-semibold text-white hover:bg-slate-800"
                >
                  Bài tiếp theo
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              ) : (
                <Link
                  href={`/journal/new?keyword=${encodeURIComponent(doc.title)}`}
                  className="flex h-10 items-center justify-center gap-2 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
                >
                  <NotebookText className="size-4" aria-hidden="true" />
                  Hoàn thành & ghi nhật ký
                </Link>
              )}
            </nav>
          </article>

          <aside className="h-fit rounded-2xl border border-border bg-white p-4 lg:sticky lg:top-6">
            <h2 className="px-2 text-sm font-semibold text-slate-900">Danh sách bài</h2>
            <ol className="mt-2 flex flex-col gap-1">
              {lessons.map((item, i) => {
                const active = item.id === lesson.id
                return (
                  <li key={item.id}>
                    <Link
                      href={`/documents/${doc.id}/lessons/${item.id}`}
                      aria-current={active ? 'page' : undefined}
                      className={`flex items-start gap-2.5 rounded-lg px-2 py-2 text-sm ${
                        active
                          ? 'bg-emerald-50 font-semibold text-emerald-800'
                          : 'text-slate-700 hover:bg-secondary'
                      }`}
                    >
                      <span
                        className={`flex size-5 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold ${
                          active ? 'bg-primary text-primary-foreground' : 'bg-secondary text-slate-600'
                        }`}
                      >
                        {i + 1}
                      </span>
                      {item.title}
                    </Link>
                  </li>
                )
              })}
            </ol>
          </aside>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
