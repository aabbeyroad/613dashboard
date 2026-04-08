import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "613 Dashboard - 가정 경영 대시보드",
  description: "맞벌이 부모를 위한 가정 경영 대시보드. 재정, 일정, 할일, 교육, 장보기, 집안일을 한 곳에서 관리하세요.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  )
}
