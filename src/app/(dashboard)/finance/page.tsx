"use client"

import { PageHeader } from "@/components/shared/page-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  TrendingUp,
  TrendingDown,
  Wallet,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react"
import Link from "next/link"
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip as RechartsTooltip,
} from "recharts"

// -- Demo data --

const expenseByCategory = [
  { name: "식비", value: 520000, color: "#f97316" },
  { name: "교통", value: 180000, color: "#3b82f6" },
  { name: "주거", value: 850000, color: "#8b5cf6" },
  { name: "교육", value: 350000, color: "#10b981" },
  { name: "문화/여가", value: 120000, color: "#ec4899" },
  { name: "기타", value: 95000, color: "#6b7280" },
]

const recentTransactions = [
  {
    id: 1,
    date: "2026-04-08",
    description: "이마트 장보기",
    category: "식비",
    amount: -87400,
    type: "expense" as const,
  },
  {
    id: 2,
    date: "2026-04-07",
    description: "4월 급여",
    category: "급여",
    amount: 4200000,
    type: "income" as const,
  },
  {
    id: 3,
    date: "2026-04-06",
    description: "교통카드 충전",
    category: "교통",
    amount: -50000,
    type: "expense" as const,
  },
  {
    id: 4,
    date: "2026-04-05",
    description: "넷플릭스 구독",
    category: "문화/여가",
    amount: -17000,
    type: "expense" as const,
  },
  {
    id: 5,
    date: "2026-04-04",
    description: "영어 학원비",
    category: "교육",
    amount: -180000,
    type: "expense" as const,
  },
  {
    id: 6,
    date: "2026-04-03",
    description: "용돈",
    category: "기타 수입",
    amount: 300000,
    type: "income" as const,
  },
]

const monthlyIncome = 4500000
const monthlyExpense = 2115000
const balance = monthlyIncome - monthlyExpense

function formatCurrency(amount: number) {
  return `${amount < 0 ? "-" : ""}₩${Math.abs(amount).toLocaleString()}`
}

export default function FinancePage() {
  return (
    <div className="space-y-6">
      <PageHeader title="재정" description="수입/지출을 관리하세요" />

      <Tabs defaultValue="overview">
        <TabsList>
          <TabsTrigger value="overview">개요</TabsTrigger>
          <TabsTrigger value="transactions" asChild>
            <Link href="/finance/transactions">수입/지출</Link>
          </TabsTrigger>
          <TabsTrigger value="budgets" asChild>
            <Link href="/finance/budgets">예산</Link>
          </TabsTrigger>
          <TabsTrigger value="fixed-costs" asChild>
            <Link href="/finance/fixed-costs">고정비</Link>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Summary cards */}
          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">
                  이번 달 수입
                </CardTitle>
                <TrendingUp className="h-4 w-4 text-green-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">
                  {formatCurrency(monthlyIncome)}
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  <span className="text-green-500 inline-flex items-center">
                    <ArrowUpRight className="h-3 w-3 mr-0.5" />
                    5.2%
                  </span>{" "}
                  지난 달 대비
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">
                  이번 달 지출
                </CardTitle>
                <TrendingDown className="h-4 w-4 text-red-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-600">
                  {formatCurrency(monthlyExpense)}
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  <span className="text-green-500 inline-flex items-center">
                    <ArrowDownRight className="h-3 w-3 mr-0.5" />
                    8.1%
                  </span>{" "}
                  지난 달 대비 절약
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">잔액</CardTitle>
                <Wallet className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {formatCurrency(balance)}
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  수입의{" "}
                  {Math.round((balance / monthlyIncome) * 100)}%를 저축 중
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Chart & Recent Transactions */}
          <div className="grid gap-4 lg:grid-cols-2">
            {/* Expense Pie Chart */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">카테고리별 지출</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[280px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={expenseByCategory}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={100}
                        paddingAngle={3}
                        dataKey="value"
                      >
                        {expenseByCategory.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <RechartsTooltip
                        formatter={(value) => [
                          formatCurrency(Number(value)),
                          "",
                        ]}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex flex-wrap gap-3 mt-2 justify-center">
                  {expenseByCategory.map((entry) => (
                    <div
                      key={entry.name}
                      className="flex items-center gap-1.5 text-xs"
                    >
                      <div
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: entry.color }}
                      />
                      <span className="text-muted-foreground">
                        {entry.name}
                      </span>
                      <span className="font-medium">
                        {formatCurrency(entry.value)}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Transactions */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-base">최근 거래 내역</CardTitle>
                <Button variant="ghost" size="sm" asChild>
                  <Link href="/finance/transactions">전체 보기</Link>
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {recentTransactions.map((tx) => (
                    <div
                      key={tx.id}
                      className="flex items-center justify-between"
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`flex h-8 w-8 items-center justify-center rounded-full ${
                            tx.type === "income"
                              ? "bg-green-100 text-green-600"
                              : "bg-red-100 text-red-600"
                          }`}
                        >
                          {tx.type === "income" ? (
                            <ArrowUpRight className="h-4 w-4" />
                          ) : (
                            <ArrowDownRight className="h-4 w-4" />
                          )}
                        </div>
                        <div>
                          <p className="text-sm font-medium">
                            {tx.description}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {tx.date} &middot; {tx.category}
                          </p>
                        </div>
                      </div>
                      <span
                        className={`text-sm font-semibold ${
                          tx.type === "income"
                            ? "text-green-600"
                            : "text-red-600"
                        }`}
                      >
                        {tx.type === "income" ? "+" : ""}
                        {formatCurrency(tx.amount)}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
