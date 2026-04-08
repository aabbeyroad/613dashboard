import { PageHeader } from "@/components/shared/page-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Users, UserCircle, CreditCard } from "lucide-react"
import Link from "next/link"

// 설정 메인 페이지: 각 설정 카테고리로의 링크
export default function SettingsPage() {
  const settingsCards = [
    {
      title: "가족 관리",
      description: "가족 구성원을 관리하고 초대코드를 생성하세요",
      icon: Users,
      href: "/settings/family",
    },
    {
      title: "프로필 설정",
      description: "이름, 알림 설정 등 개인 프로필을 관리하세요",
      icon: UserCircle,
      href: "/settings/profile",
    },
    {
      title: "요금제",
      description: "현재 플랜을 확인하고 업그레이드하세요",
      icon: CreditCard,
      href: "/settings/billing",
    },
  ]

  return (
    <div>
      <PageHeader title="설정" description="계정과 가족 설정을 관리하세요" />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {settingsCards.map((card) => (
          <Link key={card.href} href={card.href}>
            <Card className="hover:border-primary/50 transition-colors cursor-pointer h-full">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-primary/10 p-2">
                    <card.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-base">{card.title}</CardTitle>
                    <CardDescription className="text-xs">{card.description}</CardDescription>
                  </div>
                </div>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  )
}
