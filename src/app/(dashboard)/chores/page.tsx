"use client"

import { useState } from "react"
import { PageHeader } from "@/components/shared/page-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Sparkles,
  Clock,
  Plus,
  BarChart3,
} from "lucide-react"
import { cn } from "@/lib/utils"

interface Chore {
  id: string
  name: string
  area: string
  assigneeId: string
  assigneeName: string
  assigneeInitial: string
  estimatedMinutes: number
  completed: boolean
}

interface FamilyMember {
  id: string
  name: string
  initial: string
  color: string
  bgColor: string
}

const familyMembers: FamilyMember[] = [
  { id: "mom", name: "엄마", initial: "엄", color: "text-blue-700", bgColor: "bg-blue-100" },
  { id: "dad", name: "아빠", initial: "아", color: "text-green-700", bgColor: "bg-green-100" },
  { id: "minjun", name: "민준", initial: "준", color: "text-purple-700", bgColor: "bg-purple-100" },
]

const initialChores: Chore[] = [
  {
    id: "c1",
    name: "설거지",
    area: "주방",
    assigneeId: "mom",
    assigneeName: "엄마",
    assigneeInitial: "엄",
    estimatedMinutes: 20,
    completed: true,
  },
  {
    id: "c2",
    name: "빨래 (세탁 + 건조)",
    area: "세탁실",
    assigneeId: "mom",
    assigneeName: "엄마",
    assigneeInitial: "엄",
    estimatedMinutes: 30,
    completed: false,
  },
  {
    id: "c3",
    name: "청소기 돌리기",
    area: "거실",
    assigneeId: "dad",
    assigneeName: "아빠",
    assigneeInitial: "아",
    estimatedMinutes: 25,
    completed: false,
  },
  {
    id: "c4",
    name: "화장실 청소",
    area: "화장실",
    assigneeId: "dad",
    assigneeName: "아빠",
    assigneeInitial: "아",
    estimatedMinutes: 20,
    completed: false,
  },
  {
    id: "c5",
    name: "분리수거",
    area: "현관",
    assigneeId: "minjun",
    assigneeName: "민준",
    assigneeInitial: "준",
    estimatedMinutes: 15,
    completed: true,
  },
  {
    id: "c6",
    name: "저녁 요리",
    area: "주방",
    assigneeId: "mom",
    assigneeName: "엄마",
    assigneeInitial: "엄",
    estimatedMinutes: 45,
    completed: false,
  },
]

const areaIcons: Record<string, string> = {
  주방: "🍳",
  세탁실: "👕",
  거실: "🛋️",
  화장실: "🚿",
  현관: "🚪",
}

export default function ChoresPage() {
  const [chores, setChores] = useState(initialChores)

  function toggleChore(id: string) {
    setChores((prev) =>
      prev.map((chore) =>
        chore.id === id ? { ...chore, completed: !chore.completed } : chore
      )
    )
  }

  function getMemberColor(assigneeId: string) {
    return familyMembers.find((m) => m.id === assigneeId)
  }

  function getMemberStats(memberId: string) {
    const memberChores = chores.filter((c) => c.assigneeId === memberId)
    const completed = memberChores.filter((c) => c.completed).length
    const total = memberChores.length
    return { completed, total, percent: total > 0 ? (completed / total) * 100 : 0 }
  }

  const totalChores = chores.length
  const completedChores = chores.filter((c) => c.completed).length

  return (
    <div className="space-y-6">
      <PageHeader title="집안일" description="집안일 분담을 관리하세요">
        <Button size="sm">
          <Plus className="h-4 w-4 mr-1" />
          집안일 추가
        </Button>
      </PageHeader>

      {/* Summary bar */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium">오늘 진행률</span>
            </div>
            <span className="text-sm font-semibold">
              {completedChores}/{totalChores} 완료
            </span>
          </div>
          <Progress value={(completedChores / totalChores) * 100} />
        </CardContent>
      </Card>

      {/* 오늘의 집안일 */}
      <div>
        <h2 className="text-lg font-semibold mb-3">오늘의 집안일</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {chores.map((chore) => {
            const member = getMemberColor(chore.assigneeId)
            return (
              <Card
                key={chore.id}
                className={cn(
                  "transition-colors",
                  chore.completed && "opacity-75"
                )}
              >
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <Checkbox
                      checked={chore.completed}
                      onCheckedChange={() => toggleChore(chore.id)}
                      className="mt-1"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p
                          className={cn(
                            "text-sm font-medium",
                            chore.completed && "line-through text-muted-foreground"
                          )}
                        >
                          {chore.name}
                        </p>
                        {chore.completed && (
                          <Badge
                            variant="secondary"
                            className="bg-green-100 text-green-700 text-[10px]"
                          >
                            완료
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-3 mt-2">
                        <div className="flex items-center gap-1.5">
                          <Avatar className="h-6 w-6">
                            <AvatarFallback
                              className={cn(
                                "text-[10px] font-semibold",
                                member?.bgColor,
                                member?.color
                              )}
                            >
                              {chore.assigneeInitial}
                            </AvatarFallback>
                          </Avatar>
                          <span className="text-xs text-muted-foreground">
                            {chore.assigneeName}
                          </span>
                        </div>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <span>{areaIcons[chore.area] ?? "📍"}</span>
                          <span>{chore.area}</span>
                        </div>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Clock className="h-3 w-3" />
                          <span>{chore.estimatedMinutes}분</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>

      {/* 이번 주 현황 */}
      <div>
        <h2 className="text-lg font-semibold mb-3 flex items-center gap-2">
          <BarChart3 className="h-5 w-5 text-muted-foreground" />
          이번 주 현황
        </h2>
        <div className="grid gap-3 sm:grid-cols-3">
          {familyMembers.map((member) => {
            const stats = getMemberStats(member.id)
            return (
              <Card key={member.id}>
                <CardContent className="p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback
                        className={cn(
                          "text-sm font-semibold",
                          member.bgColor,
                          member.color
                        )}
                      >
                        {member.initial}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-semibold">{member.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {stats.completed}/{stats.total} 완료
                      </p>
                    </div>
                  </div>
                  <Progress value={stats.percent} />
                  <p className="text-xs text-muted-foreground mt-2 text-right">
                    {Math.round(stats.percent)}%
                  </p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </div>
  )
}
