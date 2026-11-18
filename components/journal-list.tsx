'use client'

import { Lightbulb, Search, X } from 'lucide-react'
import { useJournal } from '@/lib/journal-store'

function formatDate(iso: string) {
  const date = new Date(iso)
  const pad = (value: number) => String(value).padStart(2, '0')
  const time = `${pad(date.getHours())}:${pad(date.getMinutes())}`
  return `${time} ${date.getDate()} thg ${date.getMonth() + 1}, ${date.getFullYear()}`
}

export function JournalList() {
  const entries = useJournal()

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
        <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-amber-100">
          <Lightbulb className="size-4 text-amber-700" aria-hidden="true" />
        </span>
        <p>
          <strong className="font-semibold">{entries.length} dấu mốc đã được lưu.</strong> Bạn không
          bắt đầu lại từ đầu — bạn đang tiếp tục với nhiều hiểu biết hơn.
        </p>
      </div>

      {entries.map((entry) => (
        <article key={entry.id} className="rounded-2xl border border-border bg-white p-5 shadow-sm">
          <div className="flex items-start justify-between gap-3 border-b border-border pb-4">
            <div className="flex items-center gap-3">
              <span className="flex size-7 items-center justify-center rounded-lg bg-emerald-50 text-primary">
                <Search className="size-3.5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-[10px] font-semibold tracking-wider text-muted-foreground uppercase">
                  Từ khóa đã tìm
                </p>
                <h2 className="text-sm font-semibold text-slate-900">{entry.keyword}</h2>
              </div>
            </div>
            <time dateTime={entry.createdAt} className="shrink-0 text-[11px] font-medium text-muted-foreground">
              {formatDate(entry.createdAt)}
            </time>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl bg-emerald-50 p-3.5">
              <p className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-emerald-700 uppercase">
                <Lightbulb className="size-3.5" aria-hidden="true" />
                Điều mới đã biết
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">{entry.learned}</p>
            </div>
            <div className="rounded-xl bg-slate-50 p-3.5">
              <p className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                <X className="size-3.5" aria-hidden="true" />
                Vì sao chưa phù hợp
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">{entry.mismatch}</p>
            </div>
          </div>
          {entry.note ? (
            <p className="mt-3 text-sm text-muted-foreground italic">Ghi chú: {entry.note}</p>
          ) : null}
        </article>
      ))}
    </div>
  )
}
