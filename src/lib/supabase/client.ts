// 브라우저(클라이언트 컴포넌트)에서 사용하는 Supabase 클라이언트
// 용도: 실시간 구독, 클라이언트 사이드 인증 상태 확인
import { createBrowserClient } from "@supabase/ssr"

export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )
}
