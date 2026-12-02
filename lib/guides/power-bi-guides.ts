import { code, learnDoc, note, ol, p, section, table, ul, type Guide } from "./types";

// Power BI integration guides (batch 5).
// Checked on 2026-12-02 against the Power Apps docs (Power Apps visual for Power BI, Power BI tile control,
// Create a Power BI report using data from Dataverse, Power BI embedded system dashboards, Embed a Power BI report
// in a model-driven main form), the Power Platform admin doc on Power BI visualization embedding, the Power BI docs
// (Create a Power Automate visual for Power BI, Export and email a report with Power Automate) and the Power BI
// connector reference.

const published = "2026-12-02";
const eyebrow = "Power BI how-to";
const canvas = (page: string, label: string) => learnDoc(`power-apps/maker/canvas-apps/${page}`, label);
const mda = (page: string, label: string) => learnDoc(`power-apps/maker/model-driven-apps/${page}`, label);
const pbi = (page: string, label: string) => learnDoc(`power-bi/${page}`, label);

const overviewLink = { href: "/guides/power-bi-power-apps-power-automate-integration", label: "Power BI with Power Apps and Power Automate" };

export const powerAppsVisualGuide: Guide = {
  slug: "power-bi-power-apps-visual",
  title: "Power Apps visual for Power BI: act on report data without leaving the report",
  shortTitle: "Power Apps visual in Power BI",
  description: "Embed a canvas app in a Power BI report with the Power Apps visual, pass the filtered report data in through PowerBIIntegration, write back to the source, and know the limits: 1,000 rows, separate sharing and refresh rules.",
  eyebrow,
  keywords: ["Power Apps visual Power BI", "PowerBIIntegration.Data", "PowerBIIntegration.Refresh", "write back from Power BI", "embed canvas app in Power BI report"],
  published,
  updated: published,
  quickAnswer: "Add the Power Apps visual to a report, drag in the fields the app needs, then create a new app or pick one. In the app, PowerBIIntegration.Data is a read-only table of the rows the report is currently showing, so filtering the report updates the app. Use it to look up and Patch records in your real data source. Up to 1,000 rows are passed. Share the app separately with report users, and call PowerBIIntegration.Refresh() to refresh the report, which only works for apps created from the visual on DirectQuery sources.",
  sections: [
    section(
      "setup",
      "Set it up",
      ol(
        "Publish the report to the Power BI service and open it in Edge or Chrome, in edit mode.",
        "Add the **Power Apps** visual and drag the fields the app needs into it.",
        "Choose **Create new** (recommended) or pick an existing app, and the environment.",
        "Build the app in Power Apps Studio, which opens with a live link to the report.",
        "Save and publish the app, share it with the report's users, then save the report."
      ),
      note("If you change the fields on the visual later, edit the app from the visual's **More options** > **Edit** in the Power BI service, or the app and visual get out of step.")
    ),
    section(
      "formulas",
      "Use the report data",
      code(`// Gallery Items: the rows the report is showing
PowerBIIntegration.Data

// Patch the real record behind the selected row
Patch(
    Accounts,
    LookUp(Accounts, 'Account Number' = galRows.Selected.AccountNumber),
    { 'Follow up': true }
);
PowerBIIntegration.Refresh()`, "Write back and refresh"),
      p("Treat `PowerBIIntegration.Data` as read-only context. Save changes to Dataverse, SharePoint or SQL, not to Power BI.")
    ),
    section(
      "limits",
      "Limits",
      ul(
        "Up to 1,000 rows are passed from Power BI to the app.",
        "Refresh() needs an app created from the visual and a DirectQuery data source.",
        "The visual can't filter the report or send data back to it.",
        "Not supported in embed-for-your-customers scenarios or Power BI Report Server.",
        "Launch() only supports https URLs.",
        "Guest users need extra conditions: the tenant ID in the app link, authenticated Power BI access and the app shared with them."
      )
    )
  ],
  faqs: [
    { question: "Why is PowerBIIntegration.Data empty in Studio?", answer: "In Power BI Desktop, data only flows to Studio when you create the app. Edit from the Power BI service to see live data while you build." },
    { question: "Do report users need a Power Apps licence?", answer: "They need whatever licence the app's connectors require, the same as opening the app anywhere else." },
    { question: "Why don't my changes show in the report?", answer: "Import-mode reports only update on the next refresh. Use DirectQuery and PowerBIIntegration.Refresh() for immediate updates." }
  ],
  relatedTools: ["power-fx-formatter", "patch-formula-builder"],
  relatedPatterns: [],
  relatedLinks: [overviewLink, { href: "/guides/power-bi-tile-report-canvas-app", label: "Power BI in a canvas app" }, { href: "/guides/power-bi-power-automate-visual", label: "Power Automate visual" }],
  sources: [canvas("powerapps-custom-visual", "Power Apps visual for Power BI")]
};

export const powerBiTileGuide: Guide = {
  slug: "power-bi-tile-report-canvas-app",
  title: "Show a Power BI tile or report in a canvas app",
  shortTitle: "Power BI in a canvas app",
  description: "Use the Power BI tile control to show a dashboard tile or report inside a canvas app, filter it from the app, keep performance reasonable, and share both the app and the Power BI content.",
  eyebrow,
  keywords: ["Power BI tile control", "Power Apps Power BI tile", "embed Power BI report canvas app", "TileUrl filter", "AllowNewAPI", "LoadPowerBIContent"],
  published,
  updated: published,
  quickAnswer: "Insert the Power BI tile control and pick the workspace, dashboard and tile, or set AllowNewAPI to true and paste a report or dashboard embed URL into TileUrl. Filter by building the URL from app values; with the new API, use Power BI URL filter syntax. Users need access to the Power BI content as well as the app. Microsoft recommends no more than three tiles loaded at once; use LoadPowerBIContent to load them only when shown. Embedded Power BI URLs don't work in the Power Apps mobile app.",
  sections: [
    section(
      "add",
      "Add the control",
      ol(
        "Insert **Power BI tile** from the Insert pane.",
        "Choose **Workspace**, **Dashboard** and **Tile** in the properties panel, or",
        "Set **AllowNewAPI** to true and paste an **Embed URL** from Power BI into **TileUrl** to show a whole report or dashboard."
      )
    ),
    section(
      "filter",
      "Filter from the app",
      code(`// AllowNewAPI = false: one string filter, eq only
"https://app.powerbi.com/embed?dashboardId=<id>&tileId=<id>&config=<hash>"
    & "&$filter=Store/Territory eq '" & drpTerritory.Selected.Value & "'"`, "Original API"),
      p("With AllowNewAPI true, append Power BI's URL query string filters to a report embed URL instead. Test the exact table and column names, which are case-sensitive.")
    ),
    section(
      "share",
      "Sharing and performance",
      ul(
        "Share the dashboard or report in Power BI with the app's users, or they see a blank tile.",
        "Each user needs a Power BI licence that lets them view the content.",
        "Keep three or fewer tiles loaded; set **LoadPowerBIContent** to load only the visible one.",
        "Not available in China and some GCC High and DoD environments."
      ),
      note("Embedded Power BI URLs don't authenticate in the Power Apps mobile player. For mobile users, link out to the Power BI app with Launch() instead.")
    )
  ],
  faqs: [
    { question: "Why is the tile blank for some users?", answer: "They don't have access to the Power BI content or a suitable Power BI licence. Share the report or dashboard with them in Power BI." },
    { question: "Can I filter on a number or date?", answer: "With the original API only string values and eq are supported. Use the new API with URL filters for other types." },
    { question: "Does the tile update when data changes?", answer: "It shows what Power BI has. Import-mode content updates on Power BI's refresh schedule." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [overviewLink, { href: "/guides/power-bi-power-apps-visual", label: "Power Apps visual in Power BI" }],
  sources: [canvas("controls/control-power-bi-tile", "Power BI tile control"), pbi("collaborate-share/service-url-filters", "Filter a report using URL query string parameters")]
};

export const powerAutomateVisualGuide: Guide = {
  slug: "power-bi-power-automate-visual",
  title: "Power Automate visual in Power BI: run a flow from a report button",
  shortTitle: "Power Automate visual",
  description: "Add a Power Automate button to a Power BI report that runs a flow with the data in front of the reader, such as emailing a filtered list or creating tasks, plus sharing, testing and the 1,000-row limit.",
  eyebrow,
  keywords: ["Power Automate visual Power BI", "Power BI button trigger", "run flow from Power BI report", "Power BI to Power Automate", "Power BI flow button"],
  published,
  updated: published,
  quickAnswer: "Add the Power Automate visual to the report in Power BI Desktop or the service, drag in the fields the flow needs, then select More options > Edit and create a new Instant cloud flow from inside the report. The fields arrive as dynamic content from the Power BI button trigger. Save, select Apply, then grant report readers run access under Run only users. Readers press the button, and the flow gets up to 1,000 rows matching the report's current filters.",
  sections: [
    section(
      "build",
      "Build the flow from the report",
      ol(
        "Add the **Power Automate** visual from the Visualizations pane (or Insert > Power Automate in Desktop).",
        "Drag fields into **Power Automate Data**.",
        "Select **More options** > **Edit**, then **New** > **Instant cloud flow**.",
        "Add steps using the fields as dynamic content, for example **Apply to each** row and **Send an email (V2)**.",
        "Name and **Save** the flow, then select **Apply** on its details page.",
        "Style the button text and colours in the Format pane."
      ),
      note("Create the flow from inside the report. A flow built in the Power Automate portal with the Power BI trigger can't see the report's fields.")
    ),
    section(
      "share",
      "Let readers run it",
      ul(
        "In the flow's **Run only users** section, select **Edit** and add users or Microsoft Entra groups.",
        "Add co-owners with **Share** if others will edit it.",
        "Test in edit mode by Ctrl-clicking the button, and check runs under the visual's **Details**."
      )
    ),
    section(
      "limits",
      "Limits",
      ul(
        "Up to 1,000 records are sent per run.",
        "Only fields the flow's actions use are included.",
        "The button can't take extra manual inputs.",
        "Not supported in embedded analytics, Publish to web or exports.",
        "Flows run only from the report, not from the Power Automate portal.",
        "Not supported in Azure Government (GCC and GCC High) tenants."
      )
    )
  ],
  faqs: [
    { question: "What licence do readers need?", answer: "Run access to the flow. If the flow uses premium connectors, the people who run it need premium licensing as for any manually triggered flow." },
    { question: "Why is the trigger body empty?", answer: "The flow was probably created outside the report, or the fields aren't used by any action. Recreate it from the visual and reference the fields." },
    { question: "Can it run on a schedule?", answer: "No. It runs when a reader presses the button. For schedules, use a scheduled flow with the Power BI connector." }
  ],
  relatedTools: ["power-automate-expression-builder"],
  relatedPatterns: [],
  relatedLinks: [overviewLink, { href: "/guides/power-bi-connector-refresh-export-alerts", label: "Power BI connector in flows" }],
  sources: [pbi("create-reports/power-bi-automate-visual", "Create a Power Automate visual for Power BI")]
};

export const powerBiDataverseGuide: Guide = {
  slug: "power-bi-dataverse-connector-reports",
  title: "Build Power BI reports on Dataverse: connector, Import or DirectQuery",
  shortTitle: "Power BI reports on Dataverse",
  description: "Connect Power BI Desktop to Dataverse, choose between Import and DirectQuery, handle choice and lookup columns, and know the TDS endpoint, port and security requirements, with when to use the legacy connector or Fabric link instead.",
  eyebrow,
  keywords: ["Power BI Dataverse connector", "Dataverse DirectQuery Power BI", "Dataverse TDS endpoint", "Power BI choice column Dataverse", "Common Data Service legacy connector"],
  published,
  updated: published,
  quickAnswer: "In Power BI Desktop, select Get data > Dataverse, sign in, pick the environment and tables, then choose Import (recommended for most reports, refreshed on a schedule) or DirectQuery (live, and applies the viewer's Dataverse security). The connector uses the TDS endpoint, which must be enabled in the environment, over TCP port 1433 or 5558. Choice columns arrive as two columns, the value and the label. For large or many-table analytics, Link to Fabric is a better fit.",
  sections: [
    section(
      "connect",
      "Connect",
      ol(
        "Check **Enable TDS endpoint** is on in the environment's feature settings.",
        "In Power BI Desktop, **Get data** > **Dataverse** > **Connect**, and sign in.",
        "Expand the environment, select tables and **Load**.",
        "Choose **Import** or **DirectQuery**."
      ),
      note("Ports 1433 or 5558 must be open. If only 5558 is, add it to the environment URL, such as contoso.crm.dynamics.com,5558. Most proxies don't handle the TDS protocol.")
    ),
    section(
      "mode",
      "Import or DirectQuery",
      table(
        ["", "Import", "DirectQuery"],
        ["Freshness", "As of the last refresh", "Live"],
        ["Speed", "Fast visuals", "Each visual queries Dataverse"],
        ["Security", "Whatever the dataset owner could read", "Each viewer's own Dataverse access"],
        ["Best for", "Most reports", "Row-level Dataverse security, near real-time"]
      )
    ),
    section(
      "columns",
      "Columns to know",
      ul(
        "Choice columns come as two columns, such as `approvalstatus` (the number) and `approvalstatusname` (the label). Use the name column in visuals.",
        "Lookups give the related row's ID; add the related table and create a relationship.",
        "Use the legacy **Common Data Service (Legacy)** connector for results over 80 MB, paging or image columns."
      )
    ),
    section(
      "alternatives",
      "When to use something else",
      p("For many tables, large volumes or combining with other data, [link Dataverse to Microsoft Fabric](/guides/dataverse-link-to-microsoft-fabric) and build Direct Lake reports. For a quick look from a model-driven view, users can select **Visualize this view**.")
    )
  ],
  faqs: [
    { question: "Why can't Power BI connect to Dataverse?", answer: "Usually the TDS endpoint is off, ports 1433 and 5558 are blocked, or a proxy is in the way." },
    { question: "Does Import respect Dataverse security?", answer: "Import loads what the person refreshing can read. Viewers then see everything in the dataset unless you add Power BI row-level security. DirectQuery applies each viewer's own access." },
    { question: "What licence do I need?", answer: "A Power BI licence to build and share reports, plus read access to the Dataverse tables." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [overviewLink, { href: "/guides/dataverse-link-to-microsoft-fabric", label: "Dataverse Link to Fabric" }, { href: "/guides/power-bi-embed-model-driven-app", label: "Power BI in model-driven apps" }],
  sources: [learnDoc("power-apps/maker/data-platform/data-platform-powerbi-connector", "Create a Power BI report using data from Dataverse")]
};

export const powerBiModelDrivenGuide: Guide = {
  slug: "power-bi-embed-model-driven-app",
  title: "Embed Power BI in a model-driven app: dashboards, forms and environment variables",
  shortTitle: "Power BI in model-driven apps",
  description: "Show Power BI in model-driven apps three ways: a Power BI embedded system dashboard, a report on a main form filtered to the current row, and personal dashboards, with environment variables so the report moves between environments.",
  eyebrow,
  keywords: ["Power BI embedded system dashboard", "Power BI model-driven form", "Power BI visualization embedding setting", "Power BI environment variable dashboard", "embed Power BI Dynamics 365 form"],
  published,
  updated: published,
  quickAnswer: "For a system dashboard, open a solution and select New > Dashboard > Power BI embedded, pick the report or dashboard, then add it to the app as a dashboard page. Turn on Use environment variable so the workspace and report can differ per environment. To show a report on a main form filtered to the current record, export the solution, replace a placeholder subgrid's control in customizations.xml with the Power BI control and filter, and re-import. Users still need access to the Power BI content.",
  sections: [
    section(
      "dashboard",
      "System dashboard",
      ol(
        "In a solution, select **New** > **Dashboard** > **Power BI embedded**.",
        "Choose **Power BI report** or **Power BI dashboard**, the workspace and the item.",
        "Select **Use environment variable** if the solution will move between environments.",
        "In the app designer, **Add page** > **Dashboard**, pick it under **Power BI dashboards**, then save and publish."
      ),
      note("System dashboards and forms ignore the environment's Power BI visualization embedding setting. That setting only controls whether users can add Power BI to their personal dashboards.")
    ),
    section(
      "form",
      "On a form, filtered to the record",
      ol(
        "Add a placeholder subgrid to the main form in a development environment.",
        "Export the solution unmanaged and edit `customizations.xml`.",
        "Replace the subgrid's control with the Power BI control (class ID 8C54228C-1B25-4909-A12A-F2B968BB0D62), the workspace ID, report ID and URL.",
        "For context filtering, add the filter that maps a report column to a form column.",
        "Zip and re-import the solution, then publish."
      ),
      p("Use workspace ID `00000000-0000-0000-0000-000000000000` for My workspace. Find IDs in the Power BI service URL.")
    ),
    section(
      "personal",
      "Personal dashboards",
      p("An admin turns on **Power BI visualization embedding** under the environment's **Settings** > **Product** > **Features** > **Embedded content**. Users can then add Power BI tiles to their own dashboards in the app.")
    )
  ],
  faqs: [
    { question: "Do users need Power BI licences?", answer: "Yes. Embedding shows the Power BI content as the user, so they need a licence and access to the report." },
    { question: "How do I move the dashboard to production?", answer: "Use the environment variable option, then set the production workspace and report in the target environment when you import or deploy." },
    { question: "Is editing customizations.xml supported?", answer: "For this scenario Microsoft documents it. Do it only in development with unmanaged solutions, then move managed solutions onward." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [overviewLink, { href: "/guides/model-driven-views-charts-dashboards", label: "Model-driven views, charts and dashboards" }, { href: "/guides/power-bi-dataverse-connector-reports", label: "Power BI reports on Dataverse" }],
  sources: [mda("create-edit-powerbi-embedded-page", "Create or edit a Power BI embedded system dashboard"), mda("embed-powerbi-report-in-system-form", "Embed a Power BI report in a main form"), learnDoc("power-platform/admin/use-power-bi", "Enable Power BI visualizations")]
};

export const powerBiConnectorGuide: Guide = {
  slug: "power-bi-connector-refresh-export-alerts",
  title: "Power BI connector in Power Automate: refresh, query, export and alerts",
  shortTitle: "Power BI connector in flows",
  description: "Automate Power BI from cloud flows: refresh a semantic model after data loads, run a DAX query, export a report to PDF or PowerPoint and email it, add rows to a dataset, and start a flow from a data-driven alert.",
  eyebrow,
  keywords: ["Power Automate Power BI connector", "Refresh a dataset Power Automate", "Run a query against a dataset", "Export To File for Power BI Reports", "When a data driven alert is triggered"],
  published,
  updated: published,
  quickAnswer: "The Power BI connector is standard. Refresh a dataset starts a refresh, for example after a dataflow or import finishes. Run a query against a dataset runs a DAX query and returns rows. Export To File for Power BI Reports exports to PDF, PowerPoint or PNG, which needs the workspace on reserved capacity. When a data driven alert is triggered starts a flow from an alert you set on a dashboard tile. Each connection allows 100 calls per minute.",
  sections: [
    section(
      "actions",
      "Triggers and actions",
      table(
        ["Name", "Use"],
        ["When a data driven alert is triggered", "Run a flow when a dashboard tile crosses a threshold"],
        ["Refresh a dataset", "Refresh a semantic model on demand"],
        ["Run a query against a dataset", "Run DAX and use the rows in the flow"],
        ["Export To File for Power BI Reports", "PDF, PPTX or PNG of a report"],
        ["Export To File for Paginated Reports", "Paginated report exports"],
        ["Add rows to a dataset", "Push rows into a push dataset table"]
      ),
      p("The connector also has preview actions and triggers for goals and scorecards.")
    ),
    section(
      "export",
      "Email a report every Monday",
      ol(
        "**Recurrence** trigger, weekly.",
        "**Export To File for Power BI Reports**: workspace, report, format PDF. Optionally a page, bookmark or filter.",
        "**Send an email (V2)** with the **File Content** as an attachment."
      ),
      note("Export needs the workspace on reserved capacity (Premium or Fabric). Exports use the report's saved default slicer values, so re-save the report if they look wrong.")
    ),
    section(
      "query",
      "Read data with DAX",
      code(`EVALUATE
TOPN(10, SUMMARIZECOLUMNS('Product'[Name], "Sales", [Total Sales]), [Sales], DESC)`, "Run a query against a dataset"),
      p("The output is JSON rows with column names in square brackets, so use **Parse JSON** or `item()?['[Sales]']` style expressions.")
    ),
    section(
      "limits",
      "Limits",
      ul(
        "100 calls per connection every 60 seconds.",
        "Not supported in sovereign cloud clusters, such as China and US Government.",
        "Refreshes still count toward Power BI's own refresh limits for the capacity.",
        "The flow's connection account needs access to the workspace."
      )
    )
  ],
  faqs: [
    { question: "Is the Power BI connector premium?", answer: "No, it's a standard connector. Premium Power BI capacity is still needed for some actions, such as export to file." },
    { question: "How do I refresh after a dataflow?", answer: "Use the dataflows connector's refresh-complete trigger, then Refresh a dataset." },
    { question: "Why does my alert trigger never fire?", answer: "Set up the data-driven alert on a dashboard tile in the Power BI service first, with the same account as the flow's connection." }
  ],
  relatedTools: ["recurrence-schedule-planner", "parse-json-schema-generator"],
  relatedPatterns: [],
  relatedLinks: [overviewLink, { href: "/guides/power-bi-power-automate-visual", label: "Power Automate visual" }],
  sources: [learnDoc("connectors/powerbi/", "Power BI connector reference"), pbi("collaborate-share/office-integration/service-automate-power-bi-report-export", "Export and email a report with Power Automate")]
};

export const powerBiGuides: Guide[] = [
  powerAppsVisualGuide,
  powerBiTileGuide,
  powerAutomateVisualGuide,
  powerBiDataverseGuide,
  powerBiModelDrivenGuide,
  powerBiConnectorGuide
];
