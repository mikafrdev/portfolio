import type { Metadata } from "next";
import "./globals.css";
import SiteFooter from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { cn } from "@lib/utils";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";


const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" });

export const metadata: Metadata = {
  title: "Mikadevfr Portfolio",
  description:
    "Développeur web passionné, je conçois et développe des applications avec React, Next.js et TypeScript, en mettant l'accent sur la qualité et du code et l'expérience utilisateur.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={cn("h-full antialiased", inter.variable, jakarta.variable)}>
      <body className="flex min-h-full flex-col">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
