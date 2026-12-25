import { code, learnDoc, note, ol, p, section, table, ul, type Guide } from "./types";

// Checked on 2026-12-25 against Microsoft Learn:
// - "Important changes (deprecations) coming in Power Platform", section "Deprecation of the Power Automate mobile app"
//   (power-platform/important-changes-coming): deprecated Aug 31, 2026, removed from the stores, push notifications and
//   the home-screen widget stopped, replacements per task, failure notifications need an explicit run-after action.
// - Notifications connector reference (connectors/flowpush): "Mobile notifications are deprecated and no longer
//   delivered"; Send me an email notification is deprecated and limited to 5 calls per 300 seconds.
// - Microsoft Teams connector reference (connectors/teams): Post a feed notification, Flow bot throttling of 25 calls
//   per 300 seconds per connection.
// - Office 365 Outlook connector reference (connectors/office365): Send an email (V2).
// This guide is the "which replacement" overview. Step-by-step detail lives in the Teams, Outlook, Approvals and
// Power Apps Notification quick starts, so link to them rather than repeat them.

const published = "2026-12-25";

const changesDoc = learnDoc("power-platform/important-changes-coming#deprecation-of-the-power-automate-mobile-app", "Deprecation of the Power Automate mobile app (Important changes coming in Power Platform)");
const flowpushDoc = learnDoc("connectors/flowpush/", "Notifications connector reference (deprecated)");
const teamsDoc = learnDoc("connectors/teams/", "Microsoft Teams connector reference");
const outlookDoc = learnDoc("connectors/office365/", "Office 365 Outlook connector reference");
const pushDoc = learnDoc("power-apps/mobile/power-apps-mobile-notification", "Create push notifications for the Power Apps mobile app");

const g = (slug: string, label: string) => `[${label}](/guides/${slug})`;

export const flowNotificationsGuide: Guide = {
  slug: "power-automate-notifications-without-mobile-app",
  title: "Send flow notifications without the Power Automate mobile app: Teams, email and Power Apps",
  shortTitle: "Flow notifications without the mobile app",
  description: "The Power Automate mobile app and its Send me a mobile notification action stopped working on August 31, 2026. Which action to use instead for alerts, failure notices, approvals and button flows, and how to swap it in.",
  eyebrow: "Power Automate how-to",
  keywords: [
    "Send me a mobile notification not working",
    "Power Automate mobile app deprecated",
    "Power Automate push notification alternative",
    "Notifications connector deprecated",
    "Send me an email notification deprecated",
    "Power Automate notify me on phone",
    "flow failure notification Teams"
  ],
  published,
  updated: published,
  quickAnswer: "Microsoft deprecated the Power Automate mobile app on August 31, 2026, and its push notifications stopped, including the Send me a mobile notification action. Replace that action with Post message in a chat or channel in Teams (Post as Flow bot, Post in Chat with Flow bot), which reaches people on the Teams phone app, or Send an email (V2) in Office 365 Outlook. To open a record in an app, use Send push notification V2. Approvals carry on in Teams, Outlook and the portal.",
  sections: [
    section(
      "changed",
      "What stopped working",
      ul(
        "The Power Automate mobile app for iOS and Android was deprecated on **August 31, 2026** and removed from the App Store and Google Play. It gets no updates or support.",
        "Its push notifications stopped, so **Send me a mobile notification** no longer reaches anyone. Microsoft's connector page says mobile notifications are no longer delivered.",
        "**Send me an email notification**, the Notifications connector's other action, is deprecated too. Microsoft asks you to move to a supported email action.",
        "The home-screen widget that ran a flow no longer works."
      ),
      p("Your cloud flows themselves keep running. What breaks is the last step: people simply stop hearing from them. Approvals aren't affected, because they also arrive in Teams, Outlook and the Power Automate portal.")
    ),
    section(
      "choose",
      "Pick the replacement",
      table(
        ["You want to", "Use this action", "Details"],
        ["Ping one person, on their phone and desktop", "**Post message in a chat or channel**, Post as **Flow bot**, Post in **Chat with Flow bot**", g("power-automate-teams-quick-start", "Teams quick start")],
        ["Tell a whole team", "**Post message in a chat or channel**, Post in **Channel**", g("power-automate-teams-quick-start", "Teams quick start")],
        ["Reach someone who doesn't use Teams", "**Send an email (V2)** (Office 365 Outlook)", g("power-automate-outlook-quick-start", "Outlook quick start")],
        ["Open the right record in a Power App", "**Send push notification V2** (Power Apps Notification V2)", g("power-automate-power-apps-notification-quick-start", "Power Apps Notification quick start")],
        ["Ask a question and wait for the answer", "**Post adaptive card and wait for a response**", g("power-automate-teams-quick-start", "Teams quick start")],
        ["Get a decision recorded", "**Start and wait for an approval**", g("power-automate-approvals-quick-start", "Approvals quick start")]
      ),
      p("For most personal alerts, a Teams chat from the Flow bot is the closest match: it shows up as a notification in the Teams mobile app, and the message stays in a chat you can scroll back through."),
      note("In government clouds (GCC, GCC High and DoD) the Flow bot isn't supported. Post as **User** instead, or send an email. See " + "[BotNotInConversationRoster](/errors/botnotinconversationroster-teams-power-automate).")
    ),
    section(
      "swap",
      "Swap out Send me a mobile notification",
      ol(
        "Open the flow and find the **Send me a mobile notification** step. Its icon is the Notifications connector's.",
        "Select **+** just after it and add **Post message in a chat or channel** from Microsoft Teams.",
        "Set **Post as** to **Flow bot** and **Post in** to **Chat with Flow bot**.",
        "In **Recipient**, enter the email address of the person who should hear about it. The old action always went to the connection's owner; now you choose, so it can be a dynamic value such as the item's owner.",
        "Copy the old step's **Text** into **Message**, and add its **Link** to the message.",
        "Delete the old step, save, and run a test."
      ),
      p("For **Send me an email notification**, add **Send an email (V2)** instead, put your address in **To**, and copy the subject and body across."),
      note("Check every flow your team relies on for alerts, not just one. If your flows are in solutions, a connection reference for the Notifications connector is a quick sign that a solution still uses it.")
    ),
    section(
      "failures",
      "Get told when a flow fails",
      p("Microsoft points out that there's no mobile app to tell you about failures any more, so the flow has to do it. Add a step that runs only when something before it went wrong."),
      ol(
        "Put the flow's main steps in a **Scope** named Try.",
        "After it, add **Post message in a chat or channel** (or **Send an email (V2)**).",
        "On that step, select **...** > **Configure run after** (or the **Settings** tab), clear **is successful**, and select **has failed** and **has timed out**.",
        "Put a link to the failed run in the message, so the alert opens it in one tap."
      ),
      code(`concat(
  'https://make.powerautomate.com/environments/',
  workflow()?['tags']?['environmentName'],
  '/flows/',
  workflow()?['tags']?['logicAppName'],
  '/runs/',
  workflow()?['run']?['name']
)`, "Link to this run"),
      p("The " + g("power-automate-try-catch-finally-scope", "try, catch and finally guide") + " shows the whole pattern, including how to read which action failed and end the run as Failed.")
    ),
    section(
      "phone",
      "Run and check flows from a phone",
      table(
        ["You used to", "Now"],
        ["Tap a button flow in the app", "Run it from the Power Automate portal in a mobile browser, or from a button in a Power App in the Power Apps mobile app. See " + g("call-power-automate-flow-from-power-apps", "call a flow from Power Apps")],
        ["Run a flow from the home-screen widget", "There's no direct replacement. Microsoft suggests pinning a Power App that runs the flow as a partial workaround"],
        ["Check run history", "Open the Power Automate portal in a mobile browser. See " + g("troubleshoot-failed-flow-run", "troubleshoot a failed run")],
        ["Approve requests", "Use the Approvals app in Teams, the Outlook email or the portal. See " + g("power-automate-approvals-quick-start", "where approvers respond now")]
      )
    ),
    section(
      "limits",
      "Limits to plan for",
      ul(
        "Teams actions that post as the Flow bot, including **Post a feed notification** and adaptive cards from the bot, share a limit of 25 calls per 300 seconds per connection. A flow that alerts many people in a loop can hit it; post one summary to a channel instead.",
        "Office 365 Outlook allows 300 calls per 60 seconds per connection, and Exchange has its own sending limits on top.",
        "Teams messages have a size limit of about 28 KB. A long table in one message can fail with [Request Entity too large](/errors/request-entity-too-large-teams-post-message-power-automate).",
        "Send push notification V2 only reaches people who have opened your app in the Power Apps mobile app recently and allow notifications."
      )
    )
  ],
  faqs: [
    { question: "Why did my Power Automate mobile notifications stop?", answer: "Microsoft deprecated the Power Automate mobile app on August 31, 2026, and its push notifications stopped, including the Send me a mobile notification action. Replace the action with a Teams message or an email." },
    { question: "What replaces Send me a mobile notification?", answer: "Microsoft recommends Post message in a chat or channel in Microsoft Teams or Send an email. For a personal alert, post as Flow bot in a chat with the person, and they get a notification in the Teams mobile app." },
    { question: "Do my flows still run without the mobile app?", answer: "Yes. Existing cloud flows aren't affected. Only the mobile app's own features stopped: push notifications, the widget and running or monitoring flows from the app." },
    { question: "How do I run an instant flow from my phone now?", answer: "Open the Power Automate portal in a mobile browser, or run it from a button in a Power App using the Power Apps mobile app." },
    { question: "How do I get notified when a flow fails?", answer: "Add a Teams or email step after the main steps, set to run after has failed and has timed out, and include a link to the run." }
  ],
  relatedTools: ["power-automate-expression-builder"],
  relatedPatterns: ["teams-channel-notification-deep-link-to-app"],
  relatedLinks: [
    { href: "/guides/power-platform-retirements-deprecations-tracker", label: "Power Platform retirements tracker" },
    { href: "/guides/power-automate-which-connector-should-i-use", label: "Which connector should I use?" },
    { href: "/guides/power-automate-guides-by-task", label: "Power Automate guides by task" }
  ],
  sources: [changesDoc, flowpushDoc, teamsDoc, outlookDoc, pushDoc]
};

export const flowNotificationsGuides: Guide[] = [flowNotificationsGuide];
