import Link from "next/link";
import { PolicySection, policyLinkClass } from "@/components/policy-layout";

export function HoursTrackerPolicy() {
  return (
    <>
      <PolicySection id="ht-scope" title="What this policy covers">
        <p>
          This policy covers Hours Tracker on the web and Hours Tracker Timesheet, the native iOS app,
          version 1.3.0.
        </p>
        <p>
          Hours Tracker records jobs, hours, notes, and pay. The web app and the iOS app share the
          same purpose. The sections below say which parts apply to the web app, the iOS app, or
          both.
        </p>
      </PolicySection>

      <PolicySection id="ht-signin" title="Sign-in, guest use, and cloud sync">
        <p>
          You can use Hours Tracker as a guest, or you can sign in. Guest hours stay on the device
          or in the browser you used. They are not copied into an account.
        </p>
        <p>
          On the web, sign-in uses Google. Signed-in jobs, hours, notes, pay, and custom job
          backgrounds are stored in private per-account Firestore documents. Other people who open
          the site cannot read them.
        </p>
        <p>
          On iOS, you can sign in with Apple or with Google, or continue as a guest. Sign in with
          Apple can share your name and email, or a private relay address if you choose Hide My
          Email. That identity is used only to keep your Hours Tracker account and to sync your
          hours. It is not used for advertising.
        </p>
        <p>
          When you are signed in, cloud sync keeps your jobs and hours with your account so they
          can follow you across signed-in sessions. Guest data is not uploaded as part of that
          sync.
        </p>
      </PolicySection>

      <PolicySection id="ht-purchases" title="Apple in-app purchases">
        <p>
          Hours Tracker Timesheet offers optional Pro upgrades through Apple In-App Purchase using
          StoreKit 2: Pro Monthly, Pro Yearly, and Pro Lifetime.
        </p>
        <p>
          Apple handles the payment. The developer does not collect your payment card number,
          billing address, or other payment card data. Apple may share purchase status with the
          app so Pro features can be unlocked.
        </p>
      </PolicySection>

      <PolicySection id="ht-calendar" title="Apple Calendar sync">
        <p>
          If you allow it, Hours Tracker Timesheet can read and write events in Apple Calendar through
          EventKit. That access is used solely to sync logged shifts to the Apple calendar you
          choose.
        </p>
        <p>
          Calendar access is optional. Hours Tracker does not use Calendar to read unrelated
          events for advertising or analytics.
        </p>
      </PolicySection>

      <PolicySection id="ht-photos" title="Custom photo backgrounds">
        <p>
          On iOS, you can choose a custom photo background with the Photos picker. The selected
          photo is stored locally on the device and is used as that job’s backdrop.
        </p>
        <p>
          On the web, a custom job photo stays on the device in guest mode. When you are signed in
          with Google, that backdrop can sync with your account.
        </p>
      </PolicySection>

      <PolicySection id="ht-widgets" title="Widgets and Live Activities">
        <p>
          Hours Tracker Timesheet widgets and Live Activities show shift status on the Home Screen, Lock
          Screen, or Dynamic Island. The app and those widgets share status and data through
          on-device App Group storage.
        </p>
        <p>That shared storage stays on the device. It is not a separate developer server.</p>
      </PolicySection>

      <PolicySection id="ht-delete" title="Account deletion">
        <p>
          If you have an account, you can delete it directly in the iOS app in Settings. Deleting
          the account removes the Hours Tracker account and the hours stored with it.
        </p>
        <p>
          Guest hours can be cleared from the device or browser you used. Deleting the iOS app
          removes on-device data that was not synced to an account.
        </p>
      </PolicySection>

      <PolicySection id="ht-terms" title="Terms">
        <p>
          Use of Hours Tracker is covered by the{" "}
          <Link href="/terms" className={policyLinkClass}>
            Terms of Service
          </Link>
          . iOS apps downloaded from the App Store are also licensed under Apple’s standard End
          User License Agreement.
        </p>
      </PolicySection>
    </>
  );
}
