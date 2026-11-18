import type { Metadata } from 'next'
import Link from 'next/link'
import { Suspense } from 'react'
import { ArrowLeft, Map, NotebookText } from 'lucide-react'
import { DocumentCard } from '@/components/document-card'
import { FilterBar } from '@/components/filter-bar'
import { SiteFooter, SiteHeader } from '@/components/site-header'
import { searchDocuments } from '@/lib/data'

export const metadata: Metadata = { title: 'Kết quả tìm kiếm · Tìm Học' }

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; major?: string; format?: string }>
}) {
  const { q, major, format } = await searchParams
  const results = searchDocuments({ q, major, format })
  const keyword = q?.trim()

  return (
    <>
      <SiteHeader pageLabel="Kết quả tìm kiếm" />
      <main>
        <section className="border-b border-border bg-white">
          <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700 hover:text-foreground"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              Về trang chủ
            </Link>
            <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-[11px] font-semibold tracking-widest text-primary uppercase">
                  Kết quả cho
                </p>
                <h1 className="mt-1 text-3xl font-bold text-slate-900">
                  {keyword ? `“${keyword}”` : 'Tất cả tài liệu'}
                </h1>
                <p className="mt-2 text-sm text-muted-foreground">
                  Tìm thấy {results.length} tài liệu phù hợp với lựa chọn của bạn.
                </p>
              </div>
              <div className="flex gap-2">
                <Link
                  href={`/journal/new${keyword ? `?keyword=${encodeURIComponent(keyword)}` : ''}`}
                  className="flex h-10 items-center gap-2 rounded-lg border border-border bg-white px-4 text-sm font-semibold text-foreground hover:bg-secondary"
                >
                  <NotebookText className="size-4" aria-hidden="true" />
                  Ghi nhật ký
                </Link>
                <Link
                  href="/journal"
                  className="flex h-10 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
                >
                  <Map className="size-4" aria-hidden="true" />
                  Xem lộ trình
                </Link>
              </div>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-5xl px-4 pt-6 sm:px-6">
          <Suspense>
            <FilterBar />
          </Suspense>
          {results.length > 0 ? (
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {results.map((doc) => (
                <DocumentCard key={doc.id} doc={doc} />
              ))}
            </div>
          ) : (
            <div className="mt-5 rounded-xl border border-dashed border-border bg-white p-10 text-center">
              <p className="font-semibold text-foreground">Chưa tìm thấy tài liệu phù hợp</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Thử bỏ bớt bộ lọc, hoặc ghi lại điều bạn đang tìm vào nhật ký.
              </p>
            </div>
          )}
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
