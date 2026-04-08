// 서버 컴포넌트 / Server Actions / Route Handlers에서 사용하는 Supabase 클라이언트
// 요청마다 새 인스턴스를 생성하여 쿠키 기반 세션을 올바르게 처리
import { createServerClient } from "@supabase/ssr"
import { cookies } from "next/headers"

export async function createClient() {
  const cookieStore = await cookies()

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll()
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            )
          } catch {
            // Server Component에서는 쿠키 설정이 불가능 - 무시해도 안전
            // 미들웨어에서 세션 갱신을 처리함
          }
        },
      },
    }
  )
}
