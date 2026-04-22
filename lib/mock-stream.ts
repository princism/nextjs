export function buildMockAnswer(prompt: string) {
  return [
    `질문: ${prompt}`,
    '',
    '아래는 Next.js 기반 AI 웹사이트 데모 응답입니다.',
    '1. 사용자의 요청을 수신합니다.',
    '2. 필요하면 문서 검색이나 도구 호출을 수행합니다.',
    '3. 결과를 스트리밍으로 순차 출력합니다.',
    '',
    '현재 이 API는 데모 모드이며, .env.local에 FASTAPI_CHAT_URL을 설정하면 FastAPI 백엔드로 프록시하도록 만들어 두었습니다.'
  ].join('\n');
}
