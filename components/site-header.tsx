import Link from 'next/link'
import { BookOpen, NotebookText } from 'lucide-react'

export function SiteHeader({ pageLabel }: { pageLabel?: string }) {
  return (
    <header className="border-b border-border bg-white">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5" aria-label="Tìm Học - Trang chủ">
          <span className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <BookOpen className="size-5" aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-sm font-semibold text-foreground">Tìm Học</span>
            <span className="text-[11px] text-muted-foreground">Tìm đúng hướng · Học vững vàng</span>
          </span>
        </Link>
        {pageLabel ? (
          <span className="text-sm font-semibold text-muted-foreground">{pageLabel}</span>
        ) : (
          <nav aria-label="Điều hướng chính" className="flex items-center gap-3">
            <Link
              href="/"
              className="hidden text-sm font-medium text-muted-foreground hover:text-foreground sm:inline"
            >
              Trang chủ
            </Link>
            <Link
              href="/journal"
              className="flex items-center gap-2 rounded-lg border border-border bg-white px-3 py-2 text-sm font-semibold text-foreground shadow-xs hover:bg-secondary"
            >
              <NotebookText className="size-4" aria-hidden="true" />
              Nhật ký
            </Link>
          </nav>
        )}
      </div>
    </header>
  )
}

export function SiteFooter() {
  return (
    <footer className="py-10 text-center text-xs text-muted-foreground">
      Mỗi lần tìm kiếm đều là một bước tiến trên hành trình học tập.
    </footer>
  )
}
