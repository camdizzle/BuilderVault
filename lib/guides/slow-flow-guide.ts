import { automateDoc, learnDoc, note, ol, p, section, table, ul, type Guide } from "./types";

// Checked on 2026-12-04 against "Understand platform limits and avoid throttling" (Power Automate guidance, updated
// 2026-09-18), "Troubleshoot slow running flows" (Microsoft support) and "Limits of automated, scheduled and instant
// flows". Daily request numbers are left to the request limits guide so they stay in one place.

const published = "2026-12-04";

export const slowFlowGuide: Guide = {
  slug: "why-is-my-power-automate-flow-slow",
  title: "Why is my Power Automate flow slow? Find the cause and fix it",
  shortTitle: "Why is my flow slow?",
  description: "A step-by-step way to find out why a cloud flow runs slowly or sits on one step: a slow service, connector throttling, the daily action limit, concurrency, or the owner's licence, and what fixes each one.",
  eyebrow: "Power Automate how-to",
  keywords: ["Power Automate flow slow", "flow running slowly", "flow stuck on one step", "Power Automate throttling", "your flow's performance may be slow", "flow delayed"],
  published,
  updated: published,
  quickAnswer: "Open the slow run and find the step that takes the time. If one action waits, the service behind it is slow or its connector is throttling you (look for 429 errors). If every step is delayed across the whole flow, the flow is over its daily action limit, which depends on the owner's licence. Fix it by making the flow do fewer actions (trigger conditions, filter queries, Select instead of loops) or by giving it a Process licence.",
  sections: [
    section(
      "find",
      "Step 1: find where the time goes",
      ol(
        "Open the flow's **Run history** and select a slow run.",
        "Look at the duration shown on each action. Note whether one action is slow or everything is.",
        "Check for actions that retried. A retried action shows its attempts, and each attempt adds wait time.",
        "Open the flow's details page, select **Analytics**, then the **Actions** tab, to see how many actions the flow runs per day."
      )
    ),
    section(
      "causes",
      "Step 2: match the symptom to the cause",
      table(
        ["What you see", "Likely cause", "What helps"],
        ["One action takes minutes, with no errors", "The service behind it is slow, for example a heavy SQL query", "Speed up the query or the service; return less data"],
        ["One connector fails with 429 and \"Rate limit is exceeded\", then retries", "That connector's own throttling limit", "Spread calls over time, batch them, or use another connection"],
        ["Every action is delayed, and the daily action count is high", "The flow is over its daily action limit", "Fewer actions, or a Process licence"],
        ["Dataverse actions fail or slow down under load", "Dataverse service protection limits", "Send fewer requests at once; a Process licence doesn't raise these"],
        ["Runs wait before starting", "Trigger concurrency is on and runs are queued", "Raise the degree of parallelism, or check for long runs blocking the queue"],
        ["A banner says the flow's performance may be slow because it's running more actions than expected", "The flow is running more actions than its limit", "Same as the daily action limit"]
      ),
      p("Connector limits are per connection. For example, Microsoft's slow-flows article says the SharePoint connector allows 600 actions per minute, and one connection shared by several flows still gets only 600. Each connector's reference page lists its limits.")
    ),
    section(
      "fewer-actions",
      "Fix: make the flow do fewer actions",
      p("Every trigger and action counts, including Compose and Initialize variable, and an action inside **Apply to each** counts once per item. Retries and pagination count too. Skipped actions don't."),
      ul(
        "Add [trigger conditions](/guides/power-automate-trigger-conditions-guide) so the flow only runs for items it needs, instead of starting and then checking.",
        "Filter at the source with a [filter query](/guides/sharepoint-get-items-filter-query) and **Top count**, instead of looping over everything.",
        "Use [Select and Filter array](/guides/power-automate-data-operations-select-filter-join) to reshape data rather than a loop of Compose actions.",
        "Run scheduled flows less often if once a minute or once an hour isn't really needed.",
        "Store a property you reuse in a variable, so later actions don't carry a large output as their input.",
        "Turn off retries you don't need."
      )
    ),
    section(
      "capacity",
      "Fix: give the flow more capacity",
      p("A cloud flow runs on its owner's licence, so the same flow can be slower for one owner than another. If the owner leaves the organization, the flow drops to the lowest performance profile. The [request limits guide](/guides/power-platform-request-limits) lists the daily numbers for each licence."),
      ul(
        "Assign a **Process** licence to the flow. It gives the flow its own 250,000 actions per 24 hours, whoever owns it. The flow must be in a solution.",
        "Up to 10 Process licences can be stacked on one flow, or one licence can be shared by a flow group of up to 25 solution-aware flows.",
        "After assigning the licence, open and save the flow so it picks up the new limit straight away. Otherwise it updates in the background within a week."
      ),
      note("The Power Platform requests add-on raises a user's daily limit, not a flow's, so it doesn't fix a throttled flow. A pay-as-you-go environment changes billing but doesn't raise connector or Dataverse limits.")
    ),
    section(
      "suspended",
      "If the flow was turned off",
      p("Microsoft turns off a flow that stays over its limits for 14 days in a row and tells the owner. Fix the cause, or assign a Process licence, then turn the flow back on. If it keeps going over the limit, it will be turned off again.")
    )
  ],
  faqs: [
    { question: "Why is my flow fast when I test it but slow later?", answer: "Testing runs it once. In real use it may run far more often, for example on every email, and hit the daily action limit. Check the Analytics tab for the daily action count." },
    { question: "Does a premium licence make flows faster?", answer: "It raises the daily action limit, so flows that were being throttled for going over the lower limit speed up. It doesn't make a slow service or a throttled connector faster." },
    { question: "Do skipped actions count toward the limit?", answer: "Not toward the daily action limit. Successful and failed actions count, and so do retries and pagination requests." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/power-platform-request-limits", label: "Power Platform request limits" },
    { href: "/guides/power-automate-limits", label: "Power Automate limits" },
    { href: "/guides/power-automate-trigger-settings-concurrency-split-on-retry", label: "Trigger settings explained" },
    { href: "/errors/429-rate-limit-exceeded-power-automate", label: "429 Rate limit is exceeded" }
  ],
  sources: [
    automateDoc("guidance/coding-guidelines/understand-limits", "Understand platform limits and avoid throttling"),
    learnDoc("troubleshoot/power-platform/power-automate/flow-run-issues/troubleshoot-slow-running-flows", "Troubleshoot slow running flows"),
    automateDoc("limits-and-config", "Limits of automated, scheduled and instant flows")
  ]
};
