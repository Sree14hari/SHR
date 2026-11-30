import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "PaperLab | Sreehari R",
  description:
    "An intelligent platform built for scholarly discovery, structured paper comprehension, and experimental tracking for machine learning researchers.",
  alternates: {
    canonical: "/projects/paperlab",
  },
  openGraph: {
    title: "PaperLab | Sreehari R",
    description:
      "An intelligent platform built for scholarly discovery, structured paper comprehension, and experimental tracking for machine learning researchers.",
    url: "https://www.sree14hari.me/projects/paperlab",
    images: [{ url: "/images/pplab.png", width: 1892, height: 982 }],
    type: "article",
  },
};

export default function PaperLabPage() {
  return (
    <main className="mx-auto max-w-xl">
      <div className="p-4 pt-12 sm:p-8 sm:pt-20">
        <PageHeader badge="Projects" />

        <article className="mt-12 px-3 max-sm:pr-12">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h1 className="text-balance font-medium text-grayscale-12 text-sm leading-6">
                PaperLab
              </h1>
              <p className="mt-0.5 text-grayscale-10 text-xs">
                Research Platform · 2025
              </p>
            </div>
            <a
              className="text-grayscale-11 text-xs underline decoration-grayscale-6 underline-offset-2 transition-colors hover:text-grayscale-12 hover:decoration-grayscale-10"
              href="https://paperlab.r3actr.com/"
              rel="noopener noreferrer"
              target="_blank"
            >
              paperlab.r3actr.com ↗
            </a>
          </div>

          <div className="mt-6 flex flex-col gap-4">
            <p className="text-pretty text-grayscale-11 text-sm leading-6">
              An intelligent platform built for scholarly discovery, structured
              paper comprehension, and experimental tracking tailored for
              machine learning researchers.
            </p>
          </div>

          <div className="mt-8 rounded-[16px] border border-grayscale-3 bg-grayscale-2 p-1.5">
            <div className="overflow-hidden rounded-[13px] border border-grayscale-4 border-b-2 bg-white dark:bg-grayscale-3">
              <Image
                alt="PaperLab web app screenshot"
                className="h-auto w-full object-cover"
                height={982}
                priority
                src="/images/pplab.png"
                width={1892}
              />
            </div>
          </div>

          <section className="mt-10">
            <h2 className="mb-3 font-medium font-mono text-grayscale-12 text-xs uppercase tracking-wider">
              Demo
            </h2>
            <div className="rounded-[16px] border border-grayscale-3 bg-grayscale-2 p-1.5">
              <div className="aspect-video overflow-hidden rounded-[13px] border border-grayscale-4 border-b-2 bg-black">
                <iframe
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="size-full"
                  src="https://www.youtube.com/embed/tx6z0ypJYmA"
                  title="PaperLab demo video"
                />
              </div>
            </div>
          </section>

          <div className="mt-10">
            <Link
              className="text-grayscale-11 text-xs underline decoration-grayscale-6 underline-offset-2 transition-colors hover:text-grayscale-12 hover:decoration-grayscale-10"
              href="/"
            >
              ← Back to timeline
            </Link>
          </div>
        </article>
      </div>
    </main>
  );
}
