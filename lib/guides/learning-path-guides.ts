import { learnDoc, note, ol, p, section, table, ul, type Guide } from "./types";

// Guides written to fill the gaps in the Dataverse, model-driven, Power Pages and admin learning paths.
// Checked on 2026-12-02 against Microsoft's "What is Microsoft Dataverse?", "Create and edit tables using Power Apps",
// "Create a choice", "Define alternate keys using Power Apps" and the developer "Define alternate keys" article,
// "Security roles and privileges for Dataverse", "Set up the timeline control", "Power Pages security",
// "Power Platform admin center" (feature areas, Inventory, Usage, Actions, Monitor), the CoE Starter Kit page,
// "Solutions overview" and "Solution concepts".

const published = "2026-12-02";

export const whatIsDataverseGuide: Guide = {
  slug: "what-is-dataverse",
  title: "What is Dataverse? Tables, rows, environments and when to use it",
  shortTitle: "What is Dataverse?",
  description: "A plain-English introduction to Microsoft Dataverse: tables, rows and columns, how it relates to environments and Dynamics 365, what it gives you over SharePoint lists, what it costs, and the old names you'll still see.",
  eyebrow: "Dataverse how-to",
  keywords: ["what is Dataverse", "Dataverse explained", "Dataverse vs SharePoint", "Dataverse tables rows columns", "Common Data Service", "Dataverse for beginners"],
  published,
  updated: published,
  quickAnswer: "Dataverse is the database built into Power Platform. Data lives in tables made of rows and columns, inside an environment. Compared with a SharePoint list, it adds proper relationships, role-based security down to rows and columns, server-side business logic, and room for millions of rows. Using it from Power Apps or Power Automate needs a premium license. Dynamics 365 apps store their data in Dataverse too.",
  sections: [
    section(
      "what",
      "What Dataverse is",
      p("Dataverse stores the data that business apps use, in **tables**. A table is a set of **rows** (records), and each **column** holds one type of data, such as text, a number, a date or a lookup to another table."),
      p("Each Power Platform environment can have one Dataverse database. Apps, flows, agents and Power Pages sites in that environment read and write its tables. Every environment starts with a set of **standard tables**, such as Account, Contact and User, and you add **custom tables** for your own data.")
    ),
    section(
      "why",
      "What it gives you that a list doesn't",
      table(
        ["Need", "SharePoint list", "Dataverse"],
        ["Relationships between data", "Lookup columns, limited", "One-to-many and many-to-many relationships with cascade rules"],
        ["Security", "List and item permissions", "Security roles, business units, row ownership and column security"],
        ["Logic that runs everywhere", "In each app or flow", "Business rules, formula columns, plug-ins and business process flows that apply whichever app writes the data"],
        ["Size", "Large lists get slow, and delegation limits bite sooner", "Built for large tables, with delegable queries in Power Apps"],
        ["Licence", "Included in most Microsoft 365 plans", "Premium Power Apps or Power Automate licence"]
      ),
      p("See [choose a data source](/guides/choose-data-source-power-apps) for the full comparison and [licensing for makers](/guides/power-platform-licensing-for-makers) for what each licence covers.")
    ),
    section(
      "names",
      "Old names you'll still see",
      p("Microsoft renamed several things in 2020. Older posts, error messages and the APIs still use the old words."),
      table(
        ["Old term", "Current term"],
        ["Common Data Service (CDS)", "Dataverse"],
        ["Entity", "Table"],
        ["Field, attribute", "Column"],
        ["Record", "Row"],
        ["Option set, picklist", "Choice"],
        ["Two options", "Yes/No"]
      ),
      note("The Web API and SDK names didn't change. A developer still calls `CreateEntityRequest` to make a table.")
    ),
    section(
      "logic",
      "Logic that lives with the data",
      ul(
        "**Business rules** set values, show errors and validate data without code. See [business rules](/guides/dataverse-business-rules).",
        "**Formula, calculated and rollup columns** work values out for you. See [which one to use](/guides/dataverse-formula-calculated-rollup-columns).",
        "**Business process flows** guide people through stages in model-driven apps. See [business process flows](/guides/dataverse-business-process-flows).",
        "**Plug-ins and custom APIs** run code when data changes. See [where Dataverse logic belongs](/guides/dataverse-business-rules-vs-flows-vs-plug-ins)."
      )
    ),
    section(
      "dynamics",
      "Dataverse and Dynamics 365",
      p("Dynamics 365 Sales, Customer Service and similar apps keep their data in Dataverse. That means a Power App or flow can work with Dynamics 365 data directly, without an integration. Some Dynamics 365 tables need a Dynamics 365 licence to use."),
      p("Dataverse for Teams is a smaller, separate version that Microsoft is retiring. Don't start new work there; see [Dataverse for Teams vs Dataverse](/guides/dataverse-for-teams-vs-dataverse-upgrade).")
    ),
    section(
      "start",
      "Where to start",
      ol(
        "Get an environment with Dataverse. A trial environment is free for 30 days, or ask your admin for a developer environment. The Developer Plan no longer creates one for you.",
        "[Create your first table](/guides/dataverse-create-first-table).",
        "Build a [model-driven app](/guides/power-apps-build-first-model-driven-app) or a canvas app on it.",
        "Follow the [Dataverse learning path](/start/dataverse) for the rest."
      )
    )
  ],
  faqs: [
    { question: "Is Dataverse the same as Common Data Service?", answer: "Yes. Common Data Service was renamed Dataverse in 2020, and entities, fields and records became tables, columns and rows." },
    { question: "Is Dataverse free?", answer: "Not for production use from Power Apps or Power Automate. It needs a premium licence. To learn, use a 30-day trial environment or a developer environment from your admin." },
    { question: "Is Dataverse a SQL database?", answer: "It runs on Azure services, including Azure SQL, but you don't manage the database. You work with tables, columns and relationships through Power Platform and its APIs." }
  ],
  relatedTools: [],
  relatedPatterns: ["power-platform-environment-strategy"],
  relatedLinks: [
    { href: "/guides/choose-data-source-power-apps", label: "Choose a data source" },
    { href: "/guides/dataverse-create-first-table", label: "Create your first Dataverse table" },
    { href: "/start/dataverse", label: "Dataverse learning path" }
  ],
  sources: [learnDoc("power-apps/maker/data-platform/data-platform-intro", "What is Microsoft Dataverse?")]
};

export const createFirstTableGuide: Guide = {
  slug: "dataverse-create-first-table",
  title: "Create your first Dataverse table: name, primary column and settings",
  shortTitle: "Create your first Dataverse table",
  description: "Create a Dataverse table step by step: work in a solution, choose the name and primary column, which settings you can't change later, adding columns and sample rows, and creating a table from Excel or with Copilot.",
  eyebrow: "Dataverse how-to",
  keywords: ["create Dataverse table", "new table Power Apps", "Dataverse primary column", "Dataverse schema name", "create table from Excel Dataverse", "custom table Dataverse"],
  published,
  updated: published,
  quickAnswer: "Open your solution in Power Apps, select New > Table, and give it a singular and plural name. Before saving, check the primary column, which lookups will show, and the schema name, which gets your publisher prefix and can't be changed. Then add columns, and a few rows to test with. You can also start from an Excel or CSV file, a SharePoint list or a Copilot description.",
  sections: [
    section(
      "before",
      "Before you start",
      ul(
        "You need an environment with Dataverse and the **System Customizer** role or higher there.",
        "Create a **solution** with your own publisher first. The publisher prefix goes into every name, and you can't change a name once a table exists. See [solutions explained](/guides/power-platform-solutions-explained).",
        "Decide the **ownership**: user or team, or organization. It can't be changed later. See [table ownership](/guides/dataverse-table-ownership-user-team-organization)."
      )
    ),
    section(
      "steps",
      "Create the table",
      ol(
        "In [Power Apps](https://make.powerapps.com), open **Solutions** and then your solution.",
        "Select **New** > **Table** > **Table (advanced properties)**, or **Set advanced properties** from the Tables area.",
        "Enter a **Display name** (singular, such as Request) and a **Plural name** (Requests).",
        "Open the **Primary column** tab. Rename it to something people will recognize in lookups, such as Request title.",
        "Expand **Advanced options**. Check the schema name and the ownership, and turn on **Enable attachments** if people will add notes and files.",
        "Select **Save**."
      ),
      note("After saving, the schema name, the ownership and the primary column's display name are fixed. Display names of the table itself can change later.")
    ),
    section(
      "fixed",
      "What you can't change later",
      table(
        ["Setting", "Why it matters"],
        ["Schema name", "Used by flows, formulas and code. Includes the publisher prefix."],
        ["Ownership (user or team, or organization)", "Decides whether security roles can limit rows to their owners."],
        ["Table type (standard, activity, virtual, elastic)", "Activity tables can't be organization-owned. See [elastic tables](/guides/dataverse-elastic-tables-vs-standard-tables)."],
        ["Primary column display name", "Shown in every lookup to this table."]
      )
    ),
    section(
      "columns",
      "Add columns and rows",
      p("Select **New** > **Column** in the table. Pick the data type carefully, because some types can't be changed after saving. See [column data types](/guides/dataverse-column-data-types) and, for lookups, [relationships](/guides/dataverse-table-relationships-lookups-cascade)."),
      p("Add a few rows in the table's data grid so you can test apps and views straight away.")
    ),
    section(
      "other",
      "Other ways to create a table",
      table(
        ["Start from", "Good for"],
        ["**Excel or CSV file**", "Turning a spreadsheet into a table with its data. The preview shows only the first 20 rows; the rest load after you save."],
        ["**SharePoint list**", "Moving a list to Dataverse."],
        ["**Start with Copilot**", "Describing your data and getting suggested tables and relationships to review."],
        ["**Virtual table**", "Showing external data without copying it. See [virtual tables](/guides/dataverse-virtual-tables-sharepoint-sql)."]
      ),
      note("The visual data workspace doesn't yet support every column type (rich text, customer, autonumber and formula) or every relationship. Use the table designer for those.")
    )
  ],
  faqs: [
    { question: "Can I rename a Dataverse table?", answer: "You can change its display names at any time. The schema name and logical name can't be changed after the table is saved." },
    { question: "What is the primary column in Dataverse?", answer: "A text column every table has. Lookups to the table show its value, so give it a name and contents that identify each row." },
    { question: "Can I import an Excel file as a Dataverse table?", answer: "Yes. Select New table > Create with external data > File, upload the workbook, review the columns and select Create." }
  ],
  relatedTools: [],
  relatedPatterns: ["solution-publisher-prefix-naming-standard", "dataverse-dataflow-import-excel-upsert"],
  relatedLinks: [
    { href: "/guides/what-is-dataverse", label: "What is Dataverse?" },
    { href: "/guides/dataverse-column-data-types", label: "Dataverse column data types" },
    { href: "/guides/dataverse-choice-columns-global-local", label: "Choice columns" }
  ],
  sources: [learnDoc("power-apps/maker/data-platform/create-edit-entities-portal", "Create and edit tables using Power Apps")]
};

export const choiceColumnsGuide: Guide = {
  slug: "dataverse-choice-columns-global-local",
  title: "Dataverse choice columns: local vs global choices, labels and values",
  shortTitle: "Dataverse choice columns",
  description: "How Dataverse choice columns work: single choice vs multi-select choices, local vs global choices, labels vs the numbers stored, hiding options, and how to read choices in Power Apps and Power Automate.",
  eyebrow: "Dataverse how-to",
  keywords: ["Dataverse choice column", "global choice Dataverse", "local choice", "option set Dataverse", "multi-select choices Dataverse", "choice value label"],
  published,
  updated: published,
  quickAnswer: "A choice column is a drop-down list of fixed options (it used to be called an option set). Each option has a label people see and a number Dataverse stores. A local choice belongs to one column; a global choice is a shared list that several choice columns can sync with, so the options stay the same everywhere. Use Choices for multi-select. Flows get the number by default; ask for the formatted value to get the label.",
  sections: [
    section(
      "types",
      "Choice, choices and Yes/No",
      table(
        ["Type", "What people pick"],
        ["Choice", "One option"],
        ["Choices (multi-select)", "Several options"],
        ["Yes/No", "One of two options"]
      ),
      p("Make a choice multi-select by turning on **Selecting multiple choices is allowed** when you create it.")
    ),
    section(
      "local-global",
      "Local or global?",
      table(
        ["", "Local choice", "Global choice"],
        ["Where the options live", "In the column", "In a shared choice in the solution"],
        ["Reuse", "One column only", "Any choice column set to sync with it"],
        ["Use when", "The options only make sense for this column", "Several tables need the same list, such as Region or Priority"]
      ),
      p("A global choice can't be put on a form directly. Create it in the solution (**New** > **Choice**), then create a choice column on each table with **Sync with global choice** set to **Yes** and pick it.")
    ),
    section(
      "values",
      "Labels and values",
      ul(
        "Each option has a **label**, such as High, and a **value**, a number such as 100000001, generated with your publisher's prefix.",
        "Leave the generated values alone. They keep options from different solutions from clashing.",
        "Rename a label whenever you like. Existing rows keep their value, so they show the new label."
      )
    ),
    section(
      "use",
      "Using choices in apps and flows",
      ul(
        "**Canvas apps**: compare with the enum, such as `Priority = Priority.High`, and bind combo boxes with `Choices(Requests.Priority)`. See the [choice combo box pattern](/patterns/dataverse-choices-combo-box-canvas-app).",
        "**Power Automate**: List rows returns the number. Use the column's formatted value to get the label. See the [formatted values pattern](/patterns/dataverse-formatted-values-labels-power-automate).",
        "**Patch from a canvas app**: see [patch lookup and choice columns](/patterns/patch-dataverse-lookup-and-choice-columns)."
      )
    ),
    section(
      "hidden",
      "Hiding an option",
      p("An option's **Hidden** property hides it in model-driven apps only. It doesn't apply to canvas apps or multi-select choices, and it isn't security: people can still set the value in other ways. To retire an option, hide it and stop writing it in flows.")
    )
  ],
  faqs: [
    { question: "What's the difference between a choice and an option set?", answer: "Nothing. Option set is the old name for a choice column." },
    { question: "Why does my flow show a number instead of the choice label?", answer: "Dataverse stores the option's value. Use the formatted value of the column in the List rows output to get the label." },
    { question: "Can I change a choice column to multi-select later?", answer: "Plan for it at the start. Choose multi-select when you create the column." }
  ],
  relatedTools: [],
  relatedPatterns: ["dataverse-choices-combo-box-canvas-app", "dataverse-formatted-values-labels-power-automate", "patch-dataverse-lookup-and-choice-columns"],
  relatedLinks: [
    { href: "/guides/dataverse-column-data-types", label: "Dataverse column data types" },
    { href: "/guides/power-apps-choice-lookup-person-columns", label: "Choice, lookup and person columns in Power Fx" }
  ],
  sources: [learnDoc("power-apps/maker/data-platform/custom-picklists", "Create a choice")]
};

export const alternateKeysGuide: Guide = {
  slug: "dataverse-alternate-keys",
  title: "Dataverse alternate keys: stop duplicates and match rows from other systems",
  shortTitle: "Dataverse alternate keys",
  description: "What Dataverse alternate keys do, when to add one, how to create it, the column types and limits Microsoft allows, and the characters that stop key lookups from working.",
  keywords: ["Dataverse alternate key", "alternate key Power Apps", "Dataverse unique column", "prevent duplicates Dataverse", "upsert alternate key", "Dataverse key limits"],
  eyebrow: "Dataverse how-to",
  published,
  updated: published,
  quickAnswer: "An alternate key tells Dataverse that a column, or a set of columns, must be unique, such as an employee number. Dataverse then refuses duplicates, and integrations can find, update or upsert a row by that value instead of its GUID. Create it under the table's Keys. It isn't usable straight away: a system job builds the index first.",
  sections: [
    section(
      "why",
      "Why add one",
      ul(
        "**Stop duplicates**: a second row with the same key value is rejected.",
        "**Integrations**: another system knows its own ID, not the Dataverse GUID. With a key, it can read, update or upsert a row using its own ID.",
        "**Imports**: dataflows and imports can match existing rows by key and update them instead of adding copies. See the [Excel upsert pattern](/patterns/dataverse-dataflow-import-excel-upsert)."
      )
    ),
    section(
      "create",
      "Create a key",
      ol(
        "Open your solution, then the table.",
        "Under **Schema**, select **Keys**, then **New key**.",
        "Give it a display name and pick the column or columns that together must be unique.",
        "Select **Save**. A system job then builds the index. The key isn't active until it finishes."
      )
    ),
    section(
      "limits",
      "Limits",
      table(
        ["Rule", "Detail"],
        ["Column types", "Single line of text, whole number, decimal, date and time, lookup and choice"],
        ["Column security", "Columns with column-level security can't be in a key"],
        ["Size", "Up to 16 columns and 900 bytes per key"],
        ["Number of keys", "Up to 10 per table"],
        ["Virtual tables", "Not supported"]
      ),
      note("If key values contain characters such as `/`, `<`, `>`, `*`, `%`, `&`, `:`, `\\`, `?` or `+`, reading, updating or upserting by key doesn't work, even though uniqueness still does. Use a cleaner column for integration keys.")
    )
  ],
  faqs: [
    { question: "How do I make a Dataverse column unique?", answer: "Create an alternate key on that column. Dataverse then rejects rows that would duplicate the value." },
    { question: "Why can't I use my new alternate key yet?", answer: "Saving the key starts a system job that builds a database index. The key works once that job finishes." }
  ],
  relatedTools: [],
  relatedPatterns: ["dataverse-dataflow-import-excel-upsert"],
  relatedLinks: [
    { href: "/guides/dataverse-dataflows-import-and-sync-data", label: "Import and sync data with dataflows" },
    { href: "/guides/dataverse-create-first-table", label: "Create your first Dataverse table" }
  ],
  sources: [
    learnDoc("power-apps/maker/data-platform/define-alternate-keys-portal", "Define alternate keys using Power Apps"),
    learnDoc("power-apps/developer/data-platform/define-alternate-keys-entity", "Define alternate keys to reference rows")
  ]
};

export const securityRolesGuide: Guide = {
  slug: "dataverse-security-roles-privileges-access-levels",
  title: "Dataverse security roles explained: privileges, access levels and business units",
  shortTitle: "Dataverse security roles explained",
  description: "How Dataverse security works: security roles, the eight table privileges, access levels from User to Organization, business units, teams, and how roles add up. With a plan for your first custom role.",
  eyebrow: "Dataverse how-to",
  keywords: ["Dataverse security roles", "Dataverse privileges", "access levels Dataverse", "business unit Dataverse", "Append Append To", "custom security role"],
  published,
  updated: published,
  quickAnswer: "A security role lists, for each table, which actions a person can take (create, read, write, delete, append, append to, assign and share) and how far each reaches: their own rows, their business unit, their business unit and those below it, or the whole organization. People get roles directly or through teams, and roles add up. Copy a basic role, grant your app's tables, and test as a real user.",
  sections: [
    section(
      "privileges",
      "The eight table privileges",
      table(
        ["Privilege", "Lets someone"],
        ["Create", "Add a row"],
        ["Read", "Open and see a row"],
        ["Write", "Change a row"],
        ["Delete", "Remove a row permanently"],
        ["Append", "Attach this row to another, such as a note to a request"],
        ["Append To", "Let other rows be attached to this one"],
        ["Assign", "Give a row to another owner"],
        ["Share", "Give someone else access to a row, keeping their own"]
      ),
      p("Setting a lookup needs Append on the row you're editing and Append To on the row you're pointing to. Missing those is a common cause of \"you don't have permission\" errors when saving.")
    ),
    section(
      "levels",
      "Access levels",
      table(
        ["Level", "Rows it reaches"],
        ["User", "Rows the person owns, rows shared with them, and rows owned by their teams"],
        ["Business Unit", "All rows in their business unit"],
        ["Parent: Child Business Units", "Their business unit and every business unit below it"],
        ["Organization", "Every row"]
      ),
      p("Organization-owned tables only have Organization or None, because their rows have no owner. That's why [table ownership](/guides/dataverse-table-ownership-user-team-organization) matters.")
    ),
    section(
      "bu",
      "Business units and teams",
      ul(
        "**Business units** group people, often by department or region. Every environment has a root business unit.",
        "**Owner teams** own rows and carry roles. Members get the team's privileges.",
        "**Access teams** share specific rows with a group, without a role. See [owner and access teams](/patterns/dataverse-team-ownership-access-teams).",
        "**Roles add up**: someone with two roles gets everything either role grants."
      )
    ),
    section(
      "plan",
      "Your first custom role",
      ol(
        "Copy the **Basic User** role rather than starting from nothing, so people keep the privileges every app needs.",
        "Add your app's tables, with the narrowest access level that works for each privilege.",
        "Add Append and Append To where people set lookups.",
        "Assign the role to a test user, or a team, and try every screen and flow step as that user.",
        "Put the role in your solution so it moves to test and production with the app."
      ),
      note("Hide sensitive columns with [column security profiles](/patterns/dataverse-column-security-profiles). Hiding a field on a form isn't security.")
    ),
    section(
      "apps",
      "Roles in your apps",
      ul(
        "Model-driven apps are shared by role: see [share a model-driven app](/guides/share-model-driven-app-security-roles).",
        "Canvas apps can show or hide features by role: see [security roles in a canvas app](/guides/power-apps-dataverse-security-roles-canvas-app)."
      )
    )
  ],
  faqs: [
    { question: "Do Dataverse security roles add up?", answer: "Yes. Privileges are cumulative, so a person gets everything granted by every role they have, directly or through their teams." },
    { question: "What does Append To mean in Dataverse?", answer: "It lets other rows be attached to a row. To set a lookup, you need Append on the row you're editing and Append To on the row it points to." },
    { question: "Should I edit the built-in security roles?", answer: "Copy them instead. Changing built-in roles affects every app that relies on them." }
  ],
  relatedTools: [],
  relatedPatterns: ["dataverse-column-security-profiles", "dataverse-team-ownership-access-teams", "check-dataverse-security-role-in-canvas-app"],
  relatedLinks: [
    { href: "/guides/dataverse-table-ownership-user-team-organization", label: "Table ownership" },
    { href: "/guides/share-model-driven-app-security-roles", label: "Share a model-driven app" }
  ],
  sources: [learnDoc("power-platform/admin/security-roles-privileges", "Security roles and privileges for Dataverse")]
};

export const timelineGuide: Guide = {
  slug: "model-driven-timeline-notes-activities",
  title: "Timeline in model-driven apps: notes, activities and posts on a record",
  shortTitle: "Timeline: notes and activities",
  description: "How to add the timeline to a model-driven form so people can see and add notes, tasks, emails, phone calls and appointments on a record, which table settings it needs, and how to tidy what it shows.",
  eyebrow: "Power Apps how-to",
  keywords: ["model-driven timeline", "timeline control", "notes model-driven app", "activities Dataverse", "add timeline to form", "enable activities table"],
  published,
  updated: published,
  quickAnswer: "The timeline shows a record's history in one place: notes, activities such as tasks, emails, phone calls and appointments, and posts. Add the Timeline component to the table's main form in the form designer, choose which record types it shows, then save and publish. The table needs notes (attachments) and activities turned on, or there's nothing to show.",
  sections: [
    section(
      "table",
      "Get the table ready",
      ul(
        "**Enable attachments** in the table's properties so it can have notes and files.",
        "Turn on **Creating a new activity** in the table's advanced options so tasks, emails, phone calls and appointments can be linked to its rows.",
        "Custom tables made without these can usually have them turned on later. Check the table's properties."
      )
    ),
    section(
      "add",
      "Add the timeline to a form",
      ol(
        "Open the table, then **Forms**, then the main form.",
        "In the form designer, select **Components** and drag **Timeline** into a section. A wide section or its own tab works best.",
        "In its properties, choose which record types to show: activities, notes and posts.",
        "Select **Save**, then **Publish**."
      )
    ),
    section(
      "configure",
      "Settings worth changing",
      table(
        ["Setting", "Why"],
        ["Records shown on page", "Fewer records load faster on busy rows"],
        ["Quick entry record type", "Puts the most used type, such as Note, first"],
        ["Filter pane and search bar", "Help people find one item in a long history"],
        ["Activity types", "Hide activity types your team doesn't use, so the add menu stays short"]
      )
    ),
    section(
      "flows",
      "Adding items from flows",
      p("Notes are rows in the **Note** (annotation) table, and tasks are rows in the **Task** table, linked through their Regarding column. A flow can add them with the Dataverse **Add a new row** action. See [Dataverse in Power Automate](/guides/power-automate-dataverse-quick-start).")
    )
  ],
  faqs: [
    { question: "Why is the timeline empty or missing options?", answer: "The table needs attachments (for notes) and activities turned on, and the timeline must be set to show those record types. Save and publish the form after changes." },
    { question: "Can canvas apps show the timeline?", answer: "The timeline is a model-driven component. In a canvas app, show notes and activities with a gallery filtered by the Regarding column." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/model-driven-main-forms-tabs-sections", label: "Design model-driven main forms" },
    { href: "/guides/model-driven-quick-create-quick-view-subgrid", label: "Quick create, quick view and subgrids" }
  ],
  sources: [learnDoc("power-apps/maker/model-driven-apps/set-up-timeline-control", "Set up the timeline control")]
};

export const powerPagesSecurityGuide: Guide = {
  slug: "power-pages-security-model",
  title: "Power Pages security explained: visibility, sign-in, web roles and table permissions",
  shortTitle: "Power Pages security explained",
  description: "How the layers of Power Pages security fit together: site visibility, authentication, contacts and web roles, table permissions for data, page permissions for pages, and the security scan, with a checklist before going live.",
  eyebrow: "Power Pages how-to",
  keywords: ["Power Pages security", "web roles Power Pages", "table permissions Power Pages", "page permissions", "Power Pages site visibility", "Power Pages authentication"],
  published,
  updated: published,
  quickAnswer: "Power Pages security works in layers. Site visibility decides whether the site is private to your organization or public. Sign-in turns visitors into contacts. Web roles group contacts, and every signed-in visitor gets Authenticated Users while visitors who aren't signed in get Anonymous Users. Table permissions, attached to web roles, decide which Dataverse rows lists, forms, Liquid and the Web API can reach. Page permissions protect whole pages.",
  sections: [
    section(
      "layers",
      "The layers",
      table(
        ["Layer", "Controls", "Default"],
        ["Site visibility", "Who can open the site at all", "Private: people in your organization only"],
        ["Authentication", "How visitors sign in and become contacts", "Set per site; see [sign-in setup](/patterns/power-pages-authentication-entra-external-id)"],
        ["Web roles", "Groups of contacts that get access", "Authenticated Users and Anonymous Users"],
        ["Table permissions", "Which rows and actions on Dataverse tables", "No access until you add permissions"],
        ["Page permissions", "Which pages a web role can open", "Pages open to anyone who can see the site"]
      )
    ),
    section(
      "data",
      "Table permissions protect the data",
      p("Lists, forms, Liquid queries and the Web API all check **table permissions**. Each permission names a table, an access type and the privileges (read, create, write, delete, append, append to), and is attached to web roles."),
      table(
        ["Access type", "Rows it allows"],
        ["Global", "All rows in the table"],
        ["Contact", "Rows linked to the signed-in contact"],
        ["Account", "Rows linked to the contact's account"],
        ["Self", "The contact's own contact row"],
        ["Parent", "Rows linked to a row the visitor can reach through another permission"]
      ),
      p("Start narrow: Contact or Account scope for anything personal, Global only for public reference data. The [table permissions pattern](/patterns/power-pages-table-permissions-web-roles) walks through it.")
    ),
    section(
      "pages",
      "Page permissions protect pages",
      p("Page permissions restrict a page, and its child pages, to chosen web roles. They hide the page, not the data: always protect the data with table permissions too. To show parts of a page by role, see [show content by web role](/patterns/power-pages-show-content-by-web-role).")
    ),
    section(
      "checklist",
      "Before you make the site public",
      ol(
        "Review every table permission, especially Global ones and any given to Anonymous Users.",
        "Check that the Web API is turned on only for the tables and columns that need it.",
        "Run the **security scan** in the design studio and fix what it finds.",
        "Test as a visitor who isn't signed in, then as a signed-in contact with no extra roles.",
        "Change site visibility to public. See the [go-live checklist](/patterns/power-pages-go-live-checklist-site-visibility)."
      )
    )
  ],
  faqs: [
    { question: "Why does my Power Pages list show no records?", answer: "Lists only show rows that a table permission allows for the visitor's web roles. Add a table permission for the table and attach it to the right web role." },
    { question: "What's the difference between web roles and table permissions?", answer: "Web roles are groups of visitors. Table permissions say what a web role can do with a Dataverse table. You need both." },
    { question: "Are Power Pages sites public by default?", answer: "No. New sites are private to people in your organization until you change site visibility to public." }
  ],
  relatedTools: [],
  relatedPatterns: ["power-pages-table-permissions-web-roles", "power-pages-show-content-by-web-role", "power-pages-authentication-entra-external-id", "power-pages-go-live-checklist-site-visibility"],
  relatedLinks: [
    { href: "/guides/power-pages-getting-started", label: "Power Pages: getting started" },
    { href: "/guides/power-pages-lists-and-forms", label: "Power Pages lists and forms" }
  ],
  sources: [learnDoc("power-pages/security/power-pages-security", "Power Pages security")]
};

export const adminCenterGuide: Guide = {
  slug: "power-platform-admin-center-tour",
  title: "Power Platform admin center: what each area does, and what replaced the CoE Starter Kit",
  shortTitle: "Power Platform admin center tour",
  description: "A tour of the Power Platform admin center for new admins: Manage, Security, Monitor, Deployment, Licensing and Actions, plus Inventory and Usage, which now cover what the CoE Starter Kit did. The CoE Starter Kit is no longer maintained.",
  eyebrow: "Power Platform how-to",
  keywords: ["Power Platform admin center", "Power Platform inventory", "CoE Starter Kit", "CoE Starter Kit deprecated", "Power Platform admin tour", "Power Platform Monitor"],
  published,
  updated: published,
  quickAnswer: "The Power Platform admin center at admin.powerplatform.microsoft.com is where admins manage environments, security, monitoring, deployments and licences. Inventory lists every app, flow, agent and site in the tenant; Usage shows what's actually used; Monitor shows operational health; Actions gives recommendations. These now cover what the CoE Starter Kit was used for, and Microsoft no longer maintains the CoE Starter Kit.",
  sections: [
    section(
      "areas",
      "The main areas",
      table(
        ["Area", "What you do there"],
        ["Actions", "Read recommendations to improve security, reliability and health, and act on them"],
        ["Manage", "Environments, environment groups, tenant settings, Inventory and Usage"],
        ["Security", "Security features and settings across environments"],
        ["Copilot", "Copilot usage and governance controls"],
        ["Monitor", "Health metrics, logs and alerts for apps, flows and agents"],
        ["Deployment", "Pipelines and deployments across the tenant"],
        ["Licensing", "Licence consumption and environments that need attention"],
        ["Support", "Self-help and support tickets, including for Power BI"]
      ),
      p("Power BI tenant settings stay in the Power BI admin portal.")
    ),
    section(
      "inventory",
      "Inventory and Usage",
      ul(
        "**Inventory** lists agents, apps, flows, Power Pages sites, connectors and environments across the tenant. Filter by owner, connector or region, and export to CSV. New and changed items appear within about 15 minutes.",
        "**Usage** shows the last 28 days: active users for apps, runs for flows and sessions for agents, with the top resources."
      ),
      p("Use Inventory to find what uses a connector before changing a [DLP policy](/patterns/dlp-policy-connector-groups), and to find resources owned by people who are leaving. See [reassign apps and flows](/patterns/reassign-apps-flows-when-maker-leaves).")
    ),
    section(
      "monitor",
      "Monitor and Actions",
      ul(
        "**Monitor** needs tenant-level analytics turned on. Recommendations there also need a [managed environment](/patterns/managed-environments-sharing-limits-weekly-digest). Unused resources don't appear.",
        "**Actions** scans the tenant weekly and lists recommendations. Admins with the Power Apps app in Teams also get a weekly summary card."
      )
    ),
    section(
      "coe",
      "What happened to the CoE Starter Kit",
      p("Microsoft says the CoE Starter Kit is no longer actively maintained: it gets no new features and issues aren't reviewed. It still installs and runs, but Microsoft points admins to the admin center instead."),
      table(
        ["CoE Starter Kit job", "Admin center now"],
        ["Inventory of apps, flows and makers", "Inventory"],
        ["Adoption dashboards", "Usage"],
        ["Health and failing resources", "Monitor"],
        ["Governance findings", "Actions"]
      ),
      p("For automation, Microsoft lists the Power Platform CLI, the Power Platform API, the inventory API and the Power Platform for Admins V2 connector.")
    ),
    section(
      "first",
      "First jobs for a new admin",
      ol(
        "Plan environments: see [environment strategy](/patterns/power-platform-environment-strategy).",
        "Set a tenant-wide [DLP policy](/patterns/dlp-policy-connector-groups).",
        "Bring the [default environment](/patterns/default-environment-governance-routing) under control.",
        "Give admin roles with [least privilege](/patterns/power-platform-admin-roles-least-privilege).",
        "Follow the [admin and ALM learning path](/start/admin)."
      )
    )
  ],
  faqs: [
    { question: "Is the CoE Starter Kit deprecated?", answer: "Microsoft says it's no longer actively maintained: no new features, and issues aren't reviewed. Its main jobs are now in the admin center's Inventory, Usage, Monitor and Actions." },
    { question: "Who can see the Power Platform inventory?", answer: "Admins with a supported Microsoft Entra role, such as Power Platform administrator. Some AI-focused roles see AI resources only." }
  ],
  relatedTools: [],
  relatedPatterns: ["power-platform-environment-strategy", "dlp-policy-connector-groups", "reassign-apps-flows-when-maker-leaves", "power-platform-admin-roles-least-privilege"],
  relatedLinks: [
    { href: "/guides/power-platform-environments-data-policies", label: "Environments and data policies" },
    { href: "/guides/power-platform-licensing-for-makers", label: "Licensing for makers" }
  ],
  sources: [
    learnDoc("power-platform/admin/admin-documentation", "Power Platform admin center"),
    learnDoc("power-platform/admin/power-platform-inventory", "Power Platform inventory"),
    learnDoc("power-platform/admin/monitoring/monitoring-overview", "Monitor in the Power Platform admin center"),
    learnDoc("power-platform/guidance/coe/starter-kit", "Microsoft Power Platform CoE Starter Kit")
  ]
};

export const solutionsExplainedGuide: Guide = {
  slug: "power-platform-solutions-explained",
  title: "Power Platform solutions explained: what they are and how to start using them",
  shortTitle: "Solutions explained",
  description: "A beginner's guide to Power Platform solutions: what goes in one, publishers and prefixes, the default solutions, the preferred solution, managed vs unmanaged, and how a solution moves an app from development to production.",
  eyebrow: "ALM and deployment",
  keywords: ["Power Platform solution", "what is a solution Power Apps", "solution publisher prefix", "default solution", "preferred solution", "solutions for beginners"],
  published,
  updated: published,
  quickAnswer: "A solution is a package of the things you build: apps, flows, tables, agents, choices and more. You build in an unmanaged solution in a development environment, then export it and import it into test and production, usually as managed. Create your own publisher and solution before building anything, and set it as your preferred solution so new work lands there instead of the default solution.",
  sections: [
    section(
      "what",
      "What's in a solution",
      p("Anything that can be added to a solution is a **component**: canvas and model-driven apps, cloud flows, tables and columns, choices, security roles, agents, environment variables, connection references, plug-ins and more. Some components live inside others, such as the forms and views of a table."),
      p("A solution file can be up to 95 MB.")
    ),
    section(
      "publisher",
      "Publisher and prefix",
      p("Every solution has a **publisher**, and the publisher's **prefix** goes in front of every name you create, such as `contoso_request`. Create your own publisher with a meaningful prefix before you build anything: names can't be changed once components exist. See [choose a publisher and prefix](/patterns/solution-publisher-prefix-naming-standard).")
    ),
    section(
      "default",
      "The default solutions and the preferred solution",
      table(
        ["Solution", "What it is"],
        ["Default Solution", "Holds every component in the environment. Useful for finding things, not for building."],
        ["Common Data Service Default Solution", "Where makers' work goes when no other solution is chosen. Fine for learning, not for real apps."],
        ["Preferred solution", "A solution you choose; new components you create outside a solution go there."]
      ),
      p("Set your solution as the preferred solution from the **Solutions** page, so apps and flows you make from elsewhere don't end up in a default solution.")
    ),
    section(
      "managed",
      "Unmanaged and managed",
      ul(
        "**Unmanaged** solutions are for building, in development environments. Export them as unmanaged for source control.",
        "**Managed** solutions are for deploying to test and production. You can't edit their components there, and deleting one removes its components, including data in its custom tables.",
        "You can't import a managed solution into the environment that holds its unmanaged original."
      ),
      p("See [managed vs unmanaged solutions](/guides/power-platform-managed-vs-unmanaged-solutions).")
    ),
    section(
      "move",
      "Moving a solution to production",
      ol(
        "Build in an unmanaged solution in development.",
        "Use [environment variables and connection references](/guides/power-platform-connection-references-environment-variables) for anything that differs between environments.",
        "Run solution checker.",
        "Deploy with [pipelines](/guides/power-platform-pipelines-guide), or export as managed and import into test, then production."
      )
    )
  ],
  faqs: [
    { question: "Do I need a solution to build a Power App?", answer: "No, but you should use one for anything that will be moved, shared with a team, or supported long term. Apps outside solutions can be added to one later." },
    { question: "What is the preferred solution?", answer: "A solution you set as your default. New components you create outside a solution are added to it instead of the Common Data Service Default Solution." },
    { question: "Can I change my solution publisher prefix?", answer: "You can change the publisher's prefix, but components already created keep their names. Choose it before you build." }
  ],
  relatedTools: [],
  relatedPatterns: ["solution-publisher-prefix-naming-standard", "connection-references-for-solution-flows", "solution-checker-quality-gate-pac-cli"],
  relatedLinks: [
    { href: "/guides/power-platform-managed-vs-unmanaged-solutions", label: "Managed vs unmanaged solutions" },
    { href: "/guides/power-automate-solution-aware-cloud-flows", label: "Solution-aware cloud flows" },
    { href: "/start/admin", label: "Admin and ALM learning path" }
  ],
  sources: [
    learnDoc("power-apps/maker/data-platform/solutions-overview", "Solutions overview"),
    learnDoc("power-platform/alm/solution-concepts-alm", "Solution concepts")
  ]
};

export const learningPathGuides: Guide[] = [
  whatIsDataverseGuide,
  createFirstTableGuide,
  choiceColumnsGuide,
  alternateKeysGuide,
  securityRolesGuide,
  timelineGuide,
  powerPagesSecurityGuide,
  adminCenterGuide,
  solutionsExplainedGuide
];
