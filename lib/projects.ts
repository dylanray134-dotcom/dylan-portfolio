import raw from "@/data/projects.json";

export type ProjectLink = {
  label: string;
  url: string;
};

export type ProjectPrivacy = {
  summary: string;
  collects: string[];
  does_not: string[];
};

export type Project = {
  id: string;
  name: string;
  short: string;
  description: string;
  links: ProjectLink[];
  logo: string | null;
  tags: string[];
  features?: string[];
  privacy: ProjectPrivacy;
  existingPrivacyUrl?: string;
};

type RawProject = (typeof raw.projects)[number];

/**
 * Link order for every project: App Store first, then a TestFlight beta link
 * (which takes the App Store slot when there is no App Store link), then the
 * web app, then other links (privacy, GitHub, ...). The sort is stable, so data
 * order breaks ties.
 */
function linkRank(url: string) {
  if (isAppStoreLink(url)) return 0;
  if (isTestFlightLink(url)) return 1;
  if (isGitHubLink(url)) return 4;
  if (isPrivacyLink(url) || /\/privacy(\/|$)/.test(url)) return 3;
  return 2;
}

function orderLinks(links: ProjectLink[]) {
  return links
    .map((link, index) => ({ link, index }))
    .sort((a, b) => linkRank(a.link.url) - linkRank(b.link.url) || a.index - b.index)
    .map(({ link }) => link);
}

function toProject(project: RawProject): Project {
  return {
    id: project.id,
    name: project.name,
    short: project.short,
    description: project.description,
    links: orderLinks(project.links.map((link) => ({ label: link.label, url: link.url }))),
    logo: project.logo,
    tags: [...project.tags],
    privacy: {
      summary: project.privacy.summary,
      collects: [...project.privacy.collects],
      does_not: [...project.privacy.does_not],
    },
    ...("existing_privacy_url" in project && project.existing_privacy_url
      ? { existingPrivacyUrl: project.existing_privacy_url }
      : {}),
    ...("features" in project && project.features ? { features: [...project.features] } : {}),
  };
}

const omittedIds = new Set(["agent-zero", "catalog-stats", "catastrophe", "ai-cat-videos"]);

function isOmitted(project: { id: string; name: string }) {
  const name = project.name.toLowerCase();
  return (
    omittedIds.has(project.id) ||
    name === "catalog stats" ||
    name === "agent zero" ||
    name.includes("catastrophe") ||
    name.includes("cat video")
  );
}

export const owner = raw.owner;
export const site = raw.site;
export const policyUpdated = "September 23, 2026";
export const latchPolicyUpdated = "September 30, 2026";
export const financePolicyUpdated = "October 2, 2026";
export const menuPolicyUpdated = "October 9, 2026";
export const dfwRadarPolicyUpdated = "December 3, 2026";
export const locationTrackerPolicyUpdated = "December 3, 2026";
export const hoursTrackerPolicyUpdated = "December 20, 2026";

export const projects: Project[] = raw.projects
  .filter((project) => !isOmitted(project))
  .map(toProject);

export const latchLivePolicyUrl =
  projects.find((project) => project.id === "latch")?.existingPrivacyUrl ??
  "https://latch-lock-dylan.web.app/privacy";

export function getProject(id: string) {
  return projects.find((project) => project.id === id);
}

export function logoSrc(project: Project) {
  if (project.logo?.endsWith(".png")) {
    return `/${project.logo}`;
  }

  return `/logos/${project.id}.png`;
}

export function isGitHubLink(url: string) {
  try {
    const hostname = new URL(url).hostname;
    return hostname === "github.com" || hostname.endsWith(".github.com");
  } catch {
    return false;
  }
}

export function isPrivacyLink(url: string) {
  try {
    const pathname = new URL(url, "https://portfolio.local").pathname;
    return pathname === "/privacy" || pathname.startsWith("/privacy/");
  } catch {
    return false;
  }
}

export function isAppStoreLink(url: string) {
  try {
    const hostname = new URL(url).hostname;
    return hostname === "apps.apple.com" || hostname.endsWith(".apps.apple.com");
  } catch {
    return false;
  }
}

export function isTestFlightLink(url: string) {
  try {
    return new URL(url).hostname === "testflight.apple.com";
  } catch {
    return false;
  }
}

function isStoreLink(url: string) {
  return isAppStoreLink(url) || isTestFlightLink(url);
}

/**
 * Card actions. A live product link wins over GitHub and over a privacy URL.
 * The App Store link (or TestFlight beta link when there is no App Store link)
 * comes first (primary), followed by the web app link.
 */
export function cardLinks(project: Project) {
  const productLinks = project.links.filter(
    (link) => !isGitHubLink(link.url) && !isPrivacyLink(link.url),
  );
  if (productLinks.length > 0) {
    const storeLink = productLinks.find((link) => isStoreLink(link.url));
    const webLink = productLinks.find((link) => !isStoreLink(link.url));
    if (storeLink && webLink) {
      return [storeLink, webLink];
    }

    return [productLinks[0]];
  }

  const otherLinks = project.links.filter((link) => !isGitHubLink(link.url));
  if (otherLinks.length > 0) {
    return [otherLinks[0]];
  }

  return project.links;
}

export function linkTone(link: ProjectLink, links: ProjectLink[]) {
  if (isPrivacyLink(link.url)) return "ghost";
  if (!isGitHubLink(link.url)) return "solid";

  const hasProductLink = links.some((item) => !isGitHubLink(item.url) && !isPrivacyLink(item.url));
  if (hasProductLink) return "ghost";

  const repositories = links.filter((item) => isGitHubLink(item.url));
  return repositories[0]?.url === link.url ? "solid" : "ghost";
}
