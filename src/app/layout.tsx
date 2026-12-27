
import type { Metadata, Viewport } from "next";
import "./globals.css";
import ThemeProvider from "@/components/providers/ThemeProvider";

export const metadata: Metadata = {
  title: {
    default: "Saifur Rahman | Full Stack Developer",
    template: "%s | Saifur Rahman",
  },

  description:
    "Saifur Rahman is a Full Stack Developer specializing in React.js, Next.js, Node.js, Express.js and modern business applications.",

  keywords: [
    "Saifur Rahman",
    "Full Stack Developer",
    "React.js Developer",
    "Next.js Developer",
    "Node.js Developer",
    "Frontend Developer",
    "Backend Developer",
    "Web Application Developer",
  ],

  authors: [{ name: "Saifur Rahman" }],
  creator: "Saifur Rahman",
  publisher: "Saifur Rahman",

  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Saifur Rahman | Full Stack Developer",
    description:
      "Explore my portfolio, development experience and selected web application projects.",
    siteName: "Saifur Rahman Portfolio",
  },

  twitter: {
    card: "summary_large_image",
    title: "Saifur Rahman | Full Stack Developer",
    description:
      "Full Stack Developer specializing in React, Next.js and Node.js.",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },

  icons: {
    icon: "/favicon.svg",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#101827",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
