import { code, learnDoc, note, ol, p, section, table, ul, type Guide } from "./types";

// Checked on 2026-12-23 against Microsoft Learn (live pages; powerapps-docs is no longer readable on GitHub):
// - "Enable your app and custom tools in Microsoft Copilot" (model-driven-apps/enable-your-app-copilot, updated 2026-10-02)
// - "Add agents to your model-driven app" (model-driven-apps/add-agents-to-app, updated 2026-10-02)
// - "Supervise agents in model-driven apps with agent feed" (user/supervise-agents-with-agent-feed, updated 2026-04-07)
// - "Work with Power Apps MCP server" (model-driven-apps/power-apps-mcp-server, updated 2026-04-07)
// - "Add Microsoft Copilot for app users in canvas apps" (canvas-apps/microsoft-365-copilot-canvas-app, updated 2026-10-10),
//   "Use Microsoft Copilot in canvas apps" (user page, updated 2026-10-29), and the retirement notices on the Copilot control,
//   Copilot answer control and custom Copilot pages (no new apps from February 2, 2026)
// - "FAQ for apps in Microsoft Copilot Studio" (updated 2026-11-17), plus the code apps and plans articles.
// The agent feed pages name the review tool both log_for_review and request_review; the MCP server page's log_for_review is used.

const published = "2026-12-23";

const enableAppCopilotDoc = learnDoc("power-apps/maker/model-driven-apps/enable-your-app-copilot", "Enable your app and custom tools in Microsoft Copilot");
const addAgentsDoc = learnDoc("power-apps/maker/model-driven-apps/add-agents-to-app", "Add agents to your model-driven app");
const agentFeedDoc = learnDoc("power-apps/user/supervise-agents-with-agent-feed", "Supervise agents with agent feed");
const mcpServerDoc = learnDoc("power-apps/maker/model-driven-apps/power-apps-mcp-server", "Work with Power Apps MCP server");
const canvasCopilotDoc = learnDoc("power-apps/maker/canvas-apps/microsoft-365-copilot-canvas-app", "Add Microsoft Copilot for app users in canvas apps");
const canvasCopilotUserDoc = learnDoc("power-apps/user/use-microsoft-365-copilot-canvas-apps", "Use Microsoft Copilot in canvas apps");
const copilotControlDoc = learnDoc("power-apps/maker/canvas-apps/add-ai-copilot", "Add a Copilot control to a canvas app");
const copilotAnswerDoc = learnDoc("power-apps/maker/canvas-apps/copilot-answer-control-overview", "Use Copilot answer control for canvas apps");
const csAppsFaqDoc = learnDoc("microsoft-copilot-studio/faq-apps", "FAQ for apps in Microsoft Copilot Studio");
const codeAppsDoc = learnDoc("power-apps/developer/code-apps/overview", "Power Apps code apps overview");
const modelVsCanvasDoc = learnDoc("power-apps/maker/model-driven-apps/model-driven-app-overview", "What are model-driven apps in Power Apps?");

const agentFeedLink = { href: "/guides/power-apps-agent-feed-model-driven-app", label: "Supervise agents with agent feed" };
const mcpServerLink = { href: "/guides/power-apps-mcp-server-tools", label: "Power Apps MCP server tools" };
const appInCopilotLink = { href: "/guides/power-apps-model-driven-app-in-microsoft-365-copilot", label: "Put a model-driven app in Microsoft 365 Copilot" };
const canvasCopilotLink = { href: "/guides/power-apps-microsoft-copilot-canvas-apps", label: "Microsoft Copilot in canvas apps" };
const dataverseMcpLink = { href: "/guides/dataverse-mcp-server", label: "Dataverse MCP server" };
const csMcpLink = { href: "/guides/copilot-studio-mcp-server-tools", label: "MCP servers as Copilot Studio tools" };
const autonomousLink = { href: "/guides/copilot-studio-autonomous-agents-event-triggers", label: "Autonomous agents and event triggers" };
const firstModelDrivenLink = { href: "/guides/power-apps-build-first-model-driven-app", label: "Build your first model-driven app" };

const chooser: Guide = {
  slug: "power-apps-which-way-to-build-an-app",
  title: "Which way should I build this app? Canvas, model-driven, code app or Copilot Studio app",
  shortTitle: "Which way should I build this app?",
  description: "Compare every way to build a business app on Power Platform in 2026: canvas apps, model-driven apps, code apps, apps in Copilot Studio and Power Pages, with what each needs, who maintains it and where Plans and the retiring Vibe fit.",
  eyebrow: "Power Apps basics",
  keywords: ["canvas vs model-driven vs code app", "which Power Apps type", "Power Apps app types 2026", "code apps vs canvas apps", "Copilot Studio apps vs Power Apps", "Power Apps vibe replacement", "how to build a business app Power Platform"],
  published,
  updated: published,
  quickAnswer: "Pick by who will maintain it and what the data looks like. Canvas apps suit makers who want pixel control over screens on any data source. Model-driven apps suit Dataverse-heavy processes with many tables, security roles and forms. Code apps suit developers who want to write React or TypeScript and still get Power Platform hosting and governance. Apps in Copilot Studio (preview) are generated from a prompt and refined by conversation. Power Pages is for people outside your organisation. Plans can propose the mix for you. Power Apps Vibe is retiring at the end of 2026, so don't start new apps there.",
  sections: [
    section(
      "compare",
      "The options side by side",
      table(
        ["Option", "Built by", "Data", "Best for", "Status"],
        ["Canvas app", "Makers in Power Apps Studio with Power Fx", "Any connector: SharePoint, Dataverse, SQL, Excel and more", "Task apps, mobile apps, custom layouts", "Generally available"],
        ["Model-driven app", "Makers in the app designer", "Dataverse", "Process apps with many related tables, views, forms and roles", "Generally available"],
        ["Code app", "Developers in their own editor (React, TypeScript)", "Connectors and Dataverse through generated services", "Custom web UI with source control and npm", "See Microsoft's docs; uses the pa CLI"],
        ["App in Copilot Studio", "Anyone, by describing the app in a prompt", "Files, lists, tables and connections in the environment", "Quick productivity apps refined by conversation", "Preview, billed in Copilot Credits"],
        ["Power Pages site", "Makers in design studio", "Dataverse", "Portals for customers, partners or the public", "Generally available"]
      ),
      note("Power Apps Vibe isn't on the list: editing ended on November 30, 2026 and vibe apps can't be opened after December 31, 2026. See [the Vibe retirement guide](/guides/power-apps-vibe-retirement-migrate-app) if you have one.")
    ),
    section(
      "questions",
      "Five questions that decide it",
      ol(
        "**Who are the users?** People outside your organisation means Power Pages. Everyone else can use any of the others.",
        "**Where does the data live?** If it isn't in Dataverse and won't move there, rule out model-driven apps and Power Pages.",
        "**Who will fix it in a year?** If the answer is a maker, choose canvas or model-driven. Only choose a code app if developers will own it.",
        "**How many tables and roles?** Three or more related tables with role-based security points to model-driven. One or two lists with a custom screen points to canvas.",
        "**Does it need a designer-made look?** Canvas gives the most control without code. Code apps give total control with code."
      ),
      p("For the long-standing canvas-or-model-driven choice in more depth, see [model-driven vs canvas apps](/guides/model-driven-vs-canvas-apps).")
    ),
    section(
      "licences",
      "Licences at a glance",
      ul(
        "Canvas apps that use only standard connectors such as SharePoint run on most Microsoft 365 licences. Premium connectors and Dataverse need Power Apps Premium or a per-app licence.",
        "Model-driven apps use Dataverse, so users need a premium Power Apps licence.",
        "Code apps need Power Apps Premium for users, or pay-as-you-go, an App Pass, auto-claim or a qualifying Dynamics licence, and an admin has to turn on **Enable code apps**.",
        "Apps in Copilot Studio are billed in Copilot Credits.",
        "See [Power Apps licensing](/guides/power-apps-licensing-premium-per-app) for the full picture."
      )
    ),
    section(
      "plans",
      "Let a plan propose the mix",
      p("If you're not sure, describe the problem in a [Power Apps plan](/guides/power-apps-plans-create-a-plan). Its Solution Agent proposes which apps, flows and agents to build, and why. A plan often suggests more than one, for example a canvas app for employees on their phones and a model-driven app for the back office, sharing the same Dataverse tables.")
    ),
    section(
      "mix",
      "Mixing types is normal",
      ul(
        "A model-driven app can host canvas screens as [custom pages](/guides/model-driven-custom-pages).",
        "A canvas app and a model-driven app can share the same Dataverse tables and security roles.",
        "A Power Pages site and an internal model-driven app often work on the same data, from opposite sides.",
        "Any of them can call [cloud flows](/guides/call-power-automate-flow-from-power-apps) and work with Copilot Studio agents."
      )
    )
  ],
  faqs: [
    { question: "What's the difference between a canvas app and a code app?", answer: "A canvas app is built in Power Apps Studio with drag-and-drop controls and Power Fx. A code app is a web app you write in your own editor, for example in React and TypeScript, then publish to Power Platform with the Power Apps CLI." },
    { question: "Should I still build apps in Power Apps Vibe?", answer: "No. Vibe editing ended on November 30, 2026, and vibe apps can't be opened after December 31, 2026. Microsoft points makers to apps in Copilot Studio and Copilot Cowork, or to converting the app to a code app." },
    { question: "Are apps in Copilot Studio the same as Power Apps?", answer: "They're a separate, preview way to build apps by describing them in natural language inside Copilot Studio, billed in Copilot Credits. Canvas, model-driven and code apps are still built in Power Apps." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [{ href: "/guides/model-driven-vs-canvas-apps", label: "Model-driven vs canvas apps" }, { href: "/guides/power-apps-code-apps-getting-started", label: "Get started with code apps" }, { href: "/guides/power-apps-plans-create-a-plan", label: "Create a plan" }],
  sources: [modelVsCanvasDoc, codeAppsDoc, csAppsFaqDoc, learnDoc("power-apps/vibe/migrate-apps", "Migrate apps from Power Apps Vibe")]
};

const appInCopilot: Guide = {
  slug: "power-apps-model-driven-app-in-microsoft-365-copilot",
  title: "Put a model-driven app in Microsoft 365 Copilot with App MCP and custom tools",
  shortTitle: "Model-driven app in Microsoft 365 Copilot",
  description: "Turn a model-driven Power App into an agent in Microsoft 365 Copilot and Teams with App MCP: set it up, download the app package, upload it, add custom tools with their own UI, and debug what Copilot calls.",
  eyebrow: "Power Apps how-to",
  keywords: ["Power Apps App MCP", "model-driven app Microsoft 365 Copilot", "Set up MCP Power Apps", "Power Apps declarative agent package", "Power Apps custom tool Copilot", "MCP app widget Power Apps", "This feature has been disabled custom tool"],
  published,
  updated: published,
  quickAnswer: "Open the model-driven app in the app designer, select the App MCP icon, then Set up MCP. Save and publish the app, select Download app package, and upload the zip to Teams as a custom app or publish it through Microsoft 365 Agents in the admin center. Users can then ask Copilot about the app's tables, see results in an interactive grid, and create or edit records with forms inside Copilot. It's in preview, works only with model-driven apps, and both the maker and every user need a Microsoft 365 Copilot licence.",
  sections: [
    section(
      "before",
      "Before you start",
      ul(
        "A model-driven app. Canvas apps aren't supported.",
        "A Microsoft 365 Copilot licence for you and for every user.",
        "Permission to upload custom apps in Teams. If you don't see the upload option, a Teams or Microsoft 365 admin has to allow it.",
        "For custom tools, the **AI prompts** feature turned on for the environment. Without it, creating a tool fails with \"This feature has been disabled\"."
      ),
      note("This is a preview feature. Microsoft's article links the preview maker portal (make.preview.powerapps.com), so look there if you don't see App MCP in the normal portal.")
    ),
    section(
      "setup",
      "Set up the app in Copilot",
      ol(
        "In Power Apps, select the environment and open the model-driven app for editing.",
        "Select the **App MCP** icon in the left navigation, then **Set up MCP**. This is a one-time step.",
        "Select **Save**, then **Publish**.",
        "Select **Download app package**. The zip holds the declarative agent definition, built-in tools for records and data, and configuration.",
        "Upload the zip to Teams as a custom app for yourself, or publish it for a team or group through **Microsoft 365 Agents** in the Microsoft 365 admin center."
      ),
      p("Once it's installed, users can ask questions about the app's tables and get an interactive grid back, and use forms inside Copilot to create, view and edit records. Microsoft's example creates a record straight from an email.")
    ),
    section(
      "tools",
      "Add a custom tool",
      p("Custom tools give the agent a specific job, with an optional HTML interface that renders inside Copilot, which Microsoft calls an MCP app widget."),
      ol(
        "On the **App MCP** tab, under **Tools**, select **Create custom tool**.",
        "Give it a name and a description. Copilot uses the description to decide when to call it, so say exactly what it does.",
        "Write the output instructions. Output is JSON by default. Switch to text if the tool has no interface.",
        "Select **Test**, check the output, then **Next**.",
        "Optionally paste HTML for the tool's interface, then **Save**.",
        "Download the app package again and re-upload it. Users only get new tools from the new package."
      ),
      p("Give tool inputs clear names. In Microsoft's Sankey chart example the input is called SankeyDiagramVisualizationInputData, so the model can tell what to pass. Users can then refine the result by carrying on the conversation."),
      p("A widget can ask the host for a different display mode, such as full screen. The host may grant a different mode from the one asked for, so always read the mode from the result:"),
      code(`const result = await app.requestDisplayMode({ mode: 'fullscreen' });
// Use result.mode, not the mode you asked for
layoutFor(result.mode);`, "Widget JavaScript")
    ),
    section(
      "debug",
      "See what Copilot is calling",
      p("Send `-developer on` in Microsoft Copilot to show debug information, including which tools the agent invoked. Turn it off the same way when you're done."),
      note("Microsoft warns that you can edit the downloaded agent package, but changes can cause unexpected behaviour. Prefer changing the app and tools in Power Apps and downloading a fresh package.")
    )
  ],
  faqs: [
    { question: "Can I put a canvas app in Microsoft 365 Copilot with App MCP?", answer: "No. Microsoft says this is only available with model-driven apps. Canvas apps have their own in-app Copilot instead." },
    { question: "Why do I get 'This feature has been disabled' when creating a custom tool?", answer: "The AI prompts feature is turned off for the environment. An admin turns it on in the environment's feature settings in the Power Platform admin center." },
    { question: "Do users need a Copilot licence?", answer: "Yes. Microsoft lists a Microsoft 365 Copilot licence as a requirement for both the maker who deploys the agent and the end users." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [mcpServerLink, agentFeedLink, canvasCopilotLink, dataverseMcpLink, firstModelDrivenLink],
  sources: [enableAppCopilotDoc]
};

const agentFeed: Guide = {
  slug: "power-apps-agent-feed-model-driven-app",
  title: "Agent feed in model-driven apps: add agents and supervise their work",
  shortTitle: "Supervise agents with agent feed",
  description: "Add Copilot Studio agents to a model-driven app's agent feed, give users access, and understand what users see: Needs Attention and Completed tasks, the actions they can take, and the insights panel.",
  eyebrow: "Power Apps how-to",
  keywords: ["Power Apps agent feed", "model-driven app agent feed", "supervise agents Power Apps", "Add to feed Power Apps", "agent feed Needs Attention", "Agent Task table", "human in the loop Power Apps agent"],
  published,
  updated: published,
  quickAnswer: "The agent feed puts the work of autonomous agents inside a model-driven app, so people can review, help and approve. In the app designer's Agents tab, find the agent under Agent feed, select ..., then Add to feed, and save, publish and play the app. Only agents that use the Power Apps MCP server can appear (required since May 1, 2026). By default only System Administrators and System Customizers see the feed; give others organisation-level read and write on the Agent Hub and Agent Task tables. It's in preview and English only.",
  sections: [
    section(
      "what",
      "What the feed shows",
      table(
        ["Section", "What's in it", "What users can do"],
        ["Needs Attention", "Tasks waiting on a person: an agent asked for help, or prepared records for review", "**Complete** a help request, or **Accept and complete** or **Dismiss** prepared records"],
        ["Completed", "Tasks the agent finished and logged for review, and tasks people completed", "Read them. Logged tasks are for information only"]
      ),
      ul(
        "The feed sits at the top of the app's site map and opens in a side pane or full screen.",
        "Each task shows a title, a description with optional steps, the agent's name and icon, and a time. A task can link to a Dataverse record.",
        "Each section loads 20 tasks at a time, newest first, and you can filter by agent.",
        "An insights panel shows tasks completed by agents and by users over the last 7, 14 or 30 days."
      )
    ),
    section(
      "eligible",
      "Which agents can be added",
      p("Since May 1, 2026, the feed only supports agents that use the [Power Apps MCP server](/guides/power-apps-mcp-server-tools) to create tasks. In the app designer's properties pane, the agent's **Power Apps MCP Server** status must show **Connected**. If it doesn't, **Add to feed** is greyed out."),
      note("Supervision works only in model-driven apps, not canvas apps. Apps with another left pane, such as the Customer Service workspace app, don't support the feed yet.")
    ),
    section(
      "create",
      "Create a new agent for the feed",
      ol(
        "In Power Apps, select **Apps**, then **Edit** on the model-driven app.",
        "In the app designer, open the **Agents** tab and select **Create agent**. Copilot Studio opens in a new tab.",
        "Name and describe the agent, then under tools select **Add tool**, search for **Power Apps MCP Server** and select **Add and configure**.",
        "Change **Credentials to use** to **Maker-provided credentials**, so the agent can run from a trigger without a user signed in.",
        "Turn on the MCP tools the agent should use.",
        "Add a trigger, for example **When a row is added, modified, or deleted** on a Dataverse table, write the instructions, and publish."
      )
    ),
    section(
      "add",
      "Add an existing agent",
      ol(
        "In the app designer, open the **Agents** tab.",
        "Under the **Agent feed** dropdown, **In your environment** lists every agent in the environment.",
        "Select **...** next to the agent, then **Add to feed**.",
        "Save, publish and play the app to check it. The app designer's preview doesn't show the feed."
      ),
      p("To take an agent off, switch the dropdown to **In your feed**, select **...**, then **Remove from feed**. That doesn't delete the agent.")
    ),
    section(
      "access",
      "Give users access",
      p("Grant organisation-level read and write on these tables in a security role for the people who'll use the feed:"),
      code(`Agent Hub Goal (agenthubgoal)
Agent Hub Insight (agenthubinsight)
Agent Hub Metric (agenthubmetric)
Agent Task (agenttask)
Copilot (bot)`, "Tables"),
      note("Everyone who can read the Agent Task table sees every feed item. Microsoft says not to set agents up to log tasks meant for one specific person.")
    )
  ],
  faqs: [
    { question: "Why is Add to feed greyed out?", answer: "The agent isn't eligible. Since May 1, 2026 the agent feed only supports agents connected to the Power Apps MCP server. Add the Power Apps MCP Server tool to the agent in Copilot Studio and publish it." },
    { question: "Why can't my users see the agent feed?", answer: "By default only System Administrators and System Customizers can. Give other users organisation-level read and write on Agent Hub Goal, Agent Hub Insight, Agent Hub Metric, Agent Task and Copilot (bot)." },
    { question: "Can I use agent feed in a canvas app?", answer: "No. Agent supervision is only supported in model-driven apps." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [mcpServerLink, autonomousLink, appInCopilotLink],
  sources: [addAgentsDoc, agentFeedDoc, mcpServerDoc]
};

const mcpServer: Guide = {
  slug: "power-apps-mcp-server-tools",
  title: "Power Apps MCP server: let agents ask people for help, log work and prepare records",
  shortTitle: "Power Apps MCP server tools",
  description: "What the Power Apps MCP server gives a Copilot Studio agent: the log_for_review, request_assistance and invoke_data_entry tools, when to use each, how to add the server to an agent, and the limits of data entry.",
  eyebrow: "Power Apps how-to",
  keywords: ["Power Apps MCP server", "invoke_data_entry", "request_assistance", "log_for_review", "Power Apps MCP Copilot Studio", "agent human review Power Apps", "create Dataverse records from email agent"],
  published,
  updated: published,
  quickAnswer: "The Power Apps MCP server is a tool you add to a Copilot Studio agent so it can work with people through a model-driven app's agent feed. It has three tools: log_for_review records something the agent did for people to see, request_assistance creates a task for a person and makes the agent wait until it's done, and invoke_data_entry reads an email, message or document and prepares Dataverse records that a person reviews and saves. Add it in Copilot Studio with Add tool, search Power Apps MCP Server, Add and configure, then tell the agent in its instructions when to use each tool.",
  sections: [
    section(
      "tools",
      "The three tools",
      table(
        ["Tool", "What it does", "Where it shows", "Use it for"],
        ["log_for_review", "Logs a finished action for people to see", "Completed", "Actions the agent can take alone that are easy to undo"],
        ["request_assistance", "Asks a person to do something, and waits", "Needs Attention", "High-stakes decisions, exceptions, and anything the agent is stuck on"],
        ["invoke_data_entry", "Prepares one or more records from text, an email or a file", "Needs Attention", "Turning unstructured input into Dataverse rows, with a person approving"]
      ),
      p("A **request_assistance** call is asynchronous. The agent run shows **In progress** in Copilot Studio's activity tab, and picks up again when the person marks the task complete.")
    ),
    section(
      "add",
      "Add the server to an agent",
      ol(
        "Open the agent in Copilot Studio and select **Add tool**.",
        "Search for **Power Apps MCP Server** and select **Add and configure**.",
        "For an agent that runs from a trigger, set **Credentials to use** to **Maker-provided credentials**.",
        "Update the instructions so the agent knows when to call each tool.",
        "Save and publish, then [add the agent to the app's feed](/guides/power-apps-agent-feed-model-driven-app)."
      ),
      p("Example instructions in the spirit of Microsoft's guidance:"),
      code(`When a booking is over 10,000, don't confirm it yourself.
Use request_assistance to ask a manager to approve it, with a link to the booking.
When you confirm a booking under 10,000, use log_for_review to record what you did.
When an email contains a new order, use invoke_data_entry to prepare an Order record.`, "Agent instructions"),
      note("The Power Apps MCP server is only supported through Copilot Studio. To give an outside agent such as GitHub Copilot or Claude access to Dataverse data, use the [Dataverse MCP server](/guides/dataverse-mcp-server) instead.")
    ),
    section(
      "data-entry",
      "How invoke_data_entry works",
      ul(
        "It extracts values from emails, messages or documents and fills in a Dataverse form, then posts that as a feed task.",
        "Records are never created automatically. The person reviews the form, with the original input shown alongside, and saves.",
        "Supported files: .pdf, .xlsx, .docx, .jpeg, .jpg, .png, .gif and .bmp.",
        "It can fill single line of text (plain format), whole number and decimal columns.",
        "Refer to columns by their logical names in the instructions.",
        "The person reviewing needs permission to create records in the table."
      ),
      p("Corrections people make on the review screen help the data entry tool improve, according to Microsoft.")
    ),
    section(
      "limits",
      "Limits",
      ul(
        "Preview, and English only.",
        "Supported only through Copilot Studio agents.",
        "Feed tasks appear only in model-driven apps.",
        "Everyone with access to the Agent Task table can see every task."
      )
    )
  ],
  faqs: [
    { question: "Does invoke_data_entry create Dataverse records automatically?", answer: "No. It prepares the record as a feed task. A person reviews the populated form and saves it." },
    { question: "What's the difference between the Power Apps MCP server and the Dataverse MCP server?", answer: "The Power Apps MCP server adds human-in-the-loop tools for agents working through a model-driven app's agent feed, and is used from Copilot Studio. The Dataverse MCP server exposes Dataverse data and schema to agents, including clients outside Copilot Studio." },
    { question: "Which column types can invoke_data_entry fill in?", answer: "Single line of text with no special format, whole number and decimal columns." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [agentFeedLink, csMcpLink, dataverseMcpLink, autonomousLink],
  sources: [mcpServerDoc, addAgentsDoc]
};

const canvasCopilot: Guide = {
  slug: "power-apps-microsoft-copilot-canvas-apps",
  title: "Add Microsoft Copilot to a canvas app (and what replaced the Copilot control)",
  shortTitle: "Microsoft Copilot in canvas apps",
  description: "Let canvas app users ask questions about the app's Dataverse or SharePoint data with Microsoft Copilot, set it up at environment and app level, and understand why the Copilot control, Copilot answer control and custom Copilot can no longer be added.",
  eyebrow: "Power Apps how-to",
  keywords: ["Microsoft Copilot canvas app", "Power Apps canvas app Copilot", "Copilot control retired Power Apps", "Copilot answer control discontinued", "Copilot in canvas apps preview", "add Copilot to Power App", "canvas app chat with data"],
  published,
  updated: published,
  quickAnswer: "The current way to add Copilot to a canvas app is the Microsoft Copilot setting. An admin turns it on in the Power Platform admin center under Copilot > Settings > Power Apps > Chat Agent > Microsoft Copilot. Then, in the app's Settings > General, turn on Microsoft Copilot in canvas apps and publish. Users open it from the Copilot button and ask about the app's Dataverse or SharePoint data, read-only. Users need a Microsoft 365 Copilot licence. The older Copilot control, Copilot answer control and custom Copilot can't be added to new apps since February 2, 2026.",
  sections: [
    section(
      "which",
      "Which Copilot feature is which",
      table(
        ["Feature", "Status", "What to do"],
        ["Microsoft Copilot in canvas apps", "Preview, rolling out", "Use this for new apps"],
        ["Copilot control (Insert > Copilot)", "Can't be added to new apps since February 2, 2026", "Plan to move existing apps to Microsoft Copilot"],
        ["Copilot answer control", "Can't be added to new apps since February 2, 2026", "Plan to move existing apps to Microsoft Copilot"],
        ["Custom Copilot (App Copilot setting)", "Can't be added to new apps since February 2, 2026", "Plan to move existing apps to Microsoft Copilot"]
      ),
      p("Microsoft says apps that already use the old features keep working for a limited time but will eventually stop being supported, so treat them as technical debt.")
    ),
    section(
      "before",
      "Before you start",
      ul(
        "Users need a Microsoft 365 Copilot licence.",
        "The tenant must allow Dataverse data in Microsoft Copilot (a Copilot setting in the Microsoft 365 admin center).",
        "Dataverse search must be **Default** or **On** for the environment.",
        "Expect more Dataverse capacity use, because answers rely on Dataverse search indexes.",
        "It's rolling out by region, so it may not be in your environment yet. Microsoft's setup article uses the preview maker portal."
      )
    ),
    section(
      "admin",
      "Turn it on for the environment (admin)",
      ol(
        "Sign in to the Power Platform admin center.",
        "Go to **Copilot** > **Settings**. Under **Power Apps**, expand **Chat Agent** and choose **Microsoft Copilot**.",
        "Select an environment group or environment, then **Edit Setting**.",
        "Select **On**, then **Save**."
      )
    ),
    section(
      "maker",
      "Turn it on for the app (maker)",
      ol(
        "Open the canvas app for editing.",
        "Select **Settings** on the command bar, then **General**.",
        "Turn on **Microsoft Copilot in canvas apps (Preview)**.",
        "Select **Save**, then publish the app."
      ),
      p("Users open the pane with the **Copilot** button near the top right, use the suggested questions or type their own, and rate answers with thumbs up or down. They can also pick or @mention an agent, but once an agent is selected it only answers about the app's data if it's set up to.")
    ),
    section(
      "limits",
      "Limits",
      ul(
        "Read-only. Users can see matching data but not change it.",
        "An app can use Dataverse or SharePoint, not both.",
        "During preview, SharePoint answers only work in apps with a single SharePoint list.",
        "A SharePoint list connected through an environment variable isn't used.",
        "Not available in the Power Apps mobile app."
      ),
      note("If you need users to ask about data in the mobile app, or across several lists, consider a [Copilot Studio agent](/guides/copilot-studio-first-agent-topics-teams) published to Teams instead.")
    )
  ],
  faqs: [
    { question: "Can I still add the Copilot control to a canvas app?", answer: "No. Microsoft stopped allowing the Copilot control, the Copilot answer control and custom Copilot in new canvas apps from February 2, 2026. Use Microsoft Copilot in canvas apps instead." },
    { question: "Does Microsoft Copilot in canvas apps work with SharePoint?", answer: "Yes, for apps whose data is in SharePoint, but not mixed with Dataverse in the same app. During preview, only apps with a single SharePoint list return answers." },
    { question: "Can users edit data through Copilot in a canvas app?", answer: "No. It's read-only: users can view matching data but not change it." },
    { question: "Does it work in the Power Apps mobile app?", answer: "Not yet. Microsoft lists the mobile app as unsupported." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [appInCopilotLink, { href: "/guides/power-apps-dataverse-search-canvas-app", label: "Dataverse search in canvas apps" }, { href: "/guides/copilot-studio-licensing-copilot-credits", label: "Copilot licensing" }],
  sources: [canvasCopilotDoc, canvasCopilotUserDoc, copilotControlDoc, copilotAnswerDoc]
};

export const copilotInPowerAppsGuides: Guide[] = [chooser, appInCopilot, agentFeed, mcpServer, canvasCopilot];
