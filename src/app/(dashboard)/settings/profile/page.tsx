"use client"

import { PageHeader } from "@/components/shared/page-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"

export default function ProfileSettingsPage() {
  return (
    <div>
      <PageHeader title="프로필 설정" description="개인 정보와 알림 설정을 관리하세요" />

      <div className="space-y-6 max-w-2xl">
        {/* 프로필 정보 */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">기본 정보</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-4">
              <Avatar className="h-16 w-16">
                <AvatarFallback className="text-xl">민</AvatarFallback>
              </Avatar>
              <Button variant="outline" size="sm">사진 변경</Button>
            </div>

            <Separator />

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="displayName">이름</Label>
                <Input id="displayName" defaultValue="김민지" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="nickname">가족 내 별명</Label>
                <Input id="nickname" defaultValue="엄마" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">전화번호</Label>
                <Input id="phone" defaultValue="010-1234-5678" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="birthDate">생년월일</Label>
                <Input id="birthDate" type="date" defaultValue="1990-03-15" />
              </div>
            </div>

            <Button>저장</Button>
          </CardContent>
        </Card>

        {/* 알림 설정 */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">알림 설정</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">앱 내 알림</p>
                <p className="text-xs text-muted-foreground">대시보드에서 알림을 받습니다</p>
              </div>
              <input type="checkbox" defaultChecked className="h-5 w-5 rounded" />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">카카오톡 알림</p>
                <p className="text-xs text-muted-foreground">카카오톡으로 중요 알림을 받습니다</p>
              </div>
              <input type="checkbox" defaultChecked className="h-5 w-5 rounded" />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">할일 마감 알림</p>
                <p className="text-xs text-muted-foreground">할일 마감 1시간 전에 알림</p>
              </div>
              <input type="checkbox" defaultChecked className="h-5 w-5 rounded" />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">예산 초과 경고</p>
                <p className="text-xs text-muted-foreground">예산의 80% 이상 사용 시 알림</p>
              </div>
              <input type="checkbox" defaultChecked className="h-5 w-5 rounded" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
