import { PageHeader } from "@/components/shared/page-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Check } from "lucide-react"

// 요금제 페이지 (V2 대비 placeholder)
export default function BillingPage() {
  const plans = [
    {
      name: "Free",
      nameKo: "무료",
      price: "₩0",
      period: "영구 무료",
      features: [
        "가족 구성원 최대 6명",
        "모든 기본 모듈 사용",
        "월 100건 거래 기록",
        "인앱 알림",
      ],
      current: true,
    },
    {
      name: "Premium",
      nameKo: "프리미엄",
      price: "₩9,900",
      period: "월",
      features: [
        "가족 구성원 무제한",
        "모든 모듈 + V2 모듈",
        "무제한 거래 기록",
        "카카오톡 알림",
        "문서 아카이빙 10GB",
        "데이터 내보내기",
      ],
      current: false,
    },
    {
      name: "Family Plus",
      nameKo: "패밀리 플러스",
      price: "₩19,900",
      period: "월",
      features: [
        "프리미엄의 모든 기능",
        "문서 아카이빙 100GB",
        "AI 가계부 분석",
        "우선 고객 지원",
        "가족 리포트 자동 생성",
      ],
      current: false,
    },
  ]

  return (
    <div>
      <PageHeader title="요금제" description="현재 플랜을 확인하고 업그레이드하세요" />

      <div className="grid gap-4 md:grid-cols-3">
        {plans.map((plan) => (
          <Card key={plan.name} className={plan.current ? "border-primary ring-1 ring-primary" : ""}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">{plan.nameKo}</CardTitle>
                {plan.current && <Badge>현재 플랜</Badge>}
              </div>
              <div>
                <span className="text-3xl font-bold">{plan.price}</span>
                {plan.period !== "영구 무료" && (
                  <span className="text-muted-foreground">/{plan.period}</span>
                )}
              </div>
              <CardDescription>
                {plan.period === "영구 무료" ? plan.period : `매월 ${plan.price} 결제`}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm">
                    <Check className="h-4 w-4 text-green-500 shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Button
                className="w-full mt-6"
                variant={plan.current ? "outline" : "default"}
                disabled={plan.current}
              >
                {plan.current ? "현재 사용 중" : "업그레이드"}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
