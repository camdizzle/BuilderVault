import { automateDoc, code, learnDoc, note, ol, p, section, table, tool, ul, type Guide } from "./types";

// Checked on 2026-12-01 against the Power Automate docs (Use data operations, solution-aware flow overview, create,
// edit and remove a solution-aware flow, drafts and versioning, create a cloud flow using Copilot, tips for Copilot
// in the designer, the expression assistant and the Copilot in cloud flows FAQ) and the Power Apps docs (add canvas
// apps and cloud flows to a solution by default, set a preferred solution, types of columns, create and edit columns).

const published = "2026-12-01";

export const dataOperationsGuide: Guide = {
  slug: "power-automate-data-operations-select-filter-join",
  title: "Data operations in Power Automate: Compose, Select, Filter array, Join and tables",
  shortTitle: "Data operations in a flow",
  description: "Reshape, filter and combine arrays in a cloud flow without loops. When to use Compose, Select, Filter array and Join, how to turn an array into a CSV or HTML table, and the mistakes that make these actions return the wrong thing.",
  eyebrow: "Power Automate how-to",
  keywords: [
    "Power Automate data operations",
    "Power Automate Select action",
    "Power Automate Filter array",
    "Power Automate Join action",
    "Power Automate Create HTML table",
    "Power Automate array without apply to each"
  ],
  published,
  updated: published,
  quickAnswer: "Data operations work on a whole array in one step, so you rarely need Apply to each. Select changes the shape of each item (keep, rename or combine fields). Filter array keeps only the items that match. Join turns an array of text into one string with a separator. Create CSV table and Create HTML table turn an array of objects into a table. Compose holds a value or expression so you can reuse it.",
  sections: [
    section(
      "which",
      "Which action does what",
      table(
        ["Action", "Input", "Output", "Use it to"],
        ["Compose", "Anything", "The same value", "Store an expression result once and reuse it"],
        ["Select", "Array", "Array with the same number of items", "Keep, rename or combine fields"],
        ["Filter array", "Array", "Array with fewer items", "Keep only matching items"],
        ["Join", "Array of text", "One string", "Make \"a; b; c\" from a list"],
        ["Create CSV table", "Array of objects", "CSV text", "Build a file or attachment"],
        ["Create HTML table", "Array of objects", "HTML text", "Put a table in an email or Teams message"]
      ),
      p("Each of these is under **Data Operation** when you add an action. They don't count as loops, so they're faster than Apply to each and easier to read in run history.")
    ),
    section(
      "select",
      "Select: reshape every item",
      p("Set **From** to the array, for example the `value` of Get items, and map the fields you want. Select can't add or remove items, only change what each item holds."),
      code(`From: body('Get_items')?['value']

Map:
  Title    -> item()?['Title']
  Owner    -> item()?['Author']?['DisplayName']
  DueLabel -> formatDateTime(item()?['DueDate'], 'd MMM yyyy')`, "Select with key and value"),
      p("To get a plain list of values, such as just the email addresses, switch the Map to text mode with the toggle next to it and enter one expression, like `item()?['Email']`. The output is `[\"a@contoso.com\", \"b@contoso.com\"]`, ready for Join.")
    ),
    section(
      "filter",
      "Filter array: keep matching items",
      p("Set **From** to the array and build the condition, such as `Status` is equal to `Approved`. The output has the same fields as the input, just fewer items."),
      ul(
        "Text comparisons are case-sensitive. Compare `toLower(item()?['Status'])` with a lowercase value when case may vary.",
        "For several conditions, use **Edit in advanced mode** and write one expression, such as `@and(equals(item()?['Status'], 'Open'), less(item()?['DueDate'], utcNow()))`.",
        "To check whether anything matched, use `length(body('Filter_array'))` in a Condition."
      ),
      note("If the data comes from SharePoint or Dataverse, filter in the Get items or List rows action first with a Filter Query. Filter array works on rows already fetched.")
    ),
    section(
      "join",
      "Join: one string from a list",
      code(`From: body('Select_emails')
Join with: ;

// Result: a@contoso.com;b@contoso.com;c@contoso.com`, "Join"),
      p("Join needs an array of text. If you pass an array of objects, Select the field you want first. The same result as an expression is `join(body('Select_emails'), ';')`.")
    ),
    section(
      "tables",
      "Create CSV table and Create HTML table",
      ol(
        "Select the columns you want, with clear names, because those names become the headers.",
        "Add **Create HTML table** (or **Create CSV table**) with **From** set to the Select output and **Columns** set to Automatic.",
        "Put the output in the email body, or save the CSV with Create file."
      ),
      p("Older email actions need **Is HTML** set to Yes to show the table. The HTML has no styling, so add a `<style>` block in front of it in the email body if you want borders.")
    ),
    section(
      "expressions",
      "Array expressions you'll use alongside",
      table(
        ["Expression", "Returns"],
        ["`length(array)`", "How many items"],
        ["`first(array)` / `last(array)`", "The first or last item, or null if empty"],
        ["`empty(array)`", "true if there are no items"],
        ["`contains(array, 'x')`", "true if a text value is in the list"],
        ["`union(array, array)`", "Both lists with duplicates removed"],
        ["`take(array, 10)` / `skip(array, 10)`", "The first 10 items, or everything after them"]
      ),
      p("`contains` on an array of objects compares whole objects, not a field. Filter array, then check `length`, to ask \"does any item have this status?\"")
    )
  ],
  faqs: [
    {
      question: "What's the difference between Select and Filter array?",
      answer: "Select changes what each item holds but keeps every item. Filter array keeps the items as they are but removes the ones that don't match the condition."
    },
    {
      question: "Why does Filter array return nothing?",
      answer: "The comparison is case-sensitive and types must match. Compare lowercase text with toLower, check the field name in the run history, and make sure numbers aren't being compared with text."
    },
    {
      question: "How do I avoid Apply to each in Power Automate?",
      answer: "Use Select to reshape items, Filter array to remove items, and Join or Create HTML table to combine them. These run on the whole array in one step."
    }
  ],
  relatedTools: ["power-automate-expression-builder"],
  relatedPatterns: ["filter-array-instead-of-apply-to-each", "select-union-remove-duplicates-power-automate", "power-automate-email-html-table"],
  relatedLinks: [
    { href: "/guides/filter-query-vs-filter-array-vs-condition", label: "Filter Query, Filter array or Condition" },
    { href: "/guides/power-automate-variables-vs-compose", label: "Variables vs Compose" },
    { href: "/examples/power-automate-expressions-examples", label: "Power Automate expressions examples" }
  ],
  sources: [
    automateDoc("data-operations", "Use data operations"),
    automateDoc("expression-cookbook", "Power Automate expression cookbook")
  ]
};

export const solutionFlowsGuide: Guide = {
  slug: "power-automate-solution-aware-cloud-flows",
  title: "Solution-aware cloud flows: create flows in a solution and move existing ones in",
  shortTitle: "Solution-aware cloud flows",
  description: "Why flows belong in a solution, how to create one there, add existing flows, make new flows go into solutions by default, and use drafts, versions, remove and delete without losing work.",
  eyebrow: "Power Automate how-to",
  keywords: [
    "solution-aware cloud flow",
    "add flow to solution Power Automate",
    "Power Automate solution flow",
    "flows in Dataverse solutions by default",
    "Power Automate drafts and versioning",
    "remove flow from solution"
  ],
  published,
  updated: published,
  quickAnswer: "Create a solution with your own publisher, then select New > Automation > Cloud flow inside it. To move an existing flow, open the solution and select Add existing > Automation > Cloud flow, then pick it from the Outside Dataverse tab. Flows in a solution can use connection references and environment variables, can be exported to another environment, and get drafts and version history. Moving a flow into Dataverse can't be undone.",
  sections: [
    section(
      "why",
      "Why put flows in a solution",
      table(
        ["", "Flow outside a solution", "Solution-aware flow"],
        ["Move to test or production", "Export a package by hand", "Export the solution, or use pipelines"],
        ["Connections", "Fixed to the maker's connections", "Connection references, set per environment"],
        ["Settings like a site URL", "Hard-coded", "Environment variables"],
        ["Drafts and version history", "No", "Yes"],
        ["Owned by a Dataverse team", "No", "Yes"]
      ),
      p("Solutions need a Dataverse database in the environment.")
    ),
    section(
      "create",
      "Create a flow in a solution",
      ol(
        "In Power Automate, select **Solutions** > **New solution**.",
        "Enter a display name and name, select **New publisher** to create your own (its prefix goes on everything you create), and select **Create**.",
        "Open the solution and select **New** > **Automation** > **Cloud flow**, then the type: Automated, Instant or Scheduled.",
        "Build and save the flow. It appears in the solution and in **My flows**."
      ),
      p("Co-owned solution flows are on the **Shared with me** tab of My flows, along with flows owned by a Dataverse team you belong to. A flow's details page has a **Solutions** card that lists every solution it's in.")
    ),
    section(
      "existing",
      "Move existing flows into a solution",
      ol(
        "Open the solution and select **Add existing** > **Automation** > **Cloud flow**.",
        "Flows already in Dataverse are on the **From Dataverse** tab. Flows that aren't are on **Outside Dataverse**.",
        "Select the flow and select **Add**."
      ),
      ul(
        "Some flows can't be added. Microsoft lists them in the solution known limitations.",
        "Once a flow is in Dataverse there's no way to move it back out.",
        "After adding, replace the flow's connections with connection references so it imports cleanly elsewhere."
      ),
      p("Admins can move many flows at once with the `Add-AdminFlowsToSolution` PowerShell cmdlet.")
    ),
    section(
      "default",
      "Make new flows solution-aware by default",
      p("In the Power Platform admin center, open the environment, go to **Settings** > **Product** > **Features**, and under **Create new canvas apps and cloud flows in Dataverse solutions** turn on **Cloud flows**. New environments with Dataverse have it on by default. Flows created from SharePoint, Teams, Power Apps, the mobile app and templates then go into Dataverse."),
      p("With that setting on, new flows go into your **preferred solution**. Set it in Power Apps under **Solutions** > **Set preferred solution**, so your work doesn't pile up in the Common Data Services Default Solution, which can't be exported.")
    ),
    section(
      "drafts",
      "Drafts, publishing and version history",
      ul(
        "**Save draft** keeps your changes, even with errors, without changing what runs.",
        "**Publish** makes the current version the one that runs.",
        "**Version history** lists past versions. Select one and **Restore** to bring it back as a new draft.",
        "Draft versions expire after 6 months and published versions after 12 months."
      ),
      note("Editing a flow from a managed solution in production adds an unmanaged layer on top, which can block later updates. Make changes in development and import them.")
    ),
    section(
      "remove",
      "Remove vs delete",
      table(
        ["Option", "What happens"],
        ["Remove from this solution", "The flow stays in the environment and goes back to the Default Solution"],
        ["Delete from this environment", "The flow is gone"]
      ),
      p("If a canvas app calls a flow you deleted, publishing the app fails. Remove the flow from the app's Power Automate pane, then save and publish.")
    )
  ],
  faqs: [
    {
      question: "How do I add an existing flow to a solution?",
      answer: "Open the solution, select Add existing > Automation > Cloud flow, pick the flow on the Outside Dataverse tab and select Add. This can't be reversed."
    },
    {
      question: "Why can't I see version history for my flow?",
      answer: "Drafts and version history are only for solution-aware cloud flows. Add the flow to a solution first."
    },
    {
      question: "Does putting flows in Dataverse use storage?",
      answer: "A little. Microsoft's worst case is about 10 KB per flow definition, so 10,000 flows would use about 0.1 GB."
    }
  ],
  relatedTools: ["deployment-settings-generator", "solution-layering-checklist-generator"],
  relatedPatterns: ["export-import-managed-solution-pac-cli"],
  relatedLinks: [
    { href: "/guides/power-platform-connection-references-environment-variables", label: "Connection references and environment variables" },
    { href: "/guides/power-platform-managed-vs-unmanaged-solutions", label: "Managed vs unmanaged solutions" },
    { href: "/guides/power-platform-pipelines-guide", label: "Deploy with pipelines" }
  ],
  sources: [
    automateDoc("overview-solution-flows", "Overview of solution-aware flows"),
    automateDoc("create-flow-solution", "Create a cloud flow in a solution"),
    automateDoc("drafts-versioning", "Drafts and versioning for solution-aware cloud flows"),
    automateDoc("remove-solution-aware-flow", "Remove a solution-aware flow"),
    learnDoc("power-apps/maker/canvas-apps/add-app-solution-default", "Add canvas apps and cloud flows to a solution by default"),
    learnDoc("power-apps/maker/data-platform/preferred-solution", "Set a preferred solution")
  ]
};

export const copilotFlowGuide: Guide = {
  slug: "power-automate-create-flow-with-copilot",
  title: "Create and edit a cloud flow with Copilot in Power Automate",
  shortTitle: "Create a flow with Copilot",
  description: "Describe a flow in plain language and let Copilot build the trigger and actions, then use the Copilot pane to change it, explain it, and write expressions. Prompts that work, what Copilot can't do, and what you need to use it.",
  eyebrow: "Power Automate how-to",
  keywords: [
    "Power Automate Copilot",
    "create flow with Copilot",
    "describe it to design it Power Automate",
    "Copilot expression assistant",
    "Power Automate Copilot prompts",
    "Copilot not available Power Automate"
  ],
  published,
  updated: published,
  quickAnswer: "On the Power Automate Home page, select Create with Copilot and describe the flow as \"When X happens, do Y\", naming the connectors. Review the suggested trigger and actions, select Keep it and continue, fix any connection marked in red, and select Create flow. In the designer, the Copilot pane can add or change actions and explain the flow, and the fx editor can write expressions. You need a work or school account, and Copilot must be available in your environment's region.",
  sections: [
    section(
      "create",
      "Create a flow from a description",
      ol(
        "Sign in to Power Automate. On **Home**, select **Create with Copilot**.",
        "Describe the flow and select the send arrow.",
        "Copilot suggests a trigger and actions. Add more detail to regenerate it, or select **Keep it and continue**.",
        "Check the connections. Fix any marked with a red exclamation mark.",
        "Select **Create flow**. The designer opens with the Copilot pane on the right.",
        "Finish any settings Copilot asks about, save, and test the flow."
      )
    ),
    section(
      "prompts",
      "Write prompts that work",
      table(
        ["Instead of", "Try"],
        ["I want to process emails", "When an email arrives from orders@contoso.com, post the subject in the Orders channel in Teams"],
        ["Notify me about SharePoint", "When an item is created in the Requests list in SharePoint, send me a mobile notification with the item title"],
        ["Add error handling", "Wrap the SharePoint actions in a Scope, and add a Scope that runs on failure and posts to Teams"]
      ),
      ul(
        "Use the **When X happens, do Y** shape.",
        "Name the connectors: Outlook, Teams, SharePoint, Forms.",
        "Ask for one change at a time. Several steps in one message give mixed results."
      )
    ),
    section(
      "edit",
      "Change and understand a flow with the Copilot pane",
      p("Open any flow in the new designer. The Copilot pane isn't in the classic designer. Try:"),
      ul(
        "\"Explain what this flow does step by step.\" Useful for a flow you inherited.",
        "\"Add a condition after Get items that checks if Status equals 'Approved'.\"",
        "\"Change the trigger to run every Monday at 9:00 AM Pacific Time.\"",
        "\"Instead of email, post the message in the General channel in Teams.\""
      )
    ),
    section(
      "expressions",
      "Write expressions with Copilot",
      p("Select a field, select **fx**, then **Create expression with Copilot**. Describe what you want using the names of dynamic content, such as \"the last four characters of Phone Number\" or \"format TriggerDate as dd-MM\". Select **Create expression**, check it, and select **OK** and **Add**."),
      p("Copilot handles one-line expressions well. Check longer, nested ones yourself before you rely on them."),
      tool("power-automate-expression-builder", "Build and check an expression step by step.")
    ),
    section(
      "limits",
      "What Copilot can't do",
      ul(
        "**See your data.** It can't check that a column or list exists, so it may guess names.",
        "**Debug a past run from the chat.** For a failed run, open the run and use **Troubleshoot in Copilot** there.",
        "**Fix connections.** Expired sign-ins and permissions still need you or an admin.",
        "**Reliably change deep nesting** of conditions and loops. Break the request into smaller ones."
      ),
      note("Always test the flow and read each action's settings. Copilot sets parameters from your prompt, so check recipients and filters before turning a flow on.")
    ),
    section(
      "access",
      "If Copilot doesn't appear",
      ul(
        "Sign in with a work or school account. Personal Microsoft accounts can't use it.",
        "You need a Power Automate, Microsoft 365, Power Apps or Dynamics 365 license.",
        "Copilot must be available in the environment's region. If it isn't, an admin can turn on **Allow data movement for generative AI features** in the Power Platform admin center.",
        "The models support English prompts."
      )
    )
  ],
  faqs: [
    {
      question: "How do I create a flow with Copilot in Power Automate?",
      answer: "On the Home page, select Create with Copilot, describe the flow as \"When X happens, do Y\", review the suggestion, select Keep it and continue, check the connections and select Create flow."
    },
    {
      question: "Why don't I see Copilot in Power Automate?",
      answer: "You need a work or school account and a qualifying license, the new designer, and an environment in a region where Copilot is available or where your admin has allowed data movement for generative AI features."
    },
    {
      question: "Can Copilot write Power Automate expressions?",
      answer: "Yes. In the expression editor, select Create expression with Copilot and describe what you need. It's best at one-line expressions, so check complex ones."
    }
  ],
  relatedTools: ["power-automate-expression-builder"],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/create-first-power-automate-cloud-flow", label: "Create your first cloud flow" },
    { href: "/guides/power-apps-build-app-with-copilot", label: "Build a Power Apps app with Copilot" },
    { href: "/guides/troubleshoot-failed-flow-run", label: "Troubleshoot a failed flow run" }
  ],
  sources: [
    automateDoc("create-cloud-flow-using-copilot", "Create your first cloud flow using Copilot"),
    automateDoc("copilot-cloud-flows-tips", "Get the most from Copilot in Power Automate designer"),
    automateDoc("expressions-copilot", "Create, update and fix expressions with Copilot expression assistant"),
    automateDoc("faq-copilot-cloud-flows", "FAQ for Copilot in cloud flows")
  ]
};

export const columnTypesGuide: Guide = {
  slug: "dataverse-column-data-types",
  title: "Dataverse column data types: which one to choose, and what you can't change later",
  shortTitle: "Dataverse column types",
  description: "Pick the right Dataverse column type for text, numbers, money, dates, choices, lookups, files and images. The limits of each, the date behaviors, how canvas apps handle them, and the settings that are fixed once you save the column.",
  eyebrow: "Dataverse how-to",
  keywords: [
    "Dataverse column types",
    "Dataverse data types",
    "Dataverse decimal vs float",
    "Dataverse text column max length",
    "Dataverse date only time zone independent",
    "Dataverse choice vs lookup"
  ],
  published,
  updated: published,
  quickAnswer: "Choose carefully: once a column is saved you can't change its data type, except turning a text column into an autonumber, and you can't change its schema name. Use Text (up to 4,000 characters) or Multiline Text (up to 1,048,576), Whole Number or Currency for numbers, Date Only with the Date only behavior for dates like birthdays, Choice for a fixed list, and Lookup when the list is a table people maintain.",
  sections: [
    section(
      "fixed",
      "What you can't change after saving",
      ul(
        "**Data type**, apart from converting a text column to **Autonumber**.",
        "**Name** (the schema name with your publisher prefix). The display name can change any time.",
        "**Maximum file size** on a file column.",
        "**Date behavior** on a custom column can change once, from User local to Date only or Time zone independent. Values saved before the change stay in UTC, so they need fixing."
      ),
      p("If you picked the wrong type, create a new column, copy the data across with a flow or dataflow, and remove the old one."),
      tool("dataverse-table-naming-helper", "Plan schema names before you create the columns.")
    ),
    section(
      "text",
      "Text",
      table(
        ["Type", "Default max", "Highest max", "Use for"],
        ["Text", "100", "4,000", "Names, codes, short answers"],
        ["Text Area", "100", "4,000", "A few lines of notes"],
        ["Multiline Text", "150", "1,048,576", "Long descriptions"]
      ),
      p("Email, Phone, URL and Ticker Symbol are Text with a format, so apps show them as links. Reducing the maximum later doesn't cut existing data. It only applies to new values.")
    ),
    section(
      "numbers",
      "Numbers and money",
      table(
        ["Type", "Use for"],
        ["Whole Number", "Counts and quantities. Also has Duration, Language and Time zone formats"],
        ["Decimal Number", "Exact values you compare with equals, or need for precise reports"],
        ["Floating Point Number", "Measurements and fractions you compare with greater or less than"],
        ["Currency", "Money. Adds a Currency lookup, an Exchange Rate, and a base-currency copy of each column"],
        ["Big", "Very large numbers. Not supported in canvas or model-driven apps"]
      ),
      p("Canvas apps don't support the decimal type natively and handle about 15 significant digits precisely. For most app data, Whole Number, Currency or Floating Point is enough.")
    ),
    section(
      "dates",
      "Dates and times",
      table(
        ["Behavior", "What people see", "Use for"],
        ["User local (default)", "Converted to each user's time zone", "Meetings, timestamps"],
        ["Date only", "The same date everywhere, no time", "Birthdays, due dates"],
        ["Time zone independent", "The same date and time everywhere", "Hotel check-in at 3 PM local"]
      ),
      p("Due dates stored as User local often show a day early or late for people in other time zones. Use Date Only with the Date only behavior.")
    ),
    section(
      "lists",
      "Choice, Choices, Yes/No and Lookup",
      table(
        ["Type", "Use when"],
        ["Yes/No", "Exactly two values"],
        ["Choice", "A fixed list that only makers change, such as Priority"],
        ["Choices", "People may pick several values from a fixed list"],
        ["Lookup", "The list is data people maintain, or each option needs its own details"]
      ),
      p("Choices (multi-select) can't be used in business rules, business process flows, charts, rollup or calculated columns. Prefer a global choice when the same list appears on several tables, so you maintain it once.")
    ),
    section(
      "files",
      "File and Image",
      ul(
        "**File** holds one file per column. The default limit is 32 MB, and you can set up to 131,072 KB (about 131 MB) in the designer.",
        "**Image** accepts jpg, jpeg, gif, bmp and png under 30 MB, stores a square 144 x 144 thumbnail, and converts images to jpg. Each table can have one primary image.",
        "Neither works in business rules, business process flows, charts, rollup or calculated columns."
      ),
      p("Dataverse stores both outside its main relational store, which keeps them from slowing the table down or using database capacity.")
    ),
    section(
      "calculated",
      "Formula, autonumber and other special columns",
      ul(
        "**Formula** columns calculate a value with Power Fx when rows are read. They can't be searched.",
        "**Autonumber** generates values like `REQ-01042` when a row is created.",
        "**Prompt** columns run an AI prompt and store the result.",
        "**Owner**, **Status**, **Status Reason** and **Unique Identifier** are created by the system."
      )
    )
  ],
  faqs: [
    {
      question: "Can I change a Dataverse column's data type?",
      answer: "No. After the column is saved, the only change allowed is converting a text column to autonumber. Create a new column of the right type and copy the data across."
    },
    {
      question: "Should I use Decimal or Floating Point in Dataverse?",
      answer: "Use Decimal when you need exact values, compare with equals, or produce precise financial reports. Use Floating Point for measurements compared with greater or less than. Canvas apps handle about 15 digits precisely either way."
    },
    {
      question: "Why is my Dataverse date one day off?",
      answer: "The column uses the User local behavior, so it's converted to each viewer's time zone. For dates without a time, use the Date Only format with the Date only behavior."
    },
    {
      question: "What is the maximum length of a Dataverse text column?",
      answer: "4,000 characters for Text and Text Area, and 1,048,576 characters for Multiline Text."
    }
  ],
  relatedTools: ["dataverse-table-naming-helper"],
  relatedPatterns: ["dataverse-formula-columns-power-fx", "dataverse-column-security-profiles"],
  relatedLinks: [
    { href: "/guides/dataverse-table-relationships-lookups-cascade", label: "Relationships, lookups and cascade" },
    { href: "/guides/power-apps-dates-time-zones", label: "Dates and time zones in Power Apps" },
    { href: "/standards/dataverse-table-design-standards", label: "Dataverse table design standards" }
  ],
  sources: [
    learnDoc("power-apps/maker/data-platform/types-of-fields", "Types of columns"),
    learnDoc("power-apps/maker/data-platform/create-edit-field-portal", "Create and edit columns"),
    learnDoc("power-apps/maker/data-platform/behavior-format-date-time-field", "Behavior and format of the Date and Time column")
  ]
};
