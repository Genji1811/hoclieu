'use client'

import { useSyncExternalStore } from 'react'

export type JournalEntry = {
  id: string
  keyword: string
  learned: string
  mismatch: string
  note?: string
  createdAt: string
}

const STORAGE_KEY = 'timhoc-journal'

const seedEntries: JournalEntry[] = [
  {
    id: 'seed-1',
    keyword: 'React state INT3306',
    learned: 'State nên được đặt ở component cha gần nhất khi nhiều component cần dùng chung.',
    mismatch: 'Tài liệu đầu tiên dùng class component nên không phù hợp với nội dung đang học.',
    note: 'Tiếp tục tìm ví dụ dùng hooks.',
    createdAt: '2025-03-05T21:30:00',
  },
  {
    id: 'seed-2',
    keyword: 'CSS Grid responsive',
    learned:
      'Có thể dùng minmax() và auto-fit để tạo lưới responsive mà không cần nhiều breakpoint.',
    mismatch: 'Video dài và chưa có ví dụ thực hành đi kèm.',
    createdAt: '2025-03-03T16:15:00',
  },
]

const listeners = new Set<() => void>()
let cache: JournalEntry[] | null = null

function read(): JournalEntry[] {
  if (cache) return cache
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    cache = raw ? (JSON.parse(raw) as JournalEntry[]) : seedEntries
  } catch {
    cache = seedEntries
  }
  return cache
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function useJournal() {
  return useSyncExternalStore(subscribe, read, () => seedEntries)
}

export function addJournalEntry(entry: Omit<JournalEntry, 'id' | 'createdAt'>) {
  const next: JournalEntry = {
    ...entry,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  }
  cache = [next, ...read()]
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cache))
  listeners.forEach((listener) => listener())
}
