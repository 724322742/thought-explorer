import type { Metadata, Viewport } from "next";
import "./globals.css";
import { WeChatTip } from "@/components/layout/WeChatTip";
import { MobileChapterNav } from "@/components/layout/MobileChapterNav";

export const metadata: Metadata = {
  title: "Thought Explorer — 重建公共生活",
  description:
    "城市更新的终点：重建公共生活。An interactive exploration of urban regeneration and community-first development.",
  openGraph: {
    title: "城市更新的终点：重建公共生活",
    description: "Thought Explorer — 探索城市更新与社区运营的思想地图",
    type: "website",
    locale: "zh_CN",
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Thought Explorer",
  },
  formatDetection: {
    telephone: false,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className="h-full antialiased">
      <body className="min-h-full bg-background text-foreground pb-16 lg:pb-0">
        <WeChatTip />
        {children}
        <MobileChapterNav />
      </body>
    </html>
  );
}
