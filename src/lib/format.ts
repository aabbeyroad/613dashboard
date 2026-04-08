import { format, formatDistanceToNow } from "date-fns"
import { ko } from "date-fns/locale"

// 통화 포맷: 1000 → "₩1,000"
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("ko-KR", {
    style: "currency",
    currency: "KRW",
  }).format(amount)
}

// 날짜 포맷: "2026년 4월 8일 (수)"
export function formatDate(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date
  return format(d, "yyyy년 M월 d일 (EEE)", { locale: ko })
}

// 시간 포맷: "오후 3:30"
export function formatTime(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date
  return format(d, "a h:mm", { locale: ko })
}

// 날짜+시간: "4월 8일 오후 3:30"
export function formatDateTime(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date
  return format(d, "M월 d일 a h:mm", { locale: ko })
}

// 상대 시간: "3분 전", "2시간 전"
export function formatRelativeTime(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date
  return formatDistanceToNow(d, { addSuffix: true, locale: ko })
}

// 월 포맷: "2026년 4월"
export function formatMonth(year: number, month: number): string {
  return `${year}년 ${month}월`
}
