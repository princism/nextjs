import { NextRequest } from 'next/server';
import { buildMockAnswer } from '@/lib/mock-stream';

export const runtime = 'nodejs';

function streamFromText(text: string) {
  const encoder = new TextEncoder();
  let index = 0;

  return new ReadableStream({
    async pull(controller) {
      if (index >= text.length) {
        controller.close();
        return;
      }

      const chunk = text.slice(index, index + 8);
      index += 8;
      controller.enqueue(encoder.encode(chunk));
      await new Promise((resolve) => setTimeout(resolve, 25));
    },
  });
}

export async function POST(request: NextRequest) {
  const body = (await request.json()) as { prompt?: string };
  const prompt = body.prompt?.trim();

  if (!prompt) {
    return new Response('prompt is required', { status: 400 });
  }

  const fastApiUrl = process.env.FASTAPI_CHAT_URL;

  if (fastApiUrl) {
    try {
      const upstream = await fetch(fastApiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt }),
      });

      if (!upstream.ok || !upstream.body) {
        throw new Error(`FastAPI upstream error: ${upstream.status}`);
      }

      return new Response(upstream.body, {
        headers: {
          'Content-Type': 'text/plain; charset=utf-8',
          'Cache-Control': 'no-cache, no-transform',
        },
      });
    } catch {
      const fallbackText = buildMockAnswer(prompt);
      return new Response(streamFromText(fallbackText), {
        headers: {
          'Content-Type': 'text/plain; charset=utf-8',
          'Cache-Control': 'no-cache, no-transform',
        },
      });
    }
  }

  const mockText = buildMockAnswer(prompt);
  return new Response(streamFromText(mockText), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'no-cache, no-transform',
    },
  });
}
