// 각 모듈 페이지의 공통 헤더 (제목 + 설명 + 액션 버튼)
interface PageHeaderProps {
  title: string
  description?: string
  children?: React.ReactNode // 우측 액션 버튼 영역
}

export function PageHeader({ title, description, children }: PageHeaderProps) {
  return (
    <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between mb-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
        {description && (
          <p className="text-muted-foreground text-sm mt-1">{description}</p>
        )}
      </div>
      {children && <div className="flex items-center gap-2 mt-2 sm:mt-0">{children}</div>}
    </div>
  )
}
