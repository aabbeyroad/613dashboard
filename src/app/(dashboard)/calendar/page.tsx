"use client"

import { useState } from "react"
import { PageHeader } from "@/components/shared/page-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { Plus, ChevronLeft, ChevronRight, Clock } from "lucide-react"

// 일정 데이터 타입
interface CalendarEvent {
  id: string
  title: string
  date: number // 날짜 (일)
  time?: string
  color: string // dot/badge 색상
  category: string
}

// 2026년 4월 데모 일정
const demoEvents: CalendarEvent[] = [
  { id: "1", title: "소아과 정기 검진", date: 8, time: "오전 10:00", color: "bg-blue-500", category: "의료" },
  { id: "2", title: "아이 예방접종", date: 10, time: "오후 2:00", color: "bg-red-500", category: "의료" },
  { id: "3", title: "학부모 상담", date: 13, time: "오전 11:00", color: "bg-purple-500", category: "교육" },
  { id: "4", title: "자동차 보험 만기", date: 15, color: "bg-orange-500", category: "재정" },
  { id: "5", title: "가족 나들이", date: 19, time: "오전 9:00", color: "bg-green-500", category: "가족" },
  { id: "6", title: "학교 입학 서류 제출", date: 20, time: "오전 10:00", color: "bg-purple-500", category: "교육" },
  { id: "7", title: "에어컨 점검", date: 22, time: "오후 3:00", color: "bg-yellow-500", category: "집안일" },
  { id: "8", title: "가족사진 촬영", date: 25, time: "오후 1:00", color: "bg-pink-500", category: "가족" },
  { id: "9", title: "아이 생일 파티", date: 27, time: "오후 5:00", color: "bg-rose-500", category: "가족" },
  { id: "10", title: "월말 가계부 정리", date: 30, color: "bg-emerald-500", category: "재정" },
]

// 요일 헤더
const dayHeaders = ["일", "월", "화", "수", "목", "금", "토"]

// 2026년 4월 달력 데이터 생성
function getApril2026Calendar() {
  // 2026년 4월 1일은 수요일 (0=일, 1=월, ..., 3=수)
  const firstDayOfWeek = 3
  const daysInMonth = 30
  // 이전 달(3월) 마지막 날들
  const daysInPrevMonth = 31

  const cells: { day: number; isCurrentMonth: boolean }[] = []

  // 이전 달의 날들
  for (let i = firstDayOfWeek - 1; i >= 0; i--) {
    cells.push({ day: daysInPrevMonth - i, isCurrentMonth: false })
  }

  // 현재 달의 날들
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({ day: d, isCurrentMonth: true })
  }

  // 다음 달의 날들 (6줄 맞춤)
  const remaining = 42 - cells.length
  for (let d = 1; d <= remaining; d++) {
    cells.push({ day: d, isCurrentMonth: false })
  }

  return cells
}

// 카테고리별 색상 매핑 (배지용)
const categoryColors: Record<string, string> = {
  의료: "bg-blue-100 text-blue-700",
  교육: "bg-purple-100 text-purple-700",
  재정: "bg-orange-100 text-orange-700",
  가족: "bg-green-100 text-green-700",
  집안일: "bg-yellow-100 text-yellow-700",
}

export default function CalendarPage() {
  const [currentMonth] = useState("2026년 4월")
  const cells = getApril2026Calendar()
  const today = 8 // 오늘은 4월 8일

  // 이번 주 일정 (4월 6일~12일, 이번 주는 월~일 기준이 아닌 일~토 기준)
  // 4월 8일(수)이 포함된 주: 4월 5일(일)~4월 11일(토)
  const thisWeekEvents = demoEvents.filter((e) => e.date >= 5 && e.date <= 11)

  return (
    <div className="space-y-6">
      <PageHeader title="일정" description="가족 일정을 관리하세요">
        <Button size="sm">
          <Plus className="h-4 w-4" />
          일정 추가
        </Button>
      </PageHeader>

      {/* 월 네비게이션 */}
      <div className="flex items-center justify-between">
        <Button variant="outline" size="icon" className="h-8 w-8">
          <ChevronLeft className="h-4 w-4" />
        </Button>
        <h2 className="text-lg font-semibold">{currentMonth}</h2>
        <Button variant="outline" size="icon" className="h-8 w-8">
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>

      {/* 달력 그리드 */}
      <Card>
        <CardContent className="p-2 sm:p-4">
          {/* 요일 헤더 */}
          <div className="grid grid-cols-7 mb-1">
            {dayHeaders.map((day, idx) => (
              <div
                key={day}
                className={cn(
                  "text-center text-xs font-medium py-2",
                  idx === 0 && "text-red-500",
                  idx === 6 && "text-blue-500",
                  idx !== 0 && idx !== 6 && "text-muted-foreground"
                )}
              >
                {day}
              </div>
            ))}
          </div>

          {/* 날짜 그리드 */}
          <div className="grid grid-cols-7">
            {cells.map((cell, idx) => {
              const dayEvents = cell.isCurrentMonth
                ? demoEvents.filter((e) => e.date === cell.day)
                : []
              const isToday = cell.isCurrentMonth && cell.day === today
              const dayOfWeek = idx % 7

              return (
                <div
                  key={idx}
                  className={cn(
                    "min-h-[70px] sm:min-h-[90px] border-t p-1 sm:p-1.5 cursor-pointer hover:bg-muted/50 transition-colors",
                    !cell.isCurrentMonth && "opacity-30"
                  )}
                >
                  <div
                    className={cn(
                      "text-xs sm:text-sm mb-1 w-6 h-6 flex items-center justify-center rounded-full",
                      isToday && "bg-primary text-primary-foreground font-bold",
                      !isToday && dayOfWeek === 0 && "text-red-500",
                      !isToday && dayOfWeek === 6 && "text-blue-500"
                    )}
                  >
                    {cell.day}
                  </div>
                  <div className="flex flex-col gap-0.5">
                    {dayEvents.slice(0, 2).map((event) => (
                      <div
                        key={event.id}
                        className="flex items-center gap-1 group"
                        title={event.title}
                      >
                        <div className={cn("h-1.5 w-1.5 rounded-full shrink-0", event.color)} />
                        <span className="text-[10px] sm:text-xs truncate leading-tight">
                          {event.title}
                        </span>
                      </div>
                    ))}
                    {dayEvents.length > 2 && (
                      <span className="text-[10px] text-muted-foreground pl-2.5">
                        +{dayEvents.length - 2}개
                      </span>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* 이번 주 일정 목록 */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold">이번 주 일정</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {thisWeekEvents.length === 0 ? (
            <p className="text-sm text-muted-foreground py-4 text-center">
              이번 주 일정이 없습니다
            </p>
          ) : (
            thisWeekEvents.map((event) => (
              <div
                key={event.id}
                className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 hover:bg-muted/80 transition-colors cursor-pointer"
              >
                <div className={cn("h-3 w-3 rounded-full shrink-0", event.color)} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium">{event.title}</p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-xs text-muted-foreground">4월 {event.date}일</span>
                    {event.time && (
                      <span className="flex items-center gap-0.5 text-xs text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        {event.time}
                      </span>
                    )}
                  </div>
                </div>
                <Badge
                  variant="secondary"
                  className={cn(
                    "text-[10px] px-1.5 py-0.5 shrink-0",
                    categoryColors[event.category] || "bg-gray-100 text-gray-700"
                  )}
                >
                  {event.category}
                </Badge>
              </div>
            ))
          )}
        </CardContent>
      </Card>
    </div>
  )
}
