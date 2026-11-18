import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { JournalForm } from '@/components/journal-form'
import { SiteFooter, SiteHeader } from '@/components/site-header'

export const metadata: Metadata = { title: 'Ghi nhật ký · Tìm Học' }

export default async function NewJournalPage({
  searchParams,
}: {
  searchParams: Promise<{ keyword?: string }>
}) {
  const { keyword } = await searchParams

  return (
    <>
      <SiteHeader pageLabel="Ghi nhật ký" />
      <main className="mx-auto max-w-xl px-4 pt-8 sm:px-6">
        <Link
          href="/journal"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700 hover:text-foreground"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Hủy và quay lại
        </Link>
        <div className="mt-5">
          <JournalForm defaultKeyword={keyword ?? ''} />
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
