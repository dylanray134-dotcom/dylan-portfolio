import Link from "next/link";
import { PolicyLayout, PolicyList, PolicySection, policyLinkClass } from "@/components/policy-layout";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Terms of Service",
  description:
    "Terms of Service for Dylan Womack’s portfolio website and the apps listed on it, including Apple’s Standard EULA for iOS apps and TestFlight beta terms.",
  path: "/terms",
  image: "/og/privacy.png",
  imageAlt: "Terms of Service for Dylan Womack’s portfolio",
});

export default function TermsPage() {
  return (
    <PolicyLayout
      kicker="Portfolio site"
      title="Terms of Service"
      lede="These terms cover Dylan Womack’s portfolio website and the web and iOS apps listed on it."
      backHref="/"
      backLabel="Home"
      dateLabel="Effective date:"
      updated="December 4, 2026"
      contactLead="Questions about these terms:"
    >
      <PolicySection id="acceptance" title="Acceptance of terms">
        <p>
          By using this website, or any web or iOS app listed on it, you agree to these terms. If you
          do not agree, please do not use them. Some apps have their own terms, such as Apple’s
          Standard EULA below. If those conflict with these terms for that app, the app’s own terms
          apply to it.
        </p>
      </PolicySection>

      <PolicySection id="use" title="Use of the site and apps">
        <p>
          The site describes projects and links to them. You may use the site and the apps for your
          own lawful, personal use. You agree not to:
        </p>
        <PolicyList
          items={[
            "Break the law or infringe anyone’s rights while using them.",
            "Interfere with, overload, or attempt to gain unauthorized access to the site, an app, or the services behind them.",
            "Copy, resell, or redistribute an app or its content except as these terms or the app’s license allow.",
          ]}
        />
        <p>
          How each project handles information is described in its{" "}
          <Link href="/privacy" className={policyLinkClass}>
            privacy policy
          </Link>
          .
        </p>
      </PolicySection>

      <PolicySection id="warranty" title="No warranty">
        <p>
          The site and the apps are provided “as is” and “as available,” without warranties of any
          kind, express or implied, including fitness for a particular purpose, accuracy,
          availability, and non-infringement. Information shown in an app, such as radar, weather,
          star positions, motorcycle details, or financial figures, may be incomplete, delayed, or
          wrong. Do not rely on it for safety, financial, legal, or other important decisions.
        </p>
      </PolicySection>

      <PolicySection id="liability" title="Limitation of liability">
        <p>
          To the fullest extent the law allows, Dylan Womack is not liable for any indirect,
          incidental, special, consequential, or punitive damages, or for any loss of data, profits,
          or revenue, arising from your use of the site or the apps. Where liability cannot be
          excluded, it is limited to the amount you paid for the app in question, or zero if it was
          free. Some places do not allow these limits, so they may not apply to you.
        </p>
      </PolicySection>

      <PolicySection id="intellectual-property" title="Intellectual property">
        <p>
          The site, the apps, and their original text, design, code, and artwork belong to Dylan
          Womack unless noted otherwise. Using them does not give you ownership of them. Names and
          marks of other companies belong to their owners and are used only to identify them; the
          apps are not endorsed by those companies. See the{" "}
          <Link href="/copyright" className={policyLinkClass}>
            Copyright
          </Link>{" "}
          page for details.
        </p>
      </PolicySection>

      <PolicySection id="third-party" title="Third-party links and services">
        <p>
          The site links to services Dylan Womack does not control, and the apps may rely on them.
          Those include:
        </p>
        <PolicyList
          items={[
            "The Apple App Store and TestFlight, which are subject to Apple’s terms.",
            "Web apps hosted on Vercel or Firebase Hosting, which are subject to those providers’ terms and may log standard connection data.",
            "GitHub, and other sites or data sources an app uses, such as Google sign-in or weather and radar providers.",
          ]}
        />
        <p>
          Dylan Womack is not responsible for the content, availability, or practices of third-party
          services. Your use of them is at your own risk and under their terms.
        </p>
      </PolicySection>

      <PolicySection id="apple-eula" title="Apple’s Standard EULA for iOS apps">
        <p>
          iOS apps downloaded from the App Store are licensed to you under Apple’s Standard End User
          License Agreement unless the app’s listing states a different license:{" "}
          <a
            className={policyLinkClass}
            href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/"
            target="_blank"
            rel="noopener noreferrer"
          >
            https://www.apple.com/legal/internet-services/itunes/dev/stdeula/
          </a>
        </p>
        <p>
          Apple is not a party to these terms and has no obligation to provide maintenance or
          support for the apps.
        </p>
      </PolicySection>

      <PolicySection id="testflight" title="TestFlight betas">
        <p>
          Apps offered through TestFlight are beta versions provided for testing. They may be
          unstable, contain errors, change without notice, lose data, or be withdrawn at any time. A
          beta may differ from the final App Store release. Use a beta at your own risk, and do not
          rely on it for anything important. TestFlight itself is governed by Apple’s terms.
        </p>
      </PolicySection>

      <PolicySection id="changes" title="Changes to these terms">
        <p>
          These terms may change. The updated version will be posted on this page with a new
          effective date. Continuing to use the site or an app after a change means you accept the
          updated terms.
        </p>
      </PolicySection>

      <PolicySection id="governing-law" title="Governing law">
        <p>
          These terms are governed by the laws of the State of Texas, USA, without regard to its
          conflict-of-law rules. Any dispute about them is to be brought in the state or federal
          courts located in Texas, unless the law where you live requires otherwise.
        </p>
      </PolicySection>
    </PolicyLayout>
  );
}
