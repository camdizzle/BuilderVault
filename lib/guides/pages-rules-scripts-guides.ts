import { code, learnDoc, note, ol, p, section, table, tool, ul, type Guide } from "./types";

// Checked on 2026-11-29 against Power Pages docs (What is Power Pages, Create a site, Use design studio,
// design studio workspaces, Power Pages security, Configuring table permissions), "Create a business rule for a
// table" (Dataverse), and the Office Scripts docs (Run Office Scripts with Power Automate, Pass data to and from
// scripts, Get user input type restrictions, Platform limits, Troubleshoot Office Scripts in Power Automate).

const published = "2026-11-29";

export const powerPagesGettingStartedGuide: Guide = {
  slug: "power-pages-getting-started",
  title: "Power Pages: getting started with your first site",
  shortTitle: "Power Pages: getting started",
  description: "What Power Pages is for, how to create a site and pick an environment, what each design studio workspace does, and how web roles, table permissions and site visibility decide who sees what, with links to the site's Power Pages patterns and errors.",
  eyebrow: "Power Pages how-to",
  keywords: [
    "Power Pages getting started",
    "Power Pages create site",
    "Power Pages design studio",
    "Power Pages table permissions",
    "Power Pages web roles",
    "Power Pages site visibility"
  ],
  published,
  updated: published,
  quickAnswer: "Power Pages builds websites for people outside your organization, on the same Dataverse data your apps use. Go to make.powerpages.microsoft.com, pick an environment other than the default one, start from a template and edit it in the design studio. Nothing in Dataverse shows on the site until you add table permissions and link them to web roles, and the site stays private until you change its visibility to public.",
  sections: [
    section(
      "what",
      "When Power Pages fits",
      table(
        ["You need", "Use"],
        ["A website for customers, partners or the public, with sign-in", "Power Pages"],
        ["An app for people inside your organization", "A canvas or model-driven app"],
        ["A form that writes to Dataverse for anonymous visitors", "Power Pages, with table permissions for the Anonymous Users web role"],
        ["A simple form with no Dataverse data", "Microsoft Forms may be enough"]
      ),
      p("Site users are contact records in Dataverse. They sign in with an identity provider such as Microsoft Entra External ID, a Microsoft account or LinkedIn.")
    ),
    section(
      "create",
      "Create a site",
      ol(
        "Go to **make.powerpages.microsoft.com**. A free trial lasts 30 days.",
        "Pick the environment. Microsoft advises against the default environment, because everyone in the tenant shares it.",
        "Select **Start with a template**, preview the templates, and choose one. Starter layouts and Blank page are there if none fits.",
        "Check the site name and web address and select **Done**. Provisioning takes a few minutes.",
        "Select **Edit** to open the design studio."
      ),
      p("You need the System Administrator role in that environment. When a trial ends, the site is suspended rather than deleted straight away, and you have seven days to convert it to production.")
    ),
    section(
      "studio",
      "The design studio workspaces",
      table(
        ["Workspace", "What you do there"],
        ["**Pages**", "Add pages and sections, text, images, lists and forms"],
        ["**Styling**", "Pick a theme and set colours and fonts for the whole site"],
        ["**Data**", "Create and edit Dataverse tables, forms and views for the site"],
        ["**Set up**", "Identity providers, go-live settings and site settings"],
        ["**Security**", "Web roles, table permissions, page permissions and the security scan"]
      ),
      p("For settings the studio doesn't show, open the **Portal Management** app from the ... menu. After changing things there, select **Sync** in the studio. Use **Preview** to see the site on desktop or, with the QR code, on a phone.")
    ),
    section(
      "security",
      "Who sees what",
      ul(
        "**Site visibility**: new sites are private, open only to people in your organization. Change it to public when you go live.",
        "**Web roles**: everyone signed in gets the Authenticated Users role. Visitors who haven't signed in get Anonymous Users. Add your own roles for groups such as partners.",
        "**Table permissions**: lists, forms, Liquid and the Web API show no Dataverse records until a table permission allows it, linked to a web role.",
        "**Page permissions**: restrict whole pages to web roles."
      ),
      table(
        ["Access type", "Gives access to"],
        ["Global", "All records in the table"],
        ["Contact", "Records linked to the signed-in contact"],
        ["Account", "Records linked to the contact's account"],
        ["Self", "Only the contact's own record"],
        ["Parent", "Child records through a parent permission. In the studio, add a child permission instead"]
      ),
      note("Global access for Anonymous Users makes every record in that table readable by anyone on the internet. Use it only for data that's meant to be public.")
    ),
    section(
      "next",
      "Where to go next",
      table(
        ["Task", "Pattern"],
        ["Set up table permissions and web roles", "[Table permissions and web roles](/patterns/power-pages-table-permissions-web-roles)"],
        ["Show content only to some roles", "[Show content by web role](/patterns/power-pages-show-content-by-web-role)"],
        ["Build a multistep form", "[Multistep form with conditional steps](/patterns/power-pages-multistep-form-conditional-steps)"],
        ["Read and write records from JavaScript", "[Web API create](/patterns/power-pages-web-api-create-record) and [read, update, delete](/patterns/power-pages-web-api-read-update-delete)"],
        ["Get ready to go live", "[Go-live checklist](/patterns/power-pages-go-live-checklist-site-visibility)"]
      ),
      table(
        ["Common error", "See"],
        ["Table permissions should be enabled for this record", "[The error page](/errors/table-permissions-should-be-enabled-for-this-record-power-pages)"],
        ["Attribute is not enabled for Web API", "[The error page](/errors/attribute-in-table-is-not-enabled-for-web-api-power-pages)"],
        ["You don't have permission to create", "[The error page](/errors/you-dont-have-permission-to-create-entity-power-pages)"]
      )
    )
  ],
  faqs: [
    {
      question: "What is Power Pages used for?",
      answer: "Building secure websites for people outside your organization, such as customers or partners, using data stored in Dataverse."
    },
    {
      question: "Why can't site visitors see my Dataverse data in Power Pages?",
      answer: "Access to records is blocked until you add a table permission and link it to a web role the visitor has, such as Authenticated Users or Anonymous Users."
    },
    {
      question: "Who can see a new Power Pages site?",
      answer: "Only people in your organization. Change the site visibility to public when you're ready to go live."
    }
  ],
  relatedTools: [],
  relatedPatterns: ["power-pages-table-permissions-web-roles", "power-pages-go-live-checklist-site-visibility", "power-pages-authentication-entra-external-id"],
  relatedLinks: [{ href: "/guides/choose-data-source-power-apps", label: "Choose a data source" }],
  sources: [
    learnDoc("power-pages/introduction", "What is Power Pages?"),
    learnDoc("power-pages/getting-started/create-manage", "Create a site with Power Pages"),
    learnDoc("power-pages/security/power-pages-security", "Power Pages security"),
    learnDoc("power-pages/security/table-permissions", "Configuring table permissions")
  ]
};

export const businessRulesGuide: Guide = {
  slug: "dataverse-business-rules",
  title: "Dataverse business rules: set values and validate data without code",
  shortTitle: "Dataverse business rules",
  description: "What Dataverse business rules can do, how scope decides where they run, which actions work in canvas apps and which only in model-driven forms, how to build and activate one, and the problems people hit.",
  eyebrow: "Dataverse how-to",
  keywords: [
    "Dataverse business rules",
    "business rule canvas app",
    "business rule scope Entity",
    "business rule not firing",
    "Dataverse business rule show error message",
    "model-driven business rule show hide field"
  ],
  published,
  updated: published,
  quickAnswer: "A business rule is a condition plus actions, built in a designer, that sets or clears values, sets defaults and shows error messages. Create it from the table's Business rules page, set the scope, then save and activate it. Set the scope to Entity for the rule to run on the server, which is the only scope canvas apps use. Showing, hiding and locking columns only works on model-driven forms.",
  sections: [
    section(
      "what",
      "What a business rule can do",
      table(
        ["Action", "Model-driven forms", "Canvas apps (Entity scope)"],
        ["Set a column value", "Yes", "Yes"],
        ["Clear a column value", "Yes", "Yes"],
        ["Set a default value", "Yes", "Yes"],
        ["Show an error message (validation)", "Yes", "Yes"],
        ["Set required or recommended", "Yes", "No"],
        ["Show or hide a column", "Yes", "No"],
        ["Lock or unlock a column", "Yes", "No"],
        ["Business recommendation", "Yes", "No"]
      ),
      p("They work with most column types, including text, number, choice, date, lookup and owner. They don't work with multi-select choices, file or language columns.")
    ),
    section(
      "scope",
      "Pick the scope",
      table(
        ["Scope", "Runs in"],
        ["**Entity**", "Model-driven forms and the server"],
        ["**All Forms**", "Model-driven forms only"],
        ["A specific form", "Only that model-driven form"]
      ),
      p("Choose **Entity** when the rule must hold everywhere, including canvas apps, flows and imports that go through the server. Choose a form scope for things that only make sense on screen, such as hiding a section.")
    ),
    section(
      "build",
      "Build and activate one",
      ol(
        "In Power Apps, open **Tables**, the table, then **Business rules**, and select **Add business rule**.",
        "Name it and set the scope.",
        "Set up the condition in the Properties pane, adding AND or OR rules as needed, and select **Apply**.",
        "Drag actions onto the check mark side (condition true) or the X side (condition false).",
        "Select **Validate**, then **Save**, then **Activate**."
      ),
      code(`Condition:  Amount  is greater than  5000
  True  ->  Show error message on Approver:  "Orders over 5,000 need an approver"
            (only when Approver contains no data: add a nested condition)
  False ->  Clear Approver`, "A validation rule, as it reads in the designer"),
      note("To change an active rule, deactivate it first. Edits aren't allowed while it's active.")
    ),
    section(
      "canvas",
      "Business rules in canvas apps",
      ul(
        "With Entity scope, the rule runs when the record is saved. A Patch or SubmitForm that breaks a validation rule fails, and the error carries the rule's message.",
        "Show it with the form's Error property or IfError around Patch, as with any save error.",
        "The rule doesn't change values on screen as the user types. If you want instant feedback, repeat the check in the app, and keep the rule as the safety net."
      ),
      code(`IfError(
    Patch(Orders, Defaults(Orders), { Amount: Value(txtAmount.Text) }),
    Notify(FirstError.Message, NotificationType.Error)
)`, "Show the rule's message")
    ),
    section(
      "issues",
      "Common problems",
      table(
        ["Problem", "Cause and fix"],
        ["The rule doesn't fire on a form", "A column it uses isn't on the form. Add every referenced column, hidden if need be"],
        ["Existing records weren't updated", "Rules run when records are opened or saved, not against everything already in the table. Use a flow or a bulk update"],
        ["Date-only rules are a day out", "Date-only columns are handled in UTC. Set the column to Time zone independent"],
        ["Rules on Full Name don't work", "Composite columns aren't supported. Use First Name and Last Name"],
        ["Forms are slow", "Many rules on one table add up. Up to 150 are supported, but combine rules where you can"]
      ),
      tool("dataverse-table-naming-helper", "Check the logical names of the columns your rules use.")
    )
  ],
  faqs: [
    {
      question: "Do Dataverse business rules work in canvas apps?",
      answer: "Yes, when the scope is Entity. Setting and clearing values, defaults and error messages work. Showing, hiding, locking and requiring columns only work on model-driven forms."
    },
    {
      question: "Why isn't my business rule running?",
      answer: "Check it's activated, that the scope covers where you're testing, and that every column it references is on the form."
    },
    {
      question: "Do business rules update existing records?",
      answer: "No. They run when a record is opened in a form or saved. Records already in the table aren't changed until they're edited."
    }
  ],
  relatedTools: ["dataverse-table-naming-helper", "patch-formula-builder"],
  relatedPatterns: ["dataverse-formula-columns-power-fx"],
  relatedLinks: [
    { href: "/guides/model-driven-vs-canvas-apps", label: "Model-driven vs canvas apps" },
    { href: "/guides/power-fx-iferror-and-app-onerror", label: "IfError and App.OnError" }
  ],
  sources: [learnDoc("power-apps/maker/data-platform/data-platform-create-business-rule", "Create a business rule for a table")]
};

export const officeScriptsGuide: Guide = {
  slug: "power-automate-office-scripts-run-script",
  title: "Run Office Scripts from Power Automate with the Run script action",
  shortTitle: "Office Scripts with Run script",
  description: "How to call an Excel Office Script from a cloud flow, pass values in as parameters and get results back, the types you can use, the daily and timeout limits, and the script methods that behave differently in a flow.",
  eyebrow: "Power Automate how-to",
  keywords: [
    "Power Automate Run script",
    "Office Scripts Power Automate",
    "Run script from SharePoint library",
    "Office Script return value Power Automate",
    "Office Scripts 1600 calls per day",
    "Run script 120 second timeout"
  ],
  published,
  updated: published,
  quickAnswer: "Write the script in Excel on the web under Automate, with function main(workbook: ExcelScript.Workbook, ...) taking any inputs as extra parameters and returning a value for the flow. In the flow, add Run script from the Excel Online (Business) connector, or Run script from SharePoint library if the script is stored there, pick the workbook with the file browser and fill in the parameters. The return value appears as result in dynamic content.",
  sections: [
    section(
      "why",
      "When to use a script",
      p("The Excel connector's actions read and write table rows. A script can do anything Excel can: format ranges, work across sheets, sort, build summaries, or process thousands of rows in one call instead of one action per row."),
      table(
        ["Action", "Where the script lives"],
        ["**Run script**", "Your OneDrive, the default location"],
        ["**Run script from SharePoint library**", "A SharePoint library, chosen separately from the workbook"]
      ),
      p("Both are in the Excel Online (Business) connector, which needs a work or school account.")
    ),
    section(
      "write",
      "Write a script with inputs and a result",
      code(`function main(workbook: ExcelScript.Workbook, region: string, minAmount: number): number {
  const table = workbook.getTable("Orders");
  const rows = table.getRangeBetweenHeaderAndTotal().getValues();
  // Columns: 0 Region, 2 Amount
  const total = rows
    .filter(r => r[0] === region && (r[2] as number) >= minAmount)
    .reduce((sum, r) => sum + (r[2] as number), 0);
  return total;
}`, "Parameters in, a number out"),
      ul(
        "The first parameter must be the workbook. Every parameter after it becomes a field in Run script.",
        "Parameters and results can be string, number, boolean, arrays of these, and objects made of them, defined in the script.",
        "A union of literals, such as `\"North\" | \"South\"`, shows as a drop-down in the flow.",
        "A default value, such as `region: string = \"North\"`, fills in the field."
      )
    ),
    section(
      "flow",
      "Call it from the flow",
      ol(
        "Add **Run script** and pick the location, document library and file with the file browser. Typing the path by hand often fails.",
        "Pick the script. Its parameters appear as fields.",
        "To pass a whole array, select **Switch to input entire array** on the field.",
        "Use **result** from dynamic content in later steps. Objects and arrays arrive as JSON."
      ),
      note("The flow remembers the script's parameters from when you added the action. If you change them, remove the Run script action and add it again."),
      tool("parse-json-schema-generator", "Make a Parse JSON schema for an object or array the script returns.")
    ),
    section(
      "limits",
      "Limits",
      table(
        ["Limit", "Value"],
        ["Run script calls per user per day", "1,600, reset at midnight UTC"],
        ["Time a call can take", "120 seconds"],
        ["Size of the parameters", "About 28.6 MB"],
        ["Data read from or written to Excel in one request", "5 MB, and 5 million cells in a range"]
      ),
      p("For big workbooks, read and write in blocks of rows rather than all at once, and keep the number of calls to the workbook inside loops low. Past the 5 MB limit, the script fails with [The response payload size has exceeded the limit](/errors/office-scripts-response-payload-size-exceeded-limit).")
    ),
    section(
      "differences",
      "What behaves differently in a flow",
      table(
        ["In a flow", "What to do"],
        ["`getActiveCell`, `getSelectedRange` and `select` throw errors", "Refer to sheets and ranges by name"],
        ["`getActiveWorksheet` returns the first sheet", "Use `workbook.getWorksheet(\"Name\")`"],
        ["PivotTable refresh does nothing", "Refresh the workbook another way, or build the summary in the script"],
        ["Dates use UTC, not the user's time zone", "Convert in the flow, or pass the time zone in"],
        ["External calls with fetch aren't supported", "Make the HTTP call in the flow and pass the result in"],
        ["Some web APIs such as TextEncoder are missing", "The error says the API is not defined. Avoid them"]
      ),
      p("Scripts don't run on workbooks saved in the ISO strict Open XML format. The flow returns a BadGateway error.")
    )
  ],
  faqs: [
    {
      question: "How do I run an Office Script from Power Automate?",
      answer: "Add the Run script action from the Excel Online (Business) connector, pick the workbook and the script, and fill in its parameters. Use Run script from SharePoint library if the script is stored in SharePoint."
    },
    {
      question: "How do I get a value back from an Office Script in Power Automate?",
      answer: "Give main a return type and return the value. It appears as result in the Run script action's dynamic content."
    },
    {
      question: "Why don't my new script parameters show in Run script?",
      answer: "The action keeps the script's signature from when it was added. Delete the Run script action and add it again."
    }
  ],
  relatedTools: ["parse-json-schema-generator", "power-automate-expression-builder"],
  relatedPatterns: ["office-scripts-run-script-excel-power-automate"],
  relatedLinks: [
    { href: "/guides/power-automate-excel-quick-start", label: "Excel in Power Automate" },
    { href: "/guides/power-automate-limits", label: "Power Automate limits" }
  ],
  sources: [
    learnDoc("office/dev/scripts/develop/power-automate-integration", "Run Office Scripts with Power Automate"),
    learnDoc("office/dev/scripts/develop/power-automate-parameters-returns", "Pass data to and from scripts in Power Automate"),
    learnDoc("office/dev/scripts/testing/platform-limits", "Platform limits and requirements with Office Scripts"),
    learnDoc("office/dev/scripts/testing/power-automate-troubleshooting", "Troubleshoot Office Scripts running in Power Automate")
  ]
};
