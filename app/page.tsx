import { TrendingUp } from 'lucide-react'
import { DocumentCard } from '@/components/document-card'
import { HeroSearch } from '@/components/hero-search'
import { SiteFooter, SiteHeader } from '@/components/site-header'
import { documents, featuredIds } from '@/lib/data'

export default function HomePage() {
  const featured = featuredIds
    .map((id) => documents.find((doc) => doc.id === id))
    .filter((doc) => doc !== undefined)

  return (
    <>
      <SiteHeader />
      <main>
        <section className="border-b border-border bg-gradient-to-b from-[#e7f5ef] to-[#f1f7f4] px-4 py-16 text-center sm:py-20">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-white px-3 py-1 text-[11px] font-semibold tracking-widest text-primary uppercase">
            <TrendingUp className="size-3.5" aria-hidden="true" />
            Học có định hướng
          </span>
          <h1 className="mt-5 text-4xl font-bold tracking-tight text-balance text-slate-900 sm:text-5xl">
            Tìm đúng tài liệu.
            <span className="block text-primary">Vững từng bước học.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-pretty text-muted-foreground">
            Tài liệu đã được chọn lọc, đánh giá bởi sinh viên khóa trước và sắp xếp theo lộ trình rõ
            ràng.
          </p>
          <HeroSearch />
        </section>

        <section className="mx-auto max-w-5xl px-4 pt-10 sm:px-6" aria-labelledby="featured-heading">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] font-semibold tracking-widest text-primary uppercase">
                Được sinh viên tin dùng
              </p>
              <h2 id="featured-heading" className="mt-1 text-xl font-bold text-slate-900">
                Tài liệu nổi bật
              </h2>
            </div>
            <p className="max-w-xs text-sm text-muted-foreground sm:text-right">
              Bắt đầu nhanh với những tài liệu có đánh giá tốt và mục tiêu học tập rõ ràng.
            </p>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((doc) => (
              <DocumentCard key={doc.id} doc={doc} />
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
