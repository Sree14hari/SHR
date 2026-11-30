import type { Metadata } from "next";
import { Barlow, Inter, JetBrains_Mono, Pirata_One } from "next/font/google";
import Script from "next/script";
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
  title: "Sreehari R",
  description:
    "The personal website of Sreehari R (SHR) — AI researcher and software developer focused on Mechanistic Interpretability and Explainable AI.",
  openGraph: {
    title: "Sreehari R",
    description:
      "The personal website of Sreehari R (SHR) — AI researcher and software developer focused on Mechanistic Interpretability and Explainable AI.",
    siteName: "Sreehari R",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Sreehari R",
    description:
      "The personal website of Sreehari R (SHR) — AI researcher and software developer focused on Mechanistic Interpretability and Explainable AI.",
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
      className={`${inter.variable} ${jetbrainsMono.variable} ${pirataOne.variable} ${barlow.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Blocking on purpose: restore recording mode before first paint. */}
        <script>{restoreRecordingModeScript}</script>
      </head>
      <body className="min-h-full bg-grayscale-1 text-grayscale-12">
        <ThemeProvider>
          <RecordingMode />
          <div className="root">{children}</div>
          <BottomDock />
        </ThemeProvider>
        <Script
          src="https://seerstack.com/s.js"
          data-key="pk_28b403a1edd72fcf10a272bc7eed491c"
        />
      </body>
    </html>
  );
}
