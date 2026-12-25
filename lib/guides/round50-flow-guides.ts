import { automateDoc, code, learnDoc, note, ol, p, section, table, ul, type Guide } from "./types";

// Checked on 2026-12-25 against Microsoft documentation:
// - Understand flow failure notifications (power-automate/understand-flow-failure-notifications, ms.date 2026-04-03):
//   per-run failure alerts and the weekly failure digest, recipients, 28-day cooldown, never sent to admins.
// - Troubleshoot a cloud flow (power-automate/fix-flow-failures, ms.date 2026-10-29): repair tips emails, Fix my flow,
//   28-day run history, Edit columns, All runs, Resubmit.
// - Find and fix errors with Flow Checker (power-automate/error-checker) and the coding guideline on Flow Checker.
// - Monitoring and alerting coding guideline (power-automate/guidance/coding-guidelines/monitoring-and-alerting,
//   ms.date 2026-06-01): per-flow Analytics, 24 hour refresh, not in government clouds, Dataverse FlowRun table.
// - Automation center overview (power-automate/automation-center-overview, ms.date 2026-03-06): solution-aware flows only,
//   co-owned flows not shown yet, owner required, Recommendations needs a Managed Environment, up to an hour of delay.
// - Monitor Power Automate in the admin center (power-platform/admin/monitoring/monitor-power-automate, ms.date 2026-11-05).
// - Limits and configuration (power-automate/limits-and-config, ms.date 2026-11-10): 14 day and 90 day turn-off rules,
//   30 day notice, run retention, owner leaving moves the flow to the Low performance profile.
// - Data policy impact on apps and flows (power-platform/admin/dlp-impact-policies-apps-flows): background process marks
//   flows Suspended, polling mode. dlp-connector-classification: HTTP, HTTP Webhook and When an HTTP request is received
//   can be classified in data policies.
// - Support articles: cloud flow suspended for missing attended / unattended RPA capability (2023), manage orphaned flows
//   when the owner leaves (ms.date 2026-06-11).
// - Share a cloud flow (power-automate/create-team-flows, ms.date 2026-11-19) and Guide to cloud flow sharing and
//   permissions (power-automate/guide-to-cloud-flow-sharing-permissions).
// - Add OAuth authentication for HTTP request triggers (power-automate/oauth-authentication, ms.date 2026-10-29) and
//   Regenerate the SAS key used in HTTP trigger flows (power-automate/regenerate-sas-key). Support article "Troubleshoot
//   cloud flow triggers" (flow-run-issues/triggers-troubleshoot, ms.date 2026-08-07): logic.azure.com trigger URLs moved,
//   old URLs stopped on November 30, 2025, Get-AdminFlowWithMigratingTriggerUrl, DLP suspension and flow checker.
// - Create incoming webhooks with Workflows (Teams platform docs add-incoming-webhook): connectors retired May 2026,
//   Adaptive Card and MessageCard payloads, 28 KB, more than four requests a second throttled, private channels.
//   support.microsoft.com "Create incoming webhooks with Workflows for Microsoft Teams": template names, no premium licence.
//   Microsoft 365 Developer Blog "Retirement of Office 365 connectors within Microsoft Teams" and its dated updates.
//   Microsoft Teams connector reference (connectors/teams): webhook trigger options, token rule, throttling.
// - Export and import non-solution flows (power-automate/export-import-flow-non-solution, ms.date 2026-10-29).

const published = "2026-12-25";
const g = (slug: string, label: string) => `[${label}](/guides/${slug})`;
const e = (slug: string, label: string) => `[${label}](/errors/${slug})`;

const failureNoticeDoc = automateDoc("understand-flow-failure-notifications", "Understand flow failure notifications");
const fixFailuresDoc = automateDoc("fix-flow-failures", "Troubleshoot a cloud flow");
const checkerDoc = automateDoc("error-checker", "Find and fix errors with Flow Checker");
const monitoringGuideDoc = automateDoc("guidance/coding-guidelines/monitoring-and-alerting", "Monitoring and alerting for cloud flows");
const automationCenterDoc = automateDoc("automation-center-overview", "Automation center overview");
const adminMonitorDoc = learnDoc("power-platform/admin/monitoring/monitor-power-automate", "Monitor Power Automate in the Power Platform admin center");
const limitsDoc = automateDoc("limits-and-config", "Limits and configuration in Power Automate");
const dlpImpactDoc = learnDoc("power-platform/admin/dlp-impact-policies-apps-flows", "Impact of data policies on apps and flows");
const dlpClassDoc = learnDoc("power-platform/admin/dlp-connector-classification", "Connector classification in data policies");
const attendedDoc = learnDoc("troubleshoot/power-platform/power-automate/desktop-flows/cloud-flow-suspended-missing-attended-rpa-capability", "Cloud flow suspended: owner is missing the attended RPA capability");
const unattendedDoc = learnDoc("troubleshoot/power-platform/power-automate/desktop-flows/cloud-flow-suspended-missing-unattended-rpa-capability", "Cloud flow suspended: missing the unattended RPA capability");
const orphanDoc = learnDoc("troubleshoot/power-platform/power-automate/flow-management/manage-orphan-flow-when-owner-leaves-org", "Manage orphaned flows when the owner leaves the organization");
const shareDoc = automateDoc("create-team-flows", "Share a cloud flow");
const sharingGuideDoc = automateDoc("guide-to-cloud-flow-sharing-permissions", "Guide to cloud flow sharing and permissions");
const changeOwnerDoc = automateDoc("change-cloud-flow-owner", "Change the owner of a cloud flow");
const oauthDoc = automateDoc("oauth-authentication", "Add OAuth authentication for HTTP request triggers");
const sasDoc = automateDoc("regenerate-sas-key", "Regenerate the SAS key used in HTTP trigger flows");
const teamsWebhookDoc = learnDoc("microsoftteams/platform/webhooks-and-connectors/how-to/add-incoming-webhook", "Create incoming webhooks with Workflows (Teams platform documentation)");
const teamsSupportDoc = { href: "https://support.microsoft.com/en-us/teams/apps-service/create-incoming-webhooks-with-workflows-for-microsoft-teams", label: "Create incoming webhooks with Workflows for Microsoft Teams (Microsoft Support)" };
const retirementBlog = { href: "https://devblogs.microsoft.com/microsoft365dev/retirement-of-office-365-connectors-within-microsoft-teams/", label: "Retirement of Office 365 connectors within Microsoft Teams (Microsoft 365 Developer Blog)" };
const teamsConnectorDoc = learnDoc("connectors/teams/", "Microsoft Teams connector reference");
const triggersDoc = learnDoc("troubleshoot/power-platform/power-automate/flow-run-issues/triggers-troubleshoot", "Troubleshoot cloud flow triggers");
const packageDoc = automateDoc("export-import-flow-non-solution", "Export and import non-solution flows");
const exportSolutionDoc = automateDoc("export-flow-solution", "Export a solution");
const importSolutionDoc = automateDoc("import-flow-solution", "Import a solution");

const runLink = code(`concat(
  'https://make.powerautomate.com/environments/',
  workflow()?['tags']?['environmentName'],
  '/flows/',
  workflow()?['tags']?['logicAppName'],
  '/runs/',
  workflow()?['run']?['name']
)`, "Link to the current run");

// 1. Monitor the flows you own
export const monitorFlowsGuide: Guide = {
  slug: "power-automate-monitor-flows-you-own",
  title: "Monitor the Power Automate flows you own: failure emails, run history, analytics and the automation center",
  shortTitle: "Monitor the flows you own",
  description: "Every way Microsoft gives a maker to keep an eye on their cloud flows: per-run failure alerts and the weekly failure digest, run history, per-flow analytics, flow checker, the automation center, and an alert you build into the flow yourself.",
  eyebrow: "Power Automate how-to",
  keywords: [
    "monitor Power Automate flows",
    "Power Automate failure email",
    "Power Automate weekly failure digest",
    "flow failure notification",
    "Power Automate run history",
    "Power Automate flow analytics",
    "automation center Power Automate",
    "flow checker"
  ],
  published,
  updated: published,
  quickAnswer: "Power Automate already emails owners and co-owners in two ways: a per-run failure alert for known, fixable problems such as a broken connection, and a weekly failure digest that summarises every failure. Neither reaches run-only users or admins, and per-run alerts pause for 28 days after one is sent. For anything that matters, also add your own alert step that runs after a failure, check the flow's run history and Analytics, and use the automation center for flows in solutions.",
  sections: [
    section(
      "built-in-emails",
      "The emails Power Automate sends on its own",
      p("Microsoft describes two kinds of failure email. You don't have to set either up, but you should know what they cover and what they miss."),
      table(
        ["Email", "When it arrives", "What it covers"],
        ["**Per-run failure alert**", "Shortly after a run fails, when the system recognises a known, fixable issue", "Broken or expired connections, throttled actions, AI Builder errors, desktop flow errors and known connector errors. It includes steps to fix the problem."],
        ["**Weekly failure digest**", "Once a week", "A summary of all flow failures across your environments over the past week, whatever the failure type"]
      ),
      p("Who receives them depends on the flow:"),
      table(
        ["Flow", "Recipients"],
        ["A personal flow, not shared", "The creator only"],
        ["A flow with co-owners", "All co-owners. Run-only users aren't included. If no co-owners are found, the creator gets it"],
        ["A solution-aware flow", "The current owner and co-owners recorded in Dataverse"]
      ),
      ul(
        "Failure alerts are never sent to environment admins or tenant admins. If the only owner is away or has left, nobody hears about the failure.",
        "After a per-run alert is sent for a flow, there's a **28-day cooldown** before another per-run alert can be sent for the same flow. A flow that fails every day for a month gets one alert, not thirty.",
        "Ordinary action failures, such as a condition that sends bad data to SharePoint, and cascade failures don't get a per-run alert. They only appear in the weekly digest.",
        "Microsoft notes that per-run alerts aren't turned on for every flow by default, so check the flow's settings if you expect them and they never come."
      ),
      p("Microsoft's troubleshooting page also describes **repair tips** emails: they show how many times the flow failed, offer a link to retry with the same input data, and have a **Fix my flow** button. You can turn them off for a single flow from its properties menu."),
      note("The rule that matters most: give every important flow at least one co-owner, ideally a group. That's the only way the built-in emails reach someone other than the person who built it. See " + g("power-automate-share-cloud-flow-co-owners-run-only", "share a cloud flow") + ".")
    ),
    section(
      "own-alert",
      "Build the alert you actually want",
      p("Because the built-in emails are rate-limited and skip ordinary failures, add your own alert to any flow that people rely on. It runs only when something before it failed."),
      ol(
        "Put the flow's main steps inside a **Scope** action named Try.",
        "After the scope, add **Post message in a chat or channel** (Microsoft Teams) or **Send an email (V2)** (Office 365 Outlook).",
        "On that step, open **Configure run after** (in the new designer, the step's **Settings** tab), clear **is successful**, and select **has failed** and **has timed out**.",
        "Put a link to the failed run in the message, using the expression below, so whoever reads it can open the run in one select.",
        "Send it to a channel or a shared mailbox rather than one person, so the alert survives holidays and leavers."
      ),
      runLink,
      p("The " + g("power-automate-try-catch-finally-scope", "try, catch and finally guide") + " shows the full pattern, including how to read which action failed and still end the run as Failed. If you used to rely on mobile push notifications, see " + g("power-automate-notifications-without-mobile-app", "flow notifications without the mobile app") + ".")
    ),
    section(
      "run-history",
      "Run history and Resubmit",
      ul(
        "Open the flow's details page. The **28-day run history** section lists recent runs with their status. Select a run's date to open it.",
        "Select **Edit columns** to add columns to the list, then **Save**. The **All runs** view shows the same list with your columns.",
        "In a failed run, the failed action is marked. Open it to read the error, the inputs it received and what it returned.",
        "After you fix the cause, select **Resubmit** to run the flow again with the same trigger data."
      ),
      p("Run history is kept for 30 days from each run's start. To keep it longer, or to report across many flows, store it in Dataverse. See " + g("power-automate-flow-run-history-dataverse", "cloud flow run history in Dataverse") + ", and " + g("troubleshoot-failed-flow-run", "troubleshoot a failed run") + " for how to read a failure.")
    ),
    section(
      "analytics",
      "Analytics for one flow",
      p("On the flow's details page, select **Analytics** at the top. The dashboard summarises the number of runs, success and failure rates, and average execution time over a rolling 30 days."),
      ul(
        "The reports refresh about every 24 hours, so today's failures may not show yet. Use run history for anything urgent.",
        "Analytics isn't available in government and sovereign clouds.",
        "On the same page, the **Process insights** card's **Improve your flow** option opens process mining for the flow, which helps spot bursts of actions that could hit throttling limits."
      )
    ),
    section(
      "flow-checker",
      "Flow checker",
      p("Flow checker finds errors that stop a flow running, such as missing inputs, misconfigured actions and connection problems, and warnings about practices that hurt performance or reliability. In the designer, select the **Flow checker** icon (a stethoscope) on the command bar, or select the red error on an action. It also opens by itself when you save a flow that has errors or warnings."),
      p("Flow checker is also where Power Automate explains why a flow can't run. For example, Microsoft's support article on suspended desktop flow licensing says to open **Flow checker** to see the details. Open it whenever a flow shows as **Suspended** or its **Run** button is greyed out. See " + g("why-power-automate-flow-turned-off-or-suspended", "why a flow was turned off or suspended") + ".")
    ),
    section(
      "automation-center",
      "The automation center",
      p("The automation center in Power Automate gathers run data for cloud and desktop flows in one place. Its **Monitor** section has pages for runs, work queues, machines, errors and AI Builder activity. The **Runs** page has **Overview**, **Run history** and **Current desktop flow runs** tabs."),
      table(
        ["Know this", "Detail"],
        ["Which flows appear", "Only runs of cloud flows that are in a solution. Flows outside solutions don't appear"],
        ["Whose flows", "Flows you own. Being a co-owner isn't enough yet, and runs of flows shared with you don't show. Admins with environment-wide access see more"],
        ["Where the data comes from", "Flow run data stored in Dataverse. New cloud flow runs can take up to an hour to appear"],
        ["Recommendations", "A premium feature that needs a Managed Environment"]
      ),
      p("If your important flows aren't in solutions yet, that's a good reason to move them. See " + g("power-automate-solution-aware-cloud-flows", "solution-aware cloud flows") + ".")
    ),
    section(
      "admins",
      "What admins can see",
      ul(
        "In the Power Platform admin center, **Monitor** > **Power Automate** shows success rate, run count and duration for flows. You need to be a system administrator on the environment to see the flow names there.",
        "Environment analytics in the admin center shows the number of failed runs over the last 28 days, but not which flows failed.",
        "Application Insights can collect cloud flow telemetry from one or more environments and raise custom alerts, for example on failures. Ask your admin team whether it's set up in your tenant."
      )
    ),
    section(
      "which",
      "Which tool answers which question",
      table(
        ["Question", "Where to look"],
        ["Did last night's run work?", "Run history on the flow's details page"],
        ["Tell me as soon as this flow fails", "Your own alert step after a Try scope"],
        ["Is the flow getting less reliable?", "Analytics on the details page"],
        ["Why can't this flow run at all?", "Flow checker in the designer"],
        ["How are all my solution flows doing?", "Automation center, Runs"],
        ["Which flows in the environment fail most?", "Ask an admin: admin center Monitor, or Application Insights"]
      )
    )
  ],
  faqs: [
    { question: "Does Power Automate email me when my flow fails?", answer: "Yes, in two ways. A per-run failure alert arrives for known, fixable problems such as an expired connection, and a weekly failure digest summarises all failures. Per-run alerts pause for 28 days after one is sent for a flow, so add your own alert step for flows that matter." },
    { question: "Do co-owners get flow failure emails?", answer: "Yes. For a shared flow, Microsoft sends failure alerts to all co-owners. Run-only users and admins don't get them." },
    { question: "Why didn't I get a failure email?", answer: "Per-run alerts only cover known, fixable failure types and have a 28-day cooldown per flow. Ordinary action failures only appear in the weekly digest. Check that alerts are turned on in the flow's settings, and add your own alert step after a Try scope." },
    { question: "How long is run history kept?", answer: "30 days from each run's start. The details page shows the last 28 days. Store run history in Dataverse if you need it for longer." },
    { question: "Why doesn't my flow appear in the automation center?", answer: "The automation center only shows runs of cloud flows that are in a solution, and only for flows you own. Flows shared with you as co-owner don't show yet." }
  ],
  relatedTools: ["power-automate-expression-builder"],
  relatedPatterns: ["teams-channel-notification-deep-link-to-app"],
  relatedLinks: [
    { href: "/guides/troubleshoot-failed-flow-run", label: "Troubleshoot a failed flow run" },
    { href: "/guides/power-automate-flow-run-history-dataverse", label: "Cloud flow run history in Dataverse" },
    { href: "/guides/why-power-automate-flow-turned-off-or-suspended", label: "Why was my flow turned off or suspended?" },
    { href: "/guides/power-automate-guides-by-task", label: "Power Automate guides by task" }
  ],
  sources: [failureNoticeDoc, fixFailuresDoc, checkerDoc, monitoringGuideDoc, automationCenterDoc, adminMonitorDoc, limitsDoc]
};

// 2. Why was my flow turned off or suspended?
export const flowTurnedOffGuide: Guide = {
  slug: "why-power-automate-flow-turned-off-or-suspended",
  title: "Why was my Power Automate flow turned off or suspended, and how do I turn it back on?",
  shortTitle: "Why was my flow turned off or suspended?",
  description: "The documented reasons Power Automate switches a cloud flow off or marks it Suspended: 14 days of failures or throttling, 90 days without a trigger, a data policy change, a missing licence, an owner who left, a suspended environment or a broken connection. How to tell which one it was, and how to fix it.",
  eyebrow: "Power Automate how-to",
  keywords: [
    "Power Automate flow turned off",
    "Power Automate flow suspended",
    "flow suspended data policy",
    "flow turned off 90 days",
    "flow turned off after 14 days of failures",
    "turn flow back on",
    "flow suspended licence",
    "orphaned flow owner left"
  ],
  published,
  updated: published,
  quickAnswer: "Power Automate turns a cloud flow off when it fails continuously for 14 days, is consistently throttled for 14 days, or isn't triggered for 90 days (owners with premium or Process licences are exempt from the 90 day rule, and owners get 30 days' notice). It marks a flow Suspended when the flow breaks a data policy or its owner lacks a required licence, such as attended RPA for desktop flows. Open Flow checker to see the reason, fix it, then turn the flow on again from its details page.",
  sections: [
    section(
      "reasons",
      "The reasons, and how to recognise each",
      table(
        ["Reason", "What you see", "Fix"],
        ["The trigger or actions failed continuously for **14 days**", "Flow is off; run history is a long run of failures", "Fix the failure, then turn the flow on"],
        ["The flow was consistently throttled for **14 days**", "Flow is off; runs were slow or delayed before that", "Make the flow do less per run, or give it a Process licence for dedicated capacity"],
        ["The flow wasn't triggered for **90 days**", "Flow is off after an email warning sent 30 days earlier", "Turn it back on. Exempt if the owner has a premium licence or the flow has a Process or per flow licence"],
        ["A data policy now blocks a connector it uses, or puts two of its connectors in different groups", "Status **Suspended**; Flow checker names the policy problem", "Change the flow to comply, or ask an admin to change the policy"],
        ["The owner lacks a licence the flow needs, such as attended RPA for a desktop flow step", "Status **Suspended**; the **Run** button is greyed out", "Give the owner the licence, or assign a per flow (Process) plan to the flow"],
        ["Unattended desktop flow, but the environment has no unattended add-on", "Status **Suspended**", "An admin assigns the add-on to the environment"],
        ["The owner left and their connections stopped working", "Runs fail with connection errors; the flow may then hit the 14 day rule", "Add a co-owner and replace the connections"],
        ["The whole environment was suspended", "Every flow in the environment stops", "Fix the environment (see below)"]
      ),
      p("Microsoft's limits page says the 90 day rule is a \"might\": a flow that isn't triggered for 90 days might be turned off. Plan as if it will be.")
    ),
    section(
      "find",
      "Find out which reason it is",
      ol(
        "Check your mailbox and the co-owners' mailboxes. Owners and co-owners are told 30 days before a flow is suspended for inactivity, and Microsoft tells owners to watch their email for notifications about flows that keep exceeding throughput limits.",
        "Open the flow's details page and look at the status and the **28-day run history**. A wall of failures points to the 14 day rule; no runs at all points to the 90 day rule.",
        "Open the flow in the designer and select **Flow checker** (the stethoscope icon). For data policy and licence problems, the reason is listed there.",
        "Look at the flow's connections. A warning on a connection, or an owner whose account is disabled, points to the owner and connection reasons.",
        "If every flow in the environment stopped at once, ask an admin about the environment's state."
      )
    ),
    section(
      "turn-on",
      "Turn the flow back on",
      p("Fix the cause first. A flow that still breaks a data policy or still lacks a licence won't stay on. Then open the flow's details page and select **Turn on**. Anyone who owns the flow can do this, including co-owners."),
      ul(
        "Turning a flow off stops new runs, but runs already in progress carry on until they finish. Turning it on doesn't replay events that happened while it was off.",
        "For a polling trigger such as a SharePoint or Outlook trigger, check whether anything arrived while the flow was off and process it by hand or with a one-off instant flow.",
        "Flows that fire rarely, such as a yearly reminder, are the ones the 90 day rule catches. The documented exemptions are a premium licence for the owner or a Process or per flow licence for the flow. Without one, make sure a co-owner watches for the 30 day warning email and turns the flow back on."
      ),
      note("If the flow is in a solution and was imported, it can also arrive turned off because a connection reference wasn't set. That's a different problem with its own fix: " + e("flows-not-turned-on-after-solution-import-connection-references", "flows turned off after a solution import") + ".")
    ),
    section(
      "data-policy",
      "Suspended by a data policy",
      p("When an admin creates or changes a data policy, flows that were fine under the old policy can break the new one. A background process marks those flows **Suspended**, and they won't run until the maker fixes the violation. Microsoft says this works in a polling mode, so it isn't instant: a flow can be suspended some time after the policy change."),
      ol(
        "Open Flow checker and note which connectors it names.",
        "If a connector is now **Blocked**, remove or replace those steps.",
        "If two connectors are now in different groups (Business and Non-business), you can't use them together in one flow. Redesign the flow so it uses connectors from one group only, or ask your admin whether the policy should change.",
        "Save, check Flow checker is clear, then turn the flow on."
      ),
      p("Microsoft's trigger troubleshooting article adds a quick test: a suspended flow's trigger doesn't fire, and if you edit and save the flow, Flow checker reports the data policy violation. If a policy blocks the connectors outright, creating the flow fails with " + e("looks-like-this-workflow-is-disabled-by-your-organization", "Looks like this workflow is disabled by your organization") + "."),
      p("The HTTP actions and the **When an HTTP request is received** trigger can be classified in data policies like any other connector, so HTTP-based flows are often the first to be suspended after a tightening. See " + g("power-platform-data-policies-admin", "data policies for admins") + " for how the groups work.")
    ),
    section(
      "licence",
      "Suspended for a licence",
      ul(
        "**Attended desktop flow step:** if the cloud flow calls a desktop flow in **Attended** mode and the owner has no per-user plan with attended RPA, the flow is suspended and its **Run** button is greyed out. Flow checker offers a trial, a request to your admin, or a purchase. Alternatively, open **Details** > **Edit** and assign a per flow plan to the flow, if your admin has allocated one to the environment.",
        "**Unattended desktop flow step:** the environment needs an unattended add-on, assigned in the Power Platform admin center. Check **Settings** (the gear) > **View my licenses**: an assigned add-on shows under **Environment capacities**.",
        "**Premium connectors:** a flow with premium connectors needs a Power Automate licence for the person whose licence it uses; Power Apps, Dynamics 365 or Office 365 licences aren't enough. This shows up as " + e("user-does-not-have-a-service-plan-adequate-for-non-standard-connection", "The user does not have a service plan adequate for the non-Standard connection") + "."
      ),
      p("See " + g("power-automate-licensing-premium-process", "Power Automate licensing: premium and Process") + " for which licence covers which flow.")
    ),
    section(
      "owner-left",
      "The owner left the organisation",
      p("A flow with no valid owner is an orphaned flow. It keeps its definition, but connections tied to the departed account stop working, so runs fail. Microsoft also says that when the original owner leaves, the flow drops to the **Low** performance profile."),
      ol(
        "An admin opens the environment in the Power Platform admin center, goes to **Resources** > **Flows**, and looks for flows with no one in the **Owners** column.",
        "They select the flow, select **Share**, add a new owner and select **Save**. For many flows, the admin cmdlets `Get-AdminFlowOwnerRole` and `Set-AdminFlowOwnerRole` do the same in bulk.",
        "The new owner opens the flow and replaces each connection that used the old account with their own or a service account's.",
        "They turn the flow on if it was turned off."
      ),
      p("The " + g("hand-over-power-automate-flows-when-someone-leaves", "flow handover guide") + " has the full checklist, including what to do before someone leaves.")
    ),
    section(
      "environment",
      "The environment itself was suspended",
      p("Sometimes it isn't the flow at all. Microsoft is retiring some environment types, and suspended environments stop everything in them:"),
      ul(
        "Unmanaged developer environments were suspended from December 15, 2026, and deletion starts on January 15, 2027, unless they're made managed.",
        "Dataverse for Teams environments that aren't upgraded are suspended on September 15, 2027."
      ),
      p("See the " + g("power-platform-retirements-deprecations-tracker", "retirements tracker") + " and " + g("power-platform-environment-types", "environment types") + ".")
    ),
    section(
      "prevent",
      "Stop it happening again",
      ul(
        "Add a co-owner, preferably a group, to every flow that matters, so warning emails don't go to one inbox.",
        "Add your own failure alert so you find out on day one, not day fourteen. See " + g("power-automate-monitor-flows-you-own", "monitor the flows you own") + ".",
        "Use a service account or service principal as owner for business-critical flows, with makers as co-owners.",
        "Ask your admin to tell makers before tightening a data policy, and to run an impact check first."
      )
    )
  ],
  faqs: [
    { question: "Why did Power Automate turn off my flow?", answer: "The documented reasons are continuous failures for 14 days, consistent throttling for 14 days, and no trigger activity for 90 days. Flows can also be suspended for breaking a data policy or missing a licence." },
    { question: "Does the 90 day rule apply to every flow?", answer: "No. Flows owned by users with premium licences, or with a Process or per flow licence, aren't subject to it. Owners and co-owners are notified 30 days before suspension and can turn the flow back on." },
    { question: "What does Suspended mean on a flow?", answer: "The flow can't run until a problem is fixed, usually a data policy violation or a missing licence such as attended RPA. Open Flow checker in the designer to see the reason." },
    { question: "How do I turn a flow back on?", answer: "Fix the cause, then open the flow's details page and select Turn on. Events that happened while it was off aren't replayed." },
    { question: "What happens to a flow when its owner leaves?", answer: "It becomes orphaned. Connections tied to their account stop working and the flow moves to the Low performance profile. An admin can add a new owner from the admin center, and the new owner replaces the connections." }
  ],
  relatedTools: [],
  relatedPatterns: ["turn-on-flows-after-solution-import"],
  relatedLinks: [
    { href: "/guides/power-automate-limits", label: "Power Automate limits" },
    { href: "/guides/hand-over-power-automate-flows-when-someone-leaves", label: "Hand over flows when someone leaves" },
    { href: "/errors/workflowtriggerisnotenabled-power-apps-flow", label: "WorkflowTriggerIsNotEnabled" },
    { href: "/guides/power-automate-guides-by-task", label: "Power Automate guides by task" }
  ],
  sources: [limitsDoc, dlpImpactDoc, dlpClassDoc, triggersDoc, attendedDoc, unattendedDoc, orphanDoc, checkerDoc]
};

// 3. Share a cloud flow
export const shareFlowGuide: Guide = {
  slug: "power-automate-share-cloud-flow-co-owners-run-only",
  title: "Share a Power Automate cloud flow: co-owners, run-only users, groups and SharePoint lists",
  shortTitle: "Share a cloud flow",
  description: "The difference between a co-owner and a run-only user, what each can and can't do, whose connections the flow uses, when to share with a group or a SharePoint list, and the options for flows in solutions or for sending someone a copy.",
  eyebrow: "Power Automate how-to",
  keywords: [
    "share Power Automate flow",
    "add co-owner to flow",
    "run-only user Power Automate",
    "Provided by run-only user",
    "share flow with SharePoint list",
    "share flow with security group",
    "send a copy of a flow",
    "team flows"
  ],
  published,
  updated: published,
  quickAnswer: "Add a co-owner when someone needs to edit the flow, see its run history and fix it: they get almost everything the creator has, except removing the creator. Add a run-only user when someone only needs to start an instant flow, such as a button or selected-item flow: they can't open, edit or see its runs. For co-owners, prefer a group or a SharePoint list, so access follows team membership. Run-only users can be asked to sign in with their own connections or use yours.",
  sections: [
    section(
      "compare",
      "Co-owner or run-only user",
      table(
        ["", "Co-owner", "Run-only user"],
        ["Open and edit the flow", "Yes", "No. They only get the way to run it"],
        ["Run it", "Yes", "Yes, from the button, the selected item or the app it's attached to"],
        ["See run history", "Yes", "No"],
        ["Turn it on or off, rename, delete", "Yes", "No"],
        ["Share it with others", "Yes, add or remove co-owners and run-only users, but not remove the creator", "No"],
        ["Whose connections", "The connections defined in the flow. They can add their own, but can't change the credentials of a connection another owner created", "Yours, or their own if you set a connection to **Provided by run-only user**"],
        ["Where they see it", "**Team flows**, and listed under **Owners**", "Only where they can run it, such as a button or an app"],
        ["Gets failure emails", "Yes", "No"]
      ),
      note("The Power Automate Free licence doesn't include flow sharing.")
    ),
    section(
      "co-owner",
      "Add a co-owner",
      ol(
        "Sign in to Power Automate and select **My flows**.",
        "Select the flow, then the vertical ellipsis (**⋮**), then **Share**.",
        "Enter the name, email address or group name of the person or group.",
        "They become an owner straight away and the flow appears in their **Team flows**."
      ),
      p("You must be the creator or an owner to add or remove owners. To remove one, open the flow's details page, select **Edit** in the **Owners** section, select **Delete** (the bin) next to the owner, then **Remove**."),
      p("Microsoft's advice is to keep the list of co-owners to the people who need it, and to share with a group rather than many individuals."),
      note("When you remove an owner whose sign-in is used by one of the flow's connections, Microsoft says to update those connections so the flow continues to run properly.")
    ),
    section(
      "groups-lists",
      "Share with a group or a SharePoint list",
      p("You can add a group as a co-owner or as run-only users, so access changes when the group's membership changes. That's the best way to make sure a flow survives someone leaving."),
      p("You can also add a **SharePoint list** as a co-owner. Everyone who has edit access to the list then gets edit access to the flow. Microsoft's rule of thumb is to use a list when the flow is connected to that SharePoint list, and a group in every other case. Adding a list as a co-owner isn't available in GCC High and DoD tenants.")
    ),
    section(
      "run-only",
      "Add run-only users",
      p("Run-only access is for **instant flows**: flows with a manual trigger such as a button, or a selected item in SharePoint. Run-only users can't edit or change the flow in any way."),
      ol(
        "On the flow's details page, in the **Run only users** section, select **Edit**.",
        "In the **Manage run-only permissions** panel, add the users or groups.",
        "For each connection the flow uses, choose whether run-only users **provide their own** connection or the flow **uses the connection** already in it.",
        "Select **Save**."
      ),
      table(
        ["Connection setting", "What happens", "Use it when"],
        ["**Provided by run-only user**", "The person running the flow signs in, and the flow acts with their permissions", "Each person should only see or change what they're allowed to, such as their own mailbox or files"],
        ["**Use this connection**", "The flow runs with the connection you chose, whoever starts it", "The flow needs access the runners don't have, such as a service account's list. Be sure you're happy for anyone with run access to act as that account"]
      ),
      p("A flow called by another flow is a special case: a parent flow can't pass its connections to a child, so the child's run-only settings must use **Use this connection**. See " + g("power-automate-child-flows-run-a-child-flow", "child flows") + " and " + e("child-workflows-only-support-embedded-connections", "Child workflows only support embedded connections") + ".")
    ),
    section(
      "solutions",
      "Flows in solutions",
      ul(
        "Sharing a flow and giving someone access to its environment are separate. Before you add a co-owner to a solution-aware flow, make sure they can get into the environment and have a security role that lets them edit the flow.",
        "You can change the owner of a solution-aware flow by editing its details. For a flow outside a solution, add it to a solution first, then change its owner.",
        "In an environment without Dataverse you can't change the owner. Instead, the new owner makes their own flow from yours, for example from a copy you send them."
      ),
      p("See " + g("power-automate-solution-aware-cloud-flows", "solution-aware cloud flows") + ".")
    ),
    section(
      "copy",
      "Give someone their own copy instead",
      p("If someone wants the same flow for themselves rather than access to yours, send them a copy or export it as a package for them to import. They set up their own connections and run it independently."),
      ul(
        "A copy is a separate flow. Your later changes don't reach it.",
        "You can't take a copy back once you've sent it.",
        "Exporting needs you to be an owner or co-owner. See " + g("power-automate-move-flow-between-environments", "move a flow between environments") + "."
      )
    ),
    section(
      "checklist",
      "A sharing checklist for a business flow",
      ul(
        "A service account or service principal owns the flow, and the makers are co-owners.",
        "Co-owners are a group, or the SharePoint list the flow works on.",
        "Run-only connections are set deliberately, not left at the default.",
        "Connections don't depend on one person's account.",
        "Someone other than the builder gets the failure emails. See " + g("power-automate-monitor-flows-you-own", "monitor the flows you own") + "."
      )
    )
  ],
  faqs: [
    { question: "What's the difference between a co-owner and a run-only user?", answer: "A co-owner can edit the flow, see its run history, turn it on or off and share it. A run-only user can only start an instant flow and can't open it or see its runs." },
    { question: "Can I share a scheduled or automated flow with run-only users?", answer: "No. Run-only permissions are for instant flows, which start from a manual trigger such as a button or a selected item. For other flows, add co-owners." },
    { question: "Whose connections does a shared flow use?", answer: "Co-owners use the connections defined in the flow. Run-only users use the flow's connection unless you set that connection to Provided by run-only user, in which case they sign in with their own." },
    { question: "Can I add a SharePoint list as a flow owner?", answer: "Yes. Everyone with edit access to the list gets edit access to the flow. It isn't available in GCC High and DoD tenants." },
    { question: "Can a co-owner remove the person who created the flow?", answer: "No. Co-owners can add and remove other owners, but not the flow's creator." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/hand-over-power-automate-flows-when-someone-leaves", label: "Hand over flows when someone leaves" },
    { href: "/guides/call-power-automate-flow-from-power-apps", label: "Call a flow from Power Apps" },
    { href: "/guides/power-automate-guides-by-task", label: "Power Automate guides by task" }
  ],
  sources: [shareDoc, sharingGuideDoc, changeOwnerDoc, failureNoticeDoc]
};

// 4. Secure the When an HTTP request is received trigger
export const secureHttpTriggerGuide: Guide = {
  slug: "power-automate-secure-http-request-trigger",
  title: "Secure the When an HTTP request is received trigger: who can call it, OAuth and the SAS URL",
  shortTitle: "Secure the HTTP request trigger",
  description: "How the three Who can trigger the flow options protect an HTTP-triggered flow, which token claims callers must send, the audience for each cloud, how to treat and rotate the signed URL, and what admins can control with data policies.",
  eyebrow: "Power Automate how-to",
  keywords: [
    "When an HTTP request is received security",
    "Who can trigger the flow",
    "Any user in my tenant",
    "Specific users in my tenant",
    "HTTP trigger OAuth Power Automate",
    "regenerate SAS key HTTP trigger",
    "HTTP trigger sig parameter",
    "secure Power Automate webhook"
  ],
  published,
  updated: published,
  quickAnswer: "Set Who can trigger the flow to Any user in my tenant (the default) or Specific users in my tenant whenever the caller can get a Microsoft Entra ID token. The caller then sends a bearer token whose audience matches your cloud, for example the public cloud flow service. Use Anyone only for senders that can't sign in: then the URL's sig value is the only protection, so keep it out of chats and code, check a shared secret in the flow, and regenerate the key if it leaks.",
  sections: [
    section(
      "options",
      "The three options",
      p("Open the trigger and look at **Who can trigger the flow?**. Microsoft describes the options like this:"),
      table(
        ["Option", "Who can start the flow", "Use it for"],
        ["**Any user in my tenant**", "Any user in the same tenant as the maker, who must send a valid token", "Internal apps, scripts and other flows that can sign in"],
        ["**Specific users in my tenant**", "Only the users you list in **Allowed users**, by email address, or service principals by object ID", "One known system or service account calling the flow"],
        ["**Anyone**", "Anyone who has the URL and knows the JSON schema. Microsoft calls it a legacy setting with open access", "Outside services that can't get an Entra ID token, such as many webhook senders"]
      ),
      ul(
        "If you choose **Specific users in my tenant** and leave **Allowed users** blank, the flow is limited to the tenant, the same as the first option.",
        "Microsoft made the tenant restriction the default for new HTTP triggers. Older flows may still be set to **Anyone**, so check them."
      )
    ),
    section(
      "oauth",
      "What a caller has to send",
      p("With either tenant option, every request must carry a Microsoft Entra ID bearer token in the `Authorization` header. The token must include these claims:"),
      table(
        ["Claim", "Meaning"],
        ["`aud`", "The audience: the flow service for your cloud (values below). It must match exactly, including the trailing slash"],
        ["`iss`", "The issuer of the caller's token"],
        ["`tid`", "The caller's tenant ID"],
        ["`oid`", "The caller's object ID. Needed only when the trigger is limited to specific users"]
      ),
      code(`Public cloud  https://service.flow.microsoft.com/
GCC           https://gov.service.flow.microsoft.us/
GCC High      https://high.service.flow.microsoft.us/
DoD           https://service.flow.appsplatform.us/
China         https://service.powerautomate.cn/`, "Audience (aud) by cloud"),
      ul(
        "A script or app gets the token with the Microsoft Authentication Library (MSAL). To check what's in a token, Microsoft suggests decoding it with a JWT viewer.",
        "Another flow in the same tenant can call yours with the **HTTP** action and Active Directory OAuth authentication. See " + g("power-automate-http-quick-start", "the HTTP quick start") + ".",
        "For a background service, register an app in Microsoft Entra ID, add its service principal's object ID to **Allowed users**, and have it request a token for the audience above."
      )
    ),
    section(
      "anyone",
      "If you must use Anyone",
      p("The trigger's URL ends with a `sig=` value. With **Anyone**, that signature is the only thing standing between your flow and the internet, so treat the whole URL like a password."),
      ul(
        "Don't paste it into Teams chats, tickets, wiki pages or source code. Keep it in the calling system's secret store.",
        "Check a shared secret as the flow's first step. For example, have the sender put a header such as `x-api-key` on each request, compare it with a value stored in an environment variable, and end the run with a **Response** action returning 401 when it doesn't match.",
        "Validate the body with the trigger's JSON schema and a **Parse JSON** step, and reject anything unexpected.",
        "Never let the request body choose what the flow does with powerful connections, such as which list to delete from or who to email."
      ),
      note("For the Teams webhook trigger (**When a Teams webhook request is received**), Microsoft warns: don't send an authentication token header when the trigger is set to **Anyone**, or requests fail. With the tenant options, you must send one.")
    ),
    section(
      "rotate",
      "Rotate the URL if it leaks",
      p("Regenerating the key creates a new `sig=` value and stops the old URL working at once. Microsoft documents a way to do it from the browser:"),
      ol(
        "Open the flow in the designer and note the current `sig=` value in the trigger's URL.",
        "Open the flow's **Details** page (not the designer) in Microsoft Edge, open **Developer tools** and the **Network** tab, then refresh the page.",
        "Filter on `api.flow` and select the request that starts with `runs?api-version=`. Copy its **Request URL** and its **Authorization** header.",
        "In the copied URL, replace the word `runs` with `regenerateAccessKey`.",
        "In the **Console** tab, send a POST request to that URL with the Authorization header, using the fetch snippet on Microsoft's page.",
        "Reopen the trigger and confirm the `sig=` value changed, then give the new URL to the calling system."
      ),
      p("If the console says **Rejected**, check the URL anyway: Microsoft notes the key may still have changed. Plan a short outage, because the caller fails until it has the new URL.")
    ),
    section(
      "url-move",
      "Old URLs that stopped working in November 2025",
      p("Separately from any key you rotate, Microsoft moved HTTP and Teams webhook trigger URLs that contained `logic.azure.com` to new addresses as part of an infrastructure upgrade. Both URLs worked until November 30, 2025. From that date the old URLs stopped working and the flows don't trigger from them."),
      ul(
        "It affected only flows in environments on the Logic Apps architecture. The flow's details page or designer showed a banner with the new URL; flows without the banner weren't affected.",
        "Copy the current URL from the trigger card and give it to every system that calls the flow, including other flows that call it with the **HTTP** action. Flows called with **Run a child flow** need no change.",
        "The new URL can be longer than 255 characters. Check that the calling system can store it.",
        "Admins can list the affected flows in an environment with the PowerShell cmdlet below, from the Power Apps administration module."
      ),
      code("Get-AdminFlowWithMigratingTriggerUrl -EnvironmentName <EnvironmentName>", "List flows whose trigger URL moved")
    ),
    section(
      "admins",
      "What admins can control",
      ul(
        "The **When an HTTP request is received** trigger, the **HTTP** action and **HTTP Webhook** can all be classified in data policies, including **Blocked**. A tenant that blocks the trigger stops anyone building inbound HTTP flows in the environments the policy covers.",
        "If a policy is tightened after you build the flow, it can be suspended. See " + g("why-power-automate-flow-turned-off-or-suspended", "why a flow was turned off or suspended") + ".",
        "Talk to your admin before you expose a flow with **Anyone**. Many organisations require the tenant options for anything that touches business data."
      )
    ),
    section(
      "checklist",
      "Checklist",
      table(
        ["Check", "Why"],
        ["Trigger is set to a tenant option wherever the caller can sign in", "A leaked URL alone is then useless"],
        ["**Allowed users** lists only the service principal or users that call it", "Narrows who can call it inside your tenant"],
        ["The URL isn't stored in plain text anywhere people can read", "With Anyone, the URL is the key"],
        ["The flow checks a shared secret and the body shape before doing work", "A second lock for Anyone flows"],
        ["The flow returns a **Response** with a real status", "Callers otherwise get 202 Accepted and can't tell success from failure"],
        ["You know how to regenerate the key", "So a leak is a ten-minute fix"]
      )
    )
  ],
  faqs: [
    { question: "Who can call my HTTP-triggered flow?", answer: "It depends on Who can trigger the flow. Any user in my tenant and Specific users in my tenant need a valid Microsoft Entra ID token from your tenant. Anyone allows any caller that has the URL." },
    { question: "What audience should the token have?", answer: "For the public cloud it's the flow service address shown on this page, with a trailing slash. GCC, GCC High, DoD and China each have their own value, listed in Microsoft's OAuth article." },
    { question: "How do I change the URL of an HTTP trigger?", answer: "Regenerate the SAS key. Microsoft documents a method that calls regenerateAccessKey from the browser's developer tools on the flow's details page. The old URL stops working." },
    { question: "Is the Anyone option safe?", answer: "Only as safe as the URL is secret. Microsoft calls it a legacy setting with open access. Use a tenant option where you can, and add a shared secret check when you can't." },
    { question: "Can my admin block HTTP-triggered flows?", answer: "Yes. The When an HTTP request is received trigger can be classified or blocked in data policies like other connectors." }
  ],
  relatedTools: ["parse-json-schema-generator"],
  relatedPatterns: ["http-oauth-client-credentials-graph-power-automate", "teams-workflows-webhook-post-to-channel"],
  relatedLinks: [
    { href: "/guides/power-automate-http-quick-start", label: "HTTP quick start" },
    { href: "/guides/power-platform-data-policies-admin", label: "Data policies for admins" },
    { href: "/expressions/listcallbackurl", label: "listCallbackUrl" },
    { href: "/guides/power-automate-guides-by-task", label: "Power Automate guides by task" }
  ],
  sources: [oauthDoc, sasDoc, triggersDoc, dlpClassDoc, teamsConnectorDoc]
};

// 5. Teams Workflows replaces Office 365 Connectors
export const teamsWorkflowsGuide: Guide = {
  slug: "teams-workflows-replace-office-365-connectors-webhooks",
  title: "Replace Office 365 Connectors and incoming webhooks in Teams with Workflows",
  shortTitle: "Teams Workflows instead of Office 365 Connectors",
  description: "Office 365 Connectors in Teams, including connector-based incoming webhooks, were retired in May 2026. The timeline Microsoft published, how a Workflows webhook works, which template to pick, what payloads it accepts, and the limits and ownership traps to know.",
  eyebrow: "Power Automate how-to",
  keywords: [
    "Office 365 Connectors retirement Teams",
    "incoming webhook retired Teams",
    "Teams Workflows webhook",
    "Send webhook alerts to a channel",
    "Post to a channel when a webhook request is received",
    "When a Teams webhook request is received",
    "migrate Teams incoming webhook",
    "MessageCard Workflows"
  ],
  published,
  updated: published,
  quickAnswer: "Office 365 Connectors in Teams, including incoming webhooks, stopped working in May 2026: Microsoft's final rollout ran from May 18 to May 22, 2026. The replacement is a Workflows webhook, a Power Automate flow with the When a Teams webhook request is received trigger. Create one from the channel's ... > Workflows menu with a template such as Send webhook alerts to a channel, copy the URL it gives you, and point the sending system at it. It accepts Adaptive Card and MessageCard payloads up to 28 KB.",
  sections: [
    section(
      "timeline",
      "What Microsoft announced, and when",
      p("Microsoft first announced the retirement in July 2024 and moved the dates several times. The final dates are the ones that matter now."),
      table(
        ["Date", "What happened"],
        ["July 3, 2024", "Retirement announced. Creating new connectors was to be blocked from August 15, 2024"],
        ["July 2024 and October 2024", "Retirement extended to the end of 2025. Owners of webhook connectors were asked to update their URLs by January 31, 2025"],
        ["October 28, 2025", "Migration deadline moved to March 31, 2026"],
        ["February 5, 2026", "Workflows gained MessageCard support and shared channels. Deadline moved to April 30, 2026"],
        ["April 14, 2026", "Final update: private channel selection in the Workflows app by April 20, 2026, and the shutdown rollout set for May 18 to May 22, 2026"],
        ["May 2026", "Office 365 Connectors no longer work in Teams"]
      ),
      p("Microsoft's Teams documentation now says: Office 365 Connectors in Teams, including connector-based incoming webhooks, were retired in May 2026, and to receive webhook requests and post messages in Teams you use the Workflows app."),
      note("Only Office 365 Connectors in Teams were retired. Power Automate's own connectors, including the Microsoft Teams connector, are unaffected. Add it to your " + g("power-platform-retirements-deprecations-tracker", "retirements checklist") + " if old alerts went quiet in May 2026.")
    ),
    section(
      "how",
      "How a Workflows webhook works",
      p("A Workflows webhook is an ordinary Power Automate cloud flow. Its trigger, **When a Teams webhook request is received**, gives you a URL. Any system that can send an HTTP POST to that URL starts the flow, and the flow posts the card to the channel or chat you picked."),
      ul(
        "The trigger only accepts POST requests, not GET.",
        "The flow belongs to the person who created it, not to the team or channel. If that person leaves and there's no co-owner, the flow becomes orphaned and the alerts stop.",
        "Microsoft's support page says the webhook templates and the Teams webhook trigger don't need a premium licence.",
        "Posts appear under the Workflows (Flow bot) identity. Custom icons and display names, which old connectors allowed, aren't supported for Adaptive Card payloads."
      )
    ),
    section(
      "create",
      "Create one from Teams",
      ol(
        "In Teams, go to the team and channel, select **More options (...)** next to the channel, then **Workflows**. You can also open the Workflows app from any entry point.",
        "Search for a webhook template and select it. For a channel, use **Send webhook alerts to a channel**; for a chat, **Send webhook alerts to a chat**.",
        "Choose the **Team** and **Channel**, or the **Chat**, where the messages should go.",
        "Select **Save**.",
        "On the workflow's details, select **copy** to get the webhook URL.",
        "Replace the old connector URL in the sending system with the new one, then send a test message."
      ),
      table(
        ["Template", "Intended senders"],
        ["Send webhook alerts to a channel / to a chat", "Any system that has the URL"],
        ["Send webhook alerts from people in an org to a channel / to a chat", "Callers in your organisation"],
        ["Send webhook alerts from specific people to a channel / to a chat", "Only the people you name"]
      ),
      p("Microsoft says each template uses a different authentication type. After you save, open the workflow in Power Automate and check the trigger's **Who can trigger the flow** setting, so you know whether senders must send a token."),
      p("Older guides and the Workflows app's migration list also show templates named **Post to a channel when a webhook request is received** and **Post to a chat when a webhook request is received**. They work the same way."),
      p("The step-by-step build in Power Automate, with sender scripts in PowerShell and curl, is in the " + "[Workflows webhook pattern](/patterns/teams-workflows-webhook-post-to-channel)" + ".")
    ),
    section(
      "payload",
      "What to send",
      p("Workflows webhooks accept **Adaptive Card** and **MessageCard** payloads. Wrap an Adaptive Card as an attachment:"),
      code(`{
  "type": "message",
  "attachments": [
    {
      "contentType": "application/vnd.microsoft.card.adaptive",
      "content": {
        "type": "AdaptiveCard",
        "$schema": "http://adaptivecards.io/schemas/adaptive-card.json",
        "version": "1.4",
        "body": [
          { "type": "TextBlock", "text": "Deployment finished", "weight": "Bolder" }
        ]
      }
    }
  ]
}`, "Adaptive Card payload"),
      ul(
        "MessageCard payloads from old connector integrations now render, but their HTTP POST action buttons don't work. For buttons that do something, switch to an Adaptive Card and make the flow handle the response.",
        "The trigger doesn't support actionable messages the way the old Office webhooks did.",
        "Send `Content-Type: application/json`."
      ),
      p("Build and preview the card in the " + "[Adaptive Card snippets tool](/tools/adaptive-card-preview-snippets)" + ".")
    ),
    section(
      "auth",
      "Locking it down",
      p("If you build or edit the flow in Power Automate, the trigger has the same **Who can trigger the flow** choice as the HTTP trigger: **Anyone**, **Any user in my tenant** or **Specific users in my tenant**."),
      ul(
        "With **Anyone**, don't send an authentication token header, or requests fail.",
        "With either tenant option, the caller must send a bearer token.",
        "With **Anyone**, the URL is the only protection. Keep it in the sending system's secret store."
      ),
      p("See " + g("power-automate-secure-http-request-trigger", "secure the HTTP request trigger") + " for token claims and rotating the URL.")
    ),
    section(
      "limits",
      "Limits and known issues",
      table(
        ["Limit", "Value"],
        ["Message size", "28 KB. Bigger messages return an error"],
        ["Request rate", "More than four requests in a second and the caller is throttled. Retry with exponential backoff"],
        ["Concurrent inbound calls to the trigger", "About 1,000"],
        ["Flow bot posts per connection", "25 calls per 300 seconds for Flow bot operations"],
        ["Channels", "Standard, shared and private channels. Private channels can be set from the Power Automate portal or the Workflows app"]
      ),
      ul(
        "A large card fails with " + e("request-entity-too-large-teams-post-message-power-automate", "Request Entity too large") + ".",
        "In government clouds the Flow bot isn't supported. See " + e("botnotinconversationroster-teams-power-automate", "BotNotInConversationRoster") + "."
      )
    ),
    section(
      "migrate",
      "Migration checklist",
      ol(
        "List every system that posted to Teams through a connector URL: monitoring, build pipelines, ticketing, scripts.",
        "For each, create a Workflows webhook for the same channel and copy its URL.",
        "Change the sender to use the new URL and, where possible, an Adaptive Card payload.",
        "Add a co-owner, ideally a group, to each workflow in Power Automate so it survives the creator leaving.",
        "Send a test, then remove the old connector from the channel if it's still listed."
      ),
      note("A Workflows webhook created before late 2025 may have a `logic.azure.com` address. Microsoft moved those to new URLs, and the old ones stopped working on November 30, 2025. Copy the URL shown in the flow's trigger card now and check the sender uses it. See " + g("power-automate-secure-http-request-trigger", "secure the HTTP request trigger") + ".")
    )
  ],
  faqs: [
    { question: "When did Office 365 Connectors stop working in Teams?", answer: "Microsoft's final timeline rolled out the shutdown from May 18 to May 22, 2026. Microsoft's Teams documentation says connectors, including incoming webhooks, were retired in May 2026." },
    { question: "What replaces an incoming webhook in Teams?", answer: "A Workflows webhook: a Power Automate flow with the When a Teams webhook request is received trigger. Create it from the channel's Workflows menu with a template such as Send webhook alerts to a channel." },
    { question: "Do Workflows webhooks accept MessageCard JSON?", answer: "Yes, since early 2026. MessageCard payloads render, but their HTTP POST action buttons don't work. Use Adaptive Cards for interactive buttons." },
    { question: "Do I need a premium licence for a Teams webhook workflow?", answer: "No. Microsoft's support page says the webhook templates and the Teams webhook trigger don't require a premium licence." },
    { question: "Why did my Workflows webhook stop posting?", answer: "Common causes are the creator leaving without a co-owner, a broken connection, a message over 28 KB, or more than four requests a second. Check the flow's run history in Power Automate." }
  ],
  relatedTools: ["adaptive-card-preview-snippets"],
  relatedPatterns: ["teams-workflows-webhook-post-to-channel", "teams-post-as-flow-bot-user-choose"],
  relatedLinks: [
    { href: "/guides/power-automate-teams-quick-start", label: "Microsoft Teams quick start" },
    { href: "/guides/power-platform-retirements-deprecations-tracker", label: "Power Platform retirements tracker" },
    { href: "/guides/teams-workflows-not-working-troubleshooting", label: "Troubleshoot Teams Workflows" },
    { href: "/guides/power-automate-guides-by-task", label: "Power Automate guides by task" }
  ],
  sources: [teamsWebhookDoc, teamsSupportDoc, retirementBlog, teamsConnectorDoc, triggersDoc]
};

// 6. Move a flow between environments
export const moveFlowGuide: Guide = {
  slug: "power-automate-move-flow-between-environments",
  title: "Move a Power Automate flow to another environment: export a package or use a solution",
  shortTitle: "Move a flow between environments",
  description: "The two ways to move a cloud flow between environments, export as a package (.zip) or a solution, how each import works, which to choose, and what breaks on the way: connections, hard-coded values and the solutions-by-default setting.",
  eyebrow: "ALM and deployment",
  keywords: [
    "move flow to another environment",
    "export flow package zip",
    "Import Package (Legacy)",
    "Power Automate export import flow",
    "copy flow to another environment",
    "Create as new or Update",
    "export flow solution",
    "flow import connections"
  ],
  published,
  updated: published,
  quickAnswer: "For a one-off copy of a flow that isn't in a solution, use Export > Package (.zip) on the flow, then Import > Import Package (Legacy) in the target environment, choosing Create as new or Update and picking connections under Related Resources. For anything you'll deploy again, Microsoft recommends solutions: add the flow to a solution, export it, and import it with connection references and environment variables. Packages can't be imported where Create in Dataverse solutions is turned on.",
  sections: [
    section(
      "choose",
      "Package or solution",
      table(
        ["", "Package (.zip)", "Solution"],
        ["Best for", "A single copy, a quick move, or sending a flow to someone", "Dev, test and production; repeated deployments"],
        ["Flows it holds", "Flows that aren't in a solution", "Solution-aware flows, with apps, tables and other components"],
        ["Connections", "Picked by hand during import", "Connection references, set during import or by a settings file"],
        ["Values that change per environment", "Edit the flow after import", "Environment variables"],
        ["Works where solutions by default is on", "No", "Yes"],
        ["Microsoft's advice", "Fine for one-offs", "Use for application lifecycle management"]
      ),
      p("A flow package can't go inside a solution package, or the other way round: they're different formats.")
    ),
    section(
      "export-package",
      "Export a flow as a package",
      ol(
        "Sign in to Power Automate and go to **My flows** > **Cloud flows**. Select the flow.",
        "On the menu, select the down arrow next to **Export**, then **Package (.zip)**.",
        "Enter a name and description for the package.",
        "Optional: under **Review Package Content**, in the **ACTION** column, select **Configure** (the tool icon) and choose **Update** (the default) or **Create as new**, then **Save**. This sets what the import does by default.",
        "Select **Export** at the bottom right and save the .zip file."
      ),
      p("Only an owner or co-owner of a flow can export it. You need third-party cookies turned on in your browser to export and import packages.")
    ),
    section(
      "import-package",
      "Import a package",
      ol(
        "In the target environment, select **My flows**, then **Import** > **Import Package (Legacy)**.",
        "Select **Upload**, choose the .zip file and select **Open**.",
        "In the first row's **IMPORT SETUP** column, choose **Create as new** to add a new flow, or **Update** to overwrite a flow that already exists in this environment. Select **Save**.",
        "Under **Related Resources**, open each connection, pick an existing connection in this environment or create one, and select **Save**.",
        "When every required item is set, **Import** becomes active. Select it.",
        "Open the imported flow, check it, and turn it on."
      ),
      p("You need the Environment Maker role in the target environment to import."),
      note("If your admin has turned on **Create in Dataverse solutions** (solutions by default), you can't import packages that contain non-solution flows. Use a solution instead.")
    ),
    section(
      "solution",
      "Move it with a solution",
      ol(
        "In the source environment, add the flow to a solution, or create it in one. See " + g("power-automate-solution-aware-cloud-flows", "solution-aware cloud flows") + ".",
        "Replace values that change per environment, such as a SharePoint site address or a list, with environment variables, and use connection references for connections.",
        "Export the solution. Export as **managed** for test and production, **unmanaged** only to another development environment. See " + g("power-platform-managed-vs-unmanaged-solutions", "managed vs unmanaged") + ".",
        "Import it in the target environment, set each connection reference to a connection, and fill in the environment variables.",
        "Check that the flows are on. If any are off, see " + e("flows-not-turned-on-after-solution-import-connection-references", "flows turned off after a solution import") + "."
      ),
      p("For regular deployments, use " + g("power-platform-pipelines-guide", "pipelines") + " rather than exporting by hand, and the " + "[deployment settings generator](/tools/deployment-settings-generator)" + " to fill connection references and environment variables automatically. " + g("power-platform-connection-references-environment-variables", "Connection references and environment variables") + " explains both in depth.")
    ),
    section(
      "breaks",
      "What breaks after a move",
      table(
        ["Problem", "Why", "Fix"],
        ["The flow still writes to the old SharePoint site or list", "Values typed into actions travel unchanged", "Edit them after a package import, or use environment variables in a solution"],
        ["Steps fail with connection errors", "Connections are per environment and per person", "Pick or create a connection for each one during import, or set the connection reference"],
        ["The flow is off after import", "A connection reference wasn't set, or the importer can't use the connection", "Set it, then turn the flow on"],
        ["A child flow can't be found", "A parent and its child flows must be in the same solution", "Move both in the same solution"],
        ["The import is refused", "Solutions by default is on in the target", "Put the flow in a solution"],
        ["The copy has a different owner and no co-owners", "Ownership isn't part of the package", "Share it again in the target. See " + g("power-automate-share-cloud-flow-co-owners-run-only", "share a cloud flow")]
      )
    ),
    section(
      "alternatives",
      "Other ways",
      ul(
        "**Send a copy** gives a colleague their own copy in the same environment.",
        "An admin can copy a whole environment when you need everything at once, for example to refresh a test environment."
      )
    )
  ],
  faqs: [
    { question: "How do I copy a flow to another environment?", answer: "Export it from the flow's menu with Export > Package (.zip), then in the target environment use Import > Import Package (Legacy), choose Create as new, and pick connections under Related Resources. For repeat deployments, use a solution." },
    { question: "Why can't I import my flow package?", answer: "If the target environment has Create in Dataverse solutions turned on, packages with non-solution flows can't be imported. You also need third-party cookies enabled and the Environment Maker role." },
    { question: "What's the difference between Create as new and Update?", answer: "Create as new adds a new flow in the target environment. Update overwrites a flow that already exists there from an earlier import." },
    { question: "Do connections move with the flow?", answer: "No. You pick or create a connection in the target environment for each one during import. In a solution, you set connection references instead." },
    { question: "Should I use packages or solutions?", answer: "Microsoft recommends solutions for application lifecycle management. Use a package for a one-off copy of a flow that isn't in a solution." }
  ],
  relatedTools: ["deployment-settings-generator", "solution-layering-checklist-generator"],
  relatedPatterns: ["connection-references-for-solution-flows", "turn-on-flows-after-solution-import", "dataverse-environment-variables-canvas-apps-flows"],
  relatedLinks: [
    { href: "/guides/power-platform-connection-references-environment-variables", label: "Connection references and environment variables" },
    { href: "/guides/power-platform-pipelines-guide", label: "Pipelines in Power Platform" },
    { href: "/guides/power-automate-guides-by-task", label: "Power Automate guides by task" }
  ],
  sources: [packageDoc, exportSolutionDoc, importSolutionDoc]
};

export const round50FlowGuides: Guide[] = [
  monitorFlowsGuide,
  flowTurnedOffGuide,
  shareFlowGuide,
  secureHttpTriggerGuide,
  teamsWorkflowsGuide,
  moveFlowGuide
];
