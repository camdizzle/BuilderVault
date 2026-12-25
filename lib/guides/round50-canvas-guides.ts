import { canvasDoc, code, learnDoc, note, ol, p, powerFxDoc, section, table, tool, ul, type Guide } from "./types";

// Checked on 2026-12-25 against Microsoft Learn and Microsoft Support:
// - "Share a canvas app with your organization" (power-apps/maker/canvas-apps/share-app): save and publish before sharing,
//   User and Co-Owner, security group membership (group owners must also be members), no distribution groups, 100+ users
//   use a security group, premium components need a Power Apps license, "This app cannot be found" for a Teams link.
// - "Share a canvas app with guest users" (share-app-guests): B2B collaboration, guest license table, separate browser
//   session, Power Apps Mobile doesn't support Microsoft Entra direct federation, data sources must be shared too.
// - "Control user access to environments: security groups and licenses" (power-platform/admin/control-user-access):
//   "You can't open apps in this environment. You aren't a member of the environment's security group."
// - "Troubleshoot: User needs read-write access" (power-platform/admin/troubleshooting-user-needs-read-write-access-organization).
// - "Licensing requirements for managed environments" (power-platform/admin/managed-environment-licensing): in-app notice
//   stages, enforcement from February 2027, "You need a Power Apps license to use this app."
// - Support article "Common issues and resolutions for Power Apps" (ms.date 02/26/2026): newly shared apps can take a
//   moment; secure implicit connections.
// - Support "Use the Power Apps web part" and Learn "Run a canvas app from a SharePoint page" (power-apps/user/powerapps-web-part):
//   App web link or ID, parameters, resize, viewers need access, canvas only, no screen reader or keyboard support yet,
//   not in SharePoint Server 2019.
// - "Embed canvas apps into websites" (embed-apps-dev), Param function and App object (power-fx/reference): Param returns
//   text, is case-sensitive, read at launch, reserved names; LaunchTarget and ConfirmExit limits when embedded.
// - Support "Troubleshooting startup or sign-in issues for Power Apps" (ms.date 03/12/2026): repeated sign-in prompts in
//   SharePoint and Teams, third-party cookies, Firefox exceptions.
// - "Connect to SQL Server from Power Apps", "Access data in SQL Server" and "View results in SQL Server"
//   (canvas-apps/connections/sql-connection-*): stored procedures in Power Fx, Safe to use for galleries and tables,
//   ResultSets.Table1, no paging, under 10,000 records, Refresh doesn't work, dynamic results, triggers, views, primary keys.
// - Release plan "Make direct calls to SQL Server stored procedures" (2023 wave 2): preview March 10, 2024, GA June 2024.
// - "Canvas apps and Git integration" (power-platform/alm/git-integration/canvas-apps-git-integration), "Power Apps YAML"
//   (canvas-apps/power-apps-yaml), "pac canvas" CLI reference (pack and unpack deprecated), Git integration overview, and
//   the "Git integration is generally available" Power Platform blog post (April 22, 2025).
// - "Connect to Excel from Power Apps" (connections/connection-excel): table required, cloud storage only, upload to
//   Dataverse, 5 GB, first 20 rows; "Connect to cloud storage" (cloud-storage-blob-connections): sharing Excel files,
//   calculated columns; "Export and Import controls" (controls/control-export-import): Import reads only files made by
//   Export, export not supported in browsers, security warning; "Import or export data from Dataverse"
//   (data-platform/data-platform-import-export): Excel or CSV, Environment Maker role, primary key for updates,
//   unsupported types and system columns, not in the Developer Plan.
// - "Run canvas and model-driven apps on Power Apps mobile" (mobile/run-powerapps-on-mobile) and "Troubleshoot issues
//   for Power Apps mobile" (mobile/powerapps-mobile-troubleshoot): install, sign in, Home, All apps, Favorites, Pin to
//   Home on Android, Siri shortcuts on iOS 14 or later, empty app list, sign-in errors, app resets, SharePoint
//   attachments, offline app list, Intune.

const published = "2026-12-25";
const eyebrow = "Power Apps how-to";

const g = (slug: string, label: string) => `[${label}](/guides/${slug})`;
const e = (slug: string, label: string) => `[${label}](/errors/${slug})`;

const shareDoc = canvasDoc("share-app", "Share a canvas app with your organization");
const guestDoc = canvasDoc("share-app-guests", "Share a canvas app with guest users");
const envGroupDoc = learnDoc("power-platform/admin/control-user-access", "Control user access to environments: security groups and licenses");
const accessDoc = learnDoc("power-platform/admin/troubleshooting-user-needs-read-write-access-organization", "Troubleshoot: user can't access an environment");
const meLicensingDoc = learnDoc("power-platform/admin/managed-environment-licensing", "Licensing requirements for managed environments");
const commonIssuesDoc = learnDoc("troubleshoot/power-platform/power-apps/create-and-use-apps/common-issues-and-resolutions", "Common issues and resolutions for Power Apps");
const startupDoc = learnDoc("troubleshoot/power-platform/power-apps/sign-in/troubleshooting-startup-issues", "Troubleshooting startup or sign-in issues for Power Apps");
const webPartDoc = learnDoc("power-apps/user/powerapps-web-part", "Run a canvas app from a SharePoint page");
const webPartSupport = { href: "https://support.microsoft.com/en-us/sharepoint/sites-pages/use-the-power-apps-web-part", label: "Use the Power Apps web part (Microsoft Support)" };
const embedDoc = canvasDoc("embed-apps-dev", "Embed canvas apps into websites and other services");
const paramDoc = powerFxDoc("reference/function-param", "Launch and Param functions");
const appObjectDoc = powerFxDoc("reference/object-app", "App object in Power Apps");
const sqlDoc = canvasDoc("connections/connection-azure-sqldatabase", "Connect to SQL Server from Power Apps");
const sqlAccessDoc = canvasDoc("connections/sql-connection-access-data", "Access data in SQL Server from Power Apps");
const sqlResultsDoc = canvasDoc("connections/sql-connection-view-results", "View results in SQL Server");
const spReleaseDoc = learnDoc("previous-versions/power-platform/release-plan/2023wave2/power-apps/power-app-make-direct-calls-sql-server-stored-procedures", "Release plan: direct calls to SQL Server stored procedures");
const gitCanvasDoc = learnDoc("power-platform/alm/git-integration/canvas-apps-git-integration", "Canvas apps and Git integration");
const yamlDoc = canvasDoc("power-apps-yaml", "Power Apps YAML source code");
const pacCanvasDoc = learnDoc("power-platform/developer/cli/reference/canvas", "pac canvas (Power Platform CLI reference)");
const gitOverviewDoc = learnDoc("power-platform/alm/git-integration/overview", "Overview of Git integration in Power Platform");
const gitGaBlog = { href: "https://www.microsoft.com/en-us/power-platform/blog/power-apps/git-integration-is-generally-available/", label: "Git integration is generally available (Power Platform blog, April 2025)" };
const excelDoc = canvasDoc("connections/connection-excel", "Connect to Excel from Power Apps");
const cloudStorageDoc = canvasDoc("connections/cloud-storage-blob-connections", "Connect to cloud storage from Power Apps");
const importControlDoc = canvasDoc("controls/control-export-import", "Export and Import controls in Power Apps");
const dataverseImportDoc = learnDoc("power-apps/maker/data-platform/data-platform-import-export", "Import or export data from Dataverse");
const mobileRunDoc = learnDoc("power-apps/mobile/run-powerapps-on-mobile", "Run canvas and model-driven apps on Power Apps mobile");
const mobileTroubleDoc = learnDoc("power-apps/mobile/powerapps-mobile-troubleshoot", "Troubleshoot issues for Power Apps mobile");
const platformsDoc = learnDoc("power-apps/limits-and-config#supported-platforms-for-running-apps-by-using-the-power-apps-mobile-app", "Supported platforms for the Power Apps mobile app");

// 1. Why can't users open my app?

const cantOpenGuide: Guide = {
  slug: "power-apps-users-cant-open-app",
  title: "Why can't users open my Power App? A symptom-by-symptom fix list",
  shortTitle: "Users can't open my app",
  description: "The app works for you but not for your users. Match what they see to the cause: not shared or not published, no licence, the environment's security group, a data policy, data permissions, guest access or sign-in, and what changes for managed environments in February 2027.",
  eyebrow,
  keywords: [
    "users can't open Power App",
    "Power Apps app not working for other users",
    "This app cannot be found Power Apps",
    "You can't open apps in this environment",
    "You need a Power Apps license to use this app",
    "Power Apps guest user can't open app",
    "Power Apps shared app not showing"
  ],
  published,
  updated: published,
  quickAnswer: "Start with what the user actually sees. If the app isn't in their list, it isn't shared with them, they aren't a member of the security group you shared with, or you haven't published. If the app opens but shows errors or empty galleries, they can't reach the data. A licence message means they need a Power Apps licence, and from February 2027 unlicensed users can't open apps in managed environments at all. A message about the environment's security group means an admin must add them to that group.",
  sections: [
    section(
      "triage",
      "Find the symptom",
      table(
        ["What the user sees", "Most likely cause", "Fix"],
        ["The app isn't in their app list, or the link says the app can't be found", "The app isn't shared with them", "Share it with the person or a security group they're a direct member of. See " + g("share-power-apps-canvas-app", "share a canvas app")],
        ["They open it but get your old version", "You saved but didn't publish", "Publish the app. Users only run the published version"],
        ["You can't open apps in this environment. You aren't a member of the environment's security group.", "The environment has a security group and they aren't in it", "Ask an admin to add them to the environment's security group"],
        ["This app requires a valid Power Apps license. Request a license from your admin.", "No qualifying licence for an app in a managed environment", "Assign a Power Apps Premium licence or per app cover. See " + g("power-apps-managed-environment-license-requirement-2027", "the managed environment licence change")],
        ["You need a Power Apps license to use this app.", "From February 2027, an unlicensed user in a managed environment", "Assign a licence. The app opens again once the licence is detected"],
        ["It looks like this app isn't compliant with the latest data loss prevention policies.", "A data policy blocks a combination of connectors the app uses", e("app-not-compliant-data-loss-prevention-policies", "Fix the data policy error")],
        ["The app opens, but galleries are empty or show permission errors", "They have the app, but not the data", "Share the SharePoint list, the Excel file or a Dataverse security role. See " + e("you-dont-have-permission-to-view-this-data", "You don't have permission to view this data")],
        ["You don't have the correct permissions to use a connection.", "The app uses a shared connection that isn't a secure implicit connection", e("you-dont-have-correct-permissions-to-use-a-connection-power-apps", "Fix the connection permission error")],
        ["A blank page, a sign-in loop or thirdPartyCookiesBlocked", "The browser blocks cookies or storage that Power Apps needs", e("thirdpartycookiesblocked-power-apps-something-went-wrong", "Allow cookies for Power Apps")],
        ["The app was shared a minute ago and isn't there yet", "Sharing can take a moment", "Wait a few moments and refresh the app list"]
      ),
      p("If you can, ask for a screenshot. The exact wording tells you which row you're on, and most of these messages are worded differently enough to tell apart.")
    ),
    section(
      "sharing",
      "Not shared, or shared the wrong way",
      ul(
        "Users only ever run the **published** version. Microsoft says you must save the app to the cloud, not locally, and publish it before you share, and publish again after every change you want people to see.",
        "You can share with people or with a **Microsoft Entra security group**. You can't share with a distribution group.",
        "Members must be **direct members** of the security group. Microsoft notes that a group owner who isn't also a member doesn't get the app.",
        "A Microsoft 365 group works only after it's security enabled.",
        "In a managed environment, an admin can set **sharing limits** that restrict how widely makers can share canvas apps. If the Share panel won't accept a group or a number of people, check those limits with your admin."
      ),
      note("Test with a colleague who has the same access as your users, not with another maker or an admin. Power Platform administrators can sign in to environments that a normal user can't, so they hide security group problems.")
    ),
    section(
      "licence",
      "Licences, and what changes in February 2027",
      p("Apps that use only standard connectors such as SharePoint, Excel and Outlook run on the Power Apps rights that come with Microsoft 365. Apps that use Dataverse, a premium connector or a premium component such as the map or address input control need a premium Power Apps licence for each user, or per app cover for the environment."),
      p("Managed environments add a second rule. Every user who runs an app there needs a qualifying licence, such as Power Apps Premium, Power Automate Premium or a qualifying Dynamics 365 licence, even for an app that uses only standard connectors. Since June 2026, unlicensed users have seen an in-app notice that moves from informational to warning to error a week apart."),
      table(
        ["Stage", "What the user sees"],
        ["Informational, then warning", "This app requires a valid Power Apps license. Request a license from your admin."],
        ["Error", "Action required: This app requires a valid Power Apps license. Request a license from your admin for continued access."],
        ["From February 2027", "The app doesn't open: You need a Power Apps license to use this app."]
      ),
      p("Microsoft says apps aren't removed and access comes back once a licence is detected. Users can select **Request License** to send a request to the tenant admin. Admins can download the **Users requiring licenses in Managed Environments** report from the licensing pages of the Power Platform admin center to see who will be affected."),
      note("A Developer Plan doesn't count for running apps in a managed environment, and trial licences last 30 days.")
    ),
    section(
      "environment",
      "The environment's security group",
      p("An admin can tie an environment to a Microsoft Entra security group. Then only licensed members of that group become users of the environment. Microsoft is explicit that you can share a canvas app with people outside the group, but they can't run it until they're members. They see this message:"),
      code("You can't open apps in this environment. You aren't a member of the environment's security group.", "Message"),
      ul(
        "Ask an admin to add the user to the environment's security group. Adding them to the group adds them to the environment.",
        "If the app uses Dataverse, they also need at least one security role in that environment. Without one, they see a screen saying they have no roles.",
        "Licence, group and role changes can take a while to sync. Microsoft suggests re-adding the user to the environment in the Power Platform admin center to force it."
      )
    ),
    section(
      "data",
      "The app opens, but the data doesn't",
      p("Sharing the app doesn't share its data. Each user connects with their own account, so they need their own access to every data source."),
      table(
        ["Data source", "Give users"],
        ["SharePoint list", "Read access to the list, or edit access if they add or change items"],
        ["Excel file in OneDrive for Business", "Access to the file itself"],
        ["Dataverse", "A security role, which you can assign in the share panel if you're a System Administrator"],
        ["SQL Server or another connection you shared", "Nothing extra if it's a secure implicit connection. SQL Server with Microsoft Entra authentication needs each user's own database access"]
      ),
      p("A flow the app calls asks each user to confirm its connections the first time. See " + g("call-power-automate-flow-from-power-apps", "call a flow from Power Apps") + ".")
    ),
    section(
      "guests",
      "Guest users from another organisation",
      ul(
        "Guests sign in through Microsoft Entra B2B. External collaboration has to be allowed in your tenant, and the guest is added there before you share.",
        "A guest needs a licence that matches the app. Power Apps rights that come with Office cover standard connectors only. Per user plans are recognised across tenants in the public cloud; per app plans aren't, because they belong to an environment in your tenant.",
        "An app that uses Dataverse needs the guest to be licensed in the tenant where the Dataverse data is.",
        "Guests should open the app in a separate browser or an InPrivate window, so they aren't signed in as their home account.",
        "Power Apps Mobile doesn't support guests who sign in through Microsoft Entra direct federation. In the mobile app, guests can switch directory to see apps shared from your tenant.",
        "As for anyone else, the data sources must be shared with the guest too."
      )
    ),
    section(
      "checklist",
      "Before you tell users it's ready",
      code(`[ ] App saved to the cloud and published
[ ] Shared with the users or a security group they're direct members of
[ ] Users are in the environment's security group, if it has one
[ ] Users have the right licence (premium app, or any app in a managed environment)
[ ] Data shared: SharePoint list, Excel file, Dataverse security role
[ ] App passes the environment's data policies
[ ] Tested by someone with a normal user's access`, "Checklist")
    )
  ],
  faqs: [
    { question: "Why does my Power App work for me but not for other users?", answer: "Usually because sharing the app doesn't share its data. Each user needs their own access to the SharePoint list, Excel file or Dataverse tables. Also check that you published the app and that users have the licence it needs." },
    { question: "What does You can't open apps in this environment mean?", answer: "The environment is tied to a Microsoft Entra security group and the user isn't a member. You can share an app with them, but they can't run it until an admin adds them to that group." },
    { question: "Will users be blocked from Power Apps in February 2027?", answer: "Only in managed environments, and only users without a qualifying licence. From February 2027 they see You need a Power Apps license to use this app until a licence is assigned. Apps in environments that aren't managed keep the existing licence rules." },
    { question: "Can I share a Power App with a distribution list?", answer: "No. Share with people or with a Microsoft Entra security group. Microsoft 365 groups must be security enabled first." },
    { question: "Can guest users run my canvas app?", answer: "Yes, through Microsoft Entra B2B, if they have a licence that matches the app and access to its data sources. Power Apps per app plans aren't recognised across tenants." }
  ],
  relatedTools: ["error-message-finder"],
  relatedPatterns: ["role-based-button-visibility-sharepoint-security-list"],
  relatedLinks: [
    { href: "/guides/share-power-apps-canvas-app", label: "Share a canvas app" },
    { href: "/guides/power-apps-managed-environment-license-requirement-2027", label: "Managed environment licence requirement" },
    { href: "/guides/power-platform-licensing-for-makers", label: "Licensing for makers" },
    { href: "/guides/power-apps-guides-by-task", label: "Power Apps guides by task" }
  ],
  sources: [shareDoc, guestDoc, envGroupDoc, accessDoc, meLicensingDoc, commonIssuesDoc]
};

// 2. Embed a canvas app on a SharePoint page

const sharePointWebPartGuide: Guide = {
  slug: "power-apps-embed-canvas-app-sharepoint-page",
  title: "Embed a canvas app on a SharePoint page with the Power Apps web part",
  shortTitle: "Canvas app on a SharePoint page",
  description: "Add a canvas app to a modern SharePoint page with the Power Apps web part, size it for the page layout, pass values to it with URL parameters and Param, and get permissions and sign-in right for the people who visit the page.",
  eyebrow,
  keywords: [
    "Power Apps web part SharePoint",
    "embed Power App in SharePoint page",
    "App web link or ID",
    "Power Apps web part parameters",
    "Param function SharePoint",
    "Power Apps web part sign in every time",
    "Power Apps web part size"
  ],
  published,
  updated: published,
  quickAnswer: "Edit the SharePoint page, add the Power Apps web part from the toolbox, select Add an app and paste the app's web link or ID from its Details tab in Power Apps. Drag the web part's resize handle to fit the app. To pass values, add them to the link as parameters and read them in the app with Param, which always returns text. The web part doesn't grant access: everyone who visits the page needs the app shared with them, and access to its data.",
  sections: [
    section(
      "when",
      "When to use the web part",
      table(
        ["You want", "Use"],
        ["A small app on an intranet or team site page, such as a request form or a lookup", "The Power Apps web part"],
        ["To replace the form people see when they add or edit a list item", g("power-apps-customize-sharepoint-list-form", "Customise the SharePoint list form") + " instead"],
        ["The app in a website that isn't SharePoint", "An iframe with the app's play address. See the section on other sites below"],
        ["The app as a tab in Teams", g("power-apps-add-canvas-app-to-teams", "Add a canvas app to Teams")]
      ),
      p("The web part runs canvas apps only, not model-driven apps. It works on modern SharePoint pages in Microsoft 365 and isn't available in SharePoint Server 2019.")
    ),
    section(
      "add",
      "Add the app to a page",
      ol(
        "In Power Apps, select **Apps**, select the app, and open its **Details** tab. Copy the **Web link**, or the **App ID**.",
        "On the SharePoint page, select **Edit** at the top right.",
        "Open the toolbox, select **See all web parts**, and select or drag **Power Apps** onto the page.",
        "Select **Add an app**, and paste the link or ID into **App web link or ID** in the property pane.",
        "Republish the page."
      ),
      note("Share and publish the app before you add it. The page shows the published version, and anyone the app isn't shared with can't run it there.")
    ),
    section(
      "size",
      "Make it fit",
      p("The web part has no width or height setting. If the app is cut off or too small, drag the resize handle at the lower right of the web part. Choose the page section to suit the app's shape:"),
      table(
        ["App layout", "Page section that fits"],
        ["Portrait (phone layout)", "A one-third column or a three-column section"],
        ["Landscape (tablet layout)", "A one-column section"]
      ),
      p("A responsive app, built with containers and widths based on `Parent.Width`, copes best with the range of sizes a page can give it.")
    ),
    section(
      "parameters",
      "Pass values into the app",
      p("You can add your own parameters to the end of the web link. If the link already has a query string, such as `?tenantId=...`, add each parameter with `&`. If it has none, start the first with `?`. URL-encode names and values that contain spaces or special characters."),
      code(`https://apps.powerapps.com/play/<app id>?tenantId=<tenant id>&department=Finance&site=London`, "Web link with two parameters"),
      p("In the app, read them with **Param**. It always returns text, returns blank when the parameter wasn't passed, and parameter names are case-sensitive."),
      code(`// App.Formulas (named formulas)
fxDepartment = Coalesce(Param("department"), "All");
fxSite = Coalesce(Param("site"), "All");

// Gallery.Items
Filter(
    Requests,
    (fxDepartment = "All" || Department = fxDepartment) &&
    (fxSite = "All" || Site = fxSite)
)`, "Power Fx"),
      ul(
        "Values are read when the app starts. To change them, the app has to be loaded again.",
        "Use `Value()` to turn a number parameter into a number.",
        "Don't name your own parameters after the ones Power Apps reserves, such as `source`, `screenColor`, `hidenavbar`, `locale`, `tenantId` or `theme`. The Param reference lists them all.",
        "The parameters are part of the link you type into the web part, so each page passes fixed values. That's how one app can serve several department pages, each with its own filter."
      ),
      note("In Power Apps Studio there are no parameters, so Param returns blank. The Coalesce defaults above let you build and test without them.")
    ),
    section(
      "access",
      "Permissions and sign-in",
      ul(
        "Putting an app on a page doesn't give anyone access to it. Share the app with the same people, or the same security group, who can see the page.",
        "Share the data too: the list, library or Dataverse tables the app uses. See " + g("power-apps-users-cant-open-app", "why users can't open my app") + ".",
        "If people are asked to sign in every time they open the page, their browser is blocking third-party cookies or site data for Power Apps. Microsoft's fix is to allow cookies for Power Apps. In Firefox, add the SharePoint site to the **Enhanced Tracking Protection** exceptions. See " + "[thirdPartyCookiesBlocked](/errors/thirdpartycookiesblocked-power-apps-something-went-wrong).",
        "Microsoft also suggests checking that the browser's **Third-party Storage Partitioning** flag is disabled if sign-in or sign-out behaves oddly in embedded apps."
      )
    ),
    section(
      "limits",
      "What behaves differently on a page",
      table(
        ["Feature", "In the web part"],
        ["Launch with a LaunchTarget other than New", "Not supported in embedded apps and can behave unexpectedly. Open links in a new tab"],
        ["ConfirmExit", "Doesn't work when the app is embedded in SharePoint"],
        ["Screen readers and keyboard navigation", "Microsoft says the web part doesn't support them yet. Give keyboard and screen reader users a direct link to the app as well"],
        ["Model-driven apps", "Not supported"]
      )
    ),
    section(
      "other-sites",
      "Embedding on a site that isn't SharePoint",
      p("For another website, Microsoft documents an iframe pointing at the app's play address, with optional `tenantid`, `screenColor` and `source` parameters and your own parameters after them. Only users in the same tenant can run it, and people signed in with Microsoft Entra ID don't need to sign in again."),
      code(`<iframe width="800" height="600"
  src="https://apps.powerapps.com/play/<app id>?source=website&screenColor=rgba(0,120,212,1)"
  allow="geolocation; microphone; camera"></iframe>`, "HTML"),
      p("The `allow` attribute lets the app use location, the microphone and the camera in Chrome. If the app uses Launch to open a page, users may need to allow pop-ups.")
    )
  ],
  faqs: [
    { question: "How do I add a Power App to a SharePoint page?", answer: "Edit the page, add the Power Apps web part, select Add an app and paste the app's web link or app ID from the Details tab in Power Apps. Then republish the page." },
    { question: "How do I pass a parameter to a Power App in SharePoint?", answer: "Add it to the web link in the web part, with & if the link already has a query string or ? if it doesn't. Read it in the app with Param(\"name\"), which returns text and is case-sensitive." },
    { question: "Why do users have to sign in to the Power Apps web part every time?", answer: "Their browser is blocking third-party cookies or site data that Power Apps needs inside SharePoint. Allow cookies for Power Apps, or in Firefox add the SharePoint site to the Enhanced Tracking Protection exceptions." },
    { question: "Does the Power Apps web part give people access to the app?", answer: "No. Everyone who views the page must have the app shared with them and have access to its data sources." },
    { question: "Can I put a model-driven app in the Power Apps web part?", answer: "No. The web part supports canvas apps only." }
  ],
  relatedTools: ["power-fx-formatter"],
  relatedPatterns: ["sharepoint-site-navigation-for-business-apps"],
  relatedLinks: [
    { href: "/guides/share-power-apps-canvas-app", label: "Share a canvas app" },
    { href: "/guides/power-apps-customize-sharepoint-list-form", label: "Customise a SharePoint list form" },
    { href: "/guides/power-fx-named-formulas-explained", label: "Named formulas explained" },
    { href: "/guides/power-apps-guides-by-task", label: "Power Apps guides by task" }
  ],
  sources: [webPartDoc, webPartSupport, embedDoc, paramDoc, appObjectDoc, startupDoc]
};

// 3. SQL Server stored procedures from Power Fx

const storedProcGuide: Guide = {
  slug: "power-apps-sql-server-stored-procedures-power-fx",
  title: "Call SQL Server stored procedures directly from Power Apps with Power Fx",
  shortTitle: "SQL stored procedures in Power Fx",
  description: "Add a SQL Server stored procedure to a canvas app, call it with a record of parameters, read ResultSets, type dynamic results, decide when it's safe for galleries, and choose between a stored procedure, a view and a Power Automate flow.",
  eyebrow,
  keywords: [
    "Power Apps stored procedure",
    "call stored procedure Power Fx",
    "Power Apps SQL ResultSets Table1",
    "Safe to use for galleries and tables",
    "Power Apps SQL view vs stored procedure",
    "Power Apps stored procedure dynamic results",
    "Power Apps SQL trigger Patch fails"
  ],
  published,
  updated: published,
  quickAnswer: "In the Data pane, add the SQL Server connection and pick the stored procedure from its list. Call it as Connection.dboProcedureName({ param1: value }), where the schema name is joined to the front of the procedure name. Read rows from .ResultSets.Table1, usually into a variable with Set, because Refresh doesn't work on stored procedures. Mark a procedure Safe to use for galleries and tables only if it has no side effects and returns a modest amount of data.",
  sections: [
    section(
      "when",
      "Stored procedure, view, table or flow?",
      table(
        ["Use", "When", "Watch for"],
        ["The table directly", "Simple reads and writes to one table with a primary key", "Delegation rules apply. See " + g("power-apps-delegation-sql-server", "delegation with SQL Server")],
        ["A view", "A read-only join or summary that a gallery can page through", "Views only support queries, not updates"],
        ["A stored procedure from Power Fx", "Writes that touch several tables, business rules the database owns, tables with triggers, or a filtered result computed on the server", "Results aren't paged, and Refresh doesn't work on them"],
        ["A stored procedure from a flow", "Long or asynchronous work, or one step in a larger business process", "Slower round trip. See " + g("power-automate-sql-server-quick-start", "SQL Server in Power Automate")]
      ),
      p("Microsoft notes two cases where you must use a procedure: a table without a primary key is read-only in Power Apps, and a table that has a trigger can't be updated with the direct pattern such as `Submit()` or `Patch()`."),
      note("SQL Server is a premium connector, so every user of the app needs a premium Power Apps licence.")
    ),
    section(
      "add",
      "Add the procedure to the app",
      ol(
        "In Power Apps Studio, open **Data** and select **Add data**.",
        "Choose **SQL Server** and an existing connection, or create one.",
        "Pick the database. The list shows tables, views and stored procedures. Select the procedures you need.",
        "Decide whether to mark each one **Safe to use for galleries and tables** (see below)."
      ),
      p("Microsoft says calling stored procedures also works with secure implicit connections.")
    ),
    section(
      "call",
      "Call it",
      p("The schema name is joined to the front of the procedure name without a dot, and the connection name comes first. Parameters go in as a record of name and value pairs. So the procedure `dbo.newlibrarybook` on a connection called `Paruntimedb` is called like this:"),
      code(`Paruntimedb.dbonewlibrarybook({ book_name: "Dune" })`, "Naming"),
      code(`// Button.OnSelect: run the procedure, then reload the list
IfError(
    Paruntimedb.dbonewlibrarybook({
        book_name: txtTitle.Text,
        author: txtAuthor.Text,
        copies: Value(txtCopies.Text)
    }),
    Notify("Couldn't save the book: " & FirstError.Message, NotificationType.Error)
);
Set(
    gblBooks,
    Paruntimedb.dbospshowalllibrarybooks().ResultSets.Table1
)`, "Power Fx"),
      ul(
        "Convert values to the type the procedure expects. Text from an input needs `Value()` before it goes into an integer parameter.",
        "A procedure that returns several result sets gives you `Table1`, `Table2` and so on under `ResultSets`.",
        "Set the gallery's **Items** to the variable, `gblBooks`, and reload it with the same `Set` after every change. `Refresh()` only works on tabular data sources, not on procedures."
      )
    ),
    section(
      "safe",
      "Safe to use for galleries and tables",
      p("When you mark a procedure as safe, you can bind it straight to a gallery or table's **Items**. Power Apps then calls it whenever it refreshes the control, and you can't control when that is. Microsoft says to mark a procedure safe only if:"),
      ol(
        "Calling it has **no side effects**, so it only reads.",
        "It returns a **modest amount of data**."
      ),
      p("Anything that inserts, updates or deletes should stay unmarked and be called from a behaviour formula such as **OnSelect**.")
    ),
    section(
      "rows",
      "Row limits and delegation",
      p("A procedure call is an action, not a tabular query. It isn't paged in 100-row blocks like a table or view, and the data row limit doesn't cut it off. Everything it returns comes back in one go. Microsoft recommends bringing back fewer than 10,000 records for performance."),
      ul(
        "Do the filtering in the procedure. Pass the search text, status or date range as parameters, and let SQL Server return only what the screen needs.",
        "Filtering or sorting the result in Power Fx afterwards happens on the device, on the rows you already downloaded.",
        "For a long, scrollable list that grows, a view or the table with delegable filters usually suits better, because the gallery pages through it."
      )
    ),
    section(
      "dynamic",
      "When the result is dynamic",
      p("Power Apps reads the shape of a procedure's result ahead of time. If the shape can change, which is common in procedures that use temporary tables, the result is marked dynamic and you can't use it directly. Give it a type yourself:"),
      code(`Set(varResults, Paruntimedb.dbogetbookreport({ category: "Fiction" }).ResultSets);
Set(
    gblReport,
    ForAll(
        varResults.Table1,
        {
            BookID: Value(ThisRecord.BookID),
            BookName: Text(ThisRecord.BookName)
        }
    )
)`, "Power Fx"),
      p("The names must match the column names the procedure returns. Open **Monitor** and look at the response body of the call to check them. Better still, keep the procedure's output schema static, which Microsoft recommends.")
    )
  ],
  faqs: [
    { question: "Can Power Apps call a SQL stored procedure without Power Automate?", answer: "Yes. Add the stored procedure from the SQL Server connection in the Data pane and call it in Power Fx with the connection name, a dot, then the schema and procedure names joined together, passing parameters as a record. Microsoft's release plan listed general availability in June 2024." },
    { question: "How do I get the rows a stored procedure returns?", answer: "Add .ResultSets.Table1 to the end of the call and store it in a variable with Set. Further result sets are Table2, Table3 and so on." },
    { question: "Why doesn't Refresh work on my stored procedure?", answer: "Refresh only works with tabular data sources. A stored procedure is an action, so call it again and store the result in a variable." },
    { question: "Are stored procedure results limited to 500 rows?", answer: "No. Procedure calls aren't paged or cut at the data row limit. Microsoft recommends returning fewer than 10,000 records for performance, so filter inside the procedure." },
    { question: "What does Safe to use for galleries and tables do?", answer: "It lets you bind the procedure directly to a gallery or table, which then calls it whenever the control refreshes. Only use it for procedures with no side effects that return a modest amount of data." }
  ],
  relatedTools: ["power-fx-formatter", "power-apps-delegation-checker"],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/power-apps-delegation-sql-server", label: "Delegation with SQL Server" },
    { href: "/guides/power-automate-sql-server-quick-start", label: "SQL Server in Power Automate" },
    { href: "/guides/choose-data-source-power-apps", label: "Choose a data source" },
    { href: "/guides/power-apps-guides-by-task", label: "Power Apps guides by task" }
  ],
  sources: [sqlDoc, sqlAccessDoc, sqlResultsDoc, spReleaseDoc]
};

// 4. Canvas app source control

const canvasGitGuide: Guide = {
  slug: "power-apps-canvas-app-git-source-control-pa-yaml",
  title: "Canvas app source control: Git integration and .pa.yaml files",
  shortTitle: "Canvas apps in Git",
  description: "How canvas apps are stored in Git: the .pa.yaml source files, how Power Platform Git integration commits them when you publish, what you can and can't edit in the repository, how to get the source without Git integration, and which older formats and commands are retired.",
  eyebrow,
  keywords: [
    "canvas app source control",
    "Power Apps Git integration canvas app",
    "pa.yaml",
    "Power Apps YAML source code",
    "pac canvas unpack deprecated",
    "canvas app commit to Git",
    "msapp source code"
  ],
  published,
  updated: published,
  quickAnswer: "Canvas apps are stored as .pa.yaml files: App.pa.yaml, one file per screen and one per component, in a Src folder. With Power Platform Git integration on the solution, those files appear in the repo's canvas apps folder without any conversion. Changes become available to commit when you publish the app, not when you save. You can make minor edits in the repo, except in apps with code components. Without Git integration, pac canvas download with -d extracts the same files. pac canvas pack and unpack are deprecated.",
  sections: [
    section(
      "what",
      "What the source looks like",
      p("A `.msapp` file is a package of files, and the app's source code inside it is a set of `.pa.yaml` files. Microsoft lists this as the active format, designed to be human-readable and to work with source control."),
      table(
        ["File", "What it holds"],
        ["`Src/App.pa.yaml`", "The App object: App.Formulas, OnStart, StartScreen and other app properties"],
        ["`Src/<screen name>.pa.yaml`", "One file per screen, with every control and formula on it"],
        ["`Src/Component/<component name>.pa.yaml`", "One file per component"]
      ),
      code(`Screens:
  scrRequests:
    Children:
      - btnSave:
          Control: Classic/Button
          Properties:
            Text: ="Save"
            OnSelect: =SubmitForm(frmRequest)`, "A screen file, simplified"),
      note("Only the `.pa.yaml` files in `Src` are source code. Microsoft says the JSON files in the package aren't stable between save and load, so don't commit or review them as source.")
    ),
    section(
      "git",
      "With Power Platform Git integration",
      p("Git integration connects a Dataverse environment or solution to an Azure DevOps or GitHub repository from the **Solutions** area. Microsoft made it generally available in April 2025 and says it replaces the older experimental Git version control that was built into Power Apps Studio. If you still use that, Microsoft recommends moving to the new integration. Setup, binding and requirements are in " + g("dataverse-git-integration", "Dataverse Git integration") + "."),
      ol(
        "Put the canvas app in an unmanaged solution that's connected to Git.",
        "Edit the app in Power Apps Studio as usual.",
        "**Publish** the app. Microsoft says changes aren't available to commit until you publish.",
        "In the solution, open **Source control**, review the changed files and commit."
      ),
      p("In the repository, the app's source sits in the solution's canvas apps folder as `.pa.yaml` files, so pull requests show changed formulas line by line."),
      note("Microsoft recommends using Git integration with development environments, and deploying to test and production with builds and pipelines rather than connecting those environments to Git.")
    ),
    section(
      "edit",
      "Editing in the repository",
      ul(
        "Microsoft says you can make **minor edits** directly in the repository. They're applied to the app when you pull the changes into your environment, so treat any code in your branch as a published app.",
        "**Not with code components.** If the app contains code components, you can't edit its `.pa.yaml` files in the repo. Editing them stops the app from running. If it happens, load the previous version of the app from the maker portal.",
        "Microsoft's GA announcement introduced direct `.pa.yaml` editing as a preview capability. Keep edits small, such as a formula fix or a renamed variable, and open the app in Studio afterwards to check it.",
        "Outside Git integration, the YAML in a `.msapp` is read-only. Power Apps ignores changes to it, and it isn't used when the app loads."
      )
    ),
    section(
      "without-git",
      "Getting the source without Git integration",
      p("To review an app or keep a copy in your own repository, extract the source from the app package:"),
      code(`# List apps in the environment you're signed in to
pac canvas list

# Download an app and extract its source files
pac canvas download --name "Request Hub" --extract-to-directory ./src/RequestHub`, "Power Platform CLI"),
      p("A `.msapp` is also a zip archive, so you can unzip a saved copy and read its `Src` folder. Microsoft documents `Expand-Archive` in PowerShell for this."),
      p("For a step-by-step review workflow, see the " + "[canvas app source code review pattern](/patterns/canvas-app-source-code-review-pac-canvas).")
    ),
    section(
      "retired",
      "Formats and commands to stop using",
      table(
        ["Item", "Status"],
        ["`.pa.yaml` source code", "Active, the current format"],
        ["`.fx.yaml` (experimental format)", "Retired"],
        ["The early preview YAML used by Code view, Copy code and Paste code", "Retired. You can't paste code in the preview format"],
        ["`pac canvas pack` and `pac canvas unpack`", "Deprecated. The Experimental layout will be removed"],
        ["The experimental Git version control in Power Apps Studio", "Replaced by Power Platform Git integration"]
      ),
      p("You can still right-click a control in Studio and use **View code**, **Copy code** and **Paste code** to move controls between apps as text in the current format.")
    ),
    section(
      "tips",
      "Habits that keep history useful",
      ul(
        "Name screens and controls before the app grows. File names and diffs use those names, and `Button1` tells a reviewer nothing. The " + "[naming linter](/tools/power-apps-naming-linter) checks names against a convention.",
        "Publish in small steps with a clear commit message, so each commit is one change.",
        "Split very large apps. Microsoft notes that large canvas apps are the most common cause of commit failures from file size.",
        "Use " + g("power-apps-versions-restore-coauthoring", "versions and restore") + " for quick rollbacks within the environment, and Git for history and review."
      )
    )
  ],
  faqs: [
    { question: "What is a .pa.yaml file?", answer: "It's the source code format for canvas apps: App.pa.yaml for the app, one file per screen and one per component, in the Src folder of the app package. It's human-readable and designed for source control." },
    { question: "Why don't my canvas app changes show up to commit?", answer: "Canvas app changes become available to Git integration when you publish the app, not when you save it. Publish, then open Source control in the solution." },
    { question: "Can I edit .pa.yaml files in Git?", answer: "With Power Platform Git integration you can make minor edits in the repository, and they're applied when you pull. Not if the app has code components. Outside Git integration the YAML is read-only and changes are ignored." },
    { question: "Is pac canvas unpack still supported?", answer: "No. Microsoft's CLI reference says pac canvas pack and unpack are deprecated. Use Git integration, or pac canvas download with --extract-to-directory to get the source files." },
    { question: "Is Git integration for canvas apps generally available?", answer: "Microsoft announced general availability of Power Platform Git integration in April 2025. Direct editing of .pa.yaml files in the repository was introduced as a preview capability." }
  ],
  relatedTools: ["power-apps-naming-linter", "power-fx-formatter"],
  relatedPatterns: ["canvas-app-source-code-review-pac-canvas", "unpack-solution-source-control-git", "developer-environments-per-maker-branching"],
  relatedLinks: [
    { href: "/guides/dataverse-git-integration", label: "Dataverse Git integration" },
    { href: "/guides/power-apps-versions-restore-coauthoring", label: "Versions, restore and co-authoring" },
    { href: "/guides/power-apps-guides-by-task", label: "Power Apps guides by task" }
  ],
  sources: [gitCanvasDoc, yamlDoc, pacCanvasDoc, gitOverviewDoc, gitGaBlog]
};

// 5. Import Excel or CSV data

const importExcelGuide: Guide = {
  slug: "power-apps-import-excel-csv-data-canvas-app",
  title: "Get Excel or CSV data into a canvas app: which way to import it",
  shortTitle: "Import Excel or CSV data",
  description: "The ways to bring spreadsheet data into a canvas app, and what each costs you: connect to an Excel table, paste a small list in as a Power Fx table, load a file into Dataverse, run a dataflow or a flow. Plus why the Import control can't read a CSV file.",
  eyebrow,
  keywords: [
    "Power Apps import Excel",
    "Power Apps import CSV",
    "Power Apps Import control CSV",
    "upload Excel to Power Apps",
    "Power Apps Excel table not formatted as a table",
    "import CSV into Dataverse",
    "Power Apps load spreadsheet data"
  ],
  published,
  updated: published,
  quickAnswer: "Pick by size and by who changes the data. For a small list that rarely changes, paste it into the app as a Power Fx table. To keep working in the spreadsheet, format the data as a table, store the workbook in OneDrive or SharePoint and connect with the Excel Online (Business) connector, but expect the row limit. For larger or shared data, import the Excel or CSV file into a Dataverse table, once from Tables > Import or on a schedule with a dataflow. The Import control isn't for this: it only reads files made by the Export control.",
  sections: [
    section(
      "choose",
      "Choose a way in",
      table(
        ["Way", "Good for", "Watch for"],
        ["Paste the data in as a Power Fx table", "A short list that rarely changes, such as offices or categories", "Changing it means editing and republishing the app"],
        ["Excel Online (Business) connector", "Keeping a workbook in OneDrive or SharePoint that people also edit in Excel", "Data must be an Excel table. No delegation, so the app sees only up to the data row limit"],
        ["Upload the file to a new Dataverse table", "Starting a new app from a spreadsheet", "Premium licence for users. The data is copied, not linked"],
        ["Import into an existing Dataverse table", "A one-off load, or a correction, from Excel or CSV", "Needs the Environment Maker role. Some column types can't be imported"],
        ["A dataflow", "Loading a file into Dataverse again and again", "See " + g("dataverse-dataflows-import-and-sync-data", "dataflows")],
        ["Users upload a file and a flow processes it", "People sending in their own spreadsheets from the app", "More to build, and the flow has to parse the file"]
      ),
      note("Microsoft's Import control sounds like the answer, but it isn't. It only reads the compressed file that an Export control created, which no other program can read. It can't open an Excel or CSV file.")
    ),
    section(
      "paste",
      "Small lists: paste them in as a table",
      p("For a few dozen rows that change a couple of times a year, the simplest app has no data source at all. Turn the rows into a Power Fx table and keep it in a named formula, so every screen can use it and nothing loads at start-up."),
      code(`// App.Formulas
fxOffices = Table(
    { Code: "LDN", Name: "London", Region: "UK" },
    { Code: "MAN", Name: "Manchester", Region: "UK" },
    { Code: "DUB", Name: "Dublin", Region: "Ireland" }
);

// Dropdown.Items
Sort(fxOffices, Name)`, "Power Fx"),
      tool("csv-to-power-fx-table", "Paste CSV or rows copied from Excel and get the Table() formula, with text, numbers and dates typed for you."),
      p("Keep it to small tables. A large table inside a formula makes the app slower to open and harder to maintain, and nobody can change the data without editing the app.")
    ),
    section(
      "excel",
      "Keep the workbook: the Excel connector",
      ol(
        "In Excel, select the data and format it as a **table**, and give the table a clear name such as `Schedule`.",
        "Save the workbook in OneDrive for Business or a SharePoint library. Power Apps can only connect to Excel files in cloud storage.",
        "In Power Apps Studio, add data with the **Excel Online (Business)** connector, browse to the file and select the table.",
        "Share the file itself with your users, not just the app. In OneDrive for Business, share the file rather than its folder."
      ),
      ul(
        "If you see **Not formatted as a table** or **Data type unsupported**, format the data as a table in Excel.",
        "A table with a **calculated column** can't be used to build an app or be added to one.",
        "Excel doesn't support delegation, so filters and counts run only on the rows the app downloads, up to the data row limit (500 by default, 10,000 at most). See " + g("power-apps-delegation-excel", "delegation with Excel") + "."
      ),
      p("Add a refresh button with `Refresh(Schedule)` so users can pick up changes made in the workbook.")
    ),
    section(
      "dataverse",
      "Bigger or shared data: load it into Dataverse",
      p("When the data is larger, has several people editing it, or needs proper security, copy it into a Dataverse table and build the app on that. There are two routes:"),
      table(
        ["Route", "Steps"],
        ["New app from a spreadsheet", "Start with data and upload the Excel file. Power Apps converts it into a Dataverse table, loads the first 20 rows straight away and the rest in the background. Files up to 5 GB"],
        ["Into an existing table", "In Power Apps, open **Tables**, select **Import** > **Import data from Excel**, choose the table, **Upload** the file, check the mapping and select **Import**. Excel and CSV files both work"]
      ),
      ul(
        "Map a key column if you want to **update** existing rows. With no key, every row in the file is added as a new row.",
        "You need the **Environment Maker** security role to import.",
        "Some column types can't be imported, including time zone, multi-select choices, image and file columns, and system columns such as Created On and Owner.",
        "Importing from Excel isn't included in the Power Apps Developer Plan.",
        "Changing a column's type during upload removes values that don't fit the new type."
      ),
      p("If the same file has to be loaded every week, use a dataflow with an alternate key instead, so each refresh updates rows rather than duplicating them: " + "[the dataflow pattern](/patterns/dataverse-dataflow-import-excel-upsert).")
    ),
    section(
      "upload",
      "Let users send in a spreadsheet",
      p("If people need to upload their own file from the app, the app itself can't read the spreadsheet's rows. A common design is to have the app save the file to a SharePoint library or OneDrive folder, and a Power Automate flow read it:"),
      ul(
        "For **Excel**, the flow can read a named table with the Excel Online (Business) actions. The file needs a table, as before. See " + g("power-automate-excel-quick-start", "Excel in Power Automate") + ".",
        "For **CSV**, the flow gets the file content and splits it into rows and columns with expressions, then writes each row to the data source.",
        "Tell the user when it's done, for example by returning a result to the app: " + g("call-power-automate-flow-from-power-apps", "call a flow from Power Apps") + "."
      ),
      note("Check the file before you load it: expected columns, row count and data types. A wrong file uploaded by mistake is much easier to reject than to clean up.")
    ),
    section(
      "import-control",
      "What the Import and Export controls actually do",
      p("The **Export** control saves a collection to a compressed file, and the **Import** control reads that file back into another app or device, for example with `Collect(ImportedProducts, MyData.Data)` in its OnSelect. Microsoft says the file can't be read in any program other than Power Apps, and export isn't supported in web browsers."),
      p("Microsoft also warns that enabling this can expose the app to security vulnerabilities and data leakage, and to import only trusted files. For moving data in from Excel or CSV, use one of the ways above.")
    )
  ],
  faqs: [
    { question: "Can the Power Apps Import control import a CSV or Excel file?", answer: "No. The Import control reads only the compressed file created by an Export control in Power Apps. To bring in Excel or CSV data, connect to an Excel table, import the file into Dataverse, or process it with a flow." },
    { question: "Why does Power Apps say my Excel data isn't formatted as a table?", answer: "The Excel connector only reads Excel tables. In Excel, select the data, format it as a table, give it a name, save the file to OneDrive or SharePoint and add it again." },
    { question: "How do I import a CSV file into Dataverse?", answer: "In Power Apps, open Tables, select Import > Import data from Excel, choose the table, upload the Excel or CSV file, check the mapping and select Import. Map a key column if you want to update existing rows." },
    { question: "Is Excel a good data source for Power Apps?", answer: "For small tables that stay under the data row limit, yes. Excel doesn't support delegation, so larger or growing data belongs in a SharePoint list or a Dataverse table." },
    { question: "How do I put a small list into an app without a data source?", answer: "Write it as a Power Fx Table() in a named formula in App.Formulas. The CSV to Power Fx table tool turns pasted rows into the formula." }
  ],
  relatedTools: ["csv-to-power-fx-table", "excel-to-power-fx"],
  relatedPatterns: ["dataverse-dataflow-import-excel-upsert", "export-collection-to-csv-power-apps"],
  relatedLinks: [
    { href: "/guides/choose-data-source-power-apps", label: "Choose a data source" },
    { href: "/guides/power-apps-delegation-excel", label: "Delegation with Excel" },
    { href: "/guides/dataverse-dataflows-import-and-sync-data", label: "Dataflows into Dataverse" },
    { href: "/guides/power-apps-guides-by-task", label: "Power Apps guides by task" }
  ],
  sources: [excelDoc, cloudStorageDoc, importControlDoc, dataverseImportDoc]
};

// 6. The Power Apps mobile app

const mobileAppGuide: Guide = {
  slug: "power-apps-mobile-app-install-pin-troubleshoot",
  title: "The Power Apps mobile app: install, sign in, pin apps, and fix apps that won't load",
  shortTitle: "Power Apps mobile app",
  description: "Get your canvas and model-driven apps on a phone: install Power Apps mobile, sign in, find and favourite apps, pin one to the home screen on Android and iPhone, and fix an empty app list, sign-in errors, apps that reset and other phone-only problems.",
  eyebrow,
  keywords: [
    "Power Apps mobile app",
    "Power Apps pin to home screen",
    "Power Apps mobile app list empty",
    "Power Apps mobile sign in problem",
    "There was a problem signing you in Power Apps",
    "Your device configuration is preventing sign in",
    "Power Apps app not loading on phone"
  ],
  published,
  updated: published,
  quickAnswer: "Install Power Apps from the App Store or Google Play and sign in with your work account. Apps shared with you appear under All apps; swipe left on one and select Favorite to keep it on Home. To put an app on the home screen, on Android select ... on its tile and Pin to Home; on iPhone with iOS 14 or later, add it to Siri and then add the shortcut to the home screen from the Shortcuts app. If the app list is empty, stay online until it finishes loading. Sign-in errors usually involve Microsoft Authenticator or Intune.",
  sections: [
    section(
      "install",
      "Install and sign in",
      ol(
        "Install **Power Apps** from the Apple App Store or Google Play. There's also a Windows version in the Microsoft Store.",
        "Open it and sign in with your work or school account. If Microsoft Authenticator is on the phone, enter your username and approve the notification it sends.",
        "If your organisation uses a regional cloud, choose the region on the sign-in screen.",
        "The first time you open an app, accept the prompts for its connections and for device features such as the camera or location. The app can't run until you do."
      ),
      note("Power Apps needs a valid licence to sign in. Supported iOS and Android versions are listed on Microsoft's limits and configuration page; check it before rolling the app out to older devices.")
    ),
    section(
      "find",
      "Find your apps",
      table(
        ["Screen", "Shows"],
        ["**Home**", "Apps you used recently and your favourites. You land here after sign-in"],
        ["**All apps**", "Every canvas and model-driven app you can open, yours and shared with you"],
        ["**Favorites**", "Canvas apps you starred. Swipe left on an app and select **Favorite**; swipe again and select **Unfavorite** to remove it"],
        ["**Featured apps**", "Canvas apps your organisation has featured"],
        ["**Recommended apps**", "Apps suggested from groups in your organisation"]
      ),
      ul(
        "Swipe down on any app list to refresh it, for example straight after someone shares an app with you.",
        "**Search** only searches the apps on the screen you're on, so search from **All apps** if you can't find something.",
        "Model-driven apps from non-production environments are hidden by default. Turn on **Show non-production apps** in **Settings** to see them.",
        "If you're a guest in another organisation, switch directory in the app to see apps shared from that tenant."
      )
    ),
    section(
      "pin",
      "Pin an app to the home screen",
      table(
        ["Device", "Steps"],
        ["Android", "Select **...** on the app tile, select **Pin to Home**, and follow the prompts"],
        ["iPhone or iPad, iOS 14 or later", "Create a Siri shortcut for the app in Power Apps mobile: add a phrase to open it and select **Add to Siri**. Then open the **Shortcuts** app, select **...** on the new shortcut, select **Add to Home Screen**, **Add** and **Done**"],
        ["iOS 13 or earlier", "Swipe right on the app, select **Shortcut**, select the pin button, and in Safari select **Add to Home Screen** and **Add**"]
      ),
      p("On iOS 14 and later, Safari no longer supports **Pin to Home**, which is why the Siri shortcut route exists. The Siri shortcut needs Power Apps mobile version 3.20092 or later. You can customise the icon only as far as iOS allows.")
    ),
    section(
      "fix",
      "Fix apps that won't load on a phone",
      table(
        ["What you see", "Cause and fix"],
        ["The app list is empty", "It's still downloading. Stay connected to the internet until the list has fully loaded, then swipe down to refresh. If an app is genuinely missing, it isn't shared with you: see " + g("power-apps-users-cant-open-app", "why users can't open my app")],
        ["There was a problem signing you in", "A Microsoft Authenticator problem. Install Authenticator if you don't have it. If you do, back up its accounts, uninstall Authenticator and Power Apps, reinstall Authenticator and restore the accounts, then reinstall Power Apps and sign in"],
        ["Your device configuration is preventing sign in", "Your IT team requires Intune or an authentication app, and the phone stops Power Apps from opening it. Update and open Authenticator or Company Portal first. On Huawei, Honor or Vivo phones, allow the authenticator app to be launched by other apps in the battery or autostart settings"],
        ["AADSTS53005: Application needs to enforce Intune protection policies", "Ask your admin to confirm Intune app protection policies apply to you. On the phone, remove Microsoft 365 accounts under **Settings** > **General** > **Accounts** and sign in again"],
        ["The app restarts or closes while you use it", "It's using more memory than the phone has. On Android this can look like a crash. Tell the app's maker, who can make it lighter"],
        ["A SharePoint attachment won't download", "Power Apps doesn't support opening authenticated links such as SharePoint attachments in the mobile app, and a browser sign-in doesn't carry over"],
        ["The app isn't in the list when you're offline", "Open it once while online and keep it open for a minute or two, so it's saved to the device"],
        ["Saves or loads fail after you switch away from the app", "The phone can slow or cancel network requests from apps in the background. Keep the app open until it finishes"]
      ),
      p("If none of these fits, sign out from **Settings** and back in, and update the app from the store. Microsoft's support team asks for the exact error, whether it affects only certain devices or roles, whether reinstalling helps, and the device type and OS version.")
    ),
    section(
      "makers",
      "For makers: test and debug on a phone",
      ul(
        "Open the app in Power Apps mobile before you share it. Layout, camera, location and offline behaviour can differ from the browser.",
        "Connect a mobile session to **Monitor** to see the app's network calls and errors from the phone itself. See " + g("power-apps-live-monitor-app-checker", "Live Monitor and App checker") + ".",
        "Keep screens light: fewer controls and less data loaded at start-up mean fewer resets on older phones.",
        "Pinch to zoom doesn't work on input fields by default, so make text inputs big enough to use without zooming.",
        "For your own branded app in the stores rather than Power Apps mobile, see " + g("power-apps-wrap-native-mobile-app", "wrap a canvas app as a native mobile app") + "."
      ),
      note("The Power Automate mobile app was deprecated on August 31, 2026. Power Apps mobile isn't affected and still runs apps that call flows. See " + g("power-automate-notifications-without-mobile-app", "flow notifications without the Power Automate app") + ".")
    )
  ],
  faqs: [
    { question: "How do I pin a Power App to my phone's home screen?", answer: "On Android, select ... on the app tile in Power Apps mobile and choose Pin to Home. On iOS 14 or later, add the app to Siri from Power Apps mobile, then in the Shortcuts app select ... on the shortcut and Add to Home Screen." },
    { question: "Why is my app list empty in Power Apps mobile?", answer: "The list can be empty while it's still downloading, for example on first sign-in or after coming back online. Stay connected until it finishes, then swipe down to refresh. If an app is still missing, it hasn't been shared with you." },
    { question: "Why can't I sign in to Power Apps mobile?", answer: "Most sign-in errors involve Microsoft Authenticator or Intune. Microsoft's fix for There was a problem signing you in is to reinstall Authenticator and Power Apps in order, restoring your Authenticator accounts from backup. You also need a valid licence." },
    { question: "Why does my Power App keep restarting on my phone?", answer: "The app is using more resources than the device has. Ask the app's maker to reduce what it loads; on Android it can look like a crash." },
    { question: "Does Power Apps mobile still work now the Power Automate app is gone?", answer: "Yes. Only the Power Automate mobile app was deprecated, on August 31, 2026. Power Apps mobile still runs canvas and model-driven apps, including ones that call flows." }
  ],
  relatedTools: ["error-message-finder"],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/model-driven-app-mobile-offline", label: "Model-driven apps on mobile and offline" },
    { href: "/guides/power-apps-offline-savedata-loaddata", label: "Canvas apps offline with SaveData and LoadData" },
    { href: "/guides/power-apps-wrap-native-mobile-app", label: "Wrap a canvas app as a mobile app" },
    { href: "/guides/power-apps-guides-by-task", label: "Power Apps guides by task" }
  ],
  sources: [mobileRunDoc, mobileTroubleDoc, platformsDoc]
};

export const round50CanvasGuides: Guide[] = [cantOpenGuide, sharePointWebPartGuide, storedProcGuide, canvasGitGuide, importExcelGuide, mobileAppGuide];
