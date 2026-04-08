import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Wallet, Calendar, CheckSquare, GraduationCap,
  ShoppingCart, Sparkles, ArrowRight, Shield, Zap, Users,
} from "lucide-react"

// 랜딩 페이지: SaaS 마케팅 페이지
export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* 네비게이션 */}
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center justify-between mx-auto px-4">
          <Link href="/" className="font-bold text-xl">
            613 Dashboard
          </Link>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/login">로그인</Link>
            </Button>
            <Button size="sm" asChild>
              <Link href="/login">무료로 시작하기</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* 히어로 섹션 */}
      <section className="container mx-auto px-4 py-20 md:py-32 text-center">
        <Badge variant="secondary" className="mb-4">
          맞벌이 부모를 위한 가정 경영 솔루션
        </Badge>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight max-w-3xl mx-auto leading-tight">
          가정을 회사처럼
          <br />
          <span className="text-primary/70">체계적으로 관리하세요</span>
        </h1>
        <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
          재정, 일정, 할일, 교육, 장보기, 집안일까지.
          흩어진 가정의 모든 업무를 하나의 대시보드에서 관리하세요.
          부부가 함께 쓰는 가정 경영 그룹웨어입니다.
        </p>
        <div className="mt-8 flex gap-4 justify-center">
          <Button size="lg" asChild>
            <Link href="/login">
              무료로 시작하기 <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="#features">기능 살펴보기</Link>
          </Button>
        </div>
        <p className="mt-4 text-sm text-muted-foreground">
          신용카드 없이 무료로 시작. 언제든 업그레이드.
        </p>
      </section>

      {/* 기능 소개 */}
      <section id="features" className="container mx-auto px-4 py-20 border-t">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold">가정 경영에 필요한 모든 것</h2>
          <p className="mt-3 text-muted-foreground">
            6개의 핵심 모듈로 가정의 모든 업무를 체계적으로 관리합니다
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[
            {
              icon: Wallet,
              title: "재정 관리",
              description: "수입/지출 추적, 예산 설정, 고정비 관리. 돈이 어디로 가는지 한눈에 파악하세요.",
              color: "bg-green-100 text-green-600",
            },
            {
              icon: Calendar,
              title: "일정 관리",
              description: "가족 공유 캘린더로 병원, 학교, 가족 행사를 놓치지 마세요.",
              color: "bg-blue-100 text-blue-600",
            },
            {
              icon: CheckSquare,
              title: "할일 관리",
              description: "칸반보드로 가족 할일을 관리하고 담당자를 배정하세요.",
              color: "bg-purple-100 text-purple-600",
            },
            {
              icon: GraduationCap,
              title: "교육 관리",
              description: "아이별 학원 시간표, 숙제 추적, 학비 관리를 한곳에서.",
              color: "bg-amber-100 text-amber-600",
            },
            {
              icon: ShoppingCart,
              title: "장보기",
              description: "실시간 공유 장보기 목록. 마트에서 부부가 동시에 확인 가능.",
              color: "bg-cyan-100 text-cyan-600",
            },
            {
              icon: Sparkles,
              title: "집안일 분담",
              description: "청소, 빨래, 설거지 로테이션. 공평하게 나누고 추적하세요.",
              color: "bg-pink-100 text-pink-600",
            },
          ].map((feature) => (
            <Card key={feature.title} className="hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <div className={`rounded-lg p-3 w-fit ${feature.color}`}>
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-lg font-semibold">{feature.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* 장점 섹션 */}
      <section className="bg-slate-50 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold">왜 613 Dashboard인가요?</h2>
          </div>
          <div className="grid gap-8 md:grid-cols-3 max-w-4xl mx-auto">
            {[
              {
                icon: Users,
                title: "가족 모두 함께",
                description: "부부는 물론 자녀, 도우미까지. 각자의 역할에 맞는 권한으로 참여합니다.",
              },
              {
                icon: Zap,
                title: "실시간 동기화",
                description: "장보기 목록 수정, 할일 완료 등 모든 변경사항이 즉시 반영됩니다.",
              },
              {
                icon: Shield,
                title: "안전한 데이터",
                description: "가족별 완벽한 데이터 격리. 다른 가족의 데이터는 절대 볼 수 없습니다.",
              },
            ].map((item) => (
              <div key={item.title} className="text-center">
                <div className="mx-auto rounded-full bg-primary/10 p-4 w-fit">
                  <item.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="mt-4 font-semibold text-lg">{item.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-3xl font-bold">지금 바로 시작하세요</h2>
        <p className="mt-3 text-muted-foreground max-w-lg mx-auto">
          회원가입 30초. 카카오 또는 구글 계정으로 바로 시작할 수 있습니다.
        </p>
        <Button size="lg" className="mt-6" asChild>
          <Link href="/login">
            무료로 시작하기 <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </section>

      {/* 푸터 */}
      <footer className="border-t py-8">
        <div className="container mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            &copy; 2026 613 Dashboard. All rights reserved.
          </p>
          <div className="flex gap-4 text-sm text-muted-foreground">
            <Link href="#" className="hover:text-foreground">이용약관</Link>
            <Link href="#" className="hover:text-foreground">개인정보처리방침</Link>
            <Link href="#" className="hover:text-foreground">문의하기</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
