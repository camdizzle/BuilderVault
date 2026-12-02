import { code, learnDoc, note, ol, p, section, table, ul, type Guide } from "./types";

// Power Pages guides (batch 5).
// Checked on 2026-12-02 against the Power Pages docs (MicrosoftDocs/power-pages-docs): authentication overview and
// configure-site, Web Application Firewall overview and configuration, Client API overview, initialization, forms,
// control methods, Dataverse and user authentication, search overview, create code sites (SPA), enhanced data model
// and migration, security scan, Site Checker, agents overview and add an agent, custom domains, CDN, server logic
// overview, author server logic and server objects; and the Power Platform ALM articles for Power Pages (plan ALM,
// pipelines, environment variables for site settings).

const published = "2026-12-02";
const eyebrow = "Power Pages how-to";
const pagesDoc = (page: string, label: string) => learnDoc(`power-pages/${page}`, label);

const securityModelLink = { href: "/guides/power-pages-security-model", label: "Power Pages security model" };
const gettingStartedLink = { href: "/guides/power-pages-getting-started", label: "Power Pages getting started" };
const listsFormsLink = { href: "/guides/power-pages-lists-and-forms", label: "Power Pages lists and forms" };

export const pagesAuthProvidersGuide: Guide = {
  slug: "power-pages-authentication-identity-providers",
  title: "Power Pages sign-in: choose and set up an identity provider",
  shortTitle: "Power Pages identity providers",
  description: "How sign-in works on a Power Pages site: contacts, web roles and identity providers, which provider and protocol to pick for employees, customers or partners, open registration versus invitations, and the errors people hit most.",
  eyebrow,
  keywords: ["Power Pages authentication", "Power Pages identity provider", "Power Pages Entra ID sign in", "Power Pages Entra External ID", "Power Pages open registration", "Power Pages invitation"],
  published,
  updated: published,
  quickAnswer: "Every signed-in user is a Dataverse contact, and what they can see comes from the web roles on that contact. Sign-in itself is handed to an identity provider: Microsoft Entra ID for employees, Entra External ID or Azure AD B2C for customers, or another OpenID Connect, SAML 2.0, WS-Federation or OAuth 2.0 provider. Turn off open registration and require invitations when only known people should get in. Each contact needs a unique email, including deactivated contacts.",
  sections: [
    section(
      "how",
      "How sign-in works",
      ol(
        "A visitor selects **Sign in** and picks a provider.",
        "The provider proves who they are and sends them back to the site.",
        "Power Pages finds or creates the matching **contact** in Dataverse.",
        "Web roles on that contact decide which pages and table rows they can reach."
      ),
      p("So sign-in only identifies people. Access comes from [web roles and table permissions](/guides/power-pages-security-model).")
    ),
    section(
      "pick",
      "Pick a provider",
      table(
        ["Audience", "Typical provider", "Protocol"],
        ["Employees", "Microsoft Entra ID", "OpenID Connect (also SAML 2.0 or WS-Federation)"],
        ["Customers and citizens", "Microsoft Entra External ID, or Azure AD B2C", "OpenID Connect"],
        ["Partners with their own directory", "Their provider, such as AD FS", "SAML 2.0 or WS-Federation"],
        ["Social sign-in", "Microsoft, Google, Facebook, LinkedIn, X (Twitter)", "OAuth 2.0"],
        ["Usernames and passwords stored on the site", "Local authentication", "Not recommended"]
      ),
      p("Set providers up in the design studio under **Set up** > **Identity providers**. The [Entra External ID pattern](/patterns/power-pages-authentication-entra-external-id) walks through the most common customer setup."),
      note("Microsoft doesn't recommend local authentication. It doesn't support password rotation policies, and you take on storing credentials.")
    ),
    section(
      "registration",
      "Who can sign up",
      table(
        ["Setting", "Effect"],
        ["Open registration on", "Anyone can create an account without an invitation code"],
        ["Open registration off, invitations required", "Only people with an invitation code can register"],
        ["Require unique email", "Stops two contacts sharing an email address"]
      ),
      p("For partner or member portals, turn off open registration and send invitations. The [invitations pattern](/patterns/power-pages-invitations-web-roles-onboarding) shows how to give the invited contact a web role at the same time.")
    ),
    section(
      "errors",
      "Common sign-in problems",
      table(
        ["Symptom", "Likely cause"],
        ["Email already in use", "Another contact, possibly deactivated, has the same email"],
        ["AADSTS700016: Application not found", "The app registration doesn't match the site's settings, or the site was deleted and recreated"],
        ["Users skip the invitation step", "Open registration is still on"],
        ["Local sign-in jumps straight to Microsoft", "A default identity provider is set"],
        ["Invalid sign-in attempt", "Wrong password, a locked account or a deactivated contact"]
      )
    )
  ],
  faqs: [
    { question: "Can employees and customers use the same site?", answer: "Yes. Add Entra ID for employees and External ID or a social provider for customers. Each person becomes a contact, and web roles decide what each group sees." },
    { question: "Can I switch identity provider later?", answer: "Yes. Microsoft documents a migration path so existing contacts can sign in with the new provider." },
    { question: "Why can't a user sign in after I deactivated a duplicate contact?", answer: "Deactivated contacts still count for the unique email check. Fix or delete the duplicate." }
  ],
  relatedTools: [],
  relatedPatterns: ["power-pages-authentication-entra-external-id", "power-pages-invitations-web-roles-onboarding", "power-pages-table-permissions-web-roles"],
  relatedLinks: [securityModelLink, gettingStartedLink, { href: "/guides/power-pages-web-application-firewall", label: "Web Application Firewall" }],
  sources: [
    pagesDoc("security/authentication/", "Overview of authentication in Power Pages"),
    pagesDoc("security/authentication/configure-site", "Configure authentication settings"),
    pagesDoc("security/authentication/entra-external-id", "Microsoft Entra External ID with Power Pages")
  ]
};

export const pagesWafGuide: Guide = {
  slug: "power-pages-web-application-firewall",
  title: "Web Application Firewall for Power Pages: turn it on and add custom rules",
  shortTitle: "Power Pages Web Application Firewall",
  description: "What the Power Pages Web Application Firewall protects against, the requirements, how to turn it on in the admin center, custom rules for IP, country and URL, and how it interacts with CDN, IP restrictions and custom domains.",
  eyebrow,
  keywords: ["Power Pages Web Application Firewall", "Power Pages WAF", "Power Pages Azure Front Door", "Power Pages IP restriction", "Power Pages rate limit", "Power Pages custom WAF rules"],
  published,
  updated: published,
  quickAnswer: "The WAF runs your site's traffic through Azure Front Door in Prevention mode, blocking requests that match Microsoft's managed rules for cross-site scripting, file inclusion, session fixation and protocol attacks. It's for production sites only. An admin turns it on in the Power Platform admin center on the site's Performance and protection card. Custom rules can allow, block or rate-limit by country, IP address or request URI. With WAF on, the built-in IP restriction feature doesn't work, so use a WAF custom rule instead.",
  sections: [
    section(
      "what",
      "What it protects against",
      ul("Cross-site scripting", "Local and remote file inclusion", "Session fixation", "Protocol attacks and protocol enforcement"),
      p("The managed rule set is a subset of Azure's managed rules, updated by Microsoft as new attack patterns appear. It runs in **Prevention** mode, so matching requests are blocked, not just logged.")
    ),
    section(
      "enable",
      "Turn it on",
      ol(
        "Make sure the site is a **production** site. Trial sites aren't supported.",
        "Open the [Power Platform admin center](https://admin.powerplatform.microsoft.com), then **Resources** > **Power Pages sites**, and select the site.",
        "On the **Performance & protection** card, turn on **Enable Web Application Firewall**.",
        "If the site has a custom domain, add the TXT record you're given so Front Door can validate the domain. This can take from minutes to 48 hours."
      ),
      note("WAF is on by default when you convert a trial site to production, unless an admin opts out first. It isn't available in Singapore Local, China or the UAE region.")
    ),
    section(
      "custom",
      "Custom rules",
      table(
        ["Match on", "Example"],
        ["Geo location", "Block countries you don't serve"],
        ["IP address", "Allow only your office ranges on an internal site"],
        ["Request URI", "Rate-limit the sign-in or search pages"]
      ),
      p("Each rule can allow, block or rate-limit. Review the WAF logs after adding a rule so you don't lock out real users.")
    ),
    section(
      "interactions",
      "How it fits with other settings",
      ul(
        "**IP restrictions** under Site details > Security don't work with WAF. Move them to custom rules.",
        "**CDN** caches static files at the edge; WAF still inspects requests.",
        "**Microsoft managed certificates** for custom domains aren't available when WAF or CDN is on, so bring your own certificate."
      )
    )
  ],
  faqs: [
    { question: "Does WAF cost extra?", answer: "Microsoft documents it as a feature of production Power Pages sites. Check current licensing terms for your agreement." },
    { question: "Can I put WAF in detection-only mode?", answer: "No. Power Pages runs the managed rules in Prevention mode." },
    { question: "Why did my IP restriction stop working?", answer: "The platform IP restriction feature isn't supported when WAF is enabled. Recreate the rule as a WAF custom rule on IP address." }
  ],
  relatedTools: [],
  relatedPatterns: ["power-pages-go-live-checklist-site-visibility"],
  relatedLinks: [{ href: "/guides/power-pages-custom-domain-cdn", label: "Custom domain and CDN" }, { href: "/guides/power-pages-security-scan-site-checker", label: "Security scan and Site Checker" }, securityModelLink],
  sources: [
    pagesDoc("security/web-application-firewall", "Web Application Firewall for Power Pages"),
    pagesDoc("security/configure-web-application-firewall", "Configure Web Application Firewall"),
    pagesDoc("security/web-application-firewall-custom-rule-sets", "WAF custom rules")
  ]
};

export const pagesClientApiGuide: Guide = {
  slug: "power-pages-client-api",
  title: "Power Pages client API: script forms, controls, lists and Dataverse with $pages",
  shortTitle: "Power Pages client API",
  description: "Use the Power Pages client API in page JavaScript: wait for it to load, find forms and controls, show, hide, require and validate fields, step through multistep forms, read lists, and create or update Dataverse rows with $pages.webAPI.",
  eyebrow,
  keywords: ["Power Pages client API", "$pages Power Pages", "onPagesClientApiReady", "Power Pages JavaScript form", "Power Pages setRequired", "Power Pages addValidator", "$pages.webAPI"],
  published,
  updated: published,
  quickAnswer: "Wait for the Client API ready event, then use the $pages object: the current page's forms.getAll() or getFormByName() returns forms, a form returns a control by its logical name, and controls have getValue, setValue, setVisible, setDisabled, setRequired and addValidator. $pages.webAPI creates, reads, updates and deletes Dataverse rows, subject to the site's Web API settings and table permissions. The old Dynamics 365 portal event name still works but is deprecated.",
  sections: [
    section(
      "ready",
      "Wait for the API",
      code(`Microsoft.PowerPages.onPagesClientApiReady(($pages) => {
    const form = $pages.currentPage.forms.getFormByName("Contact us");
    const email = form.getControlByLogicalName("emailaddress1");
    email.setRequired(true, "Enter an email address so we can reply.");
});`, "Page JavaScript"),
      p("Inside an async function you can also await the same ready function instead of passing a callback. The API isn't ready at page load, so code that runs earlier gets nothing.")
    ),
    section(
      "controls",
      "Controls",
      table(
        ["Method", "Use"],
        ["`getValue()` / `setValue(v)`", "Read or set the value; the shape depends on the control type"],
        ["`setVisible(bool)`", "Show or hide"],
        ["`setDisabled(bool)`", "Lock or unlock"],
        ["`setRequired(bool, message)`", "Make required, with your own message"],
        ["`addValidator(id, fn, message)`", "Add a custom check; fn returns true when the value is valid"],
        ["`removeValidator(id)`, `clearValidators()`", "Take custom checks off"]
      ),
      code(`phone.addValidator("ukPhone", (value) => !value || /^\\+44\\d{9,10}$/.test(value), "Use the +44 format.");`, "Custom validation"),
      p("Lookups return `{ id, name }`, money and number controls take strings, and file and image controls take a browser File object.")
    ),
    section(
      "forms",
      "Forms, tabs and steps",
      ul(
        "`form.tabs`, then each tab's sections, all have `setVisible`.",
        "`form.isMultiStep` tells you whether it's a multistep form.",
        "On a multistep form, `hasNextStep`, `goToNextStep()` and `goToPreviousStep()` move between steps.",
        "`$pages.currentPage.lists.getAll()` returns modern lists so you can read and style rows."
      )
    ),
    section(
      "data",
      "Dataverse rows",
      code(`const id = await $pages.webAPI.createRecord("contacts", { firstname: "Ada", lastname: "Lovelace" });
const rows = await $pages.webAPI.retrieveMultipleRecords("accounts", "$select=name&$top=3");
await $pages.webAPI.updateRecord("accounts", accountId, { name: "Updated name" });`, "$pages.webAPI"),
      note("These calls go through the Power Pages Web API, so each table must be enabled for the Web API in site settings and the user needs table permissions through a web role. See the [Web API create pattern](/patterns/power-pages-web-api-create-record)."),
      p("`$pages.user.signIn()` and `signOut()` send people to sign-in or sign them out.")
    )
  ],
  faqs: [
    { question: "Is this the same as the model-driven Client API?", answer: "No. Model-driven apps use formContext and Xrm. Power Pages has its own $pages API with different objects and methods." },
    { question: "Do I still need jQuery?", answer: "No for most form work. The client API covers show, hide, require and validate. Older examples that use jQuery still work but are harder to maintain." },
    { question: "Why does createRecord return 403?", answer: "The table isn't enabled for the Web API in site settings, or the user's web roles don't have a table permission that allows create." }
  ],
  relatedTools: [],
  relatedPatterns: ["power-pages-basic-form-javascript-validation", "power-pages-web-api-create-record", "power-pages-web-api-read-update-delete"],
  relatedLinks: [listsFormsLink, securityModelLink, { href: "/guides/power-pages-server-logic", label: "Power Pages server logic" }],
  sources: [
    pagesDoc("configure/client-api/", "Power Pages client APIs"),
    pagesDoc("configure/client-api/initialization", "Client API initialization"),
    pagesDoc("configure/client-api/control-methods", "Client API controls"),
    pagesDoc("configure/client-api/dataverse", "Client API Dataverse records, files and images")
  ]
};

export const pagesServerLogicGuide: Guide = {
  slug: "power-pages-server-logic",
  title: "Power Pages server logic: run JavaScript on the server and keep secrets out of the browser",
  shortTitle: "Power Pages server logic",
  description: "What Power Pages server logic is, when to use it instead of client script or the Web API, how to create one and call it from a page, the Server objects for Dataverse, HTTP calls and cloud flows, and the site settings that limit it.",
  eyebrow,
  keywords: ["Power Pages server logic", "Power Pages server side JavaScript", "_api/serverlogics", "Server.Connector.Dataverse", "Power Pages call external API securely"],
  published,
  updated: published,
  quickAnswer: "Server logic is JavaScript that runs on the Power Pages server, not in the browser. You create it in the Set up workspace, give it web roles, and write get, post, put, patch and del functions in Visual Studio Code. Pages call it at /_api/serverlogics/<name> with the CSRF token. Inside, Server.Connector.Dataverse reads and writes rows, Server.Connector.HttpClient calls external APIs, and Server.Connector.CloudFlow starts flows, so API keys and business rules never reach the visitor.",
  sections: [
    section(
      "when",
      "When to use it",
      table(
        ["Need", "Use"],
        ["Show, hide or validate fields", "Client API in page script"],
        ["Simple create, read, update, delete the user is allowed to do", "Power Pages Web API"],
        ["Call an external API with a key", "Server logic"],
        ["Business rules users mustn't be able to bypass", "Server logic"],
        ["Combine several queries and return only what the page needs", "Server logic"]
      )
    ),
    section(
      "create",
      "Create one",
      ol(
        "Edit the site and go to **Set up** > **Server logic**.",
        "Select **New server logic** and name it. The name becomes part of the URL.",
        "Add the web roles allowed to call it.",
        "Select **Edit code** > **Open Visual Studio Code** and write the functions for the HTTP methods you need."
      ),
      code(`function get() {
    const id = Server.Context.QueryParameters["id"];
    const row = Server.Connector.Dataverse.RetrieveRecord("accounts", id, "$select=name,creditlimit");
    Server.Logger.Log("Read account " + id);
    return JSON.stringify(row);
}`, "A GET handler")
    ),
    section(
      "objects",
      "Server objects",
      table(
        ["Object", "What for"],
        ["`Server.Connector.Dataverse`", "CreateRecord, RetrieveRecord, RetrieveMultipleRecords, UpdateRecord, DeleteRecord, InvokeCustomApi"],
        ["`Server.Connector.HttpClient`", "GetAsync, PostAsync, PatchAsync, PutAsync, DeleteAsync to external services"],
        ["`Server.Connector.CloudFlow`", "TriggerAsync to start a cloud flow"],
        ["`Server.Context`", "Input body, QueryParameters, HttpMethod"],
        ["`Server.User`, `Server.SiteSetting`, `Server.EnvironmentVariable`", "Who's calling, and configuration values"],
        ["`Server.Logger`", "Log, Warn and Error for diagnostics"]
      ),
      p("The code is plain JavaScript (ECMAScript 2023) without browser APIs: no DOM, no fetch. Use HttpClient for outbound calls.")
    ),
    section(
      "limits",
      "Settings and limits",
      table(
        ["Site setting", "Default"],
        ["ServerLogic/Enabled", "true"],
        ["ServerLogic/AllowedDomains", "All domains"],
        ["ServerLogic/TimeoutInSeconds", "120, up to 240"]
      ),
      p("Set `AllowedDomains` to the APIs you actually call. Tenant admins can also block outbound HTTP calls from server logic altogether to prevent data leaving.")
    )
  ],
  faqs: [
    { question: "Does server logic ignore table permissions?", answer: "No. Calls are governed by the web roles on the server logic and by table permissions for the Dataverse tables it touches." },
    { question: "Where do I keep API keys?", answer: "In an environment variable or site setting, read with Server.EnvironmentVariable or Server.SiteSetting, not in page script." },
    { question: "Can I deploy server logic with a solution?", answer: "Yes. It's stored in Dataverse with the rest of the site configuration on the enhanced data model." }
  ],
  relatedTools: [],
  relatedPatterns: ["power-pages-trigger-cloud-flow-from-page"],
  relatedLinks: [{ href: "/guides/power-pages-client-api", label: "Power Pages client API" }, securityModelLink, { href: "/guides/power-pages-alm-solutions-pipelines", label: "Power Pages ALM" }],
  sources: [
    pagesDoc("configure/server-logic-overview", "Server logic overview"),
    pagesDoc("configure/author-server-logic", "Author server logic"),
    pagesDoc("configure/server-objects", "Server objects")
  ]
};

export const pagesSearchGuide: Guide = {
  slug: "power-pages-site-search",
  title: "Power Pages site search: Dataverse search, which tables are searched and how to add yours",
  shortTitle: "Power Pages site search",
  description: "How global search works on a Power Pages site, turning on Dataverse search, the site settings that control it, adding your own tables through the Portal Search view, and why results can be missing.",
  eyebrow,
  keywords: ["Power Pages search", "Power Pages Dataverse search", "Power Pages global search custom table", "Portal Search view", "Search/EnableAdditionalEntities", "Power Pages search not returning results"],
  published,
  updated: published,
  quickAnswer: "Site search uses Dataverse search, so first turn on Dataverse search for the environment in the Power Platform admin center. Search covers pages and built-in tables by default. To search your own table, set Search/EnableAdditionalEntities to true, add the table to Search/Filters, make sure its Portal Search view holds the columns to search, and give users table permissions to read it. Results only show rows the user is allowed to see.",
  sections: [
    section(
      "enable",
      "Turn on Dataverse search",
      ol(
        "In the [Power Platform admin center](https://admin.powerplatform.microsoft.com), open the environment and go to **Settings** > **Product** > **Features**.",
        "Under **Search**, turn on **Dataverse search** and save.",
        "Wait for the index to build. Microsoft says that can take an hour or more, and days for large organizations."
      ),
      note("Older sites used Lucene .NET search, which is deprecated. If `Search/EnableDataverseSearch` is false on an old site, plan the move to Dataverse search.")
    ),
    section(
      "settings",
      "Site settings that matter",
      table(
        ["Setting", "What it does"],
        ["Search/Enabled", "Turns global search on or off"],
        ["Search/EnableDataverseSearch", "Uses Dataverse search rather than the old Lucene search"],
        ["Search/EnableAdditionalEntities", "Allows tables beyond the defaults"],
        ["Search/Filters", "The filter tabs and the tables in each"],
        ["Search/IndexQueryName", "The view that defines searchable columns, \"Portal Search\" by default"]
      ),
      p("Intelligent search, which handles misspellings and synonyms, doesn't work if `Search/Query` uses Lucene syntax. Clear that setting to use it.")
    ),
    section(
      "custom",
      "Add your own table",
      ol(
        "Create a view called **Portal Search** on the table with the columns to search. The first column becomes the result title.",
        "Turn on **Search/EnableAdditionalEntities**.",
        "Add the table's logical name to **Search/Filters**, for example `Products:cr123_product`.",
        "Add a table permission with read access for the web roles that should find these rows.",
        "Make sure the table is included in Dataverse search for the environment."
      )
    ),
    section(
      "missing",
      "When results are missing",
      ul(
        "The user doesn't have read table permission on the table, so rows are filtered out.",
        "The column isn't in the Portal Search view.",
        "The index hasn't finished syncing after a change.",
        "Knowledge articles only appear when published and not marked internal."
      )
    )
  ],
  faqs: [
    { question: "Is list search the same as global search?", answer: "No. List search filters the rows of one list and uses FetchXML on the list's columns. Global search covers many tables through Dataverse search." },
    { question: "Can search use generative AI?", answer: "Microsoft documents a generative AI search option for Power Pages. It builds on the same Dataverse search index and permissions." },
    { question: "Can anonymous users search?", answer: "Yes, but only rows that anonymous users have table permissions to read." }
  ],
  relatedTools: [],
  relatedPatterns: ["power-pages-list-filter-search-actions", "power-pages-table-permissions-web-roles"],
  relatedLinks: [listsFormsLink, { href: "/guides/power-apps-dataverse-search-canvas-app", label: "Dataverse search in canvas apps" }, securityModelLink],
  sources: [
    pagesDoc("configure/search/overview", "Search in Power Pages"),
    pagesDoc("configure/search/additional-tables", "Configure additional tables for global search")
  ]
};

export const pagesCodeSitesGuide: Guide = {
  slug: "power-pages-code-sites-single-page-apps",
  title: "Power Pages code sites: host a React, Angular or Vue single-page app",
  shortTitle: "Power Pages code sites (SPA)",
  description: "Build a Power Pages site as a single-page application with your own front-end framework, upload it with pac pages upload-code-site, sign users in and call the Web API, and know what you give up compared with a design-studio site.",
  eyebrow,
  keywords: ["Power Pages code site", "Power Pages single page application", "pac pages upload-code-site", "Power Pages React", "powerpages.config.json", "Power Pages SPA"],
  published,
  updated: published,
  quickAnswer: "A code site is a Power Pages site that runs entirely in the browser from your own React, Angular or Vue build. You upload it with pac pages upload-code-site (PAC CLI 1.44 or later, site version 9.7.4 or later), then activate it from the inactive sites list. You still get Power Pages sign-in, web roles, table permissions and the Web API, but not the pages or styling workspaces, Liquid or multiple languages. Environments that block .js attachments must allow them first.",
  sections: [
    section(
      "setup",
      "Before you start",
      ul(
        "Power Platform CLI 1.44 or later, signed in to the environment.",
        "Admin rights on the environment.",
        "In the admin center, under **Settings** > **Product** > **Privacy + Security**, remove `js` from **Blocked Attachments**.",
        "A front-end project in source control."
      )
    ),
    section(
      "upload",
      "Upload and activate",
      code(`npm run build
pac pages upload-code-site --rootPath "." --compiledPath "./dist" --siteName "Contoso portal"`, "PAC CLI"),
      p("Put `siteName` and the compiled path in a `powerpages.config.json` file in the project root and you only need `--rootPath`. The first upload shows the site under **Inactive sites** in Power Pages; activate it there. Later uploads update it, and `pac pages download-code-site` brings the files back down.")
    ),
    section(
      "auth",
      "Sign-in and data",
      ul(
        "Set up an identity provider as for any site; sign-in still happens through Power Pages.",
        "Read the signed-in user and their web roles on the client to decide what to render.",
        "Call the Power Pages Web API for data, with tables enabled and table permissions in place.",
        "For local development against the Web API, Microsoft documents bearer authentication with Entra ID on site version 9.7.6.6 or later."
      ),
      note("Hiding a route in your app isn't security. Table permissions on the server decide what data a user can get, whatever the front end does.")
    ),
    section(
      "differences",
      "What's different from a normal site",
      table(
        ["Area", "Code site behaviour"],
        ["Pages workspace", "Not supported; use your router"],
        ["Styling workspace", "Not supported; use your own CSS"],
        ["Liquid", "Not supported"],
        ["Languages", "One language; load your own resources"],
        ["Refreshing a deep link", "The server returns the root page and your router takes over"],
        ["Git integration", "Not supported; use your own repo and PAC CLI"]
      )
    )
  ],
  faqs: [
    { question: "Which data model do code sites use?", answer: "Always the enhanced data model, so you can deploy them with solutions and pipelines." },
    { question: "Can I mix code-site pages with design-studio pages?", answer: "No. A code site is managed through source code and the CLI only." },
    { question: "Why did upload fail with an attachment error?", answer: "The environment blocks .js files. Remove js from Blocked Attachments in the environment's privacy and security settings." }
  ],
  relatedTools: [],
  relatedPatterns: ["power-pages-pac-cli-download-upload-source-control", "power-pages-web-api-read-update-delete"],
  relatedLinks: [{ href: "/guides/power-pages-alm-solutions-pipelines", label: "Power Pages ALM" }, { href: "/guides/power-pages-authentication-identity-providers", label: "Power Pages identity providers" }, securityModelLink],
  sources: [
    pagesDoc("configure/create-code-sites", "Create and deploy a single-page application"),
    learnDoc("power-platform/developer/cli/reference/pages", "pac pages command reference")
  ]
};

export const pagesEnhancedDataModelGuide: Guide = {
  slug: "power-pages-enhanced-data-model",
  title: "Power Pages enhanced data model vs standard: check yours and migrate",
  shortTitle: "Power Pages enhanced data model",
  description: "What the Power Pages enhanced data model is, why new features and solution-based ALM need it, how to tell which model a site uses, and the PAC CLI steps to migrate a standard data model site.",
  eyebrow,
  keywords: ["Power Pages enhanced data model", "Power Pages standard data model", "pac pages migrate-datamodel", "powerpagecomponent", "Power Pages Management app", "Power Pages migrate data model"],
  published,
  updated: published,
  quickAnswer: "The standard data model stores site configuration in many adx_ tables that aren't solution-aware. The enhanced data model stores it in system and virtual tables, mainly the Site Component (powerpagecomponent) table, so sites go in solutions, Git integration and pipelines, and get updates automatically. New sites use it by default. Check a site in the admin center's Site details, by the app name (Power Pages Management means enhanced), or with pac pages list -v. Migrate with pac pages migrate-datamodel.",
  sections: [
    section(
      "why",
      "Why it matters",
      table(
        ["", "Standard", "Enhanced"],
        ["Where configuration lives", "adx_ tables", "System tables such as powerpagecomponent"],
        ["Solutions, Git integration, pipelines", "No", "Yes"],
        ["Environment variables for site settings", "No, uses deployment profiles", "Yes"],
        ["Updates", "Manual package updates", "Automatic"],
        ["New features", "Not guaranteed", "Built here first"]
      )
    ),
    section(
      "check",
      "Which model is my site on?",
      ul(
        "Admin center: **Resources** > **Power Pages sites** > the site > **Manage**, then the **Data Model** field.",
        "Design studio: the **Set up** workspace shows it.",
        "The configuration app is called **Power Pages Management** on enhanced and **Portal Management** on standard.",
        "`pac pages list -v` lists sites with their model."
      )
    ),
    section(
      "migrate",
      "Migrate a standard site",
      ol(
        "Back up, and try the migration on a copy of the environment first.",
        "Generate a customization report: `pac pages migrate-datamodel --webSiteId <id> --siteCustomizationReportPath <folder>`. This doesn't change the site.",
        "Migrate configuration: `pac pages migrate-datamodel --webSiteId <id> --mode configurationData`, or `--mode all` for one pass.",
        "Check progress with `--checkMigrationStatus` until it completes.",
        "Migrate references with `--mode configurationDataReferences` if you migrated in stages, then switch the site with `--updateDatamodelVersion`.",
        "Test sign-in, forms, lists, Liquid and permissions before switching production."
      ),
      note("Some sites built from older Dynamics 365 templates, such as Community and Customer Self Service, can't be migrated yet. Check Microsoft's list before you plan.")
    )
  ],
  faqs: [
    { question: "Do I have to migrate?", answer: "Not immediately, but solution-based ALM, pipelines, Git integration and new features need the enhanced model, so plan it for any site you'll keep." },
    { question: "Does migration change my site's URL?", answer: "No. It changes where configuration is stored. Test thoroughly because custom code that reads adx_ tables directly may break." },
    { question: "What about code sites?", answer: "Code sites always use the enhanced data model." }
  ],
  relatedTools: [],
  relatedPatterns: ["power-pages-pac-cli-download-upload-source-control"],
  relatedLinks: [{ href: "/guides/power-pages-alm-solutions-pipelines", label: "Power Pages ALM" }, gettingStartedLink],
  sources: [
    pagesDoc("admin/enhanced-data-model", "Enhanced data model"),
    pagesDoc("admin/migrate-enhanced-data-model", "Migrate to the enhanced data model")
  ]
};

export const pagesAlmGuide: Guide = {
  slug: "power-pages-alm-solutions-pipelines",
  title: "Power Pages ALM: move a site from dev to test to production",
  shortTitle: "Power Pages ALM",
  description: "Plan ALM for a Power Pages site: environments, why the data model decides your tools, built-in tools (solutions, Git integration, pipelines) versus developer tools (PAC CLI, Azure DevOps, GitHub), environment variables for site settings, and what to do after a deployment.",
  eyebrow,
  keywords: ["Power Pages ALM", "Power Pages pipelines", "Power Pages solution", "Power Pages deploy to production", "Power Pages environment variables site settings", "Power Pages dev test prod"],
  published,
  updated: published,
  quickAnswer: "Build in development and deploy to test and production only through a release process. Enhanced data model sites and code sites can go in a solution and move with pipelines in Power Platform, which need Managed Environments. Standard data model sites can't go in solutions, so use PAC CLI with deployment profiles. Use environment variables for site settings that differ per environment, such as identity provider details. After the first deployment, reactivate the site in the target environment; after later ones, clear the server cache.",
  sections: [
    section(
      "approach",
      "Pick your tools",
      table(
        ["", "Built-in tools", "Developer tools"],
        ["Sites", "Enhanced data model and code sites", "Any site"],
        ["Source control", "Git integration in development", "Your own repo, filled by PAC CLI"],
        ["Deploy with", "Managed solutions through pipelines", "Azure Pipelines, GitHub Actions or PAC CLI"],
        ["Per-environment values", "Environment variables in site settings", "Deployment profiles or deployment settings files"],
        ["Roll back", "Redeploy an earlier version from pipeline history", "Redeploy a tagged build"]
      )
    ),
    section(
      "pipelines",
      "Deploy with pipelines",
      ol(
        "Add the site to a solution in development, along with the tables, flows and apps it depends on.",
        "Turn hard-coded site settings into environment variables.",
        "In the solution, select **Pipelines**, choose the pipeline and **Deploy here**.",
        "Enter values for environment variables in the target stage.",
        "The first time, reactivate the site in the target environment.",
        "Later deployments: clear the server-side cache on the target site to see changes."
      ),
      p("Pipelines need Managed Environments. The [pipelines guide](/guides/power-platform-pipelines-guide) covers set-up.")
    ),
    section(
      "rules",
      "Ground rules",
      ul(
        "Never edit test or production sites directly. Changes there get overwritten by the next deployment.",
        "Keep table permissions, web roles and site settings in the solution so they move with the site.",
        "Give each developer their own development environment where you can.",
        "Content that's data, such as records shown on pages, doesn't move with configuration. Plan a data migration for it."
      )
    )
  ],
  faqs: [
    { question: "Can I move a standard data model site with a solution?", answer: "No. Standard sites store configuration in tables that aren't solution-aware. Use PAC CLI download and upload with deployment profiles, or migrate to the enhanced model." },
    { question: "Why don't I see my changes after deployment?", answer: "Clear the server-side cache on the target site. Power Pages caches configuration." },
    { question: "How do I handle different sign-in settings per environment?", answer: "Point the identity provider site settings at environment variables and give each stage its own values." }
  ],
  relatedTools: ["deployment-settings-generator", "solution-layering-checklist-generator"],
  relatedPatterns: ["power-pages-pac-cli-download-upload-source-control", "power-platform-pipelines-dev-test-prod"],
  relatedLinks: [{ href: "/guides/power-pages-enhanced-data-model", label: "Enhanced data model" }, { href: "/guides/power-platform-pipelines-guide", label: "Power Platform pipelines" }, { href: "/guides/power-platform-managed-environments", label: "Managed Environments" }],
  sources: [
    learnDoc("power-platform/alm/power-pages/plan-alm", "Plan ALM for Power Pages"),
    learnDoc("power-platform/alm/power-pages/power-pages-pipelines", "Deploy Power Pages sites with pipelines"),
    learnDoc("power-platform/alm/power-pages/environment-variables-for-site-settings", "Use environment variables with site settings")
  ]
};

export const pagesSecurityScanGuide: Guide = {
  slug: "power-pages-security-scan-site-checker",
  title: "Check a Power Pages site before go-live: security scan and Site Checker",
  shortTitle: "Security scan and Site Checker",
  description: "Two built-in checks for Power Pages: the security scan in the Security workspace, which tests your pages for vulnerabilities, and Site Checker in the admin center, which diagnoses configuration and performance problems.",
  eyebrow,
  keywords: ["Power Pages security scan", "Power Pages Site Checker", "Power Pages security workspace", "Power Pages vulnerability scan", "Power Pages diagnostics"],
  published,
  updated: published,
  quickAnswer: "Run the security scan from the Security workspace in the design studio with Run Deep Scan. It scans anonymous pages by default, and authenticated pages too if you give it a test account. You get an email when it finishes and a report of failed checks with fixes. Site Checker is in the Power Platform admin center under the site's Site Health section; it checks configuration, provisioning and performance issues and offers one-click fixes for some.",
  sections: [
    section(
      "scan",
      "Security scan",
      ol(
        "Open the site in the design studio and go to the **Security** workspace.",
        "Select **Run Deep Scan**.",
        "To include signed-in pages, tick **Include authenticated pages in scan** and enter a test account. Use one with the web roles you want to test, not an admin.",
        "Wait for the email, then review the report. Download it as a PDF if you need it for sign-off."
      ),
      note("Run it against a test copy if you can. A scan sends real requests to your pages.")
    ),
    section(
      "checker",
      "Site Checker",
      ol(
        "In the [Power Platform admin center](https://admin.powerplatform.microsoft.com), go to **Resources** > **Power Pages sites** and select the site.",
        "In **Site Health**, select **Run** on the Site Checker panel.",
        "Review the results, sorted errors first. Expand an issue for details and mitigation; some have a button to fix it."
      ),
      p("If the site is turned off or IP filtering is on, some checks are skipped.")
    ),
    section(
      "checklist",
      "Before go-live",
      ul(
        "Security scan clean, or remaining alerts accepted in writing.",
        "Site Checker shows no errors.",
        "Table permissions reviewed for anonymous users.",
        "WAF and a custom domain set up for production.",
        "Site visibility set to public only when you're ready."
      ),
      p("The [go-live checklist pattern](/patterns/power-pages-go-live-checklist-site-visibility) has the full list.")
    )
  ],
  faqs: [
    { question: "Does the scan test my table permissions?", answer: "It looks for common web vulnerabilities. It doesn't prove your table permissions are right; review those separately with test users." },
    { question: "How often should I scan?", answer: "Before go-live and after significant changes, such as new pages, forms or custom scripts." },
    { question: "Is the report available in other languages?", answer: "Microsoft says report summaries are only supported in English (US)." }
  ],
  relatedTools: [],
  relatedPatterns: ["power-pages-go-live-checklist-site-visibility", "power-pages-table-permissions-web-roles"],
  relatedLinks: [{ href: "/guides/power-pages-web-application-firewall", label: "Web Application Firewall" }, securityModelLink],
  sources: [
    pagesDoc("security/security-scan", "Run security scan"),
    pagesDoc("admin/site-checker", "Run Site Checker")
  ]
};

export const pagesAgentGuide: Guide = {
  slug: "power-pages-add-agent",
  title: "Add an agent to a Power Pages site",
  shortTitle: "Power Pages agents",
  description: "Add an AI agent to a Power Pages site that answers questions from your site content, use an existing Copilot Studio agent instead, control who sees it with web roles, and know the admin settings and costs involved.",
  eyebrow,
  keywords: ["Power Pages agent", "Power Pages chatbot", "Power Pages Copilot Studio", "Power Pages site agent", "Power Pages generative answers"],
  published,
  updated: published,
  quickAnswer: "In the Set up workspace, under AI Assistance, select Agents and turn on Site agent. Power Pages creates a Copilot Studio agent that answers from your site content, respecting the visitor's web roles. You can add an existing Copilot Studio agent instead, and a site can have several agents shown to different web roles. A tenant admin must allow publishing agents with AI features, the HTTP connector mustn't be blocked, and after the trial the agent uses Copilot Credits.",
  sections: [
    section(
      "prereqs",
      "Before you start",
      ul(
        "The tenant setting **Publish Copilots with AI features** is on.",
        "Data policies don't block the HTTP connector in the environment, because the agent uses it to talk to the site.",
        "You have Copilot Credits or understand the trial will end."
      )
    ),
    section(
      "add",
      "Add the agent",
      ol(
        "Edit the site and go to **Set up** > **AI Assistance** > **Agents**.",
        "Turn on **Site agent**, or select **Add agent** to use one you already built in Copilot Studio.",
        "Assign the web roles that should see it.",
        "Customize the greeting and look, then preview the site."
      ),
      p("An agent created from Power Pages uses OAuth token pass-through, so it knows who the signed-in visitor is and only answers from content they can see.")
    ),
    section(
      "extend",
      "Go further",
      ul(
        "Open the agent in Copilot Studio to add topics, tools and more knowledge. See [knowledge sources](/guides/copilot-studio-knowledge-sources).",
        "Build an agent from a form so visitors can create records by chatting.",
        "Hand off to a live person with Omnichannel in Dynamics 365 Customer Service."
      ),
      note("Test with anonymous and signed-in accounts. An agent that answers from public data can say things your pages don't.")
    )
  ],
  faqs: [
    { question: "Does the agent see data users can't?", answer: "Agents created from Power Pages are aware of the visitor's web roles and use token pass-through, so answers are based on what that visitor can access." },
    { question: "What does it cost?", answer: "The agent starts as a trial and then uses Copilot Credits for each answer. See the Copilot Credits guide for rates." },
    { question: "Can I show different agents on different pages?", answer: "You can add several agents and control who sees each with web roles." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [{ href: "/guides/copilot-studio-licensing-copilot-credits", label: "Copilot Credits" }, { href: "/guides/copilot-studio-knowledge-sources", label: "Copilot Studio knowledge sources" }, gettingStartedLink],
  sources: [
    pagesDoc("getting-started/add-agent-overview", "What is an agent?"),
    pagesDoc("getting-started/enable-agent", "Add an agent from the setup workspace")
  ]
};

export const pagesDomainCdnGuide: Guide = {
  slug: "power-pages-custom-domain-cdn",
  title: "Power Pages custom domain, SSL certificate and CDN",
  shortTitle: "Custom domain and CDN",
  description: "Put a Power Pages site on your own domain with a Microsoft managed or your own SSL certificate, turn on the content delivery network for faster static files, and avoid the conflicts with WAF and IP restrictions.",
  eyebrow,
  keywords: ["Power Pages custom domain", "Power Pages SSL certificate", "Power Pages CDN", "Power Pages Microsoft managed certificate", "Power Pages DNS CNAME"],
  published,
  updated: published,
  quickAnswer: "Custom domains need a production site. In the admin center, open the site, select Connect Custom Domain, pick a certificate and follow the DNS steps. A Microsoft managed certificate is provisioned and renewed for you, but isn't available when CDN or WAF is on; then upload your own PFX (SHA-2, 2,048-bit key, full chain, TripleDES-encrypted). CDN is a toggle on the Performance and protection card for production sites and caches static files at the edge, but doesn't work with IP restrictions.",
  sections: [
    section(
      "domain",
      "Add a custom domain",
      ol(
        "Make sure the site is in production, not trial.",
        "In the [Power Platform admin center](https://admin.powerplatform.microsoft.com), go to **Resources** > **Power Pages sites**, select the site and **Manage**.",
        "In **Site Details**, select **Connect Custom Domain**.",
        "Choose **Add Microsoft Managed certificate**, upload a new PFX, or pick one you uploaded before.",
        "Add the DNS records you're shown, usually a CNAME, and wait for validation."
      )
    ),
    section(
      "cert",
      "Your own certificate",
      ul(
        "Signed by a trusted certificate authority.",
        "Exported as a password-protected PFX that includes the private key and every intermediate certificate.",
        "Key at least 2,048 bits, SHA-2.",
        "PFX encrypted with TripleDES; AES-256 isn't supported.",
        "Includes the server authentication extended key usage."
      ),
      note("Put a renewal reminder in someone's calendar. An expired certificate takes the site down for everyone on the custom domain.")
    ),
    section(
      "cdn",
      "Content delivery network",
      p("Turn on **Content Delivery Network** on the site's Performance and protection card. Images, scripts and style sheets are then served from edge servers near each visitor. It's for production sites only, isn't available in Singapore Local, China or the UAE region, and doesn't support IP-restricted sites."),
      p("With CDN on and a custom domain, Power Pages uses Azure Front Door managed TLS certificates for the domain.")
    )
  ],
  faqs: [
    { question: "Can I use a custom domain on a trial site?", answer: "No. Convert the site to production first." },
    { question: "Why is the Microsoft managed certificate option missing?", answer: "It isn't offered when CDN or WAF is turned on. Upload your own certificate instead." },
    { question: "Will CDN show stale pages?", answer: "CDN caches static files. If a change to a script or style doesn't show, clear the cache and hard-refresh the browser." }
  ],
  relatedTools: [],
  relatedPatterns: ["power-pages-go-live-checklist-site-visibility"],
  relatedLinks: [{ href: "/guides/power-pages-web-application-firewall", label: "Web Application Firewall" }, gettingStartedLink],
  sources: [
    pagesDoc("admin/add-custom-domain", "Add a custom domain name"),
    pagesDoc("configure/configure-cdn", "Content Delivery Network")
  ]
};

export const powerPagesDepthGuides: Guide[] = [
  pagesAuthProvidersGuide,
  pagesWafGuide,
  pagesClientApiGuide,
  pagesServerLogicGuide,
  pagesSearchGuide,
  pagesCodeSitesGuide,
  pagesEnhancedDataModelGuide,
  pagesAlmGuide,
  pagesSecurityScanGuide,
  pagesAgentGuide,
  pagesDomainCdnGuide
];
