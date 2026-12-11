import { code, learnDoc, note, ol, p, section, table, ul, type Guide } from "./types";

// Checked on 2026-12-11 against Microsoft Learn: "Best practices for improving conversational agent performance"
// (updated 2026-07-10), "Speed up agent flow execution with express mode (preview)" (2026-05-29), "Prompts performance
// and execution" (2026-10-02), "Agent-level telemetry with Application Insights" and "Telemetry with Application
// Insights overview" (both 2026-08-19), "Application Insights telemetry with Microsoft Copilot Studio" (Dynamics 365
// guidance, 2024-11-19, used only for the GenerativeAnswers event and its fields), and the agent error codes article
// (FlowActionTimedOut, 100 seconds). Express mode's own two-minute limit is quoted separately from the 100 seconds an
// agent waits for a flow, because Microsoft documents both.

const published = "2026-12-11";
const mcs = (page: string, label: string) => learnDoc(`microsoft-copilot-studio/${page}`, label);

export const slowAgentGuide: Guide = {
  slug: "why-is-my-copilot-studio-agent-slow",
  title: "Why is my Copilot Studio agent slow? Find and fix slow replies",
  shortTitle: "Why is my Copilot Studio agent slow?",
  description: "Find out why a Copilot Studio agent takes a long time to reply and fix it: slow agent flows, express mode, prompt model choice and output length, generative orchestration, repeated calls, large SharePoint lists and rate limits.",
  eyebrow: "Copilot Studio how-to",
  keywords: [
    "Copilot Studio agent slow",
    "Copilot Studio slow response",
    "Copilot Studio latency",
    "speed up Copilot Studio agent",
    "Copilot Studio agent flow slow",
    "agent flow express mode",
    "Copilot Studio prompt slow"
  ],
  published,
  updated: published,
  quickAnswer: "Open the activity map in the test pane and look at the timing on each step to see what's slow. Most slow agents are waiting on an agent flow, a prompt, or several calls in a row. Put the Respond to the agent action as early as possible in flows, return less data, and try express mode for logic-heavy flows. For prompts, start with the Basic model and cap the length of the output, which Microsoft calls the largest single factor in response time. Cache results in variables instead of calling the same flow twice, and expect generative orchestration to add some time in exchange for handling more kinds of question.",
  sections: [
    section(
      "measure",
      "Find where the time goes",
      p("Don't guess. In the test pane, open the **activity map** for a slow message. Each step, whether a topic, tool, flow, knowledge search or connected agent, shows its own timing, so the slow step is usually obvious."),
      ul(
        "For a flow, open its run history in Power Automate and look at which action took the time.",
        "For real users' conversations, the agent's **Activity** page shows sessions from Teams and other channels with the same map.",
        "To see latency across many conversations, connect [Application Insights](/guides/copilot-studio-application-insights-monitoring). Its Copilot Studio dashboard (preview) shows latency alongside conversations and errors."
      ),
      p("If the test pane shows the greeting and then nothing at all, that's not slowness. It's usually a firewall holding back the test chat connection. See [the test pane goes silent](/guides/copilot-studio-agent-not-answering#silent).")
    ),
    section(
      "flows",
      "Slow agent flows",
      p("An agent waits up to 100 seconds for an agent flow to respond, then fails with [FlowActionTimedOut](/errors/flowactiontimedout-copilot-studio-flow-timed-out). Well before that, a flow that takes 20 seconds already feels broken in a chat."),
      ol(
        "Move **Respond to the agent** directly after the actions that produce the answer. Anything after it, such as logging or sending an email, still runs but the user doesn't wait for it.",
        "Filter at the source and return only the columns the agent needs. A Get items or List rows without a filter is the most common slow step.",
        "Replace loops with Select and Filter array where you can. Our guide to [slow flows](/guides/why-is-my-power-automate-flow-slow) covers this in depth.",
        "Where a flow only calls one connector, call the connector as a tool directly or use the **Send HTTP request** node instead. Microsoft notes cloud flows add latency."
      ),
      p("**Express mode (preview)** can make logic-heavy agent flows run faster. Turn it on from the flow's **Details** > **Edit** > **Express mode**, or from the trigger card. It needs the **When an agent calls a flow** trigger, a response action, a Copilot Studio plan on the flow, and an environment on Power Automate's new infrastructure. It has tight limits:"),
      table(
        ["Limit", "Express mode"],
        ["Run time", "Must finish within two minutes"],
        ["Actions per run", "100, and each loop iteration counts"],
        ["Apply to each / Do until", "100 items / 100 iterations"],
        ["Variable content", "1,024 characters"],
        ["Connector response", "64 KB per action"],
        ["Not supported", "Delay and webhook actions"]
      ),
      note("Express mode is in preview, and Microsoft says preview features aren't meant for production use. It suits flows that do a lot of logic on small data, not flows that read thousands of rows.")
    ),
    section(
      "prompts",
      "Slow prompts and AI tools",
      p("Prompts are limited to 100 seconds, and their speed depends mostly on the model and how much they write."),
      table(
        ["Lever", "What Microsoft recommends"],
        ["Model", "Start with Basic, move to Standard if needed, and keep Premium for tasks that need it. More advanced models take longer"],
        ["Output length", "The largest single factor in response time and cost. Ask for a limit, such as \"Summarize in 50 words\", and keep JSON outputs small"],
        ["Input size", "Remove repeated instructions, convert HTML to text first, and send only the latest email in a thread"],
        ["Documents", "Extract the text once and reuse it, or process long documents page by page"],
        ["Data", "When a prompt reads Dataverse, retrieve only the fields it needs and filter the rows"]
      ),
      p("Large tool outputs aren't trimmed automatically before they reach the model, so a tool that returns a big JSON payload slows every step after it. Return less from the tool. More on prompts in [reusable prompts](/guides/copilot-studio-ai-builder-prompts-reusable).")
    ),
    section(
      "orchestration",
      "Generative orchestration and repeated calls",
      ul(
        "Generative orchestration handles a wider range of questions than classic trigger phrases, but Microsoft says it can add latency, because the planner may take several rounds before it answers. For a narrow, high-volume task, a classic topic can be quicker.",
        "Clear, distinct descriptions help the planner choose in fewer steps. Vague descriptions lead to wrong picks that you then pay for twice. See [generative orchestration](/guides/copilot-studio-generative-orchestration).",
        "Store what a flow or API returns in a variable and reuse it, rather than calling it again later in the conversation.",
        "Arrange calls so the user doesn't sit through several in a row. If a slow call is unavoidable, send a short message first so the user knows the agent is working."
      )
    ),
    section(
      "knowledge",
      "Slow knowledge answers",
      ul(
        "SharePoint lists with more than 35,000 rows answer more slowly and less accurately. Split them, or point the agent at a smaller, focused list.",
        "With more than 25 knowledge sources, the agent filters them by description before it searches, so give each one a specific description.",
        "A generative answers node inside a topic searches its own sources before the agent's. Keep node sources to what the topic needs."
      ),
      p("The [knowledge sources guide](/guides/copilot-studio-knowledge-sources) has the limits for each source type.")
    ),
    section(
      "load",
      "Slow only when it's busy",
      p("If the agent is fast in testing and slow or failing at busy times, it may be hitting quotas. Requests per minute are limited per environment, and Power Platform request limits apply to the flows it calls. When a limit is reached, users see [a usage limit error](/errors/openairatelimitreached-usage-limit-reached-copilot-studio) rather than a slow reply."),
      ul(
        "Plan for peak traffic, not the monthly average, before a launch.",
        "Check the flows the agent calls for throttling in their run history.",
        "Microsoft doesn't recommend flows as the main integration for high-volume, latency-sensitive phone (IVR) agents."
      )
    )
  ],
  faqs: [
    {
      question: "How long will a Copilot Studio agent wait for a flow?",
      answer: "100 seconds. After that the conversation fails with FlowActionTimedOut, though the flow may still finish in Power Automate."
    },
    {
      question: "What is express mode for agent flows?",
      answer: "A preview setting that runs agent flows faster. It needs the When an agent calls a flow trigger and a response action, must finish within two minutes, and allows at most 100 actions per run, with no Delay or webhook actions."
    },
    {
      question: "Which prompt model is fastest?",
      answer: "Microsoft says more advanced models generally take longer, and recommends starting with the Basic model. Limiting the length of the output has the biggest effect on speed."
    },
    {
      question: "Is generative orchestration slower than classic?",
      answer: "It can be. Microsoft says generative orchestration handles a wider range of inputs but can add latency, because it plans which topics and tools to use."
    }
  ],
  relatedTools: [],
  relatedPatterns: ["copilot-studio-agent-flow-respond-first-then-continue"],
  relatedLinks: [
    { href: "/guides/copilot-studio-agent-call-power-automate-flow", label: "Call a flow from a Copilot Studio agent" },
    { href: "/guides/copilot-studio-test-debug-agent", label: "Test and debug a Copilot Studio agent" },
    { href: "/guides/copilot-studio-agent-not-answering", label: "Why isn't my Copilot Studio agent answering?" }
  ],
  sources: [
    mcs("guidance/conversational-agents-performance-improvement", "Best practices for improving conversational agent performance"),
    mcs("agent-flow-express-mode", "Speed up agent flow execution with express mode (preview)"),
    mcs("prompts-performance-execution", "Prompts performance and execution"),
    learnDoc("troubleshoot/power-platform/copilot-studio/authoring/error-codes", "Resolve Microsoft Copilot Studio agent error codes")
  ]
};

export const appInsightsGuide: Guide = {
  slug: "copilot-studio-application-insights-monitoring",
  title: "Monitor a Copilot Studio agent with Application Insights",
  shortTitle: "Copilot Studio and Application Insights",
  description: "Send a Copilot Studio agent's telemetry to Azure Application Insights: connect it, choose what to log, keep test traffic out of your numbers, and use ready-made KQL queries for users, errors and answers blocked by content moderation.",
  eyebrow: "Copilot Studio how-to",
  keywords: [
    "Copilot Studio Application Insights",
    "Copilot Studio telemetry",
    "Copilot Studio KQL",
    "Copilot Studio monitoring",
    "Copilot Studio connection string",
    "Copilot Studio dashboard workbook"
  ],
  published,
  updated: published,
  quickAnswer: "Create an Application Insights resource in Azure and copy its connection string. In Copilot Studio, open the agent's Settings, select Advanced, and paste the connection string in the Application Insights section. Turn on the logging options you need, then publish. Events appear in the customEvents table, including from the test pane, so filter on designMode to leave test conversations out. Application Insights is the only place you can see answers that content moderation blocked without telling the user.",
  sections: [
    section(
      "why",
      "What it gives you that analytics doesn't",
      p("Copilot Studio's built-in [analytics](/guides/copilot-studio-analytics-measure-agent) answer how the agent is doing overall. Application Insights gives you the raw events, so you can ask your own questions with KQL, keep data on your own retention, alert on errors and join it with telemetry from your other systems."),
      ul(
        "Find answers that content moderation filtered. Users see no error for these, and analytics don't show them.",
        "Count error codes users actually saw, by day and by topic.",
        "Follow one conversation end to end by its conversation ID.",
        "Build a dashboard or alert in Azure without exporting anything."
      )
    ),
    section(
      "before",
      "Before you start",
      table(
        ["You need", "Why"],
        ["An Azure subscription", "Application Insights is an Azure resource"],
        ["An Application Insights resource", "Create one in the Azure portal, ideally one per agent or per environment"],
        ["Edit access to the agent", "Agent-level telemetry is set on the agent"],
        ["Reader on the Application Insights resource", "For anyone who should see the data or the dashboard"]
      ),
      p("Agent-level telemetry works with agents on the standard harness. Microsoft also offers environment-level telemetry (preview), set once per environment by an admin, which records traces rather than events."),
      note("An admin can block the Application Insights in Copilot Studio connector for an environment with a Power Platform data policy. If you can't connect, check with your admin.")
    ),
    section(
      "connect",
      "Connect the agent",
      ol(
        "In the Azure portal, open your Application Insights resource and copy its **Connection string** from the Overview page.",
        "In Copilot Studio, open the agent and go to **Settings** > **Advanced**.",
        "In the **Application Insights** section, paste the connection string.",
        "Choose the logging options below, save, and publish the agent."
      ),
      table(
        ["Option", "What it adds", "Turn on when"],
        ["**Enable logging**", "Incoming and outgoing messages and events", "Almost always"],
        ["**Log conversation details**", "User ID, user name and message text", "You need to read what users asked and you're allowed to store it"],
        ["**Log sensitive Activity properties**", "Values of certain sensitive properties on messages and events", "Only with a clear reason and your privacy team's agreement"],
        ["**Node execution events**", "An event each time a node in a topic runs", "You're debugging topic flow, or want step-level data"]
      ),
      note("Message text can contain personal data. Decide who can read the Application Insights resource and how long it keeps data before you turn on conversation details.")
    ),
    section(
      "data",
      "What gets logged",
      p("Agent-level telemetry lands in the **customEvents** table. Useful fields in customDimensions:"),
      table(
        ["Field", "Holds"],
        ["type", "message, conversationUpdate, event or invoke"],
        ["channelId", "Where the conversation happened, such as msteams, webchat, directline or emulator"],
        ["text", "The message text, when conversation details are logged"],
        ["fromId, fromName", "Who sent the activity"],
        ["locale", "The user's language, such as en-us"],
        ["designMode", "True when the conversation was in the Copilot Studio test pane"]
      ),
      p("Event names include **BotMessageSend** for the agent's replies and **GenerativeAnswers** for knowledge answers, which carries a Result field you can use to find filtered answers. Check the names in your own data, because Microsoft's examples spell some of them differently.")
    ),
    section(
      "queries",
      "Queries to start with",
      p("Run these under **Logs** in the Application Insights resource. Test pane conversations are logged too, so most queries should leave them out:"),
      code(`customEvents
| extend isDesignMode = tostring(customDimensions['designMode'])
| where isDesignMode == "False"`, "Leave out test pane conversations"),
      code(`let queryStartDate = ago(14d);
customEvents
| where timestamp > queryStartDate
| summarize users = dcount(user_Id) by bin(timestamp, 1d)
| render timechart`, "Distinct users per day"),
      code(`customEvents
| where name == "BotMessageSend"
| extend text = tostring(customDimensions['text'])
| where text contains "Error code:"
| extend errorCode = trim(" ", extract(@"Error code:\\s*([A-Za-z0-9]+)", 1, text))
| summarize count() by errorCode
| order by count_ desc`, "Error codes users saw"),
      code(`customEvents
| where name == "GenerativeAnswers"
| extend cd = todynamic(customDimensions)
| extend result = tostring(cd.Result), conversationId = tostring(cd.conversationId), topic = tostring(cd.TopicName)
| where result contains "Filtered"
| project timestamp, conversationId, topic, result
| order by timestamp desc`, "Answers blocked by content moderation"),
      p("User counts are only reliable when the agent signs users in, because anonymous users don't keep the same ID. The error codes query needs Log conversation details on, since it reads the message text. Look up any code you find in the [Copilot Studio error library](/errors#copilot-studio).")
    ),
    section(
      "dashboard",
      "The Copilot Studio dashboard",
      p("Microsoft provides a ready-made workbook (preview). In the Application Insights resource, go to **Monitoring** > **Workbooks** and open **Copilot Studio Dashboard** from the gallery. It shows total conversations, latency, exceptions, tool usage and topic analytics, and you can edit, save and share it like any workbook."),
      p("Use its latency view alongside [why is my agent slow](/guides/why-is-my-copilot-studio-agent-slow) to find the steps worth fixing first.")
    )
  ],
  faqs: [
    {
      question: "Where do I add Application Insights to a Copilot Studio agent?",
      answer: "Open the agent's Settings, select Advanced, and paste your Application Insights connection string in the Application Insights section. Then choose the logging options and publish."
    },
    {
      question: "Does Application Insights log test pane conversations?",
      answer: "Yes. Test pane conversations have designMode set to True in customDimensions, so filter on designMode == \"False\" to see only real users."
    },
    {
      question: "Do I need an Azure subscription?",
      answer: "Yes. Application Insights is an Azure resource, so you need a subscription to create it, and people who view the data need at least the Reader role on it."
    },
    {
      question: "How do I see answers blocked by content moderation?",
      answer: "Query customEvents for the GenerativeAnswers event where the Result field contains Filtered. Users get no error when this happens, so Application Insights is the place to find it."
    }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/copilot-studio-analytics-measure-agent", label: "Measure an agent with analytics" },
    { href: "/guides/copilot-studio-agent-not-answering", label: "Why isn't my Copilot Studio agent answering?" },
    { href: "/guides/copilot-studio-test-debug-agent", label: "Test and debug a Copilot Studio agent" }
  ],
  sources: [
    mcs("advanced-bot-framework-composer-capture-telemetry", "Agent-level telemetry with Application Insights"),
    mcs("telemetry-overview", "Telemetry with Application Insights overview"),
    learnDoc("dynamics365/guidance/resources/copilot-studio-appinsights", "Application Insights telemetry with Microsoft Copilot Studio")
  ]
};

export const agentSpeedTelemetryGuides: Guide[] = [slowAgentGuide, appInsightsGuide];
