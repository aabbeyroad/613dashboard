"use client"

import { useState } from "react"
import { PageHeader } from "@/components/shared/page-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Copy, Plus, UserPlus } from "lucide-react"

// 데모 가족 구성원
const members = [
  { id: "1", display_name: "김민지", nickname: "엄마", role: "admin", avatar: "민" },
  { id: "2", display_name: "이준호", nickname: "아빠", role: "parent", avatar: "준" },
  { id: "3", display_name: "이민준", nickname: "민준이", role: "child", avatar: "준" },
  { id: "4", display_name: "이서연", nickname: "서연이", role: "child", avatar: "연" },
]

const roleLabels: Record<string, string> = {
  admin: "관리자",
  parent: "부모",
  child: "자녀",
  helper: "도우미",
}

const roleColors: Record<string, string> = {
  admin: "bg-purple-100 text-purple-700",
  parent: "bg-blue-100 text-blue-700",
  child: "bg-green-100 text-green-700",
  helper: "bg-gray-100 text-gray-700",
}

export default function FamilySettingsPage() {
  const [inviteCode] = useState("ABC123")
  const [copied, setCopied] = useState(false)

  const copyCode = () => {
    navigator.clipboard.writeText(inviteCode)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div>
      <PageHeader title="가족 관리" description="가족 구성원을 관리하고 새 멤버를 초대하세요" />

      <div className="space-y-6">
        {/* 초대코드 */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <UserPlus className="h-5 w-5" />
              가족 초대
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-3">
              아래 초대코드를 공유하여 가족 구성원을 초대하세요. 코드는 7일간 유효합니다.
            </p>
            <div className="flex gap-2">
              <Input value={inviteCode} readOnly className="font-mono text-lg tracking-widest max-w-[200px]" />
              <Button variant="outline" onClick={copyCode}>
                <Copy className="mr-1 h-4 w-4" />
                {copied ? "복사됨!" : "복사"}
              </Button>
              <Button>
                <Plus className="mr-1 h-4 w-4" />
                새 코드 생성
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* 구성원 목록 */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">가족 구성원 ({members.length}명)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {members.map((member) => (
                <div key={member.id} className="flex items-center gap-3 p-3 rounded-lg border">
                  <Avatar className="h-10 w-10">
                    <AvatarFallback>{member.avatar}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-sm">{member.display_name}</span>
                      <span className="text-xs text-muted-foreground">({member.nickname})</span>
                    </div>
                  </div>
                  <Badge className={roleColors[member.role]} variant="secondary">
                    {roleLabels[member.role]}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* 가족 정보 */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">가족 정보</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <label className="text-sm font-medium">가족 이름</label>
              <Input defaultValue="김씨네 가족" className="mt-1" />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">현재 플랜</p>
                <p className="text-xs text-muted-foreground">무료 플랜 - 최대 6명</p>
              </div>
              <Badge variant="secondary">Free</Badge>
            </div>
            <Button className="w-full sm:w-auto">저장</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
