'use client';

import { useMemo, useState } from 'react';
import { Loader2, SendHorizonal } from 'lucide-react';

type Message = {
  role: 'user' | 'assistant';
  text: string;
};

const starter: Message[] = [
  {
    role: 'assistant',
    text: '안녕하세요. 저는 문서 검색, 요약, 질의응답, 초안 생성을 돕는 AI 어시스턴트입니다. 질문을 입력해 보세요.',
  },
];

const quickPrompts = [
  '업로드한 PDF를 5줄로 요약해줘',
  '회의록에서 결정 사항만 뽑아줘',
  '고객 제안서 초안 만들어줘',
  'FastAPI와 연결되는 구조를 설명해줘',
];

export function ChatDemo() {
  const [messages, setMessages] = useState<Message[]>(starter);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const canSubmit = useMemo(() => input.trim().length > 0 && !loading, [input, loading]);

  const submit = async (prompt?: string) => {
    const question = (prompt ?? input).trim();
    if (!question || loading) return;

    setMessages((prev) => [...prev, { role: 'user', text: question }]);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: question }),
      });

      if (!response.ok || !response.body) {
        throw new Error('응답을 가져오지 못했습니다.');
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let fullText = '';

      setMessages((prev) => [...prev, { role: 'assistant', text: '' }]);

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        fullText += decoder.decode(value, { stream: true });

        setMessages((prev) => {
          const next = [...prev];
          next[next.length - 1] = { role: 'assistant', text: fullText };
          return next;
        });
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : '알 수 없는 오류가 발생했습니다.';
      setMessages((prev) => [...prev, { role: 'assistant', text: `오류: ${message}` }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-[28px] border border-slate-200 bg-white p-4 shadow-soft md:p-6">
      <div className="mb-4 flex flex-wrap gap-2">
        {quickPrompts.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => submit(item)}
            className="rounded-full border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700 transition hover:border-slate-300 hover:bg-white"
          >
            {item}
          </button>
        ))}
      </div>

      <div className="h-[420px] space-y-4 overflow-y-auto rounded-2xl bg-slate-50 p-4">
        {messages.map((message, index) => (
          <div
            key={`${message.role}-${index}`}
            className={message.role === 'user' ? 'flex justify-end' : 'flex justify-start'}
          >
            <div
              className={
                message.role === 'user'
                  ? 'max-w-[85%] rounded-2xl rounded-br-sm bg-slate-900 px-4 py-3 text-sm text-white'
                  : 'max-w-[85%] rounded-2xl rounded-bl-sm border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700'
              }
            >
              <pre className="whitespace-pre-wrap">{message.text || '...'}</pre>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 flex gap-3">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              void submit();
            }
          }}
          placeholder="질문을 입력하세요"
          className="flex-1 rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-indigo-500"
        />
        <button
          type="button"
          onClick={() => submit()}
          disabled={!canSubmit}
          className="inline-flex items-center gap-2 rounded-2xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <SendHorizonal className="h-4 w-4" />}
          전송
        </button>
      </div>
    </div>
  );
}
