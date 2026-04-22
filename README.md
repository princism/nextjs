# Next AI Website

Next.js + TypeScript 기반의 AI 웹사이트 프로토타입입니다.

## 포함된 것

- 랜딩 페이지 (`/`)
- AI 데모 대시보드 (`/dashboard`)
- 스트리밍 데모 API (`/api/chat`)
- FastAPI 프록시 연결 포인트 (`FASTAPI_CHAT_URL`)
- Tailwind CSS 기반 UI

## 실행 방법

```bash
npm install
npm run dev
```

브라우저에서 `http://localhost:3000` 접속.

## FastAPI와 연결하기

`.env.local` 파일을 만들고 아래처럼 설정합니다.

```env
FASTAPI_CHAT_URL=http://localhost:8000/chat/stream
```

이 값이 설정되면 `app/api/chat/route.ts`가 해당 FastAPI 엔드포인트로 POST 요청을 보내고,
응답 스트림을 그대로 브라우저에 전달합니다.

## 권장 확장

- 로그인 / 회원가입 추가
- PostgreSQL + Prisma 또는 Drizzle 연결
- Redis 기반 요청 큐
- 파일 업로드 + 문서 인덱싱
- pgvector 또는 벡터DB를 통한 RAG
- 관리자 페이지 / 사용량 통계

## 추천 폴더 확장 예시

```text
app/
  api/
  dashboard/
  pricing/
components/
lib/
services/
```
