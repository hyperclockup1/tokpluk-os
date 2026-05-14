import type { Metadata } from "next";
import { Noto_Serif_Thai } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import "./globals.css";

const notoSerifThai = Noto_Serif_Thai({
  subsets: ["thai"],
  weight: ["300", "400", "500"],
  variable: "--font-noto-serif-thai",
});

export const metadata: Metadata = {
  title: "tokpluk",
  description: "Personal OS",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="th" className={notoSerifThai.className}>
        <body className="min-h-full flex flex-col">{children}</body>
      </html>
    </ClerkProvider>
  );
}
