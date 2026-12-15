import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Header, Footer } from "./components";
import { contact, positioning, siteUrl } from "./data";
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

const description =
  "Senior Software Engineer & AI Solutions Builder with 8+ years of experience in C#, .NET, ASP.NET Core, system design, full-stack product development, and AI-powered business automation.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${positioning.name} | ${positioning.role}`,
    template: `%s | ${positioning.name}`,
  },
  description,
  keywords: [
    "Senior .NET Developer",
    "Senior Backend Engineer",
    "ASP.NET Core Developer",
    "Senior Software Engineer",
    "Backend Engineering",
    "Digital Product Development",
    "AI Automation Solutions",
    "Clean Architecture",
    "Domain-Driven Design",
    "Next.js",
    "TypeScript",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: `${positioning.name} | ${positioning.role}`,
    description: positioning.coreMessage,
    url: "/",
    locale: "en_US",
    type: "website",
    siteName: positioning.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${positioning.name} | ${positioning.role}`,
    description: positioning.heroHeadline,
  },
  icons: { icon: "/icon.svg" },
};

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: positioning.name,
  url: siteUrl,
  jobTitle: positioning.role,
  description,
  email: `mailto:${contact.email}`,
  sameAs: [contact.linkedin, contact.github],
  knowsAbout: [
    "C#",
    ".NET",
    "ASP.NET Core",
    "Backend Engineering",
    "Clean Architecture",
    "Domain-Driven Design",
    "CQRS",
    "PostgreSQL",
    "SQL Server",
    "React",
    "Next.js",
    "Angular",
    "TypeScript",
    "Azure",
    "Docker",
    "AI Automation Solutions",
  ],
};

export const viewport: Viewport = { themeColor: "#f7f8fc" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${sans.variable} ${display.variable} ${mono.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }}
        />
        <Header />
        <div id="main-content" tabIndex={-1}>
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}
