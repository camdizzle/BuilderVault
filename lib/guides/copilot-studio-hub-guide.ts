import { learnDoc, note, p, section, table, type Guide } from "./types";

// A hub for every Copilot Studio guide, error page and pattern on the site, grouped by the task a maker is doing.
// Every link is checked by the QA link crawl. When a new Copilot Studio guide, error page or pattern ships, add it here.

const published = "2026-12-12";
const updated = "2026-12-25";

const g = (slug: string, label: string) => `[${label}](/guides/${slug})`;
const e = (slug: string, label: string) => `[${label}](/errors/${slug})`;
const pt = (slug: string, label: string) => `[${label}](/patterns/${slug})`;

export const copilotStudioHubGuide: Guide = {
  slug: "copilot-studio-guides-by-task",
  title: "Copilot Studio guides by task: every how-to, error fix and pattern in one place",
  shortTitle: "Copilot Studio guides by task",
  description: "Every BuilderVault Copilot Studio guide, error page and pattern, organised by what you're trying to do: build a first agent, add knowledge, write topics, add tools and flows, publish, test, monitor, govern and fix problems.",
  eyebrow: "Copilot Studio how-to",
  keywords: [
    "Copilot Studio guides",
    "Copilot Studio tutorials",
    "Copilot Studio how to",
    "Copilot Studio troubleshooting",
    "Copilot Studio error codes",
    "Copilot Studio examples",
    "Copilot Studio patterns"
  ],
  published,
  updated,
  quickAnswer: "New to Copilot Studio? Follow the seven-step learning path first. Otherwise, find the task you're on below: building, knowledge, topics, tools, multi-agent and autonomous agents, publishing, testing and monitoring, governance, or fixing a problem. Each section links the guide to read, the error pages for what goes wrong, and worked patterns you can copy.",
  sections: [
    section(
      "start",
      "Start here",
      p("If you've never built an agent, the [Copilot Studio learning path](/start/copilot-studio) takes you through seven steps in order, each with a checkpoint. Come back to this page when you need something specific."),
      table(
        ["Read", "When"],
        [g("agent-builder-vs-copilot-studio", "Agent Builder vs Copilot Studio"), "You're deciding which tool to build in"],
        [g("copilot-studio-first-agent-topics-teams", "Your first agent"), "You want a working agent in Teams today"],
        [g("copilot-studio-write-agent-instructions", "Write agent instructions"), "The agent ignores, misreads or over-applies its instructions"],
        [g("copilot-studio-licensing-copilot-credits", "Licensing and Copilot Credits"), "You need to know what agents cost and who needs a licence"],
        [g("ai-builder-credits-copilot-credits", "AI Builder credits and Copilot Credits"), "You use prompts or AI Builder models in agents"]
      )
    ),
    section(
      "knowledge",
      "Answer questions from your content",
      table(
        ["Read", "When"],
        [g("copilot-studio-knowledge-sources", "Knowledge sources"), "Adding SharePoint, websites, files or Dataverse"],
        [g("copilot-studio-generative-answers-node", "The generative answers node"), "Searching specific sources inside a topic"],
        [g("copilot-studio-multilingual-agents", "Multilingual agents"), "Users ask in more than one language"],
        [g("copilot-studio-agent-not-answering", "Why isn't my agent answering?"), "It says \"I'm not sure\" or ignores your documents"]
      ),
      p("Patterns: " + pt("copilot-studio-answer-only-from-your-documents", "Answer only from your own documents") + "."),
      p("Errors: " + e("toomanypublicsitesearchsources-exceeded-limit-of-bing-sources-copilot-studio", "too many public website sources") + ", " + e("contentfiltered-responsible-ai-copilot-studio", "ContentFiltered") + ", " + e("generativeainotavailable-features-with-generative-ai-not-available-copilot-studio", "generative AI not available") + "."),
      table(
        ["Knowledge search error", "What failed"],
        [e("sharepointsearchfailed-copilot-studio-knowledge", "SharePointSearchFailed, SharePoint500, SharePoint503"), "The SharePoint search failed on the service side"],
        [e("sharepoint429-dataversefiles429-copilot-studio-knowledge-throttled", "SharePoint is limiting requests right now"), "Knowledge searches were throttled"],
        [e("bingsearchfailed-foundryiqsearchfailed-copilot-studio", "BingSearchFailed, FoundryIQSearchFailed"), "A website or Foundry IQ search failed"],
        [e("dataversesearchfailed-copilot-studio-dataverse-knowledge", "DataverseSearchFailed"), "Dataverse knowledge search failed, often the connection"],
        [e("dataversestructured401-copilot-studio-dataverse-knowledge", "Search ran into an authentication issue"), "Dataverse refused the search (Dataverse401)"],
        [e("dataversestructured429-500-503-copilot-studio", "Dataverse is limiting requests right now"), "Dataverse throttled or failed (429, 500, 503)"]
      ),
      table(
        ["Enterprise knowledge error", "When you see it"],
        [e("copilot-studio-knowledge-configured-connection-no-longer-present", "The configured connection is no longer present"), "The connection was deleted, expired or lacks access"],
        [e("copilot-studio-knowledge-no-tables-found", "We couldn't find any tables"), "Adding Salesforce, ServiceNow, Zendesk or SQL tables"],
        [e("copilot-studio-servicenow-knowledge-hibernation-mode", "ServiceNow instance in hibernation mode"), "The ServiceNow instance is asleep"],
        [e("copilot-studio-knowledge-unable-to-connect-firewall-bad-gateway", "Unable to establish connection to the knowledge source"), "Firewall, gateway or network settings block it"]
      )
    ),
    section(
      "topics",
      "Design conversations with topics",
      table(
        ["Read", "When"],
        [g("copilot-studio-question-node-conditions", "Question nodes and conditions"), "Asking questions and branching on the answer"],
        [g("copilot-studio-entities-slot-filling", "Entities and slot filling"), "Capturing dates, IDs and choices"],
        [g("copilot-studio-variables-global-topic-scope", "Variables and scope"), "Sharing values between topics"],
        [g("copilot-studio-power-fx-formulas", "Power Fx in Copilot Studio"), "Writing conditions and formulas"],
        [g("copilot-studio-adaptive-cards-topics", "Adaptive Cards in topics"), "Showing forms and rich cards in chat"],
        [g("copilot-studio-system-topics", "System topics"), "Changing greetings, fallback, escalation and errors"]
      ),
      p("Patterns: " + pt("copilot-studio-validate-input-ismatch-question-node", "Validate input with IsMatch") + ", " + pt("copilot-studio-adaptive-card-form-save-dataverse", "Save an Adaptive Card form to Dataverse") + ", " + pt("copilot-studio-greet-signed-in-user-by-first-name", "Greet the user by first name") + "."),
      p("Errors: " + e("redirecttononexistentdialog-dialog-not-found-copilot-studio", "RedirectToNonExistentDialog") + ", " + e("infiniteloopinbotcontent-action-executed-more-than-times-copilot-studio", "InfiniteLoopInBotContent") + ", " + e("contenterror-copilot-studio-agent-content-error", "ContentError") + ".")
    ),
    section(
      "tools",
      "Let the agent take action with tools and flows",
      table(
        ["Read", "When"],
        [g("copilot-studio-generative-orchestration", "Generative orchestration"), "Understanding how the agent picks topics and tools"],
        [g("copilot-studio-tools-connectors", "Tools and connectors"), "Adding a connector action as a tool"],
        [g("copilot-studio-agent-call-power-automate-flow", "Run a flow from an agent"), "Building an agent flow"],
        [g("copilot-studio-ai-builder-prompts-reusable", "Reusable prompts"), "Turning a prompt into a tool"],
        [g("copilot-studio-mcp-server-tools", "MCP server tools"), "Connecting an MCP server"],
        [g("dataverse-mcp-server", "Dataverse MCP server"), "Letting agents read and write Dataverse through MCP"],
        [g("copilot-studio-computer-use", "Computer use"), "Automating a website or app with no API"],
        [g("copilot-studio-file-image-uploads", "File and image uploads"), "Letting users send the agent a file or picture"]
      ),
      p("Patterns: " + pt("copilot-studio-connector-tool-ai-and-fixed-inputs", "Fix some tool inputs and let AI fill the rest") + ", " + pt("copilot-studio-agent-flow-respond-first-then-continue", "Answer fast from an agent flow") + ", " + pt("copilot-studio-escalate-raise-ticket-agent-flow", "Raise a ticket from the Escalate topic") + "."),
      table(
        ["Tool call errors", "What went wrong"],
        [e("http400badrequest-http422unprocessableentity-copilot-studio-tool-call", "HTTP 400 or 422"), "The service rejected the inputs"],
        [e("http401unauthorized-invalidauthenticationtoken-copilot-studio-tool-call", "HTTP 401 or InvalidAuthenticationToken"), "The connection's sign-in failed"],
        [e("msaluiexception-copilot-studio-tool-call-sign-in-required", "MsalUiException"), "The user needs to sign in again"],
        [e("http403forbidden-copilot-studio-tool-call", "HTTP 403"), "The account has no access"],
        [e("http404notfound-copilot-studio-tool-call", "HTTP 404"), "The ID or URL points at nothing"],
        [e("http408requesttimeout-copilot-studio-tool-call-timed-out", "HTTP 408"), "The tool call timed out"],
        [e("http429toomanyrequests-copilot-studio-tool-call-throttled", "HTTP 429"), "The service is throttling"],
        [e("copilot-studio-tool-temporarily-unavailable-http500-502-503-504", "HTTP 500, 502, 503, 504"), "The service failed or is down"],
        [e("quotaexceeded-copilot-studio-tool-call-quota", "QuotaExceeded"), "A quota is used up"],
        [e("connectorrequestfailure-connector-returned-http-error-copilot-studio", "ConnectorRequestFailure"), "Any other connector HTTP error"]
      ),
      table(
        ["Agent flow errors", "What went wrong"],
        [e("flowactiontimedout-copilot-studio-flow-timed-out", "FlowActionTimedOut"), "The flow took more than 100 seconds"],
        [e("flowactionexception-no-output-received-from-flow-copilot-studio", "FlowActionException"), "The flow returned no output"],
        [e("flowactionbadrequest-copilot-studio-agent-flow-teams", "FlowActionBadRequest"), "The flow rejected the request"],
        [e("bindingkeynotfounderror-refresh-this-flow-copilot-studio", "BindingKeyNotFoundError"), "The flow's inputs changed"],
        [e("flowactioninsufficientcredits-copilot-studio-not-enough-copilot-credits", "FlowActionInsufficientCredits"), "Not enough Copilot Credits to run the flow"],
        [e("flowactionbadgateway-copilot-studio-agent-flow-502", "FlowActionBadGateway"), "The flow returned 502, usually a failed action inside it"],
        [e("flowmakerconnectionblocked-copilot-studio-maker-connection-not-allowed", "FlowMakerConnectionBlocked"), "An admin blocks maker connections in agent flows"]
      ),
      table(
        ["Prompt, connector and timeout errors", "What went wrong"],
        [e("aimodelactionbadrequest-copilot-studio-prompt-input-output-type", "AIModelActionBadRequest"), "A prompt's input is missing or its output type doesn't match"],
        [e("aimodelactionrequesttimeout-copilot-studio-prompt-timed-out", "AIModelActionRequestTimeout"), "A prompt took more than 100 seconds"],
        [e("connectoroperationnotfound-copilot-studio-operation-id-not-found", "ConnectorOperationNotFound"), "The connector operation was renamed or removed"],
        [e("connectorpowerfxerror-copilot-studio-power-fx-expression-failed", "ConnectorPowerFxError"), "A formula in a connector input failed"],
        [e("asyncresponsepayloadtoolarge-copilot-studio-connector-output-too-large", "AsyncResponsePayloadTooLarge"), "The connector returned too much data"],
        [e("executiontimeout-operationtimeout-copilot-studio-tool-call-timed-out", "ExecutionTimeout and OperationTimeout"), "The tool call took too long"]
      )
    ),
    section(
      "multi-agent",
      "Multi-agent and autonomous agents",
      table(
        ["Read", "When"],
        [g("copilot-studio-child-and-connected-agents", "Child and connected agents"), "Splitting work across agents"],
        [g("copilot-studio-autonomous-agents-event-triggers", "Autonomous agents and event triggers"), "Running an agent on a schedule or from an event"]
      ),
      p("Patterns: " + pt("copilot-studio-child-agent-inputs-outputs", "Pass context to a child agent") + ", " + pt("copilot-studio-autonomous-agent-daily-summary-recurrence", "Daily summary from an autonomous agent") + "."),
      p("Connected agent errors: " + e("connectedagentauthmismatch-copilot-studio-connected-agent-authentication", "authentication mismatch") + ", " + e("connectedagentbotnotfound-copilot-studio-connected-agent-not-found", "connected agent not found") + ", " + e("connectedagentbotnotpublished-copilot-studio-connected-agent-not-published", "connected agent not published") + ", " + e("connectedagentchainingnotsupported-copilot-studio-agent-chaining", "agent chaining detected") + ", " + e("connectedagentgptcomponentnotfound-copilot-studio-no-gpt-component", "no GPT component found") + "."),
      p("Agents in Power Apps: " + g("power-apps-mcp-server-tools", "Power Apps MCP server tools") + " and " + g("power-apps-agent-feed-model-driven-app", "agent feed in model-driven apps") + " let autonomous agents hand work to people inside an app.")
    ),
    section(
      "publish",
      "Publish to Teams, websites and the phone",
      table(
        ["Read", "When"],
        [g("copilot-studio-publish-agent-channels-sign-in", "Publish with the right sign-in"), "Choosing channels and authentication"],
        [g("power-pages-add-agent", "Add an agent to Power Pages"), "Putting the agent on a Power Pages site"],
        [g("copilot-studio-voice-phone-agents", "Voice and phone agents"), "Answering phone calls"],
        [g("copilot-studio-hand-off-to-person", "Hand off to a person"), "Escalating to a live agent"]
      ),
      p("Patterns: " + pt("copilot-studio-proactive-teams-message-from-flow", "Send a proactive Teams message as the agent") + "."),
      p("Errors: " + e("authenticationnotconfigured-bot-requires-sign-in-copilot-studio", "AuthenticationNotConfigured") + ", " + e("your-organization-has-prevented-this-agent-from-being-installed", "your organization has prevented this agent from being installed") + ", " + e("you-do-not-have-a-user-license-that-allows-you-to-publish-in-copilot-studio", "no licence to publish") + "."),
      p("Publishing and sign-in errors: " + e("aipluginoperationnotfound-latestpublishedversionnotfound-copilot-studio-republish", "AIPluginOperationNotFound and LatestPublishedVersionNotFound") + ", " + e("consentnotprovidedbyuser-copilot-studio-sso-consent", "ConsentNotProvidedByUser") + ", " + e("outgoingmessagesizetoobig-copilot-studio-message-too-large", "OutgoingMessageSizeTooBig") + "."),
      p("Voice errors: " + e("copilotnotresponsewithmessageback-voice-agent-no-response", "CopilotNotResponseWithMessageBack") + ", " + e("handoffinvalidsipheader-voice-agent-transfer-sip-header", "HandoffInvalidSipHeader") + ", " + e("copilot-studio-cant-turn-on-voice-optimize-for-voice", "can't turn on voice") + ", " + e("voice-agent-callers-hear-hold-music-or-silence-copilot-studio", "callers hear hold music or silence") + ".")
    ),
    section(
      "test",
      "Test, measure and speed up",
      table(
        ["Read", "When"],
        [g("copilot-studio-test-debug-agent", "Test and debug an agent"), "Using the test pane and activity map"],
        [g("copilot-studio-agent-evaluation-test-sets", "Test sets"), "Checking answer quality before every publish"],
        [g("copilot-studio-analytics-measure-agent", "Analytics"), "Measuring whether the agent helps"],
        [g("copilot-studio-application-insights-monitoring", "Application Insights"), "Logging and alerting on agent errors"],
        [g("why-is-my-copilot-studio-agent-slow", "Why is my agent slow?"), "Answers take too long"]
      ),
      p("Size and limit errors: " + e("contexttokenlimitexceeded-copilot-studio-maximum-context-length", "ContextTokenLimitExceeded") + ", " + e("toomuchdatatohandle-copilot-studio", "TooMuchDataToHandle") + ", " + e("openaimaxtokenlengthexceeded-copilot-studio-response-too-large", "response too large to handle") + ", " + e("conversationstatetoolarge-copilot-studio", "ConversationStateTooLarge") + ".")
    ),
    section(
      "govern",
      "Govern, license and move to production",
      table(
        ["Read", "When"],
        [g("copilot-studio-agent-governance-data-policies", "Governance and data policies"), "Controlling what agents can connect to"],
        [g("copilot-studio-agent-alm-solutions", "Agent ALM with solutions"), "Moving agents from dev to test to production"]
      ),
      p("Usage and capacity errors: " + e("openairatelimitreached-usage-limit-reached-copilot-studio", "usage limit reached") + ", " + e("enforcementmessage-agent-currently-unavailable-usage-limit-copilot-studio", "agent currently unavailable") + ", " + e("insufficientmcscredits-environment-does-not-have-sufficient-copilot-credits", "not enough Copilot Credits") + ", " + e("datalosspreventionviolation-requires-users-to-sign-in-copilot-studio", "DataLossPreventionViolation") + ".")
    ),
    section(
      "errors",
      "Fix an error you don't see here",
      p("Paste the message into the [error library](/errors#copilot-studio), which lists every Copilot Studio error page. If the agent gives no error at all, start with " + g("copilot-studio-agent-not-answering", "Why isn't my agent answering?") + "."),
      note("Agent users see only an error code. Makers see the full message and the failing node in the test pane, so reproduce the problem there before you change anything.")
    )
  ],
  faqs: [
    { question: "Where should I start learning Copilot Studio?", answer: "Follow the seven-step Copilot Studio learning path at /start/copilot-studio. It goes from a first agent in Teams to an agent in a solution, with a checkpoint at each step." },
    { question: "Where do I find the meaning of a Copilot Studio error code?", answer: "Test the agent in the test pane to see the full message, then look it up in the Copilot Studio section of the BuilderVault error library." }
  ],
  relatedTools: [],
  relatedPatterns: ["copilot-studio-connector-tool-ai-and-fixed-inputs", "copilot-studio-child-agent-inputs-outputs", "copilot-studio-autonomous-agent-daily-summary-recurrence"],
  relatedLinks: [
    { href: "/start/copilot-studio", label: "Learn Copilot Studio step by step" },
    { href: "/errors#copilot-studio", label: "Copilot Studio error pages" }
  ],
  sources: [learnDoc("microsoft-copilot-studio/fundamentals-what-is-copilot-studio", "What is Microsoft Copilot Studio?")]
};
