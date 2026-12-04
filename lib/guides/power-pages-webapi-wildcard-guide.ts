import { code, learnDoc, note, ol, p, section, table, ul, type Guide } from "./types";

// Checked on 2026-12-04 against Microsoft's support article "Power Pages Web API requests fail after wildcard column
// configuration is deprecated" and the Power Pages Web API overview.

const published = "2026-12-04";

export const powerPagesWebApiWildcardGuide: Guide = {
  slug: "power-pages-web-api-wildcard-fields-migration",
  title: "Power Pages Web API stopped working? Replace the * wildcard in Webapi fields",
  shortTitle: "Replace the Web API * wildcard",
  description: "Since 14 September 2026 the * wildcard in Power Pages Webapi/<table>/fields site settings is no longer supported, and Web API calls to those tables fail. How to find affected tables, list the right columns, test and deploy.",
  eyebrow: "Power Pages how-to",
  keywords: ["Power Pages Web API wildcard deprecated", "Webapi fields *", "Power Pages Web API stopped working", "UseFieldsFromView", "Power Pages Web API Columns view", "migrate-webapi-selectall"],
  published,
  updated: published,
  quickAnswer: "From 14 September 2026, Power Pages no longer supports * as the value of a Webapi/<table>/fields site setting, so Web API calls to those tables fail. Replace * with a comma-separated list of the column logical names your site uses, or list them in a public system view named Power Pages Web API Columns and set Webapi/<table>/UseFieldsFromView to True. Include every column used in payloads, responses, $select, $filter, $orderby and $expand, then test each feature.",
  sections: [
    section(
      "what-changed",
      "What changed and when",
      table(
        ["Date", "Change"],
        ["August 2026", "New sites can't use * in Webapi fields settings."],
        ["14 September 2026", "* isn't supported on any site. Requests to tables still set to * fail."]
      ),
      p("It applies to standard and custom tables, and to anonymous and signed-in users. Symptoms are Web API calls that used to work now failing, and site features that create, read, update or delete records no longer working."),
      note("If you can't migrate yet, an admin can request a one-time, short extension on the **Manage exemptions** page for Power Pages sites in the Power Platform admin center. It delays enforcement; it doesn't remove the need to migrate.")
    ),
    section(
      "find",
      "Step 1: find the affected tables",
      p("In the Portal Management app or the Power Pages Management app, open the site's **Site Settings** and look for every setting named `Webapi/<table>/fields` whose value is `*`."),
      code(`Webapi/account/fields = *
Webapi/contact/fields = *`, "Settings to replace"),
      p("The setting name uses the table's logical name, such as `account`, not the entity set name `accounts`.")
    ),
    section(
      "columns",
      "Step 2: work out which columns the site uses",
      p("Search your site's code for Web API calls, such as `webapi.safeAjax(`, `fetch(` or `$.ajax(` calls to `/_api/`. For each call, note every column it touches:"),
      table(
        ["Where it appears", "Example", "Column to allow"],
        ["Response property", "`result.fullname`", "`fullname`"],
        ["Create or update body", "`{ emailaddress1: value }`", "`emailaddress1`"],
        ["$select", "`$select=fullname,mobilephone`", "`fullname`, `mobilephone`"],
        ["$filter", "`$filter=statuscode eq 1`", "`statuscode`"],
        ["$orderby", "`$orderby=createdon desc`", "`createdon`"]
      ),
      p("For **$expand**, include the columns the relationship and the nested query need. List only the columns the site needs, not every column on the table.")
    ),
    section(
      "configure",
      "Step 3: replace the wildcard",
      p("**Option A: list the columns in the setting.** Good when the list rarely changes."),
      code(`Webapi/contact/fields = fullname,emailaddress1,mobilephone`, "Site setting"),
      p("**Option B: use a system view.** On site version 9.8.8.x or later, create a public view named **Power Pages Web API Columns** on the table, add the columns, and add this setting:"),
      code(`Webapi/contact/UseFieldsFromView = True`, "Site setting"),
      p("You can use both. The Web API then allows the columns from the setting and from the view. View changes can take up to five minutes to apply. The view doesn't include columns from related tables, or columns used only for filtering or sorting unless they're shown in the view. For lookups, use the `_<column>_value` name.")
    ),
    section(
      "test",
      "Step 4: test, then deploy",
      ol(
        "Test in a non-production environment first.",
        "Use every feature that calls the table: create, read, update and delete.",
        "Test as each web role, and anonymously if the site allows it.",
        "Open the browser's developer tools, find any failed `/_api/` request, and add only the missing column it names.",
        "Deploy the site settings, and the system view if you used one, to each environment, then test again."
      )
    ),
    section(
      "still-failing",
      "Still failing after you migrate?",
      ul(
        "Check no `Webapi/<table>/fields` setting still says `*`.",
        "Check the setting name uses the table's logical name and the list uses column logical names.",
        "Check `Webapi/<table>/enabled` is `True`.",
        "Check the user's web role has the right table permissions and column permissions.",
        "If the error names a column, see [Attribute is not enabled for Web Api](/errors/attribute-in-table-is-not-enabled-for-web-api-power-pages)."
      ),
      p("Microsoft also offers help from September 2026: the Security Agent's **Data Security** prompt in the design studio's Security workspace recommends columns, and the Power Pages plugin's `/migrate-webapi-selectall` skill scans a site's code and writes the lists. Review what they suggest and still test.")
    )
  ],
  faqs: [
    { question: "Can I still use * in Webapi fields?", answer: "No. Since 14 September 2026 it isn't supported on any site. Replace it with a column list, the Power Pages Web API Columns view, or both." },
    { question: "Does this affect custom tables and signed-in users?", answer: "Yes. It applies to standard and custom tables, and to anonymous and authenticated users." },
    { question: "Should I just list every column?", answer: "No. Microsoft advises listing only the columns the site needs, which keeps access to a minimum and makes it easier to audit." }
  ],
  relatedTools: [],
  relatedPatterns: ["power-pages-web-api-create-record", "power-pages-web-api-read-update-delete"],
  relatedLinks: [
    { href: "/guides/power-pages-security-model", label: "Power Pages security model" },
    { href: "/errors/attribute-in-table-is-not-enabled-for-web-api-power-pages", label: "Attribute is not enabled for Web Api" }
  ],
  sources: [
    learnDoc("troubleshoot/power-platform/power-pages/migrate-web-api-wildcard", "Power Pages Web API requests fail after wildcard column configuration is deprecated"),
    learnDoc("power-pages/configure/web-api-overview", "Power Pages Web API overview")
  ]
};
