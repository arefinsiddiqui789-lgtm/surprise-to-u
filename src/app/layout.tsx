import type { Metadata } from "next";
import { Cormorant_Garamond, Caveat, Dancing_Script, Playfair_Display, Kalam } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const dancing = Dancing_Script({
  variable: "--font-dancing",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const kalam = Kalam({
  variable: "--font-kalam",
  subsets: ["latin"],
  weight: ["300", "400", "700"],
});

export const metadata: Metadata = {
  title: "Happy Birthday, Mushfika Naznin ♡",
  description:
    "A heartfelt birthday greeting with warm wishes and respect — for dear sister, Mushfika Naznin.",
  keywords: ["Happy Birthday", "Mushfika Naznin", "sister", "sister birthday", "birthday card", "best wishes"],
  authors: [{ name: "With best wishes" }],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
  openGraph: {
    title: "Happy Birthday, Mushfika Naznin ♡",
    description:
      "A heartfelt birthday greeting with warm wishes and respect — for dear sister, Mushfika Naznin.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${cormorant.variable} ${caveat.variable} ${dancing.variable} ${playfair.variable} ${kalam.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
