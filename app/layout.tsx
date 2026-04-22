import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Prince Workspace',
  description: 'Next.js 기반 AI 웹사이트 프로토타입',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
