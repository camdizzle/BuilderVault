import { code, learnDoc, note, ol, p, ul } from "../guides/types";
import type { ErrorPage } from "./types";

// Checked on 2026-12-25 against the SupportArticles-docs repository and Microsoft Learn:
// - "Error Code 2147812097 Invalid License: This application requires a license" (dataverse/environment-app-access/
//   error-when-accessing-app-module, dated 2025-04-17).
// - "We can't find any apps for your role" (dataverse/environment-app-access/we-cannot-find-any-apps-your-role,
//   dated 2025-04-17), plus "Share a model-driven app" and "Troubleshoot user access problems for different
//   environments" (updated 2026-03-30).
// - "String or binary data would be truncated error when deleting records from a custom table" (dataverse/
//   tables-fields-and-relationships/string-or-binary-data-would-be-truncated-error, dated 2025-04-24).
// - "Refresh All doesn't work after exporting app data to a dynamic worksheet" (power-apps/create-and-use-apps/
//   export-dynamic-worksheet-refresh-all, dated 2023-10-25) and "Export data to an Excel dynamic worksheet".
// - "Restore deleted records" developer page (PicklistValueOutOfRangeRecycleBin, 0x80049949) and "Restore deleted
//   Microsoft Dataverse table records (preview)".

const published = "2026-12-25";
const apps = { product: "Power Apps" as const, published, updated: published };
const dv = { product: "Dataverse" as const, published, updated: published };

const kbDv = (page: string, label: string) => learnDoc(`troubleshoot/power-platform/dataverse/${page}`, label);

const invalidLicenseDoc = kbDv("environment-app-access/error-when-accessing-app-module", "\"Invalid License: This application requires a license\" when accessing an app module");
const noAppsDoc = kbDv("environment-app-access/we-cannot-find-any-apps-your-role", "We can't find any apps for your role");
const userAccessDoc = kbDv("environment-app-access/troubleshooting-user-needs-read-write-access-organization", "Troubleshoot user access problems for different environments");
const truncatedDoc = kbDv("tables-fields-and-relationships/string-or-binary-data-would-be-truncated-error", "\"String or binary data would be truncated\" error when deleting records");
const refreshAllDoc = learnDoc("troubleshoot/power-platform/power-apps/create-and-use-apps/export-dynamic-worksheet-refresh-all", "Refresh All doesn't work after exporting app data to a dynamic worksheet");
const dynamicDoc = learnDoc("power-apps/user/export-excel-dynamic-worksheet", "Export to an Excel dynamic worksheet");
const restoreDevDoc = learnDoc("power-apps/developer/data-platform/restore-deleted-records", "Restore deleted records (developer guide)");
const restoreAdminDoc = learnDoc("power-platform/admin/restore-deleted-table-records", "Restore deleted Microsoft Dataverse table records (preview)");
const shareAppDoc = learnDoc("power-apps/maker/model-driven-apps/share-model-driven-app", "Share a model-driven app");
const textColumnDoc = learnDoc("power-apps/maker/data-platform/types-of-fields", "Types of columns");
const licensingDoc = learnDoc("power-platform/admin/about-powerapps-perapp", "About Power Apps per app plans");

const addUsersGuide = { href: "/guides/dataverse-add-users-environment-missing-user", label: "Add users to a Dataverse environment" };
const shareGuide = { href: "/guides/share-model-driven-app-security-roles", label: "Share a model-driven app with security roles" };
const excelGuide = { href: "/guides/model-driven-export-import-excel-templates", label: "Export to Excel, import and Excel templates" };
const recycleGuide = { href: "/guides/dataverse-restore-deleted-records-recycle-bin", label: "Restore deleted Dataverse rows" };
const choicesGuide = { href: "/guides/dataverse-choice-columns-global-local", label: "Choice columns: global and local" };

const invalidLicense: ErrorPage = {
  ...apps,
  slug: "invalid-license-this-app-requires-a-license-power-apps",
  message: "This app requires a license and you don't have the appropriate license to access this app. Please contact your administrator to get the appropriate license assigned, as per details provided.",
  title: "Fix \"Invalid License: This app requires a license\" (error 2147812097)",
  shortTitle: "Invalid License: this app requires a license",
  description: "Why a model-driven or Dynamics 365 app shows Invalid License with error code 2147812097, how to read which licence the technical details ask for, and what to assign so the user can open the app.",
  keywords: [
    "Invalid License This app requires a license",
    "2147812097",
    "you don't have the appropriate license to access this app",
    "User does not have any license to access this app module",
    "Team Member license Customer Service Hub error",
    "model-driven app license error"
  ],
  quickAnswer: "The app is a licensed app module and the person opening it has no licence that includes one of its service plans. The Technical Details name the app and the service plans that would work. An admin assigns one of those licences in the Microsoft 365 admin center. For your own custom canvas or model-driven apps, Microsoft says the user needs a Dynamics 365 Enterprise or Professional licence or a Power Apps per user plan, or the environment needs Power Apps per app plans.",
  variants: [
    "Invalid License",
    "Error Code 2147812097",
    "User does not have any license to access this app module",
    "User does not have a license to access this app module ... A license is required with one of the service plans"
  ],
  meaning: [
    p("Every model-driven app is an app module. Some app modules, such as Dynamics 365 Customer Service Hub, are tied to specific licences. When a user opens one, Dataverse checks that one of their licences includes a service plan the app accepts. If none does, the app refuses to load and shows **Invalid License** with error code 2147812097."),
    p("Expand the error's Technical Details. They name the app's unique name and publisher, and list the service plans that would let the user in:"),
    code(`User does not have a license to access this app module uniqueName=<unique name>
with Id=<Id> from publisher=<publisher name>. A license is required with one of
the service plans: <Service Plan name>: <Service Plan Id>.`, "Technical Details"),
    p("Microsoft's example is a user with a Dynamics 365 Team Members licence opening Customer Service Hub, which needs a Dynamics 365 for Customer Service plan.")
  ],
  causes: [
    ol(
      "**The user has no licence that covers this app.** This is the cause Microsoft documents.",
      "**The user has a lighter licence**, such as Team Members, that only covers certain apps.",
      "**A licence was just assigned**, and the change hasn't synced to the environment yet.",
      "**For a custom app**, the user has neither a Dynamics 365 Enterprise or Professional licence nor a Power Apps per user plan, and the environment has no per app plans allocated."
    )
  ],
  fixes: [
    ol(
      "Copy the service plan names from Technical Details.",
      "In the Microsoft 365 admin center, find a licence that includes one of those plans and assign it to the user.",
      "For your own custom apps, assign a Power Apps per user plan, or allocate Power Apps per app plans to the environment.",
      "Wait for the licence to sync. To pick it up straight away, an admin can add the user to the environment again from **Settings** > **Users + permissions** > **Users** > **Add user** in the Power Platform admin center, which refreshes them.",
      "Have the user sign out, sign in again and reopen the app."
    ),
    note("If the user only needs a Dynamics 365 app occasionally, check what their current licence includes before buying another. Microsoft's Team Members article lists which apps that licence covers.")
  ],
  prevention: [
    ul(
      "Decide which licence each group of users needs before you share an app with them.",
      "Share custom apps only with security roles held by licensed users.",
      "Use per app plans for environments where many people use one or two apps."
    )
  ],
  faqs: [
    { question: "What does error 2147812097 mean?", answer: "It's the Invalid License error: the app requires a licence and the user doesn't have one that includes any of the service plans the app accepts." },
    { question: "Which licence does the user need?", answer: "The Technical Details list the service plans the app accepts. Assign a licence that includes one of them. For custom apps, a Dynamics 365 Enterprise or Professional licence, a Power Apps per user plan, or per app plans in the environment." },
    { question: "I assigned a licence and still get the error. Why?", answer: "The licence change may not have synced to the environment. An admin can add the user again on the environment's Users page to refresh them, then the user signs in again." }
  ],
  relatedTools: ["error-message-finder"],
  relatedPatterns: [],
  relatedLinks: [addUsersGuide, shareGuide],
  relatedErrors: ["we-cant-find-any-apps-for-your-role-power-apps", "user-is-disabled-disabled-users-cannot-access-the-system-plug-in"],
  sources: [invalidLicenseDoc, licensingDoc, userAccessDoc]
};

const noAppsForRole: ErrorPage = {
  ...apps,
  slug: "we-cant-find-any-apps-for-your-role-power-apps",
  message: "We can't find any apps for your role. To check for recently-added apps, select Refresh. If you can't find your app, change your search criteria and try again.",
  title: "Fix \"We can't find any apps for your role\"",
  shortTitle: "We can't find any apps for your role",
  description: "Why the mobile app shows \"We can't find any apps for your role\", and how to fix it by sharing a model-driven app with one of the user's security roles and checking the Model-driven App privilege.",
  keywords: [
    "We can't find any apps for your role",
    "We cannot find any apps for your role",
    "Dynamics 365 for phones and tablets no apps",
    "model-driven app not showing for user",
    "Model-driven App privilege",
    "app not visible security role"
  ],
  quickAnswer: "The user has no security role that gives them access to any model-driven app, or their role lacks Read on the Model-driven App privilege. Share the app with one of the user's security roles (Apps > ... > Share in Power Apps, or Manage Roles on the classic My Apps page), then check that the role has at least Read on Model-driven App on the Customization tab. Ask the user to select Refresh.",
  variants: ["We cannot find any apps for your role."],
  meaning: [
    p("Microsoft documents this message in Dynamics 365 for phones and tablets. The app lists the model-driven apps the signed-in user can open, which depends on their security roles. When none of their roles is linked to an app, the list is empty and this message appears.")
  ],
  causes: [
    ol(
      "**None of the user's security roles has access to an app.** An app is only visible to roles it has been shared with.",
      "**The user's role doesn't have the Model-driven App privilege** at Read or higher.",
      "**The user has no security role at all** in the environment, for example because they were only just added."
    )
  ],
  fixes: [
    p("**Give a role access to the app.** In Power Apps, select **Apps**, select **...** next to the app, then **Share**. In the pane, choose the security roles from the drop-down, including one the user has, and select **Share**. In the classic interface, Microsoft's steps are:"),
    ol(
      "Sign in as a System Administrator and open **Settings** > **My Apps**. If you don't see it, add `/apps` to the end of the environment URL.",
      "On the app, select **...** > **Manage Roles**.",
      "Tick at least one of the user's roles and select **Save**."
    ),
    p("**Check the privilege.**"),
    ol(
      "Open the user's security role.",
      "On the **Customization** tab, find **Model-driven App**.",
      "Set it to at least **Read**, then save."
    ),
    p("**Check the user has a role.** In the Power Platform admin center, open the environment, then **Settings** > **Users + permissions** > **Users**, select the user and choose **Manage security roles**."),
    p("Then have the user select **Refresh** in the app.")
  ],
  prevention: [
    ul(
      "Share every model-driven app with the roles that should use it as part of deploying it.",
      "When you build a custom role, start from a copy of a standard role so it keeps basic privileges like Model-driven App.",
      "Assign roles to Entra group teams so new team members get access automatically."
    )
  ],
  faqs: [
    { question: "Why does the mobile app say it can't find any apps for my role?", answer: "None of your security roles has been given access to a model-driven app, or your role lacks Read on the Model-driven App privilege. An admin needs to share the app with one of your roles." },
    { question: "Where is the Model-driven App privilege?", answer: "In the security role, on the Customization tab. Microsoft says it needs at least Read." },
    { question: "I was just given access. Why don't I see the app?", answer: "Select Refresh in the app to check for recently added apps. If it still doesn't show, check the role is linked to the app." }
  ],
  relatedTools: ["error-message-finder"],
  relatedPatterns: ["check-dataverse-security-role-in-canvas-app"],
  relatedLinks: [shareGuide, addUsersGuide, { href: "/guides/dataverse-security-roles-privileges-access-levels", label: "Security roles, privileges and access levels" }],
  relatedErrors: ["invalid-license-this-app-requires-a-license-power-apps", "principal-user-is-missing-privilege-dataverse"],
  sources: [noAppsDoc, shareAppDoc, userAccessDoc]
};

const truncated: ErrorPage = {
  ...dv,
  slug: "string-or-binary-data-would-be-truncated-dataverse",
  message: "String or binary data would be truncated.",
  title: "Fix \"String or binary data would be truncated\" when deleting Dataverse rows",
  shortTitle: "String or binary data would be truncated",
  description: "Why deleting rows from a custom Dataverse table fails with \"String or binary data would be truncated\", how to find the column that's too short, and how to raise its maximum character count.",
  keywords: [
    "String or binary data would be truncated",
    "Dataverse delete error truncated",
    "cannot delete records custom table",
    "Maximum character count Dataverse",
    "Dynamics 365 delete String or binary data"
  ],
  quickAnswer: "A text column holds values longer than its current maximum character count, usually because the limit was lowered after data was saved. When Dataverse deletes the row it trips over that column. Open the table in Power Apps, select the column named in the error, expand Advanced options, raise Maximum character count above the longest value, save, and delete the rows again.",
  variants: [],
  meaning: [
    p("Microsoft documents this error when deleting rows from a custom table. The message usually names the table and column involved. It means a value in that column is longer than the column now allows.")
  ],
  causes: [
    ol(
      "**The column's maximum character count was reduced** after longer values were already stored.",
      "**Data was loaded by a tool or integration** that wrote values longer than the column's current limit."
    )
  ],
  fixes: [
    ol(
      "Go to make.powerapps.com and choose the right environment.",
      "Select **Tables**, then the table in the error.",
      "Select **Columns** and open the column the error names.",
      "Expand **Advanced options**. You can also open the column from the table designer.",
      "Raise **Maximum character count** so the longest value fits.",
      "Save and publish.",
      "Delete the rows again."
    ),
    p("If raising the limit isn't possible, Microsoft's alternative is to shorten the data in that column first, then delete the rows."),
    note("This is different from " + "[the length of an attribute exceeded the maximum allowed length](/errors/length-of-attribute-exceeded-maximum-allowed-length-dataverse), which is raised when you **save** a value that's too long.")
  ],
  prevention: [
    ul(
      "Don't lower a text column's maximum character count while rows hold longer values.",
      "Check the longest existing value before changing a limit, for example with a view sorted on the column or an export.",
      "Validate lengths in integrations that write to Dataverse."
    )
  ],
  faqs: [
    { question: "Why does deleting a row say String or binary data would be truncated?", answer: "A text column holds a value longer than its current maximum character count. Raise the limit on that column, then delete the row again." },
    { question: "Where do I change the maximum character count?", answer: "In Power Apps, open the table, select the column, expand Advanced options and change Maximum character count. Save and publish." },
    { question: "Which column causes it?", answer: "The error message usually names the table and column." }
  ],
  relatedTools: ["error-message-finder"],
  relatedPatterns: [],
  relatedLinks: [{ href: "/guides/dataverse-column-data-types", label: "Dataverse column data types" }],
  relatedErrors: ["length-of-attribute-exceeded-maximum-allowed-length-dataverse"],
  sources: [truncatedDoc, textColumnDoc]
};

const webQueryNoData: ErrorPage = {
  ...apps,
  slug: "this-web-query-returned-no-data-excel-dynamic-worksheet",
  message: "This Web query returned no data. To change the query, click OK, click the arrow on the name box in the formula bar, click the name of the external data range for the Web query, right-click the selection, and then click Edit Query.",
  title: "Fix \"This Web query returned no data\" when refreshing an exported Excel worksheet",
  shortTitle: "This Web query returned no data",
  description: "Why Refresh All empties an Excel dynamic worksheet exported from a model-driven app with \"This Web query returned no data\", and how to re-enter your sign-in in the web query so it refreshes again.",
  keywords: [
    "This Web query returned no data",
    "Refresh All not working dynamic worksheet",
    "Export to Excel dynamic worksheet blank",
    "model-driven app Excel refresh error",
    "Dynamics 365 Excel Refresh All blank",
    "Edit Web Query"
  ],
  quickAnswer: "Excel couldn't send your sign-in to the app, so the web query behind the dynamic worksheet came back empty. In Excel, open Data > Queries & Connections, right-click the query on the Connections tab and select Properties, then Edit Query on the Definition tab. Sign in with your app account if asked, select Go, close the Edit Web Query window and select Data > Refresh All again.",
  variants: ["Refresh All makes the exported worksheet blank"],
  meaning: [
    p("A dynamic worksheet exported with **Export to Excel** holds a web query that calls the app each time you refresh. The data you access is protected by your sign-in, and the workbook can't send it on its own. When the query runs without it, nothing comes back, the sheet goes blank and Excel shows this message.")
  ],
  causes: [
    ol(
      "**Excel can't pass your credentials to the app** on refresh. This is the cause Microsoft documents.",
      "**Excel is signed in with a different account** from the one you use for the app."
    )
  ],
  fixes: [
    p("**Edit and save the web query:**"),
    ol(
      "In the workbook, select **Data** > **Queries & Connections**.",
      "On the **Connections** tab of the pane, right-click the query and select **Properties**.",
      "On the **Definition** tab of **Connection Properties**, select **Edit Query**.",
      "If asked, sign in with the same account you use for the app.",
      "In **Edit Web Query**, select **Go**. Microsoft notes you get a \"Can't complete this action\" message here; that's expected.",
      "Close **Edit Web Query** and select **Data** > **Refresh All**."
    ),
    p("**If it's still blank, sign in again inside the query window:**"),
    ol(
      "In the **Edit Web Query** address bar, open the settings page below, replacing the placeholder with your organization URL.",
      "Sign out from the profile menu at the top right, and sign back in with the right account.",
      "Close the window and select **Data** > **Refresh All**."
    ),
    code(`https://<your org URL>/main.aspx?settingsonly=true`, "Settings page address")
  ],
  prevention: [
    ul(
      "Open dynamic worksheets in desktop Excel signed in with your work account for the app.",
      "If you only need a snapshot, export a static worksheet instead, which never refreshes."
    )
  ],
  faqs: [
    { question: "Why does my exported Excel worksheet go blank when I refresh it?", answer: "The web query in the dynamic worksheet couldn't sign in to the app. Re-enter your sign-in through Data > Queries & Connections > Properties > Edit Query, then refresh." },
    { question: "Does refreshing show data I can't see in the app?", answer: "No. A dynamic worksheet signs in as you each time and only returns rows you have permission to see." }
  ],
  relatedTools: ["error-message-finder"],
  relatedPatterns: [],
  relatedLinks: [excelGuide],
  relatedErrors: ["excel-online-403-forbidden-power-automate"],
  sources: [refreshAllDoc, dynamicDoc]
};

const picklistRestore: ErrorPage = {
  ...dv,
  slug: "picklist-value-not-valid-before-restoring-record-dataverse",
  message: "Picklist value not valid, please add the invalid value back to the picklist before restoring record",
  title: "Fix \"Picklist value not valid ... before restoring record\" in Dataverse",
  shortTitle: "Picklist value not valid before restoring",
  description: "Why restoring a deleted Dataverse row from the recycle bin fails because a choice option it used was removed, and how to add the option back so the restore works.",
  keywords: [
    "Picklist value not valid please add the invalid value back to the picklist before restoring record",
    "0x80049949",
    "-2147182263",
    "Dataverse restore deleted record error",
    "recycle bin restore choice error"
  ],
  quickAnswer: "The deleted row stores a choice (picklist) value whose option has since been removed from the column, so Dataverse won't restore it. Find the value the row used, add an option with that exact value back to the choice column (or the global choice it uses), publish, and restore the row again. You can remove the option afterwards once you've updated the restored row.",
  variants: ["0x80049949", "-2147182263"],
  meaning: [
    p("When the deleted records setting is on, Dataverse keeps deleted rows exactly as they were. Restoring one writes every column back. If a choice column on that row holds a number that is no longer one of the column's options, the restore stops with this error."),
    p("Microsoft lists it with code 0x80049949 (number -2147182263) under this name:"),
    code(`PicklistValueOutOfRangeRecycleBin`, "Error name")
  ],
  causes: [
    ol(
      "**A maker deleted a choice option** after the row was deleted, or while deleted rows still used it.",
      "**A solution update removed the option** from a choice or global choice."
    )
  ],
  fixes: [
    ol(
      "Find the value the deleted row used. A developer can read deleted rows by querying with the data source set to `bin`; the choice column returns its number.",
      "In Power Apps, open the choice column, or the global choice it's based on, and add an option whose value is exactly that number.",
      "Save and publish.",
      "Restore the row again from **Deleted Records**.",
      "If you still don't want the option, change the restored row to a current option, then remove the old option."
    ),
    code(`<fetch datasource="bin">
  <entity name="account">
    <attribute name="name" />
    <attribute name="industrycode" />
    <filter>
      <condition attribute="accountid" operator="eq" value="<deleted row id>" />
    </filter>
  </entity>
</fetch>`, "FetchXML: read the deleted row's choice value"),
    note("Microsoft's advice is to check, before you delete an option, that no rows use it, including deleted rows still kept for restore.")
  ],
  prevention: [
    ul(
      "Before deleting a choice option, query for rows that use it, including the bin data source.",
      "Plan restore windows: rows stay restorable for the number of days your admin set."
    )
  ],
  faqs: [
    { question: "Why can't I restore a deleted Dataverse row?", answer: "If the error says the picklist value isn't valid, a choice option the row used has been removed. Add the option back with the same value, then restore." },
    { question: "Do I have to keep the option forever?", answer: "No. Add it back, restore the row, change the row to a current option, then remove the old option again." },
    { question: "What other errors can a restore hit?", answer: "Microsoft lists errors for a missing related row, a new row with the same primary key and a matching alternate key. Each needs the conflict removed before you restore." }
  ],
  relatedTools: ["error-message-finder"],
  relatedPatterns: [],
  relatedLinks: [recycleGuide, choicesGuide],
  relatedErrors: ["picklist-value-out-of-range-outside-the-valid-range-dataverse", "record-with-matching-key-values-already-exists-dataverse"],
  sources: [restoreDevDoc, restoreAdminDoc]
};

export const dataverseErrorsThree: ErrorPage[] = [invalidLicense, noAppsForRole, truncated, webQueryNoData, picklistRestore];
