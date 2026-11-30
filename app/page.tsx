import { FilterableTimeline } from "@/components/FilterableTimeline";
import { Wordmark } from "@/components/Wordmark";
import { lifeTimeline } from "@/lib/life-timeline";

export default function HomePage() {
  return (
    <main className="mx-auto max-w-4xl">
      <div className="p-4 pt-12 sm:p-8 sm:pt-20">
        <header className="flex flex-col items-start px-3 sm:items-center sm:text-center">
          <h1>
            <Wordmark />
          </h1>
        </header>

        <section className="mt-8">
          <p className="max-w-xl px-3 text-balance max-sm:pr-12 text-grayscale-11 text-sm leading-6 sm:mx-auto sm:text-center">
            People call me{" "}
            <span className="font-medium text-grayscale-12">SHR</span>. I&apos;m
            an AI researcher and software developer studying B.Tech in AI &amp; ML
            at Sree Buddha College of Engineering (2023–2027), focused on
            mechanistic interpretability, explainable AI (XAI), and medical AI
            imaging. I co-founded{" "}
            <a
              className={brandHighlightClassName}
              href="https://r3actr.com"
              rel="noopener noreferrer"
              target="_blank"
            >
              R3ACTR
            </a>{" "}
            and build tools like{" "}
            <a
              className={brandHighlightClassName}
              href="/projects/paperlab"
            >
              PaperLab
            </a>{" "}
            and{" "}
            <a
              className={brandHighlightClassName}
              href="https://apps.microsoft.com/detail/9P9P4VR32J8Z?hl=en-us&gl=IN&ocid=pdpshare"
              rel="noopener noreferrer"
              target="_blank"
            >
              Coral TeX
            </a>
            .
          </p>
          <FilterableTimeline years={lifeTimeline} />
        </section>

        {/* <div className="flex min-h-64 flex-col rounded-[13px] border border-grayscale-3 bg-grayscale-1 p-1 small-shadow dark:border-grayscale-4 dark:bg-grayscale-3 dark:shadow-none">
          <div className="flex items-center justify-center rounded-lg bg-grayscale-2 p-16">
            <Image
              alt=""
              className="size-10 object-contain dark:invert"
              height={40}
              src="/logos/hyperaide.svg"
              width={40}
            />
          </div>
          <div className="flex flex-1 flex-col p-3">
            <h2 className="font-medium text-grayscale-12 text-sm">
              Hyperaide
            </h2>
            <p className="mt-px text-grayscale-10 text-sm leading-5">
              Single threaded personal assistant with infinite memory.
            </p>
          </div>
          <div className="p-1">
            <Button
              className="w-full justify-start border-b-2 bg-white text-left dark:bg-white dark:text-black"
              href="https://hyperaide.com"
              rel="noopener noreferrer"
              target="_blank"
              variant="secondary"
            >
              Learn more
              <PikaArrowRightIcon
                aria-hidden="true"
                className="ml-auto"
                size={14}
              />
            </Button>
          </div>
        </div> */}

        {/* <section className="mt-16">
          <div className="p-3">
            <h2 className="font-medium text-grayscale-12 text-sm">
              Pro bono publico
            </h2>
            <p className="mt-px text-grayscale-10 text-sm leading-5">
              Design and engineering work for projects that serve the public
              good.
            </p>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-1.5 rounded-[16px] border border-grayscale-3 bg-grayscale-2 p-1.5">
            <a
              className="grid min-h-64 grid-cols-2 rounded-[13px] border border-grayscale-3 bg-grayscale-1 p-1 small-shadow transition-colors hover:border-grayscale-4 dark:border-grayscale-4 dark:bg-grayscale-3 dark:shadow-none dark:hover:border-grayscale-5"
              href="https://saintdex.vercel.app"
              rel="noopener noreferrer"
              target="_blank"
            >
              <div className="relative min-h-0 overflow-hidden rounded-lg bg-grayscale-2">
                <Image
                  alt="Saintdex app preview"
                  className="object-cover"
                  fill
                  sizes="(min-width: 896px) 200px, 25vw"
                  src="https://saintdex.vercel.app/hero.jpeg"
                />
              </div>
              <div className="flex flex-col justify-end p-3">
                <h3 className="font-medium text-grayscale-12 text-sm">
                  Saintdex
                </h3>
                <p className="mt-px text-grayscale-10 text-sm leading-5">
                  A Catholic saint index for discovering saints and their
                  stories.
                </p>
              </div>
            </a>

            <div className="grid min-h-64 grid-cols-2 rounded-[13px] border border-grayscale-3 bg-grayscale-1 p-1 small-shadow dark:border-grayscale-4 dark:bg-grayscale-3 dark:shadow-none">
              <div className="rounded-lg bg-grayscale-2" />
              <div className="flex flex-col justify-end p-3">
                <h3 className="font-medium text-grayscale-12 text-sm">
                  Polaris
                </h3>
                <p className="mt-px text-grayscale-10 text-sm leading-5">
                  A recovery companion for overcoming pornography addiction.
                </p>
              </div>
            </div>
          </div>
        </section> */}

        {/* <section className="mt-16">
          <div className="p-3">
            <h2 className="font-medium text-grayscale-12 text-sm">
              Other projects
            </h2>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-1.5 rounded-[16px] border border-grayscale-3 bg-grayscale-2 p-1.5">
            <a
              className="flex min-h-40 flex-col rounded-[13px] border border-grayscale-3 bg-grayscale-1 p-4 small-shadow transition-colors hover:border-grayscale-4 hover:bg-grayscale-2 dark:border-grayscale-4 dark:bg-grayscale-3 dark:shadow-none dark:hover:border-grayscale-6 dark:hover:bg-grayscale-4"
              href="https://chord.so"
              rel="noopener noreferrer"
              target="_blank"
            >
              <div className="flex size-8 items-center justify-center rounded-lg border border-grayscale-3 bg-white small-shadow dark:border-grayscale-6 dark:bg-grayscale-5">
                <MusicNotesSimpleIcon
                  aria-hidden="true"
                  className="text-teal-9"
                  weight="bold"
                />
              </div>
              <h3 className="mt-3 font-medium text-grayscale-12 text-sm">
                Chord
              </h3>
              <p className="mt-px max-w-sm text-pretty text-grayscale-10 text-xs leading-5">
                An opinionated design language and UI library for building
                beautiful web applications.
              </p>
            </a>

            <a
              className="flex min-h-40 flex-col rounded-[13px] border border-grayscale-3 bg-grayscale-1 p-4 small-shadow transition-colors hover:border-grayscale-4 hover:bg-grayscale-2 dark:border-grayscale-4 dark:bg-grayscale-3 dark:shadow-none dark:hover:border-grayscale-6 dark:hover:bg-grayscale-4"
              href="https://growdoro.com"
              rel="noopener noreferrer"
              target="_blank"
            >
              <div className="flex size-8 items-center justify-center rounded-lg border border-grayscale-3 bg-white small-shadow dark:border-grayscale-6 dark:bg-grayscale-5">
                <span className="font-semibold text-grass-9 text-sm">G</span>
              </div>
              <h3 className="mt-3 font-medium text-grayscale-12 text-sm">
                Growdoro
              </h3>
              <p className="mt-px max-w-sm text-pretty text-grayscale-10 text-xs leading-5">
                A gamified focus timer where you can grow an infinite garden.
              </p>
            </a>
          </div>
        </section> */}
      </div>
    </main>
  );
}

// Same underline as the timeline's links.
const brandHighlightClassName =
  "text-grayscale-12 underline decoration-grayscale-6 underline-offset-2 transition-colors hover:decoration-grayscale-10";
