'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Check, NotebookText } from 'lucide-react'
import { addJournalEntry } from '@/lib/journal-store'

const fieldClass =
  'w-full rounded-lg border border-border bg-slate-50 px-3 py-2.5 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/20'

function Field({
  id,
  label,
  hint,
  children,
}: {
  id: string
  label: string
  hint: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-baseline justify-between gap-2">
        <label htmlFor={id} className="text-sm font-semibold text-slate-900">
          {label}
        </label>
        <span className="text-right text-[11px] text-muted-foreground">{hint}</span>
      </div>
      {children}
    </div>
  )
}

export function JournalForm({ defaultKeyword }: { defaultKeyword: string }) {
  const router = useRouter()

  function handleSubmit(formData: FormData) {
    addJournalEntry({
      keyword: String(formData.get('keyword') ?? '').trim(),
      learned: String(formData.get('learned') ?? '').trim(),
      mismatch: String(formData.get('mismatch') ?? '').trim(),
      note: String(formData.get('note') ?? '').trim() || undefined,
    })
    router.push('/journal')
  }

  return (
    <div className="rounded-2xl border border-border bg-white p-6 shadow-sm sm:p-7">
      <span className="flex size-9 items-center justify-center rounded-lg bg-emerald-100 text-primary">
        <NotebookText className="size-5" aria-hidden="true" />
      </span>
      <h1 className="mt-4 text-2xl font-bold text-slate-900">Ghi lại điều bạn vừa tìm thấy</h1>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        Không cần viết dài. Một phát hiện nhỏ hôm nay có thể tiết kiệm rất nhiều thời gian cho lần
        tìm kiếm sau.
      </p>

      <form action={handleSubmit} className="mt-5 flex flex-col gap-5">
        <Field id="keyword" label="Từ khóa đã tìm kiếm" hint="Mã học phần, chủ đề hoặc câu hỏi bạn đã dùng">
          <input id="keyword" name="keyword" required defaultValue={defaultKeyword} className={fieldClass} />
        </Field>
        <Field id="learned" label="Kiến thức mới phát hiện" hint="Bạn đã hiểu thêm điều gì, dù rất nhỏ?">
          <textarea
            id="learned"
            name="learned"
            required
            rows={3}
            placeholder="Ví dụ: State dùng để lưu dữ liệu thay đổi theo tương tác..."
            className={fieldClass}
          />
        </Field>
        <Field id="mismatch" label="Lý do tài liệu không phù hợp" hint="Ghi lại để lần sau bạn chọn nhanh hơn">
          <textarea
            id="mismatch"
            name="mismatch"
            required
            rows={3}
            placeholder="Ví dụ: Nội dung quá nâng cao, thiếu bài tập thực hành..."
            className={fieldClass}
          />
        </Field>
        <Field id="note" label="Ghi chú bổ sung" hint="Không bắt buộc">
          <textarea
            id="note"
            name="note"
            rows={2}
            placeholder="Bước tiếp theo bạn muốn thử..."
            className={fieldClass}
          />
        </Field>

        <div className="flex justify-end gap-2 border-t border-border pt-5">
          <Link
            href="/journal"
            className="flex h-10 items-center rounded-lg border border-border px-4 text-sm font-semibold text-foreground hover:bg-secondary"
          >
            Hủy
          </Link>
          <button
            type="submit"
            className="flex h-10 items-center gap-2 rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
          >
            <Check className="size-4" aria-hidden="true" />
            Lưu nhật ký
          </button>
        </div>
      </form>
    </div>
  )
}
