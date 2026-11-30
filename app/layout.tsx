import type { Metadata } from "next";
import { Barlow, Inter, JetBrains_Mono, Pirata_One } from "next/font/google";
import "../styles/globals.css";
import { BottomDock } from "@/components/BottomDock";
import {
  RecordingMode,
  restoreRecordingModeScript,
} from "@/components/RecordingMode";
import { ThemeProvider } from "@/components/ThemeProvider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800"],
});

const pirataOne = Pirata_One({
  variable: "--font-pirata-one",
  subsets: ["latin"],
  weight: ["400"],
});

const barlow = Barlow({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.sree14hari.me"),
  title: "Sreehari R (SHR) — AI Researcher & Software Developer",
  description:
    "Personal portfolio of Sreehari R (SHR) — AI researcher and software developer focused on Mechanistic Interpretability, Explainable AI (XAI), medical AI imaging, R3ACTR, PaperLab, KTU Hub, and Coral TeX.",
  keywords: [
    "Sreehari R",
    "SHR",
    "sree14hari",
    "AI Researcher",
    "Software Developer",
    "Explainable AI",
    "XAI",
    "Mechanistic Interpretability",
    "R3ACTR",
    "PaperLab",
    "KTU Hub",
    "Coral TeX",
    "ADA-XAI",
    "CRDA-XAI",
  ],
  authors: [{ name: "Sreehari R", url: "https://www.sree14hari.me" }],
  creator: "Sreehari R",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Sreehari R (SHR) — AI Researcher & Software Developer",
    description:
      "Personal portfolio of Sreehari R (SHR) — AI researcher and software developer focused on Mechanistic Interpretability, Explainable AI (XAI), and medical AI imaging.",
    url: "https://www.sree14hari.me",
    siteName: "Sreehari R",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sreehari R (SHR) — AI Researcher & Software Developer",
    description:
      "Personal portfolio of Sreehari R (SHR) — AI researcher and software developer focused on Mechanistic Interpretability, Explainable AI (XAI), and medical AI imaging.",
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Sreehari R",
  alternateName: "SHR",
  url: "https://www.sree14hari.me",
  email: "mailto:sreehari14shr@gmail.com",
  jobTitle: "AI Researcher & Software Developer",
  affiliation: {
    "@type": "CollegeOrUniversity",
    name: "Sree Buddha College of Engineering",
  },
  sameAs: [
    "https://github.com/Sree14hari",
    "https://linkedin.com/in/sree14hari",
    "https://r3actr.com",
  ],
  knowsAbout: [
    "Mechanistic Interpretability",
    "Explainable AI",
    "Uncertainty Quantification",
    "Medical AI Imaging",
    "Deep Learning",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} ${pirataOne.variable} ${barlow.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Blocking on purpose: restore recording mode before first paint. */}
        <script>{restoreRecordingModeScript}</script>
        <script
          // biome-ignore lint/security/noDangerouslySetInnerHtml: static JSON-LD schema
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
          type="application/ld+json"
        />
      </head>
      <body className="min-h-full bg-grayscale-1 text-grayscale-12">
        <ThemeProvider>
          <RecordingMode />
          <div className="root">{children}</div>
          <BottomDock />
        </ThemeProvider>
      </body>
    </html>
  );
}
