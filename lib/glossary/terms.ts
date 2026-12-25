// The Power Platform glossary at /glossary. Each term has a short plain-text definition and, where the site has one,
// a link to the page that explains it best. Terms with `detail` also get their own page at /glossary/<slug>.
// Definitions were checked on 2026-12-02, and terms added on 2026-12-25, against the Microsoft Learn pages cited on the matching guides and reference pages.

export const glossaryProducts = [
  "Power Apps",
  "Power Fx",
  "Power Automate",
  "Dataverse",
  "Copilot Studio",
  "Power Pages",
  "Admin and ALM",
  "Across the platform"
] as const;

export type GlossaryProduct = (typeof glossaryProducts)[number];

export type GlossaryTerm = {
  slug: string;
  term: string;
  product: GlossaryProduct;
  /** One to three plain-text sentences. */
  definition: string;
  /** Other names people search for, including old names. */
  aka?: string[];
  link?: { href: string; label: string };
  /** Paragraphs for the term's own page. Supports `code`, **bold** and [label](/path) links. */
  detail?: string[];
  /** Extra links for the term's own page. */
  related?: Array<{ href: string; label: string }>;
};

const t = (
  slug: string,
  term: string,
  product: GlossaryProduct,
  definition: string,
  link?: [string, string],
  aka?: string[]
): GlossaryTerm => ({ slug, term, product, definition, aka, link: link ? { href: link[0], label: link[1] } : undefined });

const terms: GlossaryTerm[] = [
  // Power Apps
  t("canvas-app", "Canvas app", "Power Apps", "An app where you design every screen yourself, dragging controls onto a canvas and writing Power Fx formulas. It can use almost any data source through connectors.", ["/guides/model-driven-vs-canvas-apps", "Model-driven vs canvas apps"]),
  t("model-driven-app", "Model-driven app", "Power Apps", "An app whose screens are generated from Dataverse tables, forms, views and the site map. You design the data and process, and the layout follows.", ["/start/model-driven", "Model-driven apps learning path"]),
  t("custom-page", "Custom page", "Power Apps", "A page built in the canvas designer that opens inside a model-driven app, for screens forms and views can't provide.", ["/guides/model-driven-custom-pages", "Custom pages guide"]),
  t("code-app", "Code app", "Power Apps", "An app built with a code-first web framework and run on Power Platform, using its connectors and governance. Aimed at professional developers."),
  t("control", "Control", "Power Apps", "A building block on a canvas app screen, such as a button, text input, gallery or form. Each control has properties set by formulas.", ["/controls", "Canvas app controls reference"]),
  t("property", "Property", "Power Apps", "A setting on a control, screen or the app, such as Text, Visible or OnSelect. Data properties hold values; behaviour properties, which start with On, run actions."),
  t("behavior-formula", "Behaviour formula", "Power Apps", "A formula in a property such as OnSelect or OnVisible that runs when something happens, and can change state with functions like Set, Patch and Navigate.", undefined, ["action formula"]),
  t("gallery", "Gallery", "Power Apps", "A control that repeats a template for each record in a table, used to show lists and cards.", ["/controls/gallery", "Gallery control"]),
  t("form-control", "Form (Edit and Display)", "Power Apps", "A control that shows one record from a data source, in cards, and saves it with SubmitForm.", ["/controls/edit-form-display-form", "Edit and Display form"]),
  t("data-card", "Data card", "Power Apps", "One field inside a form. A card's Default shows the value and its Update gives the value SubmitForm saves.", ["/controls/card", "Data card"]),
  t("container", "Container", "Power Apps", "A control that groups other controls. Horizontal and vertical containers lay out their children automatically, for responsive apps.", ["/controls/containers", "Containers"]),
  t("component", "Component", "Power Apps", "A reusable group of controls with its own input and output properties, which can be shared across apps through a component library.", ["/guides/power-apps-component-libraries", "Component libraries guide"]),
  t("component-library", "Component library", "Power Apps", "A special app that holds components so several canvas apps can use, and receive updates to, the same ones.", ["/guides/power-apps-component-libraries", "Component libraries guide"]),
  t("pcf", "Power Apps component framework (PCF)", "Power Apps", "A framework for building code components in TypeScript that work in model-driven and canvas apps.", ["/guides/power-apps-first-pcf-code-component", "Your first PCF component"], ["code component"]),
  t("modern-controls", "Modern controls", "Power Apps", "Canvas app controls based on Microsoft's Fluent design, with themes, better accessibility and performance.", ["/guides/power-apps-modern-controls-themes", "Modern controls and themes"]),
  t("connector", "Connector", "Across the platform", "A wrapper around a service's API that lets apps, flows and agents use it, such as SharePoint, Outlook or SQL Server. Connectors are standard, premium or custom.", ["/guides/power-platform-licensing-for-makers", "Which connectors are premium"]),
  t("connection", "Connection", "Across the platform", "A signed-in instance of a connector, belonging to a person or service account. Apps and flows run their actions through connections."),
  t("premium-connector", "Premium connector", "Across the platform", "A connector that needs a premium Power Apps or Power Automate licence, such as Dataverse, SQL Server and HTTP.", ["/guides/power-platform-licensing-for-makers", "Licensing for makers"]),
  t("custom-connector", "Custom connector", "Across the platform", "A connector you define for an API that has no built-in connector, by describing its actions and authentication.", ["/guides/power-automate-custom-connector-quick-start", "Custom connector quick start"]),
  t("data-source", "Data source", "Power Apps", "A table or list an app reads or writes, reached through a connector, such as a SharePoint list or Dataverse table.", ["/guides/choose-data-source-power-apps", "Choose a data source"]),
  t("collection", "Collection", "Power Fx", "A table held in the app's memory, created with Collect or ClearCollect. Useful for local data, not a replacement for a real data source.", ["/functions/collect", "Collect and ClearCollect"]),
  t("app-onstart", "App.OnStart", "Power Apps", "A behaviour formula that runs once when the app opens. Heavy work there slows app start; named formulas are often better.", ["/guides/power-apps-faster-app-start-concurrent-onstart", "Faster app start"]),
  t("app-formulas", "App.Formulas", "Power Fx", "The app property where named formulas are defined.", ["/guides/power-fx-named-formulas-explained", "Named formulas explained"]),
  t("app-checker", "App checker", "Power Apps", "A Power Apps Studio pane that lists formula errors, accessibility issues and performance warnings in a canvas app.", ["/guides/power-apps-live-monitor-app-checker", "Live monitor and app checker"]),
  t("live-monitor", "Live monitor", "Power Apps", "A tool that records what an app does as it runs, such as data calls and their durations, for debugging.", ["/guides/power-apps-live-monitor-app-checker", "Live monitor and app checker"], ["Monitor"]),
  t("power-apps-studio", "Power Apps Studio", "Power Apps", "The designer where canvas apps are built and edited."),
  t("maker-portal", "Maker portal", "Across the platform", "make.powerapps.com, where makers create apps, tables, solutions and flows. Power Automate has its own at make.powerautomate.com.", undefined, ["make.powerapps.com"]),
  t("app-sharing", "Sharing an app", "Power Apps", "Giving people permission to run or co-own an app. They also need access to its data and the right licence.", ["/guides/share-power-apps-canvas-app", "Share a canvas app"]),
  t("co-owner", "Co-owner", "Power Apps", "A person who can edit and share an app, but not delete it or change its owner."),

  t("power-apps-plans", "Plan (Power Apps plans)", "Power Apps", "A Copilot-built design for a business solution: Copilot agents propose the user roles and requirements, the Dataverse tables, and the apps, flows and agents to build, and you accept or edit each stage. Plans are saved in a solution.", ["/guides/power-apps-plans-create-a-plan", "Create a plan in Power Apps"], ["plan designer"]),
  t("power-apps-vibe", "Power Apps Vibe", "Power Apps", "A preview way to build apps by chatting with Copilot. It is retiring: editing ended on November 30, 2026, and vibe apps can't be opened after December 31, 2026, so they have to be migrated or converted first.", ["/guides/power-apps-vibe-retirement-migrate-app", "Migrate a vibe app"], ["vibe app", "vibe coding"]),
  t("agent-feed", "Agent feed", "Power Apps", "A panel in a model-driven app that shows the work of autonomous agents, so people can review it, help when an agent asks, and approve. It's in preview, and only agents that use the Power Apps MCP server appear in it.", ["/guides/power-apps-agent-feed-model-driven-app", "Agent feed guide"]),
  t("power-apps-mcp-server", "Power Apps MCP server", "Power Apps", "A tool for Copilot Studio agents that lets them log work for people to review, ask a person for help and wait, and prepare Dataverse records from emails or documents, all through a model-driven app's agent feed.", ["/guides/power-apps-mcp-server-tools", "Power Apps MCP server guide"]),
  t("wrap", "Wrap", "Power Apps", "A Power Apps feature that packages one or more canvas apps into your own branded iOS or Android app, which you sign and distribute yourself. Updates to the canvas apps reach the wrapped app without rewrapping.", ["/guides/power-apps-wrap-native-mobile-app", "Wrap a canvas app"], ["Power Apps wrap", "native mobile app"]),
  t("test-engine", "Test Engine", "Power Apps", "Microsoft's YAML-based test runner for Power Apps, run with pac test run. It was deprecated in April 2026, and Microsoft points to the Power Platform Playwright samples instead.", ["/guides/power-apps-playwright-testing-test-engine-replacement", "Test Power Apps with Playwright"], ["Power Apps Test Engine", "pac test run"]),
  // Power Fx
  t("power-fx", "Power Fx", "Power Fx", "The low-code formula language used in canvas apps, model-driven commands, Copilot Studio and Dataverse formula columns. It's based on Excel formulas.", ["/functions", "Power Fx function reference"]),
  t("delegation", "Delegation", "Power Fx", "Sending a query's filtering and sorting to the data source, so the app works with all records rather than only the first few hundred or thousand it downloads.", ["/guides/power-apps-delegation-warning-explained", "Delegation warnings explained"]),
  t("data-row-limit", "Data row limit", "Power Fx", "The maximum number of records a canvas app downloads for a query that can't be delegated. It's 500 by default and can be raised to 10,000.", ["/guides/power-apps-delegation-warning-explained", "Delegation warnings explained"], ["non-delegable limit"]),
  t("global-variable", "Global variable", "Power Fx", "A variable set with Set that every screen in the app can read.", ["/functions/set", "Set function"]),
  t("context-variable", "Context variable", "Power Fx", "A variable set with UpdateContext, or passed with Navigate, that only one screen can read.", ["/functions/updatecontext", "UpdateContext function"], ["screen variable"]),
  t("named-formula", "Named formula", "Power Fx", "A name defined in App.Formulas whose value is worked out when needed and kept up to date automatically, like a cell in Excel.", ["/guides/power-fx-named-formulas-explained", "Named formulas explained"]),
  t("user-defined-function", "User-defined function", "Power Fx", "A function you define in App.Formulas, with parameters and a return type, to reuse logic across an app.", undefined, ["UDF"]),
  t("record", "Record", "Power Fx", "A set of named values, written in curly braces, such as {Name: \"Ana\", Age: 30}. A row of a table is a record.", ["/functions/table", "Table function"]),
  t("table-power-fx", "Table", "Power Fx", "A set of records with the same columns. Data sources, collections and many function results are tables.", ["/functions/table", "Table function"]),
  t("thisitem", "ThisItem", "Power Fx", "Inside a gallery or form, the record for the current row.", ["/controls/gallery", "Gallery control"]),
  t("thisrecord", "ThisRecord", "Power Fx", "Inside functions such as Filter, ForAll and AddColumns, the record being processed."),
  t("blank", "Blank", "Power Fx", "Power Fx's empty value, similar to null. Test for it with IsBlank and replace it with Coalesce.", ["/functions/isblank", "IsBlank and IsEmpty"]),
  t("untyped-object", "Dynamic value (untyped object)", "Power Fx", "A value whose type isn't known until the app runs, such as the result of ParseJSON. Convert it with functions like Text and Value before use.", ["/functions/parsejson", "ParseJSON"], ["untyped object", "Dynamic"]),
  t("enum", "Enum", "Power Fx", "A named set of fixed values, such as Color.Red, SortOrder.Descending or a Dataverse choice."),
  t("formula-bar", "Formula bar", "Power Fx", "The bar at the top of Power Apps Studio where you write the formula for the selected property.", ["/tools/power-fx-formatter", "Power Fx formatter"]),

  t("user-defined-type", "User-defined type", "Power Fx", "A named record or table type you define in App.Formulas with Type(), such as BookType := Type({ Title: Text, Pages: Number }). Use it to get typed results from ParseJSON and in user-defined functions. Generally available since May 2026.", ["/guides/power-fx-user-defined-types", "User-defined types guide"], ["UDT", "Type function"]),
  // Power Automate
  t("cloud-flow", "Cloud flow", "Power Automate", "A flow that runs in the cloud: a trigger followed by actions. Cloud flows are automated, instant or scheduled.", ["/guides/create-first-power-automate-cloud-flow", "Create your first cloud flow"]),
  t("automated-flow", "Automated flow", "Power Automate", "A cloud flow that starts when something happens, such as an item being created or an email arriving.", ["/guides/create-first-power-automate-cloud-flow", "Flow types"]),
  t("instant-flow", "Instant flow", "Power Automate", "A cloud flow someone starts on demand, from a button, a Power App, Teams or a selected item.", ["/guides/call-power-automate-flow-from-power-apps", "Call a flow from Power Apps"]),
  t("scheduled-flow", "Scheduled flow", "Power Automate", "A cloud flow that runs on a recurrence, such as every weekday at 9 AM.", ["/guides/power-automate-schedule-flow-recurrence", "Schedule a flow"]),
  t("desktop-flow", "Desktop flow", "Power Automate", "A flow built in Power Automate for desktop that automates Windows and web applications on a machine, often called RPA.", ["/guides/power-automate-desktop-flows-getting-started", "Desktop flows getting started"], ["RPA"]),
  t("agent-flow", "Agent flow", "Copilot Studio", "A flow built in Copilot Studio that an agent can run as a tool, or that runs on a trigger.", ["/guides/copilot-studio-agent-call-power-automate-flow", "Run a flow from an agent"]),
  t("trigger", "Trigger", "Power Automate", "The event that starts a flow, such as When an item is created. Every flow has exactly one.", ["/guides/create-first-power-automate-cloud-flow", "Your first cloud flow"]),
  t("action", "Action", "Power Automate", "A step in a flow that does something, such as Get items, Send an email or Compose."),
  t("trigger-condition", "Trigger condition", "Power Automate", "An expression in a trigger's settings that must be true for the flow to start, so it doesn't run for items it would ignore.", ["/guides/power-automate-trigger-conditions-guide", "Trigger conditions guide"]),
  t("dynamic-content", "Dynamic content", "Power Automate", "Values from earlier steps that you can insert into later ones, picked from a list in the designer."),
  t("expression", "Expression", "Power Automate", "A formula in a flow, written in the Workflow Definition Language, such as formatDateTime(utcNow(), 'yyyy-MM-dd').", ["/expressions", "Expression reference"]),
  t("compose", "Compose", "Power Automate", "An action that holds a value or the result of an expression, so later steps can use it.", ["/guides/power-automate-variables-vs-compose", "Variables vs Compose"]),
  t("apply-to-each", "Apply to each", "Power Automate", "A loop that runs its actions once for each item in an array. It can run iterations in parallel with concurrency control.", ["/expressions/item-items", "item() and items()"], ["for each"]),
  t("do-until", "Do until", "Power Automate", "A loop that repeats until a condition is true, or a count or time limit is reached.", ["/guides/power-automate-do-until-loop", "Do until guide"]),
  t("scope", "Scope", "Power Automate", "An action that groups other actions, used to build try, catch and finally blocks.", ["/guides/power-automate-try-catch-finally-scope", "Try, catch and finally"]),
  t("run-after", "Configure run after", "Power Automate", "A setting that makes an action run when the previous one succeeded, failed, was skipped or timed out. It's how flows handle errors.", ["/guides/power-automate-try-catch-finally-scope", "Error handling with scopes"]),
  t("child-flow", "Child flow", "Power Automate", "A flow another flow calls with Run a Child Flow, so logic can be reused. Both must be in the same solution.", ["/guides/power-automate-child-flows-run-a-child-flow", "Child flows guide"]),
  t("filter-query", "Filter Query", "Power Automate", "An OData filter on actions such as Get items and List rows, so the data source returns only matching rows.", ["/guides/sharepoint-get-items-filter-query", "Get items Filter Query"], ["OData filter"]),
  t("pagination", "Pagination", "Power Automate", "An action setting that makes it fetch more pages of results, up to a threshold you set, when a source returns rows a page at a time."),
  t("concurrency-control", "Concurrency control", "Power Automate", "A setting that limits how many runs of a flow, or iterations of a loop, happen at once."),
  t("run-history", "Run history", "Power Automate", "The list of a flow's past runs, with the inputs and outputs of each step, used to troubleshoot.", ["/guides/troubleshoot-failed-flow-run", "Troubleshoot a failed run"]),
  t("approval", "Approval", "Power Automate", "A request sent to people who approve or reject it, through the Approvals connector, Teams and Outlook.", ["/guides/power-automate-approvals-quick-start", "Approvals quick start"]),
  t("parse-json", "Parse JSON", "Power Automate", "An action that reads JSON with a schema, so its properties appear as dynamic content.", ["/guides/power-automate-parse-json-guide", "Parse JSON guide"]),
  t("adaptive-card", "Adaptive Card", "Across the platform", "A card format, written in JSON, that Teams, Outlook and Copilot Studio render, with text, images, inputs and buttons.", ["/power-automate/adaptive-cards", "Adaptive Cards"]),
  t("office-script", "Office Script", "Power Automate", "A TypeScript script that automates Excel on the web, and can be run from a flow.", ["/guides/power-automate-office-scripts-run-script", "Run an Office Script"]),
  t("process-mining", "Process mining", "Power Automate", "A Power Automate capability that analyses event logs from business systems to show how a process really runs and where it slows down."),

  t("generative-action", "Generative action", "Power Automate", "A preview cloud flow step where you describe what should happen in words, and an AI runtime chooses the actions and their order from a short list of Microsoft 365 connectors.", ["/guides/power-automate-generative-actions", "Generative actions guide"]),
  t("flow-bot", "Flow bot", "Power Automate", "The bot identity that Microsoft Teams actions can post as, so a message comes from the Workflows app rather than from a person. It isn't supported in government clouds.", ["/guides/power-automate-teams-quick-start", "Teams quick start"], ["Workflows bot"]),
  t("notifications-connector", "Notifications connector", "Power Automate", "The deprecated connector behind Send me a mobile notification and Send me an email notification. Mobile notifications stopped with the Power Automate mobile app on August 31, 2026; use Teams or email instead.", ["/guides/power-automate-notifications-without-mobile-app", "Notifications without the mobile app"], ["Send me a mobile notification", "flowpush"]),
  // Dataverse
  t("dataverse", "Dataverse", "Dataverse", "The database built into Power Platform, storing data in tables with relationships, security and business logic.", ["/guides/what-is-dataverse", "What is Dataverse?"], ["Common Data Service", "CDS"]),
  t("table-dataverse", "Table", "Dataverse", "A set of rows and columns in Dataverse, such as Account or a custom Request table. Formerly called an entity.", ["/guides/dataverse-create-first-table", "Create your first table"], ["entity"]),
  t("row", "Row", "Dataverse", "One record in a Dataverse table. Formerly called a record.", undefined, ["record"]),
  t("column", "Column", "Dataverse", "One field of a Dataverse table, with a data type such as text, number, choice or lookup. Formerly called a field or attribute.", ["/guides/dataverse-column-data-types", "Column data types"], ["field", "attribute"]),
  t("standard-table", "Standard table", "Dataverse", "A table every Dataverse environment includes, such as Account, Contact and User."),
  t("custom-table", "Custom table", "Dataverse", "A table you create for your own data. Its name starts with your solution publisher's prefix.", ["/guides/dataverse-create-first-table", "Create your first table"]),
  t("primary-column", "Primary column", "Dataverse", "The text column every table has, shown in lookups to identify each row.", ["/guides/dataverse-create-first-table", "Create your first table"], ["primary name column"]),
  t("schema-name", "Schema name and logical name", "Dataverse", "The fixed internal names of a table or column, including the publisher prefix, used by flows and code. They can't be changed after saving."),
  t("lookup-column", "Lookup column", "Dataverse", "A column that points to a row in another table, creating a relationship.", ["/guides/dataverse-table-relationships-lookups-cascade", "Relationships and lookups"]),
  t("choice-column", "Choice column", "Dataverse", "A column with a fixed list of options. Choices allows several options. Formerly called an option set.", ["/guides/dataverse-choice-columns-global-local", "Choice columns"], ["option set", "picklist"]),
  t("global-choice", "Global choice", "Dataverse", "A shared list of options that several choice columns can use, so the options stay the same everywhere.", ["/guides/dataverse-choice-columns-global-local", "Choice columns"]),
  t("relationship", "Relationship", "Dataverse", "A link between two tables: one-to-many through a lookup column, or many-to-many through a hidden intersect table.", ["/guides/dataverse-table-relationships-lookups-cascade", "Relationships and cascade"]),
  t("cascade-behavior", "Cascade behaviour", "Dataverse", "Rules for what happens to related rows when a parent row is deleted, assigned, shared or reparented.", ["/guides/dataverse-table-relationships-lookups-cascade", "Relationships and cascade"]),
  t("alternate-key", "Alternate key", "Dataverse", "One or more columns that must be unique, so integrations can find rows by a business value instead of their GUID.", ["/guides/dataverse-alternate-keys", "Alternate keys"]),
  t("formula-column", "Formula column", "Dataverse", "A column whose value is worked out with a Power Fx formula when the row is read.", ["/guides/dataverse-formula-calculated-rollup-columns", "Formula, calculated and rollup columns"]),
  t("rollup-column", "Rollup column", "Dataverse", "A column that totals, counts or finds the minimum or maximum of related rows, recalculated on a schedule.", ["/guides/dataverse-formula-calculated-rollup-columns", "Formula, calculated and rollup columns"]),
  t("business-rule", "Business rule", "Dataverse", "No-code logic on a table that sets values, shows errors, or shows and hides fields.", ["/guides/dataverse-business-rules", "Business rules"]),
  t("business-process-flow", "Business process flow", "Dataverse", "A guided set of stages and steps shown at the top of a model-driven form.", ["/guides/dataverse-business-process-flows", "Business process flows"], ["BPF"]),
  t("plug-in", "Plug-in", "Dataverse", "Custom .NET code that Dataverse runs when an event happens on a table, such as before a row is saved.", ["/guides/dataverse-first-plug-in-step-by-step", "Your first plug-in"]),
  t("custom-api", "Custom API", "Dataverse", "Your own Dataverse message, with inputs and outputs, backed by a plug-in and callable from flows and code.", ["/guides/dataverse-custom-api-create-call", "Custom APIs"]),
  t("virtual-table", "Virtual table", "Dataverse", "A table whose rows live in another system, such as SQL Server or SharePoint, and are read on demand.", ["/guides/dataverse-virtual-tables-sharepoint-sql", "Virtual tables"], ["virtual entity"]),
  t("elastic-table", "Elastic table", "Dataverse", "A Dataverse table type for very large volumes and high write rates, with fewer relational features.", ["/guides/dataverse-elastic-tables-vs-standard-tables", "Elastic vs standard tables"]),
  t("activity-table", "Activity table", "Dataverse", "A table for actions with a time, such as email, task, phone call and appointment, shown on the timeline.", ["/guides/model-driven-timeline-notes-activities", "Timeline guide"]),
  t("security-role", "Security role", "Dataverse", "A set of privileges and access levels that controls what people can do with each table.", ["/guides/dataverse-security-roles-privileges-access-levels", "Security roles explained"]),
  t("business-unit", "Business unit", "Dataverse", "A group of users, often a department, used to limit access to rows. Every environment has a root business unit.", ["/guides/dataverse-security-roles-privileges-access-levels", "Security roles explained"]),
  t("owner-team", "Owner team", "Dataverse", "A Dataverse team that can own rows and hold security roles, which its members inherit.", ["/patterns/dataverse-team-ownership-access-teams", "Owner and access teams"]),
  t("access-team", "Access team", "Dataverse", "A team created for a single row to share it with a group, without a security role.", ["/patterns/dataverse-team-ownership-access-teams", "Owner and access teams"]),
  t("column-security", "Column security", "Dataverse", "Extra protection on a column so only people in a column security profile can read or change it.", ["/patterns/dataverse-column-security-profiles", "Column security profiles"], ["field-level security"]),
  t("table-ownership", "Table ownership", "Dataverse", "Whether a table's rows are owned by users or teams, or by the organization. It decides how security roles apply and can't be changed later.", ["/guides/dataverse-table-ownership-user-team-organization", "Table ownership"]),
  t("auditing", "Auditing", "Dataverse", "Recording changes to rows, and optionally reads, so you can see who changed what and when.", ["/patterns/dataverse-auditing-enable-read-history", "Turn on auditing"]),
  t("dataflow", "Dataflow", "Dataverse", "A Power Query job that loads and transforms data from other sources into Dataverse, once or on a schedule.", ["/guides/dataverse-dataflows-import-and-sync-data", "Dataflows guide"]),
  t("web-api", "Dataverse Web API", "Dataverse", "Dataverse's OData REST API, used by code, form scripts and Power Pages to read and write data.", ["/guides/model-driven-xrm-webapi-related-rows", "Xrm.WebApi guide"]),
  t("fetchxml", "FetchXML", "Dataverse", "An XML query language for Dataverse, used by views, Liquid in Power Pages and the Web API.", ["/patterns/power-pages-liquid-fetchxml-list", "FetchXML in Liquid"]),
  t("dataverse-search", "Dataverse search", "Dataverse", "A relevance search index across tables, used by model-driven apps' search bar and available to canvas apps.", ["/guides/power-apps-dataverse-search-canvas-app", "Dataverse search guide"], ["relevance search"]),
  t("dataverse-for-teams", "Dataverse for Teams", "Dataverse", "A limited Dataverse built into Teams. Microsoft is retiring it, so new work shouldn't start there.", ["/guides/dataverse-for-teams-vs-dataverse-upgrade", "Dataverse for Teams vs Dataverse"]),
  t("timeline", "Timeline", "Dataverse", "A model-driven form component that shows a row's notes, activities and posts.", ["/guides/model-driven-timeline-notes-activities", "Timeline guide"]),
  t("view", "View", "Dataverse", "A saved query on a table, with columns, filters and sorting, shown as a list in model-driven apps.", ["/guides/model-driven-views-charts-dashboards", "Views, charts and dashboards"]),
  t("site-map", "Site map", "Dataverse", "The navigation of a model-driven app: areas, groups and pages.", ["/guides/model-driven-app-navigation-site-map", "Navigation and the site map"]),
  t("business-event", "Business event", "Dataverse", "A Dataverse event that flows and other systems can subscribe to, such as a row being created or a custom API being called.", ["/guides/dataverse-business-events-when-an-action-is-performed", "Business events"]),

  t("prompt-column", "Prompt column", "Dataverse", "A Dataverse column whose value is written by an AI prompt that reads other columns in the same row. It runs when the row is created or an input column changes, and each run uses Copilot Credits or AI Builder credits.", ["/guides/dataverse-prompt-columns", "Prompt columns guide"]),
  // Copilot Studio
  t("copilot-studio", "Copilot Studio", "Copilot Studio", "Microsoft's tool for building agents that answer questions from knowledge and take actions through topics and tools.", ["/start/copilot-studio", "Copilot Studio learning path"], ["Power Virtual Agents"]),
  t("agent", "Agent", "Copilot Studio", "A conversational or autonomous assistant built in Copilot Studio or Agent Builder. Formerly called a copilot or bot.", ["/guides/copilot-studio-first-agent-topics-teams", "Your first agent"], ["bot", "copilot"]),
  t("agent-builder", "Agent Builder", "Copilot Studio", "The simple agent maker inside Microsoft 365 Copilot, for agents with instructions and knowledge.", ["/guides/agent-builder-vs-copilot-studio", "Agent Builder vs Copilot Studio"]),
  t("topic", "Topic", "Copilot Studio", "A conversation path in an agent: trigger phrases or a description, then nodes such as messages, questions and conditions.", ["/guides/copilot-studio-first-agent-topics-teams", "Your first agent"]),
  t("system-topic", "System topic", "Copilot Studio", "A built-in topic every agent has, such as Conversation Start, Fallback and Escalate.", ["/guides/copilot-studio-system-topics", "System topics"]),
  t("knowledge-source", "Knowledge source", "Copilot Studio", "Content an agent can answer from, such as SharePoint sites, public websites, files or Dataverse.", ["/guides/copilot-studio-knowledge-sources", "Knowledge sources"]),
  t("generative-orchestration", "Generative orchestration", "Copilot Studio", "A mode where the agent uses AI to choose which topics, tools and knowledge to use for each message.", ["/guides/copilot-studio-generative-orchestration", "Generative orchestration"]),
  t("tool-copilot", "Tool", "Copilot Studio", "An action an agent can take, such as running a flow, a connector action, a prompt or an MCP server tool. Formerly called an action or plugin.", ["/guides/copilot-studio-mcp-server-tools", "MCP server tools"]),
  t("entity", "Entity", "Copilot Studio", "A type of information an agent can recognise in a message, such as a date, number or a custom list, used for slot filling.", ["/guides/copilot-studio-entities-slot-filling", "Entities and slot filling"]),
  t("slot-filling", "Slot filling", "Copilot Studio", "When an agent takes answers from what the user already said, and only asks questions for what's missing.", ["/guides/copilot-studio-entities-slot-filling", "Entities and slot filling"]),
  t("prompt", "Prompt", "Copilot Studio", "A reusable instruction to a language model, with inputs, that agents and flows can run.", ["/guides/copilot-studio-ai-builder-prompts-reusable", "Reusable prompts"]),
  t("mcp", "Model Context Protocol (MCP)", "Copilot Studio", "An open standard for exposing tools and data to AI agents. Copilot Studio agents can connect to MCP servers.", ["/guides/copilot-studio-mcp-server-tools", "MCP server tools"]),
  t("autonomous-agent", "Autonomous agent", "Copilot Studio", "An agent that runs from an event trigger, such as a new email or row, without someone chatting to it.", ["/guides/copilot-studio-autonomous-agents-event-triggers", "Autonomous agents"]),
  t("channel", "Channel", "Copilot Studio", "Where an agent is published for people to use, such as Teams, Microsoft 365 Copilot, a website or the phone.", ["/guides/copilot-studio-publish-agent-channels-sign-in", "Publish with the right sign-in"]),
  t("handoff", "Handoff", "Copilot Studio", "Passing a conversation from an agent to a person, with its context.", ["/guides/copilot-studio-hand-off-to-person", "Hand off to a person"], ["escalation"]),

  t("child-agent", "Child agent", "Copilot Studio", "An agent that lives inside a main agent and shares its context, used to group the instructions, tools and knowledge for one task.", ["/guides/copilot-studio-child-and-connected-agents", "Child and connected agents"]),
  t("connected-agent", "Connected agent", "Copilot Studio", "A separate, published agent in the same environment that a main agent can call. It keeps its own settings and publishing, so another team can own it or several agents can reuse it.", ["/guides/copilot-studio-child-and-connected-agents", "Child and connected agents"]),
  t("computer-use", "Computer use", "Copilot Studio", "A tool that lets an agent operate a website or Windows app with a virtual mouse and keyboard, for systems with no API. It needs generative orchestration and is charged in Copilot Credits per step.", ["/guides/copilot-studio-computer-use", "Computer use guide"]),
  // Power Pages
  t("power-pages", "Power Pages", "Power Pages", "Microsoft's platform for building external websites on Dataverse, with sign-in, lists and forms. Formerly Power Apps portals.", ["/start/power-pages", "Power Pages learning path"], ["Power Apps portals"]),
  t("design-studio", "Design studio", "Power Pages", "The Power Pages editor, with workspaces for pages, styling, data, security and setup.", ["/guides/power-pages-getting-started", "Getting started"]),
  t("web-role", "Web role", "Power Pages", "A group of site users that gets access through table and page permissions. Authenticated Users and Anonymous Users are built in.", ["/guides/power-pages-security-model", "Power Pages security"]),
  t("table-permission", "Table permission", "Power Pages", "A rule that lets a web role read or change rows of a Dataverse table from the site, with a scope such as Global, Contact or Account.", ["/patterns/power-pages-table-permissions-web-roles", "Table permissions and web roles"]),
  t("page-permission", "Page permission", "Power Pages", "A rule that restricts a page, and its child pages, to chosen web roles.", ["/guides/power-pages-security-model", "Power Pages security"]),
  t("site-visibility", "Site visibility", "Power Pages", "Whether a site is private to your organization or public on the internet. New sites start private.", ["/patterns/power-pages-go-live-checklist-site-visibility", "Go-live checklist"]),
  t("liquid", "Liquid", "Power Pages", "A template language used in Power Pages to show Dataverse data, user details and logic on pages.", ["/guides/power-pages-liquid-basics", "Liquid basics"]),
  t("web-template", "Web template", "Power Pages", "A reusable block of HTML and Liquid, used for layouts and shared page parts.", ["/patterns/power-pages-web-templates-reusable-layouts", "Web templates"]),
  t("content-snippet", "Content snippet", "Power Pages", "A piece of editable text or HTML stored in Dataverse and placed on pages.", ["/patterns/power-pages-content-snippets-site-settings", "Content snippets and site settings"]),
  t("site-setting", "Site setting", "Power Pages", "A name and value that configures a site, such as turning on the Web API for a table.", ["/patterns/power-pages-content-snippets-site-settings", "Content snippets and site settings"]),
  t("basic-form", "Basic form and multistep form", "Power Pages", "Forms that show and save a Dataverse row on a site. Multistep forms split the work over several steps.", ["/guides/power-pages-lists-and-forms", "Lists and forms"], ["entity form", "web form", "advanced form"]),
  t("contact", "Contact", "Power Pages", "The Dataverse row that represents a signed-in site user.", ["/guides/power-pages-security-model", "Power Pages security"]),

  // Admin and ALM
  t("environment", "Environment", "Admin and ALM", "A container for apps, flows, agents and data, with its own Dataverse database and security. Teams usually separate development, test and production.", ["/guides/power-platform-environments-data-policies", "Environments and data policies"]),
  t("default-environment", "Default environment", "Admin and ALM", "The environment every tenant has, where everyone with a licence can build by default.", ["/patterns/default-environment-governance-routing", "Govern the default environment"]),
  t("developer-environment", "Developer environment", "Admin and ALM", "A personal environment for building and learning. Since November 15, 2026 new ones are managed environments, one per person, and unmanaged ones are being suspended and deleted."),
  t("managed-environment", "Managed Environment", "Admin and ALM", "An environment with extra governance features turned on, such as sharing limits, usage insights and pipelines.", ["/patterns/managed-environments-sharing-limits-weekly-digest", "Managed Environments"]),
  t("environment-group", "Environment group", "Admin and ALM", "A set of environments managed together with shared rules."),
  t("dlp-policy", "Data policy (DLP)", "Admin and ALM", "A policy that sorts connectors into business, non-business and blocked groups, so data can't flow between business and non-business connectors.", ["/patterns/dlp-policy-connector-groups", "Design a DLP policy"], ["data loss prevention policy"]),
  t("tenant-isolation", "Tenant isolation", "Admin and ALM", "A setting that blocks connections to and from other Microsoft Entra tenants.", ["/patterns/tenant-isolation-cross-tenant-connections", "Tenant isolation"]),
  t("admin-center", "Power Platform admin center", "Admin and ALM", "The admin site for environments, security, monitoring, deployment and licensing.", ["/guides/power-platform-admin-center-tour", "Admin center tour"], ["PPAC"]),
  t("coe-starter-kit", "CoE Starter Kit", "Admin and ALM", "A set of apps and flows for governance and inventory. Microsoft no longer maintains it; the admin center now covers its main jobs.", ["/guides/power-platform-admin-center-tour", "Admin center tour"], ["Center of Excellence"]),
  t("alm", "ALM", "Admin and ALM", "Application lifecycle management: building, testing and deploying in a controlled way. In Power Platform, solutions carry changes between environments.", ["/start/admin", "Admin and ALM learning path"]),
  t("solution", "Solution", "Admin and ALM", "A package of components, such as apps, flows, tables and agents, used to move them between environments.", ["/guides/power-platform-solutions-explained", "Solutions explained"]),
  t("managed-solution", "Managed solution", "Admin and ALM", "A solution deployed to test or production that can't be edited there. Deleting it removes its components.", ["/guides/power-platform-managed-vs-unmanaged-solutions", "Managed vs unmanaged"]),
  t("unmanaged-solution", "Unmanaged solution", "Admin and ALM", "A solution you build and edit in a development environment.", ["/guides/power-platform-managed-vs-unmanaged-solutions", "Managed vs unmanaged"]),
  t("publisher", "Solution publisher", "Admin and ALM", "The owner recorded on a solution, whose prefix goes in front of every name you create.", ["/patterns/solution-publisher-prefix-naming-standard", "Choose a publisher and prefix"], ["publisher prefix"]),
  t("preferred-solution", "Preferred solution", "Admin and ALM", "The solution where new components go when you create them outside a solution.", ["/guides/power-platform-solutions-explained", "Solutions explained"]),
  t("solution-layer", "Solution layer", "Admin and ALM", "How customizations from several solutions stack on a component. The top layer wins, and unmanaged changes sit on top of managed ones."),
  t("environment-variable", "Environment variable", "Admin and ALM", "A solution component that holds a value, such as a site URL, that differs between environments.", ["/guides/power-platform-connection-references-environment-variables", "Connection references and environment variables"]),
  t("connection-reference", "Connection reference", "Admin and ALM", "A solution component that points flows at a connection, so each environment can use its own.", ["/patterns/connection-references-for-solution-flows", "Connection references"]),
  t("pipelines", "Pipelines", "Admin and ALM", "Power Platform's built-in deployment tool, which moves solutions from development to test and production.", ["/guides/power-platform-pipelines-guide", "Pipelines guide"]),
  t("solution-checker", "Solution checker", "Admin and ALM", "A static analysis tool that checks a solution for performance, reliability and upgrade problems.", ["/patterns/solution-checker-quality-gate-pac-cli", "Solution checker as a quality gate"]),
  t("pac-cli", "Power Platform CLI", "Admin and ALM", "The pac command-line tool for solutions, environments, Power Pages sites and code components.", ["/patterns/pac-cli-auth-profiles-multiple-environments", "PAC CLI sign-ins"], ["pac"]),
  t("service-principal", "Service principal", "Admin and ALM", "An application identity registered in Microsoft Entra ID, used by automation and pipelines instead of a person's account.", undefined, ["application user"]),
  t("request-limits", "Request limits", "Admin and ALM", "Caps on the number of API requests a user or flow can make in 24 hours, based on licence.", ["/patterns/power-platform-request-limits-monitor", "Request limits"], ["API limits", "PPR"]),
  t("capacity", "Dataverse capacity", "Admin and ALM", "The tenant's pooled storage for Dataverse databases, files and logs.", ["/patterns/dataverse-storage-capacity-reduce", "Reduce Dataverse storage"]),

  t("git-integration", "Dataverse Git integration", "Admin and ALM", "A feature that lets makers commit unmanaged solution changes to a Git repository and pull others' changes from Solutions > Source control. It needs Managed Environments; Azure DevOps is supported and GitHub is in preview.", ["/guides/dataverse-git-integration", "Git integration guide"], ["source control", "solution source control"]),
  // Across the platform
  t("power-platform", "Power Platform", "Across the platform", "Microsoft's low-code platform: Power Apps, Power Automate, Copilot Studio, Power Pages and Power BI, with Dataverse underneath."),
  t("maker", "Maker", "Across the platform", "Someone who builds apps, flows or agents with Power Platform, often without a developer background.", undefined, ["citizen developer"]),
  t("ai-builder", "AI Builder", "Across the platform", "Power Platform's prebuilt and custom AI models, such as invoice processing and text recognition, used in apps and flows.", ["/guides/power-automate-ai-builder-invoices-receipts-text", "AI Builder in flows"]),
  t("on-premises-data-gateway", "On-premises data gateway", "Across the platform", "Software installed on a local machine that lets cloud apps and flows reach data inside your network, such as a local SQL Server.", undefined, ["gateway"]),
  t("power-bi", "Power BI", "Across the platform", "Microsoft's reporting and analytics service, which can embed and be embedded in Power Apps.", ["/guides/power-bi-power-apps-power-automate-integration", "Power BI with Power Apps and Power Automate"]),
  t("copilot-in-power-platform", "Copilot in Power Platform", "Across the platform", "AI assistance inside the makers' tools, such as building an app or flow from a description.", ["/guides/power-apps-build-app-with-copilot", "Build an app with Copilot"]),
  t("microsoft-entra-id", "Microsoft Entra ID", "Across the platform", "Microsoft's identity service, formerly Azure Active Directory, which signs people in to Power Platform.", undefined, ["Azure AD", "AAD"]),
  t("copilot-credits", "Copilot Credits", "Across the platform", "The currency Copilot Studio agents and other Copilot features use, which replaced messages in September 2025. Each kind of answer or action costs a set number of credits, bought as prepaid packs or pay-as-you-go.", ["/guides/copilot-studio-licensing-copilot-credits", "Copilot Credits explained"], ["Copilot Studio messages"]),
  t("developer-plan", "Power Apps Developer Plan", "Across the platform", "A free plan for learning and building. Since November 15, 2026, signing up no longer creates a developer environment, and unmanaged developer environments are being retired."),
  // Added 2026-12-25 (round 50), checked against the Learn pages cited on the linked guides, patterns and error pages
  t("catalog", "Catalog in Power Platform", "Admin and ALM", "A shared library in your tenant where makers publish solutions, such as apps, flows, agents and components, so others can install them as an editable template or a read-only managed item. Submitting needs a Managed Environment and the Catalog Submitter role.", ["/guides/power-platform-catalog-publish-install-reusable-components", "Power Platform catalog guide"], ["Power Platform catalog", "Catalog Manager"]),
  t("guest-user", "Guest user", "Admin and ALM", "Someone from another Microsoft Entra tenant invited into yours through B2B collaboration. Guests can run shared apps and flows with a suitable licence, but Dataverse blocks them by default in new environments.", ["/guides/power-platform-guest-users-b2b", "Guest users guide"], ["B2B guest", "external user"]),
  t("power-platform-inventory", "Inventory", "Admin and ALM", "The admin center list of every agent, app, flow, Power Pages site, connector and environment in the tenant, with owners and connectors used. It's under Manage > Inventory and can be exported to CSV.", ["/guides/power-platform-inventory-usage-admin-center", "Inventory and usage guide"], ["Power Platform inventory"]),
  t("environment-routing", "Environment routing", "Admin and ALM", "A tenant setting that sends makers to their own personal developer environment, which is managed, instead of the default environment.", ["/patterns/default-environment-governance-routing", "Default environment and routing"], ["default environment routing"]),
  t("deployment-settings-file", "Deployment settings file", "Admin and ALM", "A JSON file that holds the environment variable values and connection IDs for one target environment, so a solution import or pipeline run needs no manual prompts. The Power Platform CLI creates it with pac solution create-settings.", ["/patterns/deployment-settings-file-pac-cli", "Deployment settings file pattern"], ["settings file"]),
  t("auth-profile", "Authentication profile (PAC CLI)", "Admin and ALM", "A stored sign-in for the Power Platform CLI, tied to a default environment. Every pac command runs against the active profile, which you change with pac auth select.", ["/patterns/pac-cli-auth-profiles-multiple-environments", "PAC CLI sign-ins"], ["pac auth profile"]),
  t("holding-solution", "Holding solution", "Admin and ALM", "A staged copy of a managed solution upgrade, named with an _Upgrade suffix, that waits in the environment until the upgrade is applied. While one exists, new upgrades and patches for that solution are blocked.", ["/errors/holding-solution-upgrade-exists-cannot-update-solution", "Holding solution exists error"], ["stage for upgrade"]),
  t("secret-environment-variable", "Secret environment variable", "Admin and ALM", "An environment variable of type Secret that points at a secret in Azure Key Vault instead of storing the value. Dataverse and the person saving it both need the Key Vault Secrets User role on the vault.", ["/patterns/environment-variable-secrets-azure-key-vault", "Key Vault secrets pattern"], ["Key Vault environment variable"]),
  t("access-mode", "Access mode", "Dataverse", "A Dataverse user setting. Read-Write is a normal licensed user; Administrative lets someone configure the environment without a licence, but with filtered privileges, which can make solution imports fail.", ["/errors/solution-import-missing-privilege-unlicensed-administrative-access-mode", "Missing privilege on import"], ["administrative access mode", "read-write access mode"]),
  t("personal-view", "Personal view", "Dataverse", "A view a user saves for themselves in a model-driven app, rather than a public view the maker publishes. It can be shared with other users or teams.", ["/guides/model-driven-grid-view-troubleshooting", "Grid and view troubleshooting"], ["saved view", "my view"]),
  t("advanced-find", "Advanced find", "Power Apps", "The model-driven app tool for filtering a table's rows by any column, including related tables, and saving the result as a personal view. Microsoft has deprecated the legacy version in favour of modern advanced find.", ["/guides/model-driven-views-charts-dashboards", "Views, charts and dashboards"]),
  t("run-only-user", "Run-only user", "Power Automate", "Someone allowed to run a shared flow without editing it. For each connection you choose whether they use their own connection or one the flow provides.", ["/guides/power-automate-child-flows-run-a-child-flow", "Run a child flow"], ["Sharing-Run Only", "run only permission"]),
  t("http-request-trigger", "When an HTTP request is received", "Power Automate", "A premium trigger that gives a flow its own web address, so other systems can start it by sending a request, optionally with a JSON body.", ["/guides/power-automate-http-quick-start", "HTTP action and trigger quick start"], ["HTTP trigger", "request trigger"]),
  t("teams-webhook-trigger", "When a Teams webhook request is received", "Power Automate", "The Power Automate trigger that replaces Office 365 connector incoming webhooks in Teams. It gives a URL that tools and scripts can post to, and the flow decides how and where to post the message.", ["/patterns/teams-workflows-webhook-post-to-channel", "Post to a channel from a webhook"], ["incoming webhook", "Workflows webhook"]),
  t("stored-procedure", "Stored procedure", "Across the platform", "A routine saved in a SQL Server database that runs several statements in one call. Flows run it with the SQL Server connector, which is useful when logic should stay in the database.", ["/guides/power-automate-sql-server-quick-start", "SQL Server in Power Automate"]),
  t("pa-yaml", "Power Apps source files (.pa.yaml)", "Power Apps", "The text format a canvas app's screens, controls and formulas are saved in when the app is in source control, instead of a single binary .msapp file. It lets people review formula changes in Git.", ["/patterns/canvas-app-source-code-review-pac-canvas", "Review canvas app changes as source"], ["pa.yaml", "canvas app source code"])
];

// Fuller pages for the most searched terms.
const details: Record<string, Pick<GlossaryTerm, "detail" | "related">> = {
  delegation: {
    detail: [
      "When a canvas app runs a query such as `Filter(Requests, Status = \"Open\")`, Power Apps tries to send the whole query to the data source. If the source can do it, the query is **delegated** and the app gets back only the matching records, from all of them.",
      "If part of the query can't be sent, the app downloads only the first records, up to the **data row limit** (500 by default, 10,000 at most), and filters those itself. Studio warns you with a yellow triangle and a blue underline.",
      "Which functions and operators delegate depends on the source: Dataverse supports the most, SharePoint fewer, and Excel none. Keep queries delegable, or keep the data under the limit."
    ],
    related: [
      { href: "/guides/power-apps-delegation-sharepoint", label: "Delegation with SharePoint" },
      { href: "/guides/power-apps-delegation-dataverse", label: "Delegation with Dataverse" },
      { href: "/tools/power-apps-delegation-checker", label: "Delegation checker tool" }
    ]
  },
  dataverse: {
    detail: [
      "Dataverse stores data in **tables** of rows and columns inside an environment, and adds relationships, role-based security, auditing and business logic such as business rules and plug-ins.",
      "Model-driven apps, Power Pages and Dynamics 365 are built on it, and canvas apps, flows and agents can use it through the Dataverse connector, which is premium.",
      "Its old name was Common Data Service, and older terms such as entity, field and option set are now table, column and choice."
    ],
    related: [{ href: "/start/dataverse", label: "Dataverse learning path" }, { href: "/guides/choose-data-source-power-apps", label: "Choose a data source" }]
  },
  "canvas-app": {
    detail: [
      "In a canvas app you place controls such as galleries, forms and buttons where you want them, and connect them to data with Power Fx formulas.",
      "Canvas apps can use hundreds of data sources, from SharePoint lists to SQL Server and Dataverse, and run in a browser, in Teams and in the Power Apps mobile app.",
      "Choose a canvas app when the screen design matters or the data isn't in Dataverse. Choose a model-driven app for data-heavy processes built on Dataverse."
    ],
    related: [{ href: "/start", label: "Power Apps learning path" }, { href: "/controls", label: "Canvas app controls" }]
  },
  "model-driven-app": {
    detail: [
      "A model-driven app is assembled from Dataverse components: the **site map** for navigation, **views** for lists, **forms** for records, plus charts, dashboards and business process flows.",
      "Because the screens are generated, model-driven apps are consistent, responsive and accessible by default, and work offline on phones with an offline profile.",
      "Extend them with business rules, Power Fx command buttons, custom pages and JavaScript."
    ],
    related: [{ href: "/guides/power-apps-build-first-model-driven-app", label: "Build your first model-driven app" }]
  },
  "power-fx": {
    detail: [
      "Power Fx is the formula language of canvas apps. It's declarative like Excel: a label's Text can be `\"Hello \" & User().FullName`, and it updates whenever its inputs change.",
      "Behaviour formulas, such as a button's OnSelect, run actions in order, separated by semicolons: `Patch(...); Navigate(...)`.",
      "Power Fx is also used in model-driven command buttons, Dataverse formula columns, Copilot Studio topics and desktop flows."
    ],
    related: [{ href: "/functions", label: "Power Fx function reference" }, { href: "/guides/power-fx-for-excel-users", label: "Power Fx for Excel users" }]
  },
  "cloud-flow": {
    detail: [
      "Every cloud flow is a **trigger** followed by **actions**. Automated flows start from an event, instant flows start when someone runs them, and scheduled flows run on a recurrence.",
      "Flows pass values between steps as dynamic content and expressions, and record every run in the run history.",
      "Cloud flows run in Microsoft's cloud. To automate applications on a Windows machine, use a desktop flow."
    ],
    related: [{ href: "/start/flows", label: "Power Automate learning path" }, { href: "/expressions", label: "Expression reference" }]
  },
  solution: {
    detail: [
      "A solution packages components such as apps, flows, tables, choices, security roles, agents and environment variables, so they can be exported from one environment and imported into another.",
      "You build in an **unmanaged** solution in development and deploy it as **managed** to test and production. Every solution has a **publisher**, whose prefix goes on every name you create.",
      "Pipelines, the Power Platform CLI and tools like GitHub Actions all deploy solutions."
    ],
    related: [{ href: "/guides/power-platform-solutions-explained", label: "Solutions explained" }, { href: "/start/admin", label: "Admin and ALM learning path" }]
  },
  environment: {
    detail: [
      "An environment holds apps, flows, agents, connections and, optionally, one Dataverse database. Its security roles and data policies apply to everything in it.",
      "Most organizations separate **development**, **test** and **production** environments, and keep the default environment for personal productivity.",
      "Admins create and manage environments in the Power Platform admin center."
    ],
    related: [{ href: "/patterns/power-platform-environment-strategy", label: "Environment strategy" }]
  },
  "dlp-policy": {
    detail: [
      "A data policy puts each connector into the **business**, **non-business** or **blocked** group. An app or flow can use connectors from one group only, so business data can't be copied to non-business services.",
      "Policies can apply to the whole tenant or to chosen environments, and newer controls can restrict a connector's actions and endpoints.",
      "Before changing a policy, check which apps and flows use the affected connectors."
    ],
    related: [{ href: "/patterns/dlp-connector-endpoint-filtering-action-control", label: "Endpoint filtering and action control" }]
  },
  "security-role": {
    detail: [
      "A security role grants, for each table, privileges such as Create, Read, Write, Delete, Append, Append To, Assign and Share, each at an access level from User to Organization.",
      "People get roles directly or through owner teams, and the privileges from all their roles add up.",
      "Model-driven apps are shared by security role, and canvas apps that use Dataverse need roles for their tables too."
    ],
    related: [{ href: "/guides/share-model-driven-app-security-roles", label: "Share a model-driven app" }]
  },
  "trigger-condition": {
    detail: [
      "A trigger condition is an expression in the trigger's settings, such as `@equals(triggerOutputs()?['body/Status/Value'], 'Approved')`. The flow only starts when it's true.",
      "That saves runs, keeps run history clean, and avoids loops where a flow's own update triggers it again.",
      "Several conditions on one trigger must all be true."
    ],
    related: [{ href: "/tools/trigger-condition-builder", label: "Trigger condition builder" }]
  },
  "apply-to-each": {
    detail: [
      "Apply to each runs its actions once for every item in an array, such as the value of a Get items action. Inside the loop, `items('Apply_to_each')` is the current item.",
      "By default iterations run one at a time. Turning on concurrency runs several at once, which is faster but means variables can be overwritten between iterations.",
      "Loops over large arrays use many actions. Filter at the source, or use Select and Filter array, to loop less."
    ],
    related: [{ href: "/guides/power-automate-data-operations-select-filter-join", label: "Select, Filter array and Join" }]
  },
  "choice-column": {
    detail: [
      "A choice column offers a fixed list of options. Each option has a label people see and a number Dataverse stores.",
      "Options can be **local** to one column or come from a **global choice** shared by several columns. Turn on multi-select when you create the column to allow several options.",
      "Flows return the number by default; use the formatted value to get the label."
    ],
    related: [{ href: "/patterns/dataverse-choices-combo-box-canvas-app", label: "Bind choices to a combo box" }]
  },
  "lookup-column": {
    detail: [
      "A lookup column on a child table points to one row of a parent table, creating a one-to-many relationship. The parent's primary column is what people see.",
      "Setting a lookup needs the Append privilege on the child and Append To on the parent.",
      "In canvas apps, patch a lookup with the whole parent record; in flows, use the table's entity set name and the row's ID."
    ],
    related: [{ href: "/patterns/patch-dataverse-lookup-and-choice-columns", label: "Patch lookup and choice columns" }]
  },
  "web-role": {
    detail: [
      "A web role is a group of Power Pages site users. Table permissions and page permissions are given to web roles, never to individual users.",
      "Signed-in users get the **Authenticated Users** role automatically, and visitors who aren't signed in get **Anonymous Users**. Add your own roles for partners, staff or customers.",
      "A user with several roles gets the access of all of them."
    ],
    related: [{ href: "/patterns/power-pages-table-permissions-web-roles", label: "Table permissions and web roles" }]
  },
  "generative-orchestration": {
    detail: [
      "With generative orchestration, the agent reads each message and decides which topics, tools, knowledge sources and agents to use, based on their names and descriptions.",
      "It can chain several tools in one turn and ask for missing inputs itself, which makes good descriptions as important as trigger phrases used to be.",
      "Use the activity map in the test pane to see what it chose, and why."
    ],
    related: [{ href: "/guides/copilot-studio-test-debug-agent", label: "Test and debug an agent" }]
  },
  "connection-reference": {
    detail: [
      "Flows in a solution use connection references instead of connections directly. Each environment then links the reference to its own connection.",
      "That lets the same flow run with a test account in test and a service account in production, without editing the flow.",
      "Set connection references during import, in pipelines, or with a deployment settings file."
    ],
    related: [{ href: "/tools/deployment-settings-generator", label: "Deployment settings generator" }]
  },
  "environment-variable": {
    detail: [
      "An environment variable is a solution component that stores a value, such as a SharePoint site URL or an email address, separately in each environment.",
      "Apps and flows read the variable instead of a hard-coded value, so moving a solution to production doesn't need edits.",
      "Secrets can be stored in Azure Key Vault and referenced from an environment variable."
    ],
    related: [{ href: "/patterns/dataverse-environment-variables-canvas-apps-flows", label: "Environment variables in apps and flows" }]
  },
  "named-formula": {
    detail: [
      "Named formulas are defined in App.Formulas, such as `ThemeColor = ColorValue(\"#0F6CBD\");`. Each name is worked out when it's first used and stays up to date as its inputs change.",
      "Unlike variables set in App.OnStart, they don't slow app start and can't get out of date.",
      "Use them for values derived from data or settings; use variables for values that change because someone did something."
    ],
    related: [{ href: "/tools/onstart-to-named-formulas", label: "OnStart to named formulas tool" }]
  },
  "data-row-limit": {
    detail: [
      "The data row limit is the most records a canvas app downloads for a query it can't delegate. It's 500 by default and can be raised to 10,000 in the app's settings.",
      "Raising it hides delegation problems on small data, but doesn't fix them: once the source grows past the limit, records beyond it are silently left out.",
      "Lower it to 1 or 2 while testing to find queries that aren't delegated."
    ],
    related: [{ href: "/guides/power-apps-delegation-warning-explained", label: "Delegation warnings explained" }]
  }
};

export const glossaryTerms: GlossaryTerm[] = terms
  .map((term) => (details[term.slug] ? { ...term, ...details[term.slug] } : term))
  .sort((a, b) => a.term.localeCompare(b.term, "en", { sensitivity: "base" }));

export const glossaryPath = "/glossary";
export const glossaryTermPath = (term: Pick<GlossaryTerm, "slug">) => `/glossary/${term.slug}`;
export const glossaryTermsWithPages = glossaryTerms.filter((term) => term.detail && term.detail.length > 0);

export function getGlossaryTerm(slug: string) {
  return glossaryTerms.find((term) => term.slug === slug);
}

/** The letter a term is filed under on the hub page. */
export function glossaryLetter(term: Pick<GlossaryTerm, "term">) {
  const first = term.term.charAt(0).toUpperCase();
  return /[A-Z]/.test(first) ? first : "#";
}
