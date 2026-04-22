import Link from 'next/link';
import {
  ArrowRight,
  Bot,
  Database,
  FileSearch,
  Globe,
  Lock,
  Sparkles,
  Workflow,
} from 'lucide-react';
import { SiteHeader } from '@/components/site-header';
import { ChatDemo } from '@/components/chat-demo';

const features = [
  {
    title: '실시간 AI 채팅',
    description: '스트리밍 응답 기반으로 자연스럽게 답변을 출력합니다.',
    icon: Bot,
  },
  {
    title: '문서 검색 / RAG',
    description: 'PDF, 사내 문서, DB를 검색해 근거 중심 답변을 보여주도록 확장할 수 있습니다.',
    icon: FileSearch,
  },
  {
    title: 'FastAPI 연동 준비',
    description: '프론트는 Next.js, AI 처리 로직은 FastAPI로 분리하기 쉬운 구조입니다.',
    icon: Workflow,
  },
  {
    title: '보안과 권한 관리',
    description: '로그인, 역할 기반 접근제어, 감사 로그 추가를 고려한 SaaS 방향입니다.',
    icon: Lock,
  },
  {
    title: '외부 시스템 연결',
    description: 'CRM, Drive, 사내 DB, 벡터DB로 확장 가능한 형태를 상정했습니다.',
    icon: Database,
  },
  {
    title: '글로벌 서비스형 구조',
    description: '다국어, SEO, 랜딩 페이지, 대시보드를 함께 가져갈 수 있습니다.',
    icon: Globe,
  },
];

const pricing = [
  {
    title: 'Starter',
    price: '¥0',
    description: '개인 테스트와 초기 검증용',
    points: ['월 100회 요청', '기본 채팅 데모', '간단한 파일 업로드 흐름', '초기 프로토타입용'],
  },
  {
    title: 'Pro',
    price: '¥4,980',
    description: '팀 협업과 실사용용',
    points: ['스트리밍 응답', '문서 검색/RAG', '워크스페이스', '분석 대시보드'],
    highlighted: true,
  },
  {
    title: 'Enterprise',
    price: 'Custom',
    description: '사내 배포와 고급 보안',
    points: ['SSO', '감사 로그', '사내망/온프레미스', 'FastAPI/도구 체인 연동'],
  },
];

export default function HomePage() {
  return (
    <main>
      <SiteHeader />

      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-[1.15fr_0.85fr] md:py-24">
        <div className="flex flex-col justify-center">
          <div className="mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-700">
            <Sparkles className="h-4 w-4" />
            Next.js + TypeScript + FastAPI 연동형 AI 웹사이트
          </div>
          <h1 className="max-w-3xl text-4xl font-black tracking-tight text-slate-900 md:text-6xl">
            AI 기능을 붙이기 좋은,
            <span className="block text-indigo-600">실전형 웹사이트 템플릿</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600 md:text-lg">
            랜딩 페이지, AI 채팅 데모, 대시보드, 스트리밍 API를 한 프로젝트 안에 담았습니다.
            지금은 데모 모드지만, FastAPI 엔드포인트를 연결하면 바로 실제 AI 서비스로 확장할 수 있습니다.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-6 py-4 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              대시보드 보기
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="#architecture"
              className="rounded-2xl border border-slate-300 px-6 py-4 text-sm font-semibold text-slate-700 transition hover:bg-white"
            >
              구조 확인하기
            </a>
          </div>
        </div>

        <div className="rounded-[32px] border border-slate-200 bg-white/70 p-4 shadow-soft backdrop-blur md:p-6">
          <ChatDemo />
        </div>
      </section>

      <section id="features" className="mx-auto max-w-7xl px-6 py-10 md:py-16">
        <div className="mb-8 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">Features</p>
          <h2 className="mt-2 text-3xl font-black text-slate-900">AI 서비스에 필요한 핵심 화면을 먼저 담았습니다</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div key={feature.title} className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-soft">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">{feature.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section id="architecture" className="mx-auto max-w-7xl px-6 py-10 md:py-16">
        <div className="rounded-[32px] border border-slate-200 bg-slate-900 p-8 text-white shadow-soft md:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-300">Architecture</p>
          <h2 className="mt-2 text-3xl font-black">추천 구조</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <h3 className="text-xl font-bold">Next.js</h3>
              <p className="mt-3 text-sm leading-7 text-slate-300">랜딩, 대시보드, 인증 UI, SEO, 라우팅, 스트리밍 UI를 담당합니다.</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <h3 className="text-xl font-bold">FastAPI</h3>
              <p className="mt-3 text-sm leading-7 text-slate-300">AI 추론, 문서 처리, 검색, 에이전트 로직, 워커 연동을 담당합니다.</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <h3 className="text-xl font-bold">PostgreSQL / Redis</h3>
              <p className="mt-3 text-sm leading-7 text-slate-300">사용자 데이터, 세션, 작업 큐, 캐시, 요청 상태 저장용으로 확장하기 좋습니다.</p>
            </div>
          </div>
          <div className="mt-8 rounded-3xl border border-dashed border-white/20 p-6 text-sm leading-8 text-slate-300">
            브라우저 → Next.js UI → /api/chat → FastAPI → 모델 / 벡터DB / 외부 API
          </div>
        </div>
      </section>

      <section id="pricing" className="mx-auto max-w-7xl px-6 py-10 md:py-16">
        <div className="mb-8 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">Pricing</p>
          <h2 className="mt-2 text-3xl font-black text-slate-900">SaaS 요금제 예시</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {pricing.map((plan) => (
            <div
              key={plan.title}
              className={`rounded-[28px] border p-6 shadow-soft ${plan.highlighted ? 'border-indigo-500 bg-indigo-50' : 'border-slate-200 bg-white'}`}
            >
              <h3 className="text-2xl font-black text-slate-900">{plan.title}</h3>
              <div className="mt-3 text-4xl font-black text-slate-900">{plan.price}</div>
              <p className="mt-3 text-sm text-slate-600">{plan.description}</p>
              <ul className="mt-6 space-y-3 text-sm text-slate-700">
                {plan.points.map((point) => (
                  <li key={point}>• {point}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-7xl px-6 py-10 md:py-16">
        <div className="rounded-[32px] border border-slate-200 bg-white p-8 text-center shadow-soft md:p-12">
          <h2 className="text-3xl font-black text-slate-900">이 템플릿을 바로 확장해보세요</h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-slate-600">
            로그인, 결제, 파일 업로드, RAG, 관리자 페이지, FastAPI 실제 연동을 붙이면 바로 AI SaaS 방향으로 확장할 수 있습니다.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/dashboard" className="rounded-2xl bg-slate-900 px-6 py-4 text-sm font-semibold text-white transition hover:bg-slate-800">
              데모 대시보드 열기
            </Link>
            <a href="https://nextjs.org/docs" className="rounded-2xl border border-slate-300 px-6 py-4 text-sm font-semibold text-slate-700 transition hover:bg-slate-50">
              Next.js 문서 보기
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
