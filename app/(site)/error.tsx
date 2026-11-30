"use client";

// 서버 오류(예: Supabase 일시정지로 DB 연결 실패) 시 흰 500 화면 대신 보여주는 안내.
// 오류 원문은 화면에 노출하지 않는다 (digest 만 표시해 Vercel 로그와 대조).
import { Button, ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function SiteError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <Container className="py-20 text-center">
      <h1 className="text-2xl font-bold text-gray-900">일시적으로 서비스에 연결할 수 없습니다</h1>
      <p className="mt-3 text-sm text-gray-600">데이터 서버와 연결이 원활하지 않습니다. 잠시 후 다시 시도해 주세요.</p>
      <div className="mt-6 flex justify-center gap-3">
        <Button onClick={reset}>다시 시도</Button>
        <ButtonLink href="/portal" variant="outline">메인으로</ButtonLink>
      </div>
      {error.digest && <p className="mt-6 text-xs text-gray-400">오류 코드: {error.digest}</p>}
    </Container>
  );
}
