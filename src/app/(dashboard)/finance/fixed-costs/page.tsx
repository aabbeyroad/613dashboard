import { PageHeader } from "@/components/shared/page-header"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"

// -- Demo data --

interface FixedCost {
  id: number
  name: string
  amount: number
  cycle: string
  paymentDay: string
  active: boolean
}

const fixedCosts: FixedCost[] = [
  {
    id: 1,
    name: "월세",
    amount: 650000,
    cycle: "매월",
    paymentDay: "매월 1일",
    active: true,
  },
  {
    id: 2,
    name: "관리비",
    amount: 185000,
    cycle: "매월",
    paymentDay: "매월 15일",
    active: true,
  },
  {
    id: 3,
    name: "자동차 보험",
    amount: 89000,
    cycle: "매월",
    paymentDay: "매월 20일",
    active: true,
  },
  {
    id: 4,
    name: "통신비",
    amount: 62000,
    cycle: "매월",
    paymentDay: "매월 25일",
    active: true,
  },
  {
    id: 5,
    name: "영어 학원비",
    amount: 180000,
    cycle: "매월",
    paymentDay: "매월 5일",
    active: true,
  },
  {
    id: 6,
    name: "넷플릭스",
    amount: 17000,
    cycle: "매월",
    paymentDay: "매월 12일",
    active: false,
  },
]

function formatCurrency(amount: number) {
  return `₩${amount.toLocaleString()}`
}

export default function FixedCostsPage() {
  const activeTotal = fixedCosts
    .filter((c) => c.active)
    .reduce((sum, c) => sum + c.amount, 0)

  const activeCount = fixedCosts.filter((c) => c.active).length

  return (
    <div className="space-y-6">
      <PageHeader title="고정비 관리" description="매월 반복되는 고정 지출을 관리하세요">
        <Button>
          <Plus className="h-4 w-4 mr-1" />
          고정비 추가
        </Button>
      </PageHeader>

      {/* Summary */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">월 고정비 합계</p>
            <p className="text-2xl font-bold mt-1">
              {formatCurrency(activeTotal)}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">활성 항목</p>
            <p className="text-2xl font-bold mt-1">{activeCount}건</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">비활성 항목</p>
            <p className="text-2xl font-bold mt-1">
              {fixedCosts.length - activeCount}건
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Fixed costs table */}
      <Card>
        <CardContent className="pt-6">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b text-left">
                  <th className="pb-3 text-sm font-medium text-muted-foreground">
                    항목
                  </th>
                  <th className="pb-3 text-sm font-medium text-muted-foreground text-right">
                    금액
                  </th>
                  <th className="pb-3 text-sm font-medium text-muted-foreground hidden sm:table-cell">
                    주기
                  </th>
                  <th className="pb-3 text-sm font-medium text-muted-foreground hidden sm:table-cell">
                    납부일
                  </th>
                  <th className="pb-3 text-sm font-medium text-muted-foreground text-center">
                    상태
                  </th>
                </tr>
              </thead>
              <tbody>
                {fixedCosts.map((cost) => (
                  <tr
                    key={cost.id}
                    className={`border-b last:border-0 hover:bg-muted/50 transition-colors ${
                      !cost.active ? "opacity-60" : ""
                    }`}
                  >
                    <td className="py-3">
                      <span className="text-sm font-medium">{cost.name}</span>
                    </td>
                    <td className="py-3 text-sm font-semibold text-right whitespace-nowrap">
                      {formatCurrency(cost.amount)}
                    </td>
                    <td className="py-3 text-sm text-muted-foreground hidden sm:table-cell">
                      {cost.cycle}
                    </td>
                    <td className="py-3 text-sm text-muted-foreground hidden sm:table-cell">
                      {cost.paymentDay}
                    </td>
                    <td className="py-3 text-center">
                      <Badge
                        variant={cost.active ? "default" : "secondary"}
                        className={
                          cost.active
                            ? "bg-green-100 text-green-700 hover:bg-green-100"
                            : "bg-gray-100 text-gray-500 hover:bg-gray-100"
                        }
                      >
                        {cost.active ? "활성" : "비활성"}
                      </Badge>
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
