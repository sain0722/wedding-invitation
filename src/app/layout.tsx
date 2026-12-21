import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Noto_Sans_KR, Pinyon_Script } from "next/font/google";
import type { ReactNode } from "react";
import { invitation } from "@/config/invitation";
import { siteUrl } from "@/lib/env";
import { versionedImage } from "@/lib/og-image";
import "./globals.css";

// 모두 SIL Open Font License 로 공개된 폰트입니다 (상업 이용 가능).
const script = Pinyon_Script({ weight: "400", subsets: ["latin"], variable: "--font-en-script", display: "swap" });
const serif = Cormorant_Garamond({
  weight: ["400", "500"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-en-serif",
  display: "swap",
});
const korean = Noto_Sans_KR({ weight: ["300", "400", "500"], subsets: ["latin"], variable: "--font-kr", display: "swap" });

const { meta } = invitation;
const previewImage = versionedImage(meta.image);

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: meta.title,
  description: meta.description,
  openGraph: {
    type: "website",
    locale: "ko_KR",
    title: meta.title,
    description: meta.description,
    images: [{ url: previewImage, width: 1200, height: 630, alt: meta.title }],
  },
  twitter: {
    card: "summary_large_image",
    title: meta.title,
    description: meta.description,
    images: [previewImage],
  },
  // 개인 청첩장이므로 검색 엔진에 노출하지 않습니다.
  robots: { index: false, follow: false },
  formatDetection: { telephone: false, address: false, email: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f7f7f5",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ko" className={`${script.variable} ${serif.variable} ${korean.variable} antialiased`}>
      <body>
        {children}
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}.envelope{display:none!important}html{overflow:auto!important}`}</style>
        </noscript>
      </body>
    </html>
  );
}
