import { code, learnDoc, note, ol, p, section, table, ul, type Guide } from "./types";

// Copilot Studio depth guides (batch 5).
// Checked on 2026-12-02 against the Copilot Studio docs: variables overview, global variables, multilingual agents,
// Ask a question node, conditions, Create generative answers node, use connectors as tools, add tools to agents,
// computer use, configure where computer use runs, data policies for agents, and security and governance.

const published = "2026-12-02";
const eyebrow = "Copilot Studio how-to";
const mcs = (page: string, label: string) => learnDoc(`microsoft-copilot-studio/${page}`, label);

const powerFxLink = { href: "/guides/copilot-studio-power-fx-formulas", label: "Power Fx in Copilot Studio" };
const orchestrationLink = { href: "/guides/copilot-studio-generative-orchestration", label: "Generative orchestration" };
const knowledgeLink = { href: "/guides/copilot-studio-knowledge-sources", label: "Knowledge sources" };
const publishLink = { href: "/guides/copilot-studio-publish-agent-channels-sign-in", label: "Publish an agent with sign-in" };

export const variablesGuide: Guide = {
  slug: "copilot-studio-variables-global-topic-scope",
  title: "Copilot Studio variables: topic, global, system and environment",
  shortTitle: "Variables in Copilot Studio",
  description: "Which variable scope to use in a Copilot Studio agent, how to make a variable global, how to set one from the website or app that hosts the agent, and the system variables worth knowing.",
  eyebrow,
  keywords: ["Copilot Studio global variable", "Copilot Studio topic variable", "System.User.DisplayName", "external sources can set values", "Copilot Studio variable scope", "Clear variable values"],
  published,
  updated: published,
  quickAnswer: "Topic variables are the default and only exist in the topic that created them. To share a value across topics, open the variable's properties and choose Global (any topic can access), which adds the Global. prefix. Globals last until the conversation ends or a Clear variable values node resets them. System variables such as System.User.DisplayName are read-only facts about the user and conversation. Environment variables come from the solution and are read-only in the agent.",
  sections: [
    section(
      "scopes",
      "The four scopes",
      table(
        ["Scope", "Where it comes from", "Lives for", "Use it for"],
          ["Topic", "Topic. prefix, created in a node", "The topic that created it", "Answers to questions inside one topic"],
          ["Global", "Global. prefix, set to global", "The whole conversation", "Facts you need in several topics, such as the user's order number"],
          ["System", "System. prefix, built in", "Set by Copilot Studio", "User name, email, language, channel, conversation ID"],
          ["Environment", "Solution environment variables", "The environment, read-only", "URLs and IDs that change between dev, test and production"]
      ),
      p("A variable's type (String, Number, Boolean, Table, Record, DateTime, Choice) is fixed the first time it gets a value. Global variable names must be unique across all topics.")
    ),
    section(
      "global",
      "Make a variable global",
      ol(
        "Select the variable in a node, for example the one a Question node saves to.",
        "In the **Variable properties** panel, under Usage, choose **Global (any topic can access)**.",
        "Use it anywhere else as `Global.OrderNumber`."
      ),
      note("If you delete a global variable that other topics use, those references show as unknown and the topics can stop working. Search for the name before deleting it.")
    ),
    section(
      "external",
      "Let the host page set a value",
      p("To pass a value in from the website, app or Omnichannel conversation that hosts the agent:"),
      ol(
        "Create a topic such as **Set context variables** with a **Set variable value** node.",
        "Make the variable global and tick **External sources can set values**.",
        "Optionally use **Get value from this node if empty** so the topic supplies a default."
      ),
      p("When you embed the agent, pass the value as a query-string parameter named after the variable without the `Global.` prefix. Names are not case-sensitive. A value the agent sets itself in a node overrides the one passed in.")
    ),
    section(
      "system",
      "System variables you'll use most",
      code(`System.User.DisplayName   // signed-in user's name
System.User.Email
System.User.IsLoggedIn
System.User.Language      // set this to switch language mid-conversation
System.Activity.Text      // what the user just typed
System.Activity.Channel
System.Conversation.Id`, "Common system variables"),
      p("Some system variables are hidden in the picker. You can still read them in a Power Fx formula.")
    ),
    section(
      "reset",
      "Reset values",
      p("The **Clear variable values** node resets global variables. The built-in Reset Conversation system topic uses it, and it runs when the user says something like \"Start over\".")
    )
  ],
  faqs: [
    { question: "Why is my global variable empty in another topic?", answer: "The topic that sets it hasn't run yet in this conversation, or it was cleared by Reset Conversation. Check the order the topics run in with the test panel." },
    { question: "Can I change an environment variable from the agent?", answer: "No. Environment variables are read-only in Copilot Studio. An admin changes them in the solution, and the agent needs republishing, except for secret-type variables, which are read at run time." },
    { question: "Do variables persist between conversations?", answer: "No. Global variables last until the conversation ends. Store anything you need later in Dataverse or another data source." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [powerFxLink, { href: "/guides/copilot-studio-question-node-conditions", label: "Question nodes and conditions" }, { href: "/guides/copilot-studio-system-topics", label: "System topics" }],
  sources: [mcs("authoring-variables-about", "Work with variables"), mcs("authoring-variables-bot", "Global variables")]
};

export const multilingualGuide: Guide = {
  slug: "copilot-studio-multilingual-agents",
  title: "Build a multilingual agent in Copilot Studio",
  shortTitle: "Multilingual agents",
  description: "Add secondary languages to a Copilot Studio agent, translate topics with JSON or ResX localization files, switch language mid-conversation with System.User.Language, and test each language.",
  eyebrow,
  keywords: ["Copilot Studio multilingual", "Copilot Studio add language", "System.User.Language", "Copilot Studio localization file", "Copilot Studio translation ResX"],
  published,
  updated: published,
  quickAnswer: "Choose the primary language when you create the agent, because it can't be changed later. Add more languages on Settings > Languages > Add language. The agent picks the language that matches the user's browser or client when the conversation starts, and falls back to the primary language. Translate topic messages by downloading a JSON or ResX localization file for each language, translating it, and uploading it. To switch language mid-conversation, set System.User.Language.",
  sections: [
    section(
      "add",
      "Add a language",
      ol(
        "Open the agent and go to **Settings** > **Languages**.",
        "Select **Add language**, pick one or more languages, then **Add**.",
        "Publish the agent so the new languages are available."
      ),
      note("Classic chatbots support only one language. Use a current agent for multilingual work.")
    ),
    section(
      "translate",
      "Translate topics",
      ol(
        "On the Languages page, select **Upload** next to the secondary language.",
        "In **Update localizations**, download the file as JSON or ResX.",
        "Translate the strings, then **Browse** to upload the file."
      ),
      p("When you change a message in the primary language later, it isn't translated for you. Download, update and upload the secondary files again."),
      p("Messages written by generative orchestration are produced in the user's language automatically. Messages you wrote in topics need your translations.")
    ),
    section(
      "switch",
      "Choose or switch the language",
      ul(
        "At the start of a session the agent matches the client or browser language. Unsupported languages fall back to the primary one.",
        "To switch mid-conversation, ask the user with a Question node and set `System.User.Language` to their choice right after it.",
        "With generative orchestration on, you can detect the language from each message with an **A message is received** trigger and a prompt."
      )
    ),
    section(
      "gotchas",
      "Gotchas",
      ul(
        "Adaptive Card text that mixes static words and variables isn't included in localization files. In the code editor, change the node's `kind: SetVariable` to `kind: SetTextVariable` so it is.",
        "Publishing fails with SynonymsNotUnique when two synonyms repeat or a synonym equals a display name. Make them unique in each language.",
        "In the test panel, use the three dots to pick a test language. The canvas stays in the primary language and you can't save until you switch back."
      )
    )
  ],
  faqs: [
    { question: "Can I change the primary language?", answer: "No. Create a new agent in the right primary language, or keep the current one and add the language you need as a secondary language." },
    { question: "Do knowledge answers work in other languages?", answer: "Generated answers are written in the user's language. Check quality with your real sources, because answers depend on what the documents contain." },
    { question: "Why is the agent answering in English for a French user?", answer: "French isn't added as a language, the browser reports another language, or System.User.Language was set elsewhere. Check Settings > Languages and the variable in the test panel." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [{ href: "/guides/copilot-studio-variables-global-topic-scope", label: "Variables in Copilot Studio" }, orchestrationLink, { href: "/guides/copilot-studio-adaptive-cards-topics", label: "Adaptive Cards in topics" }],
  sources: [mcs("multilingual", "Configure and create multilingual agents")]
};

export const questionConditionsGuide: Guide = {
  slug: "copilot-studio-question-node-conditions",
  title: "Copilot Studio Question node and conditions: ask, validate and branch",
  shortTitle: "Question nodes and conditions",
  description: "Ask the user something in a Copilot Studio topic, validate the answer, control reprompts and interruptions, and branch on the result with conditions or a Power Fx formula.",
  eyebrow,
  keywords: ["Copilot Studio Ask a question", "Copilot Studio condition node", "Copilot Studio reprompt", "Copilot Studio multiple choice", "All other conditions", "Copilot Studio entity validation"],
  published,
  updated: published,
  quickAnswer: "Add an Ask a question node, choose what to Identify (an entity such as Number or Email, or Multiple choice options), and the answer is saved to a topic variable. In the node's Properties you set reprompts (up to 2 by default), extra validation with a Power Fx condition, what happens if nothing valid is found, and whether the user can jump to another topic. Then add a Condition node: branches are checked left to right, the first true one runs, and All other conditions catches the rest.",
  sections: [
    section(
      "ask",
      "Ask a question",
      ol(
        "Select **Add node** (+) > **Ask a question** and type the question.",
        "Under **Identify**, pick an entity, or **Multiple choice options** and add the **Options for user**.",
        "Rename the variable under **Save user response as** to something meaningful."
      ),
      p("For multiple choice, Copilot Studio adds one condition branch per option automatically.")
    ),
    section(
      "behavior",
      "Question behavior settings",
      table(
        ["Setting", "Options"],
          ["Skip behavior", "Allow question to be skipped (if the variable already has a value), or Ask every time"],
          ["How many reprompts", "Repeat up to 2 times (default), Repeat once, Don't repeat"],
          ["Additional entity validation", "A Power Fx condition such as Topic.Quantity < 10, plus the message to show when it fails"],
          ["Action if no entity found", "Escalate (default), set a default value, set the variable to empty, or redirect to a topic"],
          ["Interruptions", "Allow switching to another topic, or only to selected topics"]
      ),
      p("Turn on **Include metadata** to save the answer as a record with `.Value`, `.Literal` and `.ConfidenceScore`.")
    ),
    section(
      "conditions",
      "Branch with conditions",
      ul(
        "**Add a condition** creates a Condition branch and an **All other conditions** branch, which always stays on the right.",
        "The operators depend on the type: **is equal to** for all types, **is greater than** for numbers, plus **is Blank** and **is not Blank**.",
        "Combine checks with **New condition** using And or Or.",
        "Branches are evaluated left to right, and only the first true one runs."
      ),
      code(`// Condition node > ... > Change to formula
And(
    Topic.Quantity >= 1,
    Topic.Quantity <= 50,
    !IsBlank(Global.CustomerId)
)`, "Power Fx condition (must return true or false)")
    )
  ],
  faqs: [
    { question: "Why does the agent skip my question?", answer: "Skip behavior is Allow question to be skipped and the variable already has a value, often from an entity found in the user's first message. Choose Ask every time if you always want the question." },
    { question: "How do I stop the agent leaving my topic mid-question?", answer: "In Interruptions, turn off Allow switching to another topic, or allow only selected topics." },
    { question: "Why is my condition branch never chosen?", answer: "An earlier branch is also true, and only the first true branch runs. Reorder the branches or make the conditions exclusive." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [{ href: "/guides/copilot-studio-entities-slot-filling", label: "Entities and slot filling" }, powerFxLink, { href: "/guides/copilot-studio-variables-global-topic-scope", label: "Variables in Copilot Studio" }],
  sources: [mcs("authoring-ask-a-question", "Use a Question node"), mcs("authoring-using-conditions", "Add conditions to topics")]
};

export const generativeAnswersNodeGuide: Guide = {
  slug: "copilot-studio-generative-answers-node",
  title: "Copilot Studio generative answers node: topic-level sources and custom output",
  shortTitle: "Generative answers node",
  description: "Use the Create generative answers node inside a topic to answer from specific sources, from your own data in a variable, or with a customized reply such as an Adaptive Card, and set content moderation.",
  eyebrow,
  keywords: ["Create generative answers node", "Copilot Studio generative answers topic", "Search only selected sources", "Copilot Studio custom data", "Copilot Studio content moderation"],
  published,
  updated: published,
  quickAnswer: "Add the node from Add node > Advanced > Generative answers and set its input to System.Activity.Text. Sources added to the node are searched before the agent's own knowledge. Turn on Search only selected sources to stop it falling back to other knowledge. To format the answer yourself, clear Send a message under Advanced, save the answer to a variable and show it in a message or Adaptive Card. Content moderation runs from Low to High and defaults to High.",
  sections: [
    section(
      "when",
      "When to use the node",
      p("Agent-level knowledge (Overview or Knowledge page) covers the whole agent. Use the node when one topic should answer only from certain sources, when you want to pass in your own data, or when you need to change how the answer looks."),
      p("If no topic matches the user's message, the agent tries generative answers, then the Fallback system topic.")
    ),
    section(
      "sources",
      "Choose the sources",
      ul(
        "Supported in the node: public websites, uploaded documents, SharePoint, Dataverse and enterprise connectors.",
        "**Search only selected sources** (off by default) searches only the sources you pick, with no fallback.",
        "Bing Custom Search, Azure OpenAI and custom data are under **Classic data**."
      ),
      table(
        ["Source", "Generative orchestration", "Classic orchestration"],
          ["Public websites", "25", "4 URLs"],
          ["SharePoint", "25 URLs", "4 URLs per node"],
          ["Dataverse", "Unlimited", "2 sources, up to 15 tables each"],
          ["Enterprise connectors", "Unlimited", "2 per agent"]
      )
    ),
    section(
      "custom-data",
      "Answer only from data you pass in",
      ol(
        "Turn on **Search only selected sources** and select no sources.",
        "Under **Classic data**, set **Custom data** to a variable holding your text, such as the output of a flow.",
        "Keep **Web search** and **Allow the AI to use its own general knowledge** off."
      )
    ),
    section(
      "custom-output",
      "Customize the reply",
      ol(
        "Under **Advanced**, clear **Send a message**.",
        "Save the answer to a global variable.",
        "Show it in a Message node, or in an Adaptive Card built with a Power Fx formula."
      ),
      note("Teams doesn't show citations for customized answers. Add your own source links in the card if users need them.")
    ),
    section(
      "moderation",
      "Content moderation",
      p("Set the moderation level in the node's Properties, from Low to High. High (the default) blocks more borderline answers. Lower it only when good answers are being blocked, and test with real questions first.")
    )
  ],
  faqs: [
    { question: "Why does the node answer from a source I didn't select?", answer: "Search only selected sources is off, so it falls back to the agent's knowledge. Turn it on." },
    { question: "Why do users get 'I'm not sure how to help'?", answer: "No source had a relevant answer, or moderation blocked it. Check the sources in the test panel's activity map, then try a lower moderation level." },
    { question: "Can SharePoint answers respect user permissions?", answer: "Yes. SharePoint uses Microsoft Entra ID authentication with delegated Files.Read.All and Sites.Read.All, so users only get answers from files they can open." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [knowledgeLink, orchestrationLink, { href: "/guides/copilot-studio-adaptive-cards-topics", label: "Adaptive Cards in topics" }],
  sources: [mcs("nlu-boost-node", "Use generative answers in a topic")]
};

export const toolsConnectorsGuide: Guide = {
  slug: "copilot-studio-tools-connectors",
  title: "Give a Copilot Studio agent tools: connectors, flows, REST APIs and more",
  shortTitle: "Tools and connectors",
  description: "Add connector actions and other tools to a Copilot Studio agent, write descriptions the orchestrator can use, choose end-user or maker credentials, and control inputs, confirmation and the reply.",
  eyebrow,
  keywords: ["Copilot Studio tools", "Copilot Studio connector action", "maker-provided credentials", "end user credentials Copilot Studio", "Copilot Studio add a tool", "Copilot Studio custom connector"],
  published,
  updated: published,
  quickAnswer: "Open the agent, go to Tools > Add a tool, and pick a connector, agent flow, prompt, REST API, MCP server, custom connector or computer use. With generative orchestration the agent decides when to call a tool from its name and description, and fills inputs with AI by default. Tools run with the end user's credentials by default, so people only see their own data. Switch to maker-provided credentials for shared resources, which needs an authenticated channel. An agent can have up to 128 tools; Microsoft recommends 25 to 30.",
  sections: [
    section(
      "types",
      "Tool types",
      table(
        ["Tool", "Use it for"],
          ["Prebuilt connector", "One action from a Power Platform connector, such as Create item in SharePoint"],
          ["Agent flow", "Several steps, loops or logic that run as one tool"],
          ["Prompt", "A reusable AI prompt with inputs"],
          ["REST API", "Calling an API from its OpenAPI description"],
          ["Custom connector", "Your own API, shared across the organization first"],
          ["MCP", "Every tool an MCP server exposes"],
          ["Computer use", "Operating a website or desktop app with no API"]
      ),
      p("Standard connectors are included with all plans. Premium connectors are only available in some Copilot Studio plans, so check licensing before you rely on one.")
    ),
    section(
      "add",
      "Add a connector action",
      ol(
        "Go to **Tools** > **Add a tool** > **Connector** and pick the service and action.",
        "Create or pick a connection, then select **Add and configure**.",
        "Write a clear **Description** of when to use the tool. The orchestrator reads it to decide.",
        "Set each input to **Dynamically fill with AI** or a **Custom value**, and add descriptions to the inputs.",
        "Choose what happens **After running**: don't respond, write the response with AI, send a specific response or send an Adaptive Card."
      ),
      p("You can also call a tool from a topic with **Add node** > **Add a tool**.")
    ),
    section(
      "credentials",
      "End-user or maker credentials",
      ul(
        "**End user** (default): each user signs in to the connection, and the tool only sees what they can see.",
        "**Maker-provided**: everyone uses the author's connection. Good for a shared mailbox or a service account. The agent must use an authenticated channel.",
        "Change it in the tool's **Details** under **Authentication** or **Credentials to use**, then publish."
      ),
      note("Turn on **Ask the end user before running** for tools that send, update or delete things, so users confirm first.")
    ),
    section(
      "governance",
      "Data policies",
      p("Tools blocked by a data policy show as unavailable in Add a tool, and the information icon names the policy. Use the **Enabled** toggle to turn a tool off without deleting it.")
    )
  ],
  faqs: [
    { question: "Why doesn't the agent call my tool?", answer: "The description doesn't match how users ask, or a topic is handling the message first. Rewrite the tool description in plain words and test with the activity map." },
    { question: "Can a tool use a shared connection?", answer: "Yes, with maker-provided credentials. Share the connection with Can use + share if other makers need it." },
    { question: "Why can't I see my custom connector?", answer: "It must be shared across your organization, and in the same environment as the agent." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [{ href: "/guides/copilot-studio-agent-call-power-automate-flow", label: "Call a flow from an agent" }, { href: "/guides/copilot-studio-mcp-server-tools", label: "MCP server tools" }, orchestrationLink],
  sources: [mcs("add-tools-custom-agent", "Add tools to agents"), mcs("advanced-connectors", "Use connectors as tools")]
};

export const computerUseGuide: Guide = {
  slug: "copilot-studio-computer-use",
  title: "Copilot Studio computer use: let an agent operate websites and desktop apps",
  shortTitle: "Computer use",
  description: "Add a computer use tool to a Copilot Studio agent so it can click and type in a website or Windows app, choose where it runs, store credentials safely, and estimate the cost in Copilot Credits.",
  eyebrow,
  keywords: ["Copilot Studio computer use", "computer-using agent", "Copilot Studio hosted browser", "Cloud PC pool computer use", "computer use Copilot Credits"],
  published,
  updated: published,
  quickAnswer: "Computer use lets an agent operate a website or Windows app with a virtual mouse and keyboard, for systems with no API. It needs generative orchestration. Add it from Tools > Add tool > New tool > Computer use, give it a name, description, model and instructions, and choose a machine: a hosted browser or Cloud PC pool (both preview), or your own machine running Power Automate for desktop. Each step costs 5 Copilot Credits, or 15 with a premium model.",
  sections: [
    section(
      "add",
      "Add the tool",
      ol(
        "Turn on generative orchestration for the agent.",
        "Go to **Tools** > **Add tool** > **New tool** > **Computer use**.",
        "Fill in **Name**, **Description**, **Model** and **Instructions**, written as steps a person would follow.",
        "Pick the **Machine** and **Credentials to use**, then **Add and configure** and **Save**.",
        "Use **Test** to watch it work, and **Stop testing** if it goes wrong."
      )
    ),
    section(
      "where",
      "Where it runs",
      table(
        ["Option", "Status", "Notes"],
          ["Hosted browser", "Preview", "Microsoft-managed Edge plus built-in Windows apps. Not for production; may be throttled."],
          ["Cloud PC pool", "Preview", "Windows 365 machines that scale automatically, Entra joined and Intune enrolled."],
          ["Your own machine", "Available", "Power Automate for desktop 2.61.132.25266 or later. Turn on Enable for computer use in the machine's settings."]
      ),
      p("Runs on the same machine wait in a queue, one at a time.")
    ),
    section(
      "security",
      "Credentials and safety",
      ul(
        "**Maker-provided credentials** are the default. Anyone the agent is shared with then acts with your access on the machine, so share carefully.",
        "Store site passwords in **Internal storage** or **Azure Key Vault**.",
        "Use **Access control** to limit which sites and apps it can act on, and **Enforce HTTPS** to block plain http sites.",
        "Turn on **Human supervision** for steps that need a person to check."
      )
    ),
    section(
      "cost",
      "Cost",
      p("Computer use is billed as agent actions: 5 Copilot Credits per step with a standard model and 15 with a premium one. A task that takes four steps costs 20 or 60 credits. Anthropic models need an admin to allow external models in the environment."),
      note("Electron, Java, Unity, Citrix, games, command-line tools and virtualized apps might not be supported. Prefer a connector or API whenever one exists.")
    )
  ],
  faqs: [
    { question: "Is computer use the same as desktop flows?", answer: "No. A desktop flow follows recorded steps. Computer use looks at the screen and decides each step with an AI model, so it copes with layout changes but costs credits per step." },
    { question: "Does it work in a conversational agent?", answer: "Yes, but autonomous agents suit it best. With end-user credentials, each user needs valid credentials for the machine." },
    { question: "Why is the hosted browser slow?", answer: "It's a preview and can be throttled. Use a Cloud PC pool or your own machine for real workloads." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [{ href: "/guides/copilot-studio-tools-connectors", label: "Tools and connectors" }, { href: "/guides/copilot-studio-autonomous-agents-event-triggers", label: "Autonomous agents" }, { href: "/guides/copilot-studio-licensing-copilot-credits", label: "Copilot Studio licensing" }],
  sources: [mcs("computer-use", "Automate web and desktop apps with computer use"), mcs("configure-where-computer-use-runs", "Configure where computer use runs")]
};

export const governanceGuide: Guide = {
  slug: "copilot-studio-agent-governance-data-policies",
  title: "Govern Copilot Studio agents with data policies and admin controls",
  shortTitle: "Agent governance",
  description: "The Copilot Studio connectors you can put in a Power Platform data policy, such as unauthenticated chat, channels and HTTP, how enforcement works, and the other admin controls for agents.",
  eyebrow,
  keywords: ["Copilot Studio data policy", "Copilot Studio DLP", "Chat without Microsoft Entra ID authentication", "Copilot Studio governance", "block agent publishing"],
  published,
  updated: published,
  quickAnswer: "Copilot Studio features appear as connectors in Power Platform data policies, so admins can block them like any connector. Block Chat without Microsoft Entra ID authentication in Copilot Studio to stop makers publishing agents anyone can use, block channel connectors to control where agents are published, and use connector endpoint filtering to limit HTTP calls and knowledge websites. Enforcement is on for all tenants: an agent that breaks a policy can't be published.",
  sections: [
    section(
      "connectors",
      "Copilot Studio connectors in data policies",
      table(
        ["Connector", "Blocking it stops"],
          ["Chat without Microsoft Entra ID authentication in Copilot Studio", "Publishing agents with no authentication"],
          ["Direct Line channels in Copilot Studio", "Websites and custom apps (allowed by default)"],
          ["Microsoft Teams + Microsoft 365 Channel in Copilot Studio", "Publishing to Teams and Microsoft 365"],
          ["Microsoft Copilot Studio", "Event triggers and automated evaluations"],
          ["HTTP", "HTTP requests, or only some URLs with endpoint filtering"],
          ["Skills with Copilot Studio", "Calling Bot Framework skills"],
          ["Application Insights in Copilot Studio", "Sending telemetry to Application Insights"]
      ),
      p("There are also connectors for the Facebook, Omnichannel, SharePoint and WhatsApp channels. Limit SharePoint and public website knowledge with **Configure connector** > **Connector endpoints**.")
    ),
    section(
      "enforce",
      "How enforcement works",
      ul(
        "Data policy enforcement has applied to all tenants since early 2025, and agents can no longer be exempted.",
        "Checks happen as the maker works: tools blocked by policy show as unavailable, and **Publish** is disabled when the agent breaks a policy.",
        "Set a contact and help link for the error message with the PowerShell cmdlets New-PowerAppDlpErrorSettings or Set-PowerAppDlpErrorSettings. They apply to all Power Platform apps in the tenant."
      )
    ),
    section(
      "other",
      "Other admin controls",
      ul(
        "Turn off publishing agents that use generative AI features in the Power Platform admin center.",
        "Use environment routing so new makers land in their own developer environment, not the default one.",
        "Review maker activity in Microsoft Purview audit logs.",
        "Cap pay-as-you-go Copilot Credit spend.",
        "Use customer-managed keys and Customer Lockbox where your compliance rules need them."
      )
    )
  ],
  faqs: [
    { question: "Why is the Publish button greyed out?", answer: "The agent uses a connector, channel or authentication setting that a data policy blocks. Select the error to see the policy, then change the agent or ask an admin." },
    { question: "Who can change these policies?", answer: "Tenant admins and Environment Admins, in the Power Platform admin center." },
    { question: "How do I stop anonymous agents?", answer: "Put Chat without Microsoft Entra ID authentication in Copilot Studio in the Blocked group for the environments that need it." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [publishLink, { href: "/guides/copilot-studio-tools-connectors", label: "Tools and connectors" }],
  sources: [mcs("admin-data-loss-prevention", "Configure data policies for agents"), mcs("security-and-governance", "Security and governance")]
};

export const copilotStudioDepthGuides: Guide[] = [
  variablesGuide,
  multilingualGuide,
  questionConditionsGuide,
  generativeAnswersNodeGuide,
  toolsConnectorsGuide,
  computerUseGuide,
  governanceGuide
];
