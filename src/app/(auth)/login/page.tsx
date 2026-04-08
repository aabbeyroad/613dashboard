"use client"

import { useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import Link from "next/link"

// 로그인 페이지: 카카오/구글 OAuth + 초대코드 입력
export default function LoginPage() {
  const [inviteCode, setInviteCode] = useState("")
  const [loading, setLoading] = useState<string | null>(null)

  const supabase = createClient()

  // OAuth 로그인 처리
  const handleOAuthLogin = async (provider: "kakao" | "google") => {
    setLoading(provider)
    const { error } = await supabase.auth.signInWithOAuth({
      provider,
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    })
    if (error) {
      console.error("로그인 오류:", error.message)
      setLoading(null)
    }
  }

  return (
    <Card>
      <CardHeader className="text-center">
        <CardTitle className="text-2xl font-bold">613 Dashboard</CardTitle>
        <CardDescription>가정 경영 대시보드에 오신 것을 환영합니다</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* 카카오 로그인 */}
        <Button
          className="w-full bg-[#FEE500] text-[#191919] hover:bg-[#FEE500]/90"
          onClick={() => handleOAuthLogin("kakao")}
          disabled={loading !== null}
        >
          {loading === "kakao" ? "로그인 중..." : "카카오로 시작하기"}
        </Button>

        {/* 구글 로그인 */}
        <Button
          variant="outline"
          className="w-full"
          onClick={() => handleOAuthLogin("google")}
          disabled={loading !== null}
        >
          {loading === "google" ? "로그인 중..." : "Google로 시작하기"}
        </Button>

        <div className="relative">
          <Separator />
          <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-2 text-xs text-muted-foreground">
            또는
          </span>
        </div>

        {/* 초대코드 입력 */}
        <div className="space-y-2">
          <p className="text-sm text-muted-foreground text-center">
            초대코드가 있으신가요?
          </p>
          <div className="flex gap-2">
            <Input
              placeholder="초대코드 입력"
              value={inviteCode}
              onChange={(e) => setInviteCode(e.target.value)}
              maxLength={8}
            />
            <Button
              variant="secondary"
              disabled={!inviteCode.trim()}
              asChild
            >
              <Link href={`/invite/${inviteCode.trim()}`}>참여</Link>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
