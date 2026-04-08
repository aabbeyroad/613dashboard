// 인증 관련 페이지 레이아웃 (로그인, 회원가입, 초대)
// 중앙 정렬된 심플한 레이아웃
export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
      <div className="w-full max-w-md">{children}</div>
    </div>
  )
}
