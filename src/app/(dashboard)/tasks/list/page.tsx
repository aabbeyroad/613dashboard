"use client"

import { useState } from "react"
import { PageHeader } from "@/components/shared/page-header"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"
import { Plus, Kanban, Calendar } from "lucide-react"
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

// 상태별 스타일
const statusStyles: Record<Task["status"], string> = {
  "할 일": "bg-slate-100 text-slate-700",
  "진행 중": "bg-blue-100 text-blue-700",
  완료: "bg-green-100 text-green-700",
  취소: "bg-gray-100 text-gray-500",
}

// 우선순위별 스타일
const priorityStyles: Record<Task["priority"], string> = {
  낮음: "bg-gray-100 text-gray-600",
  보통: "bg-yellow-100 text-yellow-700",
  높음: "bg-orange-100 text-orange-700",
  긴급: "bg-red-100 text-red-700",
}

export default function TasksListPage() {
  const [tasks] = useState<Task[]>(demoTasks)

  return (
    <div className="space-y-6">
      <PageHeader title="할일 관리" description="가족의 할일을 관리하세요">
        <Button variant="outline" size="sm" asChild>
          <Link href="/tasks">
            <Kanban className="h-4 w-4" />
            보드 보기
          </Link>
        </Button>
        <Button size="sm">
          <Plus className="h-4 w-4" />
          할일 추가
        </Button>
      </PageHeader>

      {/* 테이블 목록 */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b bg-muted/50">
                  <th className="text-left text-xs font-medium text-muted-foreground px-4 py-3 w-[100px]">
                    상태
                  </th>
                  <th className="text-left text-xs font-medium text-muted-foreground px-4 py-3">
                    제목
                  </th>
                  <th className="text-left text-xs font-medium text-muted-foreground px-4 py-3 w-[90px]">
                    우선순위
                  </th>
                  <th className="text-left text-xs font-medium text-muted-foreground px-4 py-3 w-[120px]">
                    담당자
                  </th>
                  <th className="text-left text-xs font-medium text-muted-foreground px-4 py-3 w-[110px]">
                    마감일
                  </th>
                </tr>
              </thead>
              <tbody>
                {tasks.map((task) => (
                  <tr
                    key={task.id}
                    className="border-b last:border-b-0 hover:bg-muted/30 transition-colors cursor-pointer"
                  >
                    <td className="px-4 py-3">
                      <Badge
                        variant="secondary"
                        className={cn("text-[11px] px-2 py-0.5", statusStyles[task.status])}
                      >
                        {task.status}
                      </Badge>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-sm font-medium">{task.title}</span>
                    </td>
                    <td className="px-4 py-3">
                      <Badge
                        variant="secondary"
                        className={cn("text-[11px] px-2 py-0.5", priorityStyles[task.priority])}
                      >
                        {task.priority}
                      </Badge>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <Avatar className="h-6 w-6">
                          <AvatarFallback
                            className={cn("text-[10px] font-medium", task.assignee.color)}
                          >
                            {task.assignee.char}
                          </AvatarFallback>
                        </Avatar>
                        <span className="text-sm text-muted-foreground">{task.assignee.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Calendar className="h-3 w-3" />
                        <span>{task.dueDate}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
