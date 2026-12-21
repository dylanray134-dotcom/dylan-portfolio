import Link from "next/link";
import { notFound } from "next/navigation";
import { DfwRadarPolicy } from "@/components/dfw-radar-policy";
import { FinancePolicy } from "@/components/finance-policy";
import { HoursTrackerPolicy } from "@/components/hours-tracker-policy";
import { LatchPolicy } from "@/components/latch-policy";
import { LocationTrackerPolicy } from "@/components/location-tracker-policy";
import { MenuPolicy } from "@/components/menu-policy";
import { PolicyLayout, PolicyList, PolicySection, policyLinkClass } from "@/components/policy-layout";
import {
  dfwRadarPolicyUpdated,
  financePolicyUpdated,
  getProject,
  hoursTrackerPolicyUpdated,
  latchPolicyUpdated,
  locationTrackerPolicyUpdated,
  menuPolicyUpdated,
  projects,
} from "@/lib/projects";
import { pageMetadata } from "@/lib/site";

type PrivacyPageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ id: project.id }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PrivacyPageProps) {
  const { id } = await params;
  const project = getProject(id);
  if (!project) return {};

  return pageMetadata({
    title: `${project.name} privacy`,
    description: project.privacy.summary,
    path: `/privacy/${project.id}`,
    image: "/og/privacy.png",
    imageAlt: `Privacy policy for ${project.name}`,
  });
}

export default async function ProjectPrivacyPage({ params }: PrivacyPageProps) {
  const { id } = await params;
  const project = getProject(id);
  if (!project) notFound();

  return (
    <PolicyLayout
      kicker={project.name}
      title="Privacy Policy"
      lede={`This policy describes ${project.name}. It is published on Dylan Womack’s portfolio. Visiting this page does not collect the information below and does not sign you into the project. The portfolio website has its own privacy policy.`}
      backHref={`/projects/${project.id}`}
      backLabel={project.name}
      updated={
        project.id === "latch"
          ? latchPolicyUpdated
          : project.id === "finance"
            ? financePolicyUpdated
            : project.id === "menu"
              ? menuPolicyUpdated
              : project.id === "dfw-radar"
                ? dfwRadarPolicyUpdated
                : project.id === "location-tracker"
                  ? locationTrackerPolicyUpdated
                  : project.id === "hours-tracker"
                    ? hoursTrackerPolicyUpdated
                    : undefined
      }
    >
      <PolicySection id="summary" title="Summary">
        <p>{project.privacy.summary}</p>
        <p>
          The portfolio site itself is covered by the{" "}
          <Link href="/privacy" className={policyLinkClass}>
            site privacy policy
          </Link>
          . Use of this project is covered by the{" "}
          <Link href="/terms" className={policyLinkClass}>
            Terms of Service
          </Link>
          .
        </p>
      </PolicySection>

      <PolicySection id="collects" title="Information involved">
        <PolicyList items={project.privacy.collects} />
      </PolicySection>

      <PolicySection id="does-not" title="What this project does not do">
        <PolicyList items={project.privacy.does_not} />
      </PolicySection>

      {project.id === "latch" ? <LatchPolicy /> : null}
      {project.id === "finance" ? <FinancePolicy /> : null}
      {project.id === "menu" ? <MenuPolicy /> : null}
      {project.id === "dfw-radar" ? <DfwRadarPolicy /> : null}
      {project.id === "location-tracker" ? <LocationTrackerPolicy /> : null}
      {project.id === "hours-tracker" ? <HoursTrackerPolicy /> : null}
    </PolicyLayout>
  );
}
