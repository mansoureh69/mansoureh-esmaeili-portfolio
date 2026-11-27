import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Header, Footer } from "./components";
import { contact, siteUrl } from "./data";
import "./globals.css";

const sans = localFont({
  src: "./fonts/manrope-latin.woff2",
  variable: "--font-sans",
  weight: "200 800",
  display: "swap",
});
const display = localFont({
  src: "./fonts/space-grotesk-latin.woff2",
  variable: "--font-display",
  weight: "300 700",
  display: "swap",
});
const mono = localFont({
  src: "./fonts/jetbrains-mono-latin.woff2",
  variable: "--font-mono",
  weight: "100 800",
  display: "swap",
});

const description = "Senior Software Engineer and backend-focused full-stack developer. C#, .NET, ASP.NET Core, Clean Architecture, DDD, CQRS, PostgreSQL, SQL Server, React, Next.js, and Angular. Open to international remote roles and freelance projects.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Mansoureh Esmaeili | Senior Software Engineer, Backend-Focused Full-Stack", template: "%s | Mansoureh Esmaeili" },
  description,
  alternates: { canonical: "/" },
  openGraph: { title: "Mansoureh Esmaeili | Senior Software Engineer", description: "I build the systems behind meaningful digital products: backend architecture, APIs, and polished interfaces.", type: "website", siteName: "Mansoureh Esmaeili" },
  twitter: { card: "summary_large_image", title: "Mansoureh Esmaeili | Senior Software Engineer", description: "I build the systems behind meaningful digital products." },
  icons: { icon: "/icon.svg" },
};

const person = {
  "@context": "https://schema.org", "@type": "Person", name: "Mansoureh Esmaeili", url: siteUrl,
  jobTitle: "Senior Software Engineer", description: "Backend-focused full-stack developer",
  email: `mailto:${contact.email}`, sameAs: [contact.linkedin, contact.github],
  knowsAbout: ["C#", ".NET", "ASP.NET Core", "Clean Architecture", "Domain-Driven Design", "CQRS", "PostgreSQL", "SQL Server", "React", "Next.js", "Angular", "TypeScript"],
};

export const viewport: Viewport = { themeColor: "#f7f8fc" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${sans.variable} ${display.variable} ${mono.variable}`}>
      <body><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} /><Header /><div id="main-content" tabIndex={-1}>{children}</div><Footer /></body>
    </html>
  );
}
