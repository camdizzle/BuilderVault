import { learnDoc, note, ol, p, section, table, ul, type Guide } from "./types";

// Checked on 2026-12-25 against:
// - Install the Workflows app in Microsoft Teams (power-automate/teams/install-teams-app, updated 2026-09-01): renamed
//   from Power Automate, not available in Microsoft 365 Government tenants, shows only default-environment flows.
// - Use Power Automate flows in Microsoft Teams (power-automate/teams/overview, updated 2026-09-01): no extra licensing,
//   DoD supports a short list of triggers and actions only.
// - Create an Incoming Webhook (microsoftteams/platform/webhooks-and-connectors/how-to/add-incoming-webhook, updated
//   2026-10-28): 28 KB limit, more than four requests a second throttled, HTML ignored, MessageCard buttons don't work,
//   owners and orphan flows, turn on/off from Your workflows.
// - Send messages in Teams using incoming webhooks (Microsoft Support, updated 2026-11-19): each template has a
//   different authentication type, no premium licence needed.
// - Troubleshoot Power Automate trigger problems (SupportArticles-docs flow-run-issues/triggers-troubleshoot.md, ms.date
//   2026-08-07): DLP suspension, broken connections, "There's a problem with the flow's trigger", logic.azure.com URLs
//   stopped on 2025-11-30, URLs over 255 characters, scale unit URL change from 2026-06-02 (old URL still works).
// Microsoft publishes no error text specific to the Workflows app, which is why this is a guide, not error pages.

const published = "2026-12-25";

const g = (slug: string, label: string) => `[${label}](/guides/${slug})`;
const e = (slug: string, label: string) => `[${label}](/errors/${slug})`;

const installDoc = learnDoc("power-automate/teams/install-teams-app", "Install the Workflows app in Microsoft Teams");
const overviewDoc = learnDoc("power-automate/teams/overview", "Use Power Automate flows in Microsoft Teams");
const webhookDoc = learnDoc("microsoftteams/platform/webhooks-and-connectors/how-to/add-incoming-webhook", "Create an incoming webhook (Teams platform documentation)");
const supportDoc = { href: "https://support.microsoft.com/en-us/teams/apps-service/create-incoming-webhooks-with-workflows-for-microsoft-teams", label: "Send messages in Teams using incoming webhooks (Microsoft Support)" };
const triggersDoc = learnDoc("troubleshoot/power-platform/power-automate/flow-run-issues/triggers-troubleshoot", "Troubleshoot Power Automate trigger problems");

export const teamsWorkflowsTroubleshootingGuide: Guide = {
  slug: "teams-workflows-not-working-troubleshooting",
  title: "Teams Workflows not working? Fix webhooks that don't post and workflows that don't run",
  shortTitle: "Troubleshoot Teams Workflows",
  description: "A symptom-by-symptom checklist for the Workflows app in Microsoft Teams: the app is missing, a workflow isn't listed, a webhook returns an error or posts nothing, a card looks wrong, or a workflow that used to work stopped. Each fix is based on Microsoft documentation.",
  eyebrow: "Power Automate how-to",
  keywords: [
    "Teams Workflows not working",
    "Teams workflow webhook not posting",
    "Workflows app missing in Teams",
    "Teams webhook workflow stopped working",
    "When a Teams webhook request is received not triggering",
    "Send webhook alerts to a channel not working",
    "Teams Workflows webhook 401",
    "Teams Workflows webhook 429",
    "Workflows app doesn't show my flows"
  ],
  published,
  updated: published,
  quickAnswer: "Start in the Power Automate portal, not in Teams: every Teams workflow is a cloud flow, and its run history tells you whether the request arrived. No run at all means the sender used an old or wrong URL, the trigger expects a token the sender didn't send, or the flow is off. A failed run means the post step failed, often because the message is over 28 KB, the connection is broken, or the owner has left. The Workflows app itself only shows flows in your default environment and isn't available in Microsoft 365 Government tenants.",
  sections: [
    section(
      "first",
      "First, find the workflow in Power Automate",
      p("A workflow you create in Teams is an ordinary Power Automate cloud flow. Microsoft says any flow created from the Workflows app is saved in your organisation's **default environment**. That's where you troubleshoot it."),
      ol(
        "Sign in to [Power Automate](https://make.powerautomate.com) and make sure the environment picker shows your default environment.",
        "Go to **My flows**, or **Shared with me** if someone else created it, and open the workflow.",
        "Look at the **Details** page. A banner such as **There's a problem with the flow's trigger**, or a status of **Off** or **Suspended**, is your answer.",
        "Look at **28-day run history**. Whether there is a run, and whether it failed, tells you which section below to read."
      ),
      table(
        ["What run history shows", "What it means", "Read"],
        ["No run when the sender posted", "The request never started the flow", "[Webhook gets no run](/guides/teams-workflows-not-working-troubleshooting#no-run)"],
        ["A failed run", "The flow started but a step failed", "[Runs fail](/guides/teams-workflows-not-working-troubleshooting#failed-run)"],
        ["A successful run, but nothing in Teams", "The post went somewhere else, or the card was empty", "[Posts look wrong](/guides/teams-workflows-not-working-troubleshooting#looks-wrong)"],
        ["Runs stopped on a certain date", "The flow was turned off, suspended or orphaned", "[It used to work](/guides/teams-workflows-not-working-troubleshooting#stopped)"]
      ),
      note("Run history is the fastest way to tell the cases apart. The full walk-through is in " + g("troubleshoot-failed-flow-run", "troubleshoot a failed flow run") + ".")
    ),
    section(
      "app",
      "The Workflows app is missing, or doesn't show my workflow",
      table(
        ["Symptom", "Cause", "Fix"],
        ["You can only find an app called **Power Automate**", "Microsoft renamed the Power Automate app in Teams to **Workflows**", "Update the app in Teams. Microsoft says you might need to update it manually"],
        ["The app isn't in the store at all", "Microsoft says the Workflows app isn't available in Microsoft 365 Government tenants. In other tenants, your Teams admin may not allow it", "Ask your Teams admin whether the Workflows app is allowed for you. In a government tenant, build the flow in the Power Automate portal instead"],
        ["A flow you built in Power Automate isn't listed in the app", "Microsoft's only known issue for the app: it shows flows from the **default environment** only", "Manage flows in other environments from the Power Automate portal. They still work in Teams"],
        ["A colleague's workflow isn't listed", "Workflows belong to people, not to the team or channel", "Ask the owner to add you as a co-owner. See " + g("power-automate-share-cloud-flow-co-owners-run-only", "share a cloud flow")]
      ),
      p("Microsoft says there are no extra licensing requirements to use Power Automate in Teams, and the webhook templates don't need a premium licence. A licence message is more likely to come from a premium connector you added to the flow later.")
    ),
    section(
      "no-run",
      "The webhook gets no run, or the sender gets an error",
      p("If the sending system reports success or an error but the flow shows no run, the request didn't reach the trigger, or the trigger refused it. Check these in order."),
      ol(
        "**The URL is out of date.** Microsoft moved Teams webhook trigger URLs that contained `logic.azure.com` to new addresses, and the old ones stopped working on November 30, 2025. Open the flow, expand the trigger, copy the URL it shows now, and paste it into the sender.",
        "**The URL got cut short.** Microsoft notes the new URLs can be longer than 255 characters. If the sending system has a 255-character field, the URL is truncated and the call fails. Change the system's setting, or put a proxy such as Azure Functions or API Management in front.",
        "**The trigger expects a token.** Each template uses a different authentication type. Open the trigger's **Who can trigger the flow** setting. With **Anyone**, send no authentication header. With **Any user in my tenant** or **Specific users in my tenant**, the sender must send a Microsoft Entra bearer token, or the call is refused. See " + g("power-automate-secure-http-request-trigger", "secure the HTTP request trigger") + ".",
        "**It isn't a POST.** The trigger only accepts HTTP POST with a JSON body. Send `Content-Type: application/json`.",
        "**The flow is off.** A turned-off flow ignores requests. Turn it on from the Workflows app (**Home** > **Your workflows** > **More actions**) or the Power Automate portal.",
        "**The sender is throttled.** Microsoft says more than four requests in a second throttles the client until the window refreshes. The caller gets HTTP 429 and should retry with exponential backoff. See " + e("429-rate-limit-exceeded-power-automate", "429 rate limit exceeded") + "."
      ),
      p("Since June 2, 2026, new trigger URLs include a scale unit segment, such as `/direct/cu/20/workflows/`. Microsoft says the older form still works, so this change alone doesn't break a sender."),
      p("To test without the real sender, post a small JSON body with Postman, curl or PowerShell. The " + "[Workflows webhook pattern](/patterns/teams-workflows-webhook-post-to-channel)" + " has ready-made scripts.")
    ),
    section(
      "failed-run",
      "Runs start but fail",
      table(
        ["Failed step or message", "Cause", "Fix"],
        [e("request-entity-too-large-teams-post-message-power-automate", "Request Entity too large"), "The message or card is over 28 KB", "Send less: fewer rows, shorter text, or a link to the full detail"],
        ["A connection error on the post step", "The creator's Teams connection is broken, for example after a password change", "In Power Automate, go to **Connections**, find the Teams connection and select **Fix connection**"],
        [e("botnotinconversationroster-teams-power-automate", "BotNotInConversationRoster"), "The Flow bot can't post to that chat, or you're in a government cloud where Flow bot posting isn't supported", "Post as the user instead, or use a channel the bot can reach"],
        ["The card step fails or the card shows **Something went wrong**", "The Adaptive Card JSON is invalid or uses a version Teams doesn't render", "Check the card in the [Adaptive Card snippets tool](/tools/adaptive-card-preview-snippets). See " + e("something-went-wrong-please-try-again-teams-adaptive-card", "Something went wrong in a Teams card")],
        ["A data policy message", "An admin's data policy blocks a connector the flow uses", "See " + e("looks-like-this-workflow-is-disabled-by-your-organization", "workflow disabled by your organization")]
      ),
      p("Microsoft lists Department of Defense support for flows in Teams as a short list: **When a new chat message is added**, **When keywords are mentioned**, **When a new team member is added**, **Post a feed notification** and **When I am @mentioned**. Other Teams actions shouldn't be expected to work there.")
    ),
    section(
      "looks-wrong",
      "The run succeeds, but the post is missing or looks wrong",
      ul(
        "**Wrong place.** A workflow webhook posts to the one channel or chat chosen in the template. Open the post step and check the **Team**, **Channel** or **Chat**. Private channels are supported, but Microsoft says you set them up from the Power Automate portal or the Workflows app.",
        "**HTML shows as text.** Microsoft says HTML in cards is ignored and treated as plain text. Use Markdown or Adaptive Card elements instead.",
        "**MessageCard buttons do nothing.** MessageCard payloads render, but their HTTP POST action buttons aren't supported. Move to an Adaptive Card and handle the response in a flow.",
        "**No custom name or icon.** Posts come from the Workflows (Flow bot) identity. The old connector option to set a display name and icon doesn't carry over to Adaptive Card payloads.",
        "**An empty card.** The flow received a body it didn't expect. Look at the trigger's outputs in the run to see what arrived, and wrap Adaptive Cards in a `message` with an `attachments` array, as shown in " + g("teams-workflows-replace-office-365-connectors-webhooks", "replace Office 365 Connectors with Workflows") + "."
      )
    ),
    section(
      "stopped",
      "A workflow that used to work stopped",
      table(
        ["What changed", "What Microsoft says happens", "Fix"],
        ["The creator left the organisation", "Workflows are linked to their owners, not to the team or channel. With no other owner, they can become orphan flows", "An admin can add co-owners, add connection authentication and turn the flow back on. See " + g("hand-over-power-automate-flows-when-someone-leaves", "hand over flows when someone leaves")],
        ["A data policy was added or changed", "The flow is suspended and its trigger doesn't fire", "Edit and save the flow to see what the flow checker reports, then ask an admin about the policy"],
        ["A password changed or a connection was removed", "The connection breaks and the trigger or post step fails", "Fix the connection under **Connections**"],
        ["Nothing posted to it for a long time, or it failed for weeks", "Power Automate can turn flows off after long inactivity or continuous failure", "Turn it back on. See " + g("why-power-automate-flow-turned-off-or-suspended", "why a flow was turned off")],
        ["It was an old Office 365 Connectors webhook", "Connectors were retired in May 2026", "Rebuild it as a Workflows webhook. See " + g("teams-workflows-replace-office-365-connectors-webhooks", "replace Office 365 Connectors")]
      ),
      p("If none of these fit, Microsoft's general trigger checklist still applies: test the flow manually, remove and re-add the trigger, switch the connection, then turn the flow off and on. Re-adding the trigger gives it a new URL, so update the sender afterwards.")
    ),
    section(
      "prevent",
      "Stop it happening again",
      ul(
        "Add a co-owner, ideally a Microsoft Entra security group, to every workflow other people rely on.",
        "Keep a list of which system posts to which workflow URL, so a URL change is a quick update.",
        "Store the URL in the sender's secret store. With **Anyone** access, the URL is the only protection.",
        "Turn on failure notifications for flows you own. See " + g("power-automate-monitor-flows-you-own", "monitor the flows you own") + ".",
        "Keep payloads small and batch alerts so you stay under four requests a second."
      )
    )
  ],
  faqs: [
    { question: "Why doesn't the Workflows app in Teams show all my flows?", answer: "Microsoft says the Workflows app shows flows only from your organisation's default environment. Flows in other environments still run, but you manage them in the Power Automate portal." },
    { question: "Why does my Teams webhook workflow show no runs?", answer: "The request didn't reach the trigger or was refused. The usual causes are an old logic.azure.com URL that stopped working on November 30, 2025, a URL cut short at 255 characters, a missing or unexpected bearer token, a request that isn't a POST, or the flow being turned off." },
    { question: "Is there a size limit for Teams workflow webhooks?", answer: "Yes. Microsoft says the message size limit is 28 KB, and more than four requests in a second are throttled." },
    { question: "Why did my Teams workflow stop after someone left?", answer: "Workflows belong to the people who own them, not to the team or channel. If the only owner leaves, the flow can become orphaned. An admin can add co-owners, fix the connection and turn it back on." },
    { question: "Is the Workflows app available in government clouds?", answer: "Microsoft says the Workflows app isn't available in Microsoft 365 Government tenants. In DoD environments only a short list of Teams triggers and actions is supported for flows." }
  ],
  relatedTools: ["adaptive-card-preview-snippets"],
  relatedPatterns: ["teams-workflows-webhook-post-to-channel", "teams-post-as-flow-bot-user-choose"],
  relatedLinks: [
    { href: "/guides/teams-workflows-replace-office-365-connectors-webhooks", label: "Replace Office 365 Connectors with Workflows" },
    { href: "/guides/power-automate-teams-quick-start", label: "Microsoft Teams quick start" },
    { href: "/guides/power-automate-guides-by-task", label: "Power Automate guides by task" }
  ],
  sources: [installDoc, overviewDoc, webhookDoc, supportDoc, triggersDoc]
};
