"use client"

import { useState } from "react"
import { PageHeader } from "@/components/shared/page-header"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import {
  CheckSquare, Calendar, ShoppingCart, Sparkles,
  Wallet, GraduationCap, Bell, Check,
} from "lucide-react"
import { cn } from "@/lib/utils"

// 알림 데모 데이터
const demoNotifications = [
  {
    id: "1",
    type: "task_assigned" as const,
    title: "새로운 할일이 배정되었습니다",
    body: "아이 예방접종 예약 - 담당자: 엄마",
    is_read: false,
    created_at: "2026-04-08T10:00:00Z",
  },
  {
    id: "2",
    type: "event_reminder" as const,
    title: "일정 알림",
    body: "소아과 정기 검진 - 오후 2:00 (30분 전)",
    is_read: false,
    created_at: "2026-04-08T09:30:00Z",
  },
  {
    id: "3",
    type: "chore_assigned" as const,
    title: "오늘의 집안일",
    body: "설거지, 빨래가 배정되었습니다",
    is_read: false,
    created_at: "2026-04-08T07:00:00Z",
  },
  {
    id: "4",
    type: "shopping_added" as const,
    title: "장보기 목록 업데이트",
    body: "이번 주 장보기에 3개 항목이 추가되었습니다",
    is_read: true,
    created_at: "2026-04-07T18:00:00Z",
  },
  {
    id: "5",
    type: "budget_warning" as const,
    title: "예산 초과 경고",
    body: "식비 예산의 90%를 사용했습니다",
    is_read: true,
    created_at: "2026-04-07T12:00:00Z",
  },
  {
    id: "6",
    type: "homework_due" as const,
    title: "숙제 마감 알림",
    body: "민준이 수학 숙제가 내일 마감입니다",
    is_read: true,
    created_at: "2026-04-06T15:00:00Z",
  },
]

const typeIcons = {
  task_assigned: CheckSquare,
  task_due_soon: CheckSquare,
  event_reminder: Calendar,
  chore_assigned: Sparkles,
  shopping_added: ShoppingCart,
  budget_warning: Wallet,
  homework_due: GraduationCap,
  family_invite: Bell,
  system: Bell,
}

const typeColors = {
  task_assigned: "bg-blue-100 text-blue-600",
  task_due_soon: "bg-orange-100 text-orange-600",
  event_reminder: "bg-purple-100 text-purple-600",
  chore_assigned: "bg-green-100 text-green-600",
  shopping_added: "bg-cyan-100 text-cyan-600",
  budget_warning: "bg-red-100 text-red-600",
  homework_due: "bg-amber-100 text-amber-600",
  family_invite: "bg-pink-100 text-pink-600",
  system: "bg-gray-100 text-gray-600",
}

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(demoNotifications)

  const unreadCount = notifications.filter((n) => !n.is_read).length

  const markAllAsRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, is_read: true })))
  }

  const toggleRead = (id: string) => {
    setNotifications(
      notifications.map((n) =>
        n.id === id ? { ...n, is_read: !n.is_read } : n
      )
    )
  }

  return (
    <div>
      <PageHeader title="알림" description={`읽지 않은 알림 ${unreadCount}개`}>
        <Button variant="outline" size="sm" onClick={markAllAsRead} disabled={unreadCount === 0}>
          <Check className="mr-1 h-4 w-4" />
          모두 읽음
        </Button>
      </PageHeader>

      <div className="space-y-2">
        {notifications.map((notification) => {
          const Icon = typeIcons[notification.type] || Bell
          const colorClass = typeColors[notification.type] || typeColors.system

          return (
            <Card
              key={notification.id}
              className={cn(
                "cursor-pointer transition-colors hover:bg-accent/50",
                !notification.is_read && "border-l-4 border-l-primary bg-accent/20"
              )}
              onClick={() => toggleRead(notification.id)}
            >
              <CardContent className="flex items-start gap-3 p-4">
                <div className={cn("rounded-lg p-2 shrink-0", colorClass)}>
                  <Icon className="h-4 w-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className={cn("text-sm", !notification.is_read && "font-semibold")}>
                      {notification.title}
                    </p>
                    {!notification.is_read && (
                      <div className="h-2 w-2 rounded-full bg-primary shrink-0" />
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground mt-0.5">{notification.body}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {new Date(notification.created_at).toLocaleDateString("ko-KR", {
                      month: "long",
                      day: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
