"use client"

import { useState } from "react"
import { PageHeader } from "@/components/shared/page-header"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"
import { Plus, Calendar, LayoutList } from "lucide-react"
import Link from "next/link"

// 할일 데이터 타입
interface Task {
  id: string
  title: string
  priority: "낮음" | "보통" | "높음" | "긴급"
  assignee: { name: string; char: string; color: string }
  dueDate: string
  status: "할 일" | "진행 중" | "완료" | "취소"
}

// 데모 데이터
const demoTasks: Task[] = [
  {
    id: "1",
    title: "아이 예방접종 예약",
    priority: "긴급",
    assignee: { name: "엄마", char: "엄", color: "bg-pink-100 text-pink-700" },
    dueDate: "4월 10일",
    status: "할 일",
  },
  {
    id: "2",
    title: "자동차 보험 갱신",
    priority: "높음",
    assignee: { name: "아빠", char: "아", color: "bg-blue-100 text-blue-700" },
    dueDate: "4월 15일",
    status: "할 일",
  },
  {
    id: "3",
    title: "거실 커튼 세탁",
    priority: "보통",
    assignee: { name: "엄마", char: "엄", color: "bg-pink-100 text-pink-700" },
    dueDate: "4월 12일",
    status: "진행 중",
  },
  {
    id: "4",
    title: "학교 입학 서류 준비",
    priority: "높음",
    assignee: { name: "아빠", char: "아", color: "bg-blue-100 text-blue-700" },
    dueDate: "4월 20일",
    status: "진행 중",
  },
  {
    id: "5",
    title: "에어컨 필터 교체",
    priority: "낮음",
    assignee: { name: "아빠", char: "아", color: "bg-blue-100 text-blue-700" },
    dueDate: "4월 25일",
    status: "완료",
  },
  {
    id: "6",
    title: "가족사진 촬영 예약",
    priority: "보통",
    assignee: { name: "엄마", char: "엄", color: "bg-pink-100 text-pink-700" },
    dueDate: "4월 30일",
    status: "할 일",
  },
  {
    id: "7",
    title: "아이 학원비 납부",
    priority: "긴급",
    assignee: { name: "아빠", char: "아", color: "bg-blue-100 text-blue-700" },
    dueDate: "4월 9일",
    status: "완료",
  },
  {
    id: "8",
    title: "정수기 필터 교체 신청",
    priority: "낮음",
    assignee: { name: "엄마", char: "엄", color: "bg-pink-100 text-pink-700" },
    dueDate: "4월 28일",
    status: "취소",
  },
]

// 칸반 컬럼 정의
const columns = [
  { key: "할 일" as const, label: "할 일", dotColor: "bg-slate-400" },
  { key: "진행 중" as const, label: "진행 중", dotColor: "bg-blue-500" },
  { key: "완료" as const, label: "완료", dotColor: "bg-green-500" },
  { key: "취소" as const, label: "취소", dotColor: "bg-gray-400" },
]

// 우선순위별 스타일
const priorityStyles: Record<Task["priority"], string> = {
  낮음: "bg-gray-100 text-gray-600",
  보통: "bg-yellow-100 text-yellow-700",
  높음: "bg-orange-100 text-orange-700",
  긴급: "bg-red-100 text-red-700",
}

function TaskCard({ task }: { task: Task }) {
  return (
    <Card className="cursor-pointer hover:shadow-md transition-shadow">
      <CardContent className="p-4 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-sm font-medium leading-snug">{task.title}</h3>
          <Badge
            variant="secondary"
            className={cn("shrink-0 text-[10px] px-1.5 py-0.5", priorityStyles[task.priority])}
          >
            {task.priority}
          </Badge>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Avatar className="h-6 w-6">
              <AvatarFallback
                className={cn("text-[10px] font-medium", task.assignee.color)}
              >
                {task.assignee.char}
              </AvatarFallback>
            </Avatar>
            <span className="text-xs text-muted-foreground">{task.assignee.name}</span>
          </div>
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Calendar className="h-3 w-3" />
            <span>{task.dueDate}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default function TasksPage() {
  const [tasks] = useState<Task[]>(demoTasks)

  return (
    <div className="space-y-6">
      <PageHeader title="할일 관리" description="가족의 할일을 관리하세요">
        <Button variant="outline" size="sm" asChild>
          <Link href="/tasks/list">
            <LayoutList className="h-4 w-4" />
            목록 보기
          </Link>
        </Button>
        <Button size="sm">
          <Plus className="h-4 w-4" />
          할일 추가
        </Button>
      </PageHeader>

      {/* 칸반 보드 */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {columns.map((column) => {
          const columnTasks = tasks.filter((t) => t.status === column.key)
          return (
            <div key={column.key} className="flex flex-col gap-3">
              {/* 컬럼 헤더 */}
              <div className="flex items-center gap-2 px-1">
                <div className={cn("h-2.5 w-2.5 rounded-full", column.dotColor)} />
                <h2 className="text-sm font-semibold">{column.label}</h2>
                <span className="text-xs text-muted-foreground ml-auto">
                  {columnTasks.length}
                </span>
              </div>

              {/* 컬럼 영역 */}
              <div className="flex flex-col gap-2 min-h-[200px] rounded-lg bg-muted/50 p-2">
                {columnTasks.length === 0 ? (
                  <div className="flex-1 flex items-center justify-center text-xs text-muted-foreground py-8">
                    항목이 없습니다
                  </div>
                ) : (
                  columnTasks.map((task) => (
                    <TaskCard key={task.id} task={task} />
                  ))
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
