import { policyLinkClass } from "@/components/policy-layout";
import { owner } from "@/lib/projects";

const faqs = [
  {
    q: "How do I log hours?",
    a: "Enter a shift by hand with the start time, end time, and unpaid break. Hours Tracker totals the time and pay for that job.",
  },
  {
    q: "What does the Pro live timer do?",
    a: "Pro includes a live timer so you can clock a shift as it happens, then keep the finished hours on the timesheet.",
  },
  {
    q: "Can I track more than one job?",
    a: "Yes. Hours Tracker supports multi-job tracking, with separate hours, rates, and history for each job.",
  },
  {
    q: "Does it sync with Apple Calendar?",
    a: "On iOS, Apple Calendar sync can write logged shifts to the Apple calendar you choose.",
  },
  {
    q: "Can I export my hours?",
    a: "Yes. Export hours as CSV or PDF when you need a timesheet or a copy of your records.",
  },
  {
    q: "Are there widgets or Live Activities?",
    a: "Hours Tracker Timesheet includes widgets and Live Activities so you can see shift status without opening the full app.",
  },
  {
    q: "Can I ask Siri about my hours or pay?",
    a: "With Hours Tracker Pro, Siri can tell you weekly and monthly hours worked and accrued pay from your Default Job. Try short phrases such as “Hours Tracker pay this week” or “Hours Tracker hours this month.”",
  },
];

export function HoursTrackerSupport() {
  return (
    <section className="mt-12 max-w-3xl" aria-labelledby="support-heading">
      <h2 id="support-heading" className="font-display text-2xl tracking-tight">
        Support
      </h2>
      <p className="mt-3 leading-relaxed text-muted">
        Hours Tracker Timesheet is the iOS app for logging work hours, tracking more than one job, and
        keeping a timesheet you can export. With Pro, you can also ask Siri for weekly or monthly
        hours and pay from your Default Job. For help, email{" "}
        <a className={policyLinkClass} href={`mailto:${owner.email}`}>
          {owner.email}
        </a>
        .
      </p>
      <dl className="mt-6 space-y-5">
        {faqs.map((item) => (
          <div key={item.q}>
            <dt className="font-medium text-cream">{item.q}</dt>
            <dd className="mt-1 leading-relaxed text-muted">{item.a}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
