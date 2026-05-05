import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/layout/site-header";

export const metadata: Metadata = {
  title: "E-commerce",
  description: "E-commerce minimalista com Next.js, Prisma e PostgreSQL",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-[#f7f4ef] text-zinc-950">
        <SiteHeader />
        {children}
      </body>
    </html>
  );
}
