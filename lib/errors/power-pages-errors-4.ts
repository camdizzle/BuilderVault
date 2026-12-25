import { code, learnDoc, note, ol, p, table, ul } from "../guides/types";
import type { ErrorPage } from "./types";

// Checked on 2026-12-25 against these Microsoft pages:
// - Power Pages "Known issues" (power-pages/known-issues, last updated 2026-05-04): the site creation error, the
//   maximum character count error and the Visual Studio Code extension error, with Microsoft's workarounds.
// - "Managed identity and site provisioning in Power Pages" (power-pages/security/identity-provisioning, 2026-08-21).
// - "Set up Power BI integration" (power-pages/admin/set-up-power-bi-integration, 2026-04-28): the
//   "A configuration error occurred while rendering your report" and "Couldn't load the model schema" errors.
// - "Add a Power BI component" (power-pages/getting-started/add-power-bi) and the powerbi tag in
//   "Dataverse Liquid tags" (power-pages/configure/liquid/dataverse-liquid-tags).
// - "Troubleshoot site configuration differences between environments" (SupportArticles-docs
//   support/power-platform/power-pages, ms.date 10/08/2026) for the Visual Studio Code prerequisites.

const pages = { product: "Power Pages" as const, published: "2026-12-25", updated: "2026-12-25" };
const pagesDoc = (page: string, label: string) => learnDoc(`power-pages/${page}`, label);

const knownIssuesDoc = pagesDoc("known-issues", "Power Pages known issues");
const identityDoc = pagesDoc("security/identity-provisioning", "Managed identity and site provisioning in Power Pages");
const updateSolutionDoc = pagesDoc("admin/update-solution", "Update the Power Pages solution");
const powerBiSetupDoc = pagesDoc("admin/set-up-power-bi-integration", "Set up Power BI integration");
const powerBiComponentDoc = pagesDoc("getting-started/add-power-bi", "Add a Power BI component");
const liquidTagsDoc = pagesDoc("configure/liquid/dataverse-liquid-tags", "Dataverse Liquid tags (powerbi)");
const vsCodeDoc = pagesDoc("configure/vs-code-extension", "Use the Visual Studio Code extension");
const configDiffDoc = learnDoc(
  "troubleshoot/power-platform/power-pages/troubleshoot-site-configuration-differences",
  "Troubleshoot Power Pages site configuration differences between environments"
);

const powerBiGuide = { href: "/guides/power-pages-power-bi-embed", label: "Embed Power BI reports in Power Pages" };
const gettingStartedGuide = { href: "/guides/power-pages-getting-started", label: "Get started with Power Pages" };
const listsFormsGuide = { href: "/guides/power-pages-lists-and-forms", label: "Power Pages lists and forms" };
const almGuide = { href: "/guides/power-pages-alm-solutions-pipelines", label: "Power Pages ALM, solutions and pipelines" };
const codeSitesGuide = { href: "/guides/power-pages-code-sites-single-page-apps", label: "Power Pages code sites and single-page apps" };

const noEntraPermission: ErrorPage = {
  ...pages,
  slug: "power-pages-you-dont-have-permission-to-create-azure-active-directory",
  message: "You don't have permission to create Azure Active Directory",
  title: "Fix \"You don't have permission to create Azure Active Directory\" when creating a Power Pages site",
  shortTitle: "No permission to create Azure Active Directory",
  description: "Why creating a Power Pages site fails with \"You don't have permission to create Azure Active Directory\", and the two fixes Microsoft documents: update the Power Pages Core package so the site uses a platform-managed identity, or grant app registration permission as a stopgap.",
  keywords: [
    "You don't have permission to create Azure Active Directory",
    "Power Pages site creation fails permission",
    "Power Pages app registration permission",
    "Power Pages Core package update",
    "Power Pages managed identity provisioning",
    "can't create Power Pages site"
  ],
  quickAnswer: "The environment has an old Power Pages Core package, so site creation falls back to the legacy flow, which registers a Microsoft Entra app under your account, and you aren't allowed to register apps. The recommended fix is for an admin to update the Power Pages Core package in the Power Platform admin center. New sites then use a platform-managed identity and need no app registration permission. Granting makers app registration permission also works, but Microsoft calls it a temporary workaround.",
  variants: [],
  meaning: [
    p("Every Power Pages site needs an identity to talk to Dataverse. In environments with a current Power Pages Core package, Power Pages creates and manages that identity itself, using a federated identity credential instead of a certificate. Makers don't create app registrations or manage keys."),
    p("In environments with an older package, site creation uses the legacy, user-based flow: the site's Microsoft Entra application is registered under the identity of the maker who creates the site. If the maker's account isn't allowed to register applications in Microsoft Entra ID, creation stops with this error.")
  ],
  causes: [
    ol(
      "**The environment's Power Pages Core package is older than the version that uses the platform-managed identity.** This is the cause Microsoft describes.",
      "**Your tenant stops users from registering applications in Microsoft Entra ID**, which is common in organisations that lock down app registrations. On its own this only matters while the old package is installed."
    ),
    note("Microsoft's pages give two version numbers. The identity article and the workaround steps say 1.0.2409.xx or later; one paragraph of the known issues page says 1.1.2605.xxx or later. Updating to the latest available version satisfies both.")
  ],
  fixes: [
    p("**Recommended: update the package.** You need to be an admin for the environment."),
    ol(
      "Go to the [Power Platform admin center](https://admin.powerplatform.microsoft.com) and select the environment where site creation failed.",
      "Review the installed packages and find **Power Pages Core**.",
      "If a newer version is available, update it. Microsoft's steps are in [Update the Power Pages solution](https://learn.microsoft.com/en-us/power-pages/admin/update-solution).",
      "When the update finishes, create the site again. It now uses the platform-managed identity, so the maker needs no app registration permission."
    ),
    p("**Workaround: grant app registration permission.** An Entra admin can let the maker register applications. Site creation then works through the legacy flow. Microsoft says these are elevated privileges that might not fit your organisation's policies, that they bring manual certificate and authentication key management, and that this isn't a long-term approach. Use it only when a package update isn't possible yet.")
  ],
  prevention: [
    ul(
      "Keep Power Pages packages up to date in every environment where makers create sites, including development and test environments.",
      "Before a training session or a new project, check the Power Pages Core version in the target environment.",
      "Existing sites keep working without changes. Microsoft says makers and admins don't need to do anything for sites that already exist."
    )
  ],
  faqs: [
    {
      question: "Do I need the Application Developer role to create a Power Pages site?",
      answer: "Not in environments with a current Power Pages Core package. There, Power Pages provisions a platform-managed identity and the maker needs no app registration permission. Only the legacy flow in older environments needs it."
    },
    {
      question: "Will updating Power Pages Core affect my existing sites?",
      answer: "Microsoft says existing sites continue to work without change. Update during a quiet period anyway, as you would for any package update, and test your sites afterwards."
    },
    {
      question: "Why does the error mention Azure Active Directory?",
      answer: "Azure Active Directory is the old name of Microsoft Entra ID. The message still uses the old name."
    }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [gettingStartedGuide, { href: "/guides/power-pages-authentication-identity-providers", label: "Power Pages authentication and identity providers" }],
  relatedErrors: ["power-pages-site-doesnt-load-server-error"],
  sources: [knownIssuesDoc, identityDoc, updateSolutionDoc]
};

const maxCharacters: ErrorPage = {
  ...pages,
  slug: "power-pages-exceeded-maximum-number-of-characters-in-this-field",
  message: "Field Name: You've exceeded the maximum number of X characters in this field.",
  title: "Fix \"You've exceeded the maximum number of characters in this field\" in Power Pages",
  shortTitle: "Exceeded maximum number of characters",
  description: "Why saving a basic form, list, form metadata or web page in Power Pages fails with \"You've exceeded the maximum number of X characters in this field\", which four columns usually hit the limit, and how to raise the maximum character count.",
  keywords: [
    "You've exceeded the maximum number of characters in this field",
    "Power Pages maximum character count",
    "adx_settings character limit",
    "adx_copy maximum length",
    "adx_views too long",
    "Power Pages basic form settings too long"
  ],
  quickAnswer: "A site configuration column holds more text than its maximum character count allows. In the Power Pages design studio, go to the Data workspace, open the table named in the error, select the column, choose Edit column, and raise Maximum character count under Advanced options. Allowed values are 1 through 1,048,576. Microsoft names four columns that commonly need it: basic form Settings, list View, basic form metadata Subgrid Setting and web page Copy.",
  variants: ["You've exceeded the maximum number of X characters in this field."],
  meaning: [
    p("Power Pages keeps its configuration in Dataverse tables. Some of that configuration, such as a basic form's settings or a web page's HTML, is stored as text in a single column. Each text column has a maximum character count, and when the stored or edited value is longer, Power Pages shows this error with the field's name and its limit in place of X."),
    p("It tends to appear on big pages, forms with many settings and lists with many views, and after copying in large blocks of HTML.")
  ],
  causes: [
    p("Microsoft lists the columns where the limit might need raising:"),
    table(
      ["Table", "Column (display name)", "What fills it up"],
      ["Basic Form", "Settings (`adx_settings`)", "Many form options, actions and custom settings"],
      ["List", "View (`adx_views`)", "A list that shows several views with their settings"],
      ["Basic Form Metadata", "Subgrid Setting (`adx_subgrid_settings`)", "Subgrids with many configured actions"],
      ["Web Page", "Copy (`adx_copy`)", "Long page content, including HTML and Liquid pasted into the page"]
    ),
    note("The table and column names here are the standard data model (`adx_`) names that Microsoft quotes. On an enhanced data model site, the column to change is the one named in the error message.")
  ],
  fixes: [
    ol(
      "Note the field name and the limit shown in the error.",
      "In the [Power Pages design studio](https://make.powerpages.microsoft.com), open the **Data** workspace.",
      "Select the table that holds the field, such as Basic Form, List, Basic Form Metadata or Web Page.",
      "Select the column, then choose **Edit column**.",
      "Open **Advanced options** and raise **Maximum character count**. Microsoft's allowed range is 1 through 1,048,576.",
      "Save, then repeat the action that failed."
    ),
    note("If the table is part of a managed solution and you can't edit the column there, change it in your development environment inside your own solution, then deploy it.")
  ],
  prevention: [
    ul(
      "Move large blocks of HTML, CSS and JavaScript out of the page copy and into web templates or web files, and include them.",
      "Split very large lists and forms into smaller ones, such as a list per view or a multistep form instead of one long form.",
      "When you raise a limit in development, take the change through your solution to test and production, so the same page doesn't fail after deployment."
    )
  ],
  faqs: [
    {
      question: "What is the largest maximum character count I can set?",
      answer: "Microsoft's known issues page gives an allowed range of 1 through 1,048,576 characters for the Maximum character count setting."
    },
    {
      question: "Does raising the limit affect my site's performance?",
      answer: "Raising the limit itself doesn't change how the page renders. Very large page copy and form settings still mean more to load, so it's worth moving reusable code into web templates or web files."
    }
  ],
  relatedTools: [],
  relatedPatterns: ["power-pages-web-templates-reusable-layouts"],
  relatedLinks: [listsFormsGuide, { href: "/guides/power-pages-liquid-basics", label: "Liquid basics for Power Pages" }],
  relatedErrors: ["power-pages-list-filter-labels-missing-design-studio"],
  sources: [knownIssuesDoc]
};

const spawnSync: ErrorPage = {
  ...pages,
  slug: "cannot-install-power-pages-generator-spawnsync-npm-cmd-enoent",
  message: "Cannot install Power Pages generator: spawnSync npm.cmd ENOENT",
  title: "Fix \"Cannot install Power Pages generator: spawnSync npm.cmd ENOENT\" in VS Code",
  shortTitle: "spawnSync npm.cmd ENOENT in VS Code",
  description: "Why updating the Power Platform Tools extension for Visual Studio Code fails with \"Cannot install Power Pages generator: spawnSync npm.cmd ENOENT\", and how installing Node.js fixes it. Also the duplicate Power Pages create commands caused by having the preview extension installed.",
  keywords: [
    "Cannot install Power Pages generator",
    "spawnSync npm.cmd ENOENT",
    "Power Platform Tools VS Code error",
    "Power Pages VS Code extension Node.js",
    "Power Pages generator npm",
    "Power Platform Tools PREVIEW duplicate commands"
  ],
  quickAnswer: "The extension tries to install the Power Pages generator with npm, and npm isn't on the machine. npm comes with Node.js. Install Node.js from nodejs.org, restart Visual Studio Code completely, and the extension can install the generator. If you also see the Power Pages create commands twice, uninstall Power Platform Tools [PREVIEW] and keep only Power Platform Tools.",
  variants: [],
  meaning: [
    p("The Power Platform Tools extension for Visual Studio Code uses a Power Pages generator, installed through npm, for its Power Pages create commands. When the extension updates, it runs npm to install that generator."),
    p("`spawnSync` is the Node.js call that starts another program, and `ENOENT` means \"no such file or directory\". So the message says the extension tried to start `npm.cmd` and couldn't find it, which on Windows almost always means Node.js isn't installed or isn't on the PATH.")
  ],
  causes: [
    ol(
      "**Node.js isn't installed.** This is the cause Microsoft documents. Microsoft's support article on site comparison also lists Node.js on the same workstation as Visual Studio Code as a prerequisite.",
      "**Node.js was installed while Visual Studio Code was open**, so VS Code still has the old PATH.",
      "**Node.js is installed somewhere that isn't on the PATH**, for example a portable copy."
    )
  ],
  fixes: [
    ol(
      "Install Node.js from [nodejs.org](https://nodejs.org/en/download). The installer includes npm.",
      "Close every Visual Studio Code window and open it again, so it picks up the new PATH.",
      "In a VS Code terminal, run the commands below. Both should print a version number.",
      "Update or reload the Power Platform Tools extension again."
    ),
    code(`node --version
npm --version`, "Check Node.js and npm"),
    p("**Two sets of Power Pages create commands that don't work:** Microsoft says this happens when both **Power Platform Tools** and **Power Platform Tools [PREVIEW]** are installed. Uninstall the preview extension and keep the stable one.")
  ],
  prevention: [
    ul(
      "Install Node.js as part of setting up any machine for Power Pages development, alongside VS Code and the Power Platform CLI.",
      "Use Visual Studio Code Desktop. Microsoft notes that VS Code for the Web has only limited Power Pages editing and no Power Platform CLI support.",
      "Keep only one of the two Power Platform Tools extensions installed."
    )
  ],
  faqs: [
    {
      question: "Do I need Node.js for Power Pages development in VS Code?",
      answer: "Yes for the Power Pages features of Power Platform Tools. The extension installs its Power Pages generator with npm, which comes with Node.js, and Microsoft lists Node.js as a prerequisite for features such as site comparison."
    },
    {
      question: "I installed Node.js but still get the error. What now?",
      answer: "Close all VS Code windows and reopen it so it reads the updated PATH. Then check node --version and npm --version in the VS Code terminal. If they aren't found, add the Node.js folder to the PATH or reinstall Node.js with the default options."
    }
  ],
  relatedTools: [],
  relatedPatterns: ["power-pages-pac-cli-download-upload-source-control"],
  relatedLinks: [codeSitesGuide, almGuide],
  relatedErrors: [],
  sources: [knownIssuesDoc, vsCodeDoc, configDiffDoc]
};

const powerBiConfigError: ErrorPage = {
  ...pages,
  slug: "power-pages-power-bi-configuration-error-occurred-rendering-report",
  message: "A configuration error occurred while rendering your report.",
  title: "Fix \"A configuration error occurred while rendering your report\" in Power Pages",
  shortTitle: "Power BI: configuration error rendering report",
  description: "Why a Power BI report embedded in a Power Pages site shows \"A configuration error occurred while rendering your report\": wrong Power BI Embedded setup, row-level security roles not passed, or Embed content in apps turned off. Plus the related \"Couldn't load the model schema\" error.",
  keywords: [
    "A configuration error occurred while rendering your report",
    "Power Pages Power BI error",
    "Power BI Embedded Power Pages roles",
    "Embed content in apps Power Pages",
    "Couldn't load the model schema associated with this report",
    "powerbi Liquid tag roles error"
  ],
  quickAnswer: "Power Pages couldn't get the report from Power BI with the settings it has. Microsoft gives three causes: the Power BI Embedded setup for the site is wrong or incomplete, the report uses row-level security but no roles are passed (in the Power BI component's Apply roles property or the roles parameter of the powerbi Liquid tag), or Embed content in apps is turned off in the Power BI admin portal's Developer settings. Check each in that order.",
  variants: ["Couldn't load the model schema associated with this report. Make sure you have a connection to the server, and try again."],
  meaning: [
    p("When a page renders a Power BI report, Power Pages asks Power BI for the report using the site's Power BI settings. For **Embed for your customers** (the `powerbiembedded` authentication type), Power Pages requests the report on the site's behalf, which is why the site's application ID has to be in the security group allowed to use Power BI APIs. If any part of that setup is missing, or the token request doesn't match what the report needs, the report area shows this message instead of the report.")
  ],
  causes: [
    table(
      ["Cause (from Microsoft)", "How to check"],
      ["The Power BI Embedded configuration is incorrect", "Admin center: site > Manage > Services shows Power BI Embedded on, with the report's workspace under Selected Workspaces"],
      ["Row-level security is on, but no roles are passed", "The report's semantic model has roles, and the component or Liquid tag doesn't name one"],
      ["Embed content in apps is turned off", "Power BI admin portal > Tenant settings > Developer settings"]
    )
  ],
  fixes: [
    p("**1. Check the Power BI Embedded setup.**"),
    ol(
      "In the [Power Platform admin center](https://admin.powerplatform.microsoft.com), open **Resources** > **Power Pages sites**, select the site and choose **Manage**.",
      "In **Services**, make sure **Enable Power BI Embedded** is on. Select **Edit workspaces** and move the report's workspace to **Selected Workspaces**. The site restarts.",
      "Check that the site's application ID (from **Site Details**) is a member of the Microsoft Entra security group you created for the Power BI Embedded service, and that this group is allowed to use service principals in the Power BI tenant settings (**Service principals can call Fabric public APIs**, or **Allow service principals to use Power BI APIs** in older tenants).",
      "If the site was deleted and provisioned again, it has a new application ID. Add the new ID to the security group."
    ),
    p("**2. Pass the row-level security roles.** If the report's semantic model has roles, you must name one. In the design studio, open the Power BI component and fill in **Apply roles**, separated by commas. In Liquid, add the `roles` parameter. Roles work only with Embed for your customers."),
    code(`{% powerbi authentication_type:"powerbiembedded"
   path:"https://app.powerbi.com/groups/<workspace id>/reports/<report id>/ReportSection"
   roles:"Region_East,Region_West" %}`, "powerbi tag with roles"),
    p("**3. Turn on Embed content in apps.** A Power BI or Fabric admin opens the admin portal, goes to **Tenant settings** > **Developer settings** and enables **Embed content in apps**. While it's off, sites can't render embedded reports or dashboards."),
    note("**\"Couldn't load the model schema associated with this report\"** is a different cause. Microsoft says Power Pages uses version 1 of the Power BI Generate token API, and any embedded item that requires version 2 shows this error. Microsoft doesn't document a fix in Power Pages, so the item can't be embedded this way until that changes.")
  ],
  prevention: [
    ul(
      "Keep each report and its semantic model in the same workspace. Microsoft says reports connected to a dataset in a different workspace aren't supported.",
      "When you add row-level security to a report, update every page that embeds it with the roles to use.",
      "Paginated reports aren't supported in Power Pages, so don't plan a page around one.",
      "After changing Power BI settings in the admin center, reload the design studio before you test."
    )
  ],
  faqs: [
    {
      question: "Does this error mean my visitors need a Power BI licence?",
      answer: "No. With Embed for your customers, visitors don't need a Power BI licence or a Microsoft Entra account; the site uses Power BI Embedded capacity. The error is about the site's setup, not the visitor's licence."
    },
    {
      question: "Can I hide the error by removing row-level security?",
      answer: "Only if the report really has no need for it. Row-level security is what limits each visitor to their own data. Pass the right role instead, and use page permissions to control who can open the page."
    },
    {
      question: "How long do workspace changes take?",
      answer: "Microsoft says content renders a few minutes after you select workspaces, and removing a workspace can take up to an hour to take effect. Enabling or changing the service restarts the site."
    }
  ],
  relatedTools: [],
  relatedPatterns: ["power-pages-table-permissions-web-roles"],
  relatedLinks: [powerBiGuide, { href: "/guides/power-pages-security-model", label: "Power Pages security model" }],
  relatedErrors: ["power-pages-site-doesnt-load-server-error"],
  sources: [powerBiSetupDoc, powerBiComponentDoc, liquidTagsDoc]
};

export const powerPagesErrorsFour: ErrorPage[] = [noEntraPermission, maxCharacters, spawnSync, powerBiConfigError];
