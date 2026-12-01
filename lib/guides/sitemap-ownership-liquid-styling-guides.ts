import { code, learnDoc, note, ol, p, section, table, tool, ul, type Guide } from "./types";

// Checked on 2026-12-01 against the Power Apps docs (App navigation in model-driven apps, model-driven app designer
// overview, legacy site map designer, Types of tables, Filtered record ownership, Create and edit tables), the
// Power Platform security roles and privileges doc, and the Power Pages docs (Liquid overview, objects, filters,
// template tags, Manage CSS files, Style your site, Copilot themes, Bootstrap overview and Bootstrap version 5).

const published = "2026-12-01";

const pagesDoc = (path: string, label: string) => learnDoc(`power-pages/${path}`, label);

export const siteMapGuide: Guide = {
  slug: "model-driven-app-navigation-site-map",
  title: "Model-driven app navigation: areas, groups and pages in the site map",
  shortTitle: "Model-driven app navigation",
  description: "Organize a model-driven app's left navigation. Add groups and pages, turn on areas for larger apps, add URLs, dashboards and custom pages, choose what Home, Recent and Pinned show, and hide pages from people who can't use them.",
  eyebrow: "Power Apps how-to",
  keywords: [
    "model-driven app site map",
    "model-driven app navigation",
    "add area model-driven app",
    "model-driven app group subarea",
    "model-driven app collapsible groups",
    "hide site map item by security role"
  ],
  published,
  updated: published,
  quickAnswer: "In the model-driven app designer, select Pages on the left. Use ... next to Navigation > New group to add a group, and Add page to add a table, dashboard, custom page, web resource or URL under it. Areas, the switcher at the bottom left, are off by default: turn them on in Navigation > Settings > Enable Areas. Save and Publish so users see the change.",
  sections: [
    section(
      "parts",
      "Areas, groups and pages",
      table(
        ["Part", "What users see", "Use it for"],
        ["Area", "A switcher at the bottom of the left pane", "Separate jobs in a big app, such as Sales and Settings"],
        ["Group", "A heading in the left pane", "Related pages, such as Requests and Approvals"],
        ["Page", "A link under a group", "One table's views, a dashboard, a custom page or a URL"]
      ),
      p("The legacy designer calls pages *subareas*, and the whole structure is the app's *site map*. It's stored with the app in your solution.")
    ),
    section(
      "groups-pages",
      "Add groups and pages",
      ol(
        "Open the app in the app designer and select **Pages** on the left.",
        "Select **...** next to **Navigation** > **New group**, and give it a title.",
        "Select **Add page** on the command bar and pick a type: **Dataverse table**, **Dashboard**, **Custom page**, **Web resource** or **Navigation link** (a URL).",
        "Drag pages to reorder them or move them between groups.",
        "Select **Save**, then **Publish**."
      ),
      p("A URL page opens in a new browser tab, which is handy for a SharePoint document library or a help site. To remove an item, select **...** > **Remove from navigation**. That only removes the link, not the table.")
    ),
    section(
      "areas",
      "Turn on areas for larger apps",
      ol(
        "Select **...** next to **Navigation** > **Settings**, and turn on **Enable Areas**.",
        "Under **Pages**, open the area switcher and select **New area**.",
        "Give it a title and, optionally, an icon. Add groups and pages to it."
      ),
      note("Each area switch hides everything in the other areas. Two or three areas help people focus. More than that means people hunt for pages, so consider separate apps instead. Once an app has several areas, you can't turn the setting back off.")
    ),
    section(
      "settings",
      "Navigation settings",
      table(
        ["Setting", "Default", "What it does"],
        ["Show Home", "On", "A Home link at the top"],
        ["Show Recent", "On", "Recently viewed rows and pages"],
        ["Show Pinned", "On", "Rows people pinned from Recent"],
        ["Enable collapsible groups", "Off", "People can collapse groups they don't use"],
        ["Enable Areas", "Off", "Allows more than one area"]
      )
    ),
    section(
      "security",
      "Who sees which pages",
      ul(
        "Share the app with security roles that can read the tables on its pages. People who can't open a table's rows get access errors, so fix the roles rather than relying on navigation.",
        "In the legacy site map designer, a subarea's **Privileges** setting shows it only to people whose roles have the privileges you tick, such as Write on a settings table.",
        "For an admin-only set of pages, a separate small app shared with an admin role is simpler to maintain."
      )
    )
  ],
  faqs: [
    {
      question: "How do I add an area to a model-driven app?",
      answer: "In the app designer, select ... next to Navigation > Settings and turn on Enable Areas. Then under Pages, open the area switcher and select New area."
    },
    {
      question: "How do I add a link to a website in a model-driven app?",
      answer: "Select Add page > Navigation link (URL), enter the full URL and a title, then save and publish. The link opens in a new browser tab."
    },
    {
      question: "Why don't users see my site map changes?",
      answer: "The app wasn't published. Select Save and then Publish in the app designer, and ask users to refresh the app."
    }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/power-apps-build-first-model-driven-app", label: "Build your first model-driven app" },
    { href: "/guides/model-driven-custom-pages", label: "Custom pages in model-driven apps" },
    { href: "/guides/share-model-driven-app-security-roles", label: "Share a model-driven app" }
  ],
  sources: [
    learnDoc("power-apps/maker/model-driven-apps/app-navigation", "App navigation in model-driven apps"),
    learnDoc("power-apps/maker/model-driven-apps/app-designer-overview", "Overview of the model-driven app designer"),
    learnDoc("power-apps/maker/model-driven-apps/create-site-map-app", "Create a site map using the legacy site map designer")
  ]
};

export const tableOwnershipGuide: Guide = {
  slug: "dataverse-table-ownership-user-team-organization",
  title: "Dataverse table ownership: user or team vs organization, and why you can't change it",
  shortTitle: "Dataverse table ownership",
  description: "Choose the record ownership for a new Dataverse table. What user or team owned and organization owned mean for security roles, sharing and assigning rows, when each fits, and what filtered ownership adds.",
  eyebrow: "Dataverse how-to",
  keywords: [
    "Dataverse table ownership",
    "user or team owned vs organization owned",
    "Dataverse record ownership",
    "change table ownership Dataverse",
    "organization owned table security role",
    "Dataverse filtered record ownership"
  ],
  published,
  updated: published,
  quickAnswer: "Pick User or team ownership for anything people own or work on, such as requests, cases and tasks: each row gets an Owner, and security roles can limit access to my rows, my business unit or everything. Pick Organization ownership only for reference data everyone reads the same way, such as a list of offices: roles can only grant all or nothing. You choose when you create the table and can't change it later.",
  sections: [
    section(
      "compare",
      "The two main options",
      table(
        ["", "User or team", "Organization"],
        ["Owner column", "Yes, a user or a team", "No"],
        ["Security role access levels", "User, Business Unit, Parent: Child Business Unit, Organization", "Organization or None"],
        ["Assign and Share rows", "Yes", "No"],
        ["Access teams", "Yes", "No"],
        ["Typical use", "Requests, cases, tasks, projects", "Lookup lists, settings, product catalog"]
      ),
      p("Activity tables, such as tasks and appointments, are always user or team owned.")
    ),
    section(
      "choose",
      "How to choose",
      ul(
        "Will anyone ever need to see only their own rows, or their team's? Choose **User or team**.",
        "Will a row ever be assigned or handed over to someone? Choose **User or team**.",
        "Is it a list everyone reads and only admins change? **Organization** is fine.",
        "Not sure? Choose **User or team**. You can still give everyone organization-level access in a role, but you can't add an owner to an organization table later."
      ),
      note("You set ownership under **Advanced options** > **Record ownership** when creating the table. Once it's saved, the only way to change it is to create a new table, move the data and rebuild what used the old one.")
    ),
    section(
      "levels",
      "What the access levels mean",
      table(
        ["Access level", "Rows the user can reach"],
        ["User", "Rows they own, rows shared with them, and rows owned by or shared with their teams"],
        ["Business Unit", "Rows in their business unit"],
        ["Parent: Child Business Unit", "Rows in their business unit and the ones below it"],
        ["Organization", "Every row"]
      ),
      p("Each privilege, such as Read, Write or Delete, gets its own level. For example, Read at Organization and Write at User lets people see every request but only edit their own."),
      tool("dataverse-table-naming-helper", "Plan the table's names before you create it, since they're permanent too.")
    ),
    section(
      "teams",
      "Team ownership",
      p("A row can be owned by a Dataverse team instead of a person. Team members with a role that allows it then work on the team's rows, and rows don't need reassigning when someone leaves. A team can be linked to a Microsoft Entra security group or Microsoft 365 group so membership stays in sync.")
    ),
    section(
      "filtered",
      "Filtered ownership (preview)",
      p("A third option, **Filtered**, grants access based on column values, such as rows where City is Redmond or Seattle. Rows have no owner, so they can't be assigned or shared. It's in preview, so don't use it for production apps yet.")
    )
  ],
  faqs: [
    {
      question: "Can I change a Dataverse table from organization owned to user or team owned?",
      answer: "No. Ownership is fixed when the table is created. Create a new table with the ownership you need, copy the data across, and update the apps, flows and relationships that used the old one."
    },
    {
      question: "Why can't I set Read to User level for my table in a security role?",
      answer: "The table is organization owned, so its privileges only have Organization or None. User, Business Unit and Parent: Child Business Unit levels need a user or team owned table."
    },
    {
      question: "Which Dataverse table ownership should I choose?",
      answer: "User or team for data people own or work on, such as requests and tasks. Organization only for reference data that everyone reads the same way."
    }
  ],
  relatedTools: ["dataverse-table-naming-helper"],
  relatedPatterns: ["dataverse-team-ownership-access-teams", "dataverse-column-security-profiles"],
  relatedLinks: [
    { href: "/guides/power-apps-dataverse-security-roles-canvas-app", label: "Security roles for a canvas app" },
    { href: "/cheat-sheets/dataverse-security-roles-cheat-sheet", label: "Dataverse security roles cheat sheet" },
    { href: "/guides/dataverse-column-data-types", label: "Dataverse column data types" }
  ],
  sources: [
    learnDoc("power-apps/maker/data-platform/types-of-entities", "Types of tables"),
    learnDoc("power-platform/admin/security-roles-privileges", "Security roles and privileges"),
    learnDoc("power-apps/maker/data-platform/filtered-view-record-ownership", "Filtered record ownership (preview)")
  ]
};

export const liquidGuide: Guide = {
  slug: "power-pages-liquid-basics",
  title: "Liquid in Power Pages: show Dataverse data, user details and logic on a page",
  shortTitle: "Liquid in Power Pages",
  description: "The basics of Liquid in Power Pages. Output values, use if and for, read the signed-in user, query Dataverse with fetchxml, load site settings and snippets, use filters, and keep it secure with table permissions and escape.",
  eyebrow: "Power Pages how-to",
  keywords: [
    "Power Pages Liquid",
    "Liquid template Power Pages",
    "Power Pages Liquid fetchxml",
    "Power Pages Liquid user",
    "Power Pages Liquid filters",
    "Power Pages web template Liquid"
  ],
  published,
  updated: published,
  quickAnswer: "Liquid runs on the server and turns into plain HTML before the page reaches the browser. Use {{ }} to output a value, such as {{ user.fullname | escape }}, and {% %} for logic, such as {% if user %} or {% for row in results %}. Query Dataverse with {% fetchxml %}, which only returns rows the user's table permissions allow. Put Liquid in a page's code, a content snippet or a web template.",
  sections: [
    section(
      "where",
      "Where Liquid goes",
      ul(
        "**A page**: in design studio, select **Edit code** to open the page in Visual Studio Code for the Web and add Liquid to its HTML.",
        "**A content snippet**: reusable text, such as a footer, that can contain Liquid.",
        "**A web template**: a reusable layout in the Portal Management app, which pages and other templates can include."
      ),
      p("Because Liquid runs on the server, viewing the page source shows only the result, never the Liquid.")
    ),
    section(
      "syntax",
      "Output and logic",
      code(`{% comment %} Output a value {% endcomment %}
<h1>{{ page.title | escape }}</h1>

{% comment %} Show content only to signed-in users {% endcomment %}
{% if user %}
  <p>Hello, {{ user.firstname | escape }}!</p>
{% else %}
  <a href="/SignIn">Sign in</a>
{% endif %}

{% comment %} Variables {% endcomment %}
{% assign tab = request.params['tab'] | escape %}

{% comment %} Check a web role {% endcomment %}
{% if user.roles contains 'Administrators' %}
  <a href="/admin">Admin</a>
{% endif %}`, "Liquid basics"),
      p("`{% unless %}`, `{% elsif %}`, `{% case %}` and `{% for %}` work as in other Liquid sites. `{% include 'Template name' %}` pulls in a web template and passes it your variables.")
    ),
    section(
      "fetchxml",
      "Query Dataverse with fetchxml",
      code(`{% fetchxml myRequests %}
<fetch top="10">
  <entity name="cr123_request">
    <attribute name="cr123_title"></attribute>
    <attribute name="cr123_status"></attribute>
    <attribute name="createdon"></attribute>
    <order attribute="createdon" descending="true"></order>
    <filter>
      <condition attribute="cr123_contact" operator="eq" value="{{ user.id }}"></condition>
    </filter>
  </entity>
</fetch>
{% endfetchxml %}

<ul>
{% for row in myRequests.results.entities %}
  <li>{{ row.cr123_title | escape }}: {{ row.createdon | date: 'd MMM yyyy' }}</li>
{% endfor %}
</ul>`, "fetchxml tag"),
      ul(
        "Write every element with a closing tag. Self-closing tags such as `<attribute name=\"x\"/>` aren't supported.",
        "Results respect **table permissions**. If nothing comes back, check that a table permission gives the user's web role Read access.",
        "Use logical names (lowercase, with your publisher prefix), not display names."
      )
    ),
    section(
      "objects",
      "Useful objects",
      table(
        ["Object", "Gives you"],
        ["`user`", "The signed-in contact's columns and `roles`, or null when nobody is signed in"],
        ["`page`", "The current page, such as `page.title`"],
        ["`request`", "The URL, path and `request.params` from the query string"],
        ["`settings`", "A site setting by name, such as `settings['Search/Enabled']`"],
        ["`snippets`", "A content snippet by name, such as `snippets['Footer']`"],
        ["`now`", "The current date and time in UTC"]
      )
    ),
    section(
      "filters",
      "Filters you'll use most",
      table(
        ["Filter", "Example"],
        ["escape", "`{{ request.params['q'] | escape }}`"],
        ["date", "`{{ row.createdon | date: 'yyyy-MM-dd' }}` (a .NET format)"],
        ["default", "`{{ user.jobtitle | default: 'Not set' }}`"],
        ["truncate", "`{{ row.description | truncate: 120 }}`"],
        ["where / order_by", "Filter and sort an array already loaded"],
        ["has_role", "`{% if user | has_role: 'Administrators' %}`"]
      ),
      note("Escape anything that comes from a user or the URL before you output it. Recent Power Pages versions escape the user and request objects by default, but escaping other values is still up to you.")
    )
  ],
  faqs: [
    {
      question: "Why does my Power Pages fetchxml return no rows?",
      answer: "Usually the user's web role has no table permission with Read access on the table. Also check that you used logical names and closing tags instead of self-closing tags."
    },
    {
      question: "How do I show content only to signed-in users in Power Pages?",
      answer: "Wrap it in {% if user %} ... {% endif %}. To check a web role, use {% if user.roles contains 'Role name' %}."
    },
    {
      question: "Where do I write Liquid in Power Pages?",
      answer: "In a page's code (Edit code in design studio), in a content snippet, or in a web template in the Portal Management app."
    }
  ],
  relatedTools: [],
  relatedPatterns: ["power-pages-liquid-fetchxml-list", "power-pages-liquid-user-object-personalise", "power-pages-web-templates-reusable-layouts", "power-pages-content-snippets-site-settings", "power-pages-table-permissions-web-roles"],
  relatedLinks: [
    { href: "/guides/power-pages-getting-started", label: "Power Pages: getting started" },
    { href: "/guides/power-pages-lists-and-forms", label: "Power Pages lists and forms" }
  ],
  sources: [
    pagesDoc("configure/liquid/liquid-overview", "Liquid overview"),
    pagesDoc("configure/liquid/liquid-objects", "Liquid objects"),
    pagesDoc("configure/liquid/template-tags", "Template tags"),
    pagesDoc("configure/liquid/liquid-filters", "Liquid filters")
  ]
};

export const pagesStylingGuide: Guide = {
  slug: "power-pages-styling-themes-custom-css",
  title: "Style a Power Pages site: themes, fonts, custom CSS and Bootstrap",
  shortTitle: "Style a Power Pages site",
  description: "Brand a Power Pages site with the Styling workspace: pick a theme, set colors and fonts, generate a palette with Copilot, upload custom CSS in the right order, and know which Bootstrap version your site uses.",
  eyebrow: "Power Pages how-to",
  keywords: [
    "Power Pages styling",
    "Power Pages theme",
    "Power Pages custom CSS",
    "Power Pages Bootstrap 5",
    "Power Pages change font colors",
    "Power Pages Copilot theme"
  ],
  published,
  updated: published,
  quickAnswer: "In design studio, open the Styling workspace, pick one of the preset themes, and change its colors, fonts and button styles. For anything the panel can't do, upload a CSS file with ... > Manage CSS > Upload. Custom CSS overrides theme.css but not portalbasictheme.css, and the lowest file in the list wins. Sites use Bootstrap 3 unless the environment uses the enhanced data model, which gives new sites Bootstrap 5.",
  sections: [
    section(
      "theme",
      "Start with a theme",
      ol(
        "Open the site in design studio and select **Styling** on the left.",
        "Pick one of the 13 preset themes. The preview on the right updates.",
        "Change the palette, background, fonts (basic fonts and over 30 Google Fonts), and text size, weight and color.",
        "Select **Save Changes**."
      ),
      p("Each palette color maps to elements on the page. Select **+** in the palette to add your brand colors, then use them on components. To start over, select **...** > **Reset to default** on the theme.")
    ),
    section(
      "copilot",
      "Generate a palette with Copilot",
      p("In the **Pages** workspace, open the Copilot pane and select **Page design** > **Create a color theme**. Describe your brand, for example \"A calm theme in navy and teal for a city council\". Then fine-tune the result in the Styling workspace like any other theme."),
      p("Check the contrast of generated colors before you publish. Text needs at least 4.5:1 against its background."),
      tool("power-apps-color-token-generator", "Check contrast and build tints of your brand colors.")
    ),
    section(
      "css",
      "Add custom CSS",
      ol(
        "In **Styling**, select **...** next to the theme > **Manage CSS**.",
        "Under **Custom CSS**, select **Upload** and choose a .css file of up to 1 MB.",
        "To edit it later, select **...** next to the file > **Edit code**, which opens Visual Studio Code for the Web. Save, then select **Sync** in design studio."
      ),
      table(
        ["Order", "File", "Notes"],
        ["Lowest priority", "bootstrap.min.css", "The framework"],
        ["", "theme.css", "Base theme"],
        ["", "Your custom files", "Later files override earlier ones"],
        ["Highest priority", "portalbasictheme.css", "Written by the Styling panel"]
      ),
      note("Don't deactivate, delete or reorder the three default CSS files. Design studio shows errors. If it happens, fix their order in the Portal Management app under Web Files.")
    ),
    section(
      "bootstrap",
      "Bootstrap 3 or 5",
      ul(
        "Sites use **Bootstrap 3.3.6** by default.",
        "New sites get **Bootstrap 5** when the environment uses the **enhanced data model**. An admin turns it on in the Power Platform admin center under the environment's **Resources** > **Power Pages sites**.",
        "Existing Bootstrap 3 sites can be migrated to Bootstrap 5.",
        "Write custom CSS for the version your site uses. Bootstrap 3 and 5 class names differ, for example for spacing and grids."
      ),
      p("Don't replace Bootstrap with another framework. Built-in lists, forms and menus depend on it.")
    ),
    section(
      "remove",
      "Remove a custom CSS file",
      p("Custom CSS files are stored as web files. Open the Portal Management app, go to **Web Files**, find the file by name and website, and delete it. Then select **Sync** in design studio.")
    )
  ],
  faqs: [
    {
      question: "How do I add custom CSS to a Power Pages site?",
      answer: "In design studio, open Styling, select ... > Manage CSS, and upload a CSS file of up to 1 MB. Files lower in the list take priority, and the Styling panel's own settings still win."
    },
    {
      question: "Why doesn't my custom CSS override the theme?",
      answer: "portalbasictheme.css, which holds the Styling panel settings, loads after custom files. Change the setting in the Styling panel, or use a more specific selector."
    },
    {
      question: "Which Bootstrap version does Power Pages use?",
      answer: "Bootstrap 3.3.6 by default. Environments with the enhanced data model create new sites with Bootstrap 5, and existing sites can be migrated."
    }
  ],
  relatedTools: ["power-apps-color-token-generator"],
  relatedPatterns: ["power-pages-web-templates-reusable-layouts"],
  relatedLinks: [
    { href: "/guides/power-pages-getting-started", label: "Power Pages: getting started" },
    { href: "/guides/power-pages-liquid-basics", label: "Liquid in Power Pages" }
  ],
  sources: [
    pagesDoc("getting-started/style-site", "Style your pages site"),
    pagesDoc("configure/manage-css", "Manage CSS files"),
    pagesDoc("getting-started/theme-copilot", "Create an AI-generated color theme"),
    pagesDoc("configure/bootstrap-overview", "Bootstrap overview"),
    pagesDoc("configure/bootstrap-version-5", "Create new sites with Bootstrap version 5")
  ]
};
