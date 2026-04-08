// =============================================
// 613 Dashboard - 공통 타입 정의
// Supabase 자동 생성 타입이 없는 동안 사용할 수동 타입
// =============================================

// 가족 역할
export type FamilyRole = "admin" | "parent" | "child" | "helper"

// 구독 플랜
export type SubscriptionPlan = "free" | "premium" | "family_plus"

// 반복 주기
export type RecurrenceType = "none" | "daily" | "weekly" | "biweekly" | "monthly" | "yearly"

// 할일 상태
export type TaskStatus = "todo" | "in_progress" | "done" | "cancelled"

// 할일 우선순위
export type TaskPriority = "low" | "medium" | "high" | "urgent"

// 거래 유형
export type TransactionType = "income" | "expense"

// 일정 유형
export type EventType = "family" | "personal" | "school" | "medical" | "financial" | "other"

// 요일
export type DayOfWeek = "mon" | "tue" | "wed" | "thu" | "fri" | "sat" | "sun"

// 집안일 빈도
export type ChoreFrequency = "daily" | "every_other_day" | "weekly" | "biweekly" | "monthly"

// 장보기 항목 상태
export type ShoppingItemStatus = "pending" | "purchased" | "skipped"

// 알림 채널
export type NotificationChannel = "in_app" | "kakao" | "both"

// 알림 유형
export type NotificationType =
  | "task_assigned"
  | "task_due_soon"
  | "event_reminder"
  | "chore_assigned"
  | "shopping_added"
  | "budget_warning"
  | "homework_due"
  | "family_invite"
  | "system"

// ---- 도메인 모델 ----

export interface Family {
  id: string
  name: string
  plan: SubscriptionPlan
  max_members: number
  created_at: string
  updated_at: string
}

export interface Profile {
  id: string
  family_id: string | null
  display_name: string
  avatar_url: string | null
  role: FamilyRole
  nickname: string | null
  birth_date: string | null
  phone: string | null
  is_child: boolean
  notification_kakao: boolean
  notification_inapp: boolean
  created_at: string
  updated_at: string
}

export interface Invitation {
  id: string
  family_id: string
  invited_by: string
  invite_code: string
  role: FamilyRole
  status: "pending" | "accepted" | "expired" | "revoked"
  max_uses: number
  use_count: number
  expires_at: string
  created_at: string
}

export interface Transaction {
  id: string
  family_id: string
  category_id: string | null
  created_by: string
  type: TransactionType
  amount: number
  title: string
  description: string | null
  date: string
  is_recurring: boolean
  recurrence: RecurrenceType
  tags: string[]
  receipt_url: string | null
  created_at: string
  updated_at: string
}

export interface FinanceCategory {
  id: string
  family_id: string
  name: string
  type: TransactionType
  icon: string | null
  color: string | null
  is_default: boolean
  sort_order: number
  created_at: string
}

export interface Budget {
  id: string
  family_id: string
  category_id: string | null
  name: string
  amount: number
  period_year: number
  period_month: number
  created_by: string
  created_at: string
  updated_at: string
}

export interface FixedCost {
  id: string
  family_id: string
  category_id: string | null
  name: string
  amount: number
  recurrence: RecurrenceType
  due_day: number | null
  auto_record: boolean
  is_active: boolean
  start_date: string
  end_date: string | null
  created_by: string
  created_at: string
  updated_at: string
}

export interface CalendarEvent {
  id: string
  family_id: string
  created_by: string
  title: string
  description: string | null
  event_type: EventType
  location: string | null
  start_at: string
  end_at: string | null
  all_day: boolean
  color: string | null
  is_recurring: boolean
  recurrence: RecurrenceType
  reminder_minutes: number[]
  created_at: string
  updated_at: string
  participants?: Profile[]
}

export interface Task {
  id: string
  family_id: string
  created_by: string
  assigned_to: string | null
  title: string
  description: string | null
  status: TaskStatus
  priority: TaskPriority
  due_date: string | null
  completed_at: string | null
  is_recurring: boolean
  recurrence: RecurrenceType
  parent_id: string | null
  sort_order: number
  tags: string[]
  created_at: string
  updated_at: string
  assignee?: Profile
  comments?: TaskComment[]
}

export interface TaskComment {
  id: string
  task_id: string
  author_id: string
  content: string
  created_at: string
  author?: Profile
}

export interface Child {
  id: string
  family_id: string
  profile_id: string | null
  name: string
  birth_date: string | null
  school_name: string | null
  grade: string | null
  class_name: string | null
  created_at: string
  updated_at: string
}

export interface AcademySchedule {
  id: string
  family_id: string
  child_id: string
  academy_name: string
  subject: string
  teacher_name: string | null
  teacher_phone: string | null
  location: string | null
  monthly_fee: number | null
  day_of_week: DayOfWeek
  start_time: string
  end_time: string
  is_active: boolean
  notes: string | null
  created_at: string
  updated_at: string
}

export interface Homework {
  id: string
  family_id: string
  child_id: string
  schedule_id: string | null
  title: string
  description: string | null
  subject: string | null
  due_date: string | null
  is_completed: boolean
  completed_at: string | null
  created_at: string
  updated_at: string
}

export interface ShoppingList {
  id: string
  family_id: string
  created_by: string
  name: string
  store_name: string | null
  is_completed: boolean
  due_date: string | null
  created_at: string
  updated_at: string
  items?: ShoppingItem[]
}

export interface ShoppingItem {
  id: string
  list_id: string
  family_id: string
  name: string
  quantity: string | null
  category: string | null
  estimated_price: number | null
  actual_price: number | null
  status: ShoppingItemStatus
  purchased_by: string | null
  notes: string | null
  sort_order: number
  created_at: string
}

export interface ChoreTemplate {
  id: string
  family_id: string
  name: string
  description: string | null
  icon: string | null
  frequency: ChoreFrequency
  estimated_minutes: number | null
  room_or_area: string | null
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface ChoreAssignment {
  id: string
  template_id: string
  family_id: string
  assigned_to: string
  assigned_date: string
  is_completed: boolean
  completed_at: string | null
  skipped: boolean
  notes: string | null
  created_at: string
  template?: ChoreTemplate
  assignee?: Profile
}

export interface Notification {
  id: string
  family_id: string
  recipient_id: string
  type: NotificationType
  channel: NotificationChannel
  title: string
  body: string
  data: Record<string, unknown> | null
  is_read: boolean
  read_at: string | null
  kakao_sent: boolean
  kakao_sent_at: string | null
  created_at: string
}
