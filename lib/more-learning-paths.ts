// Five more ordered learning paths, shown at /start/<slug>. Every href must point to a page that exists on the site;
// scripts check this in QA through the link crawl.

import type { PathStep } from "./learning-path";

export type LearningPathDef = {
  slug: string;
  path: string;
  name: string;
  navNote: string;
  title: string;
  description: string;
  keywords: string[];
  eyebrow: string;
  heading: string;
  lead: string;
  stepsHeading: string;
  steps: PathStep[];
  faqs: Array<{ question: string; answer: string }>;
};

const dataverse: LearningPathDef = {
  slug: "dataverse",
  path: "/start/dataverse",
  name: "Learn Dataverse step by step",
  navNote: "Seven steps from your first table to secure, connected data",
  title: "Learn Dataverse step by step: a learning path for makers",
  description: "A free, ordered path through Microsoft Dataverse: what it is, your first table, columns and choices, relationships, getting data in, business logic, security roles, and using Dataverse from apps and flows.",
  keywords: ["learn Dataverse", "Dataverse for beginners", "Dataverse learning path", "Dataverse tutorial", "Dataverse step by step"],
  eyebrow: "Learning path for Dataverse",
  heading: "Learn Dataverse step by step.",
  lead: "Seven steps that take you from your first table to data that's related, protected and used by apps and flows. Each step links to the guides and patterns that teach it, and ends with a checkpoint you can test in your own environment.",
  stepsHeading: "The seven steps",
  steps: [
    {
      id: "what",
      title: "Know what Dataverse is and when to use it",
      summary: "Dataverse is the database built into Power Platform. Learn what it gives you over a SharePoint list, what licence it needs, and the old names you'll still meet in posts and error messages.",
      learn: ["Tables, rows, columns and environments", "When Dataverse is worth its premium licence", "Why to avoid starting on Dataverse for Teams"],
      links: [
        { href: "/guides/what-is-dataverse", label: "What is Dataverse?", kind: "Guide", note: "Tables, environments and old names" },
        { href: "/guides/choose-data-source-power-apps", label: "Choose a data source", kind: "Guide", note: "SharePoint, Dataverse or Excel" },
        { href: "/guides/power-platform-licensing-for-makers", label: "Licensing for makers", kind: "Guide", note: "When you need a premium licence" },
        { href: "/guides/dataverse-for-teams-vs-dataverse-upgrade", label: "Dataverse for Teams vs Dataverse", kind: "Guide", note: "And its 2027 retirement" }
      ],
      checkpoint: "You have an environment with Dataverse, such as a developer environment, and can explain why your app's data belongs there."
    },
    {
      id: "table",
      title: "Create your first table in a solution",
      summary: "Start with your own publisher and solution, so names carry your prefix. Then create a table, choose its primary column and ownership, and add a few rows.",
      learn: ["Why to build in a solution from day one", "Which table settings can't be changed later", "User or team ownership vs organization ownership"],
      links: [
        { href: "/guides/power-platform-solutions-explained", label: "Solutions explained", kind: "Guide", note: "Publisher, prefix and preferred solution" },
        { href: "/guides/dataverse-create-first-table", label: "Create your first Dataverse table", kind: "Guide", note: "Name, primary column and settings" },
        { href: "/guides/dataverse-table-ownership-user-team-organization", label: "Table ownership", kind: "Guide", note: "The choice you can't undo" },
        { href: "/patterns/solution-publisher-prefix-naming-standard", label: "Choose a publisher and prefix", kind: "Pattern", note: "Before you build anything" }
      ],
      checkpoint: "Your solution has a table with your prefix, a clear primary column and a few sample rows."
    },
    {
      id: "columns",
      title: "Choose the right columns",
      summary: "Column types decide what you can store, filter and calculate, and some can't be changed after saving. Learn the types, choices, and keys that stop duplicates.",
      learn: ["Which column type fits each kind of value", "Local and global choices", "Alternate keys for unique values"],
      links: [
        { href: "/guides/dataverse-column-data-types", label: "Column data types", kind: "Guide", note: "Which one, and what can't change" },
        { href: "/guides/dataverse-choice-columns-global-local", label: "Choice columns", kind: "Guide", note: "Local vs global, labels and values" },
        { href: "/guides/dataverse-alternate-keys", label: "Alternate keys", kind: "Guide", note: "Stop duplicates, match other systems" },
        { href: "/guides/dataverse-formula-calculated-rollup-columns", label: "Formula, calculated and rollup columns", kind: "Guide", note: "Values Dataverse works out for you" }
      ],
      checkpoint: "Your table has typed columns, at least one choice column, and a key on any value that must be unique."
    },
    {
      id: "relationships",
      title: "Relate your tables",
      summary: "Lookups connect tables. Learn one-to-many and many-to-many relationships, and what happens to related rows when one is deleted or reassigned.",
      learn: ["How a lookup column creates a relationship", "When to use many-to-many", "Cascade behaviour for delete and assign"],
      links: [
        { href: "/guides/dataverse-table-relationships-lookups-cascade", label: "Table relationships and cascade", kind: "Guide", note: "One-to-many, many-to-many and cascade" },
        { href: "/patterns/patch-dataverse-lookup-and-choice-columns", label: "Patch lookup and choice columns", kind: "Pattern", note: "Set them from a canvas app" }
      ],
      checkpoint: "A child table looks up to your first table, and you know what happens to the children when a parent is deleted."
    },
    {
      id: "data",
      title: "Get data in",
      summary: "Load existing data from Excel, SharePoint or another system, once or on a schedule, without creating duplicates.",
      learn: ["Creating a table from an Excel file", "Dataflows for repeated imports", "Using keys so imports update rather than duplicate"],
      links: [
        { href: "/guides/dataverse-dataflows-import-and-sync-data", label: "Import and sync data with dataflows", kind: "Guide", note: "Power Query into Dataverse" },
        { href: "/patterns/dataverse-dataflow-import-excel-upsert", label: "Load Excel and SharePoint data with upsert", kind: "Pattern", note: "Update existing rows instead of duplicating" },
        { href: "/guides/dataverse-virtual-tables-sharepoint-sql", label: "Virtual tables", kind: "Guide", note: "Show external data without copying it" }
      ],
      checkpoint: "Real data is in your tables, and running the import again doesn't create duplicates."
    },
    {
      id: "logic",
      title: "Add business logic",
      summary: "Rules that live with the data apply in every app and flow. Learn which tool to reach for: business rules, formula columns, flows or plug-ins.",
      learn: ["Business rules without code", "When a flow or a plug-in fits better", "Business process flows for staged work"],
      links: [
        { href: "/guides/dataverse-business-rules", label: "Business rules", kind: "Guide", note: "Set values and validate without code" },
        { href: "/guides/dataverse-business-rules-vs-flows-vs-plug-ins", label: "Business rules vs flows vs plug-ins", kind: "Guide", note: "Where logic belongs" },
        { href: "/guides/dataverse-business-process-flows", label: "Business process flows", kind: "Guide", note: "Guide people through stages" },
        { href: "/guides/dataverse-first-plug-in-step-by-step", label: "Your first plug-in", kind: "Guide", note: "When you need code" }
      ],
      checkpoint: "A business rule or formula column enforces one of your real rules, whichever app edits the row."
    },
    {
      id: "security",
      title: "Secure it and use it",
      summary: "Give people exactly the access they need with security roles, protect sensitive columns, and then use your tables from apps and flows.",
      learn: ["Privileges and access levels", "Teams and column security", "Reading and writing Dataverse from canvas apps and flows"],
      links: [
        { href: "/guides/dataverse-security-roles-privileges-access-levels", label: "Security roles explained", kind: "Guide", note: "Privileges, access levels and business units" },
        { href: "/patterns/dataverse-column-security-profiles", label: "Column security profiles", kind: "Pattern", note: "Protect sensitive columns" },
        { href: "/guides/power-apps-delegation-dataverse", label: "Delegation with Dataverse", kind: "Guide", note: "Queries that scale in canvas apps" },
        { href: "/guides/power-automate-dataverse-quick-start", label: "Dataverse in Power Automate", kind: "Guide", note: "Triggers, rows, lookups and choices" },
        { href: "/start/model-driven", label: "Model-driven apps learning path", kind: "Path", note: "Build the app on top" }
      ],
      checkpoint: "A test user with only your custom role can do their job, and can't see rows or columns they shouldn't."
    }
  ],
  faqs: [
    { question: "How long does it take to learn Dataverse?", answer: "Makers who already build canvas apps can work through the first five steps in a few sessions. Security and business logic take longer, because they depend on your organization's rules." },
    { question: "Can I learn Dataverse for free?", answer: "You can try it. A trial environment with Dataverse is free for 30 days. Since November 15, 2026, signing up for the Power Apps Developer Plan no longer creates a developer environment, so for longer practice ask your admin for a developer environment, which is now a managed environment, one per person." },
    { question: "Do I need to know SQL to use Dataverse?", answer: "No. You create tables and columns in Power Apps and query them with Power Fx, flows or views. SQL knowledge helps with design ideas such as keys and relationships." }
  ]
};

const modelDriven: LearningPathDef = {
  slug: "model-driven",
  path: "/start/model-driven",
  name: "Learn model-driven apps step by step",
  navNote: "Six steps to a model-driven app people use",
  title: "Learn model-driven apps step by step: a learning path for makers",
  description: "A free, ordered path to building model-driven apps in Power Apps: your first app, forms, views and dashboards, navigation, business processes, commands and code, and sharing with security roles.",
  keywords: ["learn model-driven apps", "model-driven app tutorial", "model-driven apps for beginners", "model-driven app learning path", "Power Apps model-driven step by step"],
  eyebrow: "Learning path for model-driven apps",
  heading: "Learn model-driven apps step by step.",
  lead: "Six steps from your first model-driven app to one your team uses every day. Model-driven apps are built on Dataverse tables, so if you haven't created tables yet, start with the Dataverse path.",
  stepsHeading: "The six steps",
  steps: [
    {
      id: "first",
      title: "Build your first model-driven app",
      summary: "Model-driven apps build their screens from your tables, forms and views. Learn how they differ from canvas apps and create one from a table.",
      learn: ["When to choose model-driven over canvas", "Adding tables to the app designer", "Playing and publishing the app"],
      links: [
        { href: "/guides/model-driven-vs-canvas-apps", label: "Model-driven vs canvas apps", kind: "Guide", note: "Which one to build" },
        { href: "/guides/power-apps-build-first-model-driven-app", label: "Build your first model-driven app", kind: "Guide", note: "From a table to a working app" },
        { href: "/start/dataverse", label: "Dataverse learning path", kind: "Path", note: "If you need tables first" }
      ],
      checkpoint: "You've published a model-driven app with one table and can create, edit and find rows in it."
    },
    {
      id: "forms",
      title: "Design forms people can work in",
      summary: "The main form is where people spend their time. Organize it into tabs and sections, add related rows and quick create, and show the record's history.",
      learn: ["Tabs, sections and the header", "Subgrids, quick view and quick create", "The timeline for notes and activities"],
      links: [
        { href: "/guides/model-driven-main-forms-tabs-sections", label: "Design main forms", kind: "Guide", note: "Tabs, sections, header and form order" },
        { href: "/guides/model-driven-quick-create-quick-view-subgrid", label: "Quick create, quick view and subgrids", kind: "Guide", note: "Show and add related rows" },
        { href: "/guides/model-driven-timeline-notes-activities", label: "Timeline", kind: "Guide", note: "Notes, tasks and emails on a record" }
      ],
      checkpoint: "Your main form has clear tabs, a subgrid of related rows, and a timeline people can add notes to."
    },
    {
      id: "views",
      title: "Build views, charts and dashboards",
      summary: "Views decide which rows people see in lists. Charts and dashboards show the big picture. Learn to build the views people need, and to put the app's pages in a sensible order.",
      learn: ["System views and their filters", "Charts and dashboards", "The site map: areas, groups and pages"],
      links: [
        { href: "/guides/model-driven-views-charts-dashboards", label: "Views, charts and dashboards", kind: "Guide", note: "Lists and the big picture" },
        { href: "/guides/model-driven-app-navigation-site-map", label: "Navigation and the site map", kind: "Guide", note: "Areas, groups and pages" }
      ],
      checkpoint: "People land on a view filtered to their own open rows, and a dashboard shows the team's totals."
    },
    {
      id: "process",
      title: "Guide the process",
      summary: "Business rules keep data right on the form, and business process flows walk people through stages from start to finish.",
      learn: ["Business rules on forms", "Stages and steps in a business process flow"],
      links: [
        { href: "/guides/dataverse-business-rules", label: "Business rules", kind: "Guide", note: "Show, hide, require and validate" },
        { href: "/guides/dataverse-business-process-flows", label: "Business process flows", kind: "Guide", note: "Stages from start to finish" }
      ],
      checkpoint: "A required field appears only when it applies, and new rows follow a business process flow."
    },
    {
      id: "extend",
      title: "Add commands, pages and code",
      summary: "When forms and views aren't enough, add a command bar button with Power Fx, a custom page built like a canvas app, or form JavaScript.",
      learn: ["Power Fx command buttons", "Custom pages inside a model-driven app", "Form JavaScript and Xrm.WebApi"],
      links: [
        { href: "/guides/model-driven-command-bar-power-fx", label: "Command bar buttons with Power Fx", kind: "Guide", note: "Low-code commands" },
        { href: "/guides/model-driven-custom-pages", label: "Custom pages", kind: "Guide", note: "A canvas page inside the app" },
        { href: "/guides/model-driven-form-javascript-onload-onchange", label: "Form JavaScript", kind: "Guide", note: "OnLoad, OnChange and formContext" },
        { href: "/guides/model-driven-xrm-webapi-related-rows", label: "Xrm.WebApi", kind: "Guide", note: "Read and update related rows" }
      ],
      checkpoint: "Your app has one command button or custom page that saves people a repeated manual step."
    },
    {
      id: "share",
      title: "Share it and take it mobile",
      summary: "Model-driven apps are shared through security roles. Give people the right role, test as them, and set up phones and offline use if they need it.",
      learn: ["Sharing by security role", "Testing as a real user", "Mobile and offline profiles"],
      links: [
        { href: "/guides/share-model-driven-app-security-roles", label: "Share a model-driven app", kind: "Guide", note: "Roles, App Opener and the link" },
        { href: "/guides/dataverse-security-roles-privileges-access-levels", label: "Security roles explained", kind: "Guide", note: "Privileges and access levels" },
        { href: "/guides/model-driven-app-mobile-offline", label: "Mobile and offline", kind: "Guide", note: "Power Apps mobile and offline profiles" }
      ],
      checkpoint: "A colleague with only your custom role opens the app from its link and completes a real task."
    }
  ],
  faqs: [
    { question: "Are model-driven apps easier than canvas apps?", answer: "They need less design work, because screens come from your tables, forms and views. The learning goes into data modelling and security instead of screen layout." },
    { question: "Do model-driven apps need Dataverse?", answer: "Yes. Model-driven apps are built on Dataverse tables, so users need a licence that includes Dataverse." },
    { question: "Can I use canvas app features in a model-driven app?", answer: "Yes. Custom pages are built in the canvas designer and open inside a model-driven app." }
  ]
};

const copilotStudio: LearningPathDef = {
  slug: "copilot-studio",
  path: "/start/copilot-studio",
  name: "Learn Copilot Studio step by step",
  navNote: "Seven steps to an agent you can publish",
  title: "Learn Copilot Studio step by step: a learning path for agent makers",
  description: "A free, ordered path through Microsoft Copilot Studio: your first agent, knowledge sources, topics and variables, tools and flows, testing, publishing with sign-in, and moving agents between environments.",
  keywords: ["learn Copilot Studio", "Copilot Studio tutorial", "Copilot Studio for beginners", "Copilot Studio learning path", "build an agent Copilot Studio"],
  eyebrow: "Learning path for agent makers",
  heading: "Learn Copilot Studio step by step.",
  lead: "Seven steps from a first agent in Teams to one that answers from your content, takes actions, and moves safely to production. Each step ends with a checkpoint you can try in the test pane.",
  stepsHeading: "The seven steps",
  steps: [
    {
      id: "first",
      title: "Pick the right tool and build a first agent",
      summary: "Agent Builder in Microsoft 365 Copilot suits simple personal agents; Copilot Studio is for agents a team or customers use. Build a small agent and publish it to Teams.",
      learn: ["Agent Builder vs Copilot Studio", "Instructions, topics and publishing", "Which licences agents need"],
      links: [
        { href: "/guides/agent-builder-vs-copilot-studio", label: "Agent Builder vs Copilot Studio", kind: "Guide", note: "Which one to use" },
        { href: "/guides/copilot-studio-first-agent-topics-teams", label: "Your first agent", kind: "Guide", note: "Topics, variables and Teams" },
        { href: "/guides/power-platform-licensing-for-makers", label: "Licensing for makers", kind: "Guide", note: "Including agents" }
      ],
      checkpoint: "Your agent answers a greeting and one real question in Teams."
    },
    {
      id: "knowledge",
      title: "Ground it in your knowledge",
      summary: "Most questions can be answered from content you already have. Add SharePoint sites, public websites, files or Dataverse as knowledge, and see how the agent cites them.",
      learn: ["Knowledge source types and their limits", "How generative answers use knowledge", "Keeping answers to approved content"],
      links: [
        { href: "/guides/copilot-studio-knowledge-sources", label: "Knowledge sources", kind: "Guide", note: "SharePoint, websites, files and Dataverse" },
        { href: "/guides/copilot-studio-system-topics", label: "System topics", kind: "Guide", note: "Including Conversational boosting" }
      ],
      checkpoint: "The agent answers three questions from your own documents and cites where each answer came from."
    },
    {
      id: "topics",
      title: "Write topics for the conversations that matter",
      summary: "Topics handle the conversations you need to control: collecting details, branching on answers and showing cards. Learn entities, variables and Power Fx in topics.",
      learn: ["Questions, entities and slot filling", "Variables and Power Fx conditions", "Adaptive Cards for forms in chat"],
      links: [
        { href: "/guides/copilot-studio-entities-slot-filling", label: "Entities and slot filling", kind: "Guide", note: "Capture dates, IDs and choices" },
        { href: "/guides/copilot-studio-power-fx-formulas", label: "Power Fx in Copilot Studio", kind: "Guide", note: "Variables and conditions" },
        { href: "/guides/copilot-studio-adaptive-cards-topics", label: "Adaptive Cards in topics", kind: "Guide", note: "Ask, show and use answers" }
      ],
      checkpoint: "A topic collects two details, confirms them back, and branches on the answer."
    },
    {
      id: "tools",
      title: "Let the agent take action",
      summary: "With generative orchestration, the agent chooses topics and tools itself. Give it flows, prompts and connectors to do real work, and agents to delegate to.",
      learn: ["How generative orchestration picks tools", "Agent flows that run Power Automate", "Prompts, MCP servers and other agents"],
      links: [
        { href: "/guides/copilot-studio-generative-orchestration", label: "Generative orchestration", kind: "Guide", note: "How the agent picks topics and tools" },
        { href: "/guides/copilot-studio-agent-call-power-automate-flow", label: "Run a flow from an agent", kind: "Guide", note: "Agent flows" },
        { href: "/guides/copilot-studio-ai-builder-prompts-reusable", label: "Reusable prompts", kind: "Guide", note: "Prompts as tools" },
        { href: "/guides/copilot-studio-mcp-server-tools", label: "MCP server tools", kind: "Guide", note: "Connect an MCP server" },
        { href: "/guides/copilot-studio-child-and-connected-agents", label: "Child and connected agents", kind: "Guide", note: "Multi-agent setups" }
      ],
      checkpoint: "Asked in plain words, the agent runs a flow that does something real and reports the result."
    },
    {
      id: "test",
      title: "Test, debug and hand off",
      summary: "Test every path, read the activity map when the agent picks the wrong thing, and give people a way to reach a human.",
      learn: ["The test pane, variables and activity map", "Escalating to a person", "Error handling with system topics"],
      links: [
        { href: "/guides/copilot-studio-test-debug-agent", label: "Test and debug an agent", kind: "Guide", note: "Test pane, activity map and snapshots" },
        { href: "/guides/copilot-studio-hand-off-to-person", label: "Hand off to a person", kind: "Guide", note: "Escalation that works" }
      ],
      checkpoint: "You've traced one wrong answer in the activity map and fixed its cause."
    },
    {
      id: "publish",
      title: "Publish with the right sign-in, and measure it",
      summary: "Choose channels and authentication together: Teams, a website or the phone each need different settings. Then use analytics to see whether the agent actually helps.",
      learn: ["Channels and authentication options", "Voice and phone agents", "Analytics and improving from them"],
      links: [
        { href: "/guides/copilot-studio-publish-agent-channels-sign-in", label: "Publish with the right sign-in", kind: "Guide", note: "Teams and websites" },
        { href: "/guides/copilot-studio-voice-phone-agents", label: "Voice agents", kind: "Guide", note: "Phone calls" },
        { href: "/guides/copilot-studio-analytics-measure-agent", label: "Analytics", kind: "Guide", note: "Measure whether it helps" }
      ],
      checkpoint: "The agent is live on its channel for real users, and you've reviewed its first week of analytics."
    },
    {
      id: "alm",
      title: "Automate and move to production",
      summary: "Agents can run on their own from events, and they move between environments in solutions like apps and flows.",
      learn: ["Autonomous agents and event triggers", "Agents in solutions and pipelines"],
      links: [
        { href: "/guides/copilot-studio-autonomous-agents-event-triggers", label: "Autonomous agents", kind: "Guide", note: "Run from an event" },
        { href: "/guides/copilot-studio-agent-alm-solutions", label: "Agent ALM with solutions", kind: "Guide", note: "Dev, test and production" },
        { href: "/start/admin", label: "Admin and ALM learning path", kind: "Path", note: "Environments and governance" },
        { href: "/guides/copilot-studio-guides-by-task", label: "Every Copilot Studio guide by task", kind: "Guide", note: "Guides, error fixes and patterns" }
      ],
      checkpoint: "Your agent is in a solution and has been deployed to a test environment."
    }
  ],
  faqs: [
    { question: "Do I need to code to use Copilot Studio?", answer: "No. Agents are built with instructions, knowledge, topics and tools in a visual designer. Power Fx formulas help with variables and conditions, and can be learned as you go." },
    { question: "What's the difference between Copilot Studio and Agent Builder?", answer: "Agent Builder in Microsoft 365 Copilot is for simple agents, mostly for yourself or a small group. Copilot Studio builds agents with topics, tools, channels and ALM for teams and customers." },
    { question: "Can a Copilot Studio agent run Power Automate flows?", answer: "Yes. Add an agent flow as a tool, and the agent can run it and use the values it returns." }
  ]
};

const powerPages: LearningPathDef = {
  slug: "power-pages",
  path: "/start/power-pages",
  name: "Learn Power Pages step by step",
  navNote: "Six steps to a secure external website",
  title: "Learn Power Pages step by step: a learning path for site makers",
  description: "A free, ordered path to building Power Pages websites: your first site, design, lists and forms, sign-in and security, Liquid and the Web API, and going live safely.",
  keywords: ["learn Power Pages", "Power Pages tutorial", "Power Pages for beginners", "Power Pages learning path", "build a website Power Pages"],
  eyebrow: "Learning path for site makers",
  heading: "Learn Power Pages step by step.",
  lead: "Six steps from a first site to an external website that shows and collects Dataverse data securely. Security is step four for a reason: read it before you put real data behind a public site.",
  stepsHeading: "The six steps",
  steps: [
    {
      id: "first",
      title: "Create your first site",
      summary: "Create a site from a template, learn the design studio workspaces, and see how pages, components and Dataverse fit together.",
      learn: ["Templates and the design studio", "Pages and components", "Where the data lives"],
      links: [
        { href: "/guides/power-pages-getting-started", label: "Getting started with Power Pages", kind: "Guide", note: "Your first site" },
        { href: "/start/dataverse", label: "Dataverse learning path", kind: "Path", note: "The tables behind your site" }
      ],
      checkpoint: "Your site has a home page and one content page, and you can preview it."
    },
    {
      id: "design",
      title: "Make it look right",
      summary: "Apply a theme, fonts and custom CSS, and build reusable layouts so pages stay consistent.",
      learn: ["Themes and custom CSS", "Web templates for layouts", "Editable snippets and site settings"],
      links: [
        { href: "/guides/power-pages-styling-themes-custom-css", label: "Style a site", kind: "Guide", note: "Themes, fonts and CSS" },
        { href: "/patterns/power-pages-web-templates-reusable-layouts", label: "Web templates", kind: "Pattern", note: "Reusable layouts" },
        { href: "/patterns/power-pages-content-snippets-site-settings", label: "Content snippets and site settings", kind: "Pattern", note: "Editable text and configuration" }
      ],
      checkpoint: "Your site uses your brand colours, and a shared header and footer appear on every page."
    },
    {
      id: "data",
      title: "Show and collect data",
      summary: "Lists show Dataverse rows; forms and multistep forms collect them. Learn both, with search, filters and validation.",
      learn: ["Lists with search, filters and actions", "Basic and multistep forms", "Validation and prefilled fields"],
      links: [
        { href: "/guides/power-pages-lists-and-forms", label: "Lists and forms", kind: "Guide", note: "Show and collect data" },
        { href: "/patterns/power-pages-list-filter-search-actions", label: "Lists with search and filters", kind: "Pattern", note: "And row actions" },
        { href: "/patterns/power-pages-multistep-form-conditional-steps", label: "Multistep forms", kind: "Pattern", note: "With conditional steps" },
        { href: "/patterns/power-pages-basic-form-javascript-validation", label: "Form validation", kind: "Pattern", note: "Custom checks with JavaScript" }
      ],
      checkpoint: "Visitors can submit a form that creates a Dataverse row, and see a list of rows."
    },
    {
      id: "security",
      title: "Set up sign-in and security",
      summary: "Visitors become contacts when they sign in. Web roles group them, and table permissions decide exactly which rows each role can reach.",
      learn: ["Site visibility and authentication", "Web roles and table permissions", "Page permissions and content by role"],
      links: [
        { href: "/guides/power-pages-security-model", label: "Power Pages security explained", kind: "Guide", note: "How the layers fit" },
        { href: "/patterns/power-pages-authentication-entra-external-id", label: "Set up sign-in", kind: "Pattern", note: "Identity providers" },
        { href: "/patterns/power-pages-table-permissions-web-roles", label: "Table permissions and web roles", kind: "Pattern", note: "Secure the data" },
        { href: "/patterns/power-pages-invitations-web-roles-onboarding", label: "Invitations", kind: "Pattern", note: "Onboard external users" }
      ],
      checkpoint: "A signed-in contact sees only their own rows, and a visitor who isn't signed in sees none."
    },
    {
      id: "code",
      title: "Go further with Liquid, the Web API and flows",
      summary: "Liquid shows data and logic on pages, the Web API reads and writes from JavaScript, and cloud flows run work the site can't do itself.",
      learn: ["Liquid objects and FetchXML", "The Power Pages Web API", "Calling a cloud flow from a page"],
      links: [
        { href: "/guides/power-pages-liquid-basics", label: "Liquid basics", kind: "Guide", note: "Data, user details and logic" },
        { href: "/patterns/power-pages-liquid-fetchxml-list", label: "FetchXML in Liquid", kind: "Pattern", note: "Query Dataverse on a page" },
        { href: "/patterns/power-pages-web-api-read-update-delete", label: "Web API read, update and delete", kind: "Pattern", note: "From JavaScript" },
        { href: "/patterns/power-pages-trigger-cloud-flow-from-page", label: "Call a flow from a page", kind: "Pattern", note: "Server-side work" }
      ],
      checkpoint: "One page uses Liquid or the Web API to show data a standard list can't."
    },
    {
      id: "live",
      title: "Go live and keep it in source control",
      summary: "Check security, set the domain and visibility, and put the site's configuration under source control so changes can move between environments.",
      learn: ["The go-live checklist", "Downloading and uploading a site with the PAC CLI"],
      links: [
        { href: "/patterns/power-pages-go-live-checklist-site-visibility", label: "Go-live checklist", kind: "Pattern", note: "Visibility, domain and security" },
        { href: "/patterns/power-pages-pac-cli-download-upload-source-control", label: "Source control with the PAC CLI", kind: "Pattern", note: "Download and upload a site" },
        { href: "/guides/power-pages-guides-by-task", label: "Every Power Pages guide by task", kind: "Guide", note: "Guides, error fixes and patterns" }
      ],
      checkpoint: "The security scan is clean, the site is public on its domain, and its configuration is in source control."
    }
  ],
  faqs: [
    { question: "Do I need to code to build a Power Pages site?", answer: "No for most sites: pages, lists, forms and security are set up in the design studio. Liquid, JavaScript and the Web API help when you need more." },
    { question: "Where does Power Pages store its data?", answer: "In Dataverse. Lists, forms and site configuration all use Dataverse tables in the site's environment." },
    { question: "Is a Power Pages site public straight away?", answer: "No. New sites are private to your organization until you change site visibility." }
  ]
};

const admin: LearningPathDef = {
  slug: "admin",
  path: "/start/admin",
  name: "Learn Power Platform admin and ALM",
  navNote: "Seven steps for admins and teams that ship to production",
  title: "Learn Power Platform administration and ALM step by step",
  description: "A free, ordered path for new Power Platform admins and teams: the admin center, environments, data policies, security and roles, solutions, deployment with pipelines and Git, and monitoring.",
  keywords: ["learn Power Platform admin", "Power Platform governance", "Power Platform ALM learning path", "Power Platform admin for beginners", "Power Platform center of excellence"],
  eyebrow: "Learning path for admins and ALM",
  heading: "Learn Power Platform admin and ALM step by step.",
  lead: "Seven steps that take a new admin, or a team getting serious about production, from the admin center to governed environments and repeatable deployments.",
  stepsHeading: "The seven steps",
  steps: [
    {
      id: "center",
      title: "Find your way around the admin center",
      summary: "The admin center is where environments, security, monitoring and deployments are managed. Learn its areas, and what replaced the CoE Starter Kit.",
      learn: ["The admin center's areas", "Inventory, Usage, Monitor and Actions", "Admin roles and least privilege"],
      links: [
        { href: "/guides/power-platform-admin-center-tour", label: "Admin center tour", kind: "Guide", note: "And what replaced the CoE Starter Kit" },
        { href: "/patterns/power-platform-admin-roles-least-privilege", label: "Admin roles with least privilege", kind: "Pattern", note: "Who gets which role" }
      ],
      checkpoint: "You can find every app and flow that uses a given connector in Inventory."
    },
    {
      id: "environments",
      title: "Plan environments",
      summary: "Environments separate development, testing and production, and different teams. Plan them, tame the default environment, and control who gets in.",
      learn: ["Environment types and strategy", "The default environment", "Security groups and Managed Environments"],
      links: [
        { href: "/guides/power-platform-environments-data-policies", label: "Environments and data policies", kind: "Guide", note: "What makers need to know" },
        { href: "/patterns/power-platform-environment-strategy", label: "Environment strategy", kind: "Pattern", note: "Plan it" },
        { href: "/patterns/default-environment-governance-routing", label: "Govern the default environment", kind: "Pattern", note: "Bring it under control" },
        { href: "/patterns/managed-environments-sharing-limits-weekly-digest", label: "Managed Environments", kind: "Pattern", note: "Sharing limits and digest" }
      ],
      checkpoint: "You have separate development, test and production environments, each restricted to a security group."
    },
    {
      id: "dlp",
      title: "Set data policies",
      summary: "Data policies decide which connectors can be used together. Start with a tenant-wide policy, then refine by environment.",
      learn: ["Business, non-business and blocked connectors", "Endpoint filtering and action control", "Tenant isolation"],
      links: [
        { href: "/patterns/dlp-policy-connector-groups", label: "Design a DLP policy", kind: "Pattern", note: "Connector groups" },
        { href: "/patterns/dlp-connector-endpoint-filtering-action-control", label: "Endpoint filtering and action control", kind: "Pattern", note: "Allow a connector, restrict its use" },
        { href: "/patterns/tenant-isolation-cross-tenant-connections", label: "Tenant isolation", kind: "Pattern", note: "Block cross-tenant connections" }
      ],
      checkpoint: "A tenant-wide policy is in place, and you've checked Inventory for apps and flows it would break."
    },
    {
      id: "solutions",
      title: "Build in solutions",
      summary: "Solutions package apps, flows, tables and agents so they can move between environments. Set up publishers, environment variables and connection references from the start.",
      learn: ["Publishers, prefixes and the preferred solution", "Managed vs unmanaged", "Environment variables and connection references"],
      links: [
        { href: "/guides/power-platform-solutions-explained", label: "Solutions explained", kind: "Guide", note: "Start here" },
        { href: "/guides/power-platform-managed-vs-unmanaged-solutions", label: "Managed vs unmanaged", kind: "Guide", note: "Which to use where" },
        { href: "/guides/power-platform-connection-references-environment-variables", label: "Connection references and environment variables", kind: "Guide", note: "Settings per environment" },
        { href: "/guides/power-automate-solution-aware-cloud-flows", label: "Solution-aware flows", kind: "Guide", note: "Move existing flows in" }
      ],
      checkpoint: "Your app, its flows and its tables are in one solution with environment variables for anything that differs."
    },
    {
      id: "deploy",
      title: "Deploy with pipelines or Git",
      summary: "Pipelines deploy solutions from inside Power Platform. Teams that want source control and automation use Git, GitHub Actions or Azure DevOps.",
      learn: ["Power Platform pipelines", "Source control for solutions", "Upgrade, update and patch"],
      links: [
        { href: "/guides/power-platform-pipelines-guide", label: "Power Platform pipelines", kind: "Guide", note: "Development to production" },
        { href: "/patterns/unpack-solution-source-control-git", label: "Solutions in Git", kind: "Pattern", note: "Source control" },
        { href: "/patterns/github-actions-power-platform-deploy", label: "Deploy with GitHub Actions", kind: "Pattern", note: "Automated releases" },
        { href: "/patterns/solution-upgrade-update-patch-difference", label: "Upgrade, update or patch", kind: "Pattern", note: "Which import to use" },
        { href: "/tools/deployment-settings-generator", label: "Deployment settings generator", kind: "Tool", note: "Environment-specific values" }
      ],
      checkpoint: "A change made in development reaches test through a pipeline or automated deployment, not by hand."
    },
    {
      id: "security",
      title: "Secure data and people",
      summary: "Security roles control Dataverse data. Plan for people leaving, and keep an eye on who shares what.",
      learn: ["Dataverse security roles", "Reassigning resources when makers leave", "Audit logs"],
      links: [
        { href: "/guides/dataverse-security-roles-privileges-access-levels", label: "Security roles explained", kind: "Guide", note: "Privileges and access levels" },
        { href: "/patterns/reassign-apps-flows-when-maker-leaves", label: "When a maker leaves", kind: "Pattern", note: "Reassign apps, flows and connections" },
        { href: "/patterns/power-platform-activity-audit-logs-purview", label: "Audit logs in Purview", kind: "Pattern", note: "Search activity" }
      ],
      checkpoint: "You have a written process for when a maker leaves, and you've tried it on a test account."
    },
    {
      id: "monitor",
      title: "Monitor capacity, limits and health",
      summary: "Watch storage, request limits and app health so problems are caught before people notice them.",
      learn: ["Dataverse storage capacity", "Request limits", "Backups and restores"],
      links: [
        { href: "/patterns/dataverse-storage-capacity-reduce", label: "Reduce Dataverse storage", kind: "Pattern", note: "Find what's using it" },
        { href: "/patterns/power-platform-request-limits-monitor", label: "Request limits", kind: "Pattern", note: "Understand and monitor them" },
        { href: "/patterns/environment-backup-restore-copy", label: "Back up and restore", kind: "Pattern", note: "And copy environments" },
        { href: "/guides/power-platform-licensing-for-makers", label: "Licensing", kind: "Guide", note: "What needs premium" }
      ],
      checkpoint: "You review storage, Monitor health and Actions recommendations on a regular schedule."
    }
  ],
  faqs: [
    { question: "Where do I start as a new Power Platform admin?", answer: "With the admin center, an environment strategy and a tenant-wide data policy. Those three cover most early risks." },
    { question: "Do I still need the CoE Starter Kit?", answer: "Microsoft no longer maintains it. Its main jobs are now built into the admin center as Inventory, Usage, Monitor and Actions." },
    { question: "What is ALM in Power Platform?", answer: "Application lifecycle management: building in development, testing, and deploying to production in a controlled way. In Power Platform, solutions are how components move between environments." }
  ]
};

const desktopFlows: LearningPathDef = {
  slug: "desktop-flows",
  path: "/start/desktop-flows",
  name: "Learn desktop flows step by step",
  navNote: "Seven steps from your first recording to unattended runs",
  title: "Learn Power Automate desktop flows step by step: an RPA learning path",
  description: "A free, ordered path through Power Automate for desktop: when to use desktop flows, installing the app, building a first flow with UI and web automation, error handling, running from cloud flows, unattended runs on machines, and shipping with solutions.",
  keywords: ["learn Power Automate desktop", "desktop flows for beginners", "Power Automate RPA tutorial", "Power Automate for desktop learning path", "desktop flows step by step"],
  eyebrow: "Learning path for desktop flows",
  heading: "Learn desktop flows step by step.",
  lead: "Seven steps that take you from installing Power Automate for desktop to robust flows that run on their own, on your machines or on hosted ones. Each step links to the guides that teach it and the error pages you're most likely to meet, and ends with a checkpoint you can test.",
  stepsHeading: "The seven steps",
  steps: [
    {
      id: "when",
      title: "Know when a desktop flow is the right tool",
      summary: "Desktop flows automate apps and websites by clicking and typing like a person does. Use them when there's no connector or API. When there is one, a cloud flow is faster and easier to keep running.",
      learn: ["What desktop flows can do that cloud flows can't", "Attended vs unattended runs", "Which licence each kind of run needs"],
      links: [
        { href: "/guides/power-automate-desktop-flows-getting-started", label: "Desktop flows: getting started", kind: "Guide", note: "What they are and when to use them" },
        { href: "/guides/power-automate-which-connector-should-i-use", label: "Which connector should I use?", kind: "Guide", note: "Check for a connector before you automate the screen" },
        { href: "/guides/power-automate-licensing-premium-process", label: "Premium and Process licences", kind: "Guide", note: "What attended and unattended runs need" }
      ],
      checkpoint: "You can name the task you'll automate, the app it runs in, and why no connector can do it."
    },
    {
      id: "install",
      title: "Install Power Automate for desktop",
      summary: "Install the app and the browser extension on a supported Windows machine, sign in with your work account and pick the environment your flows will live in.",
      learn: ["Windows and browser requirements", "Why the browser extension matters for web automation", "Choosing the right environment from the start"],
      links: [
        { href: "/guides/power-automate-desktop-install-requirements", label: "Install Power Automate for desktop", kind: "Guide", note: "Requirements, extensions and sign-in" },
        { href: "/guides/power-platform-environment-types", label: "Environment types", kind: "Guide", note: "Where to build and where to run" }
      ],
      checkpoint: "Power Automate for desktop opens, you're signed in, and the console shows the environment you chose."
    },
    {
      id: "build",
      title: "Build your first flow with UI and web automation",
      summary: "Learn variables, then capture UI elements in a desktop app and automate a website in the browser. Keep selectors simple so the flow still works when the screen changes a little.",
      learn: ["Variables and data types", "UI elements and how to make selectors reliable", "Web automation with the browser extension"],
      links: [
        { href: "/guides/power-automate-desktop-variables-data-types", label: "Variables and data types", kind: "Guide", note: "Text, numbers, lists and data tables" },
        { href: "/guides/power-automate-desktop-ui-elements-selectors", label: "UI elements and selectors", kind: "Guide", note: "Capture controls that keep working" },
        { href: "/guides/power-automate-desktop-web-automation", label: "Web automation", kind: "Guide", note: "Fill forms and read pages" },
        { href: "/errors/action-failed-failed-to-get-ui-element-desktop-flow", label: "Failed to get UI element", kind: "Library", note: "The error you'll meet first" }
      ],
      checkpoint: "Your flow opens an app or site, enters data and reads a value back without you touching the mouse."
    },
    {
      id: "robust",
      title: "Make it robust: loops, subflows, Excel and errors",
      summary: "Real flows repeat work over rows, split logic into subflows, read and write Excel, and recover when a window doesn't appear. Add error handling before you trust a flow with real data.",
      learn: ["Loops, conditions and subflows", "Excel automation", "On block error and retries", "Images, OCR and Power Fx in desktop flows"],
      links: [
        { href: "/guides/power-automate-desktop-subflows-loops-conditions", label: "Subflows, loops and conditions", kind: "Guide", note: "Structure a longer flow" },
        { href: "/guides/power-automate-desktop-excel-automation", label: "Excel automation", kind: "Guide", note: "Read, write and loop over rows" },
        { href: "/guides/power-automate-desktop-error-handling", label: "Error handling", kind: "Guide", note: "Recover instead of stopping" },
        { href: "/guides/power-automate-desktop-images-ocr-virtual-desktops", label: "Images, OCR and virtual desktops", kind: "Guide", note: "When there are no UI elements" },
        { href: "/guides/power-automate-desktop-power-fx", label: "Power Fx in desktop flows", kind: "Guide", note: "Formulas instead of percent expressions" }
      ],
      checkpoint: "Your flow processes a list of rows and logs, rather than crashes on, a row that fails."
    },
    {
      id: "cloud",
      title: "Connect a machine and run from a cloud flow",
      summary: "Register your machine so Power Automate can reach it, create a desktop flow connection, and start the desktop flow from a cloud flow with inputs and outputs.",
      learn: ["Registering a machine", "Desktop flow connections and their sign-in", "Passing inputs and reading outputs"],
      links: [
        { href: "/guides/power-automate-desktop-register-machine", label: "Register a machine", kind: "Guide", note: "Make it visible to cloud flows" },
        { href: "/guides/power-automate-desktop-flow-connections", label: "Desktop flow connections", kind: "Guide", note: "How the cloud signs in to the machine" },
        { href: "/guides/power-automate-run-desktop-flow-from-cloud-flow", label: "Run a desktop flow from a cloud flow", kind: "Guide", note: "Inputs, outputs and run modes" },
        { href: "/errors/nocandidatemachine-desktop-flow", label: "NoCandidateMachine", kind: "Library", note: "No machine was ready to run it" },
        { href: "/errors/expireddesktopflowconnection-connection-no-longer-valid", label: "Expired desktop flow connection", kind: "Library", note: "The connection needs signing in again" }
      ],
      checkpoint: "A cloud flow starts your desktop flow on your registered machine and gets its output back."
    },
    {
      id: "unattended",
      title: "Run unattended and at scale",
      summary: "Unattended runs sign in to the machine on their own, so the machine must be free and the credentials right. Machine groups, hosted machines and work queues let several runs share the load.",
      learn: ["Unattended runs and the sessions they need", "Machine groups and hosted machines", "Credentials in Azure Key Vault", "Work queues and the run queue"],
      links: [
        { href: "/guides/power-automate-desktop-unattended-runs", label: "Unattended runs", kind: "Guide", note: "What must be true on the machine" },
        { href: "/guides/power-automate-desktop-machine-groups", label: "Machine groups", kind: "Guide", note: "Spread runs over several machines" },
        { href: "/guides/power-automate-hosted-rpa-hosted-machines", label: "Hosted machines", kind: "Guide", note: "Let Microsoft run the machines" },
        { href: "/guides/power-automate-desktop-credentials-key-vault", label: "Credentials and Key Vault", kind: "Guide", note: "Keep passwords out of flows" },
        { href: "/guides/power-automate-work-queues", label: "Work queues", kind: "Guide", note: "Share items across runs" },
        { href: "/guides/power-automate-desktop-run-queue-monitoring", label: "Run queue and monitoring", kind: "Guide", note: "See what's waiting and what failed" },
        { href: "/errors/sessionexistsfortheuserwhenunattended-desktop-flow", label: "Session exists when unattended", kind: "Library", note: "Someone is signed in to the machine" },
        { href: "/errors/windowsidentityincorrect-credentials-invalid-desktop-flow", label: "WindowsIdentityIncorrect", kind: "Library", note: "The machine's credentials are wrong" }
      ],
      checkpoint: "Your desktop flow runs unattended on a schedule while nobody is signed in to the machine."
    },
    {
      id: "ship",
      title: "Ship it with solutions and reusable actions",
      summary: "Put desktop flows and the cloud flows that call them in a solution, move them between environments, and turn repeated steps into custom actions others can reuse.",
      learn: ["Desktop flows in solutions and version control", "Solution-aware cloud flows", "Custom actions"],
      links: [
        { href: "/guides/power-automate-desktop-alm-version-control", label: "Desktop flow ALM and versions", kind: "Guide", note: "Solutions, versions and deployment" },
        { href: "/guides/power-automate-solution-aware-cloud-flows", label: "Solution-aware cloud flows", kind: "Guide", note: "Keep the calling flow in the same solution" },
        { href: "/guides/power-automate-desktop-custom-actions", label: "Custom actions", kind: "Guide", note: "Package steps for reuse" },
        { href: "/errors#desktop-flows", label: "Desktop flow error pages", kind: "Library", note: "Every desktop flow error on the site" }
      ],
      checkpoint: "Your desktop flow and its cloud flow are in one solution and run in a second environment."
    }
  ],
  faqs: [
    { question: "Do I need to know Power Automate cloud flows before desktop flows?", answer: "It helps, because desktop flows usually start from a cloud flow. The Power Automate learning path at /start/flows covers cloud flows first." },
    { question: "Do desktop flows need a premium licence?", answer: "Running desktop flows from cloud flows needs a premium licence, and unattended runs need a Process licence or a hosted machine capacity. The licensing guide on this site explains which covers what." },
    { question: "Can desktop flows run when I'm not signed in?", answer: "Yes. That's an unattended run. The machine must have no active user session and the connection must hold valid credentials for it." }
  ]
};

export const moreLearningPaths: LearningPathDef[] = [dataverse, modelDriven, copilotStudio, powerPages, admin, desktopFlows];

export function getLearningPath(slug: string) {
  return moreLearningPaths.find((path) => path.slug === slug);
}
