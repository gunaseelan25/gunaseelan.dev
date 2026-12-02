// Place any global data in this file.
// You can import this data from anywhere in your site by using the `import` keyword.

interface SocialLink {
  href: string;
  label: string;
}

interface Site {
  website: string;
  author: string;
  profile: string;
  desc: string;
  title: string;
  ogImage: string;
  lightAndDarkMode: boolean;
  postPerIndex: number;
  postPerPage: number;
  scheduledPostMargin: number;
  showArchives: boolean;
  showBackButton: boolean;
  editPost: {
    enabled: boolean;
    text: string;
    url: string;
  };
  dynamicOgImage: boolean;
  lang: string;
  timezone: string;
}

// Site configuration
export const SITE: Site = {
  // Must stay the host that serves 200: www 308s to the apex, so any URL built
  // from the www host (canonical, sitemap, RSS, OG) would be a redirect.
  website: "https://gunaseelan.dev/",
  author: "Gunaseelan",
  profile: "https://gunaseelan.dev",
  desc: "Backend and DevOps engineer building payment, trading and real-time systems in TypeScript, Node.js and Kubernetes.",
  title: "Gunaseelan",
  ogImage: "default-og.jpg",
  lightAndDarkMode: true,
  postPerIndex: 5,
  postPerPage: 5,
  scheduledPostMargin: 15 * 60 * 1000,
  showArchives: true,
  showBackButton: true,
  // Off while gunaseelan25/gunaseelan.dev is private — the edit URL 404s for
  // every visitor. Flip back to true once the repo is public.
  editPost: {
    enabled: false,
    text: "Edit on GitHub",
    url: "https://github.com/gunaseelan25/gunaseelan.dev/edit/main/",
  },
  dynamicOgImage: true,
  lang: "en",
  timezone: "Asia/Kolkata",
};

export const SITE_TITLE = SITE.title;
export const SITE_DESCRIPTION = SITE.desc;

// Navigation links, rendered by Header.astro. Root-relative so they resolve
// from blog pages too, not just the landing page. An absolute href is treated
// as off-site and opens in a new tab.
export const NAV_LINKS: SocialLink[] = [
  {
    href: "/posts",
    label: "posts",
  },
  {
    href: "https://terminal.gunaseelan.dev",
    label: "terminal",
  },
];

// Social media links
export const SOCIAL_LINKS: SocialLink[] = [
  {
    href: "https://github.com/gunaseelan25",
    label: "GitHub",
  },
  {
    href: "https://x.com/0xgunaseelan",
    label: "Twitter",
  },
  {
    href: "https://linkedin.com/in/gunaseelan25",
    label: "LinkedIn",
  },
  {
    href: "mailto:gunaon2509@gmail.com",
    label: "Email",
  },
  {
    href: "/rss.xml",
    label: "RSS",
  },
];

// Icon map for social media
export const ICON_MAP: Record<string, string> = {
  GitHub: "github",
  Twitter: "twitter",
  LinkedIn: "linkedin",
  RSS: "rss",
  Email: "mail",
};
