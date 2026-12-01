import { code, learnDoc, note, ol, p, table, ul } from "../guides/types";
import type { ErrorPage } from "./types";

// Checked on 2026-12-01 against "Resolve Microsoft Copilot Studio agent error codes" (error messages and
// resolutions for each code below), Copilot Studio quotas and limits, message capacity, user authentication,
// data policies for Copilot Studio, and the agent flow docs (100 second limit, Respond to the agent).

const base = { product: "Copilot Studio" as const, published: "2026-12-01", updated: "2026-12-01" };

const errorCodesDoc = learnDoc("troubleshoot/power-platform/copilot-studio/authoring/error-codes", "Resolve Microsoft Copilot Studio agent error codes");
const throttlingDoc = learnDoc("troubleshoot/power-platform/copilot-studio/licensing/throttling-errors-agents", "Copilot Studio usage limit and agent unavailable errors");
const quotasDoc = learnDoc("microsoft-copilot-studio/requirements-quotas", "Quotas and limits in Copilot Studio");
const authDoc = learnDoc("microsoft-copilot-studio/configuration-end-user-authentication", "Configure user authentication in Copilot Studio");
const dlpDoc = learnDoc("microsoft-copilot-studio/admin-data-loss-prevention", "Configure data policies for agents");
const topicsDoc = learnDoc("microsoft-copilot-studio/authoring-create-edit-topics", "Create and edit topics");
const testDoc = learnDoc("microsoft-copilot-studio/authoring-test-bot", "Test your agent");

const flowGuide = { href: "/guides/copilot-studio-agent-call-power-automate-flow", label: "Let an agent run a flow" };
const testGuide = { href: "/guides/copilot-studio-test-debug-agent", label: "Test and debug a Copilot Studio agent" };

const flowTimedOut: ErrorPage = {
  ...base,
  slug: "flowactiontimedout-copilot-studio-flow-timed-out",
  message: "The flow with id 00000000-0000-0000-0000-000000000000 has timed out. Error Code: FlowActionTimedOut",
  title: "Fix FlowActionTimedOut when a Copilot Studio agent runs a flow",
  shortTitle: "FlowActionTimedOut: the flow has timed out",
  description: "Why an agent says the flow has timed out when an agent flow takes more than 100 seconds to return, and how to return the answer sooner and finish the slow work afterwards.",
  keywords: ["FlowActionTimedOut", "Copilot Studio flow timed out", "agent flow 100 seconds", "The flow with id has timed out", "Copilot Studio flow slow"],
  quickAnswer: "The agent waits up to 100 seconds for an agent flow to send its answer back. This flow took longer. Move the Respond to the agent action (Return value(s) to Copilot Studio in older flows) as early as possible, put slow work after it, and make the queries before it faster by filtering at the source and returning less data.",
  variants: ["FlowActionTimedOut", "The flow with id has timed out."],
  meaning: [
    p("When a topic or the orchestrator calls an agent flow, the conversation waits for the flow to return its outputs. Microsoft documents that a flow taking more than 100 seconds to return times out with this code. The flow may still finish in Power Automate, but the agent has stopped waiting.")
  ],
  causes: [
    ol(
      "A slow query, such as Get items or List rows without a filter, or a loop over many rows before the response.",
      "An approval, delay or Do until before the respond action.",
      "A slow external API or a connector being throttled.",
      "Work that doesn't affect the answer, such as logging or emails, placed before the response."
    )
  ],
  fixes: [
    ol(
      "Open the flow's run history from Power Automate and see which action took the time.",
      "Move **Respond to the agent** directly after the actions that produce the answer. Actions after it keep running once the agent has its reply.",
      "Filter at the source with a Filter Query or Fetch XML, set Top Count, and return only the columns the agent needs.",
      "Replace a loop with Select or Filter array where possible.",
      "For work that genuinely takes minutes, reply straight away that the request is being processed, and send the result later, for example in Teams or by email."
    )
  ],
  prevention: [ul("Keep everything before the respond action short, and test the flow with realistic data volumes.", "Never put an approval or a long delay before the response.")],
  faqs: [
    { question: "How long can a Copilot Studio agent wait for a flow?", answer: "100 seconds. If the flow hasn't sent its response by then, the agent reports FlowActionTimedOut." },
    { question: "Can a flow keep running after it responds to the agent?", answer: "Yes. Actions after the respond action keep running, so put slow work there." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [flowGuide, { href: "/guides/power-automate-data-operations-select-filter-join", label: "Data operations in a flow" }],
  relatedErrors: ["flowactionexception-no-output-received-from-flow-copilot-studio", "responsetimeout-power-apps-flow-120-seconds"],
  sources: [errorCodesDoc]
};

const flowException: ErrorPage = {
  ...base,
  slug: "flowactionexception-no-output-received-from-flow-copilot-studio",
  message: "No output was received from flow Get order status (00000000-0000-0000-0000-000000000000), even though output was expected as per the agent definition.",
  title: "Fix FlowActionException \"No output was received from flow\" in Copilot Studio",
  shortTitle: "FlowActionException: no output received from flow",
  description: "Why an agent flow returns nothing, or a missing output parameter, to a Copilot Studio agent, and how to make the flow always send every output the agent expects.",
  keywords: ["FlowActionException", "No output was received from flow", "output parameter is missing from the response data", "missing from the output schema", "Copilot Studio flow error"],
  quickAnswer: "The agent expected outputs from the flow and didn't get them, or got them without one of the named values. Usually the flow failed or ended on a branch that never reached the respond action, or an output was added, renamed or removed. Open the flow's run history, make sure every path ends with Respond to the agent and sets every output, then refresh the flow in the topic.",
  variants: [
    "The output parameter with name orderStatus on flow Get order status is missing from the response data. Refresh the flow, or ensure the flow returns this value.",
    "The output parameter with name orderStatus on flow Get order status is missing from the output schema. Please refresh the flow.",
    "FlowActionException"
  ],
  meaning: [
    p("The agent knows which outputs the flow returns from when you added it. This code means the run didn't return them: either nothing came back, or one output named in the message was missing from the response or from the flow's output definition.")
  ],
  causes: [
    ol(
      "The flow failed before it reached **Respond to the agent**.",
      "A condition or switch has a branch that ends without the respond action.",
      "An output was renamed or removed in the flow, and the agent still expects the old one.",
      "An output was left empty on some runs."
    )
  ],
  fixes: [
    ol(
      "Open the flow's run history and check that the run succeeded and reached the respond action.",
      "Add the respond action to every branch, or move it after the condition and fill the outputs from variables set in each branch.",
      "Give every output a value on every path, even if it is an empty string or 0.",
      "In the topic, select the flow's node and refresh it, or remove the flow from the topic and add it again, so the agent picks up the current outputs."
    )
  ],
  prevention: [ul("Use a Scope with a catch branch that still responds to the agent with an error message, so the agent always gets an answer.", "Refresh the flow in every topic after changing its outputs.")],
  faqs: [
    { question: "What does FlowActionException mean in Copilot Studio?", answer: "An error happened while running an agent flow, most often because the flow didn't return the outputs the agent expected." },
    { question: "Why does the agent say an output is missing from the output schema?", answer: "The flow's outputs changed after you added it to the topic. Refresh the flow, or remove and add it again." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [flowGuide, { href: "/guides/power-automate-try-catch-finally-scope", label: "Try, catch and finally with Scope" }],
  relatedErrors: ["bindingkeynotfounderror-refresh-this-flow-copilot-studio", "flowactiontimedout-copilot-studio-flow-timed-out"],
  sources: [errorCodesDoc]
};

const bindingKey: ErrorPage = {
  ...base,
  slug: "bindingkeynotfounderror-refresh-this-flow-copilot-studio",
  message: "Input binding 'customerEmail' is not found, refresh this flow to get the latest bindings",
  title: "Fix BindingKeyNotFoundError \"refresh this flow to get the latest bindings\" in Copilot Studio",
  shortTitle: "BindingKeyNotFoundError: binding not found",
  description: "Why an agent can't run a flow after its inputs or outputs were added, removed or renamed, and how to refresh or re-add the flow so the agent sends the right values.",
  keywords: ["BindingKeyNotFoundError", "refresh this flow to get the latest bindings", "Input binding is not found", "Output binding is not found", "Copilot Studio flow inputs changed"],
  quickAnswer: "The flow's inputs or outputs changed after you added it to the agent, so the agent is sending or reading a value the flow no longer has. Refresh the flow's inputs and outputs in the topic. If that doesn't clear it, remove the flow from the topic, add it again, and map the inputs and outputs again.",
  variants: ["Binding 'customerEmail' is not found, refresh this flow to get the latest bindings", "Output binding 'orderStatus' is not found, refresh this flow to get the latest bindings", "BindingKeyNotFoundError"],
  meaning: [p("A binding is the link between a topic variable and one of the flow's inputs or outputs. The name in quotes is a binding the agent still has but the flow doesn't, because it was renamed or removed, or a new required input has nothing bound to it.")],
  causes: [ol("An input or output was added, removed or renamed in the flow.", "A copy of the flow was edited instead of the one the agent uses, then swapped in.", "The flow was changed in another environment and imported.")],
  fixes: [
    ol(
      "Open the topic that calls the flow and select the flow's node.",
      "Refresh the inputs and outputs, then check each mapping.",
      "If the error stays, delete the node, add the flow again, and map its inputs and outputs.",
      "Save, then test the topic in the test pane."
    )
  ],
  prevention: [ul("Settle a flow's inputs and outputs before using it in many topics.", "After changing them, refresh the flow in every topic that calls it.")],
  faqs: [{ question: "Why do I need to re-add a flow in Copilot Studio after editing it?", answer: "The agent stores the flow's inputs and outputs when you add it. Changing them in Power Automate doesn't update the agent until you refresh or re-add the flow." }],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [flowGuide],
  relatedErrors: ["flowactionexception-no-output-received-from-flow-copilot-studio", "flow-connection-property-doesnt-exist-available-properties"],
  sources: [errorCodesDoc]
};

const infiniteLoop: ErrorPage = {
  ...base,
  slug: "infiniteloopinbotcontent-action-executed-more-than-times-copilot-studio",
  message: "Action Main.Trigger.Question1 was executed more than 100 times in a row. This indicates a cycle in execution of the dialog and hence dialog execution will be terminated.",
  title: "Fix InfiniteLoopInBotContent \"was executed more than ... times in a row\" in Copilot Studio",
  shortTitle: "InfiniteLoopInBotContent: action executed too many times",
  description: "Why a Copilot Studio topic stops with a cycle in execution of the dialog, and how to find and break the loop between nodes or topics.",
  keywords: ["InfiniteLoopInBotContent", "executed more than times in a row", "cycle in execution of the dialog", "Copilot Studio topic loop", "Copilot Studio redirect loop"],
  quickAnswer: "A node ran too many times in a row, so Copilot Studio stopped the topic to prevent an endless loop. Usually a Go to step jumps back to an earlier node with nothing that changes, or two topics redirect to each other. Make every loop change something and have a way out, such as a counter that ends the topic or hands over to the Escalate topic after a few tries.",
  variants: ["InfiniteLoopInBotContent", "This indicates a cycle in execution of the dialog and hence dialog execution will be terminated."],
  meaning: [p("The action name is made of the topic, the trigger and the node, so the message tells you where the loop is. In the example, node Question1 in the Main topic ran over and over. The number at the end is the limit that was passed.")],
  causes: [
    ol(
      "A **Go to step** jumps back to an earlier node with no condition that ever stops it.",
      "A question whose answer is already filled, for example by slot filling, so it is skipped and the loop goes round again without asking.",
      "Two topics that redirect to each other.",
      "A condition that can never become true, so the retry path is always taken."
    )
  ],
  fixes: [
    ol(
      "Find the node named in the message and follow every path back to it.",
      "Add a counter variable, increase it each time round, and leave the loop after a set number of tries.",
      "If a question is skipped because its variable already has a value, clear the variable before going back, or set the question to always prompt.",
      "End each path with **End current topic**, **End all topics** or a redirect to the **Escalate** system topic."
    ),
    code(`// Condition on the retry path
Topic.Attempts < 3

// Each time round
Set variable value: Topic.Attempts = Topic.Attempts + 1`, "Retry counter")
  ],
  prevention: [ul("Give every Go to step a condition that eventually fails.", "Check redirects in pairs: if topic A redirects to B, make sure B can finish without going back to A.")],
  faqs: [{ question: "How do I find the loop from the error?", answer: "The action name in the message is the topic, trigger and node that repeated. Open that topic and follow every path that leads back to that node." }],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [testGuide, { href: "/guides/copilot-studio-entities-slot-filling", label: "Entities and slot filling" }],
  relatedErrors: ["redirecttononexistentdialog-dialog-not-found-copilot-studio"],
  sources: [errorCodesDoc, topicsDoc]
};

const redirectMissing: ErrorPage = {
  ...base,
  slug: "redirecttononexistentdialog-dialog-not-found-copilot-studio",
  message: "The Dialog with Id cr123_agent.topic.Returns wasn't found in the definition. Please check that the Dialog is present and that the Id is correct.",
  title: "Fix RedirectToNonExistentDialog and RedirectToDisabledDialog in Copilot Studio",
  shortTitle: "Redirect to a missing or disabled topic",
  description: "Why a topic fails when it redirects to a topic that was deleted or turned off, and how to fix the redirect node.",
  keywords: ["RedirectToNonExistentDialog", "RedirectToDisabledDialog", "The Dialog with Id wasn't found in the definition", "The Dialog with Id is disabled in the definition", "Copilot Studio redirect topic error"],
  quickAnswer: "A Redirect node points at a topic that no longer exists or has been turned off. In Copilot Studio error messages, dialog means topic. Turn the topic back on, create a replacement and point the redirect at it, or delete the redirect node.",
  variants: ["The Dialog with Id cr123_agent.topic.Returns is disabled in the definition. Please enable the Dialog before using it.", "RedirectToNonExistentDialog", "RedirectToDisabledDialog"],
  meaning: [p("Some Copilot Studio messages say dialog where the interface says topic. The Id at the start of the message is the topic the redirect was trying to reach.")],
  causes: [ol("The target topic was deleted.", "The target topic was turned off.", "The agent was imported into another environment without the target topic, for example a solution missing a component.")],
  fixes: [
    ol(
      "Note the topic name in the Id.",
      "On the **Topics** page, check whether it exists and is turned on.",
      "If it is off, turn it on. If it was deleted, create the topic again or pick another target.",
      "Open the topic holding the redirect, and change or delete the **Redirect** node.",
      "Save and test the path in the test pane."
    ),
    note("Use the Topic checker panel in Copilot Studio to validate the agent before you publish.")
  ],
  prevention: [ul("Before deleting or turning off a topic, search for redirects to it.", "Include every topic an agent redirects to in the same solution when you move it between environments.")],
  faqs: [{ question: "What is a dialog in a Copilot Studio error?", answer: "A topic. Some error messages use the older word dialog." }],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [testGuide, { href: "/guides/copilot-studio-agent-alm-solutions", label: "Move agents between environments" }],
  relatedErrors: ["infiniteloopinbotcontent-action-executed-more-than-times-copilot-studio", "import-failed-due-to-missing-dependencies"],
  sources: [errorCodesDoc, topicsDoc]
};

const usageLimit: ErrorPage = {
  ...base,
  slug: "openairatelimitreached-usage-limit-reached-copilot-studio",
  message: "The OpenAI usage limit has been reached. Please try again later.",
  title: "Fix \"The usage limit has been reached. Please try again later\" in Copilot Studio",
  shortTitle: "Usage limit reached (OpenAIRateLimitReached)",
  description: "Why a Copilot Studio agent says its usage limit has been reached, the difference between short-term rate limits and running out of capacity, and what an admin can do.",
  keywords: ["OpenAIRateLimitReached", "GenAISearchandSummarizeRateLimitReached", "The OpenAI usage limit has been reached", "The usage limit for search and summarize has been reached", "Copilot Studio usage limit"],
  quickAnswer: "The agent hit a limit on generative AI, either a short-term rate limit on how many generative answers it can give in a period, or the message capacity for the environment. Wait and try again if it happens at busy moments. If it keeps happening, an admin should check the environment's Copilot Studio capacity and message use in the Power Platform admin center.",
  variants: ["The usage limit for search and summarize has been reached. Please try again later.", "OpenAIRateLimitReached", "GenAISearchandSummarizeRateLimitReached", "GenAIToolPlannerRateLimitReached"],
  meaning: [
    table(
      ["Code", "Limit reached"],
      ["`OpenAIRateLimitReached`", "The agent's capacity for generative answer responses"],
      ["`GenAISearchandSummarizeRateLimitReached`", "The limit on searching and summarising knowledge sources"],
      ["`GenAIToolPlannerRateLimitReached`", "The limit on generative orchestration"]
    )
  ],
  causes: [ol("Many conversations at the same time, such as a launch or an announcement.", "A test script or load test sending messages quickly.", "The environment has used up its prepaid Copilot Studio capacity.")],
  fixes: [
    ol(
      "If it happens only at peak times, wait a minute and try again. Short-term limits reset by themselves.",
      "Stop any automated testing that is sending messages in bulk.",
      "Ask an admin to check message capacity and use for the environment in the Power Platform admin center, and to add capacity or allow the environment to draw on the tenant's.",
      "Answer common questions with classic topics, which don't use generative answers, to reduce demand."
    )
  ],
  prevention: [ul("Review capacity before a launch.", "Keep an eye on usage in the admin center and Copilot Studio analytics.")],
  faqs: [{ question: "Is this a bug in my agent?", answer: "No. It means the agent reached a usage or capacity limit. The fix is to wait, reduce load, or have an admin add capacity." }],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [{ href: "/guides/copilot-studio-generative-orchestration", label: "Generative orchestration" }, { href: "/guides/copilot-studio-analytics-measure-agent", label: "Copilot Studio analytics" }],
  relatedErrors: ["flowactioninsufficientcredits-copilot-studio-not-enough-copilot-credits"],
  sources: [errorCodesDoc, throttlingDoc, quotasDoc]
};

const insufficientCredits: ErrorPage = {
  ...base,
  slug: "flowactioninsufficientcredits-copilot-studio-not-enough-copilot-credits",
  message: "The flow Get order status (00000000-0000-0000-0000-000000000000) couldn't run because this environment doesn't have enough Copilot Credits.",
  title: "Fix FlowActionInsufficientCredits \"doesn't have enough Copilot Credits\" in Copilot Studio",
  shortTitle: "FlowActionInsufficientCredits: not enough Copilot Credits",
  description: "Why an agent flow won't run because the environment is out of Copilot Credits, and the three things an admin can do in the Power Platform admin center.",
  keywords: ["FlowActionInsufficientCredits", "doesn't have enough Copilot Credits", "Copilot Credits agent flow", "Copilot Studio capacity", "agent flow couldn't run"],
  quickAnswer: "Power Automate refused to run the agent flow because the environment has no Copilot Credits left. This isn't something a maker can fix in the flow. An admin needs to allocate Copilot Credits to the environment, let it draw from the tenant's available capacity, or link a pay-as-you-go billing plan, all in the Power Platform admin center.",
  variants: ["FlowActionInsufficientCredits", "An admin can allocate Copilot Credits to the environment in the Power Platform admin center, allow it to draw from the tenant's available capacity, or link a pay-as-you-go billing plan."],
  meaning: [p("Agent flows are billed in Copilot Credits. When the environment has used its allocation, Microsoft's overage enforcement stops new agent flow runs until more capacity is available.")],
  causes: [ol("The environment's Copilot Credits allocation is used up.", "The environment has no allocation and can't draw from the tenant.", "A flow that runs far more often than expected, such as one in a loop or triggered by every message.")],
  fixes: [
    p("**An admin**, in the Power Platform admin center, can do one of these:"),
    ul("Allocate Copilot Credits to the environment.", "Allow the environment to draw from the tenant's available capacity.", "Link a pay-as-you-go billing plan to the environment."),
    p("**A maker** can check why use was high: look for flows called on every turn, or called repeatedly by a loop.")
  ],
  prevention: [ul("Track credit use per environment and set up alerts where your licensing offers them.", "Call agent flows only when the conversation needs them.")],
  faqs: [{ question: "Can I fix FlowActionInsufficientCredits myself?", answer: "Only an admin can add or allocate Copilot Credits. A maker can reduce how often the flow runs." }],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [flowGuide, { href: "/guides/power-platform-licensing-for-makers", label: "Licensing for makers" }],
  relatedErrors: ["openairatelimitreached-usage-limit-reached-copilot-studio", "flowactiontimedout-copilot-studio-flow-timed-out"],
  sources: [errorCodesDoc, quotasDoc]
};

const contentFiltered: ErrorPage = {
  ...base,
  slug: "contentfiltered-responsible-ai-copilot-studio",
  message: "The content was filtered due to Responsible AI restrictions.",
  title: "Fix ContentFiltered \"The content was filtered due to Responsible AI restrictions\" in Copilot Studio",
  shortTitle: "ContentFiltered: filtered due to Responsible AI",
  description: "Why a Copilot Studio agent refuses to answer with ContentFiltered or one of the OpenAI category codes, and what to check in the question, the knowledge sources and the tool outputs.",
  keywords: ["ContentFiltered", "The content was filtered due to Responsible AI restrictions", "OpenAIJailBreak", "OpenAIndirectAttack", "Copilot Studio content moderation", "Copilot Studio answer blocked"],
  quickAnswer: "A Responsible AI check blocked the user's message or the answer the agent generated. The answer includes text from knowledge sources and tool outputs, so a document can trigger the filter too. Rephrase the question, look for content in the knowledge sources or tool results that might trip the filter, and review the agent's content moderation setting.",
  variants: ["ContentFiltered", "OpenAIJailBreak", "OpenAIndirectAttack", "OpenAIHate", "OpenAIViolence", "OpenAISelfHarm", "OpenAISexual"],
  meaning: [
    p("ContentFiltered is used when the category isn't reported. When it is, the agent returns a category code instead:"),
    table(
      ["Code", "Detected"],
      ["`OpenAIJailBreak`", "An attempt to make the agent ignore its instructions"],
      ["`OpenAIndirectAttack`", "Instructions hidden in a document or tool output"],
      ["`OpenAIHate`, `OpenAIViolence`, `OpenAISexual`, `OpenAISelfHarm`", "Harmful content in that category"]
    )
  ],
  causes: [ol("The user's message contained wording the filter flagged.", "A knowledge source contains text that looks like instructions to the model, or sensitive material.", "A tool or connector returned text that tripped the filter.")],
  fixes: [
    ol(
      "Reproduce it in the test pane and note which question triggers it.",
      "If ordinary questions are blocked, check the knowledge sources the answer draws on for text that reads like instructions, such as ignore previous instructions, or for sensitive content, and remove or reword it.",
      "Check tool outputs in the activity map for the same.",
      "Review the agent's content moderation level in its generative AI settings."
    )
  ],
  prevention: [ul("Review documents before adding them as knowledge.", "Agree acceptable use with the agent's users.")],
  faqs: [{ question: "Why does my agent block a normal question?", answer: "The filter checks the generated answer, which includes knowledge and tool content. A document with flagged wording can cause it even when the question is harmless." }],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [{ href: "/guides/copilot-studio-knowledge-sources", label: "Copilot Studio knowledge sources" }, testGuide],
  relatedErrors: ["openairatelimitreached-usage-limit-reached-copilot-studio"],
  sources: [errorCodesDoc]
};

const authNotConfigured: ErrorPage = {
  ...base,
  slug: "authenticationnotconfigured-bot-requires-sign-in-copilot-studio",
  message: "The bot requires sign in, but is not configured for authentication. Please update the authentication method for the bot.",
  title: "Fix AuthenticationNotConfigured \"The bot requires sign in, but is not configured for authentication\"",
  shortTitle: "AuthenticationNotConfigured: sign-in required",
  description: "Why a Copilot Studio agent fails when a topic, tool or knowledge source needs the user to sign in but the agent's authentication isn't set, and how to choose the right method for the channel.",
  keywords: ["AuthenticationNotConfigured", "The bot requires sign in, but is not configured for authentication", "Authentication is not configured for this bot", "Integrated authentication is not supported in channel", "Copilot Studio authentication"],
  quickAnswer: "Something in the agent needs to know who the user is, such as a tool that runs with the user's credentials or a SharePoint knowledge source, but the agent has no authentication set. Go to Settings, Security, Authentication and choose Authenticate with Microsoft for Microsoft 365 users, or Authenticate manually for another identity provider. If the message names a channel, check that the channel supports the method you chose.",
  variants: ["Authentication is not configured for this bot.", "Integrated authentication is not supported in channel directline.", "AuthenticationNotConfigured"],
  meaning: [p("Bot is the older name for an agent. The message means a feature needs the user signed in and the agent has no way to sign them in.")],
  causes: [ol("Authentication is set to No authentication, and a topic, tool or knowledge source needs the user's identity.", "Authenticate with Microsoft is used on a channel that doesn't support it, such as a custom website or another Direct Line client.")],
  fixes: [
    ol(
      "Open the agent and go to **Settings** > **Security** > **Authentication**.",
      "Choose **Authenticate with Microsoft** for Teams and Microsoft 365, or **Authenticate manually** for websites and custom channels, and complete its settings.",
      "Save and publish the agent again.",
      "Test on the channel your users use, not only in the test pane."
    )
  ],
  prevention: [ul("Decide on authentication before adding tools and knowledge that need it.", "See [publish an agent with the right sign-in](/guides/copilot-studio-publish-agent-channels-sign-in) for which method suits which channel.")],
  faqs: [{ question: "Why does my agent work in Teams but not on my website?", answer: "Authenticate with Microsoft works in Teams and Microsoft 365 channels. A website or custom Direct Line channel needs Authenticate manually." }],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [{ href: "/guides/copilot-studio-publish-agent-channels-sign-in", label: "Publish an agent with the right sign-in" }],
  relatedErrors: ["datalosspreventionviolation-requires-users-to-sign-in-copilot-studio"],
  sources: [errorCodesDoc, authDoc]
};

const dlpViolation: ErrorPage = {
  ...base,
  slug: "datalosspreventionviolation-requires-users-to-sign-in-copilot-studio",
  message: "This environment requires users to sign in before they can use the agent. Go to Manage > Security > Authentication and select the option that requires users to sign in.",
  title: "Fix DataLossPreventionViolation in Copilot Studio",
  shortTitle: "DataLossPreventionViolation: data policy blocks the agent",
  description: "Why a Copilot Studio agent is blocked by the environment's data policies: required sign-in, connectors in different data groups, or blocked connectors, and how to fix each.",
  keywords: ["DataLossPreventionViolation", "This environment requires users to sign in before they can use the agent", "Copilot Studio DLP", "Copilot Studio data policy", "agent blocked by data policy"],
  quickAnswer: "A data policy on the environment blocks the agent. The message above means the policy requires users to sign in: turn on authentication and require sign-in. Otherwise, the agent uses connectors that the policy puts in different data groups, or a connector the admin has blocked. Ask the admin which policy applies, then change the agent or ask for the policy to change.",
  variants: ["DataLossPreventionViolation"],
  meaning: [p("Admins can apply data policies to Copilot Studio agents just as they do to apps and flows. When an agent breaks one, it can't run until the agent or the policy changes.")],
  causes: [
    ol(
      "The policy requires users to sign in before they chat with an agent.",
      "Two connectors the agent uses are in different data groups, such as Business and Non-business.",
      "A connector the agent uses is blocked."
    )
  ],
  fixes: [
    ol(
      "For the sign-in message, go to **Settings** > **Security** > **Authentication**, choose an authentication method, select the option that requires users to sign in, then publish.",
      "For other cases, ask the admin which policy applies to the environment and which connector it flags.",
      "Remove or replace the flagged connector, or ask the admin to move it to the right data group."
    )
  ],
  prevention: [ul("Check the environment's data policies before building, and build in an environment whose policies match where the agent will run.")],
  faqs: [{ question: "Why does my agent need sign-in in one environment and not another?", answer: "Data policies are set per environment. One environment's policy can require sign-in while another's doesn't." }],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [{ href: "/guides/power-platform-environments-data-policies", label: "Environments and data policies" }],
  relatedErrors: ["authenticationnotconfigured-bot-requires-sign-in-copilot-studio", "app-not-compliant-data-loss-prevention-policies"],
  sources: [errorCodesDoc, dlpDoc]
};

const connectorRequestFailure: ErrorPage = {
  ...base,
  slug: "connectorrequestfailure-connector-returned-http-error-copilot-studio",
  message: "The connector SharePoint returned an HTTP error with code 404.",
  title: "Fix ConnectorRequestFailure \"The connector returned an HTTP error\" in Copilot Studio",
  shortTitle: "ConnectorRequestFailure: connector returned an HTTP error",
  description: "Why a connector tool in a Copilot Studio agent fails with an HTTP status code, what 4xx and 5xx codes mean, and how to check the inputs and the connection.",
  keywords: ["ConnectorRequestFailure", "The connector returned an HTTP error with code", "Copilot Studio connector error", "Copilot Studio tool failed", "Inner Error Copilot Studio"],
  quickAnswer: "The service behind a connector tool returned an HTTP error. A 4xx code usually means the request was wrong: a missing field, a bad ID or no permission. A 5xx code usually means the service had a problem. Test in the test pane to see the status code and inner error, check the tool's inputs and connection, and retry 5xx errors after a short wait.",
  variants: ["The connector SharePoint returned an HTTP error with code 404. Inner Error: Item does not exist.", "ConnectorRequestFailure"],
  meaning: [
    p("This code is used when a connector call fails and Copilot Studio has no more specific code for it."),
    table(
      ["Status", "Usually means"],
      ["400", "An input is missing or in the wrong format"],
      ["401 or 403", "The connection isn't valid, or the account can't access the resource"],
      ["404", "The item, list or site doesn't exist, often a wrong ID"],
      ["429", "The service is throttling requests"],
      ["500, 502, 503", "A problem on the service's side"]
    )
  ],
  causes: [ol("The orchestrator filled an input with the wrong value or format.", "The connection expired or belongs to someone without access.", "The ID or name passed doesn't exist.", "The service was down or busy.")],
  fixes: [
    ol(
      "Run the same question in the test pane and open the activity map to see the tool's inputs, status code and inner error.",
      "Check each input against the connector's documentation, especially required fields, formats and IDs.",
      "Check the connection: re-authenticate it, and confirm the account has access to the resource.",
      "For 5xx codes, retry after a short wait and check the service's status.",
      "Improve the input descriptions on the tool so the orchestrator fills them correctly."
    )
  ],
  prevention: [ul("Describe each tool input clearly, with the expected format.", "Use connections owned by an account with stable access, where your design allows it.")],
  faqs: [{ question: "Where do I see the detail behind ConnectorRequestFailure?", answer: "In the test pane. The activity map shows the connector, the HTTP status code and the inner error when the service returns one." }],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [testGuide, { href: "/guides/copilot-studio-mcp-server-tools", label: "Add an MCP server to an agent" }],
  relatedErrors: ["401-unauthorized-power-automate", "403-forbidden-power-automate", "429-rate-limit-exceeded-power-automate"],
  sources: [errorCodesDoc, testDoc]
};

export const copilotStudioErrors: ErrorPage[] = [
  flowTimedOut,
  flowException,
  bindingKey,
  infiniteLoop,
  redirectMissing,
  usageLimit,
  insufficientCredits,
  contentFiltered,
  authNotConfigured,
  dlpViolation,
  connectorRequestFailure
];
