import type { Metadata } from "next";
import { Fredoka, Noto_Sans_KR } from "next/font/google";
import BackgroundArt from "@/components/BackgroundArt";
import Header from "@/components/Header";
import MobileNav from "@/components/MobileNav";
import ViewSwitch from "@/components/ViewSwitch";
import "./globals.css";

const display = Fredoka({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const body = Noto_Sans_KR({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "손안의 박물관",
    template: "%s · 손안의 박물관",
  },
  description:
    "초·중·고·대학 수준으로 나누어, 사진과 도해로 과학 원리를 탐험하는 손안의 박물관.",
};

// PC/모바일 버전 선택: 저장한 선택이 있으면 그것, 없으면 화면 폭 768px 미만을 모바일로 봅니다.
// 좁은 화면에서 PC 버전을 고르면 viewport를 1200px로 넓혀 PC 배치를 그대로 보여줍니다.
const VIEW_SCRIPT = `(function(){try{var v=localStorage.getItem('wonri-view');if(v!=='mobile'&&v!=='desktop')v=matchMedia('(max-width: 767px)').matches?'mobile':'desktop';document.documentElement.dataset.view=v;if(v==='desktop'&&screen.width<1024){var m=document.querySelector('meta[name=viewport]');if(m)m.content='width=1200'}}catch(e){}})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ko"
      suppressHydrationWarning
      className={`${display.variable} ${body.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('wonri-theme');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark')}catch(e){}})();${VIEW_SCRIPT}`,
          }}
        />
        <BackgroundArt />
        <div className="app-shell flex min-h-screen flex-col">
          <Header />
          <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-10">
            {children}
          </main>
          <footer className="space-y-3 border-t border-slate-200/70 py-6 text-center text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
            <ViewSwitch />
            <p>손안의 박물관 · 사진으로 배우는 과학 원리</p>
            <p className="mx-auto max-w-3xl px-4 leading-relaxed">
              출처: 사진은 <a className="underline" href="https://commons.wikimedia.org">Wikimedia Commons</a>(사진마다 저작자·라이선스 표시) · AI 답변 Google Gemini API · 로그인·DB Supabase · Next.js · Vercel · 글꼴 Noto Sans KR, Fredoka(Google Fonts, SIL OFL)
            </p>
          </footer>
        </div>
        <MobileNav />
      </body>
    </html>
  );
}
