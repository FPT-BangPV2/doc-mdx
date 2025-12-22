export const homePage = {
  metadata: {
    metadataBase: new URL("https://DocsMDX.dev"),
    title: {
      default:
        "DocsMDX - A Next.js documentation template created with MDX, Tailwind CSS, and Content Collections. Built for speed and customization.",
      template: `%s | DocsMDX`,
    },
    description:
      "A Next.js documentation template created with MDX, Tailwind CSS, and Content Collections. Built for speed and customization.",
    keywords: [
      "DocsMDX",
      "Documentation Template",
      "Next.js Documentation",
      "MDX Documentation",
      "React Documentation",
      "Open Source Documentation",
    ],
    openGraph: {
      title: "DocsMDX",
      description:
        "A Next.js documentation template created with MDX, Tailwind CSS, and Content Collections. Built for speed and customization.",
      url: "https://DocsMDX.dev",
      siteName: "DocsMDX",
      locale: "en-US",
      type: "website",
    },
    twitter: {
      title: "DocsMDX",
      card: "summary_large_image",
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-snippet": -1,
      },
    },
  },
  title: "DocsMDX",
  description:
    "A Next.js documentation template created with MDX, Tailwind CSS, and Content Collections. Built for speed and customization.",
  url: "https://DocsMDX.dev",
  avatar_url: "/images/logo.svg",
};

export interface SidebarItem {
  title: string;
  href?: string;
  items?: SidebarItem[];
}

/**
 * Sidebar navigation configuration
 * Used for the left sidebar documentation navigation
 */
export const sidebarNavLinks: SidebarItem[] = [
  {
    title: "Overview",
    items: [
      {
        title: "Getting Started",
        href: "/overview/getting-started",
      },
      {
        title: "Changelog",
        href: "/overview/changelog",
      },
      {
        title: "About",
        href: "/overview/about",
      },
    ],
  },
  {
    title: "Components",
    items: [
      {
        title: "Themes",
        href: "/components/themes",
      },
      {
        title: "Code Block",
        href: "/components/code-block",
      },
      {
        title: "Table of Contents",
        href: "/components/table-of-contents",
      },
    ],
  },
];
