import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ProgressProvider } from "@/components/progress-provider";
import { Header } from "@/components/layout/header";
import { Sidebar } from "@/components/layout/sidebar";
import { BottomNav } from "@/components/layout/sidebar";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Turkcha Academy | Turk tilini o'zing",
  description: "O'zbekcha nutq qiluvchilar uchun professional Turk tili o'quv platformasi.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uz" className="h-full">
      <body className={`${inter.variable} font-sans antialiased min-h-full bg-offwhite text-navy`}>
        <ProgressProvider>
          <Header />
          <div className="flex flex-col md:flex-row min-h-[calc(100vh-4rem)]">
            <Sidebar className="md:block" />
            <main className="flex-1 w-full md:w-[calc(100%-16rem)] overflow-x-auto pb-20">
              {children}
            </main>
          </div>
          <BottomNav />
        </ProgressProvider>
      </body>
    </html>
  );
}
