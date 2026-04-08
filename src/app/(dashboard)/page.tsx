import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  Wallet, Calendar, CheckSquare, GraduationCap,
  ShoppingCart, Sparkles, ArrowRight, TrendingUp, TrendingDown,
} from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

// 대시보드 홈: 모든 모듈의 요약 위젯
export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* 인사 메시지 */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">안녕하세요!</h1>
        <p className="text-muted-foreground">오늘의 가정 현황을 확인하세요.</p>
      </div>

      {/* 위젯 그리드 */}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {/* 재정 위젯 */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">이번 달 지출</CardTitle>
            <Wallet className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">&#8361;1,234,000</div>
            <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
              <TrendingDown className="h-3 w-3 text-green-500" />
              <span>지난 달 대비 12% 절약</span>
            </div>
            <div className="mt-3">
              <div className="flex justify-between text-xs mb-1">
                <span className="text-muted-foreground">예산 대비</span>
                <span className="font-medium">62%</span>
              </div>
              <Progress value={62} />
            </div>
            <Button variant="ghost" size="sm" className="mt-2 w-full" asChild>
              <Link href="/finance">
                자세히 보기 <ArrowRight className="ml-1 h-3 w-3" />
              </Link>
            </Button>
          </CardContent>
        </Card>

        {/* 오늘의 일정 위젯 */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">오늘의 일정</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-blue-500" />
                <span className="text-sm">소아과 정기 검진 - 오후 2:00</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-green-500" />
                <span className="text-sm">수학 학원 - 오후 4:00</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-purple-500" />
                <span className="text-sm">가족 저녁 식사 - 오후 7:00</span>
              </div>
            </div>
            <Button variant="ghost" size="sm" className="mt-2 w-full" asChild>
              <Link href="/calendar">
                전체 일정 <ArrowRight className="ml-1 h-3 w-3" />
              </Link>
            </Button>
          </CardContent>
        </Card>

        {/* 할일 위젯 */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">할일 현황</CardTitle>
            <CheckSquare className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="flex gap-2 mb-3">
              <Badge variant="secondary" className="bg-blue-100 text-blue-700">진행 중 3</Badge>
              <Badge variant="secondary" className="bg-orange-100 text-orange-700">긴급 1</Badge>
              <Badge variant="secondary" className="bg-green-100 text-green-700">완료 5</Badge>
            </div>
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-sm">
                <div className="h-1.5 w-1.5 rounded-full bg-red-500" />
                <span>아이 예방접종 예약</span>
                <Badge variant="outline" className="ml-auto text-[10px]">긴급</Badge>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <div className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                <span>자동차 보험 갱신</span>
              </div>
            </div>
            <Button variant="ghost" size="sm" className="mt-2 w-full" asChild>
              <Link href="/tasks">
                전체 보기 <ArrowRight className="ml-1 h-3 w-3" />
              </Link>
            </Button>
          </CardContent>
        </Card>

        {/* 교육 위젯 */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">오늘의 학원</CardTitle>
            <GraduationCap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between items-center text-sm">
                <span>영어 학원</span>
                <span className="text-muted-foreground">15:00 - 16:30</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span>수학 학원</span>
                <span className="text-muted-foreground">17:00 - 18:30</span>
              </div>
              <div className="mt-2 p-2 bg-amber-50 rounded text-xs text-amber-700">
                미완료 숙제 2개
              </div>
            </div>
            <Button variant="ghost" size="sm" className="mt-2 w-full" asChild>
              <Link href="/education">
                교육 관리 <ArrowRight className="ml-1 h-3 w-3" />
              </Link>
            </Button>
          </CardContent>
        </Card>

        {/* 장보기 위젯 */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">장보기 목록</CardTitle>
            <ShoppingCart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>이번 주 장보기</span>
                  <span className="text-muted-foreground">3/8 완료</span>
                </div>
                <Progress value={37.5} />
              </div>
              <div className="text-xs text-muted-foreground">
                우유, 계란, 식빵, 사과, 양파 외 3개
              </div>
            </div>
            <Button variant="ghost" size="sm" className="mt-2 w-full" asChild>
              <Link href="/shopping">
                목록 보기 <ArrowRight className="ml-1 h-3 w-3" />
              </Link>
            </Button>
          </CardContent>
        </Card>

        {/* 집안일 위젯 */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">오늘의 집안일</CardTitle>
            <Sparkles className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="h-6 w-6 rounded-full bg-blue-100 flex items-center justify-center text-[10px]">엄</div>
                  <span>설거지</span>
                </div>
                <Badge variant="secondary" className="bg-green-100 text-green-700 text-[10px]">완료</Badge>
              </div>
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="h-6 w-6 rounded-full bg-green-100 flex items-center justify-center text-[10px]">아</div>
                  <span>청소기 돌리기</span>
                </div>
                <Badge variant="outline" className="text-[10px]">대기</Badge>
              </div>
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="h-6 w-6 rounded-full bg-blue-100 flex items-center justify-center text-[10px]">엄</div>
                  <span>빨래</span>
                </div>
                <Badge variant="outline" className="text-[10px]">대기</Badge>
              </div>
            </div>
            <Button variant="ghost" size="sm" className="mt-2 w-full" asChild>
              <Link href="/chores">
                집안일 관리 <ArrowRight className="ml-1 h-3 w-3" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
