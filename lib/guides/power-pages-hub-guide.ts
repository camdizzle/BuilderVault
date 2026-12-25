import { learnDoc, note, p, section, table, type Guide } from "./types";

// A hub for every Power Pages guide, error page and pattern on the site, grouped by the task a site maker is doing.
// Modeled on copilot-studio-hub-guide.ts. Every link is checked by the QA link crawl. When a new Power Pages guide,
// error page or pattern ships, add it here.

const published = "2026-12-13";
const updated = "2026-12-25";

const g = (slug: string, label: string) => `[${label}](/guides/${slug})`;
const e = (slug: string, label: string) => `[${label}](/errors/${slug})`;
const pt = (slug: string, label: string) => `[${label}](/patterns/${slug})`;

export const powerPagesHubGuide: Guide = {
  slug: "power-pages-guides-by-task",
  title: "Power Pages guides by task: every how-to, error fix and pattern in one place",
  shortTitle: "Power Pages guides by task",
  description: "Every BuilderVault Power Pages guide, error page and pattern, organised by what you're trying to do: create and style a site, show and collect Dataverse data, set up sign-in and security, write Liquid and Web API code, add an agent, go live and fix errors.",
  eyebrow: "Power Pages how-to",
  keywords: [
    "Power Pages guides",
    "Power Pages tutorials",
    "Power Pages how to",
    "Power Pages troubleshooting",
    "Power Pages errors",
    "Power Pages examples",
    "Power Pages patterns"
  ],
  published,
  updated,
  quickAnswer: "New to Power Pages? Follow the six-step learning path first. Otherwise, find the task you're on below: design, lists and forms, sign-in and security, Liquid and the Web API, agents, or going live. Each section links the guide to read, the error pages for what goes wrong, and worked patterns you can copy. Read the security section before you put real data behind a public site.",
  sections: [
    section(
      "start",
      "Start here",
      p("If you've never built a site, the [Power Pages learning path](/start/power-pages) takes you through six steps in order, each with a checkpoint. Come back to this page when you need something specific."),
      table(
        ["Read", "When"],
        [g("power-pages-getting-started", "Getting started with Power Pages"), "Creating your first site and learning the design studio"],
        [g("power-pages-security-model", "Power Pages security explained"), "Before any real data goes on the site"],
        [g("power-pages-enhanced-data-model", "Enhanced data model vs standard"), "Checking which data model an older site uses"]
      )
    ),
    section(
      "design",
      "Design and style the site",
      table(
        ["Read", "When"],
        [g("power-pages-styling-themes-custom-css", "Style a Power Pages site"), "Themes, fonts, colours and custom CSS"],
        [g("power-pages-liquid-basics", "Liquid basics"), "Showing data, user details or logic on a page"],
        [g("power-pages-multilingual-sites", "Multilingual sites"), "Offering the site in more than one language"]
      ),
      p("Errors: " + e("power-pages-list-filter-labels-missing-design-studio", "List filter labels are missing") + ", " + e("portal-management-app-error-in-one-of-the-scripts-for-this-record", "Portal Management app script error") + "."),
      p("Patterns: " + pt("power-pages-web-templates-reusable-layouts", "Reusable layouts with web templates") + ", " + pt("power-pages-content-snippets-site-settings", "Editable text with content snippets and site settings") + ", " + pt("power-pages-show-content-by-web-role", "Show content by sign-in state and web role") + ", " + pt("power-pages-liquid-user-object-personalise", "Personalise content with the Liquid user object") + ".")
    ),
    section(
      "data",
      "Show and collect Dataverse data",
      table(
        ["Read", "When"],
        [g("power-pages-lists-and-forms", "Lists and forms"), "Showing rows in a list and creating or editing them in a form"],
        [g("power-pages-client-api", "The Power Pages client API"), "Showing, hiding, requiring or validating fields with JavaScript"],
        [g("power-pages-site-search", "Site search"), "Making your own tables searchable"],
        [g("power-pages-power-bi-embed", "Embed Power BI"), "Showing reports and dashboards on a page"]
      ),
      p("Patterns: " + pt("power-pages-list-filter-search-actions", "Lists with search, filters and row actions") + ", " + pt("power-pages-multistep-form-conditional-steps", "Multistep forms with conditional steps") + ", " + pt("power-pages-basic-form-javascript-validation", "Custom form validation") + ", " + pt("power-pages-prefill-form-fields", "Prefill form fields") + ", " + pt("power-pages-cascading-dropdown-javascript-web-api", "Dependent drop-downs") + ", " + pt("power-pages-file-upload-notes-sharepoint-azure", "Let visitors upload files") + "."),
      p("Errors: " + e("you-dont-have-permission-to-create-entity-power-pages", "You don't have permission to create entity") + ", " + e("table-permissions-should-be-enabled-for-this-record-power-pages", "Table permissions should be enabled") + ", " + e("power-pages-exceeded-maximum-number-of-characters-in-this-field", "exceeded the maximum number of characters") + ", " + e("power-pages-power-bi-configuration-error-occurred-rendering-report", "Power BI configuration error") + ".")
    ),
    section(
      "security",
      "Set up sign-in and security",
      table(
        ["Read", "When"],
        [g("power-pages-security-model", "Power Pages security explained"), "Understanding visibility, web roles, table and page permissions"],
        [g("power-pages-authentication-identity-providers", "Identity providers"), "Choosing how employees, customers or partners sign in"],
        [g("power-pages-web-application-firewall", "Web Application Firewall"), "Blocking attacks, countries or IP ranges"],
        [g("power-pages-security-scan-site-checker", "Security scan and Site Checker"), "Checking the site before go-live"]
      ),
      p("Patterns: " + pt("power-pages-table-permissions-web-roles", "Table permissions and web roles") + ", " + pt("power-pages-authentication-entra-external-id", "Set up sign-in") + ", " + pt("power-pages-invitations-web-roles-onboarding", "Onboard external users with invitations") + "."),
      p("Errors: " + e("table-permissions-should-be-enabled-for-this-record-power-pages", "Table permissions should be enabled") + ", " + e("you-dont-have-permission-to-create-entity-power-pages", "You don't have permission to create entity") + ", " + e("power-pages-cant-assign-web-role-to-contact-mspp-webrole", "Can't assign a web role to a contact") + "."),
      note("A user who sees nothing in a list usually has no table permission for that table through their web role, not a broken list. Check table permissions before you change the list.")
    ),
    section(
      "code",
      "Write code: Liquid, the Web API, server logic and flows",
      table(
        ["Read", "When"],
        [g("power-pages-liquid-basics", "Liquid basics"), "Server-side templates and FetchXML queries on a page"],
        [g("power-pages-web-api-wildcard-fields-migration", "Replace the Web API * wildcard"), "Web API calls stopped working after September 2026"],
        [g("power-pages-server-logic", "Server logic"), "Running JavaScript on the server and keeping secrets out of the browser"],
        [g("power-pages-client-api", "The client API"), "Scripting forms, controls and lists"],
        [g("power-pages-code-sites-single-page-apps", "Code sites"), "Hosting a React, Angular or Vue single-page app"]
      ),
      p("Patterns: " + pt("power-pages-liquid-fetchxml-list", "Query Dataverse with FetchXML in Liquid") + ", " + pt("power-pages-web-api-create-record", "Create a row with the Web API") + ", " + pt("power-pages-web-api-read-update-delete", "Read, update and delete rows with the Web API") + ", " + pt("power-pages-trigger-cloud-flow-from-page", "Call a Power Automate flow from a page") + "."),
      table(
        ["Web API error", "Usual cause"],
        [e("attribute-in-table-is-not-enabled-for-web-api-power-pages", "Attribute is not enabled for Web Api"), "The column isn't in the table's Webapi fields site setting"],
        [e("attribute-cannot-be-found-for-table-power-pages", "Attribute cannot be found for table"), "A wrong logical name in the call or the fields setting"],
        [e("resource-not-found-for-the-segment-power-pages-web-api", "Resource not found for the segment"), "A wrong entity set name in the URL"],
        [e("cds-error-occurred-power-pages-web-api", "CDS error occurred (9004010D)"), "Dataverse rejected the request behind the call"],
        [e("anti-forgery-cookie-token-and-form-field-token-do-not-match-power-pages", "Anti-forgery token does not match"), "A missing or stale CSRF token header on a call that changes data"],
        [e("you-dont-have-permission-to-create-entity-power-pages", "You don't have permission to create entity"), "No table permission lets the visitor's web roles do this action"]
      )
    ),
    section(
      "agents",
      "Add an AI agent to the site",
      table(
        ["Read", "When"],
        [g("power-pages-add-agent", "Add an agent to Power Pages"), "Answering visitors' questions from site content or an existing agent"],
        [g("copilot-studio-guides-by-task", "Copilot Studio guides by task"), "Building or fixing the agent itself"]
      )
    ),
    section(
      "live",
      "Go live and manage changes",
      table(
        ["Read", "When"],
        [g("power-pages-security-scan-site-checker", "Security scan and Site Checker"), "The last checks before going public"],
        [g("power-pages-custom-domain-cdn", "Custom domain and CDN"), "Putting the site on your own domain with SSL"],
        [g("power-pages-alm-solutions-pipelines", "Power Pages ALM"), "Moving a site from dev to test to production"],
        [g("power-pages-enhanced-data-model", "Enhanced data model"), "Migrating an older site so solution-based ALM works"],
        [g("power-pages-seo-search-engine-indexing", "SEO and search engine indexing"), "Getting the site found in search"],
        [g("power-pages-licensing-capacity", "Licensing and capacity"), "Working out what the site's visitors cost"]
      ),
      p("Patterns: " + pt("power-pages-go-live-checklist-site-visibility", "Go-live checklist: visibility, domain and security") + ", " + pt("power-pages-pac-cli-download-upload-source-control", "Source control with the PAC CLI") + "."),
      p("Errors: " + e("power-pages-site-doesnt-load-server-error", "Site won't load: server error") + ", " + e("power-pages-you-dont-have-permission-to-create-azure-active-directory", "no permission to create Azure Active Directory") + ", " + e("cannot-install-power-pages-generator-spawnsync-npm-cmd-enoent", "Cannot install Power Pages generator") + ".")
    ),
    section(
      "errors",
      "Fix an error you don't see here",
      p("Paste the message into the [error library](/errors#power-pages), which lists every Power Pages error page. For Web API errors, open your browser's developer tools and read the full response body: it usually names the table or column at fault.")
    )
  ],
  faqs: [
    { question: "Where should I start learning Power Pages?", answer: "Follow the six-step Power Pages learning path at /start/power-pages. It goes from a first site to a secure site that's live on its own domain, with a checkpoint at each step." },
    { question: "Why can't signed-in users see data on my Power Pages site?", answer: "Usually because no table permission gives their web role access to that table. Read the Power Pages security guide, then check table permissions before changing the list or form." }
  ],
  relatedTools: [],
  relatedPatterns: ["power-pages-table-permissions-web-roles", "power-pages-web-api-read-update-delete", "power-pages-go-live-checklist-site-visibility"],
  relatedLinks: [
    { href: "/start/power-pages", label: "Learn Power Pages step by step" },
    { href: "/errors#power-pages", label: "Power Pages error pages" }
  ],
  sources: [learnDoc("power-pages/introduction", "What is Power Pages?")]
};
