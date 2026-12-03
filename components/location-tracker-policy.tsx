import { PolicyList, PolicySection, policyLinkClass } from "@/components/policy-layout";

export function LocationTrackerPolicy() {
  return (
    <>
      <PolicySection id="lt-version" title="What this policy covers">
        <p>This policy describes Personal Location Tracker, App Store version 1.0.</p>
        <p>
          The app has no accounts and no developer server. Your visits, places, and photos are
          stored on your device. If you turn on iCloud sync, they sync through your own private
          iCloud (CloudKit) storage.
        </p>
      </PolicySection>

      <PolicySection id="lt-location" title="Location and motion">
        <p>
          When you allow it, the app uses your device location, including in the background while
          the app is closed. This is how it records when you arrive at and leave a saved place, using
          geofences.
        </p>
        <p>The app also uses motion and fitness activity on the device.</p>
      </PolicySection>

      <PolicySection id="lt-leaves" title="What can leave your device">
        <p>Information leaves your device only when you use these features.</p>
        <PolicyList
          items={[
            "Google Street View photos (Pro): the place’s coordinates or address are sent to Google’s Street View Static API to check coverage and download one image. The image is cached on the device. No identity or visit history is sent. Google’s privacy policy applies to that request.",
            "Calendar sync (Pro, optional): visit events are written through iOS into a calendar on your iPhone. If that calendar belongs to an account such as Google, iOS syncs it to that provider. The app does not sign in to Google and does not call the Google Calendar API.",
            "Exports (CSV, Excel, PDF): shared only by you, through the iOS share sheet.",
          ]}
        />
      </PolicySection>

      <PolicySection id="lt-purchases" title="Purchases">
        <p>
          Pro is optional. It is offered as a monthly subscription, a yearly subscription with a
          7-day free trial, and a one-time lifetime purchase, all through Apple in-app purchase.
          Apple handles payments entirely. The app does not receive your payment details.
        </p>
      </PolicySection>

      <PolicySection id="lt-label" title="App Store privacy label">
        <p>
          Data Not Linked to You: Location (precise and coarse) and Fitness, used for app
          functionality.
        </p>
        <p>No data is linked to you. The app does not track you and does not use the IDFA or App Tracking Transparency.</p>
      </PolicySection>

      <PolicySection id="lt-terms" title="Terms">
        <p>
          The app is licensed under Apple’s standard End User License Agreement:{" "}
          <a
            className={policyLinkClass}
            href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/"
            target="_blank"
            rel="noopener noreferrer"
          >
            https://www.apple.com/legal/internet-services/itunes/dev/stdeula/
          </a>
        </p>
      </PolicySection>
    </>
  );
}
