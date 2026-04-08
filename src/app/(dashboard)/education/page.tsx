"use client"

import { useState } from "react"
import { PageHeader } from "@/components/shared/page-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import {
  GraduationCap,
  School,
  Clock,
  BookOpen,
  CalendarDays,
  ArrowRight,
} from "lucide-react"
import Link from "next/link"

interface Academy {
  id: string
  academy_name: string
  subject: string
  time: string
  color: string
}

interface Homework {
  id: string
  title: string
  subject: string
  dueDate: string
  completed: boolean
}

interface Child {
  id: string
  name: string
  school: string
  grade: string
  academies: Academy[]
  homework: Homework[]
}

const childrenData: Child[] = [
  {
    id: "minjun",
    name: "민준",
    school: "한빛초등학교",
    grade: "4학년 2반",
    academies: [
      { id: "a1", academy_name: "정상수학학원", subject: "수학", time: "15:00 - 16:30", color: "bg-blue-100 text-blue-700" },
      { id: "a2", academy_name: "YBM영어학원", subject: "영어", time: "17:00 - 18:30", color: "bg-green-100 text-green-700" },
      { id: "a3", academy_name: "한솔태권도", subject: "태권도", time: "19:00 - 20:00", color: "bg-orange-100 text-orange-700" },
    ],
    homework: [
      { id: "h1", title: "수학 문제집 35-38쪽", subject: "수학", dueDate: "2026-04-09", completed: false },
      { id: "h2", title: "영어 단어 시험 준비 (Unit 5)", subject: "영어", dueDate: "2026-04-10", completed: false },
      { id: "h3", title: "독서록 작성 (3월 도서)", subject: "국어", dueDate: "2026-04-11", completed: true },
    ],
  },
  {
    id: "seoyeon",
    name: "서연",
    school: "한빛초등학교",
    grade: "2학년 1반",
    academies: [
      { id: "a4", academy_name: "피아노학원", subject: "피아노", time: "14:00 - 15:00", color: "bg-purple-100 text-purple-700" },
      { id: "a5", academy_name: "미술나라", subject: "미술", time: "15:30 - 17:00", color: "bg-pink-100 text-pink-700" },
      { id: "a6", academy_name: "YBM영어학원", subject: "영어", time: "17:30 - 18:30", color: "bg-green-100 text-green-700" },
      { id: "a7", academy_name: "발레학원", subject: "발레", time: "19:00 - 20:00", color: "bg-rose-100 text-rose-700" },
    ],
    homework: [
      { id: "h4", title: "받아쓰기 연습 (10회)", subject: "국어", dueDate: "2026-04-09", completed: false },
      { id: "h5", title: "그림일기 작성", subject: "미술", dueDate: "2026-04-10", completed: true },
    ],
  },
]

export default function EducationPage() {
  const [children, setChildren] = useState(childrenData)

  function toggleHomework(childId: string, homeworkId: string) {
    setChildren((prev) =>
      prev.map((child) =>
        child.id === childId
          ? {
              ...child,
              homework: child.homework.map((hw) =>
                hw.id === homeworkId ? { ...hw, completed: !hw.completed } : hw
              ),
            }
          : child
      )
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

  return (
    <div className="space-y-6">
      <PageHeader title="교육" description="아이들의 교육을 관리하세요">
        <Button variant="outline" size="sm" asChild>
          <Link href="/education/schedules">
            <CalendarDays className="h-4 w-4 mr-1" />
            학원 시간표
          </Link>
        </Button>
        <Button variant="outline" size="sm" asChild>
          <Link href="/education/homework">
            <BookOpen className="h-4 w-4 mr-1" />
            숙제 관리
          </Link>
        </Button>
      </PageHeader>

      <Tabs defaultValue="minjun">
        <TabsList>
          {children.map((child) => (
            <TabsTrigger key={child.id} value={child.id}>
              {child.name}
            </TabsTrigger>
          ))}
        </TabsList>

        {children.map((child) => (
          <TabsContent key={child.id} value={child.id} className="space-y-6">
            {/* 학교 정보 */}
            <Card>
              <CardHeader className="flex flex-row items-center gap-3 pb-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100">
                  <School className="h-5 w-5 text-blue-700" />
                </div>
                <div>
                  <CardTitle className="text-base">{child.school}</CardTitle>
                  <p className="text-sm text-muted-foreground">{child.grade}</p>
                </div>
              </CardHeader>
            </Card>

            {/* 오늘의 학원 일정 */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-3">
                <div className="flex items-center gap-2">
                  <GraduationCap className="h-5 w-5 text-muted-foreground" />
                  <CardTitle className="text-base">오늘의 학원 일정</CardTitle>
                </div>
                <Button variant="ghost" size="sm" asChild>
                  <Link href="/education/schedules">
                    전체 시간표 <ArrowRight className="ml-1 h-3 w-3" />
                  </Link>
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {child.academies.map((academy) => (
                    <div
                      key={academy.id}
                      className="flex items-center justify-between rounded-lg border p-3"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Clock className="h-4 w-4" />
                          <span className="font-mono text-xs">{academy.time}</span>
                        </div>
                        <div>
                          <p className="text-sm font-medium">{academy.academy_name}</p>
                        </div>
                      </div>
                      <Badge variant="secondary" className={academy.color}>
                        {academy.subject}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* 숙제 */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-3">
                <div className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-muted-foreground" />
                  <CardTitle className="text-base">숙제</CardTitle>
                  <Badge variant="secondary" className="ml-1">
                    {child.homework.filter((hw) => !hw.completed).length}개 남음
                  </Badge>
                </div>
                <Button variant="ghost" size="sm" asChild>
                  <Link href="/education/homework">
                    전체 보기 <ArrowRight className="ml-1 h-3 w-3" />
                  </Link>
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {child.homework.map((hw) => (
                    <div
                      key={hw.id}
                      className="flex items-center gap-3 rounded-lg border p-3"
                    >
                      <Checkbox
                        checked={hw.completed}
                        onCheckedChange={() => toggleHomework(child.id, hw.id)}
                      />
                      <div className="flex-1 min-w-0">
                        <p
                          className={`text-sm font-medium ${
                            hw.completed ? "line-through text-muted-foreground" : ""
                          }`}
                        >
                          {hw.title}
                        </p>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant="outline" className="text-[10px]">
                            {hw.subject}
                          </Badge>
                          <span
                            className={`text-[11px] px-1.5 py-0.5 rounded ${getDueBadgeColor(hw.dueDate)}`}
                          >
                            {getDaysUntilDue(hw.dueDate)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  )
}
