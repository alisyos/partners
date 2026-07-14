import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Sidebar } from "@/components/layout/sidebar";

export const metadata: Metadata = {
  title: "파트너스(쿠팡)",
  description: "쿠팡 파트너스 배너 허브",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="antialiased">
        <Sidebar />
        <main className="lg:ml-[230px] pt-14 lg:pt-0">
          {children}
        </main>
      </body>
    </html>
  );
}
