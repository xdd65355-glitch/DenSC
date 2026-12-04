import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DenSC | HTML 游戏空间",
  description: "上传并在线游玩 HTML 游戏"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
