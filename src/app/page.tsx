import { CopyToClipboardButton } from "@/components/copy-to-clipboard";

const outreachEmail = `Subject: Elevate {Gym Name}’s member experience in 14 days

Hi {First Name},

I’m {Your Name}, founder of a studio that builds high-impact visuals and digital experiences for fitness brands. We help boutique gyms stand out with:

• Rapid-turnaround brand campaigns and promo graphics
• High-retention landing pages and funnels for seasonal pushes
• Immersive 3D assets for class previews, merch and in-gym displays
• Lightweight mobile experiences to keep members engaged between visits

Recently, we helped a strength studio increase trial-to-membership conversions by 34% with a refreshed offer page + social content system built in two weeks.

If boosting member sign-ups or retention is on your roadmap, I can sketch a mini action plan tailored to {Gym Name}—no strings attached. Would you be open to a 15-minute call next week?

Either way, keep crushing it with your community!

Best,
{Your Name}
{Website or Portfolio}
{Phone or Calendly}`;

const discoverySteps = [
  {
    title: "Map the Priority List",
    description:
      "Sort the gyms you pulled from Yelp by city and brand positioning. Start with 15 boutique or specialized studios with strong Google reviews—these convert best.",
  },
  {
    title: "Capture Reachable Emails",
    description:
      "Visit each gym’s website, then grab owner/manager emails from About, Team, or press kits. As a fallback, use LinkedIn company pages or WHOIS records for contact details.",
  },
  {
    title: "Log Progress in Your CRM",
    description:
      "Track outreach date, follow-up reminders, pain points, and responses. Update status (New ➜ Contacted ➜ Warm ➜ Interested) so you never miss a lead.",
  },
];

const followUps = [
  {
    title: "T+2 Days: Quick Nudge",
    body:
      "Reply to your original thread with a single-sentence reminder plus a new micro-win idea (e.g., seasonal challenge landing page). Keep it friendly and light.",
  },
  {
    title: "T+5 Days: Social Proof",
    body:
      "Share a relevant case study snippet or before/after visual. Reiterate the conversion lift or retention stat you delivered for a similar gym.",
  },
  {
    title: "T+10 Days: Value First",
    body:
      "Offer a free audit: 3 homepage tweaks, campaign concept, or 3D mockup thumbnail. Show you’ve already invested in them.",
  },
];

const qualificationSignals = [
  "Replies asking for pricing, timelines, or scope details.",
  "Mentions of an upcoming launch, challenge, or rebrand you can assist with.",
  "Requests to jump on a call or loop in a marketing decision-maker.",
  "Positive reactions to your portfolio links or past results.",
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-100 via-white to-zinc-200">
      <main className="mx-auto flex w-full max-w-5xl flex-col gap-16 px-6 py-16 sm:px-10 lg:px-16">
        <section className="relative overflow-hidden rounded-3xl bg-black text-white">
          <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/60 via-transparent to-blue-500/40"></div>
          <div className="relative z-10 flex flex-col gap-8 p-10 sm:p-16">
            <div className="flex flex-col gap-3">
              <span className="text-sm font-medium uppercase tracking-[0.2em] text-emerald-200">
                Gym Growth Playbook
              </span>
              <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">
                Convert Yelp fitness leads into paying design clients.
              </h1>
              <p className="max-w-2xl text-lg text-zinc-100/80">
                Use this streamlined outreach system to identify decision-makers,
                send irresistible offers, and notify your team the moment a gym
                expresses interest.
              </p>
            </div>
            <div className="flex flex-col gap-6 rounded-2xl bg-white/10 p-8 backdrop-blur sm:flex-row sm:items-center sm:justify-between">
              <div className="max-w-xl space-y-1 text-sm text-zinc-100/80">
                <p className="font-semibold uppercase tracking-wide text-emerald-200">
                  Quick Wins
                </p>
                <ul className="space-y-1">
                  <li>• Prioritized gym list with manual email discovery.</li>
                  <li>• High-conversion email crafted for fitness founders.</li>
                  <li>• Follow-up cadence and qualification signals.</li>
                </ul>
              </div>
              <CopyToClipboardButton
                text={outreachEmail}
                label="Copy Outreach Email"
                className="self-start sm:self-auto"
              />
            </div>
          </div>
        </section>

        <section className="grid gap-8 lg:grid-cols-[2fr,3fr] lg:items-start">
          <article className="space-y-6 rounded-3xl border border-zinc-200 bg-white p-10 shadow-sm">
            <h2 className="text-2xl font-semibold text-zinc-900">
              01. Discovery Sprint
            </h2>
            <p className="text-base text-zinc-600">
              Dedicate one focused session to building a vetted outreach list.
              The goal is 15 gyms with clear owner/operator visibility and
              compelling customer reviews.
            </p>
            <div className="space-y-5">
              {discoverySteps.map((step) => (
                <div
                  key={step.title}
                  className="rounded-2xl border border-zinc-100 bg-zinc-50 p-5"
                >
                  <h3 className="text-lg font-semibold text-zinc-900">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm text-zinc-600">{step.description}</p>
                </div>
              ))}
            </div>
          </article>

          <article className="flex flex-col gap-6 rounded-3xl border border-emerald-100 bg-gradient-to-br from-emerald-50 via-white to-sky-50 p-10 shadow-sm">
            <h2 className="text-2xl font-semibold text-zinc-900">
              Outreach Email (Ready to Send)
            </h2>
            <p className="text-sm uppercase tracking-[0.3em] text-emerald-500">
              Customizable Template
            </p>
            <div className="rounded-2xl border border-emerald-100 bg-white p-6 text-sm leading-relaxed text-zinc-700 shadow-inner">
              <pre className="whitespace-pre-wrap break-words font-mono text-xs leading-6 text-zinc-700">
                {outreachEmail}
              </pre>
            </div>
            <CopyToClipboardButton
              text={outreachEmail}
              label="Copy Email Template"
              className="self-start bg-emerald-500 hover:bg-emerald-600"
            />
            <p className="text-sm text-zinc-600">
              Personalize the {`{Gym Name}`} hook by referencing their top class,
              signature program, or review snippet. Swap in a relevant proof point
              from your portfolio.
            </p>
          </article>
        </section>

        <section className="grid gap-8 lg:grid-cols-2">
          <article className="space-y-6 rounded-3xl border border-zinc-200 bg-white p-10 shadow-sm">
            <h2 className="text-2xl font-semibold text-zinc-900">
              02. Follow-Up Cadence
            </h2>
            <p className="text-base text-zinc-600">
              Keep the thread alive with value-packed nudges. Each touchpoint adds
              context and positions you as a proactive partner.
            </p>
            <div className="space-y-5">
              {followUps.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-zinc-100 bg-zinc-50 p-5"
                >
                  <h3 className="text-lg font-semibold text-zinc-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-zinc-600">{item.body}</p>
                </div>
              ))}
            </div>
          </article>

          <article className="space-y-6 rounded-3xl border border-zinc-200 bg-white p-10 shadow-sm">
            <h2 className="text-2xl font-semibold text-zinc-900">
              03. Qualification Signals
            </h2>
            <p className="text-base text-zinc-600">
              Record any signal that indicates real buying intent. The moment one
              shows up, notify your closer or account manager to take over.
            </p>
            <ul className="space-y-3 text-sm text-zinc-600">
              {qualificationSignals.map((signal) => (
                <li
                  key={signal}
                  className="flex gap-3 rounded-2xl border border-zinc-100 bg-zinc-50 p-4"
                >
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-emerald-500"></span>
                  <span>{signal}</span>
                </li>
              ))}
            </ul>
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-sm text-emerald-700">
              <p className="font-semibold uppercase tracking-wide text-emerald-600">
                Notify the Team
              </p>
              <p className="mt-2">
                When a gym is “Interested”, forward the thread with your notes on
                pain points, urgency, and budget signals so your closer can move
                fast.
              </p>
            </div>
          </article>
        </section>

        <section className="mb-8 rounded-3xl border border-zinc-200 bg-white p-10 shadow-sm">
          <h2 className="text-2xl font-semibold text-zinc-900">
            Tracking Dashboard Blueprint
          </h2>
          <p className="mt-3 text-base text-zinc-600">
            Recreate this pipeline in Airtable, Notion, or a simple spreadsheet to
            keep every outreach touch organized.
          </p>
          <div className="mt-8 overflow-hidden rounded-2xl border border-zinc-100">
            <table className="min-w-full divide-y divide-zinc-100 text-sm">
              <thead className="bg-zinc-50 text-left text-xs font-semibold uppercase tracking-wide text-zinc-500">
                <tr>
                  <th className="px-6 py-4">Gym</th>
                  <th className="px-6 py-4">Point of Contact</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Last Touch</th>
                  <th className="px-6 py-4">Next Action</th>
                  <th className="px-6 py-4">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 bg-white">
                <tr>
                  <td className="px-6 py-4 font-medium text-zinc-900">
                    Apex Strength Lab (Austin)
                  </td>
                  <td className="px-6 py-4 text-zinc-600">Jordan Matthews</td>
                  <td className="px-6 py-4">
                    <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
                      Warm
                    </span>
                  </td>
                  <td className="px-6 py-4 text-zinc-600">Mon, Apr 15</td>
                  <td className="px-6 py-4 text-zinc-600">Send T+5 follow-up</td>
                  <td className="px-6 py-4 text-zinc-600">
                    Wants summer challenge landing page; tight 2-week timeline.
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-medium text-zinc-900">
                    Velocity Spin Studio (Denver)
                  </td>
                  <td className="px-6 py-4 text-zinc-600">Melissa Carter</td>
                  <td className="px-6 py-4">
                    <span className="rounded-full bg-zinc-200 px-3 py-1 text-xs font-semibold text-zinc-700">
                      Contacted
                    </span>
                  </td>
                  <td className="px-6 py-4 text-zinc-600">Thu, Apr 11</td>
                  <td className="px-6 py-4 text-zinc-600">
                    Schedule 15-min audit review
                  </td>
                  <td className="px-6 py-4 text-zinc-600">
                    Interested in 3D renders for new studio layout.
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-medium text-zinc-900">
                    Momentum Pilates Loft (Seattle)
                  </td>
                  <td className="px-6 py-4 text-zinc-600">Alex Rivera</td>
                  <td className="px-6 py-4">
                    <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-700">
                      Interested
                    </span>
                  </td>
                  <td className="px-6 py-4 text-zinc-600">Tue, Apr 9</td>
                  <td className="px-6 py-4 text-zinc-600">
                    Hand off to closer with deck
                  </td>
                  <td className="px-6 py-4 text-zinc-600">
                    Wants hybrid app for remote members; budget flexibility.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}
