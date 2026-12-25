import { code, learnDoc, note, ol, p, section, table, ul, type Guide } from "./types";

// Power Pages and Copilot Studio guides (round of 50).
// Checked on 2026-12-25 against:
// - Power Pages: "Generate answers from public data using Bing search" (getting-started/force-bing-index, 2026-07-19),
//   "Site visibility" (security/site-visibility, 2026-10-30), "Web templates" (configure/web-templates), "Liquid
//   objects" (configure/liquid/liquid-objects: sitemap and page objects), "Enable multiple-language website support"
//   (configure/enable-multiple-language-support, 2025-08-06), "Set up Power BI integration"
//   (admin/set-up-power-bi-integration, 2026-04-28), "Add a Power BI component" (getting-started/add-power-bi),
//   "Add a Power BI report or dashboard to a web page" (configure/add-powerbi-report) and the powerbi tag in
//   "Dataverse Liquid tags" (configure/liquid/dataverse-liquid-tags).
// - SupportArticles-docs support/power-platform/power-pages: "Troubleshoot common Portal Management app issues"
//   (ms.date 08/04/2026), languages and translations section.
// - The licensing and Copilot Studio sources are listed above each of those guides.

const published = "2026-12-25";
const pagesEyebrow = "Power Pages how-to";
const studioEyebrow = "Copilot Studio how-to";
const pagesDoc = (page: string, label: string) => learnDoc(`power-pages/${page}`, label);
const studioDoc = (page: string, label: string) => learnDoc(`microsoft-copilot-studio/${page}`, label);

const gettingStartedLink = { href: "/guides/power-pages-getting-started", label: "Get started with Power Pages" };
const customDomainLink = { href: "/guides/power-pages-custom-domain-cdn", label: "Power Pages custom domain and CDN" };
const liquidLink = { href: "/guides/power-pages-liquid-basics", label: "Liquid basics for Power Pages" };
const securityModelLink = { href: "/guides/power-pages-security-model", label: "Power Pages security model" };

export const pagesSeoGuide: Guide = {
  slug: "power-pages-seo-search-engine-indexing",
  title: "Power Pages SEO: page titles, descriptions, robots.txt, sitemaps and indexing",
  shortTitle: "Power Pages SEO and indexing",
  description: "Get a Power Pages site found by search engines: make it public, set page titles and descriptions, add robots.txt as a web file, build an XML sitemap with Liquid, verify the site in Bing Webmaster Tools and submit URLs.",
  eyebrow: pagesEyebrow,
  keywords: [
    "Power Pages SEO",
    "Power Pages robots.txt",
    "Power Pages sitemap.xml",
    "Power Pages meta description",
    "Power Pages Bing Webmaster Tools",
    "Power Pages site not indexed"
  ],
  published,
  updated: published,
  quickAnswer: "Search engines can only index a public site, so switch site visibility to Public first. Then give every web page a clear title and fill in its Description field, add a robots.txt web file at the home page, publish a sitemap page rendered by a Liquid web template with an XML MIME type, verify the site in Bing Webmaster Tools (and Google Search Console) with a web file or a meta tag in the Head/Bottom content snippet, and submit your key URLs. Microsoft says Bing indexing can take several hours to a day.",
  sections: [
    section(
      "visibility",
      "Step 1: the site has to be public",
      p("All new Power Pages sites are private. Microsoft says only makers and the organisation users they grant access to can view a private site, and they have to sign in with Microsoft Entra ID first. A search engine crawler can't do that, so nothing on a private site gets indexed."),
      ul(
        "Switch visibility to **Public** when the site is ready to launch. Until then, keep it private.",
        "Only some people can change visibility: members of the Power Platform administrator or Dynamics 365 administrator Entra roles, and System administrators unless a tenant setting (shown below) is false.",
        "A tenant admin can stop makers making a non-production site public, so plan to index the production site, not a trial or test copy."
      ),
      code(`enableSystemAdminsToChangeSiteVisibility`, "Tenant setting (powerPlatform.powerPages)"),
      note("Pages that need sign-in, or that a web role's page permissions hide from anonymous visitors, can't be indexed either. That's usually what you want, but check that your landing and information pages are readable without signing in.")
    ),
    section(
      "titles",
      "Step 2: page titles and descriptions",
      p("Each web page record has a **Title**, which visitors see in the page heading and browser tab, and a **Description**. Microsoft's indexing guide tells you to set the description on every page you want indexed:"),
      ol(
        "In the design studio, select **More items** (**...**) > **Portal Management**.",
        "Under **Content**, select **Web Pages** and open a page.",
        "Fill in **Description** on both the **Information** form and the **Content Page** form, then select **Save & Close**."
      ),
      table(
        ["Write", "Avoid"],
        ["A title that says what the page is about, such as \"Apply for a parking permit\"", "Generic titles such as \"Home\" or \"Page 2\" on many pages"],
        ["A one or two sentence description that answers \"why open this page?\"", "Leaving the description empty, or the same text on every page"],
        ["One topic per page, matching what people search for", "Long pages that mix unrelated topics"]
      ),
      p("After publishing, open the live page and view its source to check what ends up in the head. If your site uses custom templates, make sure they still output the title and description.")
    ),
    section(
      "robots",
      "Step 3: add robots.txt",
      p("robots.txt tells crawlers what they may fetch. In Power Pages it's a web file whose partial URL is the file name, under the home page. Microsoft's steps:"),
      ol(
        "Create a text file named **Robots.txt** on your computer with the content below.",
        "In Portal Management, under **Content**, select **Web Files** > **+ New**.",
        "Set **Name** to Robots.txt, **Website** to your site, **Parent Page** to the home page, **Partial Url** to Robots.txt and **Publishing State** to **Published**.",
        "Select **Save**, open the **Notes** tab, upload the file, and select **Save & Close**."
      ),
      code(`User-agent: *
Disallow:`, "Microsoft's example: allow everything"),
      p("You can add `Disallow:` lines for sections you don't want crawled, and a `Sitemap:` line with the full address of your sitemap page."),
      note("robots.txt isn't security. Anyone can still open a disallowed page. Protect data with page permissions, web roles and table permissions.")
    ),
    section(
      "sitemap",
      "Step 4: an XML sitemap built with Liquid",
      p("A sitemap lists the pages you want indexed. You can render one from the site's own page tree with the Liquid `sitemap` object, whose nodes have `url`, `title`, `description` and `children`."),
      ol(
        "Create a web template, paste the code below, set your own domain on the first line, and set **MIME Type** to `application/xml`.",
        "Create a page template that uses this web template and clear **Use Website Header and Footer**. Microsoft says the web template then renders the entire response, with the Content-Type header set from its MIME type.",
        "Create a web page that uses the page template, with a partial URL such as `sitemap`, readable by anonymous visitors.",
        "Submit the page's full address in Bing Webmaster Tools and Google Search Console, and add it to robots.txt."
      ),
      code(`{% assign host = 'https://www.contoso.com' %}<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>{{ host }}{{ sitemap.root.url }}</loc></url>
  {% for child in sitemap.root.children %}
  <url><loc>{{ host }}{{ child.url }}</loc></url>
    {% for grandchild in child.children %}
  <url><loc>{{ host }}{{ grandchild.url }}</loc></url>
    {% endfor %}
  {% endfor %}
</urlset>`, "Web template: sitemap (two levels deep)"),
      note("The XML declaration must be the very first thing in the response, so keep the assign on the same line before it. Open the page in a browser after publishing to check the output is valid XML.")
    ),
    section(
      "verify",
      "Step 5: verify the site and submit URLs",
      p("Microsoft documents two ways to verify a Power Pages site in Bing Webmaster Tools. Google Search Console offers similar file and meta tag options."),
      table(
        ["Method", "What you do in Power Pages"],
        ["XML file", "Download BingSiteAuth.xml and add it as a web file: Parent Page the home page, Partial Url BingSiteAuth.xml, Publishing State Published, file uploaded on the Notes tab"],
        ["HTML meta tag", "Create a content snippet named **Head/Bottom** for your website, Type Text, and paste the meta tag into **Value**. The Head/Bottom snippet is output in the head of every page"]
      ),
      ul(
        "Run a Site Scan in Bing Webmaster Tools and fix what it reports.",
        "Use **Submit URLs** for key pages. Microsoft notes a limit of 100 URLs per day, and that results usually show within minutes but can take up to an hour.",
        "Use **URL Inspection** to check whether a page is indexed."
      )
    ),
    section(
      "domain",
      "Use one address",
      p("Launch on your custom domain and use it everywhere: in the sitemap, in robots.txt, and when you submit URLs. If the site is reachable on both the custom domain and its default address, links and indexing get split between them. See [custom domain and CDN](/guides/power-pages-custom-domain-cdn).")
    ),
    section(
      "agent",
      "Indexing and the site agent",
      p("Microsoft's indexing article comes from the Power Pages agent: an agent's generative answers can use Bing search over public websites, including your own, and it only finds content that Bing has indexed. If the agent can't answer from your public pages, check in Bing first. See [add an agent to a Power Pages site](/guides/power-pages-add-agent).")
    )
  ],
  faqs: [
    {
      question: "Why isn't my Power Pages site showing up in Google or Bing?",
      answer: "The most common reason is that the site is still private, which needs Entra sign-in and can't be crawled. Make it public, add robots.txt and a sitemap, verify the site in the search engine's webmaster tools and submit your key URLs. Indexing then takes hours to days."
    },
    {
      question: "Does Power Pages create robots.txt automatically?",
      answer: "Microsoft's guide has you create it yourself, as a web file named Robots.txt with the partial URL Robots.txt under the home page."
    },
    {
      question: "Where do I put a meta tag for site verification?",
      answer: "In a content snippet named Head/Bottom for your website, with the tag in its Value. It's output in the head of every page."
    },
    {
      question: "Can search engines index pages that need sign-in?",
      answer: "No. Crawlers visit as anonymous users, so they only see pages that anonymous visitors can read."
    }
  ],
  relatedTools: [],
  relatedPatterns: ["power-pages-go-live-checklist-site-visibility", "power-pages-content-snippets-site-settings", "power-pages-web-templates-reusable-layouts"],
  relatedLinks: [customDomainLink, liquidLink, gettingStartedLink],
  sources: [
    pagesDoc("getting-started/force-bing-index", "Generate answers from public data using Bing search"),
    pagesDoc("security/site-visibility", "Site visibility in Power Pages"),
    pagesDoc("configure/web-templates", "Store source content by using web templates"),
    pagesDoc("configure/liquid/liquid-objects", "Available Liquid objects (sitemap)")
  ]
};

export const pagesMultilingualGuide: Guide = {
  slug: "power-pages-multilingual-sites",
  title: "Multilingual Power Pages sites: add languages and translate content",
  shortTitle: "Multilingual Power Pages sites",
  description: "Add languages to a Power Pages site: enable them in Dataverse, add website languages, translate pages, content snippets, menus and table labels, set the default and preferred language, and know the limits of custom languages.",
  eyebrow: pagesEyebrow,
  keywords: [
    "Power Pages multilingual",
    "Power Pages add language",
    "Power Pages translate pages",
    "Power Pages website language",
    "Power Pages language switcher",
    "Power Pages custom language"
  ],
  published,
  updated: published,
  quickAnswer: "First enable the language in the Dataverse environment and wait for it to provision, which can take an hour or more. Then add it to the site as a website language with a published state, in Portal Management under Website > Websites > Supported Languages. Each web page then gets a localized version per language, and you translate the pages, content snippets, web link sets and table labels. Visitors switch language with the drop-down that appears by default. Power Pages supports 43 languages; custom languages work only on the standard data model.",
  sections: [
    section(
      "how",
      "How a multilingual site works",
      p("A Power Pages site has a default language and any number of extra website languages. Content that visitors see is stored per language:"),
      table(
        ["Content", "How it's translated"],
        ["Web pages", "Each page has a localized child version for every active language. Translate each one"],
        ["Content snippets", "One snippet per language, with the same name"],
        ["Menus (web link sets)", "A new web link set is created when a language is activated. Translate its links under Content > Web Link Sets"],
        ["Dataverse labels on forms and lists", "Import metadata translations, and translate custom table and column labels"],
        ["Knowledge articles", "Shown only if translated into the visitor's language"],
        ["Forums and blogs", "Language is optional. If not set, the organisation's primary language is used"]
      ),
      p("Microsoft lists 43 languages that Power Pages supports, each with its own code, such as en-US, fr-FR and ja-JP.")
    ),
    section(
      "enable",
      "Add a language to the site",
      ol(
        "**Enable the language in Dataverse.** In the Power Platform admin center, turn on the language for the environment. Wait for provisioning to finish: Microsoft says it can take an hour or more.",
        "Open the **Portal Management** app (**Power Pages Management** on enhanced data model sites). You can open it from the design studio with **More items** (**...**).",
        "Go to **Website** > **Websites** and select your site.",
        "On the **General** tab, in **Supported Languages**, select **New Website Language**.",
        "Pick the **Portal Language**, set **Publishing State** to a published state, and save.",
        "Optionally change the site's **Default Language** lookup to another enabled website language."
      ),
      note("If the language doesn't show up, it usually means Dataverse provisioning isn't finished yet. Microsoft's support article lists that first among the reasons translations don't appear.")
    ),
    section(
      "translate",
      "Translate the content",
      ol(
        "In the design studio, switch to the new language and translate the pages, content snippets and other text that visitors see.",
        "For a page in Portal Management, open the base page, scroll to **Localized Content** and select **+ New Web Page** if a language version is missing.",
        "Translate menu items under **Content** > **Web Link Sets**.",
        "For field, form and view labels shown in basic forms and lists, import the metadata translations from the Power Platform admin center, and update labels for your own tables and columns."
      ),
      p("Until a page has localized content in a language, visitors in that language see the default language version."),
      note("Microsoft's support article says the metadata translation import updates Dataverse labels, not your page content. Pages still need translating separately.")
    ),
    section(
      "visitors",
      "How visitors pick a language",
      ul(
        "By default, a language drop-down on the site lets visitors switch between the enabled website languages.",
        "Signed-in users can set a **Preferred Language** on their profile. That needs table permissions on `adx_portallanguage` for the default authenticated users web role.",
        "In Liquid, the code of the language the page is shown in is available as the selected language of the website object (see the example below)."
      ),
      code(`{% assign lang = website.selected_language.code %}
{% if lang == 'fr-FR' %}
  <p>Bureaux fermés le 25 décembre.</p>
{% else %}
  <p>Offices closed on 25 December.</p>
{% endif %}`, "Liquid: content by language"),
      p("Prefer translated content snippets over `if` blocks like this when the text is long or changes often, so translators can update it without touching templates.")
    ),
    section(
      "custom",
      "Custom languages",
      p("You can add a language that isn't in the supported list by creating a new **Portal Language** record from the **Portal Language** lookup on a new website language, with the Dataverse LCID in the Dynamics 365 language field and the Power Pages LCID in the LCID field. Microsoft's limits:"),
      ul(
        "Custom languages are supported only on the **standard** data model.",
        "Dataverse provides no translations for them, so you create every content snippet yourself.",
        "System messages such as platform dialogs and error messages aren't translated into custom languages.",
        "Form field labels can come from content snippets when the site setting below is set to true."
      ),
      code(`Site/EnableContentSnippetTranslationForForms = true`, "Site setting")
    ),
    section(
      "checklist",
      "Checklist before launch",
      ul(
        "Every page visitors can reach has localized content in each language, including sign-in, profile and error pages.",
        "Menus are translated for each language.",
        "Forms and lists show translated labels.",
        "Emails and messages sent by flows are in the visitor's language. Pass the language code to the flow if needed.",
        "Search, if used, returns results in the visitor's language."
      )
    )
  ],
  faqs: [
    {
      question: "How many languages does Power Pages support?",
      answer: "Microsoft lists 43 supported languages. You can add others as custom languages on standard data model sites, but you translate everything yourself and system messages stay untranslated."
    },
    {
      question: "Why don't my translations appear?",
      answer: "Microsoft gives three reasons: the language isn't enabled in Dataverse or is still provisioning, the website language wasn't added or isn't published, or there's no localized content for that language yet, so pages fall back to the default language."
    },
    {
      question: "Can I translate Dataverse data, such as product names, automatically?",
      answer: "Not through the website language settings. They translate site content and labels. Store translated data in your own columns or tables and show the right one by language in Liquid or your forms."
    }
  ],
  relatedTools: [],
  relatedPatterns: ["power-pages-content-snippets-site-settings", "power-pages-liquid-user-object-personalise"],
  relatedLinks: [liquidLink, { href: "/guides/power-pages-enhanced-data-model", label: "Power Pages enhanced data model" }, gettingStartedLink],
  sources: [
    pagesDoc("configure/enable-multiple-language-support", "Enable multiple-language website support"),
    learnDoc("troubleshoot/power-platform/power-pages/troubleshoot-portal-management-app", "Troubleshoot common Portal Management app issues"),
    pagesDoc("admin/import-metadata-translation", "Import metadata translations"),
    learnDoc("power-platform/admin/enable-languages", "Regional and language options for your environment")
  ]
};

export const pagesPowerBiGuide: Guide = {
  slug: "power-pages-power-bi-embed",
  title: "Embed Power BI reports and dashboards in Power Pages",
  shortTitle: "Power BI in Power Pages",
  description: "Show Power BI reports, dashboards and tiles on a Power Pages site: pick an access type, turn on Power BI visualization and Power BI Embedded, add the Power BI component or the powerbi Liquid tag, pass row-level security roles and filters, and know the limits.",
  eyebrow: pagesEyebrow,
  keywords: [
    "Power Pages Power BI",
    "Power Pages Power BI Embedded",
    "powerbi Liquid tag",
    "Power Pages row-level security Power BI",
    "Embed for your customers Power Pages",
    "Power BI component Power Pages"
  ],
  published,
  updated: published,
  quickAnswer: "Pick an access type first. Embed for your customers uses Power BI Embedded, so visitors need no Power BI licence or Entra account; it needs Power BI Embedded capacity and the Power BI Embedded service turned on for the site. Embed for your organization is for signed-in Entra users the reports are shared with. Publish to web is public to anyone. Turn on Power BI Visualization (and Power BI Embedded if needed) for the site in the Power Platform admin center, then add the Power BI component in the design studio or the powerbi Liquid tag, and pass roles if the report uses row-level security.",
  sections: [
    section(
      "types",
      "Choose an access type",
      table(
        ["Access type", "Who can view", "Needs", "Liquid authentication_type"],
        ["Embed for your customers", "Site visitors without a Power BI licence or Entra account", "Power BI Embedded licence and capacity, Power BI Embedded service on, workspaces selected", "`powerbiembedded`"],
        ["Embed for your organization", "Users signed in with Microsoft Entra ID", "Workspaces and reports shared with the maker and the site users", "`AAD`"],
        ["Publish to web", "Anyone on the internet", "A Power BI publish to web embed code", "`Anonymous` (the default)"]
      ),
      note("Publish to web makes the report public. Microsoft says not to use it for confidential or sensitive data. On an anonymous page, Embed for your customers content is also visible to anyone, so secure the page with page permissions.")
    ),
    section(
      "enable",
      "Turn on Power BI for the site",
      p("You need a suitable Power BI licence, and for Embed for your customers a Power BI Embedded licence. In the Power BI admin portal, **Embed content in apps** must be enabled under **Developer settings**, or nothing renders."),
      ol(
        "In the [Power Platform admin center](https://admin.powerplatform.microsoft.com), go to **Resources** > **Power Pages sites**, select the site and choose **Manage**.",
        "In **Services**, turn on **Power BI Visualization** and select **Enable**. The site restarts and is unavailable for a few minutes.",
        "For Embed for your customers, also turn on **Enable Power BI Embedded**, select **Edit workspaces**, move the workspaces you need to **Selected Workspaces**, and select **Enable**. The site restarts again."
      ),
      p("Power BI Embedded also needs a one-time setup by an admin:"),
      ol(
        "The reports must be in new Power BI workspaces, and an admin must be added directly to each workspace (not through a group) so it appears in the admin center.",
        "Create a Microsoft Entra security group of type **Security** with assigned membership, and add the site's application ID (shown in **Site Details**) as a member.",
        "In the Power BI admin portal, **Tenant settings** > **Developer settings**: enable **Embed content in apps**, and enable **Service principals can call Fabric public APIs** (in older tenants, **Allow service principals to use Power BI APIs**) for that security group."
      ),
      note("If you delete and provision the site again, it gets a new application ID. Add the new ID to the security group.")
    ),
    section(
      "component",
      "Add the Power BI component in the design studio",
      ol(
        "Open the page in the design studio and select a section.",
        "Select the **Power BI** component, then **Edit**.",
        "Set **Access type** and **Workspace**.",
        "Under **Select type**, choose **Dashboard** then a dashboard and tile, or **Report** then a report and page.",
        "For row-level security, fill in **Apply roles** (Embed for your customers only), separated by commas.",
        "To open the report pre-filtered, fill in **Apply filter** with a condition such as `Table/Field eq 'value'`, without the `?filter=` prefix. Filters work for reports with Embed for your customers or Embed for your organization.",
        "For Publish to web, paste the **Embed code URL**."
      )
    ),
    section(
      "liquid",
      "Or use the powerbi Liquid tag",
      p("Add the tag to a page's **Copy** field or a web template's **Source**. `path` is the report or dashboard address copied from Power BI. Parameter values for `authentication_type` aren't case sensitive."),
      code(`{% powerbi authentication_type:"powerbiembedded"
   path:"https://app.powerbi.com/groups/<workspace id>/reports/<report id>/ReportSection"
   roles:"Region_East,Region_West" %}`, "Report for external visitors, with roles"),
      code(`{% powerbi authentication_type:"AAD"
   path:"https://app.powerbi.com/groups/<workspace id>/dashboards/<dashboard id>"
   tileid:"<tile id>" %}`, "One dashboard tile for signed-in Entra users"),
      code(`{% capture pbi_path %}https://app.powerbi.com/groups/<workspace id>/reports/<report id>/ReportSection?filter=Contacts/ContactId eq '{{ user.id }}'{% endcapture %}
{% powerbi authentication_type:"AAD" path:pbi_path %}`, "Filter by the signed-in user"),
      ul(
        "Get a tile ID by opening the tile in focus mode and copying the value after `/tiles/` in the address.",
        "Anonymous (publish to web) reports don't support filtering.",
        "`customdata` passes a string to the DAX `CUSTOMDATA` function, for reports connected to Azure Analysis Services."
      ),
      note("Microsoft notes that the `capture` variable isn't supported for Power BI components in the design studio. Use the Liquid tag in a web template or page copy for dynamic paths.")
    ),
    section(
      "rls",
      "Row-level security and filters",
      p("A filter only changes what the report shows first, and hiding the filter pane doesn't restrict data. Microsoft says to use row-level security to limit data. If a report has roles and the component or tag passes none, rendering fails with [\"A configuration error occurred while rendering your report\"](/errors/power-pages-power-bi-configuration-error-occurred-rendering-report)."),
      ul(
        "Define roles in Power BI, then pass the role names with **Apply roles** or `roles`.",
        "Show different roles to different visitors by choosing the role in Liquid, for example from the user's web roles, and protect the page with page permissions.",
        "For advanced control of Embed for your customers, such as hiding the filter pane or reacting to selections, use the powerbi-client JavaScript library in the page's custom JavaScript."
      )
    ),
    section(
      "limits",
      "Limits to know",
      ul(
        "Paginated reports aren't supported.",
        "A report must be in the same workspace as its semantic model. Reports connected to a shared dataset in another workspace aren't supported.",
        "Power Pages uses version 1 of the Power BI Generate token API. Items that need version 2 fail with \"Couldn't load the model schema associated with this report\".",
        "Analysis Services connections through an on-premises data gateway aren't supported.",
        "Power BI visualization isn't available in the China region with Microsoft Entra authentication.",
        "Removing a workspace from Power BI Embedded can take up to an hour to apply. Reload the design studio after changing these settings."
      )
    )
  ],
  faqs: [
    {
      question: "Do Power Pages visitors need a Power BI licence?",
      answer: "Not with Embed for your customers, which uses Power BI Embedded capacity that your organisation pays for. With Embed for your organization, users sign in with Entra ID and the reports must be shared with them, so normal Power BI licensing applies."
    },
    {
      question: "What's the difference between Power BI Visualization and Power BI Embedded in the admin center?",
      answer: "Power BI Visualization turns on embedding for the site at all. Power BI Embedded additionally lets the site show reports from selected workspaces to visitors without Power BI licences, using Power BI Embedded capacity."
    },
    {
      question: "Can I embed a paginated report?",
      answer: "No. Microsoft lists paginated reports as not supported in Power Pages."
    }
  ],
  relatedTools: [],
  relatedPatterns: ["power-pages-show-content-by-web-role", "power-pages-table-permissions-web-roles"],
  relatedLinks: [
    { href: "/errors/power-pages-power-bi-configuration-error-occurred-rendering-report", label: "A configuration error occurred while rendering your report" },
    { href: "/guides/power-bi-power-apps-power-automate-integration", label: "Power BI with Power Apps and Power Automate" },
    securityModelLink,
    liquidLink
  ],
  sources: [
    pagesDoc("admin/set-up-power-bi-integration", "Set up Power BI integration"),
    pagesDoc("getting-started/add-power-bi", "Add a Power BI component"),
    pagesDoc("configure/add-powerbi-report", "Add a Power BI report or dashboard to a web page"),
    pagesDoc("configure/liquid/dataverse-liquid-tags", "Dataverse Liquid tags (powerbi)")
  ]
};

// Licensing guide checked on 2026-12-25 against: "Power Platform licensing FAQs", Power Pages section
// (power-platform/admin/powerapps-flow-licensing-faq, last updated 2026-10-08), "Pay-as-you-go meters", Power Pages
// meters (power-platform/admin/pay-as-you-go-meters, 2026-10-14) and "Capacity management" in Power Pages
// (power-pages/admin/capacity-management, 2025-03-17). Prices are Microsoft's commercial list prices on those dates.

export const pagesLicensingGuide: Guide = {
  slug: "power-pages-licensing-capacity",
  title: "Power Pages licensing: authenticated and anonymous users, capacity packs and pay-as-you-go",
  shortTitle: "Power Pages licensing and capacity",
  description: "How Power Pages is licensed as of December 2026: what counts as an authenticated or anonymous user, which visitors aren't counted, subscription capacity packs and their tiers, pay-as-you-go meters, assigning capacity to environments, and the Dataverse storage that comes with it.",
  eyebrow: pagesEyebrow,
  keywords: [
    "Power Pages licensing",
    "Power Pages authenticated users per website per month",
    "Power Pages anonymous users capacity",
    "Power Pages pay-as-you-go",
    "Power Pages capacity pack price",
    "Power Pages who counts as a user"
  ],
  published,
  updated: published,
  quickAnswer: "Power Pages is licensed by unique users per website per calendar month, in two kinds: authenticated users (people who sign in, counted by their Dataverse contact record) and anonymous users (people who browse without signing in, counted by a browser cookie). You either buy capacity packs (100 authenticated or 500 anonymous users per pack) and assign them to environments, or link the environment to Azure with pay-as-you-go and pay per active user. Trial and private sites, bots and crawlers aren't counted, and signed-in users with Power Apps Premium (per user) or a Dynamics 365 enterprise licence don't use authenticated capacity.",
  sections: [
    section(
      "who",
      "Who counts as a user",
      table(
        ["", "Authenticated user", "Anonymous user"],
        ["Who", "Someone who signs in to the site through any identity provider", "Someone who browses the site without signing in"],
        ["Counted", "Once per website per calendar month, however often they sign in", "Once per website per calendar month"],
        ["How uniqueness is decided", "The ID of the Dataverse contact record the user maps to", "An anonymous user ID stored in a browser cookie"],
        ["Watch out for", "A user who signs in to two sites in the same environment counts once for each site", "A new browser, a new device or cleared cookies make a new anonymous user"]
      ),
      p("Not counted at all:"),
      ul(
        "Any use of a site running in **trial** mode, or in **private** mode.",
        "Bots and crawlers on anonymous pages.",
        "Visitors who only load static resources such as CSS, JavaScript and images.",
        "Someone who browses anonymously and signs in on the same day (UTC) counts only as an authenticated user.",
        "Signed-in users who have a Power Apps per user licence (now sold as Power Apps Premium) or a Dynamics 365 enterprise licence that gives access to the site don't use authenticated capacity. Microsoft says Dynamics 365 sites must map to the licensed Dynamics 365 application and its environment."
      ),
      p("The pay-as-you-go meter page adds more exclusions for anonymous users, such as authentication pages, paths that start with `/_`, and redirect, error and 4xx responses.")
    ),
    section(
      "options",
      "Two ways to pay",
      table(
        ["", "Subscription capacity", "Pay-as-you-go"],
        ["How it works", "Buy packs in advance and assign them to environments", "Link the environment to an Azure subscription with a billing plan, and pay for actual users"],
        ["Unit", "Packs of 100 authenticated or 500 anonymous users per website per month", "Each unique active user per website per month"],
        ["List price (December 2026)", "See tiers below", "$4 per authenticated user and $0.30 per anonymous user, per website per month"],
        ["Unused capacity", "Doesn't carry over to the next month", "Nothing to carry over"],
        ["Where to see usage", "Capacity management in the Power Platform admin center", "Azure cost reports and the Power Platform pay-as-you-go report"]
      ),
      note("Microsoft still labels the Power Pages pay-as-you-go meters as preview on its meters page. Prices here are Microsoft's commercial list prices on the dates above; education, non-profit and agreement prices differ, so check Microsoft's pricing page or your reseller before you budget.")
    ),
    section(
      "packs",
      "Subscription pack tiers",
      table(
        ["Pack", "Tier 1", "Tier 2", "Tier 3"],
        ["Authenticated (100 users per pack)", "From 1 pack: $200 per pack per month", "From 100 packs (10,000+ users): $75", "From 1,000 packs (100,000+ users): $50"],
        ["Anonymous (500 users per pack)", "From 1 pack: $75 per pack per month", "From 20 packs (10,000+ users): $37.50", "From 200 packs (100,000+ users): $25"]
      ),
      p("Each pack also adds Dataverse capacity to the tenant. Microsoft lists 5 GB of database storage per tenant for each plan, plus per pack 2 GB database and 16 GB file storage for authenticated packs, and 500 MB database and 4 GB file storage for anonymous packs. These figures are for subscription plans; Microsoft says pay-as-you-go allocations differ.")
    ),
    section(
      "assign",
      "Assign capacity to environments",
      p("Subscription capacity sits at tenant level until an admin assigns it. In the Power Platform admin center's capacity management for Power Pages, switch between authenticated and anonymous users, select an environment, enter the amount in **Assigned units** and select **Apply**."),
      ul(
        "The minimum to assign to an environment is 25 authenticated users, or 200 anonymous users, after which you can add 1 at a time.",
        "Consumption resets at the start of each month and grows as unique users visit.",
        "The graphs can be up to 24 hours behind. Admins see daily data for the month to date and the past two full months, and monthly data for the past 12 months.",
        "When an environment is near or over its assigned capacity, an icon and the status column show it, and the tenant graph shows any overage."
      ),
      note("Microsoft's licensing FAQ doesn't describe what happens to a site when usage goes over capacity. Use the capacity reports to adjust assignments, and buy more packs or switch the environment to pay-as-you-go if you regularly run over.")
    ),
    section(
      "internal",
      "Sites for employees",
      p("Internal users who sign in can be licensed four ways, according to Microsoft: Power Apps per app (one Power Pages website), Power Apps per user (unlimited sites), Dynamics 365 enterprise (unlimited sites in the licensed application's environment) or Power Pages authenticated user capacity. If most of a site's users already have Power Apps Premium, they won't use any authenticated capacity.")
    ),
    section(
      "estimate",
      "Estimate what you need",
      ol(
        "Count expected unique sign-ins per site per month, not total visits. Subtract users who already have Power Apps Premium or a qualifying Dynamics 365 licence.",
        "Estimate unique anonymous visitors per site per month, remembering that one person on two devices counts twice.",
        "Compare the cost of packs (rounded up to 100 or 500 users) with pay-as-you-go at your expected usage. Pay-as-you-go suits small or unpredictable traffic; packs get cheaper per user at higher tiers.",
        "Keep sites in trial or private mode while you build and test, since that use isn't counted.",
        "After launch, check the capacity reports monthly and adjust."
      )
    )
  ],
  faqs: [
    {
      question: "Does a user who visits every day count more than once?",
      answer: "No. Authenticated and anonymous users are counted once per website per calendar month, however often they visit. An anonymous visitor on a new browser or device, or with cleared cookies, does count again."
    },
    {
      question: "Do search engine crawlers use anonymous capacity?",
      answer: "No. Microsoft says bots and crawlers accessing anonymous pages aren't counted."
    },
    {
      question: "Does a trial site use capacity?",
      answer: "No. Sites in trial mode and sites in private mode aren't counted for either capacity type or the pay-as-you-go meters."
    },
    {
      question: "How much does Power Pages pay-as-you-go cost?",
      answer: "Microsoft's meters page lists $4 per authenticated active user per website per month and $0.30 per anonymous active user per website per month (list prices as of late 2026, meters still marked preview)."
    }
  ],
  relatedTools: [],
  relatedPatterns: ["power-pages-go-live-checklist-site-visibility"],
  relatedLinks: [
    { href: "/guides/power-platform-pay-as-you-go", label: "Power Platform pay-as-you-go" },
    { href: "/guides/power-apps-licensing-premium-per-app", label: "Power Apps Premium and per app licensing" },
    { href: "/guides/dataverse-capacity-storage-overage", label: "Dataverse capacity and storage" },
    gettingStartedLink
  ],
  sources: [
    learnDoc("power-platform/admin/powerapps-flow-licensing-faq#power-pages", "Power Platform licensing FAQs: Power Pages"),
    learnDoc("power-platform/admin/pay-as-you-go-meters", "Pay-as-you-go meters (Power Pages meters)"),
    pagesDoc("admin/capacity-management", "Capacity management for Power Pages")
  ]
};

// Agent instructions guide checked on 2026-12-25 against Copilot Studio "Write agent instructions"
// (microsoft-copilot-studio/authoring-instructions, last updated 2026-11-18) and "Configure high-quality instructions
// for generative orchestration" (microsoft-copilot-studio/guidance/generative-mode-guidance, 2026-11-04).

export const studioInstructionsGuide: Guide = {
  slug: "copilot-studio-write-agent-instructions",
  title: "Write good agent instructions in Copilot Studio",
  shortTitle: "Write agent instructions",
  description: "How to write instructions for a Copilot Studio agent that uses generative orchestration: what instructions control, a structure that works, referencing tools, topics and knowledge with the slash menu, examples from Microsoft, and the things instructions can't change.",
  eyebrow: studioEyebrow,
  keywords: [
    "Copilot Studio agent instructions",
    "Copilot Studio instructions examples",
    "Copilot Studio slash reference tool",
    "generative orchestration instructions",
    "Copilot Studio agent ignores instructions",
    "Copilot Studio instructions best practices"
  ],
  published,
  updated: published,
  quickAnswer: "Instructions are the agent's standing directions, edited in the Instructions section of the agent's Overview page. With generative orchestration they steer which tools, topics, knowledge and agents it calls, how it fills tool inputs, and how it writes replies. Keep them short: set guardrails first (what not to answer), then response format, then guidance for ambiguous choices. Type / to insert exact references to tools, topics, variables or Power Fx. Instructions can't use tools the agent doesn't have, change the fallback message, Adaptive Card triggers or search retrieval, and shouldn't touch citations.",
  sections: [
    section(
      "what",
      "What instructions do",
      p("Microsoft says agents depend on instructions to:"),
      ul(
        "Decide which resources (tools, knowledge, topics or other agents) to call for a user's message or an autonomous trigger.",
        "Fill the inputs of a tool from the available context.",
        "Write the response to the user."
      ),
      p("Instructions work together with the names and descriptions of your tools, topics, agents and knowledge sources, which the orchestrator reads first. So fix those before you write instructions about them. See [generative orchestration](/guides/copilot-studio-generative-orchestration) for writing good descriptions."),
      p("To edit them, open the agent's **Overview** page, find **Instructions** and select **Edit**. If the agent is already published, select **Publish** again after testing so users get the new instructions.")
    ),
    section(
      "structure",
      "A structure that works",
      p("Microsoft doesn't require fixed sections, but for conversational agents it suggests combining three parts. Keep the whole thing as short and simple as you can, and use Markdown headings or bullets if they help you read it."),
      table(
        ["Part", "What goes in it", "Example"],
        ["Constraints", "What the agent may and may not answer", "Only answer questions about Contoso employee benefits. Otherwise say you can't help."],
        ["Response format", "Layout, length, tables, links", "Show plan comparisons as a table with a column for available options, and include the enrolment link."],
        ["Guidance", "Which source or tool to use when it's not obvious", "Search only the folder for the employee's country."]
      ),
      code(`## Constraints
Only respond to questions about Contoso employee benefits: health, dental,
wellbeing, education and newborn benefits. For anything else, say you can't
help and suggest contacting HR.

## Response format
- Keep answers under 120 words unless the user asks for detail.
- Compare health plans in a table, with a column for available options.
- End with the enrolment link when the user asks how to sign up.

## Guidance
- Search only the documents for the employee's country.
- When the user wants to change a benefit, use /"Open HR case". Don't use it for questions.`, "Example instructions"),
      ul(
        "For steps that must happen in order, number them and say they must run in that order.",
        "Use plain action verbs. Microsoft suggests words like when, if, ensure for conditions; include, exclude for filtering; get, use, retrieve for data; notify, ask, assign for tools.",
        "Don't add tone instructions unless you need a specific tone. The default is already professional and polite."
      )
    ),
    section(
      "references",
      "Reference tools, topics and knowledge",
      p("Type a slash (/) anywhere in the instructions to insert a reference to a tool, topic, another agent, a variable or a Power Fx expression, or start typing the item's name and pick a suggestion. Use the exact name: Microsoft says slight differences in names hurt results."),
      ul(
        "**Don't list every tool.** The agent already knows what it has. Mention tools only where the right choice is ambiguous or you need several in a set order.",
        "**Say the order when you have many tools.** Microsoft suggests being explicit about order when there are more than five, such as \"When the user has given their preferred laptop, create a purchase order using /\"Purchase Order\".\"",
        "**Name the document** when many are searchable, such as \"search the knowledge base for the employee onboarding document\".",
        "**Limit knowledge with a topic, not instructions.** To search only some sources, put them in a generative answers node in a topic. Otherwise orchestration searches all the agent's knowledge sources.",
        "**Avoid periods in the names of topics** that you use as tools."
      ),
      code(`Use the FAQ documents only if the question is not relevant to Hours, Appointments, or Billing.
Only use the ticket creation topic for creating tickets.
For other requests related to fixing issues, use the troubleshooting topic.`, "Microsoft's example: choosing between topics and knowledge")
    ),
    section(
      "inputs",
      "Tool inputs and follow-up questions",
      p("The agent fills tool inputs from the conversation and from earlier tool and knowledge results, and asks the user for anything missing. Set up inputs with good names and descriptions first. Use instructions only where the agent should infer a value, as in Microsoft's example: \"Use the email address from the contact field of the lead when helping the user to draft an email to follow-up on a lead.\""),
      p("You can ask the agent to end replies with a relevant follow-up question. Microsoft notes that follow-up and clarifying questions without citations need **Allow ungrounded responses** on; with it off, they're suppressed and the agent says it's not sure how to help.")
    ),
    section(
      "cant",
      "What instructions can't do",
      table(
        ["You want to change", "Do this instead"],
        ["Use a tool, knowledge source, topic or agent the agent doesn't have", "Add it to the agent first. Instructions only work with what's configured"],
        ["The fallback message", "Edit the Fallback system topic's Message node (Topics > System > Fallback)"],
        ["When an Adaptive Card appears", "Edit the card or its topic's trigger"],
        ["How knowledge is searched and retrieved", "Not changeable. Remove instructions that try"],
        ["Citations", "Leave them alone. Microsoft warns that instructions about citations can make the agent drop results"],
        ["Topics it must never discuss", "Add a topic with a manually written reply rather than relying on instructions"]
      ),
      note("Microsoft says multilingual behaviour driven by instructions may work but isn't tested or officially supported. Test in each language before you promise it. See [multilingual agents](/guides/copilot-studio-multilingual-agents).")
    ),
    section(
      "autonomous",
      "Instructions for triggers",
      p("For an autonomous agent, the trigger's payload is part of what the agent reads. Microsoft's guidance: put guidance about the payload in the trigger's instructions, send only the fields you need (such as just an email's subject), and start the payload with what to do, such as \"Onboard the following employee.\" Each trigger can have its own instructions. Triggers are edited in Power Automate. See [autonomous agents and event triggers](/guides/copilot-studio-autonomous-agents-event-triggers).")
    ),
    section(
      "test",
      "Test and fix",
      ol(
        "Test in the **Test** pane after each change and check the activity map to see which tools and knowledge the agent chose.",
        "If the wrong item is chosen, improve its name and description before adding more instructions.",
        "If replies or citations break, remove all instructions, then add them back one at a time and test after each. Microsoft says complex instructions can break citations or how replies display.",
        "Keep a set of test questions and run them again after every change. See [agent evaluation and test sets](/guides/copilot-studio-agent-evaluation-test-sets)."
      )
    )
  ],
  faqs: [
    {
      question: "Where do I write instructions for a Copilot Studio agent?",
      answer: "On the agent's Overview page, in the Instructions section. Select Edit, make your changes, test, and publish again if the agent is already published."
    },
    {
      question: "Why does my agent ignore its instructions?",
      answer: "Usually because they refer to a tool or knowledge source the agent doesn't have, use a slightly different name, or conflict with a tool's description. Insert references with the slash menu, fix descriptions, and simplify the instructions. Some behaviour, such as the fallback message and search retrieval, can't be changed by instructions at all."
    },
    {
      question: "Should I list every tool in the instructions?",
      answer: "No. Microsoft says the agent already knows which tools it has. Mention tools only when the choice is ambiguous or you need them in a specific order."
    },
    {
      question: "Can instructions stop the agent answering off-topic questions?",
      answer: "Yes, a constraint such as only answering questions about your product works and should come first. For subjects it must never discuss, Microsoft suggests a topic with a manually written reply."
    }
  ],
  relatedTools: [],
  relatedPatterns: ["copilot-studio-answer-only-from-your-documents"],
  relatedLinks: [
    { href: "/guides/copilot-studio-generative-orchestration", label: "Copilot Studio generative orchestration" },
    { href: "/guides/copilot-studio-system-topics", label: "Copilot Studio system topics" },
    { href: "/guides/copilot-studio-test-debug-agent", label: "Test and debug a Copilot Studio agent" },
    { href: "/guides/copilot-studio-agent-not-answering", label: "Why isn't my agent answering?" }
  ],
  sources: [
    studioDoc("authoring-instructions", "Write agent instructions"),
    studioDoc("guidance/generative-mode-guidance", "Configure high-quality instructions for generative orchestration"),
    studioDoc("advanced-generative-actions", "Orchestrate agent behavior with generative AI")
  ]
};

// File upload guide checked on 2026-12-25 against Copilot Studio "Allow file input from users"
// (microsoft-copilot-studio/image-input-analysis, last updated 2026-11-03) and "Pass files to agent flows, connectors,
// and tools" (microsoft-copilot-studio/guidance/pass-files-to-connectors, 2026-05-29).

export const studioFileUploadsGuide: Guide = {
  slug: "copilot-studio-file-image-uploads",
  title: "Let users upload files and images to a Copilot Studio agent",
  shortTitle: "File and image uploads in Copilot Studio",
  description: "Turn on file uploads for a Copilot Studio agent so users can attach documents and images, know the supported types, size limits and channels, and pass an uploaded file to an agent flow, a connector such as Send an email (V2), or a tool with Power Fx.",
  eyebrow: studioEyebrow,
  keywords: [
    "Copilot Studio file upload",
    "Copilot Studio image input",
    "System.Activity.Attachments",
    "Copilot Studio pass file to flow",
    "Copilot Studio attachment Send an email",
    "Copilot Studio upload PDF limit"
  ],
  published,
  updated: published,
  quickAnswer: "Go to the agent's Settings > Generative AI, find File processing capabilities, turn on File uploads and save. Users can then attach DOCX, CSV, PDF, TXT, JPG, PNG, WebP and non-animated GIF files (15 MB each) in Teams, websites, Microsoft Copilot and other supported channels, but not in SharePoint or voice channels. The agent reads the file to answer questions. To do something with the file, read it in a topic from System.Activity.Attachments or with a Question node set to File, and pass its Content and Name to a flow, connector or tool.",
  sections: [
    section(
      "turn-on",
      "Turn on file uploads",
      ol(
        "Open the agent's **Settings** page and select **Generative AI**.",
        "Go to the **File processing capabilities** section.",
        "Turn on **File uploads**.",
        "Optionally choose how strict content moderation should be.",
        "Select **Save**, then test with the paper clip icon in the **Test your agent** chat box."
      ),
      note("If answers from files are poor, Microsoft suggests turning on **Allow ungrounded responses** in the Knowledge section of the Generative AI settings. It's required when the agent has no relevant knowledge sources.")
    ),
    section(
      "limits",
      "Supported files and limits",
      table(
        ["Item", "Limit or support"],
        ["File types", "DOCX, CSV, PDF, TXT, JPG, PNG, WebP and non-animated GIF. XLSX and PPTX only in experimental mode"],
        ["Size per file", "15 MB"],
        ["Text files without code interpreter", "30,000 characters per file, plus a total limit across files. Over the limit, the file's content is discarded"],
        ["PDF", "Up to 40 pages, and about 30 MB of processed content. PDFs are processed as files, so the character limit doesn't apply"],
        ["Encrypted files", "Not supported, including files with sensitivity labels or passwords"],
        ["Word content", "Body paragraphs and tables. Text boxes, shapes, SmartArt, headers, footers and embedded objects may be missed"]
      ),
      p("Every file adds to what the model processes in that conversation, and earlier files keep counting after they've been answered. Several large files can make the agent stop responding or return an error, so ask users to start a new conversation for a new set of files.")
    ),
    section(
      "channels",
      "Where users can upload",
      table(
        ["Supported", "Not supported"],
        ["Microsoft Teams", "SharePoint channel"],
        ["Custom website and demo website (Direct Line and web chat)", "Voice and telephony channels"],
        ["Facebook, Omnichannel for Customer Service, Microsoft Copilot", ""],
        ["The Test your agent pane", ""]
      ),
      note("In environments with customer-managed keys, users can attach files but Microsoft says the agent doesn't process them.")
    ),
    section(
      "topic",
      "Get the file in a topic",
      p("Answering questions about a file needs no topic. To act on the file, such as saving it or emailing it, get it into a variable. There are two ways, and you can combine them:"),
      ul(
        "**Ask for it:** add a Question node with **Identify** set to **File**. In the node's **More** (**...**) > **Properties**, open **Entity recognition** and select **Include file metadata**.",
        "**Read what's already attached:** in a Set variable value node, use the formula below. This returns a record with `Name` and `Content`, useful when the user attached the file with their message, as in Teams."
      ),
      code(`First(System.Activity.Attachments)`, "Set variable value: the first attachment"),
      p("To combine them, check the attachments first and only ask if there isn't one: a Condition node that checks whether the attachments are empty sends the conversation to the Question node when nothing is attached. Then a request such as \"Send an email with this file\" works whether the file comes with the message or after.")
    ),
    section(
      "pass",
      "Pass the file on",
      table(
        ["Target", "How to pass the file"],
        ["Agent flow called in a topic", "Set the flow's file input to `{ contentBytes: Topic.userReceipt.Content, name: Topic.userReceipt.Name }`"],
        ["Flow added as a tool", "On the tool's Inputs, add contentBytes and name, set them from the attachment's Content and Name, and select File as the flow's user input type"],
        ["Connector in a topic, such as Send an email (V2)", "The Attachments input is a table of records with `contentBytes` and `name`, filled with the same record"],
        ["Connector tool on the Tools page", "Use **Custom value** with the formula below. File inputs don't work with Dynamically fill with AI"]
      ),
      p("Here `Topic.userReceipt` is the variable holding the file from your Question node or Set variable value node."),
      code(`If(
    IsEmpty(System.Activity.Attachments),
    [],
    [{ contentBytes: First(System.Activity.Attachments).Content, name: First(System.Activity.Attachments).Name }]
)`, "Custom value for a connector's attachments input"),
      p("See [call a flow from an agent](/guides/copilot-studio-agent-call-power-automate-flow) for setting up agent flows.")
    ),
    section(
      "safety",
      "Safety and governance",
      ul(
        "Content is checked twice by responsible AI filtering: when the user sends it and again before the agent answers. If a file triggers moderation, the user has to restart the conversation.",
        "Uploaded files are user input. Validate the type and size in your flow before saving or forwarding them, and don't trust file names.",
        "Check your data policies allow the connectors you send files to. See [Copilot Studio governance](/guides/copilot-studio-agent-governance-data-policies)."
      )
    )
  ],
  faqs: [
    {
      question: "Why don't users see the paper clip in my SharePoint agent?",
      answer: "Microsoft says file input isn't supported on SharePoint. If you publish an agent to a SharePoint channel, users can't upload files. Use Teams, Microsoft Copilot or a website instead."
    },
    {
      question: "What file types can users upload to a Copilot Studio agent?",
      answer: "DOCX, CSV, PDF, TXT, JPG, PNG, WebP and non-animated GIF, up to 15 MB each. XLSX and PPTX are only supported in experimental mode."
    },
    {
      question: "How do I save an uploaded file to SharePoint or Dataverse?",
      answer: "Get the file into a variable in a topic, then pass its Content and Name to an agent flow, which creates the file with the SharePoint or Dataverse connector."
    },
    {
      question: "Why does my agent ignore a long text file?",
      answer: "Without code interpreter, text files are limited to 30,000 characters each. Over the limit, Microsoft says the agent discards the file's content. Split the file or use a PDF, which is processed as a file."
    }
  ],
  relatedTools: [],
  relatedPatterns: ["copilot-studio-escalate-raise-ticket-agent-flow"],
  relatedLinks: [
    { href: "/guides/copilot-studio-agent-call-power-automate-flow", label: "Call a flow from a Copilot Studio agent" },
    { href: "/guides/copilot-studio-tools-connectors", label: "Tools and connectors in Copilot Studio" },
    { href: "/guides/copilot-studio-question-node-conditions", label: "Question nodes and conditions" },
    { href: "/guides/copilot-studio-publish-agent-channels-sign-in", label: "Publish an agent and set up sign-in" }
  ],
  sources: [
    studioDoc("image-input-analysis", "Allow file input from users"),
    studioDoc("guidance/pass-files-to-connectors", "Pass files to agent flows, connectors, and tools")
  ]
};

export const round50PagesStudioGuides: Guide[] = [pagesSeoGuide, pagesMultilingualGuide, pagesPowerBiGuide, pagesLicensingGuide, studioInstructionsGuide, studioFileUploadsGuide];
