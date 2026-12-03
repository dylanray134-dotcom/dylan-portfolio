import { PolicyList, PolicySection } from "@/components/policy-layout";

export function DfwRadarPolicy() {
  return (
    <>
      <PolicySection id="dfw-scope" title="What this policy covers">
        <p>
          This policy covers the DFW Radar web app and the DFW Radar iOS app (iOS version 1.0.0).
          The sections below say which parts apply to the web app, the iOS app, or both.
        </p>
      </PolicySection>

      <PolicySection id="dfw-ios" title="iOS app (version 1.0.0)">
        <p>
          The iOS app has no account or sign-in. It has no ads, no analytics, no crash-reporting
          SDK, and no tracking. It does not use the advertising identifier (IDFA).
        </p>
        <p>
          Settings are stored on the device only. They are not sent to the developer or to any
          other server.
        </p>
      </PolicySection>

      <PolicySection id="dfw-ios-location" title="iOS: location">
        <p>
          The iOS app uses precise location only while the app is in use. Its coordinates are sent
          to Open-Meteo to fetch the weather sheet and the widget forecasts.
        </p>
        <p>
          Those coordinates are not stored on any server run by the developer, and they are not
          linked to your identity.
        </p>
        <p>
          When you search for a place for a widget, the text you type is sent to Open-Meteo
          Geocoding to find matching places.
        </p>
      </PolicySection>

      <PolicySection id="dfw-ios-requests" title="iOS: requests that do not include your location">
        <PolicyList
          items={[
            "Radar tiles come from WFAA/TEGNA.",
            "Observations come from Aviation Weather (METAR). They are requested by region, not by your location.",
            "Alerts come from the National Weather Service.",
          ]}
        />
        <p>These requests do not include your location.</p>
      </PolicySection>
    </>
  );
}
