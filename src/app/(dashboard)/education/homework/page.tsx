"use client"

import { useState } from "react"
import { PageHeader } from "@/components/shared/page-header"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowLeft, BookOpen, Plus } from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"

interface HomeworkItem {
  id: string
  title: string
  subject: string
  childName: string
  childId: string
  dueDate: string
  completed: boolean
}

const initialHomework: HomeworkItem[] = [
  {
    id: "h1",
    title: "수학 문제집 35-38쪽",
    subject: "수학",
    childName: "민준",
    childId: "minjun",
    dueDate: "2026-04-09",
    completed: false,
  },
  {
    id: "h2",
    title: "영어 단어 시험 준비 (Unit 5)",
    subject: "영어",
    childName: "민준",
    childId: "minjun",
    dueDate: "2026-04-10",
    completed: false,
  },
  {
    id: "h3",
    title: "독서록 작성 (3월 도서)",
    subject: "국어",
    childName: "민준",
    childId: "minjun",
    dueDate: "2026-04-11",
    completed: true,
  },
  {
    id: "h4",
    title: "받아쓰기 연습 (10회)",
    subject: "국어",
    childName: "서연",
    childId: "seoyeon",
    dueDate: "2026-04-09",
    completed: false,
  },
  {
    id: "h5",
    title: "그림일기 작성",
    subject: "미술",
    childName: "서연",
    childId: "seoyeon",
    dueDate: "2026-04-10",
    completed: true,
  },
]

type FilterChild = "all" | "minjun" | "seoyeon"
type FilterStatus = "all" | "incomplete" | "complete"

export default function HomeworkPage() {
  const [homework, setHomework] = useState(initialHomework)
  const [childFilter, setChildFilter] = useState<FilterChild>("all")
  const [statusFilter, setStatusFilter] = useState<FilterStatus>("all")

  function toggleHomework(id: string) {
    setHomework((prev) =>
      prev.map((hw) => (hw.id === id ? { ...hw, completed: !hw.completed } : hw))
    )
  }

  function getDaysUntilDue(dueDate: string) {
    const today = new Date("2026-04-08")
    const due = new Date(dueDate)
    const diff = Math.ceil((due.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
    if (diff === 0) return "오늘 마감"
    if (diff === 1) return "내일 마감"
    if (diff < 0) return "기한 초과"
    return `${diff}일 후 마감`
  }

  function getDueBadgeColor(dueDate: string) {
    const today = new Date("2026-04-08")
    const due = new Date(dueDate)
    const diff = Math.ceil((due.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
    if (diff <= 0) return "bg-red-100 text-red-700"
    if (diff === 1) return "bg-orange-100 text-orange-700"
    return "bg-gray-100 text-gray-700"
  }

  const filteredHomework = homework.filter((hw) => {
    if (childFilter !== "all" && hw.childId !== childFilter) return false
    if (statusFilter === "incomplete" && hw.completed) return false
    if (statusFilter === "complete" && !hw.completed) return false
    return true
  })

  const subjectColors: Record<string, string> = {
    수학: "bg-blue-100 text-blue-700",
    영어: "bg-green-100 text-green-700",
    국어: "bg-amber-100 text-amber-700",
    미술: "bg-pink-100 text-pink-700",
  }

  return (
    <div className="space-y-6">
      <PageHeader title="숙제 관리">
        <Button variant="outline" size="sm" asChild>
          <Link href="/education">
            <ArrowLeft className="h-4 w-4 mr-1" />
            교육 홈
          </Link>
        </Button>
        <Button size="sm">
          <Plus className="h-4 w-4 mr-1" />
          숙제 추가
        </Button>
      </PageHeader>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-muted-foreground">아이</p>
          <Tabs value={childFilter} onValueChange={(v) => setChildFilter(v as FilterChild)}>
            <TabsList>
              <TabsTrigger value="all">전체</TabsTrigger>
              <TabsTrigger value="minjun">민준</TabsTrigger>
              <TabsTrigger value="seoyeon">서연</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-muted-foreground">상태</p>
          <Tabs value={statusFilter} onValueChange={(v) => setStatusFilter(v as FilterStatus)}>
            <TabsList>
              <TabsTrigger value="all">전체</TabsTrigger>
              <TabsTrigger value="incomplete">미완료</TabsTrigger>
              <TabsTrigger value="complete">완료</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </div>

      {/* Homework list */}
      <Card>
        <CardContent className="p-4">
          {filteredHomework.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-8 text-muted-foreground">
              <BookOpen className="h-8 w-8 mb-2" />
              <p className="text-sm">해당하는 숙제가 없습니다</p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredHomework.map((hw) => (
                <div
                  key={hw.id}
                  className={cn(
                    "flex items-start gap-3 rounded-lg border p-4 transition-colors",
                    hw.completed && "bg-muted/50"
                  )}
                >
                  <Checkbox
                    checked={hw.completed}
                    onCheckedChange={() => toggleHomework(hw.id)}
                    className="mt-0.5"
                  />
                  <div className="flex-1 min-w-0">
                    <p
                      className={cn(
                        "text-sm font-medium",
                        hw.completed && "line-through text-muted-foreground"
                      )}
                    >
                      {hw.title}
                    </p>
                    <div className="flex flex-wrap items-center gap-2 mt-1.5">
                      <Badge
                        variant="secondary"
                        className={cn("text-[10px]", subjectColors[hw.subject] ?? "")}
                      >
                        {hw.subject}
                      </Badge>
                      <Badge variant="outline" className="text-[10px]">
                        {hw.childName}
                      </Badge>
                      <span
                        className={cn(
                          "text-[11px] px-1.5 py-0.5 rounded",
                          getDueBadgeColor(hw.dueDate)
                        )}
                      >
                        {getDaysUntilDue(hw.dueDate)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
