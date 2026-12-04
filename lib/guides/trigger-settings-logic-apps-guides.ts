import { automateDoc, learnDoc, note, p, section, table, ul, type Guide } from "./types";

// Checked on 2026-12-04 against Power Automate "Limits of automated, scheduled and instant flows" (limits-and-config),
// the Azure Logic Apps error and exception handling article, and the Azure Logic Apps "Power Automate migration"
// article and its capability comparison table.

const published = "2026-12-04";
const limitsDoc = automateDoc("limits-and-config", "Limits of automated, scheduled and instant flows");

export const triggerSettingsGuide: Guide = {
  slug: "power-automate-trigger-settings-concurrency-split-on-retry",
  title: "Power Automate trigger settings: concurrency, Split On and retry policy explained",
  shortTitle: "Trigger settings explained",
  description: "What the settings on a Power Automate trigger do and when to change them: concurrency control, Split On, trigger conditions, secure inputs and outputs, and the retry policy, with Microsoft's limits for each.",
  eyebrow: "Power Automate how-to",
  keywords: ["Power Automate trigger settings", "concurrency control Power Automate", "Split On Power Automate", "Power Automate retry policy", "degree of parallelism", "debatching Power Automate"],
  published,
  updated: published,
  quickAnswer: "Open the trigger's menu and choose Settings. Concurrency control limits how many runs happen at once (1 to 100, default 25) but can't be turned off again without deleting and re-adding the trigger. Split On starts one run per item when a trigger returns an array, and drops to 100 items when concurrency is on. Trigger conditions stop runs you don't need. The retry policy decides how a failed call is retried. Leave the defaults unless you have a reason to change them.",
  sections: [
    section(
      "where",
      "Where to find the settings",
      p("Select the trigger, open its **...** menu (or the **Settings** tab in the new designer) and choose **Settings**. Not every trigger has every setting: Split On appears only on triggers that return a list, and some triggers have no retry policy.")
    ),
    section(
      "concurrency",
      "Concurrency control",
      p("By default a flow has no limit on how many runs happen at the same time. Turning on **Concurrency control** sets a **Degree of parallelism** from 1 to 100, with 25 as the default. Set it to 1 when runs must happen one after another, for example when each run reads and then updates the same counter."),
      table(
        ["", "Concurrency off (default)", "Concurrency on"],
        ["Runs at the same time", "Unlimited", "1 to 100"],
        ["Waiting runs", "Not applicable", "10 plus the degree of parallelism"],
        ["Split On limit", "5,000 (Low profile) or 100,000", "100"]
      ),
      note("Microsoft's limits page says turning on concurrency control can't be undone without deleting and re-adding the trigger. Saving with it switched off fails with [CannotDisableTriggerConcurrency](/errors/cannotdisabletriggerconcurrency-power-automate)."),
      p("When the waiting queue is full, extra trigger events may be retried by the connector but can be lost if the queue stays full. Microsoft's advice is to leave concurrency control off when every event must become a run.")
    ),
    section(
      "split-on",
      "Split On",
      p("Some triggers, such as **When an item is created** or **When a new email arrives**, can return several items at once. With **Split On** on, the flow starts one run per item, so each run handles a single item without an **Apply to each** loop."),
      ul(
        "Leave it on unless you want one run to handle the whole batch.",
        "With it off, the trigger's output is an array and you loop through it yourself.",
        "With concurrency on, the Split On limit drops to 100 items."
      )
    ),
    section(
      "conditions",
      "Trigger conditions",
      p("A trigger condition is an expression that must be true for a run to start. It saves runs, and Power Platform requests, when most events don't need the flow. The [trigger conditions guide](/guides/power-automate-trigger-conditions-guide) has examples.")
    ),
    section(
      "secure",
      "Secure inputs and outputs",
      p("Turn on **Secure inputs** or **Secure outputs** when the trigger carries passwords, keys or personal data. The run history then hides those values. They are hidden for everyone looking at the run, including you, so turn it on after you have finished testing.")
    ),
    section(
      "retry",
      "Retry policy",
      p("When a connector call fails with a temporary error, such as a timeout or a 429 or 5xx response, it is retried. The default depends on the flow owner's performance profile:"),
      table(
        ["Performance profile", "Default retries"],
        ["Low (for example Microsoft 365 plans and Power Automate Plan 1)", "Up to 2 retries, at intervals growing to about 10 minutes"],
        ["Medium and High", "Up to 12 retries, at intervals growing to about 1 hour"]
      ),
      p("You can choose **None**, **Fixed interval** or **Exponential interval** instead, with up to 90 retries and a delay from 5 seconds to 1 day. Retries count toward your [request limits](/guides/power-platform-request-limits)."),
      ul(
        "Choose **None** when you handle the failure yourself, for example in a [try, catch and finally scope](/guides/power-automate-try-catch-finally-scope).",
        "Choose **Fixed interval** when a service asks you to wait a set time.",
        "Keep the default for most calls."
      )
    )
  ],
  faqs: [
    { question: "How do I make a flow run one at a time?", answer: "Turn on concurrency control in the trigger's settings and set the degree of parallelism to 1. Decide first, because you can't turn it off again without deleting and re-adding the trigger." },
    { question: "Why did my flow start several runs for one trigger?", answer: "Split On is on and the trigger returned several items, so the flow started one run per item. That is the default." },
    { question: "Do retries count toward my limits?", answer: "Yes. Microsoft counts retries as action runs, so they use Power Platform requests." }
  ],
  relatedTools: [],
  relatedPatterns: ["apply-to-each-concurrency-variables-power-automate"],
  relatedLinks: [
    { href: "/guides/power-automate-limits", label: "Power Automate limits" },
    { href: "/guides/power-automate-trigger-conditions-guide", label: "Trigger conditions guide" },
    { href: "/errors/cannotdisabletriggerconcurrency-power-automate", label: "CannotDisableTriggerConcurrency" }
  ],
  sources: [
    limitsDoc,
    learnDoc("azure/logic-apps/error-exception-handling", "Handle errors and exceptions (Azure Logic Apps)")
  ]
};

export const logicAppsVsPowerAutomateGuide: Guide = {
  slug: "power-automate-vs-azure-logic-apps",
  title: "Power Automate vs Azure Logic Apps: which one should you use?",
  shortTitle: "Power Automate vs Logic Apps",
  description: "How Power Automate and Azure Logic Apps differ for makers: who each is for, licensing, security, scale, source control and support, and when a flow should move to Logic Apps.",
  eyebrow: "Power Automate how-to",
  keywords: ["Power Automate vs Logic Apps", "Logic Apps or Power Automate", "migrate Power Automate to Logic Apps", "Logic Apps Standard vs Consumption", "difference between Power Automate and Logic Apps"],
  published,
  updated: published,
  quickAnswer: "They run on the same workflow engine and share the same connectors and expression language. Power Automate is for business users and makers, licensed per user or per flow, and managed in the Power Platform admin center. Azure Logic Apps is for developers and IT, billed through an Azure subscription, with Azure features such as managed identities, virtual networks, Git-based deployment and higher scale. Start in Power Automate for team and Microsoft 365 automation. Move to Logic Apps when a flow becomes a high-volume or security-sensitive integration that IT should own.",
  sections: [
    section(
      "same",
      "What they share",
      p("Cloud flows are built on the Azure Logic Apps engine. The designer, the 1,400+ connectors, triggers such as **Recurrence** and **When an HTTP request is received**, and expressions like `formatDateTime()` work the same way. Much of what you learn in one carries over to the other.")
    ),
    section(
      "compare",
      "How they differ",
      table(
        ["", "Power Automate", "Azure Logic Apps"],
        ["Built for", "Business users, makers, Power Platform solution builders", "Developers, integrators and IT"],
        ["Paid through", "Microsoft 365 or Power Automate licences per user or per flow", "Azure subscription: pay per run (Consumption) or fixed hosting (Standard)"],
        ["Where you build", "Browser designer and mobile app", "Azure portal or Visual Studio Code, with a code view"],
        ["Security", "Entra ID sign-in, data policies (DLP), encryption", "Adds managed identities, Azure role-based access, virtual networks and private endpoints"],
        ["Scale", "Small to medium workloads, with per-licence request limits", "Standard is built for high throughput on dedicated compute"],
        ["Source control", "Solutions and Power Platform pipelines, with DevOps and GitHub tools", "Full Git, ARM or Bicep templates and CI/CD pipelines"],
        ["Monitoring", "Run history, flow checker, Application Insights", "Azure Monitor, Application Insights and alerts"],
        ["Unique to it", "Desktop flows (RPA), Power Apps triggers, business process flows", "B2B and enterprise integration, inline code, deployment slots"]
      ),
      note("Access to a Logic Apps workflow is given on the Azure resource, not tied to one person, so you don't lose it when the builder leaves. A cloud flow belongs to its owner, which is why team flows should use a service account or live in a solution.")
    ),
    section(
      "choose",
      "Which one to choose",
      ul(
        "**Power Automate** when the people who need the automation will build and own it, it works with Microsoft 365 or Power Apps, or it needs desktop flows or approvals.",
        "**Logic Apps** when IT owns it, it moves high volumes between systems, it must reach resources inside an Azure virtual network, or it has to be deployed through Git and pipelines.",
        "**Both together:** a flow can call a Logic Apps workflow through its HTTP trigger, so makers can reuse integrations that IT runs."
      )
    ),
    section(
      "move",
      "Moving a flow to Logic Apps",
      p("Microsoft publishes guidance on migrating flows to Logic Apps (Standard). Plan to recreate every connection, then test that the workflow gives the same results, passes your security checks and performs as expected. Power Apps triggers and desktop flows don't move across and need another design.")
    )
  ],
  faqs: [
    { question: "Is Logic Apps cheaper than Power Automate?", answer: "It depends on volume. Logic Apps Consumption bills per run, so light use can be cheap, while Power Automate is licensed per user or per flow. Compare both with your real run counts." },
    { question: "Can I use the same connectors?", answer: "Mostly. Both offer 1,400+ connectors, but the tier can differ: for example, Word Online (Business) is premium in Power Automate and standard in Logic Apps." },
    { question: "Do expressions work the same way?", answer: "Yes. Both use the workflow definition language, so functions like concat(), formatDateTime() and body() behave the same." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/power-automate-which-connector-should-i-use", label: "Which connector should I use?" },
    { href: "/guides/power-platform-licensing-for-makers", label: "Licensing for makers" },
    { href: "/guides/power-automate-solution-aware-cloud-flows", label: "Solution-aware cloud flows" }
  ],
  sources: [
    learnDoc("azure/logic-apps/power-automate-migration", "Power Automate migration to Azure Logic Apps (Standard)"),
    learnDoc("azure/azure-functions/functions-compare-logic-apps-ms-flow-webjobs", "Choose the right integration and automation services in Azure"),
    limitsDoc
  ]
};

export const triggerSettingsLogicAppsGuides: Guide[] = [triggerSettingsGuide, logicAppsVsPowerAutomateGuide];
