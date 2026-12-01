import { code, learnDoc, note, ol, p, section, table, tool, ul, type Guide } from "./types";

// Checked on 2026-12-01 against the Power Apps docs (Apply business logic in Dataverse, Create a business rule for
// a table, Use plug-ins to extend business processes, Register a plug-in, Low-code plug-ins, Dataverse functions,
// Apply business logic with code, Create and edit virtual tables, Create virtual tables using the virtual
// connector provider) and the Copilot Studio docs (Ask questions with Adaptive Cards).

const published = "2026-12-01";

export const serverLogicGuide: Guide = {
  slug: "dataverse-business-rules-vs-flows-vs-plug-ins",
  title: "Business rules vs cloud flows vs plug-ins: where Dataverse logic belongs",
  shortTitle: "Business rules vs flows vs plug-ins",
  description: "Choose where to put Dataverse business logic: business rules, low-code plug-ins and functions, real-time workflows, Power Automate cloud flows, or .NET plug-ins. Compare when each runs, whether it can block a save, and who can build it.",
  eyebrow: "Dataverse how-to",
  keywords: [
    "business rules vs plug-ins",
    "business rules vs Power Automate",
    "Dataverse plug-in vs cloud flow",
    "where to put Dataverse logic",
    "synchronous vs asynchronous Dataverse logic",
    "low-code plug-ins Dataverse"
  ],
  published,
  updated: published,
  quickAnswer: "Start with a business rule set to Entity scope for simple field logic, because it runs on forms and on the server with no code. Use a Power Automate cloud flow for work that can happen after the save, such as emails, approvals or calls to other systems. Use a plug-in, or a low-code plug-in, only when the logic must run inside the save and be able to stop it. Microsoft's own advice is to try the declarative options first.",
  sections: [
    section(
      "decision",
      "The short decision",
      table(
        ["You need to", "Use"],
        ["Default, lock, show or require a column on a form", "Business rule (form scope)"],
        ["Set a value or validate on every save, from any app", "Business rule with **Entity** scope"],
        ["Send an email, start an approval or update another system after a change", "Power Automate cloud flow"],
        ["Block a save with a custom check that a business rule can't express", "Synchronous plug-in, or a low-code plug-in"],
        ["Run heavy or slow work without making the user wait", "Asynchronous plug-in or cloud flow"],
        ["Reuse server logic that apps and flows call on demand", "Dataverse function (Power Fx) or a custom API"]
      ),
      p("The question that settles most choices is simple. Does the logic have to finish before the save completes, and be able to stop it? If yes, it belongs in a business rule or a plug-in. If no, a cloud flow is usually easier to build and to change.")
    ),
    section(
      "business-rules",
      "Business rules",
      p("Business rules are built in a no-code designer on the table. They set column values, clear them, show error messages and, on model-driven forms, change requirement levels, show or hide columns and lock or unlock them."),
      table(
        ["Scope", "Where the rule runs"],
        ["Entity", "Model-driven forms and the server"],
        ["All Forms", "Model-driven forms only"],
        ["One named form", "Just that form"]
      ),
      ul(
        "Only **Entity** scope runs on the server, so only that scope protects data changed by imports, flows and canvas apps.",
        "Canvas apps must use **Entity** scope. Show or hide, enable or disable and recommendations don't run in canvas apps.",
        "Business rules don't work with multi-select choices, file or language columns.",
        "Power Platform supports up to 150 business rules on one table. Beyond that, forms can slow down."
      ),
      p("For the full how-to, see [Dataverse business rules](/guides/dataverse-business-rules).")
    ),
    section(
      "flows",
      "Power Automate cloud flows",
      p("A cloud flow with the Dataverse trigger **When a row is added, modified or deleted** runs after the change is saved. That makes it the right home for anything that talks to people or other systems: emails, Teams messages, approvals, SharePoint files and calls to other APIs."),
      ul(
        "The flow can't stop the save, because the row is already written when it starts.",
        "It runs a short while after the change, not instantly, so users may refresh before they see its updates.",
        "Makers build it without code, and it's easy to change and monitor from run history.",
        "A flow that updates the same row it triggers on can loop. Use filter columns or a trigger condition to avoid that."
      ),
      p("See [Power Automate with Dataverse](/guides/power-automate-dataverse-quick-start) to build one.")
    ),
    section(
      "plug-ins",
      "Plug-ins",
      p("A plug-in is a .NET class that implements the IPlugin interface. You register it with the Plug-in Registration tool on a message, such as Create or Update of a table, and on a stage."),
      table(
        ["Stage", "Runs", "Typical use"],
        ["PreValidation", "Before the main checks, outside the database transaction", "Cheap checks that should fail fast"],
        ["PreOperation", "Inside the transaction, before the row is written", "Change values being saved, or block the save"],
        ["PostOperation", "Inside the transaction, after the row is written", "Create or update related rows"]
      ),
      ul(
        "A synchronous plug-in makes the save wait until it finishes, so it must be quick.",
        "An asynchronous plug-in is queued and runs after the operation, through the system job queue. Asynchronous steps are PostOperation only.",
        "If a synchronous plug-in throws an error, the operation is cancelled and the user sees the message.",
        "Plug-ins run for every client: forms, canvas apps, flows, imports and the Web API."
      ),
      note("Plug-ins need a developer, Visual Studio and a solution to ship them in. Microsoft's guidance is to use plug-ins when a declarative option doesn't meet the requirement, not as the first choice.")
    ),
    section(
      "low-code",
      "Low-code plug-ins and Dataverse functions",
      p("Low-code plug-ins let makers write server logic in Power Fx instead of C#. They're built in the Dataverse accelerator app, and you need the System Administrator or System Customizer role."),
      ul(
        "**Automated** low-code plug-ins run on Create, Update or Delete of a table, before or after the event. Use them where you'd otherwise write a small plug-in.",
        "**Instant** low-code plug-ins are being replaced by **Dataverse functions**, which apps and flows call on demand.",
        "Both are in preview, so check the current status before you rely on them in production."
      )
    ),
    section(
      "workflows",
      "Real-time workflows",
      p("Classic real-time workflows are still listed as a Dataverse process. They run synchronously and can stop an operation, without code. Many teams keep existing ones running but build new background automation as cloud flows, and new save-time logic as business rules or plug-ins.")
    ),
    section(
      "compare",
      "Side-by-side comparison",
      table(
        ["", "Business rule (Entity)", "Cloud flow", "Plug-in"],
        ["Who builds it", "Maker", "Maker", "Developer"],
        ["When it runs", "On the form and during the save", "After the save", "During or after the save"],
        ["Can block a save", "Yes, with an error message", "No", "Yes, when synchronous"],
        ["Talks to other systems", "No", "Yes, through connectors", "Yes, with code"],
        ["Shown on the form as you type", "Yes", "No", "No"],
        ["Ships in a solution", "Yes", "Yes", "Yes"]
      ),
      p("Form scripts are a fifth option, but they only run in model-driven forms. Use them for screen behaviour, and keep data rules on the server. See [Model-driven form JavaScript](/guides/model-driven-form-javascript-onload-onchange).")
    ),
    section(
      "example",
      "Worked example: discount approval",
      p("Say orders over 20% discount need a manager's approval."),
      ol(
        "A business rule with **Entity** scope makes **Approval reason** required when **Discount** is over 20. Users see it on the form, and imports get the same check.",
        "A cloud flow triggers when **Discount** changes to over 20, starts an approval in Teams and writes the answer back to the row.",
        "Only if the order must never be marked **Confirmed** before approval, whoever saves it, add a synchronous PreOperation plug-in or an automated low-code plug-in that checks the approval column and blocks the save."
      )
    )
  ],
  faqs: [
    {
      question: "Should I use a business rule or a Power Automate flow?",
      answer: "Use a business rule for column logic that must apply as the row is saved, such as defaults, required columns and validation. Use a cloud flow for work that can happen after the save, such as emails, approvals and updates to other systems."
    },
    {
      question: "Can a Power Automate flow stop a Dataverse record from saving?",
      answer: "No. A Dataverse-triggered cloud flow starts after the change is saved. To block a save, use a business rule with Entity scope, a synchronous plug-in or an automated low-code plug-in."
    },
    {
      question: "Do business rules run in canvas apps?",
      answer: "Yes, when the rule's scope is Entity. Actions that only affect forms, such as show or hide and lock or unlock, don't apply in canvas apps."
    },
    {
      question: "When do I need a plug-in instead of a business rule?",
      answer: "When the logic is too complex for the business rule designer, needs to read or write other rows inside the same transaction, or must run for every client, and a declarative option can't do it."
    }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/dataverse-business-rules", label: "Dataverse business rules" },
    { href: "/guides/power-automate-dataverse-quick-start", label: "Power Automate with Dataverse" },
    { href: "/guides/model-driven-form-javascript-onload-onchange", label: "Model-driven form JavaScript" }
  ],
  sources: [
    learnDoc("power-apps/maker/data-platform/processes", "Apply business logic in Dataverse"),
    learnDoc("power-apps/maker/data-platform/data-platform-create-business-rule", "Create a business rule for a table"),
    learnDoc("power-apps/developer/data-platform/plug-ins", "Use plug-ins to extend business processes"),
    learnDoc("power-apps/developer/data-platform/register-plug-in", "Register a plug-in"),
    learnDoc("power-apps/maker/data-platform/low-code-plug-ins", "Low-code plug-ins"),
    learnDoc("power-apps/developer/data-platform/apply-business-logic-with-code", "Apply business logic using code")
  ]
};

export const virtualTablesGuide: Guide = {
  slug: "dataverse-virtual-tables-sharepoint-sql",
  title: "Dataverse virtual tables: show SharePoint or SQL data as a table",
  shortTitle: "Dataverse virtual tables",
  description: "Create a Dataverse virtual table over a SharePoint list or SQL Server table with the virtual connector provider, so apps and flows use the external data without copying it. Covers setup, connection references for ALM, and the limits that catch people out.",
  eyebrow: "Dataverse how-to",
  keywords: [
    "Dataverse virtual table",
    "virtual table SharePoint list",
    "virtual table SQL Server",
    "virtual connector provider",
    "virtual table limitations",
    "external data in Dataverse without copying"
  ],
  published,
  updated: published,
  quickAnswer: "A virtual table shows external data, such as a SharePoint list or a SQL Server table, as a Dataverse table without copying it. In a solution, select New > Table > Virtual table, pick or create a connection, choose the list or table, set the primary column and select Finish. Apps and flows then read and write it like any table. It has no row-level security, auditing, charts, offline or business process flows, so check the limits first.",
  sections: [
    section(
      "what",
      "What a virtual table is",
      p("A virtual table is a Dataverse table whose rows live somewhere else. When an app or flow reads it, Dataverse fetches the rows from the source at that moment. Nothing is copied, so there's no sync job to run and no second copy to go stale."),
      p("Rows appear in model-driven views and forms, canvas apps and flows like any other table. Full create, read, update and delete work unless the source only allows reading.")
    ),
    section(
      "providers",
      "Which sources you can use",
      table(
        ["Provider", "Sources"],
        ["Virtual connector provider", "SQL Server, SharePoint (online only), Microsoft Fabric, Salesforce, Oracle, Snowflake, PostgreSQL, Azure Databricks"],
        ["OData v4 data provider", "Any OData v4 web service"],
        ["Custom data provider", "Anything a developer writes plug-ins for"]
      ),
      p("Fabric, Salesforce and Oracle are in preview. Excel is supported through an older, separate process."),
      note("You need a Power Apps or Dynamics 365 license that includes Dataverse. Microsoft 365 and Teams licenses can't create virtual tables.")
    ),
    section(
      "create",
      "Create one from a SharePoint list or SQL table",
      ol(
        "In Power Apps, open **Solutions** and open or create an unmanaged solution.",
        "Select **New** > **Table** > **Virtual table**.",
        "Pick an existing connection, or select **Add connection** next to SharePoint or SQL Server. Only connections you created yourself appear in the wizard, not ones shared with you.",
        "For SharePoint, choose **Connect directly (cloud-services)**. For SQL Server, use Microsoft Entra or SQL authentication, with a gateway for on-premises servers.",
        "Optionally open **Advanced options** to name the connection reference yourself, or link an environment variable to the data source.",
        "Back in the wizard, select **Refresh**, pick the connection, then pick the site and list or the SQL table.",
        "Review the table and column names, choose the primary column, and select **Finish**."
      ),
      note("The connection's credentials are used for everyone who reads the table. Use an account with only the permissions the app needs in SharePoint or SQL Server.")
    ),
    section(
      "alm",
      "Move it between environments",
      p("Virtual tables made with the connector provider support solutions. Ship the virtual table in a managed solution with its connection reference."),
      ul(
        "The wizard creates a connection reference for you. Name your own under **Advanced options** if you want to find it easily later.",
        "Link an environment variable when the test and production data live in different sites or databases. You can then point the table at the right source on import.",
        "See [Connection references and environment variables](/guides/power-platform-connection-references-environment-variables) for how these are set during import."
      )
    ),
    section(
      "security",
      "Who can see the data",
      p("Virtual tables are organization owned. Dataverse row-level security, such as business units, owner teams and sharing, doesn't apply."),
      ul(
        "Security roles still control who can read, create, update or delete the table as a whole.",
        "Within that, users see every row the connection can reach.",
        "Share the connection with users or the whole organization so they can use the table.",
        "Put any row-level rules in the source system, or use views and filters in your app."
      )
    ),
    section(
      "limits",
      "Limits to check before you choose one",
      table(
        ["Not supported", "What to do instead"],
        ["Auditing and change tracking", "Audit in the source system"],
        ["Synapse Link and other sync features", "Read the source directly"],
        ["Charts and dashboards", "Use Power BI on the source"],
        ["Mobile offline", "Copy the data into a real table if users need it offline"],
        ["Business process flows", "Use a regular Dataverse table"],
        ["Rollup and calculated columns using virtual columns", "Calculate in the source, or in the app"],
        ["Currency, image and customer columns", "Use number, text or lookup columns"],
        ["Queues, SLAs, duplicate detection, column security, Dataverse search", "Use a regular table"]
      ),
      ul(
        "Existing tables can't be converted to virtual tables.",
        "Virtual tables can't be activity tables.",
        "Only Name and Id come by default. There's no Created On, Modified On or Status unless the source has its own columns.",
        "Column rules such as a minimum value aren't enforced on data coming from the source."
      )
    ),
    section(
      "when",
      "Virtual table or a copy of the data?",
      table(
        ["Choose a virtual table when", "Copy into a Dataverse table when"],
        ["The data must stay in SharePoint or SQL", "You need auditing, offline or charts"],
        ["Another system keeps writing to it", "You need row-level security in Dataverse"],
        ["You want one source of truth, read at runtime", "Users need business process flows on it"],
        ["Volumes are large and copying would be slow", "Response time must not depend on the source"]
      ),
      p("For a copy, a scheduled or triggered flow works well. See [Power Automate with SharePoint](/guides/power-automate-sharepoint-quick-start) and [Power Automate with SQL Server](/guides/power-automate-sql-server-quick-start).")
    )
  ],
  faqs: [
    {
      question: "What is a virtual table in Dataverse?",
      answer: "A Dataverse table whose rows stay in an external source, such as SharePoint or SQL Server. Dataverse reads them at runtime, so apps and flows use the data without copying it."
    },
    {
      question: "Can I create a virtual table from a SharePoint list?",
      answer: "Yes. Use New, Table, Virtual table in a solution and pick a SharePoint connection. Only SharePoint Online is supported by the wizard."
    },
    {
      question: "Do virtual tables support security roles?",
      answer: "Security roles control access to the table as a whole. Virtual tables are organization owned, so row-level security such as ownership and sharing doesn't apply."
    },
    {
      question: "Why can't I add a business process flow to a virtual table?",
      answer: "Business process flows aren't supported on virtual tables. Activating one fails with an unexpected error. Use a regular Dataverse table if you need a business process flow."
    },
    {
      question: "Why don't I see my connection in the virtual table wizard?",
      answer: "The wizard only lists connections you created yourself. Connections shared with you don't appear, so add a new connection from the wizard."
    }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/power-platform-connection-references-environment-variables", label: "Connection references and environment variables" },
    { href: "/guides/dataverse-table-relationships-lookups-cascade", label: "Dataverse table relationships" },
    { href: "/errors/business-process-flow-cannot-be-enabled-for-virtual-entity", label: "Business process flow on a virtual table error" }
  ],
  sources: [
    learnDoc("power-apps/maker/data-platform/create-edit-virtual-entities", "Create and edit virtual tables"),
    learnDoc("power-apps/maker/data-platform/create-virtual-tables-using-connectors", "Create virtual tables using the virtual connector provider")
  ]
};

export const copilotAdaptiveCardsGuide: Guide = {
  slug: "copilot-studio-adaptive-cards-topics",
  title: "Adaptive Cards in Copilot Studio topics: ask, show and use the answers",
  shortTitle: "Adaptive Cards in Copilot Studio",
  description: "Use the Ask with Adaptive Card node in a Copilot Studio topic to collect several answers in one form, read them as topic variables, bind variables into the card with Power Fx, and handle Teams version limits and users who type instead of submitting.",
  eyebrow: "Copilot Studio how-to",
  keywords: [
    "Copilot Studio adaptive card",
    "Ask with adaptive card node",
    "Copilot Studio adaptive card output variables",
    "adaptive card Power Fx formula Copilot Studio",
    "Copilot Studio adaptive card Teams version",
    "adaptive card form in agent topic"
  ],
  published,
  updated: published,
  quickAnswer: "In a topic, select the plus under a node and choose Ask with Adaptive Card. Open its properties, select Edit adaptive card, paste your card JSON and save. Copilot Studio creates an output variable for each input id, so an Input.Text with id myName becomes a variable you can use in later nodes. The card needs at least one Action.Submit button. Keep to schema 1.5 if the agent runs in Teams.",
  sections: [
    section(
      "when",
      "When to use a card",
      p("A question node asks one thing at a time. An Adaptive Card asks for several answers at once, such as a date, a number and a choice, and the user submits them together. That's quicker for forms like leave requests, bookings or incident reports."),
      table(
        ["You want to", "Use"],
        ["Collect several values in one step", "**Ask with Adaptive Card** node"],
        ["Show information without asking anything", "A card in a **Message** node"],
        ["Ask one question with fixed options", "A **Question** node with multiple choice"]
      )
    ),
    section(
      "add",
      "Add the node",
      ol(
        "Open the topic and select the **+** (Add node) under the node the card should follow.",
        "Select **Ask with Adaptive Card**.",
        "On the node, select the three dots, then **Properties**.",
        "In **Adaptive Card node properties**, select **Edit adaptive card** to open the designer.",
        "In the **Card payload editor**, replace the default JSON with your card, then select **Save** and close the designer."
      ),
      p("Here's a small leave request card. Each input has an id, and there's one submit button."),
      code(`{
  "type": "AdaptiveCard",
  "$schema": "http://adaptivecards.io/schemas/adaptive-card.json",
  "version": "1.5",
  "body": [
    { "type": "TextBlock", "text": "Request leave", "weight": "Bolder", "size": "Medium" },
    { "type": "Input.Date", "id": "startDate", "label": "First day", "isRequired": true },
    { "type": "Input.Number", "id": "days", "label": "Number of days", "min": 1, "isRequired": true },
    {
      "type": "Input.ChoiceSet", "id": "leaveType", "label": "Type", "value": "annual",
      "choices": [
        { "title": "Annual", "value": "annual" },
        { "title": "Sick", "value": "sick" }
      ]
    },
    { "type": "Input.Text", "id": "note", "label": "Note", "isMultiline": true }
  ],
  "actions": [
    { "type": "Action.Submit", "title": "Submit", "data": { "actionSubmitId": "leave_submit" } }
  ]
}`, "Leave request card (JSON)"),
      tool("adaptive-card-preview-snippets", "Preview and tweak card JSON before you paste it into the node.")
    ),
    section(
      "outputs",
      "Use the answers",
      p("Copilot Studio reads the inputs in your card and creates an output variable for each one. With the card above, the node outputs startDate, days, leaveType and note."),
      ul(
        "Use the variables in later nodes, such as a **Message** that confirms the request, a **Condition** on leaveType, or an action that calls a flow.",
        "If a variable is missing or has the wrong type, select **Edit Schema** on the node to fix the list of outputs and their types. Add actionSubmitId there too if you want to check which button was pressed.",
        "Give inputs short, clear ids. They become your variable names."
      ),
      p("To save the request somewhere, pass the variables to a Power Automate flow. See [Call a Power Automate flow from an agent](/guides/copilot-studio-agent-call-power-automate-flow).")
    ),
    section(
      "formula",
      "Put topic variables into the card",
      p("Card JSON is fixed text. To show values from the conversation, such as the user's name or a remaining balance, switch the node's card to **Formula** in **Properties**. Copilot Studio converts the JSON into a Power Fx record, and you replace fixed text with variables."),
      code(`{
  type: "AdaptiveCard",
  version: "1.5",
  body: [
    { type: "TextBlock", text: "Hi " & System.User.DisplayName, weight: "Bolder" },
    { type: "TextBlock", text: "You have " & Text(Topic.DaysLeft) & " days left.", wrap: true },
    { type: "Input.Number", id: "days", label: "Days to book", min: 1, max: Topic.DaysLeft }
  ],
  actions: [
    { type: "Action.Submit", title: "Book", data: { actionSubmitId: "book_submit" } }
  ]
}`, "Formula mode (Power Fx)"),
      note("Once you edit in Formula mode, you can't switch back to JSON. Save a copy of your JSON first. Any Topic variable you use must already be set earlier in the topic.")
    ),
    section(
      "versions",
      "Card versions and channels",
      table(
        ["Channel", "Highest card version"],
        ["Teams", "1.5"],
        ["Live chat widget (Omnichannel)", "1.5"],
        ["Web chat (default website)", "1.6, without Action.Execute"]
      ),
      p("Copilot Studio supports schema 1.6 and earlier, but the topic canvas only previews 1.6 cards in the test chat. If the agent is published to Teams, set the version to 1.5 so every element renders.")
    ),
    section(
      "typing",
      "When users type instead of submitting",
      p("While the card is waiting, a typed message doesn't count as an answer. What happens next depends on the node's settings."),
      ul(
        "**Allow switching to another topic** is on by default. If the message matches another topic, the agent switches to it, then sends the card again when that topic ends.",
        "Otherwise the reply is invalid, and the agent resends the card. **How many reprompts** defaults to twice. You can choose once or none.",
        "Select **Customize** under the retry prompt to add a message that goes with the resent card."
      ),
      p("If several cards are shown in a row, users can press Submit on an older one. Put a different actionSubmitId on each card's submit data, and check it in a **Condition** before you use the answers.")
    ),
    section(
      "checklist",
      "Before you publish",
      ul(
        "Every card has at least one **Action.Submit** button.",
        "Required inputs use isRequired, so empty answers aren't submitted.",
        "The card version is 1.5 if the agent runs in Teams.",
        "Later nodes use the output variables, not text the user typed.",
        "You tested the card in the test chat and in the real channel."
      )
    )
  ],
  faqs: [
    {
      question: "How do I add an Adaptive Card to a Copilot Studio topic?",
      answer: "Select the plus under a node, choose Ask with Adaptive Card, open its Properties and select Edit adaptive card. Paste your card JSON into the Card payload editor and save."
    },
    {
      question: "How do I get the values a user submits on an Adaptive Card?",
      answer: "Copilot Studio creates an output variable for each input id in the card. Use those variables in later nodes. Select Edit Schema if a variable or type is wrong."
    },
    {
      question: "Why doesn't my Adaptive Card render in Teams?",
      answer: "Teams supports Adaptive Cards up to version 1.5. Set the card version to 1.5 and avoid 1.6-only features."
    },
    {
      question: "Can I use variables inside an Adaptive Card in Copilot Studio?",
      answer: "Yes. Switch the card to Formula in the node's properties and use Power Fx to put topic or system variables into the card. You can't switch back to JSON afterwards."
    },
    {
      question: "Does an Adaptive Card need a submit button in Copilot Studio?",
      answer: "Yes, for the Ask with Adaptive Card node. It needs at least one submit action. For a card that only shows information, use a Message node."
    }
  ],
  relatedTools: ["adaptive-card-preview-snippets"],
  relatedPatterns: ["adaptive-card-input-form-teams-collect-data"],
  relatedLinks: [
    { href: "/guides/copilot-studio-first-agent-topics-teams", label: "Your first Copilot Studio agent" },
    { href: "/guides/copilot-studio-agent-call-power-automate-flow", label: "Call a flow from a Copilot Studio agent" },
    { href: "/cheat-sheets/adaptive-card-payload-cheat-sheet", label: "Adaptive Card payload cheat sheet" }
  ],
  sources: [
    learnDoc("microsoft-copilot-studio/authoring-ask-with-adaptive-card", "Ask questions with Adaptive Cards")
  ]
};
