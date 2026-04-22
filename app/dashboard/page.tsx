import { BarChart3, Clock3, FileText, Shield, Users } from 'lucide-react';
import Link from 'next/link';
import { ChatDemo } from '@/components/chat-demo';

const statCards = [
  { title: '총 요청 수', value: '12,842', icon: BarChart3 },
  { title: '활성 사용자', value: '328', icon: Users },
  { title: '문서 수', value: '1,284', icon: FileText },
  { title: '평균 응답', value: '1.9s', icon: Clock3 },
];

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-slate-100 px-6 py-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">Dashboard</p>
            <h1 className="mt-2 text-4xl font-black text-slate-900">AI Workspace Demo</h1>
            <p className="mt-3 text-sm leading-7 text-slate-600">Next.js 화면 + 스트리밍 API 데모 + FastAPI 연동 준비 구조입니다.</p>
          </div>
          <Link href="/" className="rounded-2xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50">
            홈으로 돌아가기
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {statCards.map((card) => {
            const Icon = card.icon;
            return (
              <div key={card.title} className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-soft">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-500">{card.title}</p>
                    <div className="mt-2 text-3xl font-black text-slate-900">{card.value}</div>
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
                    <Icon className="h-5 w-5" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-6 grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
          <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-soft">
            <h2 className="text-2xl font-black text-slate-900">AI Assistant</h2>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              현재는 데모 스트리밍 응답입니다. .env.local 설정 후 FastAPI와 연결하면 실제 모델 응답으로 바꿀 수 있습니다.
            </p>
            <div className="mt-6">
              <ChatDemo />
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-soft">
              <h3 className="text-xl font-black text-slate-900">연동 포인트</h3>
              <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-700">
                <li>• /api/chat → FastAPI 프록시</li>
                <li>• 인증 추가: NextAuth 또는 자체 JWT</li>
                <li>• 파일 업로드: S3 / MinIO 연동</li>
                <li>• 작업 큐: Redis + Celery / RQ</li>
                <li>• 문서 검색: pgvector 또는 전용 벡터DB</li>
              </ul>
            </div>

            <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-soft">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
                <Shield className="h-5 w-5" />
              </div>
              <h3 className="text-xl font-black text-slate-900">운영 관점</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                실제 서비스에서는 요청 제한, 감사 로그, 관리자 권한, 파일 바이러스 검사, 민감정보 마스킹도 함께 넣는 것이 좋습니다.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
