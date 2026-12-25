import { code, learnDoc, note, ol, p, section, table, ul, type Guide } from "./types";

// Checked on 2026-12-25 against Microsoft Learn and the SupportArticles-docs repository:
// - "Restore deleted Microsoft Dataverse table records (preview)" (power-platform/admin/restore-deleted-table-records,
//   updated 2026-10-29): Keep deleted Dataverse records, 1 to 90 days, 30 minutes to configure, system administrator
//   restores, unsupported tables, cascade order, storage counts toward capacity.
// - "Restore deleted records" (power-apps/developer/data-platform/restore-deleted-records): datasource bin, Restore
//   message, restore errors, RecycleBinConfig, CleanupIntervalInDays maximum 30, custom cascade logic.
// - "Export data to Excel", "Export to an Excel static worksheet" (100,000 rows at a time), "Import data" (file types,
//   8 MB and 32 MB, wizard labels, My Imports, Export Error Rows, 1 MB parallel rule), "Import or export data from
//   Dataverse" (maker portal import, 12 minute export limit), "Analyze and share your data with Excel templates",
//   support article "Refresh All doesn't work after exporting app data to a dynamic worksheet".
// - "Send in-app notifications within model-driven apps" (clientapi/send-in-app-notifications), "In-app notifications
//   in model-driven apps" (user/notifications), appnotification table reference, "XSendAppNotification and related
//   action functions (preview)".
// - "Advanced find in model-driven apps", "Create and manage personal views on a grid page", "Filter and search
//   data in a grid" (user/grid-filters), "Share rows with a user or team".
// - "Add users to an environment", "Create users" (categories not added automatically, licence rules, security group
//   rules), "Control user access to environments with security groups", "Assign a security role to a user",
//   Power Platform for Admins connector (Force Sync user), support articles "Troubleshoot user access problems for
//   different environments" (updated 2026-03-30) and "Troubleshoot missing environments".

const published = "2026-12-25";

const g = (slug: string, label: string) => `[${label}](/guides/${slug})`;
const pat = (slug: string, label: string) => `[${label}](/patterns/${slug})`;
const err = (slug: string, label: string) => `[${label}](/errors/${slug})`;

/* ---------------------------------------------------------------- 1. Recycle bin */

const restoreAdminDoc = learnDoc("power-platform/admin/restore-deleted-table-records", "Restore deleted Microsoft Dataverse table records (preview)");
const restoreDevDoc = learnDoc("power-apps/developer/data-platform/restore-deleted-records", "Restore deleted records (developer guide)");
const recycleConfigDoc = learnDoc("power-apps/developer/data-platform/reference/entities/recyclebinconfig", "RecycleBinConfig table reference");

export const dataverseRecycleBinGuide: Guide = {
  slug: "dataverse-restore-deleted-records-recycle-bin",
  title: "Restore deleted Dataverse rows: turn on the recycle bin, set retention and restore",
  shortTitle: "Restore deleted Dataverse rows",
  description: "How the Dataverse deleted records setting (the recycle bin) works: turning it on per environment, choosing how many days to keep rows, who can restore, the order for cascade-deleted rows, the tables it doesn't cover, and the errors a restore can hit.",
  eyebrow: "Dataverse how-to",
  keywords: [
    "Dataverse recycle bin",
    "restore deleted records Dataverse",
    "Keep deleted Dataverse records",
    "undo delete model-driven app",
    "Dataverse deleted records view",
    "restore deleted account Dynamics 365",
    "RecycleBinConfig",
    "Restore message Dataverse"
  ],
  published,
  updated: published,
  quickAnswer: "An admin turns it on per environment in the Power Platform admin center: open the environment, Settings > Product > Features, select Keep deleted Dataverse records and enter how many days to keep them (1 to 90). Allow 30 minutes for it to configure. From then on, deleted rows appear under Settings > Data management > Deleted Records, where a system administrator selects them and chooses Restore. Rows deleted before you turned it on can't be brought back, and the feature is still in preview.",
  sections: [
    section(
      "what",
      "What the deleted records setting does",
      p("Normally a delete in Dataverse is final. With the **deleted records** setting on, Dataverse keeps a copy of each deleted row for a number of days you choose. During that time an administrator can put the row back, with its original ID and column values, as if it had never gone."),
      ul(
        "It works per environment. Each environment has its own on/off switch and retention period.",
        "It only covers deletes. If someone overwrites a column with the wrong value, the recycle bin can't help; use auditing for that.",
        "It restores rows, not whole tables or environments. For those, restore an environment backup.",
        "Kept rows still use Dataverse storage and count toward your capacity until they're removed for good.",
        "Microsoft labels the feature **preview**. Its documentation says that when it becomes generally available it will be on for most tables."
      ),
      note("Only deletes made **after** the setting is working can be restored. Turn it on before you need it, especially in production.")
    ),
    section(
      "turn-on",
      "Turn it on",
      p("You need to be a Dynamics 365 admin or a Power Platform admin."),
      ol(
        "Sign in to the Power Platform admin center.",
        "Select **Manage** > **Environments**, then open the environment.",
        "Select **Settings** > **Product** > **Features**.",
        "Scroll to **Deleted records** and select **Keep deleted Dataverse records**.",
        "In **Keep deleted records (days)**, enter a number from 1 to 90.",
        "Select **Save**, then allow about 30 minutes for the system to configure it."
      ),
      p("Behind the scenes, this starts a system job named **Enable keeping deleted data for Organization**. You can check it under **Settings** > **Audit and logs** > **System jobs**. A successful job disappears from the list. If it shows **Waiting** or **In Progress**, wait and refresh. If it shows **Failed**, or if 30 minutes have passed and nothing appears under Deleted Records, Microsoft asks you to contact support."),
      note("Microsoft's admin page allows 1 to 90 days. The developer page still says the per-table override in the API can be at most 30 days, so use the admin center setting for the environment-wide value.")
    ),
    section(
      "restore",
      "Find and restore a deleted row",
      p("Restoring needs the **System Administrator** security role. There are two places to do it:"),
      table(
        ["Where", "Path"],
        ["Power Platform admin center", "**Manage** > **Environments** > your environment > **Settings** > **Data management** > **Deleted Records**"],
        ["Inside the environment", "The **Power Platform Environment Settings** app (or **Settings** > **Advanced Settings**), then **System** > **Data management** > **Deleted Records**"]
      ),
      ol(
        "Open the Deleted Records view. It lists deleted rows from every supported table.",
        "Filter or sort to find the rows you want.",
        "Select one or more rows and choose **Restore** on the command bar.",
        "Select **OK** to confirm."
      ),
      p("The restored row keeps its original primary key, so lookups and links that pointed at it work again once it's back. To free storage early, **Delete all records** in the same area removes everything that's being kept, permanently.")
    ),
    section(
      "cascade",
      "Cascade deletes and related rows",
      p("When you delete a parent row, Dataverse may also delete or unlink child rows, depending on the relationship's delete behavior. See " + g("dataverse-table-relationships-lookups-cascade", "relationships, lookups and cascade behavior") + " for how each behavior works."),
      table(
        ["Delete behavior", "What a restore does"],
        ["Cascade All (children deleted too)", "Restore the parent first, then the children, in the order they were deleted. Cascade-deleted rows can't be restored on their own"],
        ["Remove Link (lookups cleared)", "Dataverse handles it for you"],
        ["Restrict (delete blocked while children exist)", "Nothing to undo"],
        ["Your own logic, such as a plug-in or flow that deletes some children", "Dataverse doesn't know about it. Register a plug-in on the Restore message, or a flow on the When an action is performed trigger, that reverses your logic"]
      ),
      p("A Restore plug-in has to create related rows in **PostOperation**: the restored row doesn't exist yet in PreOperation. Microsoft notes that Restore's inputs and outputs are similar to Create's, so a Create plug-in can often be adapted. " + g("dataverse-business-events-when-an-action-is-performed", "When an action is performed") + " explains the flow trigger.")
    ),
    section(
      "not-covered",
      "Tables it doesn't cover",
      ul(
        "Virtual tables.",
        "Elastic tables.",
        "Tables that store solution components, such as solutions, plug-ins and workflows.",
        "Tables with more than 600 columns (attributes).",
        "A set of system tables that Microsoft lists on the admin page. The list is dated October 2026 and includes tables such as users."
      ),
      p("To check whether a table is enabled, a developer can query the RecycleBinConfig table: an enabled table has an active row with `isreadyforrecyclebin` set to true."),
      code(`<fetch>
  <entity name="recyclebinconfig">
    <filter type="and">
      <condition attribute="statecode" operator="eq" value="0" />
      <condition attribute="isreadyforrecyclebin" operator="eq" value="1" />
    </filter>
    <link-entity name="entity" from="entityid" to="extensionofrecordid"
                 link-type="inner" alias="entity">
      <attribute name="logicalname" />
      <order attribute="logicalname" />
    </link-entity>
  </entity>
</fetch>`, "FetchXML: tables with deleted records turned on"),
      p("To count a table's columns, query its metadata through the Web API:"),
      code(`GET [Organization URI]/api/data/v9.0/EntityDefinitions(LogicalName='account')/Attributes?$count=true`, "Web API")
    ),
    section(
      "code",
      "Restore from code",
      p("Developers can read deleted rows by setting the query's data source to `bin`, then put a row back with the **Restore** message. Restore takes a full row as its target, so you can change column values as you restore. It only works by primary key; alternate keys aren't supported."),
      code(`<fetch top="3" datasource="bin">
  <entity name="account">
    <attribute name="name" />
  </entity>
</fetch>`, "FetchXML: read deleted accounts")
    ),
    section(
      "errors",
      "When a restore fails",
      table(
        ["Problem", "Fix"],
        ["A related row that the restored row points to is still deleted", "Restore the related row first"],
        ["Someone created a new row with the same primary key", "Delete the new row, then restore"],
        ["A new row has the same alternate key values", "Delete or change the conflicting row, then restore"],
        ["A choice option the row used was removed", "Add the option back. See " + err("picklist-value-not-valid-before-restoring-record-dataverse", "Picklist value not valid before restoring record")]
      ),
      p("Microsoft's advice for choices: before you delete an option, check that no rows, including deleted rows still kept in the recycle bin, use it.")
    )
  ],
  faqs: [
    { question: "Does Dataverse have a recycle bin?", answer: "Yes, as a preview setting called Keep deleted Dataverse records. An admin turns it on per environment in the Power Platform admin center, under Settings > Product > Features, and chooses how many days to keep deleted rows." },
    { question: "How long are deleted Dataverse rows kept?", answer: "For the number of days the admin enters in Keep deleted records (days), from 1 to 90. After that they're removed permanently." },
    { question: "Can I restore rows deleted before I turned it on?", answer: "No. Only rows deleted after the setting finished configuring can be restored." },
    { question: "Who can restore deleted rows?", answer: "A user with the System Administrator security role, from Deleted Records in the admin center or in the Power Platform Environment Settings app." },
    { question: "Do deleted rows still use storage?", answer: "Yes. They count toward your Dataverse storage until the retention period ends or an admin selects Delete all records." },
    { question: "Can I restore a whole table or environment?", answer: "No. The setting only restores rows. To recover more than that, restore an environment backup." }
  ],
  relatedTools: [],
  relatedPatterns: ["dataverse-bulk-delete-jobs"],
  relatedLinks: [
    { href: "/guides/dataverse-capacity-storage-overage", label: "Dataverse capacity and storage" },
    { href: "/guides/dataverse-long-term-data-retention", label: "Long-term data retention" },
    { href: "/guides/dataverse-guides-by-task", label: "Dataverse guides by task" }
  ],
  sources: [restoreAdminDoc, restoreDevDoc, recycleConfigDoc]
};

/* ---------------------------------------------------------------- 2. Excel export / import */

const exportDoc = learnDoc("power-apps/user/export-data-excel", "Export data to Excel");
const staticDoc = learnDoc("power-apps/user/export-excel-static-worksheet", "Export to an Excel static worksheet");
const importDoc = learnDoc("power-apps/user/import-data", "Import data");
const makerImportDoc = learnDoc("power-apps/maker/data-platform/data-platform-import-export", "Import or export data from Dataverse");
const excelTemplatesDoc = learnDoc("power-platform/admin/analyze-your-data-with-excel-templates", "Analyze and share your data with Excel templates");
const refreshAllDoc = learnDoc("troubleshoot/power-platform/power-apps/create-and-use-apps/export-dynamic-worksheet-refresh-all", "Refresh All doesn't work after exporting app data to a dynamic worksheet");

export const modelDrivenExcelGuide: Guide = {
  slug: "model-driven-export-import-excel-templates",
  title: "Export to Excel, import from Excel and Excel templates in model-driven apps",
  shortTitle: "Excel export, import and templates",
  description: "Which Export to Excel option to pick in a model-driven app, the 100,000-row limit, how the import wizard maps columns and where to find failed rows, the file size limits, and how Excel templates work.",
  eyebrow: "Power Apps how-to",
  keywords: [
    "model-driven app export to Excel",
    "Export to Excel 100000 rows",
    "import from Excel model-driven app",
    "Dataverse import wizard",
    "My Imports failures",
    "Export Error Rows",
    "Excel templates Dynamics 365",
    "Download Template for import"
  ],
  published,
  updated: published,
  quickAnswer: "On a view, Export to Excel gives a static worksheet (a snapshot of up to 100,000 rows at a time), a dynamic worksheet or PivotTable that refreshes from the app, or the data in Excel Online. To load data, select Import from Excel, CSV or XML, map the columns in Review Mapping, then Finish Import, and check the result under My Imports. Start from Excel Templates > Download Template so the columns match. Excel templates let an admin or user save a formatted workbook that any matching view can fill.",
  sections: [
    section(
      "export-options",
      "Pick an export",
      p("Open a view in the app, then select **Export to Excel** on the command bar. The export uses the view's columns, order, sorting and widths, and its filter."),
      table(
        ["Option", "Use it when", "Notes"],
        ["Static worksheet", "You want a snapshot to keep or send to someone without app access", "Exports all pages of the view, up to 100,000 rows at a time"],
        ["Static worksheet (Page only)", "You only need what's on screen", "A view shows 50 rows per page by default"],
        ["Dynamic worksheet", "You want to refresh the numbers later and see what the app shows", "Refreshing signs you in again and only returns rows you can see"],
        ["Dynamic PivotTable", "You want to summarize the view in a pivot table", "Also refreshes from the app"],
        ["Open in Excel Online", "Quick what-if analysis or bulk edits", "Works in the browser"]
      ),
      p("To export different columns, change the view first. You can't change a system view's columns unless you have System Administrator or System Customizer, so save a personal view with the columns you need. " + g("model-driven-advanced-find-personal-views-sharing", "Personal views and modern advanced find") + " shows how."),
      note("A static worksheet is a local copy with no connection back. Anyone who opens the file sees all the data in it, so treat it like any other export of business data.")
    ),
    section(
      "export-format",
      "How values come out",
      table(
        ["Column type in the app", "In Excel"],
        ["Text, phone, choice, lookup", "Text. A choice becomes a drop-down list"],
        ["Email, URL", "General"],
        ["Whole and decimal numbers", "Number without a group separator"],
        ["Currency", "Number with no currency symbol. Format it as currency in Excel"],
        ["Date only, date and time", "Shown as a date, though the cell holds the time too"],
        ["Calculated, rollup and secured columns", "Editable in Excel, but can't be imported back"]
      ),
      ul(
        "Virtual tables can't be exported to Excel.",
        "If an export times out, export a smaller set with a tighter filter, fewer lookup columns or fewer columns.",
        "If the downloaded file won't open with a memory or disk space error, save it first, then open the saved copy. Microsoft recommends this rather than turning off Protected View.",
        "If Excel shows **External Data Connections have been disabled**, select **Enable Content**."
      )
    ),
    section(
      "refresh",
      "When a dynamic worksheet won't refresh",
      p("If **Data** > **Refresh All** empties the sheet and shows \"This Web query returned no data\", Excel couldn't pass your sign-in to the app. Re-enter it in the query: **Data** > **Queries & Connections**, right-click the query on the **Connections** tab, select **Properties**, then **Edit Query** on the **Definition** tab. Sign in with your app account, select **Go**, close the window and refresh again. The " + err("this-web-query-returned-no-data-excel-dynamic-worksheet", "full fix") + " covers the extra sign-out step if that isn't enough.")
    ),
    section(
      "import",
      "Import data with the wizard",
      p("The import wizard in the app accepts these files:"),
      table(
        ["File type", "Maximum size"],
        ["Excel workbook (.xlsx)", "8 MB"],
        ["Comma-separated values (.csv)", "8 MB"],
        ["XML Spreadsheet 2003 (.xml)", "8 MB"],
        [".zip containing the above", "32 MB"]
      ),
      ol(
        "Get a template first: on the table's view, select **Excel Templates** > **Download Template**, choose the table and view (or **Edit Columns**) and select **Download**. Don't add or rename columns in it.",
        "Fill in the rows and save the file.",
        "In the app, open the table and select **Import from Excel**, **Import from CSV** or **Import from XML**.",
        "Select **Choose File**, pick the file, then **Next**. One file per import.",
        "Choose whether to **Allow Duplicates**. Duplicate detection rules decide what counts as a duplicate; see " + pat("dataverse-duplicate-detection-rules-keys", "duplicate detection rules and keys") + ".",
        "For CSV, pick the delimiters. For CSV or XML, you can pick an **alternate key** so matching rows are updated instead of added.",
        "Select **Review Mapping**, check every column, then **Finish Import** and **Track Progress**."
      ),
      table(
        ["In Review Mapping", "What to do"],
        ["Required columns", "Must be mapped. They map automatically when the heading matches the column's display name"],
        ["Red exclamation mark", "Unmatched. Pick the column to map it to, or choose **Ignore**"],
        ["Choice columns", "Select the option set button and map each value in the file to an existing option. Unmapped new values are dropped"],
        ["Lookup columns", "Select **Lookup Reference** and choose which columns of the related table to match on"],
        ["Reuse next time", "Type a name in **Name your data map** to save the mapping"]
      )
    ),
    section(
      "status",
      "Check the result and fix failed rows",
      p("**Track Progress** opens **My Imports**. The Status column moves through Submitted, Parsing, Transforming, Importing and Completed, and the Success, Failures and Partial Failures columns show the counts."),
      ol(
        "Open the import job and go to the **Failures** tab to see why each row failed.",
        "Select **Export Error Rows** to download only the failed rows.",
        "Fix them in that file and import it again."
      ),
      p("If you imported the wrong file, select it in My Imports and choose **Delete imported records** (removes the rows it created), **Delete import source file** (removes the log) or **Delete All**."),
      ul(
        "Excel import doesn't support virtual or elastic tables.",
        "Only columns of the main table are imported. Columns from related tables in the file are ignored.",
        "Files under 1 MB are processed in parallel; larger ones run one after another, so big imports take longer."
      ),
      p("If you closed the wizard before Track Progress, Microsoft gives this text to add to the end of the app's address to open My Imports:"),
      code(`&newWindow=true&pagetype=entitylist&etn=importfile&viewid=a2927069-e4dc-4e8f-8fb1-d2f6c40c427e&viewType=1039`, "Add to the app URL")
    ),
    section(
      "maker",
      "Other ways to load data",
      table(
        ["Tool", "Best for"],
        ["**Tables** > **Import** > **Import data from Excel** in the maker portal", "One-off loads by a maker with Environment Maker. It upserts on the primary or an alternate key. Not available in GCC, GCC High and DoD"],
        ["Dataflows", "Repeatable loads from Excel, SharePoint, SQL and other sources. See " + g("dataverse-dataflows-import-and-sync-data", "import data with dataflows")],
        ["Configuration Migration tool", "Moving reference data between environments. See " + pat("configuration-migration-tool-reference-data", "the Configuration Migration pattern")]
      ),
      p("The maker portal's **Export** > **Export data** writes CSV files and fails after 12 minutes, so split very large tables. Some column types, including file, image and multi-select choice columns, aren't supported there.")
    ),
    section(
      "templates",
      "Excel templates",
      p("An Excel template is a workbook with your own formulas, charts and pivot tables on top of a data table. When someone runs it from a view, the view supplies the rows and the template supplies the columns and layout."),
      ol(
        "On a view, select **Excel Templates** > **Create Excel Template**, choose the table and view, and **Download**. Admins can also start from **Settings** > **Templates** > **Document templates** > **New**.",
        "Open the file in desktop Excel (changes made in Excel Online aren't saved), select **Enable Editing**, and build your analysis. Put extra content above or to the right of the data table, or on another sheet, and refer to table column names rather than cell addresses.",
        "Upload it. A user's upload from the view is a personal template that they can share. An admin's upload under **Document templates** is available to everyone.",
        "To use it, open a view, select **Excel Templates** and pick the template."
      ),
      ul(
        "A template works only for one table and only in the environment it was downloaded from.",
        "Pivot charts don't refresh when the file opens unless you turn on **Refresh data when opening the file** in PivotChart Options.",
        "Don't put sensitive data in the template's own pivot tables or charts: people who can use the template can see the data saved in it.",
        "Access is controlled by the Document Template and Personal Document Template privileges in security roles."
      )
    )
  ],
  faqs: [
    { question: "How many rows can I export to Excel from a model-driven app?", answer: "Up to 100,000 rows at a time to a static worksheet. Very wide or complex views can time out sooner, so export a filtered subset if that happens." },
    { question: "What's the difference between a static and a dynamic worksheet?", answer: "A static worksheet is a snapshot with no link to the app. A dynamic worksheet or PivotTable can be refreshed later and only returns rows you have permission to see." },
    { question: "What file size can the import wizard take?", answer: "8 MB for .xlsx, .csv and .xml files, and 32 MB for a .zip file." },
    { question: "Where do I see why imported rows failed?", answer: "In My Imports. Open the import job, go to the Failures tab, and select Export Error Rows to download the failed rows, fix them and import again." },
    { question: "Can I import calculated or secured columns?", answer: "No. They export to Excel and can be edited there, but the import doesn't write them back." },
    { question: "Can I use an Excel template in another environment?", answer: "No. Microsoft says a template can only be used in the environment it was downloaded from." }
  ],
  relatedTools: ["excel-to-power-fx"],
  relatedPatterns: ["dataverse-dataflow-import-excel-upsert", "dataverse-duplicate-detection-rules-keys", "configuration-migration-tool-reference-data"],
  relatedLinks: [
    { href: "/guides/dataverse-alternate-keys", label: "Alternate keys" },
    { href: "/guides/model-driven-views-charts-dashboards", label: "Views, charts and dashboards" },
    { href: "/guides/power-apps-guides-by-task", label: "Power Apps guides by task" }
  ],
  sources: [exportDoc, staticDoc, importDoc, makerImportDoc, excelTemplatesDoc, refreshAllDoc]
};

/* ---------------------------------------------------------------- 3. In-app notifications */

const inAppDevDoc = learnDoc("power-apps/developer/model-driven-apps/clientapi/send-in-app-notifications", "Send in-app notifications within model-driven apps");
const inAppUserDoc = learnDoc("power-apps/user/notifications", "In-app notifications in model-driven apps");
const appNotificationTableDoc = learnDoc("power-apps/developer/data-platform/reference/entities/appnotification", "Notification (appnotification) table reference");
const xSendDoc = learnDoc("power-platform/power-fx/reference/function-send-app-notification", "XSendAppNotification and related action functions (preview)");

export const modelDrivenInAppNotificationsGuide: Guide = {
  slug: "model-driven-in-app-notifications",
  title: "Send in-app notifications in model-driven apps from a flow, JavaScript or the Web API",
  shortTitle: "In-app notifications in model-driven apps",
  description: "Turn on in-app notifications for a model-driven app, then send toast and bell notifications to users with a Notification row from Power Automate, the SendAppNotification message from JavaScript or the Web API, or Power Fx. Covers privileges, icons, actions, expiry and why a notification didn't appear.",
  eyebrow: "Power Apps how-to",
  keywords: [
    "model-driven app in-app notifications",
    "SendAppNotification",
    "appnotification table",
    "toast notification model-driven app",
    "Power Automate notification model-driven app",
    "Xrm.WebApi SendAppNotification",
    "notification bell Dynamics 365",
    "XSendAppNotification"
  ],
  published,
  updated: published,
  quickAnswer: "In the app designer, open Settings > Features and turn on In-app notifications, then save and publish. To notify someone, create a row in the Notifications (appnotification) table with a Title and the user as Owner, for example with the Dataverse Add a new row action in a flow, or call the SendAppNotification message from JavaScript or the Web API. The user sees a toast and a count on the bell when the app next checks, which is at start-up and on navigation at most once a minute. Notifications go to users, not teams, and expire after 14 days by default.",
  sections: [
    section(
      "enable",
      "Turn notifications on for the app",
      ol(
        "Go to make.powerapps.com and open the solution that contains the model-driven app.",
        "Select the app, then **Edit** to open the app designer.",
        "Open **Settings**, go to **Features** and turn on **In-app notifications**.",
        "Select **Save**, then **Publish**."
      ),
      p("Notifications are organization-level: once someone receives one, they see it in any app in the environment. @mentions in notes also raise notifications; mentions in timeline posts don't.")
    ),
    section(
      "privileges",
      "Who can send and receive",
      table(
        ["To", "The user needs"],
        ["Receive notifications", "Basic Read on the Notification table, plus Create, Read, Write and Append on the model-driven app user setting and Read and Append To on the setting definition"],
        ["Send to themselves", "Basic Create on the Notification table"],
        ["Send to other people", "Create on the Notification table at Local, Deep or Global level, depending on the recipient's business unit"],
        ["Call SendAppNotification", "The **Send In-App Notification** privilege (`prvSendAppNotification`). Environment Maker has it by default"],
        ["Delete notifications", "Global Delete on the Notification table"]
      ),
      p("Security roles are covered in " + g("dataverse-security-roles-privileges-access-levels", "security roles, privileges and access levels") + ".")
    ),
    section(
      "row",
      "What a notification is made of",
      p("Each notification is a row in the **Notifications** table (logical name `appnotification`, entity set `appnotifications`)."),
      table(
        ["Column", "Logical name", "Notes"],
        ["Title", "`title`", "Required. Up to 256 characters"],
        ["Owner", "`ownerid`", "The recipient. Must be a user, never a team"],
        ["Body", "`body`", "Up to 500 characters"],
        ["IconType", "`icontype`", "Info 100000000 (default), Success 100000001, Failure 100000002, Warning 100000003, Mention 100000004, Custom 100000005"],
        ["Toast Type", "`toasttype`", "Timed 200000000 shows for about 4 seconds (default). Hidden 200000001 goes to the bell only"],
        ["Priority", "`priority`", "Normal 200000000 (default) or High 200000001. The bell sorts by priority, then newest"],
        ["Expiry (seconds)", "`ttlinseconds`", "How long until it's deleted if nobody dismisses it. The default is 14 days"],
        ["Data", "`data`", "JSON used for extensibility. Up to 5,000 characters"]
      ),
      note("Teams aren't supported as recipients. To tell a whole team, create one notification per member.")
    ),
    section(
      "flow",
      "Send one from Power Automate",
      p("The simplest way is to add a row with the Dataverse connector. This works in any cloud flow, such as one that runs when a case is assigned."),
      ol(
        "Add the Dataverse action **Add a new row** and choose the **Notifications** table.",
        "Set **Title**, and **Body** if you want one.",
        "Set **Owner** to the recipient, in the form `systemusers(<user id>)`. A dynamic value such as the row's owner works when it is a user.",
        "Optionally set **IconType**, **Toast Type**, **Priority** and **Expiry (seconds)**."
      ),
      p("Adding rows directly doesn't need the Send In-App Notification privilege, but the flow's connection still needs Create on the Notification table. " + g("power-automate-dataverse-quick-start", "The Dataverse quick start") + " covers the connector."),
      p("Microsoft documents buttons and formatted text only for the SendAppNotification message, not as JSON in the Data column. If the notification needs a button, call that message instead, for example with the Dataverse **Perform an unbound action** action, and pass the same parameters shown below.")
    ),
    section(
      "js",
      "Send one from JavaScript or the Web API",
      p("From a form script, command or custom page, call the **SendAppNotification** message. In the Client API, build a request object with a `getMetadata` function and pass it to `Xrm.WebApi.online.execute`. From any other code, post to the Web API:"),
      code(`POST [Organization URI]/api/data/v9.2/SendAppNotification
Content-Type: application/json; charset=utf-8
OData-MaxVersion: 4.0
OData-Version: 4.0

{
  "Title": "Case escalated",
  "Body": "A case assigned to you is past its SLA.",
  "Recipient": "/systemusers(<user id>)",
  "IconType": 100000003,
  "ToastType": 200000000,
  "Priority": 200000001
}`, "Web API"),
      p("The response returns the new notification's ID. The .NET SDK has no generated class for this message, so use `OrganizationRequest` or generate the types."),
      p("Title and Body are plain text. For bold, italic, lists or links, send formatted text in **OverrideContent** (`title` and `body` with Markdown such as `**bold**` and `[label](url)`). A Custom icon also goes there, as `iconUrl` pointing at a web resource.")
    ),
    section(
      "actions",
      "Add a button that opens a record",
      p("A notification can carry actions. The URL action opens a page; `navigationTarget` can be `inline` (default), `dialog` or `newWindow`. There are also side pane actions, which open a record in a side panel, and Teams chat actions, which need Teams chat turned on in Dynamics 365."),
      code(`"Actions": {
  "@odata.type": "Microsoft.Dynamics.CRM.expando",
  "actions@odata.type": "#Collection(Microsoft.Dynamics.CRM.expando)",
  "actions": [
    {
      "title": "Open case",
      "data": {
        "@odata.type": "#Microsoft.Dynamics.CRM.expando",
        "type": "url",
        "url": "/main.aspx?pagetype=entityrecord&etn=incident&id=<case id>",
        "navigationTarget": "newWindow"
      }
    }
  ]
}`, "Actions parameter of SendAppNotification"),
      table(
        ["URL format", "Works?"],
        ["Starts with `/`, such as `/main.aspx?...`", "Yes, and Microsoft recommends it"],
        ["Starts with `?`, such as `?pagetype=entitylist`", "Yes"],
        ["`https://`, `http://`, `mailto:`, `tel:`", "Yes"],
        ["`main.aspx?...` without a leading slash, `javascript:`, `data:`, or starting with `//`", "No. The notification appears but the button does nothing"]
      )
    ),
    section(
      "powerfx",
      "Power Fx (preview)",
      p("`XSendAppNotification(Title, Recipient, Body, Actions, IconType, ToastType, Expiry, Priority)` sends a notification from a Dataverse low-code plug-in. It's preview, the X prefix will be dropped at release, and it doesn't support OverrideContent. Actions are built with functions such as `XCreateUrlAction(Title, URL, NavigationTarget)`."),
      code(`XSendAppNotification(
    "Welcome",
    LookUp(Users, 'Primary Email' = "someone@contoso.com"),
    "Welcome to in-app notifications!"
)`, "Power Fx (preview, low-code plug-ins only)")
    ),
    section(
      "missing",
      "Why a notification didn't show up",
      table(
        ["Symptom", "Likely cause"],
        ["Nothing ever appears", "In-app notifications aren't turned on and published for that app, or the user lacks Read on the Notification table"],
        ["It appears later than expected", "The app only checks when it starts and when the user navigates, at most once a minute. A user who stays on one page sees nothing new until they move"],
        ["The toast never pops up but the bell has it", "Toast Type is Hidden, or the user turned toasts off in the bell's **Settings**"],
        ["It vanished", "It reached its expiry, or the user dismissed it"],
        ["The button doesn't open anything", "The URL uses a blocked format. Start it with `/`"],
        ["A team was set as the recipient", "Not supported. Owner must be a user"]
      ),
      p("In-app notifications only show inside the app. For something people must see on their phone, use " + g("power-automate-power-apps-notification-quick-start", "push notifications") + " or Teams, and keep those for high-priority items.")
    )
  ],
  faqs: [
    { question: "How do I turn on in-app notifications in a model-driven app?", answer: "Open the app in the app designer, go to Settings > Features, turn on In-app notifications, then save and publish the app." },
    { question: "How do I send an in-app notification from Power Automate?", answer: "Use the Dataverse Add a new row action on the Notifications table. Set Title, Body and Owner to the recipient user, and optionally the icon, toast type, priority and expiry. For a notification with buttons, call the SendAppNotification message with Perform an unbound action." },
    { question: "Can I send an in-app notification to a team?", answer: "No. The owner of a notification must be a user, so create one notification for each team member." },
    { question: "How long do in-app notifications last?", answer: "14 days by default. Set Expiry (seconds) on the notification to change it for that notification." },
    { question: "Why does a notification take a while to appear?", answer: "The app checks for new notifications when it starts and when the user navigates, no more than once a minute." },
    { question: "Do in-app notifications use Dataverse storage?", answer: "Yes. Each one is a row in the Notifications table, so plan the volume and set a sensible expiry." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/model-driven-form-javascript-onload-onchange", label: "Form JavaScript: OnLoad and OnChange" },
    { href: "/guides/model-driven-command-bar-power-fx", label: "Command bar buttons with Power Fx" },
    { href: "/guides/power-automate-notifications-without-mobile-app", label: "Flow notifications without the mobile app" }
  ],
  sources: [inAppDevDoc, inAppUserDoc, appNotificationTableDoc, xSendDoc]
};

/* ---------------------------------------------------------------- 4. Advanced find and personal views */

const advancedFindDoc = learnDoc("power-apps/user/advanced-find", "Advanced find in model-driven apps");
const personalViewsDoc = learnDoc("power-apps/user/grid-filters-advanced", "Create and manage personal views on a grid page");
const gridFiltersDoc = learnDoc("power-apps/user/grid-filters", "Filter and search data in a grid");
const shareRowDoc = learnDoc("power-apps/user/share-row", "Share rows with a user or team");

export const advancedFindPersonalViewsGuide: Guide = {
  slug: "model-driven-advanced-find-personal-views-sharing",
  title: "Modern advanced find and personal views: filter, save, share and manage views",
  shortTitle: "Advanced find and personal views",
  description: "How users build their own views in a model-driven app: open modern advanced find, use Edit filters with rows, groups and related tables, save a personal view, set a default, then share, hide or assign it from Manage and share views.",
  eyebrow: "Power Apps how-to",
  keywords: [
    "modern advanced find",
    "personal view model-driven app",
    "share personal view",
    "Edit filters model-driven",
    "Manage and share views",
    "Save as new view",
    "set default view model-driven app",
    "legacy advanced find deprecated"
  ],
  published,
  updated: published,
  quickAnswer: "Select the search box and choose Search for rows in a table using advanced filters (or the Advanced Find button if Dataverse search is off), pick a table, and the Edit filters panel opens. Add rows, groups or related tables, select Apply, adjust columns with Edit columns, then open the view selector and choose Save as new view. Your personal view is private until you share it from Manage and share views, where you can also hide, set as default, assign or delete views.",
  sections: [
    section(
      "open",
      "Open modern advanced find",
      p("Modern advanced find is the default experience; legacy advanced find is deprecated and only appears if an admin has turned the modern one off."),
      table(
        ["If Dataverse search is", "Do this"],
        ["On", "Select the search box at the top, leave it empty, and choose **Search for rows in a table using advanced filters** at the bottom of the drop-down"],
        ["Off", "Select the **Advanced Find** button (the filter icon) on the command bar"]
      ),
      p("Pick a table and select **Continue**. Only tables that are in the app and valid for advanced find are listed. You land on the table's grid with its default view and the **Edit filters** panel open.")
    ),
    section(
      "filters",
      "Build the filter",
      ul(
        "**Add** > **Add row**: a single condition with a column, an operator and a value.",
        "**Add** > **Add group**: a set of conditions joined by AND or OR.",
        "**Add** > **Add related entity**: conditions on a related table. The only operator for the related table itself is **Contains data**.",
        "To group existing rows, tick them and choose **...** > **Make group**; **Ungroup** splits them again.",
        "For a lookup value, use **Advanced lookup** in the lookup's drop-down to search more widely.",
        "Select **Apply** to see the results. **Reset to default** undoes your changes."
      ),
      p("Column filters and the search box on the grid narrow the results further without opening the panel. The search box filters the current view with a begins-with match on its columns; a keyword starting with `*` is slower, and an admin can block those searches."),
      note("The filter list for a lookup column shows at most 100 results, and grid filtering isn't supported on virtual tables.")
    ),
    section(
      "columns",
      "Choose the columns",
      ol(
        "Select **Edit columns**.",
        "Select **Add columns** and pick from the table, or switch to the **Related** tab for columns from a related table.",
        "Drag columns to reorder them, or use **...** > **Move up** / **Move down**; **...** > **Remove** takes one out.",
        "Select **Apply**."
      ),
      p("Select a column heading to sort, one column at a time. In modern advanced find you can drag column edges to set widths. An asterisk next to the view name means you have unsaved changes, which are lost if you switch views or leave the page.")
    ),
    section(
      "save",
      "Save a personal view",
      ol(
        "Open the view selector (the view name at the top).",
        "Choose **Save as new view**.",
        "Enter a name and, optionally, a description, then **Save**."
      ),
      p("Use a new name. Saving with the name of a view you own overwrites it without asking. To update an existing view instead, select **More commands** (the vertical dots) > **Create view** > **Save changes to current view**, which needs Write on that view."),
      p("To make a view your own default, select it, reopen the view selector and choose **Set current view as my default**. **Reset default view** undoes it.")
    ),
    section(
      "manage",
      "Manage and share views",
      p("Open the view selector and choose **Manage and share views**. Each view has a **...** menu:"),
      table(
        ["Command", "What it does", "Needs"],
        ["**Share**", "Gives users or teams access to your personal view, with read or write permission", "Share on the view"],
        ["**Hide** / **Show**", "Hides the view from your selector in every app and device. A hidden shared view is only hidden for you", "Your own views, or system views if the admin allows"],
        ["**Set as default**", "Makes the view the table's default view across all apps in the environment", "Not shown for hidden views or the current default"],
        ["**Edit info**", "Rename or change the description", "Write"],
        ["**Assign**", "Hands the view to another user or team", "You own the view"],
        ["**Deactivate** / **Activate**", "Turns the view off or on for everyone who has it", "Write"],
        ["**Delete**", "Deletes the view for everyone who has it", "Delete"],
        ["**Download Fetch XML**", "Downloads the query behind the view", "The **Enable Download Fetch XML** privilege"]
      ),
      p("You can't hide the table's default view; set another default first. The same panel lets you sort the list: **Personal before system, A to Z** (default), **System before personal, A to Z**, or **A to Z**."),
      p("Sharing uses the same dialog as sharing a row: pick people or teams under **Add user/team**, tick the permissions and select **Share**. Sharing isn't available in the Power Apps mobile app or offline.")
    ),
    section(
      "not-showing",
      "When someone can't see a shared view",
      ul(
        "They need Basic Read on the Saved View table, assigned to them directly. Access through an owner team with Team privileges only isn't enough.",
        "A subgrid set to **Show All Views** can hide personal views. Microsoft's fix is to set it to Off or Show Selected Views.",
        "Public views only appear in an app once a maker adds them in the app designer."
      ),
      p(g("model-driven-grid-view-troubleshooting", "Fix model-driven grids and views") + " covers missing records, sort and filter problems and other view issues.")
    ),
    section(
      "personal-vs-system",
      "Personal view or system view?",
      table(
        ["", "Personal view", "Public (system) view"],
        ["Who creates it", "Any user", "A maker with System Customizer or System Administrator"],
        ["Who sees it", "The owner and anyone it's shared with", "Everyone in apps that include it"],
        ["Moves with solutions", "No", "Yes"],
        ["Good for", "Your own working lists and one-off exports", "Lists the whole team relies on"]
      ),
      p("When a personal view becomes something everyone needs, ask a maker to rebuild it as a public view in the view designer. " + g("model-driven-views-charts-dashboards", "Views, charts and dashboards") + " explains the maker side. Canvas apps can also read views: see " + pat("dataverse-views-in-canvas-app-filter", "filter a canvas gallery by a Dataverse view") + ".")
    )
  ],
  faqs: [
    { question: "How do I open advanced find in a model-driven app?", answer: "Select the empty search box and choose Search for rows in a table using advanced filters. If Dataverse search is off, use the Advanced Find button on the command bar." },
    { question: "How do I save a personal view?", answer: "After setting filters and columns, open the view selector and choose Save as new view, then enter a name and save. Use a new name so you don't overwrite another view." },
    { question: "How do I share a personal view?", answer: "Open the view selector, choose Manage and share views, open the view's menu and select Share. Add users or teams and choose their permissions." },
    { question: "Is legacy advanced find still available?", answer: "It's deprecated. It only appears when an admin has turned off modern advanced find." },
    { question: "Can I hide a system view I never use?", answer: "Only if your admin allows hiding system views. You can always hide your own personal views." },
    { question: "Why can't a colleague see the view I shared?", answer: "They need direct Basic Read access to the Saved View table, and a subgrid set to Show All Views can hide personal views." }
  ],
  relatedTools: [],
  relatedPatterns: ["dataverse-views-in-canvas-app-filter"],
  relatedLinks: [
    { href: "/guides/dataverse-fetchxml-queries", label: "FetchXML queries" },
    { href: "/guides/model-driven-export-import-excel-templates", label: "Export to Excel and import" },
    { href: "/guides/power-apps-guides-by-task", label: "Power Apps guides by task" }
  ],
  sources: [advancedFindDoc, personalViewsDoc, gridFiltersDoc, shareRowDoc]
};

/* ---------------------------------------------------------------- 5. Add users */

const addUsersDoc = learnDoc("power-platform/admin/add-users-to-environment", "Add users to an environment");
const createUsersDoc = learnDoc("power-platform/admin/create-users", "Create users");
const securityGroupDoc = learnDoc("power-platform/admin/control-user-access", "Control user access to environments with security groups");
const assignRolesDoc = learnDoc("power-platform/admin/assign-security-roles", "Assign a security role to a user");
const forceSyncDoc = learnDoc("connectors/powerplatformforadmins/", "Power Platform for Admins connector reference");
const accessTsDoc = learnDoc("troubleshoot/power-platform/dataverse/environment-app-access/troubleshooting-user-needs-read-write-access-organization", "Troubleshoot user access problems for different environments");
const missingEnvDoc = learnDoc("troubleshoot/power-platform/dataverse/environment-app-access/troubleshoot-missing-environments", "Troubleshoot missing environments");

export const addUsersEnvironmentGuide: Guide = {
  slug: "dataverse-add-users-environment-missing-user",
  title: "Add users to a Dataverse environment: why a user is missing and how to fix it",
  shortTitle: "Add users to an environment",
  description: "Why a person doesn't appear in a Dataverse environment or can't open an app: licence, security group, account status and users the sync skips. How to run user diagnostics, add or refresh a user on demand, force a sync from a flow and assign security roles.",
  eyebrow: "Dataverse how-to",
  keywords: [
    "user not showing in Dataverse environment",
    "add user to environment Power Platform admin center",
    "force sync user Dataverse",
    "user not synced from Entra ID",
    "environment security group user missing",
    "assign security role to user",
    "Run diagnostics user access",
    "Force Sync user Power Automate"
  ],
  published,
  updated: published,
  quickAnswer: "A user is only created in a Dataverse environment if they're enabled in Microsoft Entra ID, have a qualifying licence (or the environment has per-app capacity), and are in the environment's security group if it has one. Some users are never pre-provisioned, so add them on demand: in the Power Platform admin center open the environment, Settings > Users + permissions > Users, select Add user, then give them a security role with Manage security roles. Run diagnostics on a user shows which requirement fails and refreshes them from Entra ID.",
  sections: [
    section(
      "requirements",
      "What a user needs",
      p("To get into an environment with a Dataverse database, Microsoft lists four requirements:"),
      table(
        ["Requirement", "Where to check"],
        ["Enabled for sign-in in Microsoft Entra ID, not deleted", "Microsoft Entra admin center"],
        ["A licence with a Dynamics 365 or Power Platform service plan, or the environment has per-app plans", "Microsoft 365 admin center"],
        ["A member of the environment's security group, if one is set", "The environment's details page in the Power Platform admin center"],
        ["At least one security role, directly or through a group team", "Environment > **Settings** > **Users + permissions** > **Users**"]
      ),
      p("Meeting the first three gets the person a user row in the environment. Only a security role lets them open apps and see data; adding a user gives access to the environment itself, not to its apps."),
      ul(
        "Guests need a licence from **your** tenant. A licence from their home tenant doesn't count.",
        "Tenant admins and Power Platform admins can get in without being in the security group, and unlicensed admins are added with administrative-only access.",
        "Environments without a Dataverse database have no user list to manage: everyone in the organization is already there, and you only assign roles."
      )
    ),
    section(
      "not-synced",
      "Users the sync doesn't add by itself",
      p("A background process copies people from Entra ID into each environment, but it doesn't add everyone. Microsoft lists these cases, which have to be added on demand:"),
      ul(
        "People whose only licence is a Microsoft 365 plan with the free Dataverse service plan.",
        "Environments that rely on environment-level app passes rather than user licences.",
        "Members of a group nested inside the environment's security group.",
        "Owners of the environment's security group, and members of an Entra group that's only linked through a group team.",
        "Users of Dataverse for Teams environments.",
        "Trial environments, where users must be added manually. Developer, trial and support environments only add their first user automatically."
      ),
      p("The sync also takes time in large organizations, especially when the environment has no security group. Microsoft recommends linking a security group, which limits who is added and speeds it up.")
    ),
    section(
      "diagnose",
      "Run diagnostics on the user",
      ol(
        "In the Power Platform admin center, select **Manage** > **Environments** and open the environment.",
        "Select **Settings** > **Users + permissions** > **Users**.",
        "Select the user, then **Run diagnostics**."
      ),
      p("The result says whether each requirement is met and what to do about the failing one. Running it also syncs that user from Entra ID, so it often fixes a stale record on its own. If you open a support ticket, include the result."),
      note("Microsoft notes that the diagnostics only check roles assigned directly to the user, not roles inherited through a group team.")
    ),
    section(
      "add",
      "Add or refresh a user",
      ol(
        "On the environment's **Users** page, search for the person first. They may already be there, possibly as disabled.",
        "If not, select **Add user**.",
        "Enter their name or email, select them and choose **Add**.",
        "Select **Refresh** to update the list."
      ),
      p("Adding someone who's already there refreshes their record from Entra ID, which is how Microsoft suggests picking up a licence or group change straight away. Other ways to add or refresh users on demand:"),
      table(
        ["Method", "When to use it"],
        ["The user opens the environment URL", "Just-in-time: their access is checked at sign-in and they're added if they qualify"],
        ["**Force Sync user** in a flow", "From the Power Platform for Admins connector. It takes the environment name and the user's Entra object ID"],
        ["Microsoft's Force Sync template", "A flow template that syncs every member of an Entra group into an environment"],
        ["PowerShell or the admin API", "Scripting many users at once"]
      ),
      code(`Power Platform for Admins > Force Sync user
  Environment: <environment name (ID)>
  ObjectId:    <user's Microsoft Entra object ID>`, "Flow action")
    ),
    section(
      "roles",
      "Assign a security role",
      ol(
        "On the **Users** page, select the user.",
        "Select **Manage security roles**.",
        "Tick the roles they need and select **Save**. Roles you untick are removed."
      ),
      p("Only roles from the user's business unit are listed, unless record ownership across business units is turned on. You need Read and Assign on the Security Role table, and you can't hand out a role with more privileges than your own."),
      p("For many people, assign the role to a group team for an Entra group instead, so membership in Entra decides access. Some Dynamics 365 licences also map to default roles automatically, under **Users + permissions** > **License To Role mapping**. To let people into an app, share it with a role too: see " + g("share-model-driven-app-security-roles", "share a model-driven app with security roles") + ".")
    ),
    section(
      "symptoms",
      "Match the symptom to the fix",
      table(
        ["What the user sees", "Usual cause", "Fix"],
        ["Not in the Users list at all", "Not licensed, not in the security group, or in a group the sync skips", "Fix the licence or membership, then **Add user**"],
        ["In the list but disabled", "Licence removed, removed from the security group, or disabled in Entra ID", "Restore the licence or membership, then add the user again to refresh"],
        ["Can sign in but sees an error about having no roles", "No security role", "**Manage security roles**"],
        ["An app says it needs a licence", "The app needs a licence the user doesn't have", err("invalid-license-this-app-requires-a-license-power-apps", "Invalid License")],
        ["Sees no apps, or \"We can't find any apps for your role\"", "No role that the app is shared with", err("we-cant-find-any-apps-for-your-role-power-apps", "We can't find any apps for your role")],
        ["Environment missing from the maker portal", "No Environment Maker role and no app shared with edit rights", "Assign Environment Maker. Roles given through owner teams don't count"]
      ),
      p("Microsoft says a recently granted user usually sees an environment within a minute or two, and suggests waiting 10 minutes before troubleshooting further.")
    ),
    section(
      "remove",
      "Taking access away",
      p("To remove someone, take away their licence or remove them from the environment's security group; Dataverse then marks them disabled. Microsoft advises against removing their security roles as a way to block access, because that doesn't remove the licence and the user stays in the list of enabled users. A disabled user's row stays in Dataverse. If you enable a user again, send them a new invitation.")
    )
  ],
  faqs: [
    { question: "Why doesn't a user show up in my Dataverse environment?", answer: "They're missing a requirement, such as being enabled in Entra ID, a qualifying licence or membership of the environment's security group, or they're in a category the sync doesn't add automatically, like members of a nested group. Fix the requirement, then add them with Add user." },
    { question: "How do I force a user to sync into an environment?", answer: "Open the environment's Users page and add the user again with Add user, run diagnostics on them, or use the Force Sync user action in the Power Platform for Admins connector." },
    { question: "Do members of nested security groups get access?", answer: "They aren't added automatically. Create a group team for the nested group with a security role, or have each member open the environment once and then assign them a role." },
    { question: "Is adding a user enough for them to use an app?", answer: "No. They also need a security role, and the app must be shared with a role they have." },
    { question: "How long does it take for a licence change to apply?", answer: "Microsoft says syncing can take a few minutes. Adding the user again in the admin center refreshes them straight away." },
    { question: "Can I add users to a developer or default environment's security group?", answer: "No. Security groups can't be assigned to default and developer environments." }
  ],
  relatedTools: [],
  relatedPatterns: ["environment-security-group-restrict-access", "check-dataverse-security-role-in-canvas-app"],
  relatedLinks: [
    { href: "/guides/dataverse-security-roles-privileges-access-levels", label: "Security roles, privileges and access levels" },
    { href: "/guides/dataverse-application-users-service-principals", label: "Application users and service principals" },
    { href: "/guides/power-platform-security-features-admin", label: "Power Platform security features" }
  ],
  sources: [addUsersDoc, createUsersDoc, securityGroupDoc, assignRolesDoc, forceSyncDoc, accessTsDoc, missingEnvDoc]
};

export const round50DataverseGuides: Guide[] = [
  dataverseRecycleBinGuide,
  modelDrivenExcelGuide,
  modelDrivenInAppNotificationsGuide,
  advancedFindPersonalViewsGuide,
  addUsersEnvironmentGuide
];
