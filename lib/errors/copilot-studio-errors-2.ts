import { learnDoc, note, ol, p, table, ul } from "../guides/types";
import type { ErrorPage } from "./types";

// Checked on 2026-12-11 against the Copilot Studio support articles in SupportArticles-docs
// (support/power-platform/copilot-studio): licensing/throttling-errors-agents.md (updated 2026-10-14),
// generative-answers/generative-ai-not-available.md, channels/agent-flow-action-bad-request.md,
// authoring/prevent-agent-install.md (2026-10-16), licensing/publish-license-error.md (2026-07-15) and
// knowledge/agent-publish-fails-bing-sources.md. OpenAIRateLimitReached and FlowActionInsufficientCredits already
// have pages in copilot-studio-errors.ts, so the rate-limit codes are linked rather than repeated here.

const base = { product: "Copilot Studio" as const, published: "2026-12-11", updated: "2026-12-11" };

const support = (page: string, label: string) => learnDoc(`troubleshoot/power-platform/copilot-studio/${page}`, label);
const throttlingDoc = support("licensing/throttling-errors-agents", "Copilot Studio usage limit and agent unavailable errors");
const genAiDoc = support("generative-answers/generative-ai-not-available", "Generative AI isn't available error message");
const badRequestDoc = support("channels/agent-flow-action-bad-request", "FlowActionBadRequest agent error in channels");
const installDoc = support("authoring/prevent-agent-install", "Your organization has prevented this agent from being installed");
const publishLicenseDoc = support("licensing/publish-license-error", "License errors when publishing or accessing Copilot Studio");
const bingDoc = support("knowledge/agent-publish-fails-bing-sources", "Publish agent fails due to Bing sources");
const quotasDoc = learnDoc("microsoft-copilot-studio/requirements-quotas", "Quotas and limits in Copilot Studio");
const geoDoc = learnDoc("power-platform/admin/geographical-availability-copilot", "Move data across regions for Copilots and generative AI features");
const licensingDoc = learnDoc("microsoft-copilot-studio/billing-licensing", "Copilot Studio licensing");

const notAnswering = { href: "/guides/copilot-studio-agent-not-answering", label: "Why isn't my Copilot Studio agent answering?" };
const licensingGuide = { href: "/guides/copilot-studio-licensing-copilot-credits", label: "Copilot Studio licensing and Copilot Credits" };
const flowGuide = { href: "/guides/copilot-studio-agent-call-power-automate-flow", label: "Let an agent run a flow" };
const publishGuide = { href: "/guides/copilot-studio-publish-agent-channels-sign-in", label: "Publish an agent and set up sign-in" };

const agentUnavailable: ErrorPage = {
  ...base,
  slug: "enforcementmessage-agent-currently-unavailable-usage-limit-copilot-studio",
  message: "This agent is currently unavailable. It has reached its usage limit. Please try again later.",
  title: "Fix \"This agent is currently unavailable. It has reached its usage limit\" in Copilot Studio",
  shortTitle: "Agent unavailable: usage limit reached",
  description: "Why a Copilot Studio agent stops answering everyone with \"This agent is currently unavailable\", what overage enforcement means, and what an admin can change in the Power Platform admin center.",
  keywords: ["This agent is currently unavailable", "It has reached its usage limit", "EnforcementMessage Copilot Studio", "Copilot Studio agent unavailable", "Copilot Studio overage", "Copilot Credits used up"],
  quickAnswer: "The environment has used more Copilot Credits than it has available, and Microsoft's overage enforcement has switched the agent off for users. Waiting won't help unless usage drops back under capacity. An admin needs to make credits available to the environment in the Power Platform admin center, by allocating Copilot Credits or letting it draw from the tenant's available capacity, then wait up to 15 minutes and try again.",
  variants: ["EnforcementMessage", "This agent is currently unavailable. It has reached its usage limit."],
  meaning: [
    p("Agent use is measured in Copilot Credits, and how many each conversation uses depends on the features the agent uses. When an environment's consumption goes past its available capacity, it's in overage, and once enforcement starts the agent shows this message instead of answering."),
    p("It's different from the short-term rate limits, which block messages for a minute or an hour at busy moments. Those show [OpenAIRateLimitReached](/errors/openairatelimitreached-usage-limit-reached-copilot-studio) or one of its related codes.")
  ],
  causes: [
    ol(
      "The environment's Copilot Credits allocation is used up for the period.",
      "The environment has no allocation and isn't allowed to draw from the tenant's capacity.",
      "An agent used far more credits than expected, for example generative answers on every turn, a busy autonomous trigger, or a load test."
    )
  ],
  fixes: [
    ol(
      "In the [Power Platform admin center](https://admin.powerplatform.microsoft.com/), go to **Licensing** > **Copilot Studio** > **Environments** and select the environment to see where the credits went.",
      "Allocate Copilot Credits to the environment from **Licensing** > **Copilot Studio** > **Manage Copilot Credits**.",
      "Or, under **Capacity overages**, select **Draw from the available capacity in my tenant**.",
      "Wait up to 15 minutes for availability to refresh, then try the agent again.",
      "If the tenant has no credits left to give, review the licensing options with whoever buys your Microsoft licences."
    ),
    note("Agent limits set in Manage Agents in the admin center don't unblock an environment that's in overage. The environment needs capacity.")
  ],
  prevention: [
    ul(
      "Check consumption per environment in the admin center before a launch, and estimate peak traffic, not monthly averages.",
      "Answer frequent questions with topics where you can, and keep autonomous triggers from firing more often than they need to.",
      "Keep testing and production agents in separate environments so a test doesn't use up production capacity."
    )
  ],
  faqs: [
    { question: "Can a maker fix \"This agent is currently unavailable\"?", answer: "No. It means the environment is out of Copilot Studio capacity. An admin has to allocate Copilot Credits or allow the environment to draw from the tenant's capacity." },
    { question: "How long until the agent works again after credits are added?", answer: "Microsoft says to wait up to 15 minutes for credit availability to refresh." },
    { question: "Is this the same as OpenAIRateLimitReached?", answer: "No. Rate limit codes are short-term limits per minute or hour. This message means the environment has used more credits than it has." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [licensingGuide, notAnswering],
  relatedErrors: ["openairatelimitreached-usage-limit-reached-copilot-studio", "insufficientmcscredits-environment-does-not-have-sufficient-copilot-credits", "flowactioninsufficientcredits-copilot-studio-not-enough-copilot-credits"],
  sources: [throttlingDoc, quotasDoc, licensingDoc]
};

const insufficientMcsCredits: ErrorPage = {
  ...base,
  slug: "insufficientmcscredits-environment-does-not-have-sufficient-copilot-credits",
  message: "The environment '00000000-0000-0000-0000-000000000000' does not have sufficient Copilot Credits to run workflows.",
  title: "Fix InsufficientMcsCredits \"does not have sufficient Copilot Credits to run workflows\"",
  shortTitle: "InsufficientMcsCredits: not enough Copilot Credits to run workflows",
  description: "Why an agent flow or workflow fails with InsufficientMcsCredits or FlowActionForbidden, why it can work in the test chat but fail in Teams, and how an admin makes credits available.",
  keywords: ["InsufficientMcsCredits", "does not have sufficient Copilot Credits to run workflows", "FlowActionForbidden Copilot Studio", "Your environment is out of Copilot Credits", "agent flow blocked Teams", "agent flow works in test not in Teams"],
  quickAnswer: "The environment had no Copilot Credits available when the agent flow or workflow started, so new runs are blocked until credits are available. Runs that already started finish normally, and the agent still answers questions that don't need the flow. An admin allocates credits to the environment or lets it draw from the tenant's capacity, then waits up to 15 minutes. If the run was started by a signed-in user, also check the agent authenticates with Microsoft Entra ID and the flow uses the When an agent calls the flow trigger.",
  variants: ["FlowActionForbidden", "Your environment is out of Copilot Credits.", "InsufficientMcsCredits"],
  meaning: [
    p("Agent flows and workflows are paid for in Copilot Credits. The error appears in different places depending on how the run started:"),
    table(
      ["Where you see it", "What appears"],
      ["A conversation with an agent", "The code FlowActionForbidden, with the credits message in the test chat's error details"],
      ["An agent flow started directly", "The run fails with InsufficientMcsCredits"],
      ["An agent built with the GitHub Copilot harness", "The tool call fails with \"Your environment is out of Copilot Credits\""]
    ),
    note("FlowActionForbidden is also returned when a flow call is denied for other reasons, such as permissions. Only treat it as a credits problem when the details mention Copilot Credits.")
  ],
  causes: [
    p("Whether a run is blocked depends on how it started:"),
    table(
      ["How the run started", "Blocked when the environment has no credits?"],
      ["A signed-in Microsoft Entra ID user chats with the agent, and the flow uses When an agent calls the flow", "Depends on that user's licences"],
      ["An anonymous visitor, a phone caller, or a user signed in with another identity provider", "Yes"],
      ["The agent runs on its own, after an event trigger or a flow starts it", "Yes"],
      ["The agent's test chat calls the flow", "No"],
      ["You test the flow in the flow designer", "No"],
      ["The flow starts from its own trigger, such as a schedule or a new email", "Yes"]
    ),
    p("That's why a flow can work in the test chat and fail in Teams or on a website, or work in one environment and fail in another.")
  ],
  fixes: [
    ol(
      "In the Power Platform admin center, go to **Licensing** > **Copilot Studio** > **Environments**, select the environment and check the **Agent flow actions** row.",
      "Allocate Copilot Credits from **Licensing** > **Copilot Studio** > **Manage Copilot Credits**, or under **Capacity overages** select **Draw from the available capacity in my tenant**.",
      "Wait up to 15 minutes, then try again from the channel where it failed.",
      "If runs fail while signed-in users chat with the agent, set the agent to authenticate with Microsoft Entra ID and make sure the flow uses the **When an agent calls the flow** trigger."
    )
  ],
  prevention: [
    ul(
      "Test agent flows in the real channel, not only in the test chat, because the test chat isn't blocked.",
      "Check each environment's credit allocation before you move an agent from test to production."
    )
  ],
  faqs: [
    { question: "Why does my agent flow work in the test chat but not in Teams?", answer: "Runs from the test chat aren't blocked when the environment has no Copilot Credits, but runs from Teams, websites, autonomous triggers and the flow's own triggers can be." },
    { question: "Does the whole agent stop working?", answer: "No. Only new agent flow and workflow runs are blocked. The agent still answers questions that don't need a flow." },
    { question: "How is this different from FlowActionInsufficientCredits?", answer: "Both mean the environment is out of Copilot Credits for flows. Microsoft documents InsufficientMcsCredits and FlowActionForbidden for runs blocked by credit availability, and FlowActionInsufficientCredits in its list of agent error codes. The fix is the same: an admin makes credits available to the environment." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [flowGuide, licensingGuide],
  relatedErrors: ["flowactioninsufficientcredits-copilot-studio-not-enough-copilot-credits", "enforcementmessage-agent-currently-unavailable-usage-limit-copilot-studio"],
  sources: [throttlingDoc, licensingDoc]
};

const genAiNotAvailable: ErrorPage = {
  ...base,
  slug: "generativeainotavailable-features-with-generative-ai-not-available-copilot-studio",
  message: "Features with generative AI are not available in your environment. Error code: GenerativeAINotAvailable",
  title: "Fix GenerativeAINotAvailable \"Features with generative AI are not available in your environment\"",
  shortTitle: "GenerativeAINotAvailable: generative AI not available",
  description: "Why a Copilot Studio agent says generative AI features aren't available in your environment, how the Move data across regions setting causes it, and what to do if your organization won't turn it on.",
  keywords: ["GenerativeAINotAvailable", "Features with generative AI are not available in your environment", "Copilot Studio move data across regions", "Copilot Studio generative AI region", "generative AI not available Copilot Studio"],
  quickAnswer: "The environment is in a region where generative AI features need data to move to another region, and data movement across regions is turned off. An admin opens the environment in the Power Platform admin center, selects Edit under Generative AI features, turns on Move data across regions and saves. If your organization can't allow that, turn off the agent's generative features (generative orchestration, web search, general knowledge and AI tools) so users stop seeing the error.",
  variants: ["Features with generative AI are not available in your environment. Please contact your admin.", "GenerativeAINotAvailable"],
  meaning: [
    p("Generative AI features aren't processed in every region and language. In some regions the requests have to go to another region. If the environment doesn't allow data to move across regions, those features don't work, and any message that needs them fails with this code."),
    p("Makers also see \"Features with generative AI are not available in your environment. Please contact your admin.\" on the agent's **Generative AI** settings page.")
  ],
  causes: [
    ol(
      "**Move data across regions** is off for an environment whose region needs it for generative AI.",
      "A new environment was created in such a region and nobody accepted the cross-region terms.",
      "An organization policy deliberately keeps data in region."
    )
  ],
  fixes: [
    p("**If cross-region data movement is acceptable**, an admin:"),
    ol(
      "Opens the [Power Platform admin center](https://admin.powerplatform.microsoft.com/) and selects the environment.",
      "Under **Generative AI features**, selects **Edit**.",
      "Turns on **Move data across regions** and selects **Save**."
    ),
    p("**If it isn't acceptable**, change the agent so it doesn't need generative AI: turn off generative orchestration, web search, the model's general knowledge and AI tools, and answer with classic topics instead.")
  ],
  prevention: [
    ul(
      "Check which regions process generative AI before choosing where to create an environment for agents.",
      "Agree the cross-region decision with your data protection lead before building, because switching an agent to classic topics later is a lot of work."
    )
  ],
  faqs: [
    { question: "Can I fix GenerativeAINotAvailable without an admin?", answer: "Only by turning off the generative features in the agent. Turning on Move data across regions needs a Power Platform admin." },
    { question: "Will my agent still work with generative AI turned off?", answer: "Classic topics and their trigger phrases still work. Knowledge answers, generative orchestration and AI tools won't." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [notAnswering, { href: "/guides/copilot-studio-generative-orchestration", label: "Generative orchestration" }],
  relatedErrors: ["contentfiltered-responsible-ai-copilot-studio", "openairatelimitreached-usage-limit-reached-copilot-studio"],
  sources: [genAiDoc, geoDoc]
};

const flowActionBadRequest: ErrorPage = {
  ...base,
  slug: "flowactionbadrequest-copilot-studio-agent-flow-teams",
  message: "FlowActionBadRequest Conversation Id: 00000000 Time (UTC): 2026-12-11T09:00:00.000Z",
  title: "Fix FlowActionBadRequest when a Copilot Studio agent calls a flow in Teams",
  shortTitle: "FlowActionBadRequest: agent flow fails in Teams",
  description: "Why a Copilot Studio agent shows FlowActionBadRequest in Teams or another channel when it calls a Power Automate flow, and how to refresh the flow, handle empty inputs and clear the Teams conversation.",
  keywords: ["FlowActionBadRequest", "Copilot Studio FlowActionBadRequest Teams", "agent flow bad request", "Copilot Studio flow schema mismatch", "debug clearstate Teams"],
  quickAnswer: "The inputs or outputs the agent sends to the flow no longer match what the flow expects, usually because the flow was changed and the agent wasn't refreshed and republished. Open the topic, select ... on the Action node and choose Refresh, check the inputs and outputs match, then save and publish. If it still fails, handle empty inputs in the flow and type start over in the Teams chat.",
  variants: ["FlowActionBadRequest"],
  meaning: [p("The agent called a Power Automate flow and the request was rejected as a bad request. Microsoft traces it to a mismatch between the flow's input or output parameters and what the agent sends or expects. Teams can also hold on to an older version of the conversation, so the error can outlast the fix.")],
  causes: [
    ol(
      "The flow's inputs or outputs were changed, and the Action node in the topic wasn't refreshed.",
      "The agent was changed but not republished, so the channel still uses the old schema.",
      "An input reaches the flow empty (null), and the flow doesn't allow for it.",
      "Teams is still using a cached conversation from before the fix."
    )
  ],
  fixes: [
    ol(
      "Open the topic that calls the flow, select **...** on the **Action** node and select **Refresh**.",
      "Check that the input and output parameters in Copilot Studio match the ones in Power Automate.",
      "Save and publish the agent.",
      "If it still fails, compare the values the agent passes with the flow's run history. Add expressions such as coalesce() in the flow so a missing input gets a default.",
      "In the Teams chat, type **start over** (or another phrase that ends the conversation) and start a new conversation.",
      "If Teams still shows the error, type `/debug clearstate` in the chat to reset the conversation state."
    )
  ],
  prevention: [
    ul(
      "After every change to a flow's inputs or outputs, refresh the Action node and publish the agent.",
      "Make flow inputs optional with sensible defaults where an empty value is possible."
    )
  ],
  faqs: [
    { question: "Why does FlowActionBadRequest only happen in Teams?", answer: "The test pane uses the latest draft, while Teams uses the published agent and can keep an older conversation. Refresh the flow, publish, and type start over in Teams." },
    { question: "What does /debug clearstate do?", answer: "Typed in a Teams chat with the agent, it resets the conversation context so Teams reloads the agent's state." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [flowGuide, notAnswering],
  relatedErrors: ["bindingkeynotfounderror-refresh-this-flow-copilot-studio", "flowactionexception-no-output-received-from-flow-copilot-studio", "flowactiontimedout-copilot-studio-flow-timed-out"],
  sources: [badRequestDoc]
};

const installBlocked: ErrorPage = {
  ...base,
  slug: "your-organization-has-prevented-this-agent-from-being-installed",
  message: "Your organization has prevented this agent from being installed.",
  title: "Fix \"Your organization has prevented this agent from being installed\"",
  shortTitle: "Organization prevented this agent from being installed",
  description: "Why a user can't install a Copilot Studio agent that was shared with them, and the Microsoft 365 admin center agent settings, user access and Teams app policies an admin needs to check.",
  keywords: ["Your organization has prevented this agent from being installed", "can't install Copilot Studio agent", "shared agent blocked", "Microsoft 365 agent settings", "Teams app policy agent"],
  quickAnswer: "The agent was shared successfully, but the organization's settings stop this user installing it. A Microsoft 365 admin checks three places: Agents > Settings > Agent and plugin access in the Microsoft 365 admin center (Allow agents and plugins built by your organization must be on), Agents > Settings > User access (the user or their group must be included), and, for Teams, the org-wide custom app setting and the user's app permission and setup policies. Also confirm the user is in the security group the agent is shared with.",
  variants: ["Your organization has prevented this agent from being installed."],
  meaning: [p("Microsoft 365 admins control which types of agents people can use and who can use them. Sharing an agent from Copilot Studio doesn't override those settings, so the share works but the install is blocked.")],
  causes: [
    ol(
      "The Microsoft 365 agent settings don't allow agents built by your organization.",
      "The user isn't in the users or groups allowed to access agents.",
      "The user isn't in the security group the agent was shared with.",
      "In Teams, the org-wide app settings or the user's app policies block custom apps."
    )
  ],
  fixes: [
    p("Ask a Microsoft 365 admin to check, in order:"),
    ol(
      "[Microsoft 365 admin center](https://admin.microsoft.com/) > **Agents** > **Settings** > **Agent and plugin access**: **Allow agents and plugins built by your organization** is on.",
      "**Agents** > **Settings** > **User access**: access is for all users, or for a user or group that includes this user.",
      "[Teams admin center](https://admin.teams.microsoft.com/) > **Teams apps** > **Manage apps** > **Org-wide app settings**: custom apps are allowed.",
      "The app permission and app setup policies assigned to the user don't block the agent.",
      "The user is a member of the exact security group in the agent's access list. Add them if not, then ask them to try again."
    )
  ],
  prevention: [ul("Share agents with security groups that already have agent access in the Microsoft 365 admin center.", "Agree with your Teams admin how custom agents are approved before rolling one out.")],
  faqs: [
    { question: "Can the agent's maker fix this?", answer: "Usually not. The settings are in the Microsoft 365 and Teams admin centers. The maker can check the agent is shared with the right security group." },
    { question: "Why can some users install the agent and others can't?", answer: "User access and Teams app policies can apply to specific users or groups, so check which policies and groups the blocked user has." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [publishGuide, { href: "/guides/copilot-studio-agent-governance-data-policies", label: "Agent governance and data policies" }],
  relatedErrors: ["you-do-not-have-a-user-license-that-allows-you-to-publish-in-copilot-studio"],
  sources: [installDoc]
};

const publishLicense: ErrorPage = {
  ...base,
  slug: "you-do-not-have-a-user-license-that-allows-you-to-publish-in-copilot-studio",
  message: "You currently do not have a user license that allows you to publish in Copilot Studio. Please contact your administrator to upgrade your license or enable the required permissions.",
  title: "Fix \"You currently do not have a user license that allows you to publish in Copilot Studio\"",
  shortTitle: "No user license to publish in Copilot Studio",
  description: "The four causes of the Copilot Studio publish license error, and of error 7604 when Copilot Studio won't open past the splash screen: the authors security group, a missing per-user licence, a viral trial conflict, and missing tenant-level licensing.",
  keywords: ["You currently do not have a user license that allows you to publish in Copilot Studio", "Copilot Studio publish license error", "Copilot Studio error 7604", "Copilot Studio authors security group", "Copilot Studio viral trial"],
  quickAnswer: "The same message has several causes, so check them in order. Under pay-as-you-go, the user must be in the security group set in the Copilot Studio authors tenant setting. Otherwise they need a Microsoft Copilot Studio Per User licence. A viral trial licence on the same account can override a real licence, and the Publish bots with AI features tenant setting must be on. If Copilot Studio shows only its splash screen with 7604 in the URL, the tenant itself has no Copilot Studio licensing yet.",
  variants: ["Error code 7604 in the Copilot Studio URL, with only the splash screen showing"],
  meaning: [p("Publishing needs both a user-level entitlement and tenant-level licensing, and on pay-as-you-go, membership of the authors group. The error doesn't say which part is missing.")],
  causes: [
    table(
      ["Cause", "Fix"],
      ["Pay-as-you-go, and the user isn't in the **Copilot Studio authors** security group (or none is set)", "Power Platform admin center > **Manage** > **Tenant settings** > **Copilot Studio authors**: set a Microsoft Entra security group and add the user"],
      ["No **Microsoft Copilot Studio Per User** licence", "Assign it in the Microsoft 365 admin center"],
      ["A **Microsoft Copilot Studio viral trial** licence overrides the real licence", "Remove the viral trial licence from the user"],
      ["The **Publish bots with AI features** tenant setting is off", "Turn it on in **Manage** > **Tenant settings**"],
      ["Error 7604: no tenant-level licensing", "Set up Copilot Studio Credits, a message pack or pay-as-you-go billing for the tenant"]
    )
  ],
  fixes: [
    ol(
      "Work through the causes in the table above in order.",
      "After each change, have the user sign out and back in before trying to publish again.",
      "For error 7604, once tenant licensing is in place and the user has a user-level licence, sign in to Copilot Studio again."
    )
  ],
  prevention: [ul("Keep a security group of approved authors and use it for the Copilot Studio authors setting.", "Remove viral trial licences when you assign paid ones.")],
  faqs: [
    { question: "What is error 7604 in Copilot Studio?", answer: "Copilot Studio isn't enabled at the tenant level. A user licence alone isn't enough: the tenant needs Copilot Studio Credits, a message pack or pay-as-you-go billing." },
    { question: "Does the Copilot Studio authors setting stop other people building agents?", answer: "Not completely. Microsoft says it doesn't revoke access that comes from another licence or role. Use environment security groups and security roles to control who can author in an environment." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [licensingGuide, publishGuide],
  relatedErrors: ["your-organization-has-prevented-this-agent-from-being-installed", "enforcementmessage-agent-currently-unavailable-usage-limit-copilot-studio"],
  sources: [publishLicenseDoc, licensingDoc]
};

const tooManyBing: ErrorPage = {
  ...base,
  slug: "toomanypublicsitesearchsources-exceeded-limit-of-bing-sources-copilot-studio",
  message: "ErrorCode: TooManyPublicSiteSearchSources ErrorMessage: You've exceeded the limit of Bing sources (4)",
  title: "Fix \"You've exceeded the limit of Bing sources (4)\" when publishing a Copilot Studio agent",
  shortTitle: "Exceeded the limit of Bing sources (4)",
  description: "Why a Copilot Studio agent won't publish because a generative answers node has more than four public websites, even with generative orchestration on, and how to find and fix the node.",
  keywords: ["You've exceeded the limit of Bing sources (4)", "TooManyPublicSiteSearchSources", "Copilot Studio publish fails Bing", "generative answers node 4 websites", "Copilot Studio public website limit"],
  quickAnswer: "A Create generative answers node in one of your topics lists more than four public websites. Agent-level knowledge allows 25 websites with generative orchestration, but the node always works like classic orchestration, so it's limited to four. Open Topics, find the node that shows an error, cut its websites to four or fewer, save, and publish again.",
  variants: ["TooManyPublicSiteSearchSources"],
  meaning: [
    p("Publishing checks knowledge limits. For public websites the limit is 25 with generative orchestration and 4 with classic. A generative answers node uses classic orchestration to process its request even when the agent uses generative orchestration, so a node is held to 4."),
    p("Microsoft notes the same kind of error can appear for other knowledge types when their limit is reached.")
  ],
  causes: [ol("A generative answers node has five or more public websites selected.", "Several topics have nodes, and one of them is over the limit.")],
  fixes: [
    ol(
      "Open the agent and go to **Topics**. Topics with errors are flagged.",
      "Open each topic with a **Create generative answers** node and look for the error on the node.",
      "Reduce its public websites to four or fewer, and save the topic.",
      "Check no other topic has the same problem, then publish."
    ),
    note("If you need more than four websites, add them as agent-level knowledge on the Knowledge page instead, where generative orchestration allows 25.")
  ],
  prevention: [ul("Keep website lists at agent level and use nodes only for a short, specific list.")],
  faqs: [
    { question: "Why is the limit 4 when my agent uses generative orchestration?", answer: "The limit of 25 applies to agent-level knowledge. A generative answers node processes its request with classic orchestration, so it's limited to 4 public websites." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [{ href: "/guides/copilot-studio-generative-answers-node", label: "Generative answers node" }, { href: "/guides/copilot-studio-knowledge-sources", label: "Copilot Studio knowledge sources" }],
  relatedErrors: ["generativeainotavailable-features-with-generative-ai-not-available-copilot-studio"],
  sources: [bingDoc]
};

export const copilotStudioErrorsTwo: ErrorPage[] = [agentUnavailable, insufficientMcsCredits, genAiNotAvailable, flowActionBadRequest, installBlocked, publishLicense, tooManyBing];
