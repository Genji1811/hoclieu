'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { ChevronDown, ListFilter } from 'lucide-react'
import { formats, majors } from '@/lib/data'

function FilterSelect({
  label,
  name,
  allLabel,
  options,
}: {
  label: string
  name: string
  allLabel: string
  options: string[]
}) {
  const router = useRouter()
  const searchParams = useSearchParams()

  function handleChange(value: string) {
    const params = new URLSearchParams(searchParams.toString())
    if (value) params.set(name, value)
    else params.delete(name)
    router.replace(`/search?${params.toString()}`, { scroll: false })
  }

  return (
    <label className="relative flex items-center rounded-lg bg-secondary">
      <span className="sr-only">{label}</span>
      <select
        value={searchParams.get(name) ?? ''}
        onChange={(event) => handleChange(event.target.value)}
        className="h-9 appearance-none bg-transparent pr-8 pl-3 text-sm font-medium text-foreground outline-none"
      >
        <option value="">{allLabel}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      <ChevronDown
        className="pointer-events-none absolute right-2.5 size-4 text-foreground"
        aria-hidden="true"
      />
    </label>
  )
}

export function FilterBar() {
  return (
    <div className="flex flex-wrap items-center gap-2 rounded-xl border border-border bg-white p-3">
      <span className="flex items-center gap-1.5 pr-1 text-sm font-semibold text-foreground">
        <ListFilter className="size-4 text-muted-foreground" aria-hidden="true" />
        Bộ lọc
      </span>
      <FilterSelect label="Chuyên ngành" name="major" allLabel="Tất cả chuyên ngành" options={majors} />
      <FilterSelect label="Định dạng" name="format" allLabel="Tất cả định dạng" options={formats} />
    </div>
  )
}
