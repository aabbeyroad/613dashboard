"use client"

import { useState } from "react"
import { PageHeader } from "@/components/shared/page-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Progress } from "@/components/ui/progress"
import {
  ShoppingCart,
  Store,
  ChevronDown,
  ChevronUp,
  Plus,
  Package,
} from "lucide-react"
import { cn } from "@/lib/utils"

interface ShoppingItem {
  id: string
  name: string
  quantity: string
  category: string
  estimatedPrice: number
  checked: boolean
}

interface ShoppingList {
  id: string
  name: string
  store: string
  date: string
  items: ShoppingItem[]
}

const categoryColors: Record<string, string> = {
  유제품: "bg-yellow-100 text-yellow-700",
  과일: "bg-red-100 text-red-700",
  채소: "bg-green-100 text-green-700",
  정육: "bg-rose-100 text-rose-700",
  베이커리: "bg-amber-100 text-amber-700",
  냉동: "bg-cyan-100 text-cyan-700",
  반찬: "bg-orange-100 text-orange-700",
  생활용품: "bg-gray-100 text-gray-700",
}

const initialLists: ShoppingList[] = [
  {
    id: "list1",
    name: "이번 주 장보기",
    store: "이마트",
    date: "2026-04-08",
    items: [
      { id: "i1", name: "우유", quantity: "1L x 2", category: "유제품", estimatedPrice: 5800, checked: true },
      { id: "i2", name: "계란", quantity: "30구 1판", category: "유제품", estimatedPrice: 7900, checked: true },
      { id: "i3", name: "식빵", quantity: "1봉", category: "베이커리", estimatedPrice: 3500, checked: false },
      { id: "i4", name: "사과", quantity: "5개", category: "과일", estimatedPrice: 12000, checked: false },
      { id: "i5", name: "양파", quantity: "1망 (3개)", category: "채소", estimatedPrice: 3800, checked: true },
      { id: "i6", name: "두부", quantity: "1모", category: "반찬", estimatedPrice: 2500, checked: false },
    ],
  },
  {
    id: "list2",
    name: "코스트코 장보기",
    store: "코스트코",
    date: "2026-04-11",
    items: [
      { id: "i7", name: "치즈", quantity: "슬라이스 36매", category: "유제품", estimatedPrice: 12900, checked: false },
      { id: "i8", name: "김치", quantity: "포기김치 5kg", category: "반찬", estimatedPrice: 25900, checked: false },
      { id: "i9", name: "삼겹살", quantity: "1.5kg", category: "정육", estimatedPrice: 28900, checked: false },
      { id: "i10", name: "냉동 만두", quantity: "1.4kg", category: "냉동", estimatedPrice: 15900, checked: true },
      { id: "i11", name: "세제", quantity: "대용량 1개", category: "생활용품", estimatedPrice: 18900, checked: false },
    ],
  },
]

function formatPrice(price: number) {
  return `\u20A9${price.toLocaleString()}`
}

export default function ShoppingPage() {
  const [lists, setLists] = useState(initialLists)
  const [expandedList, setExpandedList] = useState<string | null>("list1")

  function toggleItem(listId: string, itemId: string) {
    setLists((prev) =>
      prev.map((list) =>
        list.id === listId
          ? {
              ...list,
              items: list.items.map((item) =>
                item.id === itemId ? { ...item, checked: !item.checked } : item
              ),
            }
          : list
      )
    )
  }

  function getProgress(list: ShoppingList) {
    const total = list.items.length
    const checked = list.items.filter((i) => i.checked).length
    return { total, checked, percent: total > 0 ? (checked / total) * 100 : 0 }
  }

  function getTotalEstimate(items: ShoppingItem[]) {
    return items.reduce((sum, item) => sum + item.estimatedPrice, 0)
  }

  return (
    <div className="space-y-6">
      <PageHeader title="장보기" description="장보기 목록을 관리하세요">
        <Button size="sm">
          <Plus className="h-4 w-4 mr-1" />
          목록 추가
        </Button>
      </PageHeader>

      <div className="space-y-4">
        {lists.map((list) => {
          const { total, checked, percent } = getProgress(list)
          const isExpanded = expandedList === list.id

          return (
            <Card key={list.id}>
              <CardHeader
                className="cursor-pointer"
                onClick={() => setExpandedList(isExpanded ? null : list.id)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <ShoppingCart className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-base">{list.name}</CardTitle>
                      <div className="flex items-center gap-2 mt-1">
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Store className="h-3 w-3" />
                          {list.store}
                        </div>
                        <span className="text-xs text-muted-foreground">|</span>
                        <span className="text-xs text-muted-foreground">{list.date}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-right hidden sm:block">
                      <p className="text-sm font-medium">
                        {checked}/{total} 완료
                      </p>
                      <p className="text-xs text-muted-foreground">
                        예상 {formatPrice(getTotalEstimate(list.items))}
                      </p>
                    </div>
                    {isExpanded ? (
                      <ChevronUp className="h-4 w-4 text-muted-foreground" />
                    ) : (
                      <ChevronDown className="h-4 w-4 text-muted-foreground" />
                    )}
                  </div>
                </div>
                <Progress value={percent} className="mt-3" />
              </CardHeader>

              {isExpanded && (
                <CardContent>
                  <div className="space-y-2">
                    {list.items.map((item) => (
                      <div
                        key={item.id}
                        className={cn(
                          "flex items-center gap-3 rounded-lg border p-3 transition-colors",
                          item.checked && "bg-muted/50"
                        )}
                      >
                        <Checkbox
                          checked={item.checked}
                          onCheckedChange={() => toggleItem(list.id, item.id)}
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <p
                              className={cn(
                                "text-sm font-medium",
                                item.checked && "line-through text-muted-foreground"
                              )}
                            >
                              {item.name}
                            </p>
                            <Badge
                              variant="secondary"
                              className={cn(
                                "text-[10px]",
                                categoryColors[item.category] ?? ""
                              )}
                            >
                              {item.category}
                            </Badge>
                          </div>
                          <p className="text-xs text-muted-foreground mt-0.5">
                            {item.quantity}
                          </p>
                        </div>
                        <p className="text-sm text-muted-foreground font-mono whitespace-nowrap">
                          {formatPrice(item.estimatedPrice)}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between mt-4 pt-3 border-t">
                    <Button variant="outline" size="sm">
                      <Plus className="h-4 w-4 mr-1" />
                      항목 추가
                    </Button>
                    <div className="flex items-center gap-2 text-sm">
                      <Package className="h-4 w-4 text-muted-foreground" />
                      <span className="text-muted-foreground">예상 합계:</span>
                      <span className="font-semibold">
                        {formatPrice(getTotalEstimate(list.items))}
                      </span>
                    </div>
                  </div>
                </CardContent>
              )}
            </Card>
          )
        })}
      </div>
    </div>
  )
}
