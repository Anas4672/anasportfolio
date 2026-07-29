import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { portfolioConfig } from "@/config/portfolio.config";

export const metadata: Metadata = {
  title: {
    template: `%s | ${portfolioConfig.personalInfo.name} - Portfolio`,
    default: `${portfolioConfig.personalInfo.name} | ${portfolioConfig.personalInfo.title}`,
  },
  description: portfolioConfig.about.bio,
  keywords: [
    "Anas A",
    "Generative AI",
    "Machine Learning",
    "RAG Specialist",
    "Full Stack AI",
    "Web Developer India",
    "Tamil Nadu Tech Portfolio",
    "LLM Automation",
  ],
  authors: [{ name: portfolioConfig.personalInfo.name }],
  creator: portfolioConfig.personalInfo.name,
  metadataBase: new URL("https://github.com/Anas4672"), // Default fallback base
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://github.com/Anas4672",
    title: `${portfolioConfig.personalInfo.name} | Portfolio`,
    description: portfolioConfig.about.bio,
    siteName: `${portfolioConfig.personalInfo.name} Portfolio`,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: `${portfolioConfig.personalInfo.name} - AI & Data Science Engineer`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${portfolioConfig.personalInfo.name} | Portfolio`,
    description: portfolioConfig.about.bio,
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
      style={{ scrollBehavior: "smooth" }}
    >
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900 transition-colors duration-300">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
