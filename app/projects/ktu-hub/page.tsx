import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { KtuHubChart } from "@/components/projects/KtuHubChart";

export const metadata: Metadata = {
  title: "KTU Hub | Sreehari R",
  description:
    "A previous year question paper (PYQ) getter for KTU students, scaled to 1.3k average weekly visitors.",
  alternates: {
    canonical: "/projects/ktu-hub",
  },
  openGraph: {
    title: "KTU Hub | Sreehari R",
    description:
      "A previous year question paper (PYQ) getter for KTU students, scaled to 1.3k average weekly visitors.",
    url: "https://www.sree14hari.me/projects/ktu-hub",
    images: [{ url: "/images/ktuhub.png", width: 1918, height: 987 }],
    type: "article",
  },
};

const testimonials = [
  {
    quote:
      "I am a user of ur site great work it helped me a lot keep it up bro😌🙌🏼",
  },
  {
    quote:
      "I must be one of the regular visitors of this site. It’s of great help and potential. Way to go✨",
  },
  {
    quote:
      "That website was really useful. I just went there to check some question papers for my exam and noticed that it was down.",
    original:
      "ആ സൈറ്റ് നല്ല ഉപകാരപ്രദമായിരുന്നു. അതാ ഇപ്പോൾ പരീക്ഷയ്ക്കുള്ള ക്വസ്റ്റ്യൻ പേപ്പർ നോക്കാൻ കയറിയപ്പോഴാണ് സൈറ്റ് ഡൗൺ ആണെന്ന് കണ്ടത്.",
  },
];

export default function KtuHubPage() {
  return (
    <main className="mx-auto max-w-xl">
      <div className="p-4 pt-12 sm:p-8 sm:pt-20">
        <PageHeader badge="Projects" />

        <article className="mt-12 px-3 max-sm:pr-12">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h1 className="text-balance font-medium text-grayscale-12 text-sm leading-6">
                KTU Hub
              </h1>
              <p className="mt-0.5 text-grayscale-10 text-xs">
                First Project · 2024
              </p>
            </div>
            <a
              className="text-grayscale-11 text-xs underline decoration-grayscale-6 underline-offset-2 transition-colors hover:text-grayscale-12 hover:decoration-grayscale-10"
              href="https://ktuhub.r3actr.com/"
              rel="noopener noreferrer"
              target="_blank"
            >
              ktuhub.r3actr.com ↗
            </a>
          </div>

          <div className="mt-6 flex flex-col gap-4">
            <p className="text-pretty text-grayscale-11 text-sm leading-6">
              A Previous Year Question Paper (PYQ) getter built for APJ Abdul
              Kalam Technological University (KTU) students. Scaled organically
              to an average of{" "}
              <span className="font-medium text-grayscale-12">
                1.3k weekly visitors
              </span>{" "}
              during exam seasons.
            </p>
          </div>

          <div className="mt-8 rounded-[16px] border border-grayscale-3 bg-grayscale-2 p-1.5">
            <div className="overflow-hidden rounded-[13px] border border-grayscale-4 border-b-2 bg-white dark:bg-grayscale-3">
              <Image
                alt="KTU Hub web app screenshot"
                className="h-auto w-full object-cover"
                height={987}
                priority
                src="/images/ktuhub.png"
                width={1918}
              />
            </div>
          </div>

          <section className="mt-8">
            <h2 className="mb-3 font-medium text-grayscale-12 text-xs uppercase tracking-wider font-mono">
              Traffic
            </h2>
            <KtuHubChart />
          </section>

          <section className="mt-10">
            <h2 className="mb-3 font-medium text-grayscale-12 text-xs uppercase tracking-wider font-mono">
              What people say
            </h2>
            <div className="flex flex-col gap-2.5">
              {testimonials.map((item) => (
                <blockquote
                  className="rounded-[13px] border border-grayscale-3 bg-grayscale-1 p-4 text-pretty text-grayscale-11 text-sm leading-6 small-shadow dark:border-grayscale-4 dark:bg-grayscale-2 dark:shadow-none"
                  key={item.quote}
                >
                  <p>&ldquo;{item.quote}&rdquo;</p>
                  {item.original ? (
                    <p className="mt-2 border-t border-grayscale-3 pt-2 text-grayscale-10 text-xs leading-5 dark:border-grayscale-4">
                      &ldquo;{item.original}&rdquo;
                    </p>
                  ) : null}
                </blockquote>
              ))}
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
