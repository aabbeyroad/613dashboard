// =============================================
// 613 Dashboard - 앱 상수 정의
// UI 문자열, 카테고리, 기본값 등
// =============================================

export const APP_NAME = "613 Dashboard"
export const APP_DESCRIPTION = "맞벌이 부모를 위한 가정 경영 대시보드"

// 사이드바 네비게이션 메뉴
export const NAV_ITEMS = [
  { label: "대시보드", href: "/", icon: "LayoutDashboard" },
  { label: "재정", href: "/finance", icon: "Wallet" },
  { label: "일정", href: "/calendar", icon: "Calendar" },
  { label: "할일", href: "/tasks", icon: "CheckSquare" },
  { label: "교육", href: "/education", icon: "GraduationCap" },
  { label: "장보기", href: "/shopping", icon: "ShoppingCart" },
  { label: "집안일", href: "/chores", icon: "Sparkles" },
] as const

// 가족 역할
export const FAMILY_ROLES = {
  admin: "관리자",
  parent: "부모",
  child: "자녀",
  helper: "도우미",
} as const

// 할일 상태
export const TASK_STATUS = {
  todo: "할 일",
  in_progress: "진행 중",
  done: "완료",
  cancelled: "취소",
} as const

export const TASK_STATUS_COLORS = {
  todo: "bg-slate-100 text-slate-700",
  in_progress: "bg-blue-100 text-blue-700",
  done: "bg-green-100 text-green-700",
  cancelled: "bg-red-100 text-red-700",
} as const

// 할일 우선순위
export const TASK_PRIORITY = {
  low: "낮음",
  medium: "보통",
  high: "높음",
  urgent: "긴급",
} as const

export const TASK_PRIORITY_COLORS = {
  low: "bg-slate-100 text-slate-600",
  medium: "bg-yellow-100 text-yellow-700",
  high: "bg-orange-100 text-orange-700",
  urgent: "bg-red-100 text-red-700",
} as const

// 반복 주기
export const RECURRENCE = {
  none: "반복 없음",
  daily: "매일",
  weekly: "매주",
  biweekly: "격주",
  monthly: "매월",
  yearly: "매년",
} as const

// 거래 유형
export const TRANSACTION_TYPE = {
  income: "수입",
  expense: "지출",
} as const

// 기본 재정 카테고리 (새 가족 생성 시 시드)
export const DEFAULT_FINANCE_CATEGORIES = {
  income: [
    { name: "급여", icon: "Banknote", color: "#22c55e" },
    { name: "부수입", icon: "TrendingUp", color: "#16a34a" },
  ],
  expense: [
    { name: "식비", icon: "UtensilsCrossed", color: "#ef4444" },
    { name: "교통비", icon: "Car", color: "#f97316" },
    { name: "주거비", icon: "Home", color: "#8b5cf6" },
    { name: "교육비", icon: "GraduationCap", color: "#3b82f6" },
    { name: "의료비", icon: "Heart", color: "#ec4899" },
    { name: "문화/여가", icon: "Film", color: "#14b8a6" },
    { name: "쇼핑", icon: "ShoppingBag", color: "#f59e0b" },
    { name: "통신비", icon: "Smartphone", color: "#6366f1" },
    { name: "보험", icon: "Shield", color: "#64748b" },
    { name: "기타", icon: "MoreHorizontal", color: "#94a3b8" },
  ],
} as const

// 기본 집안일 템플릿 (새 가족 생성 시 시드)
export const DEFAULT_CHORE_TEMPLATES = [
  { name: "설거지", icon: "Droplets", frequency: "daily", estimated_minutes: 20, room_or_area: "주방" },
  { name: "빨래", icon: "Shirt", frequency: "every_other_day", estimated_minutes: 30, room_or_area: "세탁실" },
  { name: "청소기 돌리기", icon: "Zap", frequency: "weekly", estimated_minutes: 30, room_or_area: "거실" },
  { name: "화장실 청소", icon: "Bath", frequency: "weekly", estimated_minutes: 20, room_or_area: "화장실" },
  { name: "분리수거", icon: "Recycle", frequency: "weekly", estimated_minutes: 15, room_or_area: "현관" },
  { name: "요리", icon: "ChefHat", frequency: "daily", estimated_minutes: 45, room_or_area: "주방" },
  { name: "장보기", icon: "ShoppingCart", frequency: "weekly", estimated_minutes: 60, room_or_area: "외부" },
  { name: "침구 정리", icon: "Bed", frequency: "weekly", estimated_minutes: 15, room_or_area: "침실" },
] as const

// 일정 유형
export const EVENT_TYPES = {
  family: { label: "가족 행사", color: "#8b5cf6" },
  personal: { label: "개인 일정", color: "#3b82f6" },
  school: { label: "학교/학원", color: "#22c55e" },
  medical: { label: "병원/건강", color: "#ef4444" },
  financial: { label: "재정 관련", color: "#f59e0b" },
  other: { label: "기타", color: "#64748b" },
} as const

// 장보기 카테고리
export const SHOPPING_CATEGORIES = [
  "과일/채소",
  "육류/생선",
  "유제품",
  "음료",
  "간식/과자",
  "냉동식품",
  "조미료/양념",
  "생활용품",
  "위생용품",
  "기타",
] as const

// 요일
export const DAYS_OF_WEEK = {
  mon: "월",
  tue: "화",
  wed: "수",
  thu: "목",
  fri: "금",
  sat: "토",
  sun: "일",
} as const
