import type { Metadata, Viewport } from "next";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/jetbrains-mono";
import { site } from "@/content/site";
import "./globals.css";

export const metadata: Metadata = {
  title: `${site.fullName} — ${site.role}`,
  description: `${site.fullName}, ${site.role} at IDFC FIRST Bank. Python and Go microservices, banking APIs and AI tools.`,
  openGraph: {
    title: `${site.fullName} — ${site.role}`,
    description: "Backend engineer building banking APIs with Python and Go.",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#0a0c0f", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="relative">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:rounded-md focus:bg-green focus:px-4 focus:py-2 focus:text-bg"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
