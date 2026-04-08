"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard, Wallet, Calendar, CheckSquare,
  GraduationCap, ShoppingCart, Sparkles, Settings, X,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

const iconMap = {
  LayoutDashboard, Wallet, Calendar, CheckSquare,
  GraduationCap, ShoppingCart, Sparkles, Settings,
} as const

const navItems = [
  { label: "대시보드", href: "/", icon: "LayoutDashboard" },
  { label: "재정", href: "/finance", icon: "Wallet" },
  { label: "일정", href: "/calendar", icon: "Calendar" },
  { label: "할일", href: "/tasks", icon: "CheckSquare" },
  { label: "교육", href: "/education", icon: "GraduationCap" },
  { label: "장보기", href: "/shopping", icon: "ShoppingCart" },
  { label: "집안일", href: "/chores", icon: "Sparkles" },
  { label: "설정", href: "/settings", icon: "Settings" },
] as const

interface MobileNavProps {
  open: boolean
  onClose: () => void
}

// 모바일 사이드 패널 네비게이션
export function MobileNav({ open, onClose }: MobileNavProps) {
  const pathname = usePathname()

  if (!open) return null

  return (
    <>
      {/* 오버레이 */}
      <div className="fixed inset-0 z-50 bg-black/50 md:hidden" onClick={onClose} />

      {/* 슬라이드 패널 */}
      <div className="fixed inset-y-0 left-0 z-50 w-64 bg-background shadow-xl md:hidden animate-in slide-in-from-left">
        <div className="flex items-center justify-between border-b px-4 h-14">
          <span className="font-bold text-lg">613 Dashboard</span>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="h-5 w-5" />
          </Button>
        </div>

        <nav className="p-2 space-y-1">
          {navItems.map((item) => {
            const Icon = iconMap[item.icon as keyof typeof iconMap]
            const isActive = item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href)

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors",
                  isActive
                    ? "bg-accent text-accent-foreground font-medium"
                    : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                )}
              >
                <Icon className="h-5 w-5 shrink-0" />
                <span>{item.label}</span>
              </Link>
            )
          })}
        </nav>
      </div>
    </>
  )
}
