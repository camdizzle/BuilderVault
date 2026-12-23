import { code, learnDoc, note, ol, p, section, table, ul, type Guide } from "./types";

// Checked on 2026-12-23 against Microsoft Learn (powerapps-docs is no longer readable on GitHub, so the live pages were read):
// - "Migrate apps from Power Apps Vibe" (power-apps/vibe/migrate-apps, updated 2026-12-01)
// - "Convert a vibe app to a code app" (power-apps/vibe/convert-vibe-to-code, updated 2026-09-04)
// - "Overview of the new Power Apps vibe experience" and the vibe FAQ
// - "Overview of plans", "Create a plan", "Generate process diagrams", "Build a solution from a plan",
//   "Create a plan from a solution" and "FAQ for plans in Power Apps" (power-apps/maker/plan-designer/*)
// - "Power Apps code apps overview", "Quickstart: Create a code app using the Power Apps CLI", "Code apps architecture",
//   "Connect your code app to data", the pa CLI reference and the pac code reference (power-apps/developer/code-apps/*)
// Several of these features are in preview or retiring. Re-check them in the monthly content review.

const published = "2026-12-23";

const vibeMigrateDoc = learnDoc("power-apps/vibe/migrate-apps", "Migrate apps from Power Apps Vibe");
const vibeConvertDoc = learnDoc("power-apps/vibe/convert-vibe-to-code", "Convert a vibe app to a code app");
const vibeFaqDoc = learnDoc("power-apps/maker/common/faq-vibe", "FAQ for Power Apps vibe experience");
const planOverviewDoc = learnDoc("power-apps/maker/plan-designer/plan-designer", "Overview of plans");
const createPlanDoc = learnDoc("power-apps/maker/plan-designer/create-plan", "Create a plan");
const processDiagramDoc = learnDoc("power-apps/maker/plan-designer/process-diagram", "Generate process diagrams");
const buildSolutionDoc = learnDoc("power-apps/maker/plan-designer/build-solution", "Build a solution from a plan");
const planFromSolutionDoc = learnDoc("power-apps/maker/plan-designer/create-plan-from-solution", "Create a plan from a solution");
const planFaqDoc = learnDoc("power-apps/maker/common/faq-plan-designer", "FAQ for plans in Power Apps");
const codeAppsOverviewDoc = learnDoc("power-apps/developer/code-apps/overview", "Power Apps code apps overview");
const codeAppsQuickstartDoc = learnDoc("power-apps/developer/code-apps/quickstart", "Quickstart: Create a code app using the Power Apps CLI");
const codeAppsArchitectureDoc = learnDoc("power-apps/developer/code-apps/architecture", "Power Apps code apps architecture");
const codeAppsDataDoc = learnDoc("power-apps/developer/code-apps/how-to/connect-to-data", "Connect your code app to data");
const paCliDoc = learnDoc("power-apps/developer/code-apps/reference/cli", "Power Apps CLI reference for code apps");
const pacCodeDoc = learnDoc("power-platform/developer/cli/reference/code", "pac code");

const solutionsLink = { href: "/guides/power-platform-solutions-explained", label: "Solutions explained" };
const connRefLink = { href: "/guides/power-platform-connection-references-environment-variables", label: "Connection references and environment variables" };
const chooserLink = { href: "/guides/power-apps-which-way-to-build-an-app", label: "Which way should I build this app?" };
const codeAppsLink = { href: "/guides/power-apps-code-apps-getting-started", label: "Get started with Power Apps code apps" };
const codeAppsDataLink = { href: "/guides/power-apps-code-apps-connect-data-alm", label: "Connect a code app to data and ship it" };
const plansLink = { href: "/guides/power-apps-plans-create-a-plan", label: "Create a plan in Power Apps" };
const buildFromPlanLink = { href: "/guides/power-apps-plans-build-solution", label: "Build a solution from a plan" };
const processDiagramLink = { href: "/guides/power-apps-plans-process-diagrams", label: "Plan process diagrams" };
const modelDrivenVsCanvasLink = { href: "/guides/model-driven-vs-canvas-apps", label: "Model-driven vs canvas apps" };

const vibeRetirement: Guide = {
  slug: "power-apps-vibe-retirement-migrate-app",
  title: "Power Apps Vibe is retiring: migrate or convert your vibe app before December 31, 2026",
  shortTitle: "Power Apps Vibe retirement: migrate your app",
  description: "What the Power Apps Vibe retirement means, the dates, and the three ways to keep a vibe app: one-click migration to Copilot Studio, a manual rebuild in Copilot Studio or Copilot Cowork, or converting it to a code app you own.",
  eyebrow: "Power Apps how-to",
  keywords: ["Power Apps vibe retirement", "Power Apps vibe migrate app", "vibe.powerapps.com retiring", "migrate vibe app to Copilot Studio", "convert vibe app to code app", "Power Apps vibe download source", "Power Apps vibe end of life"],
  published,
  updated: published,
  quickAnswer: "Power Apps Vibe is retiring. Editing ended on November 30, 2026. Until December 31, 2026 you can only migrate or download your apps, and after that they can't be opened. To keep a vibe app, either select Migrate app in Vibe to move it to Copilot Studio in one click, download its source and rebuild it with a prompt in Copilot Studio or Copilot Cowork, or download the source and convert it to a Power Apps code app you maintain in your own code editor. Your Dataverse and SharePoint data stays where it is, but sharing and app links don't carry over.",
  sections: [
    section(
      "dates",
      "The retirement dates",
      table(
        ["Period", "What you can do with a vibe app"],
        ["Until November 30, 2026", "Edit, migrate or download"],
        ["December 1 to 31, 2026", "Migrate or download only. Editing is no longer available"],
        ["After December 31, 2026", "Nothing. Vibe apps can't be opened"]
      ),
      p("Microsoft's replacement is building apps in **Copilot Studio** (the **App** tile) and in **Copilot Cowork**. Your original app stays in Vibe, unchanged, until the retirement, so migrating doesn't break anyone still using it in December."),
      note("The data your app uses isn't deleted by the retirement. Dataverse tables and SharePoint lists stay where they are. It's the app itself, and any **draft** tables you never published, that you lose.")
    ),
    section(
      "choose",
      "Pick a way to keep the app",
      table(
        ["Option", "Best when", "Where it ends up", "Cost"],
        ["One-click migration", "You want the same app with the least work", "Copilot Studio, same environment as the original", "Copilot Credits"],
        ["Manual rebuild", "One-click isn't available to you, or you want it in Copilot Cowork", "Copilot Studio or Copilot Cowork, a personal developer environment by default", "Copilot Credits"],
        ["Convert to a code app", "You want to own the source code and edit it in an IDE", "A Power Apps code app in an environment you choose", "Code app licensing for users"]
      ),
      p("Copilot Studio needs app creation turned on (the **App** tile is on by default, but an admin can turn it off). Copilot Cowork needs a Microsoft 365 Copilot licence with Cowork turned on for the organisation. A converted code app needs an environment where an admin has turned on code apps. See [code apps](/guides/power-apps-code-apps-getting-started) for the licence users need.")
    ),
    section(
      "one-click",
      "Option 1: one-click migration to Copilot Studio",
      ol(
        "Sign in to the Power Apps Vibe preview site (vibe.preview.powerapps.com). You need to be able to edit the app, which usually means you're its author.",
        "Open the app and select **Edit**. A migration dialog appears.",
        "Select **Yes, migrate**. If you closed the dialog, select **Migrate app** on the command bar.",
        "Wait several minutes and keep the tab open.",
        "When the success message appears, copy the prompt exactly as shown. Don't retype it.",
        "Select the **Microsoft Copilot Studio** link in the dialog, or open Copilot Studio, make sure **New experience** is on, and select the **App** tile.",
        "Paste the prompt and select **Submit**.",
        "Test the app in preview. From the app's dropdown, review **Data** and **Connections**, and compare it with the original.",
        "Select **Publish**, then **Share** it again with your users."
      ),
      p("The migration copies screens, navigation, components and logic, reconnects your data connections, and creates the new app in the same environment. It doesn't copy who the app was shared with or its link."),
      note("One-click migration has been rolling out worldwide since November 4, 2026. If you don't see **Migrate app**, use the manual rebuild below.")
    ),
    section(
      "manual",
      "Option 2: rebuild from the source in Copilot Studio or Cowork",
      ol(
        "In Vibe, open the app for editing and **Publish** any draft tables first. Draft tables aren't migrated.",
        "Collect what the prompt needs. For Dataverse: the environment ID and each table's logical name (in Power Apps, open the table and use **Tools** > **Copy logical name**). For SharePoint: the site address and list names.",
        "Open the app, select **Edit**, then **Download source**. Keep the .zip as it is. Don't extract it.",
        "In Copilot Studio, select the **App** tile (or **Apps** > **New app**). In Copilot Cowork, type `/app` and a space in the message box.",
        "Paste Microsoft's migration prompt from the migrate article, filled in with your details, and attach the .zip in the same message.",
        "Submit, answer any follow-up questions and approve data access.",
        "If the agent builds in stages, reply **Continue with the deferred items** until it's done.",
        "Check **Data** and **Connections**, test with real records, then publish and share."
      ),
      p("Two rules from Microsoft's prompt advice matter most: say you're migrating your own app (not building something \"similar to\" it), and use table logical names, not display names."),
      note("Rebuilt apps can't connect to Dataverse tables in the default environment (environment IDs that start with Default-). Attachments must be 10 MB or smaller. If the .zip is too big, remove the node_modules and dist folders and compress it again.")
    ),
    section(
      "code-app",
      "Option 3: convert it to a code app",
      p("This turns the vibe app into a Power Apps code app: a normal TypeScript project you edit in Visual Studio Code, keep in source control and publish with the Power Apps CLI. You need Node.js LTS, the Power Apps CLI and an environment with code apps turned on."),
      ol(
        "In Vibe, open the app, select **Edit**, then **Download source**, and extract the .zip.",
        "In the extracted apps folder, open the folder named after your app in your editor.",
        "Open power.config.json. If it has connectionReferences or databaseReferences, copy those properties and everything after them somewhere safe. Then delete power.config.json.",
        "In a terminal in the app folder, run the commands below.",
        "When `pa app init` asks, pick the environment that holds the app's Dataverse tables or other resources, and enter a display name.",
        "Paste the properties you saved into the new power.config.json and check it's still valid JSON.",
        "Run the app locally, open the **Local Play** address in the browser profile you use for Power Platform, and test the data.",
        "Build and push it. The push returns the new app's Power Apps address."
      ),
      code(`npm install --save-dev "oxlint-tsgolint@^7.0.2001" --allow-remote=all
pa app init
pa app run
npm run build
pa app push`, "Terminal, in the app folder"),
      note("Vibe apps can load images from Microsoft content delivery addresses. Microsoft lists three hosts to allow in the code app's Content Security Policy, or converted images may not show. They're in the convert article linked under Sources.")
    ),
    section(
      "after",
      "After you move the app",
      ul(
        "Test with existing records, not sample data. If the new app shows sample data, give the agent the environment ID and table logical names again.",
        "Share the new app. Nobody gets access from the old app's sharing.",
        "Send users the new link and retire the old one before December 31.",
        "Expect small look-and-feel differences: custom web fonts are swapped for a supported font, and colours are matched to the closest tested theme."
      )
    )
  ],
  faqs: [
    { question: "When does Power Apps Vibe stop working?", answer: "Editing ended on November 30, 2026. From December 1 to December 31, 2026 you can only migrate or download apps. After December 31, 2026 vibe apps can't be opened." },
    { question: "Will I lose my data when Vibe retires?", answer: "Not your published data. Dataverse tables and SharePoint lists stay where they are. Draft tables that were never published aren't migrated, so publish them before you move the app." },
    { question: "Does migration keep my app's sharing?", answer: "No. Migration creates a new app. Share it again after you publish it, and send users the new link." },
    { question: "What replaces Power Apps Vibe?", answer: "Microsoft points makers to building apps in Copilot Studio and Copilot Cowork. If you want to own the code, convert the app to a Power Apps code app instead." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [codeAppsLink, chooserLink, { href: "/guides/copilot-studio-licensing-copilot-credits", label: "Copilot Credits explained" }],
  sources: [vibeMigrateDoc, vibeConvertDoc, vibeFaqDoc]
};

const createPlan: Guide = {
  slug: "power-apps-plans-create-a-plan",
  title: "Plans in Power Apps: turn a business problem into a solution with Copilot",
  shortTitle: "Create a plan in Power Apps",
  description: "How Plans in Power Apps work: describe a business problem, let the Requirements, Data and Solution agents propose roles, tables and apps, save the tables to a solution, and share or export the plan.",
  eyebrow: "Power Apps how-to",
  keywords: ["Power Apps plans", "Power Apps plan designer", "Start with a plan Power Apps", "Power Apps Copilot plan", "Power Apps requirements agent", "Power Apps data agent", "create a plan Power Apps"],
  published,
  updated: published,
  quickAnswer: "On the Power Apps home page, select Start with a plan, then Create a plan, describe the business problem and select Generate. Three agents work through it in order: the Requirements Agent proposes user roles and needs, the Data Agent proposes Dataverse tables, and the Solution Agent proposes apps, flows and agents. Accept each stage with Looks good or change it with Edit, then select Save tables to store the tables and the plan in a solution. Plans are generally available, on by default, and need an environment with Dataverse.",
  sections: [
    section(
      "what",
      "What a plan is",
      p("A plan is a Copilot-written design document for a Power Platform solution. You describe the problem in plain language, optionally with images such as a process diagram, a data model or a screenshot of an old app, and the plan proposes the user roles, the data model and the technology. From there it can create Dataverse tables, canvas and model-driven apps, Power Pages sites, cloud flows and Copilot Studio agents."),
      p("The plan stays useful after the build: Microsoft describes it as documentation you can come back to, and you can export it to PDF.")
    ),
    section(
      "before",
      "Before you start",
      ul(
        "The environment needs a Dataverse database.",
        "Plans are generally available and turned on by default. Only Microsoft Support can turn them off for a tenant.",
        "System administrators, system customizers and environment makers see **Start with a plan**. Environment makers are sent to their own developer environment when they save tables.",
        "Custom security roles need read access to Plan, Publisher, Entity, Attribute, Solution and Relationship to create a plan, and create access on Entity to save tables.",
        "The description, including images, can be up to 4,000 tokens, about 3,000 words of text."
      ),
      note("If the current environment doesn't qualify, Power Apps routes you to your own developer environment when one is available. Otherwise switch to an environment where you can create tables.")
    ),
    section(
      "create",
      "Create the plan",
      ol(
        "Sign in to Power Apps and select **Start with a plan** on the home screen.",
        "Select **Create a plan**.",
        "Describe the business problem end to end, including who uses it and what each person does, then select **Generate**. Example: \"Employees need to log vacation days, and managers need to approve them.\"",
        "If you attach an image, say what it is and how to use it, such as \"Use the ERD attached.\""
      )
    ),
    section(
      "stages",
      "Work through the three stages",
      table(
        ["Stage", "Agent", "What you review"],
        ["User requirements", "Requirements Agent", "User roles, a description of each, and their needs. A process diagram appears on the right"],
        ["Data model", "Data Agent", "Suggested tables with columns, data types and relationships"],
        ["Technology proposal", "Solution Agent", "Which apps, flows and agents to build, and which roles and tables each serves"]
      ),
      p("At each stage select **Looks good** to move on, or **Edit** to change it inline or by asking Copilot, for example \"Add an HR admin role\". For the data model, **Show details** opens the data workspace, where you can edit tables, relationships and the diagram yourself. Select **Back** to return to the plan.")
    ),
    section(
      "save",
      "Save the tables and the plan",
      ol(
        "Select **Save tables**.",
        "Enter a solution name (letters, numbers and underscores only) and choose a publisher, or pick an existing solution.",
        "Select **Save**. The plan is stored in that solution, and the **Objects** view lets you switch between the plan and the solution."
      ),
      p("When you see **Ready to build your solution**, carry on with [building the apps and flows](/guides/power-apps-plans-build-solution).")
    ),
    section(
      "share",
      "Share, export and collaborate",
      ul(
        "Select **Share**, then **Share** again, add people or security groups, and choose **Viewer** (view only) or **Co-Owner** (use, edit and share, but not delete or change owners).",
        "If plan-level security roles are turned on in the admin center, a system admin can give the right privileges while sharing. Otherwise grant them yourself.",
        "Select **Share** > **Export as a PDF** for a copy of the document side of the plan. The diagram side isn't included.",
        "Up to 100 people can be in a plan at once, but only one can edit at a time. The first person in edits, and the rest are read-only until they leave or go idle."
      ),
      p("Find your plans again from **Plans** in the left navigation, under **Your plans**.")
    )
  ],
  faqs: [
    { question: "Do Power Apps plans need Dataverse?", answer: "Yes. Microsoft lists a Dataverse database in the environment as a requirement, because the plan creates Dataverse tables and saves itself in a solution." },
    { question: "Can I turn off plans in Power Apps?", answer: "Plans are on by default and generally available. A tenant admin has to contact Microsoft Support to turn them off." },
    { question: "Can two people edit a plan at the same time?", answer: "No. Up to 100 people can have it open, but only one person can edit at a time. Others are read-only until the editor leaves or is inactive." },
    { question: "Where is a plan stored?", answer: "When you select Save tables, the plan is stored in the solution you choose, alongside the tables it created." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [buildFromPlanLink, processDiagramLink, solutionsLink, chooserLink],
  sources: [planOverviewDoc, createPlanDoc, planFaqDoc]
};

const processDiagrams: Guide = {
  slug: "power-apps-plans-process-diagrams",
  title: "Process diagrams in Power Apps plans: read, edit and validate the process map",
  shortTitle: "Plan process diagrams",
  description: "How the process diagram in a Power Apps plan works: process stages and process maps, the node types, how to add steps and decisions, why changes need validating, and the limits Microsoft documents.",
  eyebrow: "Power Apps how-to",
  keywords: ["Power Apps plan process diagram", "Power Apps process map", "plan designer process map", "Power Apps plans validate changes", "Copilot process diagram Power Apps"],
  published,
  updated: published,
  quickAnswer: "When a plan generates its user requirements, a process diagram appears on the right. It has two levels: process stages give the overview, and View process on a stage opens its process map with steps, events and decisions, each labelled with the role that does it. You can add steps and decisions, connect and delete nodes, or describe changes in plain language. Manual edits aren't saved until you select Validate changes, so make three to five at a time.",
  sections: [
    section(
      "levels",
      "The two levels",
      table(
        ["Level", "What it shows", "How to open it"],
        ["Process stages", "The processes behind the business problem and user stories", "Shown by default once requirements exist"],
        ["Process map", "Steps, events and decision points for one process, each with the responsible role", "Select **View process** on a process tile"]
      ),
      p("Turn the diagram toggle off to see the plan overview instead. You can include an image of an existing process when you create the plan, but Microsoft warns the plan may copy it closely, which leaves less room for a better design.")
    ),
    section(
      "nodes",
      "Node types",
      table(
        ["Type", "Kinds"],
        ["Events", "Start, intermediate and end"],
        ["Gateways", "Exclusive: one path based on conditions"],
        ["Activities", "Task"]
      )
    ),
    section(
      "edit",
      "Edit a process map",
      ol(
        "Open the process map with **View process**.",
        "Use **Add step** or **Add decision**. A decision can be yes/no, run several branches at once, or run every branch whose condition matches.",
        "Drag from a node's anchor to another node to connect them. Select a node and **Delete** it, or remove a connecting line with Backspace.",
        "Select **Validate changes**. Copilot merges your edits into the process. Nothing is saved until you do this."
      ),
      p("For bigger changes, describe them in plain language instead, for example \"Add a step where HR checks the balance before the manager approves\". Copilot regenerates the map."),
      note("Microsoft recommends batching three to five manual changes per validation. For more than five, try a plain-language update first.")
    ),
    section(
      "limits",
      "Limits",
      ul(
        "You can't add events by hand. Use **Add event** only where it's offered, or ask Copilot.",
        "You can't change a node's type. Delete it and add the right kind.",
        "Only one set of changes can be validated at a time.",
        "The process doesn't directly change the technology proposal. Edit the proposal separately if the process changes what you need to build."
      )
    )
  ],
  faqs: [
    { question: "Why did my process diagram changes disappear?", answer: "Manual changes to a plan's process map aren't saved until you select Validate changes. Copilot then merges them into the process." },
    { question: "Does editing the process diagram change the apps the plan proposes?", answer: "No. Microsoft lists this as a limitation: the process doesn't directly affect the technology proposal. Update the proposal separately." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [plansLink, buildFromPlanLink],
  sources: [processDiagramDoc, createPlanDoc]
};

const buildFromPlan: Guide = {
  slug: "power-apps-plans-build-solution",
  title: "Build a solution from a Power Apps plan, or write a plan for an existing solution",
  shortTitle: "Build a solution from a plan",
  description: "Turn a saved Power Apps plan into real apps, flows, Power Pages sites and Copilot Studio agents, reuse apps you already have, and generate a plan that documents an existing solution.",
  eyebrow: "Power Apps how-to",
  keywords: ["build solution from plan Power Apps", "Power Apps plan create app", "Power Apps plan Copilot Studio agent", "create plan from solution", "document Power Platform solution Copilot", "Power Apps plans existing app"],
  published,
  updated: published,
  quickAnswer: "After Save tables, each proposed technology in the plan has a Create button. A canvas app opens in Power Apps Studio with a screen per table, a model-driven app opens in the app designer with the tables added, a Power Pages site opens in design studio, a cloud flow opens with a prefilled description, and an agent opens in Copilot Studio with the plan's tables as knowledge. Save and publish each one. To document something you already built, go to Solutions and use Create plan from a solution.",
  sections: [
    section(
      "create",
      "Create each item from the plan",
      table(
        ["Item", "What Create gives you", "Then"],
        ["Canvas app", "A data-connected app with a responsive screen per recommended table and a welcome screen", "Save and publish"],
        ["Model-driven app", "The modern app designer with the plan's tables added", "Save and publish"],
        ["Power Pages site", "Design studio with layout, pages and domain set up", "Save to the plan's solution, then publish"],
        ["Cloud flow", "The describe-it flow builder, prefilled with the problem, user story, flow description and data sources", "Review, save and turn on"],
        ["Copilot Studio agent", "A new agent with name, description and instructions filled in, and all plan tables added as knowledge", "Add triggers or tools, test and publish"]
      ),
      note("A Power Pages site needs the System administrator role in the environment and permission to register an app in Microsoft Entra ID. Plans can recommend Power BI dashboards, but connecting a report to the plan's context isn't supported.")
    ),
    section(
      "solution",
      "Keep everything in one solution",
      p("The plan already lives in a solution. When you save a plan to a new solution, select **Set this as your preferred solution in this environment** so that the apps, flows and sites you create next land in the same solution by default. That keeps the whole design together for [moving it between environments](/guides/power-platform-solutions-explained).")
    ),
    section(
      "existing",
      "Use apps you already have",
      ul(
        "To swap a proposed app for one you've built, select **Replace** on its tile and pick the app.",
        "To add an app the plan didn't propose, select **Add technology** and pick it.",
        "Existing apps aren't copied into the plan's new solution. Use the solution view to see which solutions they're in."
      )
    ),
    section(
      "document",
      "Write a plan for an existing solution",
      p("A plan can also be generated from something already built, which gives you a document of the business problem, user roles and stories, data model and technologies. That's useful for a handover or for a solution nobody wrote down."),
      ol(
        "In Power Apps, select **Solutions**.",
        "Select **Create plan from a solution**, or select a solution and then **Commands** > **Create a plan**.",
        "Select **Select solution**, choose one, then select **Create plan**.",
        "Save the plan. For an unmanaged solution it's saved in the same solution. For a managed solution, it goes into a new unmanaged solution by default."
      ),
      note("The solution needs at least one app and one table. Microsoft recommends against creating a plan from the default solution.")
    )
  ],
  faqs: [
    { question: "Can a Power Apps plan create Copilot Studio agents?", answer: "Yes. Selecting Create on an agent opens Copilot Studio with the name, description and instructions filled in, and every table the plan created added as a knowledge source. You then test and publish it." },
    { question: "Can I create a plan for an app I already built?", answer: "Yes. In Solutions, use Create plan from a solution. The solution needs at least one app and one table." },
    { question: "Does a plan create Power BI reports?", answer: "It can recommend Power BI dashboards, but Microsoft says connecting a Power BI report with the plan's context isn't currently supported." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [plansLink, solutionsLink, { href: "/guides/power-apps-build-first-model-driven-app", label: "Build your first model-driven app" }, { href: "/guides/hand-over-power-automate-flows-when-someone-leaves", label: "Hand over flows when someone leaves" }],
  sources: [buildSolutionDoc, planFromSolutionDoc, planFaqDoc]
};

const codeAppsStart: Guide = {
  slug: "power-apps-code-apps-getting-started",
  title: "Power Apps code apps: build a React or TypeScript app that runs on Power Platform",
  shortTitle: "Get started with Power Apps code apps",
  description: "What Power Apps code apps are, who they're for, the environment setting and licences they need, and how to create, run, publish and share your first one with the Power Apps CLI.",
  eyebrow: "Power Apps how-to",
  keywords: ["Power Apps code apps", "Power Apps code app quickstart", "pa app init", "pa app push", "Power Apps CLI npm", "Power Apps React app", "Enable code apps", "pac code init"],
  published,
  updated: published,
  quickAnswer: "A code app is a single-page web app you write yourself, for example in React and TypeScript, that Power Platform hosts like a canvas app. It gets Entra sign-in, 1,500+ connectors, sharing, DLP and Conditional Access. An admin turns on Enable code apps for the environment, and users need a Power Apps Premium licence (or pay-as-you-go, an App Pass or a qualifying Dynamics licence). Start from Microsoft's Vite template, run pa app init to link it to an environment, pa app run to test locally, then npm run build and pa app push to publish.",
  sections: [
    section(
      "what",
      "What a code app is, and when to use one",
      p("Canvas and model-driven apps are built in a designer. A code app is built in your own editor with web code, then published into Power Platform. The Power Apps host signs users in and loads the app, and the client library gives your code typed access to connectors."),
      table(
        ["Choose a code app when", "Stay with canvas or model-driven when"],
        ["Your team writes web code and wants source control, code review and npm packages", "Makers without web development experience will maintain it"],
        ["You need a custom UI a designer can't produce", "A form-over-data app or standard screens are enough"],
        ["You want to bring an existing single-page app onto Power Platform governance", "You need SharePoint forms, Power BI integration or Power Apps for Windows, which code apps don't support"]
      ),
      p("Still deciding? See [which way to build an app](/guides/power-apps-which-way-to-build-an-app).")
    ),
    section(
      "setup",
      "Set up the environment and licences",
      ol(
        "An admin opens the Power Platform admin center, goes to **Manage** > **Environments**, selects the environment, then **Settings** > **Product** > **Features**.",
        "Under **Power Apps code apps**, turn on **Enable code apps** and select **Save**.",
        "Make sure users who'll run the app have Power Apps Premium, or the environment uses pay-as-you-go, an App Pass, auto-claim of premium licences, or Dynamics licences with Power Apps use rights."
      ),
      p("On your own machine you need an editor such as Visual Studio Code, Node.js LTS, Git and the Power Apps CLI.")
    ),
    section(
      "create",
      "Create and run your first code app",
      p("These commands follow Microsoft's quickstart. They create a project from the Vite template, install the CLI and client library, and link the project to an environment. `pa app init` asks you to sign in if you aren't already."),
      code(`npx degit github:microsoft/PowerAppsCodeApps/templates/vite my-app
cd my-app
npm install --global @microsoft/power-apps-cli
npm install --global @microsoft/power-apps
npm install
pa app init --display-name "My first code app" --environment-id <environment-id>
pa app run`, "Terminal"),
      p("`pa app run` starts the local host. Open the address labelled **Local Play** in the same browser profile you use for your Power Platform tenant."),
      note("Chrome and Edge block public sites from calling local addresses by default. If Local Play can't reach your machine, allow the permission the browser asks for, or ask IT about the browser policy.")
    ),
    section(
      "publish",
      "Publish and share it",
      code(`npm run build
pa app push
pa app share --principal person@contoso.com --access play`, "Terminal"),
      ul(
        "`pa app push` publishes the compiled app and returns its Power Apps address. Each push is a new version.",
        "Share from make.powerapps.com like any app, or with `pa app share`. Use `--access edit` only for people (or a service principal) who need to push new versions.",
        "Code apps follow canvas app sharing limits, and guests can be shared with, as with canvas apps."
      )
    ),
    section(
      "files",
      "What's in the project",
      table(
        ["Part", "What it does"],
        ["Your code", "The single-page app itself, in HTML or TypeScript/JavaScript"],
        ["@microsoft/power-apps", "The client library: APIs for the host, and the generated models and services for connectors"],
        ["power.config.json", "Metadata the CLI and library use for connections and publishing. Your app code doesn't need to read it"],
        ["Power Apps host", "Signs users in, loads the app, and shows a message if it fails to load"]
      )
    ),
    section(
      "cli",
      "pa or pac code?",
      p("Older articles use `pac code init`, `pac code run` and `pac code push` from the Power Platform CLI. Microsoft's pac code reference now says the npm-based Power Apps CLI (the `pa` commands, included from Power Apps SDK 1.0.4) will replace them, and they'll be deprecated. Use `pa` for new projects. The option names differ, for example `--display-name` in `pa app init` but `--displayName` in `pac code init`, so don't mix the two.")
    ),
    section(
      "limits",
      "Limits to know before you start",
      ul(
        "No Power Platform Git integration. Keep the source in your own Git repository instead.",
        "Not supported in Power Apps for Windows, and some features differ in the Power Apps mobile app.",
        "No SharePoint forms integration and no Power BI data integration, though a code app can be embedded in a report with the Power Apps visual.",
        "The Excel Online (Business) and Excel Online (OneDrive) connectors aren't supported yet.",
        "To restrict access by IP address, use Conditional Access. The storage SAS IP binding setting doesn't apply."
      )
    )
  ],
  faqs: [
    { question: "What licence do Power Apps code apps need?", answer: "Users who run a code app need Power Apps Premium, or the environment must use pay-as-you-go, an App Pass, auto-claim of premium licences, or Dynamics licences that include Power Apps use rights." },
    { question: "How do I turn on code apps?", answer: "In the Power Platform admin center, open the environment, go to Settings, Product, Features, and turn on Enable code apps under Power Apps code apps." },
    { question: "Should I use pac code or pa app commands?", answer: "Use the npm-based pa commands. Microsoft says they will replace the pac code commands, which will be deprecated in a future release." },
    { question: "Can code apps use Power Platform connectors?", answer: "Yes. Adding a data source generates typed TypeScript models and services for the connector. All connectors are supported except the two Excel Online connectors." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [codeAppsDataLink, chooserLink, modelDrivenVsCanvasLink, { href: "/guides/power-apps-first-pcf-code-component", label: "Build your first PCF code component" }, { href: "/guides/power-pages-code-sites-single-page-apps", label: "Power Pages code sites" }],
  sources: [codeAppsOverviewDoc, codeAppsQuickstartDoc, codeAppsArchitectureDoc, pacCodeDoc]
};

const codeAppsData: Guide = {
  slug: "power-apps-code-apps-connect-data-alm",
  title: "Connect a Power Apps code app to data, then move it through environments",
  shortTitle: "Connect a code app to data and ship it",
  description: "Add connectors, SharePoint and SQL tables, stored procedures, Dataverse APIs and cloud flows to a Power Apps code app with the pa CLI, call the generated services from TypeScript, and use connection references and solutions to deploy it.",
  eyebrow: "Power Apps how-to",
  keywords: ["code app add data source", "pa app add data-source", "Power Apps code app SharePoint", "Power Apps code app SQL", "code app connection reference", "pa app push solution-id", "Power Apps code app Office 365 Users"],
  published,
  updated: published,
  quickAnswer: "Find or create a connection with pa connection list, then run pa app add data-source with the connector and connection. For tabular connectors such as SharePoint and SQL, also pass --dataset and --table. The CLI generates a typed model and service file you import and call from TypeScript. For apps that move between environments, add data sources with --connection-ref and --solution-id instead of a personal connection, and publish into a solution with pa app push --solution-id.",
  sections: [
    section(
      "connection",
      "Step 1: find or create a connection",
      code(`pa connection list
pa connector list --search "Office 365 Users"
pa connection create --connector shared_office365users`, "Terminal"),
      p("Connections belong to the environment you linked with `pa app init`. Copy the connection ID you want to use.")
    ),
    section(
      "add",
      "Step 2: add the data source",
      p("For a connector that's a set of actions, such as Office 365 Users:"),
      code(`pa app add data-source --connector shared_office365users --connection-id <connection-id>`, "Actions connector"),
      p("For tabular connectors such as SharePoint and SQL Server, find the dataset (the site or database) and table first:"),
      code(`pa connection list-datasets --connector <connector-id> --connection-id <connection-id>
pa connection list-tables --connector <connector-id> --connection-id <connection-id> --dataset <dataset>
pa app add data-source --connector <connector-id> --connection-id <connection-id> --dataset <dataset> --table <table>`, "Tabular connector"),
      table(
        ["To add", "Use"],
        ["A SQL stored procedure", "`--dataset` with `--procedure`, after `pa connection list-procedures`"],
        ["SharePoint or SQL actions rather than tables", "`--as action`"],
        ["A Dataverse API operation", "`pa app find-dataverse-api --search` then `pa app add dataverse-api --api-name`"],
        ["A cloud flow", "`pa app list-flows` then `pa app add flow --flow-id`"]
      ),
      note("Adding a data source checks your organisation's DLP and connector policies. A blocked connector can't be added, and blocked actions are skipped with a message saying how many.")
    ),
    section(
      "call",
      "Step 3: call it from your code",
      p("Each data source gets a generated model (the types) and service (the calls). Microsoft's examples import them like this:"),
      code(`import { Office365UsersService } from './generated/services/Office365UsersService';
import type { User } from './generated/models/Office365UsersModel';

const profile = await Office365UsersService.MyProfile_V2("id,displayName,jobTitle,userPrincipalName");`, "TypeScript"),
      p("Tabular services get create, update, delete, get and getall methods. When the table's columns change, regenerate the files:"),
      code(`pa app refresh data-source --name <data-source-name>`, "Terminal")
    ),
    section(
      "alm",
      "Step 4: make it portable with connection references",
      p("A connection ID ties the app to one person's connection in one environment. For an app that goes from development to test to production, add data sources through a [connection reference](/guides/power-platform-connection-references-environment-variables) in a solution instead:"),
      code(`pa solution list
pa connection list-references --solution-id <solution-id>
pa app add data-source --connector <connector-id> --connection-ref <connection-reference-logical-name> --solution-id <solution-id>
pa app push --solution-id <solution-id>`, "Terminal"),
      ul(
        "Use the connection reference's logical name, not its display name.",
        "`pa app push --solution-id` adds the app to that solution, which you then export or deploy with pipelines like any other solution.",
        "For automated builds, `pa app push --non-interactive` publishes as a service principal. Share the app with that service principal with edit access first, using its Enterprise Application object ID."
      )
    ),
    section(
      "governance",
      "What admins still control",
      ul(
        "Users see a consent dialog for connector permissions, unless an admin suppresses it for Microsoft or custom OAuth connectors.",
        "DLP is enforced when the app launches, and the app can be quarantined like a canvas app.",
        "Conditional Access can target an individual code app.",
        "Health metrics appear in the admin center and the maker portal."
      )
    )
  ],
  faqs: [
    { question: "How do I add SharePoint to a Power Apps code app?", answer: "Run pa app add data-source with the SharePoint connector, your connection ID, the site as --dataset and the list as --table. Use pa connection list-datasets and list-tables to find the right values." },
    { question: "Where are the generated files for a code app data source?", answer: "The CLI generates a typed model and a service file for each data source under the project's generated folders. Microsoft's examples import them from generated/services and generated/models." },
    { question: "How do I deploy a code app to another environment?", answer: "Add data sources through connection references in a solution, publish with pa app push --solution-id, then move the solution with export and import or a pipeline." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [codeAppsLink, connRefLink, { href: "/guides/power-platform-pipelines-guide", label: "Power Platform pipelines" }],
  sources: [codeAppsDataDoc, paCliDoc, codeAppsOverviewDoc]
};

export const newPowerAppsGuides: Guide[] = [vibeRetirement, createPlan, processDiagrams, buildFromPlan, codeAppsStart, codeAppsData];
