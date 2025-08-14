import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { BottomNav } from "@/components/bottom-nav";
import { Icons } from "@/components/icons";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Bell, Languages } from "lucide-react";

export const metadata: Metadata = {
  title: "EmpowerHub",
  description:
    "A mission-driven super app to uplift underprivileged women by connecting them to verified job opportunities, offering micro-donations, learning modules, and real-time safety tools.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="light">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@800&family=Nunito:wght@400;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased">
        <div className="flex justify-center bg-muted/40">
          <div className="relative flex min-h-screen w-full max-w-lg flex-col border-x bg-background shadow-2xl">
            <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b bg-background/80 px-4 backdrop-blur-sm sm:px-6">
              <Link href="/" className="flex items-center gap-2">
                <Icons.logo className="h-7 w-7 text-primary" />
                <span className="font-headline text-xl font-extrabold tracking-tight text-foreground">
                  EmpowerHub
                </span>
              </Link>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon">
                  <Languages className="h-5 w-5" />
                  <span className="sr-only">Change Language</span>
                </Button>
                <Button variant="ghost" size="icon">
                  <Bell className="h-5 w-5" />
                  <span className="sr-only">Notifications</span>
                </Button>
              </div>
            </header>
            <main className="flex-1 pb-24">{children}</main>
            <BottomNav />
          </div>
        </div>
        <Toaster />
      </body>
    </html>
  );
}
