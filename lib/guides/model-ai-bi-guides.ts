import { code, learnDoc, note, ol, p, section, table, ul, type Guide } from "./types";

// Checked on 2026-11-30 against the Power Apps docs (Build your first model-driven app, App navigation, Overview of
// the model-driven app designer, Understand views, Create and design forms, Add or edit model-driven app components,
// Share a model-driven app), the AI Builder docs (AI Builder in Power Automate overview, invoice, receipt and text
// recognition models in Power Automate, Use your prompt in Power Automate, Overview of licensing, Licensing and AI
// Builder credits, End of AI Builder credits), and the Power BI docs (Power Apps visual for Power BI, Power BI tile
// control, Create a Power Automate visual for Power BI, Power BI connector reference, Refresh Dataset and Execute
// Queries REST API).

const published = "2026-11-30";

export const firstModelDrivenAppGuide: Guide = {
  slug: "power-apps-build-first-model-driven-app",
  title: "Build your first model-driven app in Power Apps",
  shortTitle: "Build your first model-driven app",
  description: "Build a model-driven app step by step: create a solution and a Dataverse table, add columns, shape the main form and the default view, add the table as a page in the app designer, publish, and share it with a security role.",
  eyebrow: "Power Apps how-to",
  keywords: [
    "build first model-driven app",
    "create model-driven app Power Apps",
    "model-driven app tutorial",
    "model-driven app designer",
    "share model-driven app security role",
    "model-driven app form and view"
  ],
  published,
  updated: published,
  quickAnswer: "Create a solution, add a Dataverse table with the columns you need, and arrange them on the table's main form and its default view. Then select New > App > Model-driven app in the solution, add the table with Add page > Dataverse table, and select Publish. To share it, give users a security role with privileges on your table, assign that role to the app, and send them the web link from the app's details.",
  sections: [
    section(
      "before",
      "Before you start",
      ul(
        "An environment with a Dataverse database. Dataverse for Teams doesn't support model-driven apps.",
        "The System Customizer or System Administrator role in that environment, so you can create tables.",
        "A license that includes Dataverse for each person who will use the app, such as Power Apps Premium."
      ),
      p("If you're not sure model-driven is the right kind of app, read [canvas vs model-driven apps](/guides/model-driven-vs-canvas-apps) first. A model-driven app is built from the data out: you design the table, form and view, and Power Apps draws the screens.")
    ),
    section(
      "solution",
      "1. Create a solution",
      p("Microsoft recommends building the app inside a solution, so the table, form, view and app can move to test and production together."),
      ol(
        "Go to **make.powerapps.com** and pick the environment.",
        "Select **Solutions** > **New solution**.",
        "Enter a display name, such as Equipment Requests, choose a publisher and select **Create**."
      ),
      note("Use your own publisher rather than the default one. Its prefix goes on every table and column you create, and it's hard to change later. The [Dataverse table naming helper](/tools/dataverse-table-naming-helper) shows what the names will look like.")
    ),
    section(
      "table",
      "2. Create the table and its columns",
      ol(
        "In the solution, select **New** > **Table** and name it, for example Equipment Request.",
        "Keep the primary column, Name, for a short title such as \"Laptop for new starter\".",
        "Add the other columns: a **Choice** column for the request type, a **Date only** column for the date needed, a **Lookup** to Contact or User for the requester, and a **Choice** column for the status.",
        "Save the table."
      ),
      table(
        ["Column", "Type", "Why"],
        ["Name", "Single line of text (primary column)", "Shown in views, lookups and the form header"],
        ["Request type", "Choice", "Gives the same values everywhere and filters cleanly"],
        ["Needed by", "Date only", "Avoids time zone shifts. See [Dataverse date behaviour](/patterns/dataverse-date-only-time-zone-behavior)"],
        ["Requested for", "Lookup", "Links each request to a person record"],
        ["Status", "Choice", "Drives views such as Open requests"]
      ),
      p("A new custom table comes with a main form and the views **Active** and **Inactive** records, plus Quick Find, Advanced Find, Associated and Lookup views. You'll adjust two of them next.")
    )
    ,
    section(
      "form",
      "3. Shape the main form",
      ol(
        "Open the table in the solution and select **Forms**.",
        "Open the form of type **Main**.",
        "Drag your new columns from the **Table columns** pane onto the form, and group them into sections.",
        "Select **Save and publish**."
      ),
      p("Every table needs at least one active main form for the app to run. If a table has several main forms and you don't pick one in the app, users can switch between all of them."),
      note("Rules such as \"Needed by is required when the type is Laptop\" belong in a [business rule](/guides/dataverse-business-rules), so they apply on every form without code.")
    ),
    section(
      "view",
      "4. Edit the default view",
      ol(
        "In the table, select **Views** and open the **Active** view for your table.",
        "Select **+ View column** to add Request type, Needed by, Requested for and Status.",
        "Select a column header to sort or filter, and drag columns to reorder them.",
        "Select **Save and publish**."
      ),
      p("Public views like this one are what users pick from the view selector. Add more, such as Open requests filtered on Status, from **Views** > **New view**. Users can also save their own personal views in the app.")
    ),
    section(
      "app",
      "5. Create the app and add a page",
      ol(
        "In the solution, select **New** > **App** > **Model-driven app**, name it and select **Create**. The app designer opens.",
        "Select **Add page** > **Dataverse table**, choose your table and select **Add**.",
        "Under **Pages** on the left, rename or regroup the navigation if you want. Groups hold pages, and areas hold groups.",
        "Select **Save**, then **Publish**. Select **Play** to open the app in a new tab."
      ),
      table(
        ["Page type", "Use it for"],
        ["**Dataverse table**", "A list of records using your views, opening your form"],
        ["**Dashboard**", "Charts and lists on one page, including Power BI embedded dashboards"],
        ["**Custom page**", "A canvas-style page built with controls and Power Fx"],
        ["**Web resource**", "An HTML or JavaScript file you've uploaded"],
        ["**Navigation link**", "A URL that opens in a new tab"]
      ),
      p("The app designer only shows the forms and views you've selected for each table. If you leave them all unselected, users get every form and view of that table.")
    ),
    section(
      "share",
      "6. Share the app",
      p("Sharing a model-driven app works through Dataverse security roles, not through the app alone."),
      ol(
        "Make sure each user exists in the environment. Being a Microsoft 365 user isn't enough.",
        "Ask an admin to create or update a security role with privileges on your custom table. Basic User covers standard tables only.",
        "In **Apps**, select **...** next to the app, then **Share**. Pick the security roles, or add people or teams, and select **Share**.",
        "Open the app's **Details** and copy the **Web link** or the mobile QR code. Sharing doesn't send an email, so send the link yourself."
      ),
      p("The [security roles guide](/guides/power-apps-dataverse-security-roles-canvas-app) explains access levels such as User, Business Unit and Organization, which decide whether people see only their own requests or everyone's.")
    ),
    section(
      "trouble",
      "When something doesn't work",
      table(
        ["Problem", "What to check"],
        ["The app isn't in the user's app list", "The app wasn't shared with a role the user has, or the user isn't in the environment"],
        ["The user can open the app but sees no records or gets a privilege error", "The security role has no read privilege on your table. See [missing privilege](/errors/principal-user-is-missing-privilege-dataverse)"],
        ["New columns don't appear in the app", "The form or view wasn't published. Select Save and publish in the designer"],
        ["Users see a form you didn't mean to give them", "No form is selected for the table in the app, so all of them are available"],
        ["The app moves to another environment without the table", "The table was created outside the solution. Add it with Add existing"]
      )
    )
  ],
  faqs: [
    {
      question: "How do I create a model-driven app in Power Apps?",
      answer: "Create a solution, add a Dataverse table, then select New, App, Model-driven app. In the app designer select Add page, Dataverse table, pick your table and publish the app."
    },
    {
      question: "Why can't users see my model-driven app?",
      answer: "Model-driven apps are shared through security roles. The user must be in the environment, have a security role that the app is shared with, and have a license that includes Dataverse."
    },
    {
      question: "Do I need a solution to build a model-driven app?",
      answer: "It isn't required, but Microsoft recommends it. A solution keeps the table, forms, views and app together so you can move them to another environment."
    },
    {
      question: "Can a model-driven app use SharePoint lists?",
      answer: "Not as its data source. Model-driven apps run on Dataverse tables. Use a canvas app for SharePoint data, or move the data into Dataverse."
    }
  ],
  relatedTools: ["dataverse-table-naming-helper", "deployment-settings-generator"],
  relatedPatterns: ["dataverse-formula-columns-power-fx", "dataverse-column-security-profiles", "power-platform-environment-strategy"],
  relatedLinks: [
    { href: "/guides/model-driven-vs-canvas-apps", label: "Canvas vs model-driven apps" },
    { href: "/guides/dataverse-business-rules", label: "Dataverse business rules" },
    { href: "/guides/power-apps-dataverse-security-roles-canvas-app", label: "Dataverse security roles" },
    { href: "/guides/power-platform-managed-vs-unmanaged-solutions", label: "Managed vs unmanaged solutions" }
  ],
  sources: [
    learnDoc("power-apps/maker/model-driven-apps/build-first-model-driven-app", "Build your first model-driven app"),
    learnDoc("power-apps/maker/model-driven-apps/app-navigation", "App navigation in model-driven apps"),
    learnDoc("power-apps/maker/model-driven-apps/create-edit-views", "Understand model-driven app views"),
    learnDoc("power-apps/maker/model-driven-apps/create-design-forms", "Create and design model-driven app forms"),
    learnDoc("power-apps/maker/model-driven-apps/share-model-driven-app", "Share a model-driven app")
  ]
};

export const aiBuilderFlowsGuide: Guide = {
  slug: "power-automate-ai-builder-invoices-receipts-text",
  title: "AI Builder in Power Automate: read invoices, receipts and text",
  shortTitle: "AI Builder in Power Automate",
  description: "Use AI Builder actions in Power Automate to pull fields out of invoices and receipts, read text from images and PDFs, and run prompts, with confidence checks, file limits, and what the end of AI Builder credits in November 2026 means for your flows.",
  eyebrow: "Power Automate how-to",
  keywords: [
    "AI Builder Power Automate",
    "Extract information from invoices",
    "Extract information from receipts",
    "Recognize text in an image or a PDF document",
    "Run a prompt Power Automate",
    "AI Builder credits Copilot Credits"
  ],
  published,
  updated: published,
  quickAnswer: "Add an AI Builder action such as Extract information from invoices, pass it the file content from your trigger, and use the fields it returns in later steps. Check each field's confidence score before trusting it, and send low scores to a person. AI Builder actions are premium, and since November 2026 new licenses no longer include AI Builder credits, so runs use Copilot Credits once any remaining AI Builder credits are used up.",
  sections: [
    section(
      "pick",
      "Pick the right action",
      table(
        ["You want to", "AI Builder action"],
        ["Read invoice number, dates, totals, vendor and line items", "**Extract information from invoices**"],
        ["Read merchant, date, items, tax and total from a receipt", "**Extract information from receipts**"],
        ["Get all the text from a scan, photo or PDF", "**Recognize text in an image or a PDF document**"],
        ["Read your own document layout, such as a company form", "**Extract information from documents**, with a custom model you train"],
        ["Summarize, classify or pull fields out of text with a prompt", "**Run a prompt**"]
      ),
      p("The invoice, receipt and text recognition models are prebuilt, so you can use them straight away. **Run a prompt** was called Create text with GPT using a prompt until May 2025.")
    ),
    section(
      "invoice",
      "Read an invoice",
      ol(
        "Start the flow from the file, for example **When a file is created in a folder** in SharePoint, or an email attachment.",
        "Add **Extract information from invoices** from AI Builder.",
        "Set **Invoice file** to the file content from the trigger.",
        "If the PDF holds more than the invoice, set **Pages**, for example 1 or 3-5.",
        "Use the outputs, such as Invoice ID, Vendor name, Due date (date) and Amount due (number), in the next actions."
      ),
      p("Most fields come in two forms: as written on the invoice, and standardized. Use the number and date versions for list columns and calculations, and keep the text version when you want the original wording."),
      note("Pages should cover exactly one invoice. A range that spans two invoices returns a mix of both. Aiming at the right pages also costs less, because invoice processing is charged per page.")
    ),
    section(
      "confidence",
      "Check the confidence scores",
      p("Each field comes with a confidence score between 0 and 1. Route the document to a person when a field you depend on scores low, instead of writing a wrong total into your system."),
      code(`Condition:
  Confidence of amount due   is greater than or equal to   0.8
  and Confidence of invoice ID   is greater than or equal to   0.8

If yes:  Create item in the Invoices list
If no:   Start and wait for an approval, with the file link and the values read`, "Confidence check in a Condition"),
      p("Start around 0.8 and adjust it after looking at a few weeks of real documents. The [approvals guide](/guides/power-automate-approvals-quick-start) covers the review step.")
    ),
    section(
      "receipt",
      "Read a receipt",
      p("**Extract information from receipts** returns merchant name, transaction date and time, subtotal, tax, tip, total and a list of purchased items."),
      ul(
        "The values come back as text. Wrap them in `float()` or `int()` before you add them up or write them to a number column.",
        "Only the first receipt in the page range is read, and a receipt spread over two pages isn't supported.",
        "The purchased items are a list, so use them inside an Apply to each."
      ),
      note("To convert a value, select the field from the dynamic content list inside the expression editor and wrap it in `float()`. Picking it from the list gives you the right path for your action. The [expression builder](/tools/power-automate-expression-builder) helps with the syntax.")
    ),
    section(
      "text",
      "Read all the text from a scan or photo",
      p("**Recognize text in an image or a PDF document** reads printed and handwritten text. It returns the full text of the document, the text of each page, and each line with its page number and position."),
      ul(
        "Use **Full text of the document** to post or search everything at once.",
        "Use the lines when you need one value, such as the line that starts with \"Order number\". Selecting a line's Text adds two Apply to each loops, one for pages and one for lines.",
        "To turn free text into named fields, pass the full text to **Run a prompt** and ask for JSON, then read it with [Parse JSON](/guides/power-automate-parse-json-guide)."
      )
    ),
    section(
      "prompt",
      "Run a prompt",
      ol(
        "Add **Run a prompt**.",
        "Pick an existing prompt, or select **New custom prompt** to write one.",
        "Fill in the prompt's inputs from earlier steps.",
        "Use the **Text** output in the next action."
      ),
      p("Prompts can be wrong, so add a human review for anything that leaves the organization or changes records. Microsoft's own example adds **Start and wait for an approval of text** after the prompt, with the generated text as the suggested text."),
      note("Prompts run on Azure OpenAI models, are available only in some regions, and can be throttled.")
    ),
    section(
      "limits",
      "File and rate limits",
      table(
        ["Limit", "Invoices and receipts"],
        ["File types", "JPEG, PNG or PDF"],
        ["File size", "Up to 20 MB"],
        ["Image size", "From 50 x 50 to 10,000 x 10,000 pixels"],
        ["PDF page size", "Up to 17 x 17 inches"],
        ["Calls", "360 per environment every 60 seconds, shared across document processing models"]
      ),
      p("For AI Builder actions in a cloud flow, leave the action's **Asynchronous Pattern** setting on, its default. Turning it off can stop results from coming back properly.")
    ),
    section(
      "licensing",
      "Licensing and credits",
      p("Any flow that uses an AI Builder action is a premium flow, so it needs Power Automate premium licensing. On top of that, each run uses credits."),
      table(
        ["What changed", "When"],
        ["New customers can't buy AI Builder capacity add-ons, and AI Builder trials ended", "1 November 2025"],
        ["New and renewed Power Platform licenses no longer include seeded AI Builder credits", "1 November 2026"],
        ["Seeded credits bought before that date keep working", "Until the end of that contract term"]
      ),
      p("In Power Apps and Power Automate, AI Builder uses AI Builder credits first. When there are none left in the environment, it uses Copilot Credits. When neither is available, the action fails, usually with QuotaExceeded or EntitlementNotAvailable. See [All AI Builder credits in this environment have been consumed](/errors/ai-builder-credits-consumed-quota-exceeded)."),
      table(
        ["Capability", "Unit", "Copilot Credits", "AI Builder credits"],
        ["Invoice, receipt or ID document", "Page", "8", "32"],
        ["Custom document processing", "Page", "8", "100"],
        ["Text recognition", "Page", "0.1", "3"],
        ["Prompt on the basic model", "1,000 tokens", "0.1", "about 1.2"],
        ["Business card reader", "Run", "Free", "Free"]
      ),
      p("Usage resets on the first of each month and unused credits don't roll over. Building and testing models and prompts doesn't use credits. Only running them does.")
    )
  ],
  faqs: [
    {
      question: "How do I extract data from an invoice in Power Automate?",
      answer: "Add the AI Builder action Extract information from invoices, set Invoice file to the file content from your trigger, and use outputs such as Invoice ID and Amount due in later steps."
    },
    {
      question: "Is AI Builder a premium connector?",
      answer: "Yes. A flow that uses any AI Builder action is a premium flow and needs Power Automate premium licensing, plus AI Builder credits or Copilot Credits for each run."
    },
    {
      question: "What happens to AI Builder credits after November 2026?",
      answer: "New and renewed licenses no longer include seeded AI Builder credits. Credits you already have keep working until your contract ends. After that, AI Builder actions use Copilot Credits."
    },
    {
      question: "Why are receipt values text instead of numbers?",
      answer: "The receipt model returns its values as strings. Convert them with float or int before you do arithmetic or save them to a number column."
    }
  ],
  relatedTools: ["power-automate-expression-builder", "parse-json-schema-generator"],
  relatedPatterns: ["save-email-attachments-sharepoint-shared-mailbox-flow"],
  relatedLinks: [
    { href: "/guides/power-automate-approvals-quick-start", label: "Approvals in Power Automate" },
    { href: "/guides/power-automate-parse-json-guide", label: "Parse JSON" },
    { href: "/guides/power-automate-limits", label: "Power Automate limits" }
  ],
  sources: [
    learnDoc("ai-builder/use-in-flow-overview", "AI Builder in Power Automate overview"),
    learnDoc("ai-builder/flow-invoice-processing", "Use the invoice processing prebuilt model in Power Automate"),
    learnDoc("ai-builder/flow-receipt-processing", "Use the receipt processing prebuilt model in Power Automate"),
    learnDoc("ai-builder/flow-text-recognition", "Use the text recognition prebuilt model in Power Automate"),
    learnDoc("ai-builder/use-a-custom-prompt-in-flow", "Use your prompt in Power Automate"),
    learnDoc("ai-builder/administer-licensing", "AI Builder licensing overview"),
    learnDoc("ai-builder/endofaibcredits", "End of AI Builder credits")
  ]
};

export const powerBiIntegrationGuide: Guide = {
  slug: "power-bi-power-apps-power-automate-integration",
  title: "Power BI with Power Apps and Power Automate",
  shortTitle: "Power BI with Power Apps and Power Automate",
  description: "Every way to connect Power BI with Power Apps and Power Automate: the Power Apps visual and Power Automate visual inside a report, the Power BI tile in a canvas app, and the Power BI connector for refreshing semantic models, running DAX queries and exporting reports, with the limits of each.",
  eyebrow: "Power Platform how-to",
  keywords: [
    "Power Apps visual Power BI",
    "Power Automate visual Power BI",
    "Power BI tile Power Apps",
    "Refresh a dataset Power Automate",
    "Run a query against a dataset",
    "PowerBIIntegration.Data"
  ],
  published,
  updated: published,
  quickAnswer: "To act on report data, add the Power Apps visual or the Power Automate visual to the Power BI report. To show a dashboard tile in an app, use the Power BI tile control and share the dashboard as well as the app. To drive Power BI from a flow, use the Power BI connector: Refresh a dataset starts a refresh, Run a query against a dataset runs DAX, and Export To File for Power BI Reports makes a PDF, PowerPoint or PNG.",
  sections: [
    section(
      "pick",
      "Pick the right integration",
      table(
        ["You want to", "Use"],
        ["Let report users edit or add records next to the data they're looking at", "Power Apps visual in the report"],
        ["Let report users start a flow on the rows they've filtered", "Power Automate visual in the report"],
        ["Show a Power BI tile, report or dashboard inside a canvas app", "Power BI tile control"],
        ["Refresh a semantic model after a flow loads new data", "**Refresh a dataset** action"],
        ["Read numbers from a semantic model in a flow", "**Run a query against a dataset** action"],
        ["Email a report as a PDF on a schedule", "**Export To File for Power BI Reports** action"],
        ["Start a flow when a dashboard alert fires", "**When a data driven alert is triggered** trigger"]
      ),
      p("Power BI now calls datasets semantic models, but the connector's actions still use the word dataset.")
    ),
    section(
      "powerapps-visual",
      "Power Apps visual: an app inside the report",
      ol(
        "Publish the report to the Power BI service and open it in Edge or Chrome.",
        "Add the **Power Apps** visual and drag the fields the app needs into it.",
        "Choose to create a new app, or pick an existing one. A new app comes with everything already set up.",
        "In Power Apps Studio, read the report data from `PowerBIIntegration.Data`.",
        "Save and publish the app, share it with the report's users, and save the report."
      ),
      code(`// The first row the user has selected or filtered to in the report
LookUp(Customers, 'Customer Name' = First(PowerBIIntegration.Data).Customer_Name)

// A gallery of everything the report passes in
PowerBIIntegration.Data`, "Read report data in the app"),
      ul(
        "At most 1,000 records are passed from Power BI to the app.",
        "The app can't filter the report or send data back to it.",
        "Share the app separately. Sharing the report doesn't share the app.",
        "If you change the fields in the visual, edit the app from the report with **More options** > **Edit**, or the app won't see the change.",
        "`PowerBIIntegration.Refresh()` works only in an app created from the visual, on a DirectQuery data source.",
        "It isn't supported for embed for your customers or Power BI Report Server."
      ),
      note("When the app writes back to the same source an import-mode report uses, the report won't show the change until its next refresh. That's the most common surprise with this visual.")
    ),
    section(
      "automate-visual",
      "Power Automate visual: a button that runs a flow",
      ol(
        "In Power BI Desktop or the service, add the **Power Automate** visual from the Visualizations pane.",
        "Drag the fields the flow needs into **Power Automate Data**.",
        "Select **More options** > **Edit**, then pick an existing flow or select **New** > **Instant cloud flow**.",
        "Build the flow, select **Save**, go back to the details page and select **Apply**.",
        "Under **Run only users**, give report users permission to run the flow."
      ),
      p("Create the flow from inside the report, not from Power Automate. Only a flow built in the visual can see the report's fields as dynamic content, and these flows run only from the report."),
      ul(
        "The visual passes at most 1,000 records.",
        "It doesn't take other input from the user, only the report data.",
        "It isn't supported for embedded analytics, Publish to web or GCC tenants.",
        "Test it in the report with Ctrl + click on the button."
      )
    ),
    section(
      "tile",
      "Power BI tile: a dashboard tile inside a canvas app",
      ol(
        "In Power Apps Studio, select **Insert** > **Charts** > **Power BI tile**.",
        "Pick the **Workspace**, **Dashboard** and **Tile**.",
        "Share the dashboard with the app's users as well as the app. Without that, the tile stays empty."
      ),
      table(
        ["Property", "What it does"],
        ["**LoadPowerBIContent**", "Set to false to unload the tile and free memory, for example on hidden screens"],
        ["**PowerBIInteractions**", "True lets users interact with the tile. False makes OnSelect fire instead"],
        ["**AllowNewAPI**", "True lets you embed a report or dashboard by its embed URL, but not on mobile. Default false"],
        ["**TileUrl**", "The embed URL, which you can extend with a filter"]
      ),
      p("With the original API, you can filter a pinned visual tile by one text column with `eq`:"),
      code(`"https://app.powerbi.com/embed?dashboardId=<DashboardID>&tileId=<TileID>&config=<SomeHash>" &
"&$filter=Store/Territory eq '" & lstTerritory.Selected.Abbr & "'"`, "TileUrl with a filter"),
      note("Microsoft recommends no more than three tiles loaded at once in an app. Embedding a Power BI URL, for example in an iframe, doesn't work in the Power Apps mobile app.")
    ),
    section(
      "refresh",
      "Refresh a semantic model from a flow",
      p("Add **Refresh a dataset** after the step that loads the new data, and pick the workspace and dataset. The action starts the refresh and doesn't wait for it to finish."),
      table(
        ["Capacity", "Refresh limit"],
        ["Shared (Pro)", "8 per day, counting scheduled refreshes too"],
        ["Premium or Fabric", "Limited only by the capacity's resources. Refreshes are throttled when it's busy, and fail after an hour of throttling"]
      ),
      note("On Pro, a flow that refreshes on every new file can use up the day's eight refreshes by lunchtime. Batch the trigger, for example with a Recurrence, or refresh only when the flow actually changed data.")
    ),
    section(
      "query",
      "Read numbers with a DAX query",
      p("**Run a query against a dataset** runs a DAX query and returns the rows. It's handy for a daily summary email or a threshold check."),
      code(`EVALUATE
SUMMARIZECOLUMNS(
    'Region'[Region],
    "Sales", [Total Sales]
)`, "Example DAX query"),
      ul(
        "An admin must turn on the tenant setting **Dataset Execute Queries REST API**, under Integration settings.",
        "You need read and build permission on the semantic model.",
        "One query per call, at most 100,000 rows or 1,000,000 values, and 15 MB.",
        "Only DAX works. MDX and DMV queries aren't supported.",
        "The rows come back in the action's results as a list, so read them in an Apply to each or with Select."
      ),
      p("The connector itself allows 100 calls per connection every 60 seconds, and the query API allows 120 queries per minute per user.")
    ),
    section(
      "export",
      "Export a report and other actions",
      table(
        ["Action or trigger", "Notes"],
        ["**Export To File for Power BI Reports**", "PDF, PowerPoint or PNG, with optional pages, bookmark and filters"],
        ["**Export To File for Paginated Reports**", "PDF, Excel, Word, CSV, XML and more"],
        ["**Add rows to a dataset**", "Pushes rows into a table of a dataset you choose"],
        ["**When a data driven alert is triggered**", "Needs an alert already set up on a dashboard tile in the Power BI service"]
      ),
      p("The Power BI connector is a standard connector in Power Automate and Power Apps. It isn't supported in the China, Germany and US Government Power BI clouds.")
    )
  ],
  faqs: [
    {
      question: "How do I refresh a Power BI dataset from Power Automate?",
      answer: "Add the Power BI action Refresh a dataset and pick the workspace and dataset. It starts the refresh. On shared capacity you get eight refreshes a day, including scheduled ones."
    },
    {
      question: "How many rows can the Power Apps visual receive from Power BI?",
      answer: "Up to 1,000 records through PowerBIIntegration.Data. The Power Automate visual has the same 1,000 record limit."
    },
    {
      question: "Why is my Power BI tile empty in Power Apps?",
      answer: "The users can open the app but not the dashboard. Share the Power BI dashboard with them as well as the app. Also check that LoadPowerBIContent is true."
    },
    {
      question: "Is the Power BI connector premium in Power Automate?",
      answer: "No. The Power BI connector is listed as standard for Power Automate and Power Apps."
    }
  ],
  relatedTools: ["power-automate-expression-builder", "recurrence-schedule-planner"],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/power-automate-parse-json-guide", label: "Parse JSON" },
    { href: "/guides/share-power-apps-canvas-app", label: "Share a canvas app" },
    { href: "/guides/power-automate-limits", label: "Power Automate limits" }
  ],
  sources: [
    learnDoc("power-apps/maker/canvas-apps/powerapps-custom-visual", "Power Apps visual for Power BI"),
    learnDoc("power-bi/create-reports/power-bi-automate-visual", "Create a Power Automate visual for Power BI"),
    learnDoc("power-apps/maker/canvas-apps/controls/control-power-bi-tile", "Power BI tile control in Power Apps"),
    learnDoc("connectors/powerbi/", "Power BI connector reference"),
    learnDoc("rest/api/power-bi/datasets/refresh-dataset", "Datasets - Refresh Dataset"),
    learnDoc("rest/api/power-bi/datasets/execute-queries", "Datasets - Execute Queries")
  ]
};
