"use client"

import { useState } from "react"
import { PageHeader } from "@/components/shared/page-header"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Plus, ArrowUpRight, ArrowDownRight } from "lucide-react"

// -- Demo data --

interface Transaction {
  id: number
  date: string
  description: string
  category: string
  amount: number
  type: "income" | "expense"
  memo: string
}

const demoTransactions: Transaction[] = [
  {
    id: 1,
    date: "2026-04-08",
    description: "이마트 장보기",
    category: "식비",
    amount: -87400,
    type: "expense",
    memo: "주간 식료품",
  },
  {
    id: 2,
    date: "2026-04-07",
    description: "4월 급여",
    category: "급여",
    amount: 4200000,
    type: "income",
    memo: "정기 급여",
  },
  {
    id: 3,
    date: "2026-04-06",
    description: "교통카드 충전",
    category: "교통",
    amount: -50000,
    type: "expense",
    memo: "티머니 충전",
  },
  {
    id: 4,
    date: "2026-04-05",
    description: "넷플릭스 구독",
    category: "문화/여가",
    amount: -17000,
    type: "expense",
    memo: "월 구독료",
  },
  {
    id: 5,
    date: "2026-04-04",
    description: "영어 학원비",
    category: "교육",
    amount: -180000,
    type: "expense",
    memo: "4월 수강료",
  },
  {
    id: 6,
    date: "2026-04-03",
    description: "용돈",
    category: "기타 수입",
    amount: 300000,
    type: "income",
    memo: "부모님 용돈",
  },
  {
    id: 7,
    date: "2026-04-02",
    description: "GS25 편의점",
    category: "식비",
    amount: -8500,
    type: "expense",
    memo: "간식 구매",
  },
  {
    id: 8,
    date: "2026-04-01",
    description: "관리비",
    category: "주거",
    amount: -185000,
    type: "expense",
    memo: "4월 아파트 관리비",
  },
]

function formatCurrency(amount: number) {
  return `${amount < 0 ? "-" : ""}₩${Math.abs(amount).toLocaleString()}`
}

export default function TransactionsPage() {
  const [filterType, setFilterType] = useState<string>("all")
  const [dialogOpen, setDialogOpen] = useState(false)

  const filtered = demoTransactions.filter((tx) => {
    if (filterType === "all") return true
    return tx.type === filterType
  })

  return (
    <div className="space-y-6">
      <PageHeader title="수입/지출 내역" description="거래 내역을 조회하고 관리하세요">
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-1" />
              추가
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[480px]">
            <DialogHeader>
              <DialogTitle>새 거래 추가</DialogTitle>
              <DialogDescription>
                수입 또는 지출 내역을 입력하세요.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="tx-type">유형</Label>
                  <Select defaultValue="expense">
                    <SelectTrigger id="tx-type">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="income">수입</SelectItem>
                      <SelectItem value="expense">지출</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="tx-date">날짜</Label>
                  <Input id="tx-date" type="date" defaultValue="2026-04-08" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="tx-desc">항목</Label>
                <Input id="tx-desc" placeholder="거래 내용을 입력하세요" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="tx-category">카테고리</Label>
                  <Select>
                    <SelectTrigger id="tx-category">
                      <SelectValue placeholder="선택" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="food">식비</SelectItem>
                      <SelectItem value="transport">교통</SelectItem>
                      <SelectItem value="housing">주거</SelectItem>
                      <SelectItem value="education">교육</SelectItem>
                      <SelectItem value="culture">문화/여가</SelectItem>
                      <SelectItem value="salary">급여</SelectItem>
                      <SelectItem value="other">기타</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="tx-amount">금액</Label>
                  <Input
                    id="tx-amount"
                    type="number"
                    placeholder="0"
                    min={0}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="tx-memo">메모</Label>
                <Textarea
                  id="tx-memo"
                  placeholder="메모를 입력하세요 (선택)"
                  rows={2}
                />
              </div>
            </div>
            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => setDialogOpen(false)}
              >
                취소
              </Button>
              <Button onClick={() => setDialogOpen(false)}>저장</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </PageHeader>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="w-full sm:w-[180px]">
              <Label className="text-xs text-muted-foreground mb-1.5 block">
                유형
              </Label>
              <Select
                value={filterType}
                onValueChange={setFilterType}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">전체</SelectItem>
                  <SelectItem value="income">수입</SelectItem>
                  <SelectItem value="expense">지출</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="w-full sm:w-[180px]">
              <Label className="text-xs text-muted-foreground mb-1.5 block">
                시작일
              </Label>
              <Input type="date" defaultValue="2026-04-01" />
            </div>
            <div className="w-full sm:w-[180px]">
              <Label className="text-xs text-muted-foreground mb-1.5 block">
                종료일
              </Label>
              <Input type="date" defaultValue="2026-04-08" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Transactions Table */}
      <Card>
        <CardContent className="pt-6">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b text-left">
                  <th className="pb-3 text-sm font-medium text-muted-foreground">
                    날짜
                  </th>
                  <th className="pb-3 text-sm font-medium text-muted-foreground">
                    항목
                  </th>
                  <th className="pb-3 text-sm font-medium text-muted-foreground">
                    카테고리
                  </th>
                  <th className="pb-3 text-sm font-medium text-muted-foreground text-right">
                    금액
                  </th>
                  <th className="pb-3 text-sm font-medium text-muted-foreground hidden sm:table-cell">
                    메모
                  </th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((tx) => (
                  <tr
                    key={tx.id}
                    className="border-b last:border-0 hover:bg-muted/50 transition-colors"
                  >
                    <td className="py-3 text-sm text-muted-foreground whitespace-nowrap">
                      {tx.date}
                    </td>
                    <td className="py-3">
                      <div className="flex items-center gap-2">
                        <div
                          className={`flex h-6 w-6 items-center justify-center rounded-full ${
                            tx.type === "income"
                              ? "bg-green-100 text-green-600"
                              : "bg-red-100 text-red-600"
                          }`}
                        >
                          {tx.type === "income" ? (
                            <ArrowUpRight className="h-3 w-3" />
                          ) : (
                            <ArrowDownRight className="h-3 w-3" />
                          )}
                        </div>
                        <span className="text-sm font-medium">
                          {tx.description}
                        </span>
                      </div>
                    </td>
                    <td className="py-3">
                      <Badge variant="secondary" className="text-xs">
                        {tx.category}
                      </Badge>
                    </td>
                    <td
                      className={`py-3 text-sm font-semibold text-right whitespace-nowrap ${
                        tx.type === "income"
                          ? "text-green-600"
                          : "text-red-600"
                      }`}
                    >
                      {tx.type === "income" ? "+" : ""}
                      {formatCurrency(tx.amount)}
                    </td>
                    <td className="py-3 text-sm text-muted-foreground hidden sm:table-cell">
                      {tx.memo}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {filtered.length === 0 && (
            <div className="text-center py-8 text-muted-foreground text-sm">
              조건에 맞는 거래 내역이 없습니다.
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
