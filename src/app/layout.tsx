import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rudransh Dwivedi — AI Engineer & Researcher",
  description:
    "Computer & Communication Engineering student at Manipal University Jaipur. Building at the intersection of AI, software engineering, and creative technology.",
  keywords: [
    "Rudransh Dwivedi",
    "AI Engineer",
    "Machine Learning",
    "Computer Vision",
    "Full Stack Developer",
    "Manipal University",
    "Research",
    "Portfolio",
  ],
  authors: [{ name: "Rudransh Dwivedi" }],
  creator: "Rudransh Dwivedi",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Rudransh Dwivedi — AI Engineer & Researcher",
    description:
      "Building intelligent systems at the intersection of AI, engineering, and creative technology.",
    siteName: "Rudransh Dwivedi Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rudransh Dwivedi — AI Engineer & Researcher",
    description:
      "Building intelligent systems at the intersection of AI, engineering, and creative technology.",
    creator: "@rudranshdwivedi",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-bg-primary text-text-primary antialiased noise">
        {children}
      </body>
    </html>
  );
}
