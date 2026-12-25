import { learnDoc, note, p, section, table, type Guide } from "./types";

// By-task hubs for Power Apps, Power Automate and Dataverse, like the Copilot Studio and Power Pages hubs.
// Every link is checked by the QA link crawl. When a new guide, error page or pattern ships for one of these
// products, add it to the matching hub.

const published = "2026-12-23";
const updated = "2026-12-25";

const g = (slug: string, label: string) => `[${label}](/guides/${slug})`;
const e = (slug: string, label: string) => `[${label}](/errors/${slug})`;
const pt = (slug: string, label: string) => `[${label}](/patterns/${slug})`;
const list = (...links: string[]) => links.join(", ") + ".";

const powerAppsHub: Guide = {
  slug: "power-apps-guides-by-task",
  title: "Power Apps guides by task: every how-to, error fix and pattern in one place",
  shortTitle: "Power Apps guides by task",
  description: "Every BuilderVault Power Apps guide, error page and pattern, organised by what you're trying to do: choose how to build, build canvas and model-driven apps, write Power Fx, work with data, add Copilot and agents, test, share and fix problems.",
  eyebrow: "Power Apps how-to",
  keywords: ["Power Apps guides", "Power Apps tutorials", "Power Apps how to", "Power Apps troubleshooting", "canvas app guides", "model-driven app guides", "Power Apps examples"],
  published,
  updated,
  quickAnswer: "New to Power Apps? Follow the learning path at /start first. Otherwise, find the task you're on below: choosing how to build, canvas apps, model-driven apps, Power Fx formulas, data and delegation, Copilot and agents, code apps, mobile, testing and sharing, or fixing an error. Each section links the guide to read, the error pages for what goes wrong, and worked patterns you can copy.",
  sections: [
    section(
      "start",
      "Start here",
      p("If you've never built an app, the [Power Apps learning path](/start) goes step by step from your first app to sharing it. Come back here when you need something specific."),
      table(
        ["Read", "When"],
        [g("power-apps-which-way-to-build-an-app", "Which way should I build this app?"), "Choosing canvas, model-driven, code app or a Copilot Studio app"],
        [g("model-driven-vs-canvas-apps", "Model-driven vs canvas apps"), "The classic choice, in depth"],
        [g("choose-data-source-power-apps", "Choose a data source"), "SharePoint, Dataverse, SQL or Excel"],
        [g("build-first-canvas-app-sharepoint-list", "Your first canvas app"), "A working app on a SharePoint list today"],
        [g("power-platform-licensing-for-makers", "Licensing for makers"), "What you and your users need"],
        [g("power-platform-retirements-deprecations-tracker", "Retirements tracker"), "Checking whether a feature you use is going away"]
      )
    ),
    section(
      "plan",
      "Plan and generate with Copilot",
      table(
        ["Read", "When"],
        [g("power-apps-plans-create-a-plan", "Create a plan"), "Turning a business problem into roles, tables and apps"],
        [g("power-apps-plans-process-diagrams", "Plan process diagrams"), "Editing the process map"],
        [g("power-apps-plans-build-solution", "Build a solution from a plan"), "Creating the apps, flows and agents"],
        [g("power-apps-build-app-with-copilot", "Build an app with Copilot"), "Describing the data and getting an app"],
        [g("power-apps-vibe-retirement-migrate-app", "Power Apps Vibe retirement"), "You have a vibe app to keep"]
      )
    ),
    section(
      "canvas",
      "Build canvas apps",
      table(
        ["Read", "When"],
        [g("power-apps-responsive-layout-containers", "Responsive layouts"), "The app has to fit phones and desktops"],
        [g("power-apps-modern-controls-themes", "Modern controls and themes"), "Styling the app consistently"],
        [g("power-apps-component-libraries", "Component libraries"), "Reusing headers and controls across apps"],
        [g("power-apps-form-validation", "Form validation"), "Checking input before saving"],
        [g("power-apps-combo-box-items-default-selected-items-save", "Combo boxes"), "Items, defaults and saving choices"],
        [g("power-apps-nested-galleries-grouped-lists", "Nested galleries"), "Grouped lists"],
        [g("power-apps-customize-sharepoint-list-form", "Customize a SharePoint list form"), "Replacing the default list form"],
        [g("power-apps-accessible-canvas-apps", "Accessible canvas apps"), "Screen readers, keyboard and contrast"],
        [g("power-apps-embed-canvas-app-sharepoint-page", "Embed an app on a SharePoint page"), "Showing the app inside a SharePoint site"]
      ),
      p("Patterns: " + list(pt("build-modal-edit-form", "Modal edit form"), pt("power-apps-cascading-dropdowns-sharepoint", "Cascading dropdowns"), pt("power-apps-gallery-inline-edit-save", "Inline edit in a gallery"), pt("responsive-canvas-app-layout-containers", "Responsive layout"), pt("power-apps-deep-link-open-record-param", "Deep link to a record")))
    ),
    section(
      "model-driven",
      "Build model-driven apps",
      table(
        ["Read", "When"],
        [g("power-apps-build-first-model-driven-app", "Your first model-driven app"), "Starting from Dataverse tables"],
        [g("model-driven-main-forms-tabs-sections", "Main forms"), "Laying out tabs and sections"],
        [g("model-driven-quick-create-quick-view-subgrid", "Quick create, quick view and subgrids"), "Showing related rows"],
        [g("model-driven-views-charts-dashboards", "Views, charts and dashboards"), "Lists and reporting inside the app"],
        [g("model-driven-app-navigation-site-map", "Navigation and site map"), "Organising the left navigation"],
        [g("model-driven-command-bar-power-fx", "Command bar with Power Fx"), "Adding buttons"],
        [g("model-driven-custom-pages", "Custom pages"), "Canvas screens inside a model-driven app"],
        [g("model-driven-timeline-notes-activities", "Timeline"), "Notes and activities"],
        [g("model-driven-form-javascript-onload-onchange", "Form JavaScript"), "Scripting OnLoad and OnChange"],
        [g("model-driven-advanced-find-personal-views-sharing", "Advanced find and personal views"), "Filtering, saving and sharing views"],
        [g("model-driven-export-import-excel-templates", "Excel export, import and templates"), "Getting data in and out with Excel"],
        [g("model-driven-in-app-notifications", "In-app notifications"), "Alerting users inside the app"]
      ),
      p("Client API: " + list(g("model-driven-client-api-columns-controls", "columns and controls"), g("model-driven-client-api-onsave-validation", "OnSave validation"), g("model-driven-client-api-filter-lookup", "filter a lookup"), g("model-driven-client-api-subgrids", "subgrids"), g("model-driven-xrm-webapi-related-rows", "Xrm.WebApi"))),
      p("Fix it: " + list(g("model-driven-grid-view-troubleshooting", "grids and views"), g("why-is-my-model-driven-app-slow", "slow model-driven apps"), e("saving-in-progress-model-driven-form", "Saving in Progress"), e("web-resource-method-does-not-exist-model-driven", "Web resource method does not exist"), e("maximum-record-limit-exceeded-model-driven-chart", "chart record limit"), e("we-cant-find-any-apps-for-your-role-power-apps", "no apps for your role"), e("invalid-license-this-app-requires-a-license-power-apps", "Invalid License"), e("this-web-query-returned-no-data-excel-dynamic-worksheet", "Web query returned no data")))
    ),
    section(
      "power-fx",
      "Write Power Fx",
      table(
        ["Read", "When"],
        [g("power-apps-patch-vs-submitform-vs-collect", "Patch vs SubmitForm vs Collect"), "Choosing how to save"],
        [g("power-fx-lookup-vs-filter-vs-search", "LookUp vs Filter vs Search"), "Finding records"],
        [g("power-fx-set-vs-updatecontext-vs-with", "Set vs UpdateContext vs With"), "Choosing variables"],
        [g("power-fx-named-formulas-explained", "Named formulas"), "Replacing OnStart logic"],
        [g("power-fx-user-defined-types", "User-defined types"), "Typed records, typed ParseJSON and typed functions"],
        [g("power-fx-iferror-and-app-onerror", "IfError and App.OnError"), "Handling errors"],
        [g("power-fx-forall-explained", "ForAll"), "Working on every row"],
        [g("power-apps-dates-time-zones", "Dates and time zones"), "Dates come out a day off"],
        [g("speed-up-slow-power-fx-formulas", "Speed up slow formulas"), "The app is sluggish"]
      ),
      p("Formula errors: " + list(g("fix-common-power-fx-formula-errors", "common formula errors"), e("name-isnt-valid-isnt-recognized-power-apps", "Name isn't valid"), e("invalid-argument-type-expecting-text-value-power-apps", "invalid argument type"), e("incompatible-types-for-comparison-power-apps", "incompatible types"), e("behavior-function-in-a-non-behavior-property", "behavior function in a non-behavior property"), e("unexpected-characters-formula-contains-eof-where-parenclose-is-expected", "Eof where ParenClose is expected"))),
      p("Use the free [Power Fx formatter](/tools/power-fx-formatter) to tidy and check long formulas.")
    ),
    section(
      "data",
      "Work with data and delegation",
      table(
        ["Read", "When"],
        [g("power-apps-delegation-warning-explained", "Delegation warnings explained"), "You see the blue underline"],
        [g("power-apps-delegation-sharepoint", "Delegation with SharePoint"), "Your data is in SharePoint"],
        [g("power-apps-delegation-dataverse", "Delegation with Dataverse"), "Your data is in Dataverse"],
        [g("power-apps-choice-lookup-person-columns", "Choice, lookup and person columns"), "Reading and saving complex columns"],
        [g("power-apps-dataverse-security-roles-canvas-app", "Dataverse security roles"), "Showing features by role"],
        [g("power-apps-dataverse-search-canvas-app", "Dataverse search"), "Searching across tables"],
        [g("call-power-automate-flow-from-power-apps", "Call a flow"), "Running server-side logic"],
        [g("power-apps-sql-server-stored-procedures-power-fx", "SQL stored procedures"), "Running SQL logic directly from Power Fx"],
        [g("power-apps-import-excel-csv-data-canvas-app", "Import Excel or CSV data"), "Getting spreadsheet data into an app"]
      ),
      p("Patterns: " + list(pt("patch-sharepoint-people-picker-power-apps", "Patch a people picker"), pt("patch-dataverse-lookup-and-choice-columns", "Patch Dataverse lookups and choices"), pt("forall-patch-multiple-records-power-apps", "Patch many records"), pt("delegation-safe-date-range-filter", "Delegation-safe date filter"))),
      p("Save errors: " + list(e("network-error-patch-requested-operation-is-invalid", "requested operation is invalid"), e("patch-conflicts-exist-with-changes-on-the-server", "conflicts with changes on the server"), e("function-patch-has-some-invalid-arguments", "Patch has invalid arguments"), e("specified-column-is-read-only-power-apps", "column is read-only"), e("missing-column-claims-patch-person-column-power-apps", "missing column Claims")))
    ),
    section(
      "copilot",
      "Add Copilot and agents",
      table(
        ["Read", "When"],
        [g("power-apps-microsoft-copilot-canvas-apps", "Microsoft Copilot in canvas apps"), "Users ask questions about the app's data"],
        [g("power-apps-model-driven-app-in-microsoft-365-copilot", "Model-driven app in Microsoft 365 Copilot"), "Using the app from Copilot and Teams"],
        [g("power-apps-agent-feed-model-driven-app", "Agent feed"), "People supervising autonomous agents in an app"],
        [g("power-apps-mcp-server-tools", "Power Apps MCP server"), "Agents asking people for help or preparing records"],
        [g("dataverse-mcp-server", "Dataverse MCP server"), "Agents reading and writing Dataverse"]
      )
    ),
    section(
      "code",
      "Go pro-code",
      table(
        ["Read", "When"],
        [g("power-apps-code-apps-getting-started", "Code apps"), "Writing the app in React or TypeScript"],
        [g("power-apps-code-apps-connect-data-alm", "Code apps: data and deployment"), "Connectors, connection references and solutions"],
        [g("power-apps-first-pcf-code-component", "Your first PCF component"), "A custom control for canvas or model-driven apps"]
      )
    ),
    section(
      "mobile",
      "Mobile, offline and native apps",
      table(
        ["Read", "When"],
        [g("power-apps-offline-savedata-loaddata", "Offline canvas apps"), "Working without a connection"],
        [g("model-driven-app-mobile-offline", "Model-driven apps offline"), "Offline profiles on mobile"],
        [g("power-apps-barcode-reader-scan-lookup", "Barcode reader"), "Scanning items"],
        [g("power-apps-wrap-native-mobile-app", "Wrap an app as a native mobile app"), "Your own app in the App Store or Google Play"],
        [g("power-apps-wrap-code-signing-ios-android", "Wrap code signing"), "Signing the iOS and Android builds"],
        [g("power-apps-mobile-app-install-pin-troubleshoot", "The Power Apps mobile app"), "Installing, pinning apps and fixing apps that won't load"]
      ),
      p("Errors: " + list(e("we-are-unable-to-sync-offline-data-for-you-power-apps-mobile", "unable to sync offline data"), e("number-of-records-exceeds-supported-limit-power-apps-mobile-offline", "too many records offline"), e("wrap-azure-key-vault-access-errors-1000118-1000119-1000131", "wrap key vault access"), e("wrap-azure-key-vault-tag-errors-1000120-1000121-1000122-1000123", "wrap key vault tags"), e("something-went-wrong-5objp-power-apps-wrap-sign-in", "wrapped app sign-in"), e("application-contains-sensitive-information-power-apps-windows-compliant-device", "application contains sensitive information")))
    ),
    section(
      "ship",
      "Test, share and move to production",
      table(
        ["Read", "When"],
        [g("power-apps-live-monitor-app-checker", "Live monitor and App checker"), "Finding what's slow or broken"],
        [g("power-apps-playwright-testing-test-engine-replacement", "Test with Playwright"), "Automated end-to-end tests"],
        [g("power-apps-versions-restore-coauthoring", "Versions and restore"), "Rolling back a bad change"],
        [g("power-apps-canvas-app-git-source-control-pa-yaml", "Git source control"), "Keeping canvas app source in Git"],
        [g("share-power-apps-canvas-app", "Share a canvas app"), "Giving people access"],
        [g("power-apps-users-cant-open-app", "Why can't users open my app?"), "Someone you shared with can't get in"],
        [g("share-model-driven-app-security-roles", "Share a model-driven app"), "Security roles for an app"],
        [g("power-platform-solutions-explained", "Solutions"), "Packaging the app to move it"],
        [g("power-platform-pipelines-guide", "Pipelines"), "Deploying from dev to test to production"],
        [g("power-platform-guest-users-b2b", "Guest users"), "Sharing with people from another tenant"],
        [g("power-platform-pac-cli-commands-for-makers", "PAC CLI for makers"), "Scripting exports, imports and source control"]
      ),
      p("Access errors: " + list(e("you-dont-have-permission-to-view-this-data", "no permission to view this data"), e("app-not-compliant-data-loss-prevention-policies", "not compliant with DLP"), e("power-apps-requires-cookies-to-be-enabled", "cookies must be enabled"), e("thirdpartycookiesblocked-power-apps-something-went-wrong", "thirdPartyCookiesBlocked"), e("aadsts50058-sign-in-required-power-apps", "AADSTS50058 sign in required"), e("you-dont-have-correct-permissions-to-use-a-connection-power-apps", "no permission to use a connection")))
    ),
    section(
      "errors",
      "Fix an error you don't see here",
      p("Paste the message into the [error library](/errors#power-apps), which lists every Power Apps error page, or into the free [error finder](/tools/error-message-finder) for any error message."),
      note("For a canvas app, open Live monitor and reproduce the problem first. It shows the formula, the data call and the error that came back.")
    )
  ],
  faqs: [
    { question: "Where should I start learning Power Apps?", answer: "Follow the BuilderVault learning path at /start. It goes from your first canvas app to sharing it, one step at a time." },
    { question: "Should I build a canvas app or a model-driven app?", answer: "Canvas apps suit task apps on any data source with a custom layout. Model-driven apps suit processes in Dataverse with many related tables and roles. The which-way-to-build guide compares every option, including code apps." }
  ],
  relatedTools: [],
  relatedPatterns: ["build-modal-edit-form", "forall-patch-multiple-records-power-apps", "power-apps-cascading-dropdowns-sharepoint"],
  relatedLinks: [{ href: "/start", label: "Learn Power Apps step by step" }, { href: "/errors#power-apps", label: "Power Apps error pages" }, { href: "/guides/copilot-studio-guides-by-task", label: "Copilot Studio guides by task" }],
  sources: [learnDoc("power-apps/powerapps-overview", "What is Power Apps?")]
};

const powerAutomateHub: Guide = {
  slug: "power-automate-guides-by-task",
  title: "Power Automate guides by task: every how-to, error fix and pattern in one place",
  shortTitle: "Power Automate guides by task",
  description: "Every BuilderVault Power Automate guide, error page and pattern, organised by what you're trying to do: build a first flow, trigger it, filter data, write expressions, work with SharePoint, Dataverse, Excel and email, run approvals, handle errors, speed it up and move it to production.",
  eyebrow: "Power Automate how-to",
  keywords: ["Power Automate guides", "Power Automate tutorials", "Power Automate how to", "Power Automate troubleshooting", "cloud flow guides", "Power Automate error codes", "Power Automate examples"],
  published,
  updated,
  quickAnswer: "New to Power Automate? Follow the flows learning path at /start/flows first. Otherwise, find the task you're on below: triggers, filtering, expressions, SharePoint, Dataverse, Excel, email and Teams, approvals, error handling, speed and limits, desktop flows, AI, or moving flows to production. Each section links the guide to read, the error pages for what goes wrong, and worked patterns you can copy.",
  sections: [
    section(
      "start",
      "Start here",
      p("If you've never built a flow, the [Power Automate learning path](/start/flows) takes you from a first flow to a reliable one. Come back here when you need something specific."),
      table(
        ["Read", "When"],
        [g("create-first-power-automate-cloud-flow", "Your first cloud flow"), "Building one today"],
        [g("power-automate-create-flow-with-copilot", "Flows after Copilot in the designer"), "Copilot is gone from the designer"],
        [g("power-automate-which-connector-should-i-use", "Which connector should I use?"), "Picking the right connector for a task"],
        [g("power-automate-licensing-premium-process", "Premium vs Process licences"), "Working out what licence a flow needs"],
        [g("power-automate-vs-azure-logic-apps", "Power Automate vs Logic Apps"), "Choosing the platform"],
        [g("power-platform-retirements-deprecations-tracker", "Retirements tracker"), "Checking whether a feature you use is going away"]
      )
    ),
    section(
      "triggers",
      "Start the flow at the right time",
      table(
        ["Read", "When"],
        [g("power-automate-trigger-conditions-guide", "Trigger conditions"), "Running only for some items"],
        [g("power-automate-run-flow-when-column-changes", "Run when a column changes"), "Reacting to one field"],
        [g("power-automate-schedule-flow-recurrence", "Schedule with Recurrence"), "Running on a timetable"],
        [g("power-automate-trigger-settings-concurrency-split-on-retry", "Trigger settings"), "Concurrency, split on and retries"],
        [g("call-power-automate-flow-from-power-apps", "Call a flow from Power Apps"), "Running from a button"]
      ),
      p("Patterns: " + list(pt("power-automate-trigger-condition-status-changed", "Run only when status changes"), pt("power-automate-avoid-infinite-update-loop", "Avoid infinite update loops"))),
      p("Errors: " + list(e("problem-with-the-flows-trigger", "problem with the flow's trigger"), e("cannotdisabletriggerconcurrency-power-automate", "CannotDisableTriggerConcurrency"), e("triggerinputschemamismatch-power-automate", "TriggerInputSchemaMismatch")))
    ),
    section(
      "data",
      "Filter and shape data",
      table(
        ["Read", "When"],
        [g("filter-query-vs-filter-array-vs-condition", "Filter Query vs Filter array vs Condition"), "Choosing where to filter"],
        [g("sharepoint-get-items-filter-query", "Get items Filter Query"), "Filtering SharePoint by column type"],
        [g("power-automate-filter-query-by-date", "Filter by date"), "Date filters in SharePoint"],
        [g("power-automate-data-operations-select-filter-join", "Data operations"), "Select, Filter array, Join and Compose"],
        [g("power-automate-parse-json-guide", "Parse JSON"), "Reading JSON, and when to skip it"],
        [g("power-automate-variables-vs-compose", "Variables vs Compose"), "Storing values"]
      ),
      p("Patterns: " + list(pt("filter-array-instead-of-apply-to-each", "Filter array instead of Apply to each"), pt("select-union-remove-duplicates-power-automate", "Remove duplicates"), pt("get-more-than-5000-items-power-automate", "More than 5,000 items"), pt("chunk-array-into-batches-power-automate", "Split an array into batches"))),
      p("Errors: " + list(e("the-query-is-not-valid-get-items", "The query is not valid"), e("foreach-expression-result-must-be-valid-array", "must be a valid array"), e("parse-json-schema-validation-failed-expected-string-got-null", "Expected String but got Null"), e("array-index-0-is-outside-bounds-0-1-of-array-power-automate", "array index outside bounds")))
    ),
    section(
      "expressions",
      "Write expressions",
      table(
        ["Read", "When"],
        [g("power-automate-expressions-explained", "Expressions explained"), "Reading and writing them"],
        [g("power-automate-time-zones-convert-format-dates", "Time zones and dates"), "Dates come out wrong"],
        [g("power-automate-numbers-int-float-decimal", "Numbers"), "int, float and decimal"],
        [g("power-automate-choice-person-lookup-values", "Choice, Person and Lookup values"), "Reading complex SharePoint columns"]
      ),
      p("Use the free [expression reference](/expressions) for every function. Errors: " + list(e("invalidtemplate-unable-to-process-template-language-expressions", "InvalidTemplate"), e("template-function-expects-string-provided-value-null", "value is of type Null"), e("datetime-string-must-match-iso-8601-format", "must match ISO 8601"), e("the-expression-is-invalid-power-automate", "The expression is invalid")))
    ),
    section(
      "connectors",
      "SharePoint, Dataverse, Excel, email and Teams",
      table(
        ["Read", "When"],
        [g("sharepoint-internal-column-names-power-automate", "SharePoint internal names"), "A column isn't found"],
        [g("power-automate-send-http-request-to-sharepoint", "HTTP request to SharePoint"), "The connector can't do it"],
        [g("power-automate-copy-move-sharepoint-files", "Copy or move files"), "Moving documents"],
        [g("dataverse-list-rows-filter-rows", "Dataverse List rows"), "Filtering Dataverse"],
        [g("power-automate-office-scripts-run-script", "Office Scripts"), "Processing Excel in one call"],
        [g("power-automate-shared-mailbox-flows", "Shared mailbox flows"), "Working from a team inbox"],
        [g("teams-workflows-replace-office-365-connectors-webhooks", "Teams Workflows webhooks"), "Posting alerts to Teams now connectors are retired"],
        [g("teams-workflows-not-working-troubleshooting", "Troubleshoot Teams Workflows"), "A Teams workflow or webhook stopped posting"]
      ),
      p("Every connector quick start is listed in the [connector chooser](/guides/power-automate-which-connector-should-i-use)."),
      p("Patterns: " + list(pt("power-automate-email-html-table", "Email an HTML table"), pt("sharepoint-batch-create-update-items-power-automate", "Batch create SharePoint items"), pt("dataverse-alternate-key-upsert-power-automate", "Upsert Dataverse rows"), pt("populate-word-template-convert-pdf-power-automate", "Word template to PDF"))),
      p("Errors: " + list(e("column-does-not-exist-deleted-by-another-user", "column does not exist"), e("exceeds-list-view-threshold-power-automate", "list view threshold"), e("excel-error-executing-the-api-no-table", "Excel: no table"), e("not-authorized-to-send-mail-on-behalf-of-sending-account", "not authorized to send mail"), e("request-entity-too-large-teams-post-message-power-automate", "Teams: request entity too large")))
    ),
    section(
      "approvals",
      "Run approvals",
      table(
        ["Read", "When"],
        [g("sharepoint-document-approval-content-approval-flow", "SharePoint document approval"), "Approving documents"],
        [g("worked-example-adaptive-card-approval-teams", "Adaptive card approval in Teams"), "A custom approval card"]
      ),
      p("Patterns: " + list(pt("power-automate-approval-with-sharepoint-status-sync", "Approval with status sync"), pt("power-automate-get-manager-approval-route", "Route to the manager"), pt("power-automate-approval-timeout-escalation", "Escalate timed-out approvals"))),
      p("Errors: " + list(e("approval-timed-out-after-30-days-power-automate", "timed out after 30 days"), e("approval-email-not-received-power-automate", "email not received"), e("required-field-assignedto-contained-no-valid-users", "assignedTo contained no valid users"), e("approvals-dataverse-database-not-ready", "database not ready")))
    ),
    section(
      "reliable",
      "Handle errors, speed and limits",
      table(
        ["Read", "When"],
        [g("troubleshoot-failed-flow-run", "Troubleshoot a failed run"), "A run failed and you don't know why"],
        [g("power-automate-try-catch-finally-scope", "Try, catch and finally"), "Handling failures in the flow"],
        [g("power-automate-notifications-without-mobile-app", "Notifications without the mobile app"), "Alerts and failure notices now the mobile app is gone"],
        [g("power-automate-do-until-loop", "Do until loops"), "Waiting or polling"],
        [g("power-automate-child-flows-run-a-child-flow", "Child flows"), "Splitting a big flow"],
        [g("why-is-my-power-automate-flow-slow", "Why is my flow slow?"), "Runs take too long"],
        [g("power-automate-limits", "Limits reference"), "Request, size and time limits"],
        [g("power-automate-flow-run-history-dataverse", "Run history in Dataverse"), "Reporting on runs"],
        [g("power-automate-monitor-flows-you-own", "Monitor the flows you own"), "Failure emails, analytics and the automation center"],
        [g("why-power-automate-flow-turned-off-or-suspended", "Why was my flow turned off?"), "A flow stopped running or was suspended"]
      ),
      p("Errors: " + list(e("actionfailed-no-dependent-actions-succeeded", "ActionFailed"), e("429-rate-limit-exceeded-power-automate", "429 rate limit"), e("actiontimedout-power-automate", "ActionTimedOut"), e("flowrunquotaexceeded-power-automate", "FlowRunQuotaExceeded"), e("workflowrunactionrepetitionquotaexceeded-power-automate", "repetition quota exceeded"), e("looks-like-this-workflow-is-disabled-by-your-organization", "workflow disabled by your organization")))
    ),
    section(
      "ai",
      "AI, process mining and desktop flows",
      table(
        ["Read", "When"],
        [g("power-automate-ai-builder-invoices-receipts-text", "AI Builder in flows"), "Reading invoices, receipts and text"],
        [g("power-automate-generative-actions", "Generative actions"), "Letting AI choose the actions"],
        [g("power-automate-process-mining-getting-started", "Process mining"), "Finding how a process really runs"],
        [g("power-automate-desktop-flows-getting-started", "Desktop flows"), "Automating apps with no API"],
        ["[Desktop flows learning path](/start/desktop-flows)", "Learning desktop flows step by step"]
      ),
      p("Desktop flows have their own section in the [guides index](/guides), from setting up a machine to fixing errors.")
    ),
    section(
      "ship",
      "Move flows to production",
      table(
        ["Read", "When"],
        [g("power-automate-solution-aware-cloud-flows", "Solution-aware flows"), "Putting flows in a solution"],
        [g("power-platform-connection-references-environment-variables", "Connection references and environment variables"), "Making flows portable"],
        [g("power-platform-pipelines-guide", "Pipelines"), "Deploying between environments"],
        [g("hand-over-power-automate-flows-when-someone-leaves", "Hand over flows"), "Someone is leaving"],
        [g("power-automate-share-cloud-flow-co-owners-run-only", "Share a cloud flow"), "Adding co-owners or run-only users"],
        [g("power-automate-move-flow-between-environments", "Move a flow to another environment"), "Export a package or use a solution"],
        [g("power-automate-secure-http-request-trigger", "Secure the HTTP request trigger"), "Controlling who can call a flow's URL"],
        [g("power-platform-guest-users-b2b", "Guest users"), "Sharing with people from another tenant"]
      ),
      p("Errors: " + list(e("child-workflows-only-support-embedded-connections", "child workflows only support embedded connections"), e("flowcheckererror-power-automate", "FlowCheckerError"), e("directapiauthorizationrequired-power-automate", "DirectApiAuthorizationRequired")))
    ),
    section(
      "errors",
      "Fix an error you don't see here",
      p("Paste the message into the [error library](/errors#power-automate), which lists every Power Automate error page. Most errors show in the failed action's outputs in the run history."),
      note("Open the failed run, select the red action, and read its inputs and outputs before changing anything. The first failing action is usually the cause; later ones fail because it did.")
    )
  ],
  faqs: [
    { question: "Where should I start learning Power Automate?", answer: "Follow the flows learning path at /start/flows. It goes from a first cloud flow to error handling and moving flows to production." },
    { question: "How do I find out why a flow failed?", answer: "Open the run in the flow's run history, select the first action marked failed, and read its outputs. Then look the message up in the Power Automate section of the error library." }
  ],
  relatedTools: [],
  relatedPatterns: ["filter-array-instead-of-apply-to-each", "power-automate-try-catch-scope-error-handling", "get-more-than-5000-items-power-automate"],
  relatedLinks: [{ href: "/start/flows", label: "Learn Power Automate step by step" }, { href: "/errors#power-automate", label: "Power Automate error pages" }, { href: "/expressions", label: "Flow expression reference" }],
  sources: [learnDoc("power-automate/getting-started", "Get started with Power Automate")]
};

const dataverseHub: Guide = {
  slug: "dataverse-guides-by-task",
  title: "Dataverse guides by task: every how-to, error fix and pattern in one place",
  shortTitle: "Dataverse guides by task",
  description: "Every BuilderVault Dataverse guide, error page and pattern, organised by what you're trying to do: design tables and columns, secure data, add business logic, use it from apps and flows, write code against it, integrate and manage capacity.",
  eyebrow: "Dataverse how-to",
  keywords: ["Dataverse guides", "Dataverse tutorials", "Dataverse how to", "Dataverse troubleshooting", "Dataverse error codes", "Dataverse examples", "Dataverse patterns"],
  published,
  updated,
  quickAnswer: "New to Dataverse? Start with What is Dataverse and the Dataverse learning path. Otherwise, find the task you're on below: designing tables and columns, security, business logic, using Dataverse from Power Apps and Power Automate, developer topics, integration and AI, or capacity and solutions. Each section links the guide to read, the error pages for what goes wrong, and worked patterns you can copy.",
  sections: [
    section(
      "start",
      "Start here",
      table(
        ["Read", "When"],
        [g("what-is-dataverse", "What is Dataverse?"), "You're deciding whether to use it"],
        [g("dataverse-create-first-table", "Create your first table"), "Starting a data model"],
        [g("dataverse-for-teams-vs-dataverse-upgrade", "Dataverse for Teams vs Dataverse"), "You have Dataverse for Teams, which is deprecated"],
        [g("power-platform-retirements-deprecations-tracker", "Retirements tracker"), "Every current retirement and its replacement"]
      ),
      p("The [Dataverse learning path](/start/dataverse) takes you through it step by step.")
    ),
    section(
      "design",
      "Design tables and columns",
      table(
        ["Read", "When"],
        [g("dataverse-column-data-types", "Column types"), "Choosing a data type"],
        [g("dataverse-choice-columns-global-local", "Choice columns"), "Global or local choices"],
        [g("dataverse-table-relationships-lookups-cascade", "Relationships"), "Lookups and cascade behaviour"],
        [g("dataverse-formula-calculated-rollup-columns", "Formula, calculated and rollup columns"), "Values worked out from other columns"],
        [g("dataverse-prompt-columns", "Prompt columns"), "Values written by AI"],
        [g("dataverse-alternate-keys", "Alternate keys"), "Matching rows from another system"],
        [g("dataverse-table-ownership-user-team-organization", "Table ownership"), "User, team or organisation owned"],
        [g("dataverse-elastic-tables-vs-standard-tables", "Elastic vs standard tables"), "Very large or fast-changing data"],
        [g("dataverse-virtual-tables-sharepoint-sql", "Virtual tables"), "Showing outside data without copying it"]
      ),
      p("Patterns: " + list(pt("dataverse-autonumber-column-request-numbers", "Autonumber request IDs"), pt("dataverse-date-only-time-zone-behavior", "Date behaviour"), pt("dataverse-status-reason-transitions", "Status reason transitions"), pt("dataverse-duplicate-detection-rules-keys", "Prevent duplicates"))),
      p("Errors: " + list(e("length-of-attribute-exceeded-maximum-allowed-length-dataverse", "attribute exceeded maximum length"), e("picklist-value-out-of-range-outside-the-valid-range-dataverse", "choice value out of range"), e("record-with-matching-key-values-already-exists-dataverse", "matching key values already exist"), e("cannot-create-related-entities-elastic-table-deep-insert", "deep insert on an elastic table")))
    ),
    section(
      "security",
      "Secure the data",
      table(
        ["Read", "When"],
        [g("dataverse-security-roles-privileges-access-levels", "Security roles explained"), "Privileges and access levels"],
        [g("power-apps-dataverse-security-roles-canvas-app", "Security roles in canvas apps"), "Showing features by role"],
        [g("dataverse-add-users-environment-missing-user", "Add users to an environment"), "A user is missing or can't get in"]
      ),
      p("Patterns: " + list(pt("dataverse-column-security-profiles", "Column security profiles"), pt("dataverse-team-ownership-access-teams", "Owner and access teams"), pt("dataverse-auditing-enable-read-history", "Auditing"))),
      p("Errors: " + list(e("principal-user-is-missing-privilege-dataverse", "missing privilege"), e("user-does-not-have-create-permissions-to-a-secured-field", "no create permission to a secured field"), e("object-you-tried-to-delete-is-associated-with-another-object-dataverse", "can't delete an associated row"), e("string-or-binary-data-would-be-truncated-dataverse", "string or binary data would be truncated")))
    ),
    section(
      "logic",
      "Add business logic",
      table(
        ["Read", "When"],
        [g("dataverse-business-rules-vs-flows-vs-plug-ins", "Business rules vs flows vs plug-ins"), "Choosing where logic runs"],
        [g("dataverse-business-rules", "Business rules"), "No-code validation and defaults"],
        [g("dataverse-business-process-flows", "Business process flows"), "Guiding users through stages"],
        [g("dataverse-first-plug-in-step-by-step", "Your first plug-in"), "Server-side C# logic"],
        [g("dataverse-custom-api-create-call", "Custom APIs"), "Your own messages"],
        [g("dataverse-business-events-when-an-action-is-performed", "Business events"), "Reacting to events"]
      ),
      p("Plug-in errors: " + list(e("isv-code-aborted-the-operation-dataverse", "ISV code aborted the operation"), e("unexpected-error-occurred-from-isv-code-dataverse", "unexpected error from ISV code"), e("sandbox-worker-process-crashed-dataverse", "Sandbox Worker process crashed"), e("given-key-was-not-present-in-the-dictionary-dataverse", "key not present in the dictionary")))
    ),
    section(
      "apps-flows",
      "Use Dataverse from apps and flows",
      table(
        ["Read", "When"],
        [g("power-apps-delegation-dataverse", "Delegation with Dataverse"), "Filtering large tables in canvas apps"],
        [g("dataverse-list-rows-filter-rows", "List rows and filter rows"), "Querying in flows"],
        [g("dataverse-fetchxml-queries", "FetchXML"), "Aggregates and complex queries"],
        [g("dataverse-dataflows-import-and-sync-data", "Dataflows"), "Loading and syncing data"]
      ),
      p("Patterns: " + list(pt("patch-dataverse-lookup-and-choice-columns", "Patch lookups and choices"), pt("dataverse-set-lookup-odata-bind-power-automate", "Set a lookup in a flow"), pt("dataverse-expand-related-rows-power-automate", "Expand related rows"), pt("dataverse-trigger-filter-select-columns", "Limit Dataverse triggers"))),
      p("Flow errors: " + list(e("resource-not-found-for-the-segment-dataverse", "resource not found for the segment"), e("could-not-find-a-property-named-dataverse", "could not find a property"), e("entity-with-id-does-not-exist-dataverse", "entity with ID does not exist"), e("cannot-convert-the-literal-to-the-expected-type-edm-guid-dataverse", "cannot convert to Edm.Guid")))
    ),
    section(
      "developer",
      "Code against Dataverse",
      table(
        ["Read", "When"],
        [g("dataverse-web-api-app-registration-oauth", "Web API from outside apps"), "Calling Dataverse from your own code"],
        [g("dataverse-sdk-dotnet-serviceclient", "SDK for .NET"), "C# with ServiceClient"],
        [g("dataverse-webhooks-azure-service-bus", "Webhooks and Service Bus"), "Pushing events out"],
        [g("dataverse-mcp-server", "Dataverse MCP server"), "Letting agents work with Dataverse"]
      ),
      p("Errors: " + list(e("number-of-requests-exceeded-limit-6000-dataverse", "6,000 requests limit"), e("combined-execution-time-exceeded-limit-dataverse", "combined execution time"), e("no-http-resource-was-found-that-matches-the-request-uri-dataverse", "no HTTP resource matches"), e("sql-error-execution-timeout-expired-dataverse", "SQL timeout"), e("generic-sql-error-sql-number-1205-deadlock-dataverse", "Generic SQL error 1205 (deadlock)"), e("transaction-sql-command-already-rolled-back-or-committed-dataverse", "transaction already rolled back")))
    ),
    section(
      "platform",
      "Solutions, analytics and capacity",
      table(
        ["Read", "When"],
        [g("power-platform-solutions-explained", "Solutions"), "Packaging tables and apps"],
        [g("dataverse-solution-layers", "Solution layers"), "A change won't show up"],
        [g("dataverse-git-integration", "Git integration"), "Source control for solutions"],
        [g("dataverse-link-to-microsoft-fabric", "Link to Fabric"), "Analytics on Dataverse data"],
        [g("dataverse-long-term-data-retention", "Long-term retention"), "Archiving old rows"],
        [g("dataverse-restore-deleted-records-recycle-bin", "Restore deleted rows"), "Getting back rows someone deleted"],
        [g("dataverse-capacity-storage-overage", "Capacity and storage"), "Running out of space"]
      ),
      p("Patterns: " + list(pt("dataverse-bulk-delete-jobs", "Bulk delete jobs"), pt("dataverse-environment-variables-canvas-apps-flows", "Environment variables"))),
      p("Errors: " + list(e("picklist-value-not-valid-before-restoring-record-dataverse", "picklist value not valid before restoring")))
    ),
    section(
      "errors",
      "Fix an error you don't see here",
      p("Paste the message into the [error library](/errors#dataverse). Errors that Dataverse returns to a flow are listed under [Power Automate](/errors#power-automate), and solution import errors under [Solution import](/errors#solution-import)."),
      note("Dataverse error messages often include a code such as 0x80040265. Search the library for both the text and the code.")
    )
  ],
  faqs: [
    { question: "Where should I start learning Dataverse?", answer: "Read What is Dataverse, then follow the Dataverse learning path at /start/dataverse, which goes from a first table to security and solutions." },
    { question: "Should I put logic in a business rule, a flow or a plug-in?", answer: "Business rules suit simple validation and defaults on forms, flows suit logic that can run after the save, and plug-ins suit logic that must run inside the transaction. The business rules vs flows vs plug-ins guide compares them." }
  ],
  relatedTools: [],
  relatedPatterns: ["patch-dataverse-lookup-and-choice-columns", "dataverse-alternate-key-upsert-power-automate", "dataverse-column-security-profiles"],
  relatedLinks: [{ href: "/start/dataverse", label: "Learn Dataverse step by step" }, { href: "/errors#dataverse", label: "Dataverse error pages" }, { href: "/guides/power-apps-guides-by-task", label: "Power Apps guides by task" }],
  sources: [learnDoc("power-apps/maker/data-platform/data-platform-intro", "What is Microsoft Dataverse?")]
};

export const productHubGuides: Guide[] = [powerAppsHub, powerAutomateHub, dataverseHub];
