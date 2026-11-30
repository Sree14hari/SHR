import type { ReactNode } from "react";

export type TimelineKind =
  | "project"
  | "research"
  | "job"
  | "essay"
  | "life"
  | "experiment"
  /** Something I sold; shown as a green "Sold" badge instead of a title. */
  | "exit";

export interface TimelineEntry {
  /** Defaults to the title; needed when titles can repeat. */
  id?: string;
  title: string;
  /** YYYY-MM-DD. Orders a year's entries when other entries are mixed in. */
  date?: string;
  /** The very start of the line: a dot on the rail with the title under it. */
  terminal?: boolean;
  /** How many things this entry stands for in filter counts. Defaults to 1. */
  count?: number;
  /** A few pictures under the description. */
  gallery?: TimelineGallery;
  /** A YouTube clip, played in place when its thumbnail is clicked. */
  video?: TimelineVideo;
  /** A round picture above the title, like a company's logo. */
  avatar?: TimelineAvatar;
  /** Something richer than text, shown under the title (like a card). */
  content?: ReactNode;
  /** A small line under the title, like a job's role and dates. */
  meta?: string;
  /** Can be empty for entries that speak for themselves. */
  description: string;
  href?: string;
  /**
   * What the button under an entry's pictures says. Defaults to "Visit" and
   * the title, or "View on GitHub" for repos.
   */
  linkLabel?: string;
  /** A bare logo for that button, in place of the globe. */
  linkIcon?: TimelineLinkIcon;
  /** Optional second link rendered under the gallery. */
  secondaryHref?: string;
  secondaryLinkLabel?: string;
  /** Usually one; a company I founded is both a job and a project. */
  kinds: TimelineKind[];
  /**
   * Filters this entry also shows under without counting toward them, like
   * a project beside the badge for its sale.
   */
  alsoUnder?: TimelineKind[];
}

export interface TimelineLinkIcon {
  /** A path under /public, on a transparent background. */
  src: string;
  /** A black mark that would vanish on a dark background, so it flips to white. */
  invertInDark?: boolean;
}

export interface TimelineImage {
  /** A path under /public. */
  src: string;
  alt: string;
  width: number;
  height: number;
  /**
   * A short silent clip under /public that loops over the picture, which
   * shows until it starts and stays for people who turn off motion.
   */
  loop?: string;
}

export type TimelineGallery = TimelineImage[] | TimelineGalleryRow[];

export type TimelineGalleryRow = (TimelineImage | TimelineImage[])[];

export interface TimelineVideo {
  youtubeId: string;
  /** The video's own title, read out to screen readers. */
  title: string;
  /** A 16:9 still under /public, so nothing loads from YouTube until it's played. */
  thumbnail: string;
}

export interface TimelineAvatar {
  /** Falls back to `initials` when there's no logo. */
  src?: string;
  initials: string;
  /** For bare marks that need room around them (and invert in dark mode). */
  padded?: boolean;
  /** No logo to show: a plain black tile with a question mark. */
  unknown?: boolean;
  /** A black logo that would vanish on a dark background, so it flips to white. */
  invertInDark?: boolean;
}

export interface TimelineYear {
  id: string;
  year: number;
  entries: TimelineEntry[];
}

const milestones: Record<number, { id: string; events: TimelineEntry[] }> = {
  2026: {
    id: "research-2026",
    events: [
      {
        title: "Coral TeX",
        meta: "28 November 2026 · Open Source LaTeX Editor",
        date: "2026-11-28",
        description:
          "An offline modern LaTeX editor with built-in Git, AI support, and more — completely open source and available on the Microsoft Store.",
        href: "https://apps.microsoft.com/detail/9P9P4VR32J8Z?hl=en-us&gl=IN&ocid=pdpshare",
        linkLabel: "Get on Microsoft Store",
        avatar: { src: "/images/150.png", initials: "CT" },
        gallery: [
          {
            src: "/images/coral.png",
            alt: "Coral TeX offline modern LaTeX editor",
            width: 1918,
            height: 1138,
          },
        ],
        kinds: ["project"],
      },
      {
        title: "Kerala Startup Summit & PaperLab Stall",
        meta: "IEDC Summit 2026 · 28 September 2026",
        date: "2026-09-28",
        description:
          "Attended the Kerala Startup Summit (IEDC Summit 2026) and hosted a stall showcasing PaperLab.",
        href: "https://certificate.startupmission.in/iedc-summit-2026/IE-26-SF-zGvZKxqoG8",
        linkLabel: "View Certificate",
        gallery: [
          {
            src: "/images/ksum.png",
            alt: "Kerala Startup Summit (IEDC Summit 2026) PaperLab stall",
            width: 502,
            height: 578,
          },
        ],
        kinds: ["life"],
      },
      {
        title:
          "Pixel-Level Supervision for Medical Imaging: A Custom Masked Autoencoder Framework for Renal Pathology Detection",
        meta: "COMNET '26 · 16 September 2026 · IEEE Paper Presentation",
        date: "2026-09-16",
        description:
          "Attended COMNET '26 to present our IEEE paper introducing a custom masked autoencoder framework with pixel-level supervision for renal pathology detection.",
        gallery: [
          {
            src: "/images/comnet.png",
            alt: "Presenting IEEE paper at COMNET '26",
            width: 800,
            height: 1066,
          },
        ],
        kinds: ["research"],
      },
      {
        title:
          "Boosted Vision Transformer Ensembles for Automatic Detection of Laryngeal and Neurological Voice Disorders",
        meta: "Springer Nature · 29 August 2026 · Published Research",
        date: "2026-08-29",
        description:
          "Published research on automatic detection of laryngeal and neurological voice disorders using boosted Vision Transformer ensembles.",
        href: "https://link.springer.com/article/10.1007/s00521-026-12393-5",
        linkLabel: "Read on Springer",
        gallery: [
          {
            src: "/images/springer.png",
            alt: "Springer Nature article: Boosted vision transformer ensembles for automatic detection of laryngeal and neurological voice disorders",
            width: 1897,
            height: 982,
          },
        ],
        kinds: ["research"],
      },
      {
        title: "CRDA-XAI: Cross-Reasoning Disagreement Analysis",
        meta: "IEEE Xplore · August 2026 · Published Research",
        date: "2026-08-01",
        description:
          "Cross-reasoning uncertainty quantification and explainability framework for voice pathology detection using hybrid deep learning architectures (SE-ResNet, CoAtNet, CaiT).",
        href: "https://ieeexplore.ieee.org/document/11712867",
        linkLabel: "Read on IEEE Xplore",
        secondaryHref: "https://github.com/Sree14hari",
        secondaryLinkLabel: "View on GitHub",
        gallery: [
          {
            src: "/images/crdaarch.png",
            alt: "CRDA-XAI architecture diagram",
            width: 1920,
            height: 1080,
          },
        ],
        kinds: ["research"],
      },
      {
        title: "ADA-XAI: Adaptive Explainable AI for Brain Tumor Diagnosis",
        meta: "ICITIIT 2026 · 27 March 2026 · Best Paper Award",
        date: "2026-03-27",
        description:
          "Published in IEEE Xplore and awarded Best Paper in the Explainable and Responsible AI Solutions for Interdisciplinary Applications track at ICITIIT 2026. A hybrid MRI brain tumor classification framework utilizing EVA-02 Vision Transformers, Deformable CNNs, and Cross-Attention Fusion with an adaptive explainability mechanism.",
        href: "https://ieeexplore.ieee.org/abstract/document/11499683",
        linkLabel: "Read on IEEE Xplore",
        gallery: [
          {
            src: "/images/icitiit.png",
            alt: "ICITIIT 2026 Best Paper Award for ADA-XAI",
            width: 1280,
            height: 887,
          },
        ],
        kinds: ["research"],
      },
      {
        title: "Runner Up — Genesis 2.0 National Level Hackathon",
        meta: "Providence College of Engineering · February 2026",
        date: "2026-02-01",
        description:
          "Secured Runner Up at the Genesis 2.0 National Level Hackathon held at Providence College of Engineering.",
        gallery: [
          {
            src: "/images/genesis.png",
            alt: "Runner Up at Genesis 2.0 National Level Hackathon",
            width: 600,
            height: 800,
          },
        ],
        kinds: ["life"],
      },
      {
        title: "IEEE SB SBCE",
        meta: "Webmaster · January 2026 – Present",
        date: "2026-01-20",
        description:
          "Developing and managing the official website and technical assets for the IEEE Student Branch at Sree Buddha College of Engineering.",
        gallery: [
          {
            src: "/images/ieee.png",
            alt: "IEEE SB SBCE Webmaster",
            width: 800,
            height: 1000,
          },
        ],
        kinds: ["job"],
        avatar: { src: "/images/iconieee.png", initials: "IE" },
      },
    ],
  },
  2025: {
    id: "projects-2025",
    events: [
      {
        title: "PaperLab",
        date: "2025-08-01",
        description:
          "An intelligent platform built for scholarly discovery, structured paper comprehension, and experimental tracking for machine learning researchers.",
        href: "/projects/paperlab",
        secondaryHref: "https://paperlab.r3actr.com/",
        secondaryLinkLabel: "Visit paperlab.r3actr.com",
        gallery: [
          {
            src: "/images/pplab.png",
            alt: "PaperLab web app screenshot",
            width: 1892,
            height: 982,
          },
        ],
        kinds: ["project"],
      },
      {
        title: "R3ACTR",
        meta: "Co-founder · 18 June 2025 · Engineering & Research Collective",
        date: "2025-06-18",
        description:
          "Co-founded R3ACTR Innovations alongside Abhinav R, Kalidas V S, and Neeraj Sukumaran with an MoU signed at the Sree Buddha Incubation Centre, focused on turning applied intelligence concepts into production software.",
        href: "https://r3actr.com",
        gallery: [
          {
            src: "/images/r3actr.png",
            alt: "R3ACTR Innovations MoU with Sree Buddha Incubation Centre",
            width: 800,
            height: 1000,
          },
        ],
        kinds: ["job"],
        avatar: { src: "/images/r3.png", initials: "R3" },
      },
    ],
  },
  2024: {
    id: "projects-2024",
    events: [
      {
        title: "KTU Hub",
        meta: "First Project · 2024 · 1.3k avg weekly visitors",
        date: "2024-06-01",
        description:
          "A previous year question paper (PYQ) getter for KTU students, scaled organically to 1.3k average weekly visitors.",
        href: "/projects/ktu-hub",
        gallery: [
          {
            src: "/images/ktuhub.png",
            alt: "KTU Hub web app screenshot",
            width: 1918,
            height: 987,
          },
        ],
        kinds: ["project"],
      },
    ],
  },
  2023: {
    id: "education-2023",
    events: [
      {
        title: "Started B.Tech in AI & ML",
        meta: "Sree Buddha College of Engineering (SBCE), Pattoor · 2023 – 2027",
        date: "2023-08-01",
        terminal: true,
        description:
          "Began undergraduate studies in Artificial Intelligence & Machine Learning in Kerala, India, focusing on Mechanistic Interpretability, Explainable AI (XAI), Trustworthy AI, Uncertainty Quantification, and Multimodal Architectures.",
        kinds: ["life"],
      },
    ],
  },
};

/** Years with something in them, newest first. */
export const lifeTimeline: TimelineYear[] = Object.entries(milestones)
  .map(([year, { id, events }]) => ({
    id,
    year: Number(year),
    entries: events,
  }))
  .sort((a, b) => b.year - a.year);

/**
 * Mixes extra entries (like the lab's monthly components) into the
 * years they belong to. Years that get extras are re-sorted by date,
 * newest first; entries without a date keep their place at the end.
 */
export function withExtraEntries(
  years: TimelineYear[],
  extras: TimelineEntry[],
): TimelineYear[] {
  const byYear = new Map(years.map((year) => [year.year, { ...year }]));

  for (const extra of extras) {
    const year = Number(extra.date?.slice(0, 4));
    const target = byYear.get(year) ?? {
      id: `year-${year}`,
      year,
      entries: [],
    };
    target.entries = [...target.entries, extra];
    byYear.set(year, target);
  }

  const touched = new Set(
    extras.map((extra) => Number(extra.date?.slice(0, 4))),
  );

  return [...byYear.values()]
    .map((year) =>
      touched.has(year.year)
        ? {
            ...year,
            entries: [...year.entries].sort((a, b) =>
              (b.date ?? "").localeCompare(a.date ?? ""),
            ),
          }
        : year,
    )
    .sort((a, b) => b.year - a.year);
}
