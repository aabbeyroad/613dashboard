"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard, Wallet, Calendar, CheckSquare,
  GraduationCap, ShoppingCart, Sparkles, Settings, ChevronLeft, ChevronRight,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipTrigger, TooltipProvider } from "@/components/ui/tooltip"
import { useState } from "react"

// 아이콘 매핑
const iconMap = {
  LayoutDashboard, Wallet, Calendar, CheckSquare,
  GraduationCap, ShoppingCart, Sparkles, Settings,
} as const

// 사이드바 메뉴 항목
const navItems = [
  { label: "대시보드", href: "/", icon: "LayoutDashboard" },
  { label: "재정", href: "/finance", icon: "Wallet" },
  { label: "일정", href: "/calendar", icon: "Calendar" },
  { label: "할일", href: "/tasks", icon: "CheckSquare" },
  { label: "교육", href: "/education", icon: "GraduationCap" },
  { label: "장보기", href: "/shopping", icon: "ShoppingCart" },
  { label: "집안일", href: "/chores", icon: "Sparkles" },
] as const

export function Sidebar() {
  const pathname = usePathname()
  const [collapsed, setCollapsed] = useState(false)

  return (
    <TooltipProvider delayDuration={0}>
      <aside
        className={cn(
          "hidden md:flex flex-col border-r bg-sidebar text-sidebar-foreground transition-all duration-300",
          collapsed ? "w-16" : "w-60"
        )}
      >
        {/* 로고 영역 */}
        <div className={cn("flex items-center border-b px-4 h-14", collapsed ? "justify-center" : "justify-between")}>
          {!collapsed && (
            <Link href="/" className="font-bold text-lg">
              613
            </Link>
          )}
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={() => setCollapsed(!collapsed)}
          >
            {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </Button>
        </div>

        {/* 네비게이션 메뉴 */}
        <nav className="flex-1 p-2 space-y-1">
          {navItems.map((item) => {
            const Icon = iconMap[item.icon as keyof typeof iconMap]
            // 현재 경로 매칭 (대시보드는 정확히 /, 나머지는 prefix 매칭)
            const isActive = item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href)

            const link = (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
                  isActive
                    ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                    : "text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                  collapsed && "justify-center px-2"
                )}
              >
                <Icon className="h-5 w-5 shrink-0" />
                {!collapsed && <span>{item.label}</span>}
              </Link>
            )

            // 접힌 상태에서는 툴팁 표시
            if (collapsed) {
              return (
                <Tooltip key={item.href}>
                  <TooltipTrigger asChild>{link}</TooltipTrigger>
                  <TooltipContent side="right">{item.label}</TooltipContent>
                </Tooltip>
              )
            }

            return link
          })}
        </nav>

        {/* 하단 설정 메뉴 */}
        <div className="border-t p-2">
          {collapsed ? (
            <Tooltip>
              <TooltipTrigger asChild>
                <Link
                  href="/settings"
                  className={cn(
                    "flex items-center justify-center rounded-lg px-2 py-2 text-sm text-muted-foreground transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                    pathname.startsWith("/settings") && "bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                  )}
                >
                  <Settings className="h-5 w-5" />
                </Link>
              </TooltipTrigger>
              <TooltipContent side="right">설정</TooltipContent>
            </Tooltip>
          ) : (
            <Link
              href="/settings"
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                pathname.startsWith("/settings") && "bg-sidebar-accent text-sidebar-accent-foreground font-medium"
              )}
            >
              <Settings className="h-5 w-5" />
              <span>설정</span>
            </Link>
          )}
        </div>
      </aside>
    </TooltipProvider>
  )
}
