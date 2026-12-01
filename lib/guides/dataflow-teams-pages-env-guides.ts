import { learnDoc, note, ol, p, section, table, ul, type Guide } from "./types";

// Checked on 2026-12-01 against the Power Apps docs (Create and use dataflows), the Power Query docs (Field
// mapping considerations for standard dataflows, Sync Excel data with Dataverse), the Dataverse for Teams docs
// and deprecation notice, the Power Pages docs (Add list, Lists overview, Add a form) and the Power Platform
// admin docs (Environments overview, Data policies, Connector classification).

const published = "2026-12-01";

export const dataflowsGuide: Guide = {
  slug: "dataverse-dataflows-import-and-sync-data",
  title: "Import and sync data into Dataverse with dataflows",
  shortTitle: "Dataflows into Dataverse",
  description: "Use a Power Apps dataflow to load Excel, SharePoint, SQL or other data into Dataverse tables on a schedule. Shape it with Power Query, set an alternate key so refreshes update rows instead of duplicating them, and decide whether to delete rows that disappear from the source.",
  eyebrow: "Dataverse how-to",
  keywords: [
    "Power Apps dataflow Dataverse",
    "dataflow alternate key upsert",
    "dataflow duplicates Dataverse",
    "Delete rows that no longer exist in the query output",
    "import Excel into Dataverse on a schedule",
    "standard dataflow refresh schedule"
  ],
  published,
  updated: published,
  quickAnswer: "In Power Apps, open Dataflows > New dataflow, pick a source, and shape the data in Power Query. On the Map tables step, load to a new or existing table and choose an alternate key: with a key, each refresh updates matching rows, and without one, every refresh adds the rows again. Set a refresh schedule, then publish. Turn on Delete rows that no longer exist in the query output only if Dataverse should mirror the source.",
  sections: [
    section(
      "when",
      "When a dataflow is the right tool",
      table(
        ["Need", "Use"],
        ["Bring in thousands of rows from Excel, SQL, SharePoint or a file on a schedule", "A dataflow"],
        ["React to one record as it changes", "A Power Automate flow"],
        ["A one-off import of a spreadsheet", "Import from Excel or a one-time dataflow"],
        ["Show external data without copying it", "A [virtual table](/guides/dataverse-virtual-tables-sharepoint-sql)"]
      ),
      p("Dataflows are built on Power Query, so cleanup steps like splitting columns, merging queries and changing types work the same way they do in Excel and Power BI.")
    ),
    section(
      "create",
      "Create the dataflow",
      ol(
        "In Power Apps, check you're in the right environment, then select **Dataflows** > **New dataflow**.",
        "Name it and select **Create**. Leave **Analytical entities only** off to load into Dataverse.",
        "Choose a data source and sign in to it.",
        "Pick the tables, sheets or lists, then shape the data in the Power Query editor.",
        "On **Map tables**, choose to load to a new table or an existing one, and map the columns.",
        "Choose how to refresh: manually, or **Refresh automatically** on a schedule, then **Publish**."
      ),
      note("Only the person who created a dataflow owns and can edit it. Creating dataflows isn't available with the Power Apps Developer Plan.")
    ),
    section(
      "key",
      "Set a key so refreshes don't duplicate rows",
      p("A key column is unique for each row and stays the same between refreshes, such as an employee number or a product SKU. With a key, the dataflow upserts: it updates matching rows and creates the rest. Without one, it creates new rows on every refresh, even when they already exist."),
      ul(
        "Set the key in the **Alternate Key** field when you map the table. The primary name column is only a display value and can repeat.",
        "If no single column is unique, use a composite key, such as order number plus line number.",
        "When combining several Excel files, add an index column and use it with **Source.Name** as a composite key.",
        "A table's own GUID primary key can only be mapped with **Load to existing table**, and only from valid GUID text."
      )
    ),
    section(
      "delete",
      "Delete rows that are gone from the source",
      p("**Delete rows that no longer exist in the query output** compares Dataverse with the source using the alternate key and removes rows the source no longer has."),
      ul(
        "It needs an alternate key and slows the refresh, because every row has to be compared.",
        "If any row fails to load, the delete step for that table is skipped for that refresh. Inserts and updates that succeeded stay.",
        "Leave it off if people also add rows directly in Dataverse. Those rows aren't in the source, so they'd be deleted."
      )
    ),
    section(
      "schedule",
      "Refresh schedule and troubleshooting",
      table(
        ["Option", "Details"],
        ["Frequency-based", "Every so many 30-minute steps, from a start date and time in UTC"],
        ["Specific days and times", "Daily or weekly, at set times, in a time zone you choose"]
      ),
      ul(
        "**SharePoint source:** use the site's root address, not a folder or file link.",
        "**Rows fail with duplicate key errors:** the source has repeated key values, or two loads compete. Clean the key in Power Query.",
        "**Line breaks vanish in multi-line text:** dataflows remove them when mapping. Use `<br>` if you need them.",
        "**Customer or other polymorphic lookups don't show in mapping:** they aren't supported as targets."
      ),
      p("Check the refresh history from the dataflow's menu to see whether each refresh succeeded and to download its details.")
    )
  ],
  faqs: [
    {
      question: "Why does my dataflow create duplicate rows in Dataverse?",
      answer: "No alternate key is set in the table mapping. Without a key the dataflow creates new rows on every refresh. Set a unique column, or a composite of columns, as the alternate key so refreshes update existing rows."
    },
    {
      question: "Can a dataflow delete rows from Dataverse?",
      answer: "Yes. Turn on Delete rows that no longer exist in the query output. It uses the alternate key to find rows the source no longer has. It slows the refresh, and the delete step is skipped for any refresh where a row fails to load."
    },
    {
      question: "Who can edit a dataflow?",
      answer: "Only its owner, the person who created it. Plan for that when a maker leaves, and keep important dataflows owned by a shared or service account."
    }
  ],
  relatedTools: [],
  relatedPatterns: ["dataverse-dataflow-import-excel-upsert"],
  relatedLinks: [
    { href: "/guides/dataverse-virtual-tables-sharepoint-sql", label: "Dataverse virtual tables" },
    { href: "/guides/power-automate-dataverse-quick-start", label: "Dataverse in Power Automate" }
  ],
  sources: [
    learnDoc("power-apps/maker/data-platform/create-and-use-dataflows", "Create and use dataflows in Power Apps"),
    learnDoc("power-query/dataflows/get-best-of-standard-dataflows", "Field mapping considerations for standard dataflows"),
    learnDoc("power-query/dataflows/sync-excel-cds-dataflow", "Sync your Excel data source with Dataverse using a dataflow")
  ]
};

export const teamsDataverseGuide: Guide = {
  slug: "dataverse-for-teams-vs-dataverse-upgrade",
  title: "Dataverse for Teams vs Dataverse: the differences and the 2027 deprecation",
  shortTitle: "Dataverse for Teams vs Dataverse",
  description: "Dataverse for Teams environments are deprecated. See what Dataverse for Teams lacks compared with Dataverse, the dates for suspension and decommissioning, what an upgrade changes, and what makers should do now.",
  eyebrow: "Dataverse how-to",
  keywords: [
    "Dataverse for Teams vs Dataverse",
    "Dataverse for Teams deprecated",
    "upgrade Dataverse for Teams environment",
    "Dataverse for Teams limits 2 GB",
    "Dataverse for Teams decommission 2027",
    "move Teams app to Dataverse"
  ],
  published,
  updated: published,
  quickAnswer: "Dataverse for Teams is a smaller version of Dataverse that came free with Teams: one environment per team, up to 2 GB, canvas apps only, and no plug-ins, API access or auditing. It's deprecated. No new Dataverse for Teams environments can be created from November 15, 2026. Environments that aren't upgraded are suspended on September 15, 2027 and decommissioned on October 30, 2027. Ask your admin to upgrade any you still use, and build new apps in a full Dataverse environment.",
  sections: [
    section(
      "timeline",
      "The deprecation timeline",
      table(
        ["Date", "What happens"],
        ["November 15, 2026", "You can't create new Dataverse for Teams environments, including by building a first app or agent in a team"],
        ["September 15, 2027", "Environments that weren't upgraded are suspended. Their apps, flows, agents and data stop working"],
        ["October 30, 2027", "Environments that weren't upgraded are decommissioned"]
      ),
      p("Teams, channels, chats, files and SharePoint sites aren't affected. Neither are apps built in regular Dataverse environments and added to Teams.")
    ),
    section(
      "compare",
      "What Dataverse for Teams doesn't have",
      table(
        ["Feature", "Dataverse for Teams", "Dataverse"],
        ["Environments", "One per team", "Unlimited"],
        ["Size", "1 million rows or 2 GB", "Based on tenant capacity"],
        ["Model-driven apps", "No", "Yes"],
        ["API access, plug-ins, code components", "No", "Yes"],
        ["Auditing and activity logging", "No", "Yes"],
        ["Field-level and hierarchical security", "No", "Yes"],
        ["Business units", "One", "Unlimited"],
        ["Webhooks, Service Bus, Event Hubs", "No", "Yes"],
        ["Dataverse search and mobile offline", "No", "Yes"],
        ["Security roles", "Team owners, members and guests", "Standard and custom roles"]
      ),
      p("Dataverse for Teams also doesn't support custom connectors, desktop flows or AI Builder.")
    ),
    section(
      "upgrade",
      "What an upgrade changes",
      ul(
        "A tenant admin upgrades the environment in the Power Platform admin center.",
        "The tenant needs at least as much free Dataverse capacity as the environment uses. Afterward it counts toward tenant capacity.",
        "Apps, flows and agents need Power Apps, Power Automate or Copilot Studio licenses.",
        "Apps keep working in Teams and can also run outside it.",
        "Makers edit apps and flows in Power Apps and Power Automate instead of the Teams Power Apps app.",
        "The environment's lifecycle is no longer tied to the team. Deleting the team doesn't delete it.",
        "Team owners get the System Administrator role in the environment."
      ),
      p("The alternative is to export the apps, flows and tables as a solution and import them into an existing Dataverse environment.")
    ),
    section(
      "makers",
      "What makers should do now",
      ol(
        "List the Teams apps, flows and agents you built and decide which are still used.",
        "Tell your admin which environments to keep. Admins can find them in **Manage** > **Environments**, filtered to type **Microsoft Teams**, and check **Last activity**.",
        "Check licenses with your admin, since users will need them after the upgrade.",
        "Build anything new in a Dataverse environment, then add the app to Teams."
      ),
      note("Environments you don't need require no action. They're removed on October 30, 2027 along with their data, so export anything you want to keep.")
    )
  ],
  faqs: [
    {
      question: "Is Dataverse for Teams being retired?",
      answer: "Yes. New Dataverse for Teams environments can't be created from November 15, 2026. Environments that aren't upgraded to Dataverse are suspended on September 15, 2027 and decommissioned on October 30, 2027."
    },
    {
      question: "How do I keep my Teams app after the deprecation?",
      answer: "Ask a tenant admin to upgrade the Dataverse for Teams environment to Dataverse in the Power Platform admin center before October 30, 2027. Or export the app, flows and tables as a solution and import them into another Dataverse environment."
    },
    {
      question: "Do users need licenses after the upgrade?",
      answer: "Yes. After the upgrade, apps, flows and agents in the environment need Power Apps, Power Automate or Copilot Studio licenses."
    },
    {
      question: "What's the storage limit of Dataverse for Teams?",
      answer: "1 million rows or 2 GB per environment. When it's full, existing apps keep working but people can't create or install new apps until the environment is upgraded."
    }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/power-platform-environments-data-policies", label: "Environments and data policies for makers" },
    { href: "/guides/power-platform-managed-vs-unmanaged-solutions", label: "Managed vs unmanaged solutions" }
  ],
  sources: [
    learnDoc("power-platform/important-changes-coming#deprecation-of-microsoft-dataverse-for-teams-environments", "Deprecation of Microsoft Dataverse for Teams environments"),
    learnDoc("power-apps/teams/data-platform-compare", "How are Dataverse for Teams and Dataverse different?"),
    learnDoc("power-platform/admin/about-teams-environment", "About the Dataverse for Teams environment")
  ]
};

export const pagesListsFormsGuide: Guide = {
  slug: "power-pages-lists-and-forms",
  title: "Power Pages lists and forms: show and collect Dataverse data on a site",
  shortTitle: "Power Pages lists and forms",
  description: "Add a list that shows Dataverse records and a form that creates or edits them on a Power Pages site. Pick views and forms, set list actions, required fields and validation, attachments and CAPTCHA, and set up the table permissions that make the data appear.",
  eyebrow: "Power Pages how-to",
  keywords: [
    "Power Pages list",
    "Power Pages form",
    "Power Pages list not showing data",
    "Power Pages edit record form",
    "Power Pages form validation regex",
    "Power Pages list actions view details"
  ],
  published,
  updated: published,
  quickAnswer: "In the design studio's Pages workspace, select a section, then the List or Form component. A list shows a Dataverse view of a table, with actions to create, view, edit, delete or download records. A form uses a Dataverse form, and can create a record, edit one or show it read-only. Neither shows any data until a table permission linked to a web role allows it.",
  sections: [
    section(
      "list",
      "Add a list",
      ol(
        "In the design studio, open **Pages** and select the page and section.",
        "Select the **List** component and choose **Create new list**.",
        "On **Set up**, choose the table, one or more Dataverse views, and name the list.",
        "On **Actions**, turn on what people can do: create, view details, edit, delete or download.",
        "On **More options**, turn on search if you want it."
      ),
      p("New sites use the modern list, with infinite scroll, inline filters and styling options. Turn off **Modern list** to use the classic list with paging. With more than one view, people get a dropdown to switch between them."),
      p("Change which columns show by editing the view in the **Data** workspace.")
    ),
    section(
      "form",
      "Add a form",
      ol(
        "In the section, select the **Form** component and choose **Create new form**.",
        "Choose the table and one of its Dataverse forms, and name your copy.",
        "Under **Data**, pick create a new record, update an existing record, or read-only.",
        "Under **On submit**, show a success message or redirect to a page or URL.",
        "Turn on **CAPTCHA** for anonymous users, signed-in users or both.",
        "Turn on **Attachments** if people need to upload files, and choose Notes or Azure Blob Storage."
      ),
      note("Deleting a field from the form on the page also deletes it from the Dataverse form it came from.")
    ),
    section(
      "validation",
      "Required fields and validation",
      p("Select a field on the canvas, then **Edit field**. You can:"),
      ul(
        "Change the label and add a description above or below the field.",
        "Mark it required and write the message people see when it's empty.",
        "Pick a built-in validation for the data type, or use **Regex** for your own pattern."
      ),
      p("For rules a setting can't express, such as one field depending on another, add JavaScript to the page or form.")
    ),
    section(
      "connect",
      "Connect a list to a details or edit form",
      ol(
        "Create a page with a form set to **update an existing record** or read-only.",
        "In the list's **Actions**, turn on **View details** or **Edit record** and choose that page.",
        "The list passes the record ID in the query string, and the form opens that record."
      ),
      p("Use the same approach for a create page: turn on **Create a new record** and point it at a page with a create form.")
    ),
    section(
      "permissions",
      "Why the list is empty: table permissions",
      p("Lists and forms show no records until a table permission allows it. In the **Security** workspace:"),
      ul(
        "Create a table permission for the table with the access type you need: Global, Contact, Account, Self or Parent.",
        "Tick the privileges: Read for lists, Create for new-record forms, Write for edit forms, Delete for delete actions, Append and Append to for lookups.",
        "Add the web roles that should get it, such as Authenticated Users."
      ),
      note("Global read for Anonymous Users makes every row in the table public. Use Contact or Account access for anything personal.")
    )
  ],
  faqs: [
    {
      question: "Why doesn't my Power Pages list show any records?",
      answer: "The table has no table permission for the visitor's web role, or the permission lacks Read. Add a table permission with Read, the right access type, and the web role, such as Authenticated Users."
    },
    {
      question: "How do I make a Power Pages form edit an existing record?",
      answer: "Set the form's Data option to update an existing record, put it on its own page, and point a list's Edit record or View details action at that page. The list passes the record's ID to the form."
    },
    {
      question: "Can I validate a field with a regular expression in Power Pages?",
      answer: "Yes. Select the field in the design studio, choose Edit field, and add a validation rule with the Regex option. You can also mark the field required and set its error message there."
    },
    {
      question: "Where are form attachments stored?",
      answer: "Either as notes in Dataverse or in Azure Blob Storage. You choose the storage when you turn on attachments for the form."
    }
  ],
  relatedTools: [],
  relatedPatterns: ["power-pages-list-filter-search-actions", "power-pages-table-permissions-web-roles", "power-pages-basic-form-javascript-validation", "power-pages-prefill-form-fields"],
  relatedLinks: [
    { href: "/guides/power-pages-getting-started", label: "Get started with Power Pages" },
    { href: "/errors/table-permissions-should-be-enabled-for-this-record-power-pages", label: "Error: table permissions should be enabled for this record" }
  ],
  sources: [
    learnDoc("power-pages/getting-started/add-list", "Add list"),
    learnDoc("power-pages/configure/lists", "Lists overview"),
    learnDoc("power-pages/getting-started/add-form", "Add a form"),
    learnDoc("power-pages/security/table-permissions", "Table permissions")
  ]
};

export const environmentsGuide: Guide = {
  slug: "power-platform-environments-data-policies",
  title: "Power Platform environments and data policies: what makers need to know",
  shortTitle: "Environments and data policies",
  description: "Which environment to build in, what the default, developer, sandbox and production types are for, and how data policies sort connectors into Business, Non-Business and Blocked groups. Why an app or flow suddenly stops, and what to ask your admin for.",
  eyebrow: "Power Platform how-to",
  keywords: [
    "Power Platform environment types",
    "default environment Power Apps",
    "Power Platform data policy DLP",
    "Business Non-Business connectors",
    "flow suspended data policy",
    "which environment should I build in"
  ],
  published,
  updated: published,
  quickAnswer: "An environment is a container for apps, flows, agents, connections and at most one Dataverse database, and apps can only use resources in their own environment. The default environment is shared by everyone and meant for personal productivity. Build team or business apps in a sandbox for development and move them to production. Data policies put connectors in Business, Non-Business or Blocked groups: an app or flow can't mix connectors from different groups, and blocked connectors can't be used at all.",
  sections: [
    section(
      "types",
      "Environment types",
      table(
        ["Type", "Use it for"],
        ["Default", "Personal productivity and trying things out. Everyone with a license is a maker here. No backup guarantees"],
        ["Developer", "Your own building space, for the owner only"],
        ["Sandbox", "Development and testing. Can be copied and reset"],
        ["Production", "Apps and flows the business depends on"],
        ["Trial", "Short tests. Expires after 30 days"]
      ),
      note("Dataverse for Teams and unmanaged developer environments are deprecated. See [Dataverse for Teams vs Dataverse](/guides/dataverse-for-teams-vs-dataverse-upgrade) for the dates.")
    ),
    section(
      "where",
      "Which environment to build in",
      ul(
        "**A tool just for you:** the default environment or your developer environment.",
        "**Something a team will rely on:** a development sandbox, inside a solution, then deploy to test and production.",
        "**Anything with sensitive data:** an environment your admin has set up with the right security group and data policy."
      ),
      p("Check the environment switcher in the top right of Power Apps or Power Automate before you build. Moving an app between environments later means exporting it, ideally in a solution."),
      p("Environment roles aren't data access. Environment Maker lets you create apps and flows, but you still need a security role in the Dataverse database to read or write its tables.")
    ),
    section(
      "policies",
      "How data policies work",
      table(
        ["Group", "What it means"],
        ["Business", "Connectors for business data. They can be used together"],
        ["Non-Business", "Connectors for personal data. They can be used together, but not with Business ones"],
        ["Blocked", "Can't be used in apps or flows at all"]
      ),
      ul(
        "When a policy is created, every connector starts in Non-Business until the admin moves it.",
        "Some connectors can't be blocked, such as SharePoint, Teams, Outlook, OneDrive, Dataverse and Approvals. Admins can still put them in Business or Non-Business.",
        "A policy can apply to all environments, to some, or to all except some. Several policies can apply to one environment."
      )
    ),
    section(
      "symptoms",
      "When a policy blocks you",
      table(
        ["What you see", "What it means"],
        ["You can't save an app or flow", "It uses a blocked connector, or mixes Business and Non-Business connectors"],
        ["A flow is suspended", "A policy changed after it was built and the flow now breaks it"],
        ["A connection shows as disabled", "Its connector was blocked"],
        ["Runs start failing with no change from you", "A policy change reached the environment"]
      ),
      p("Policy changes take time to reach every environment, so a flow can break some time after the admin saved the change."),
      p("See [app not compliant with data loss prevention policies](/errors/app-not-compliant-data-loss-prevention-policies) for that error message.")
    ),
    section(
      "ask",
      "What to ask your admin for",
      ul(
        "A developer environment or a sandbox for your project, instead of building in default.",
        "Which policy applies to the environment, and which group each connector you need is in.",
        "Moving a connector to Business, with the reason and the data involved.",
        "A security role in the environment's Dataverse database."
      )
    )
  ],
  faqs: [
    {
      question: "Should I build apps in the default environment?",
      answer: "Only personal or experimental ones. The default environment is shared by every licensed user, has no backup guarantees, and isn't meant for production workloads. Build team apps in a sandbox and deploy them to production."
    },
    {
      question: "Why can't I use SharePoint and Gmail in the same flow?",
      answer: "A data policy puts them in different groups, usually SharePoint in Business and Gmail in Non-Business. Connectors in different groups can't be used together in one app or flow."
    },
    {
      question: "Why was my flow suspended?",
      answer: "A data policy changed and the flow now uses a blocked connector or mixes groups. Ask your admin which policy applies and whether the connector can be reclassified, or change the flow to use allowed connectors."
    },
    {
      question: "Does the Environment Maker role give me access to Dataverse data?",
      answer: "No. Environment roles control creating resources. Access to the environment's Dataverse database needs a security role there, assigned separately."
    }
  ],
  relatedTools: ["deployment-settings-generator", "solution-layering-checklist-generator"],
  relatedPatterns: ["dlp-policy-connector-groups", "power-platform-environment-strategy"],
  relatedLinks: [
    { href: "/guides/power-platform-pipelines-guide", label: "Deploy with Power Platform pipelines" },
    { href: "/guides/power-platform-connection-references-environment-variables", label: "Connection references and environment variables" }
  ],
  sources: [
    learnDoc("power-platform/admin/environments-overview", "Power Platform environments overview"),
    learnDoc("power-platform/admin/wp-data-loss-prevention", "Data policies"),
    learnDoc("power-platform/admin/dlp-connector-classification", "Connector classification")
  ]
};
