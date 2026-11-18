import type { Metadata } from 'next'
import Link from 'next/link'
import { Plus } from 'lucide-react'
import { JournalList } from '@/components/journal-list'
import { SiteFooter, SiteHeader } from '@/components/site-header'

export const metadata: Metadata = { title: 'Nhật ký tìm kiếm · Tìm Học' }

export default function JournalPage() {
  return (
    <>
      <SiteHeader pageLabel="Nhật ký tìm kiếm" />
      <main>
        <section className="border-b border-border bg-white">
          <div className="mx-auto flex max-w-3xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-end sm:justify-between sm:px-6">
            <div>
              <p className="text-[11px] font-semibold tracking-widest text-primary uppercase">
                Hành trình của bạn
              </p>
              <h1 className="mt-1 text-3xl font-bold text-slate-900">Nhật ký tìm kiếm</h1>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
                Một tài liệu chưa phù hợp vẫn có thể để lại kiến thức hữu ích. Hãy giữ lại từng phát
                hiện nhỏ.
              </p>
            </div>
            <Link
              href="/journal/new"
              className="flex h-10 shrink-0 items-center gap-2 self-start rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary/90 sm:self-auto"
            >
              <Plus className="size-4" aria-hidden="true" />
              Tạo nhật ký mới
            </Link>
          </div>
        </section>
        <div className="mx-auto max-w-3xl px-4 pt-6 sm:px-6">
          <JournalList />
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
