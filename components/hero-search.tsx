import Link from 'next/link'
import { ChevronDown, Search } from 'lucide-react'
import { majors, suggestions } from '@/lib/data'

export function HeroSearch() {
  return (
    <div className="mx-auto mt-8 w-full max-w-xl">
      <form
        action="/search"
        role="search"
        className="flex flex-col gap-2 rounded-2xl bg-white p-2 shadow-lg shadow-emerald-900/5 sm:flex-row"
      >
        <label className="flex flex-1 items-center gap-2 rounded-xl bg-secondary px-3">
          <Search className="size-4 text-muted-foreground" aria-hidden="true" />
          <span className="sr-only">Mã học phần</span>
          <input
            name="q"
            placeholder="Nhập mã học phần, ví dụ: INT3306"
            className="h-10 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
        </label>
        <label className="relative flex items-center rounded-xl bg-secondary">
          <span className="sr-only">Chuyên ngành</span>
          <select
            name="major"
            defaultValue=""
            className="h-10 w-full appearance-none bg-transparent pr-8 pl-3 text-sm font-medium text-foreground outline-none"
          >
            <option value="">Tất cả chuyên ngành</option>
            {majors.map((major) => (
              <option key={major} value={major}>
                {major}
              </option>
            ))}
          </select>
          <ChevronDown
            className="pointer-events-none absolute right-2.5 size-4 text-muted-foreground"
            aria-hidden="true"
          />
        </label>
        <button
          type="submit"
          className="h-10 rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
        >
          Tìm tài liệu
        </button>
      </form>
      <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs">
        <span className="text-muted-foreground">Gợi ý:</span>
        {suggestions.map((code) => (
          <Link
            key={code}
            href={`/search?q=${code}`}
            className="rounded-full border border-emerald-200 bg-white px-2.5 py-1 font-semibold text-slate-800 hover:border-primary"
          >
            {code}
          </Link>
        ))}
      </div>
    </div>
  )
}
