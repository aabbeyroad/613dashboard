"use client"

import { PageHeader } from "@/components/shared/page-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"

// -- Demo data --

interface BudgetCategory {
  id: number
  name: string
  budget: number
  spent: number
  icon: string
}

const budgetCategories: BudgetCategory[] = [
  { id: 1, name: "식비", budget: 600000, spent: 520000, icon: "🍽️" },
  { id: 2, name: "교통", budget: 200000, spent: 180000, icon: "🚗" },
  { id: 3, name: "주거", budget: 900000, spent: 850000, icon: "🏠" },
  { id: 4, name: "교육", budget: 500000, spent: 350000, icon: "📚" },
  { id: 5, name: "문화/여가", budget: 200000, spent: 120000, icon: "🎬" },
  { id: 6, name: "의료/건강", budget: 150000, spent: 45000, icon: "🏥" },
]

function formatCurrency(amount: number) {
  return `₩${amount.toLocaleString()}`
}

function getPercentage(spent: number, budget: number) {
  return Math.round((spent / budget) * 100)
}

function getStatusColor(percentage: number) {
  if (percentage >= 90) return { text: "text-red-600", bg: "bg-red-500", badge: "bg-red-100 text-red-700" }
  if (percentage >= 70) return { text: "text-yellow-600", bg: "bg-yellow-500", badge: "bg-yellow-100 text-yellow-700" }
  return { text: "text-green-600", bg: "bg-green-500", badge: "bg-green-100 text-green-700" }
}

function getStatusLabel(percentage: number) {
  if (percentage >= 90) return "초과 주의"
  if (percentage >= 70) return "주의"
  return "양호"
}

export default function BudgetsPage() {
  const totalBudget = budgetCategories.reduce((sum, c) => sum + c.budget, 0)
  const totalSpent = budgetCategories.reduce((sum, c) => sum + c.spent, 0)
  const totalPercentage = getPercentage(totalSpent, totalBudget)

  return (
    <div className="space-y-6">
      <PageHeader title="예산 관리" description="카테고리별 예산과 지출 현황을 확인하세요">
        <Button>
          <Plus className="h-4 w-4 mr-1" />
          예산 추가
        </Button>
      </PageHeader>

      {/* Total budget summary */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <p className="text-sm text-muted-foreground">이번 달 총 예산</p>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-2xl font-bold">
                  {formatCurrency(totalSpent)}
                </span>
                <span className="text-muted-foreground text-sm">
                  / {formatCurrency(totalBudget)}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div
                className={`text-sm font-semibold px-3 py-1 rounded-full ${
                  getStatusColor(totalPercentage).badge
                }`}
              >
                {totalPercentage}% 사용
              </div>
              <div className="text-sm text-muted-foreground">
                잔여: {formatCurrency(totalBudget - totalSpent)}
              </div>
            </div>
          </div>
          <div className="mt-4">
            <Progress
              value={Math.min(totalPercentage, 100)}
              className="h-3"
            />
          </div>
        </CardContent>
      </Card>

      {/* Budget category grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {budgetCategories.map((category) => {
          const percentage = getPercentage(category.spent, category.budget)
          const status = getStatusColor(percentage)
          const remaining = category.budget - category.spent

          return (
            <Card key={category.id} className="hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{category.icon}</span>
                    <CardTitle className="text-base">{category.name}</CardTitle>
                  </div>
                  <span
                    className={`text-xs font-semibold px-2 py-0.5 rounded-full ${status.badge}`}
                  >
                    {getStatusLabel(percentage)}
                  </span>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-baseline justify-between">
                  <span className="text-lg font-bold">
                    {formatCurrency(category.spent)}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    / {formatCurrency(category.budget)}
                  </span>
                </div>

                <div className="relative">
                  <Progress
                    value={Math.min(percentage, 100)}
                    className={`h-2.5 [&>div]:${status.bg}`}
                  />
                </div>

                <div className="flex items-center justify-between text-xs">
                  <span className={`font-semibold ${status.text}`}>
                    {percentage}% 사용
                  </span>
                  <span className="text-muted-foreground">
                    {remaining >= 0
                      ? `잔여 ${formatCurrency(remaining)}`
                      : `${formatCurrency(Math.abs(remaining))} 초과`}
                  </span>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
