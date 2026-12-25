import { code, learnDoc, note, ol, p, section, table, ul, type Guide, type GuideLink } from "./types";

// Admin, ALM and cross-platform guides, round 50. Checked on 2026-12-25 against these Microsoft pages:
// - "Important changes (deprecations) coming in Power Platform" (power-platform/important-changes-coming, updated 2026-12-14)
// - Copilot Studio blog, "New and improved MCP apps, msagent CLI and other powerful agent capabilities" (2026-12-09)
// - "What's new in Copilot Studio" (updated 2026-12-14; no December 2026 section at that date)
// - Partner Center announcements, December 2026 (Copilot Credit billing and AI purchasing changes)
// - "Migrate apps from Power Apps Vibe" (power-apps/vibe/migrate-apps)
// - "Catalog in Power Platform" (power-apps/maker/data-platform/catalog-overview, updated 2026-02-04),
//   "Administer the catalog" (power-platform/admin/administer-catalog, updated 2025-11-20) and
//   "View, submit, and install catalog items" (power-apps/maker/data-platform/submit-acquire-from-catalog)
// - "Share a canvas app with guest users" (updated 2026-10-08), "Support for guest users" in Power Automate
//   (updated 2026-04-30), "Guest access" in Dataverse security (power-platform/admin/security/guest-access, updated
//   2026-03-10), Copilot Studio "Share agents with other users" (updated 2026-07-30) and "Overview of multitenant
//   mode in Copilot Studio (preview)" (updated 2026-10-29)
// - "What is Microsoft Power Platform CLI?" (updated 2026-08-06), "Install Power Platform CLI with .NET Tool"
//   (updated 2026-08-06), and the pac CLI reference pages for command groups, auth, solution, canvas, env and pages
//   (all updated 2026-10-25)
// - "Power Platform inventory" (power-platform/admin/power-platform-inventory, updated 2026-11-06) and the
//   "Usage" (power-platform/admin/usage, preview, updated 2026-02-10)
// Facts that only appeared in Message center posts or third-party newsletters were left out.

const published = "2026-12-25";
const updated = "2026-12-25";

const g = (slug: string, label: string) => `[${label}](/guides/${slug})`;
const e = (slug: string, label: string) => `[${label}](/errors/${slug})`;
const pt = (slug: string, label: string) => `[${label}](/patterns/${slug})`;
const list = (...links: string[]) => links.join(", ") + ".";

const changesDoc = learnDoc("power-platform/important-changes-coming", "Important changes (deprecations) coming in Power Platform");
const cliRef = (page: string, label: string): GuideLink => learnDoc(`power-platform/developer/cli/reference/${page}`, label);

/* ------------------------------------------------------------------ */
/* 1. What's new: December 2026                                        */
/* ------------------------------------------------------------------ */

const decemberGuide: Guide = {
  slug: "power-platform-whats-new-december-2026",
  title: "What's new in Power Platform: December 2026",
  shortTitle: "What's new: December 2026",
  description: "What changed in Power Platform in December 2026, with a Microsoft source for each item: developer environment suspension, the end of Power Apps Vibe, Copilot features removed from Power Apps, new Copilot Studio capabilities, Copilot Credit changes and what's due in January 2027.",
  eyebrow: "Power Platform how-to",
  keywords: [
    "Power Platform December 2026",
    "Power Platform what's new December 2026",
    "Copilot Studio December 2026",
    "developer environment suspended December 15 2026",
    "Power Apps Vibe retirement December 31 2026",
    "Power Platform changes January 2027"
  ],
  published,
  updated,
  quickAnswer: "December 2026 was mostly about things ending. Inventory data stopped flowing through Data export on December 1. Power Apps Ideas, Create a formula and Rename controls with Copilot went on December 11. Unmanaged developer environments were marked Suspended from December 15, and deletion starts on January 15, 2027. Power Apps Vibe apps can't be opened after December 31. On the new side, a December 9 Copilot Studio post made memory generally available and previewed MCP apps, the msagent CLI and a Power Platform Admin plugin in Copilot Cowork.",
  sections: [
    section(
      "how-to-read",
      "How to read this page",
      p("This is a dated summary, written on December 25, 2026. It lists only changes Microsoft published in its documentation or official blogs, each with the source. Dates are the dates Microsoft gives. Several retirements roll out region by region over a few weeks, so your tenant may see a change later than the date shown."),
      p("For every retirement in one place, including older ones, use the " + g("power-platform-retirements-deprecations-tracker", "Power Platform retirements tracker") + ".")
    ),
    section(
      "took-effect",
      "Changes that took effect in December 2026",
      table(
        ["Date", "Change", "What to do"],
        ["December 1", "Data export (preview) in the Power Platform admin center stopped exporting inventory data. Usage and environment exports continue for now, and data already exported stays in your data lake", "Move to the Power Platform inventory API. See " + g("power-platform-inventory-usage-admin-center", "inventory and usage in the admin center")],
        ["December 1 to 31", "Power Apps Vibe was migrate-or-download only. Editing had already ended on November 30", "Migrate or convert any vibe app you need. See " + g("power-apps-vibe-retirement-migrate-app", "migrate a vibe app")],
        ["December 11", "Power Apps Ideas, Create a formula and formula generation from code comments were removed from canvas apps, along with Rename controls with Copilot", "Write formulas in the formula bar and rename controls in the Tree view. See " + g("fix-common-power-fx-formula-errors", "common formula errors")],
        ["December 15", "Unmanaged developer environments, including those from the Power Apps Developer Plan, started to show **Suspended** in the admin center", "Suspension is a warning state: apps, flows, agents and data keep working. Convert the environment to a managed environment or move its solutions before deletion"]
      ),
      note("Suspended isn't the same as deleted. Microsoft says a suspended developer environment keeps working, and makers can still run, edit and delete what's in it. Deletion is the step that removes access.")
    ),
    section(
      "developer-environments",
      "Unmanaged developer environments: what happens next",
      p("Microsoft is removing unmanaged developer environments. Managed developer environments, including the personal ones that environment routing creates, aren't affected. Each user can now create only one managed developer environment."),
      table(
        ["Phase", "Starts", "What happens"],
        ["Creation ends", "November 15, 2026", "No new unmanaged developer environments from any tool"],
        ["Suspension", "December 15, 2026", "Environment shows Suspended. Everything keeps working"],
        ["Deletion", "January 15, 2027", "Environment is soft deleted and can't be used. A tenant admin can recover it for 28 days"],
        ["Permanent deletion", "28 days after deletion", "If nobody recovers it, its apps, flows, agents, Power Pages developer sites and data are gone"]
      ),
      ol(
        "Admins: in the admin center, go to **Manage** > **Environments** and filter where **Type** is **Developer** and **Managed** is **No**. Use **Last activity** to see which are still used.",
        "For each one you need, enable Managed Environments on it (users then need a premium licence to run apps and flows there), or move its solutions to a sandbox.",
        "Makers: export your solutions now so you have a copy, and ask your admin which option applies to your environment.",
        "If an environment is deleted, recover it within 28 days and then enable Managed Environments. Microsoft notes recovery turns off solution-aware cloud flows, so turn them back on and test connections."
      ),
      p("Microsoft says tenant admins and the environment's System Administrators get an email seven days before an environment is deleted and another when it's deleted. There's no email before permanent deletion. Background: " + g("power-platform-environment-types", "environment types") + " and " + g("power-platform-managed-environments", "Managed Environments") + ".")
    ),
    section(
      "copilot-studio",
      "New in Copilot Studio (December 9 announcement)",
      p("Microsoft's Copilot Studio blog post of December 9, 2026 announced these. Preview features aren't meant for production use."),
      table(
        ["Capability", "Status", "What it does"],
        ["Memory", "Generally available", "Agents keep useful context across conversations and automated runs"],
        ["MCP apps", "Preview", "Agents show interactive interfaces from connected MCP servers inside conversations in Microsoft Copilot"],
        ["msagent CLI", "Preview", "Take an agent from an empty project folder to deployment from the terminal, including multiturn tests and evaluations"],
        ["Agent accounts", "Frontier preview", "Supported agents get their own Microsoft 365 identity to work in Teams and Outlook"],
        ["Customer conversation harness", "Generally available", "A dedicated option for agents that talk to external audiences"],
        ["Power Platform Admin plugin in Copilot Cowork", "Preview", "Admins ask in natural language about their Power Platform estate, resource ownership and licensing"],
        ["Spending management in the Microsoft 365 admin center", "Opt-in", "Set spending policies, limits and alerts and monitor Copilot Credit consumption"]
      ),
      p("The post also described computer use for agents on the Microsoft Copilot harness. Microsoft's \"What's new in Copilot Studio\" page, last updated December 14, had no December section at that date; its November entries include memory going generally available and app creation in Copilot Studio. Related: " + list(g("copilot-studio-mcp-server-tools", "MCP servers in Copilot Studio"), g("copilot-studio-licensing-copilot-credits", "Copilot Studio licensing and credits")))
    ),
    section(
      "credits",
      "Copilot Credit changes announced for January 2027",
      p("Microsoft's December 2026 Partner Center announcements included these changes. They're aimed at partners and purchasers, but they affect what you pay for agents."),
      ul(
        "From January 1, 2027, Microsoft says the standard commercial list price for a Copilot Credit capacity pack of 25,000 credits rises from $200 to $250 per tenant per month, education and nonprofit discounts are removed for new purchases and renewals, and some purchase channels can no longer sell or renew Copilot Credit pre-purchase plans.",
        "From early January 2027, with rollout expected to finish by the end of February 2027, Dynamics 365 agents and features change how they use Copilot Credits. Each MCP tool call uses 0.1 Copilot Credits.",
        "For these agents, Microsoft says admins can allocate Copilot Credits to environments in the Power Platform admin center, choose whether an environment can draw on unallocated tenant capacity, link environments to pay-as-you-go and download usage by environment, agent or user."
      ),
      p("Check your agreement before budgeting: existing agreement protections may apply. See " + g("power-platform-pay-as-you-go", "pay-as-you-go") + ".")
    ),
    section(
      "november",
      "Just before: retirements on November 30, 2026",
      p("If something disappeared at the start of December, it probably retired on November 30:"),
      ul(
        "Copilot in the designer for cloud flows and agent flows, and **Describe it to design it** in Power Automate. See " + g("power-automate-create-flow-with-copilot", "flows after Copilot in the designer") + ".",
        "**Create descriptions using AI** for canvas and model-driven apps.",
        "Copresence in Power Apps plans and record-level copresence in model-driven apps.",
        "Editing in Power Apps Vibe."
      )
    ),
    section(
      "next",
      "Coming in January 2027",
      table(
        ["Date", "Change"],
        ["January 1, 2027", "Copilot Credit purchasing and price changes above take effect"],
        ["After January 11, 2027", "The dedicated action for importing and exporting comments between environments in component designers, including the model-driven app designer, goes away. Comments within an environment stay"],
        ["January 15, 2027", "Deletion of unmanaged developer environments starts, with 28 days to recover each one"]
      ),
      p("Further out, Microsoft lists the Dataverse for Teams environment suspension from September 15, 2027 and deletion from October 30, 2027. See the " + g("power-platform-retirements-deprecations-tracker", "retirements tracker") + " for the full list.")
    ),
    section(
      "checklist",
      "Your end-of-year checklist",
      ol(
        "Find every unmanaged developer environment and decide: convert, move or let go.",
        "Make sure nobody still depends on a vibe app link.",
        "Switch any inventory reporting from Data export to the inventory API.",
        "Review Copilot Credit capacity and allocations before January 1 prices apply.",
        "Note anything about comments in model-driven app designers you want to keep; after January 11, 2027 they won't move between environments with the dedicated action."
      )
    )
  ],
  faqs: [
    { question: "Is my developer environment deleted on December 15, 2026?", answer: "No. From December 15, 2026 unmanaged developer environments are marked Suspended, which is a warning state; everything keeps working. Deletion starts on January 15, 2027, and a tenant admin can recover a deleted environment for 28 days." },
    { question: "Are managed developer environments affected?", answer: "No. Developer environments that are managed environments, including those created by environment routing, aren't affected. Each user can create only one managed developer environment." },
    { question: "Can I still open a Power Apps Vibe app in January 2027?", answer: "No. Microsoft says vibe apps can't be opened after December 31, 2026. Migrate or convert the app before then." },
    { question: "Where did Create a formula go in Power Apps Studio?", answer: "Microsoft removed Power Apps Ideas, Create a formula and formula generation from code comments after December 11, 2026, together with Rename controls with Copilot." },
    { question: "Is memory in Copilot Studio generally available?", answer: "Yes. Microsoft's December 9, 2026 Copilot Studio post lists memory as generally available. Its What's new page notes the rollout might still be in preview in some regions." }
  ],
  relatedTools: [],
  relatedPatterns: ["developer-environments-per-maker-branching", "default-environment-governance-routing", "environment-backup-restore-copy"],
  relatedLinks: [
    { href: "/guides/power-platform-retirements-deprecations-tracker", label: "Power Platform retirements tracker" },
    { href: "/guides/power-platform-admin-alm-guides-by-task", label: "Admin and ALM guides by task" },
    { href: "/guides/power-apps-vibe-retirement-migrate-app", label: "Migrate a vibe app" }
  ],
  sources: [
    changesDoc,
    { href: "https://www.microsoft.com/en-us/copilot/blog/copilot-studio/new-and-improved-mcp-apps-msagent-cli-and-other-powerful-agent-capabilities-in-microsoft-copilot-studio/", label: "Copilot Studio blog: MCP apps, msagent CLI and other agent capabilities (December 9, 2026)" },
    learnDoc("microsoft-copilot-studio/whats-new", "What's new in Copilot Studio"),
    learnDoc("partner-center/announcements/2026-december", "Partner Center announcements: December 2026"),
    learnDoc("power-apps/vibe/migrate-apps", "Migrate apps from Power Apps Vibe"),
    learnDoc("power-platform/admin/recover-environment", "Recover an environment")
  ]
};

/* ------------------------------------------------------------------ */
/* 2. The Power Platform catalog                                       */
/* ------------------------------------------------------------------ */

const catalogGuide: Guide = {
  slug: "power-platform-catalog-publish-install-reusable-components",
  title: "The Power Platform catalog: publish and install reusable apps, flows, agents and templates",
  shortTitle: "Power Platform catalog",
  description: "How the catalog in Power Platform works: what you can publish, templates versus managed items, how makers submit and install, how an admin sets up a catalog, the four catalog roles, approvals and troubleshooting.",
  eyebrow: "Admin and governance",
  keywords: [
    "Power Platform catalog",
    "Publish to Catalog",
    "Power Platform Catalog Manager",
    "Catalog Submitter role",
    "catalog template vs managed item",
    "reuse components Power Platform",
    "pac catalog"
  ],
  published,
  updated,
  quickAnswer: "The catalog is a shared library inside your tenant where makers publish solutions (apps, flows, agents, connectors, PCF controls, prompts and more) so others can install them instead of rebuilding. An admin creates a catalog in the Power Platform admin center under Deployment > Catalogs and picks Entra groups for administrators, approvers, submitters and consumers. Makers with the Catalog Submitter role select Publish to Catalog on an unmanaged solution in a Managed Environment. Approved items then appear on the Discover page, where anyone with access selects Get to install them as a template (an editable copy) or a managed item (a read-only copy that can be updated).",
  sections: [
    section(
      "what",
      "What the catalog is for",
      p("Teams keep rebuilding the same things: a branded header, an approval flow, a connector to the HR system. The catalog lets the people who build those things publish them once, with a description and screenshots, and lets everyone else install a working copy in their own environment."),
      p("Each catalog item is a package of one or more solutions plus metadata. Publishing from Power Apps submits one solution; the Power Platform CLI can build packages with several. Microsoft lists components such as canvas and model-driven apps, Power Automate flows, custom connectors, Power Apps component framework controls, dataflows, AI prompts and Copilot agents. Microsoft also publishes its own items to the catalog."),
      note("The catalog only works with Dataverse environments. Submitting needs a Managed Environment; installing works from any Dataverse environment.")
    ),
    section(
      "types",
      "Template or managed item",
      p("When you submit, you choose one of two item types. You can't later resubmit a managed item as a template or the other way round."),
      table(
        ["", "Template", "Managed item"],
        ["What gets installed", "An editable, unmanaged copy", "One read-only managed copy shared by the environment"],
        ["Installs per environment", "As many as you like; each copy gets a suffix on its display name", "Once. It can't be installed back into the environment it was published from"],
        ["When the publisher updates it", "Existing copies don't change", "Makers see **Update**, and solutions using it update too"],
        ["Shows up under", "Unmanaged solutions", "Managed solutions"],
        ["Good for", "Starting points people will customise, such as an app or flow template", "Shared building blocks that should stay identical, such as a connector or component"]
      ),
      p("Templates support only certain components: tables and their forms, views, relationships and maps, environment variables, canvas apps, modern workflows, AI models and configurations, web resources, and PCF components. Check this list before you choose Template for a solution with plug-ins or other components.")
    ),
    section(
      "setup",
      "Set up a catalog (admins)",
      ol(
        "In the Power Platform admin center, go to **Deployment** > **Catalogs** and select **New catalog**.",
        "**Setup**: give it a **Name**, **Language**, **Description**, **Region** and the **Environment** that hosts it.",
        "**Select catalog administrators**, **Select approvers**, **Select submitters** and **Select consumers**: up to 10 Microsoft Entra ID groups for each.",
        "On the approvers step, decide whether to tick the box to autoapprove submissions for the tenant.",
        "**Select categories**: the business categories submitters choose from, which also become filters on the Discover page. Add your own if needed.",
        "Review the terms, tick the box and select **Create catalog**."
      ),
      p("Most organisations need one catalog. You can create more, for example per region or department, by running the wizard again with a different environment. After setup, administration happens in the **Power Platform Catalog Manager** app, which appears in Power Apps and is linked from the Catalogs page.")
    ),
    section(
      "roles",
      "Who can do what",
      p("Catalog access is separate from normal Power Platform access: makers don't get it automatically. These are security roles in the catalog's environment, assigned to groups or people like any other role."),
      table(
        ["Role", "Can"],
        ["Catalog Submitter", "Submit items"],
        ["Catalog Read-Only Member", "Discover and install items (Microsoft also calls this the consumer role)"],
        ["Catalog Approver", "Approve submissions. Can be IT or line-of-business people"],
        ["Catalog Administrator", "Administer the catalog"]
      ),
      p("System Administrator and System Customizer already have full catalog access, but Microsoft advises against using those broad roles just for catalog access. Give the least access needed. See " + pt("power-platform-admin-roles-least-privilege", "admin roles with least privilege") + ".")
    ),
    section(
      "submit",
      "Submit an item (makers)",
      ol(
        "Put the app, flow, agent or component in an unmanaged solution in a Managed Environment. Managed solutions can't be submitted.",
        "On the solutions page, select the three dots next to the solution and choose **Publish to Catalog**.",
        "**Add your solution**: pick the catalog, choose **managed item** or **template**, and choose the primary component (or **Unspecified**).",
        "**Catalog info**: **Title**, **Description**, **Business justification**, **Works with**, up to five **Business categories**, **Publisher** and **Author**. A managed item's title can't be edited later.",
        "**Solution info**: a 216 by 216 pixel **Solution icon**, template images, and help, privacy and legal links.",
        "**Review and finish**, then **Submit**."
      ),
      p("The last digit of the version increments automatically on each submission. You can change the version, but not to a lower number. Only people in the original publishing group can republish a solution. Track your submissions on **My Activity**, which shows totals, items awaiting approval and reject reasons.")
    ),
    section(
      "approve",
      "Approve and troubleshoot (approvers and admins)",
      ul(
        "In Catalog Manager, go to **Approvals** > **Requests**. **Active Approval Requests** shows what's waiting. Open a request and select **Resolve Request**, then **Complete Request** to approve or **Reject Request** to archive it.",
        "To skip manual review, turn on global autoapproval in the setup wizard, or set **Allow Auto-Approval** on a trusted publisher under **Catalog Publishers**.",
        "A submission that never appears in Active Approval Requests probably failed validation: check **Failed Pre-Validation** and read the exception in the request's timeline notes. After fixing it, submit again.",
        "Install problems are under **Deployment History** > **Install History**. Open a failed install to see the error.",
        "Deactivate an item to hide it from discovery. Deleted items can't be restored."
      ),
      code(`pac catalog list`, "List catalog items from the command line"),
      p("Microsoft's catalog documentation for the CLI covers submitting and installing from scripts. See " + g("power-platform-pac-cli-commands-for-makers", "PAC CLI commands for makers") + ".")
    ),
    section(
      "install",
      "Install an item",
      ol(
        "Open the **Discover** page in Power Apps or Power Automate. Use **Search**, **Filters** and the catalog selector.",
        "Select **Get** on the item. If you already have a managed item, the button says **Update** (and is disabled when there's nothing new).",
        "**Check connections**: fix anything shown in red.",
        "**Environment variables**: fill in any values the publisher asked for.",
        "**Configuration**: answer any extra questions.",
        "**Summary**: wait for the install, then choose **Edit App**, **Go to App** or **Go to Solutions**."
      )
    )
  ],
  faqs: [
    { question: "Do I need a Managed Environment to use the catalog?", answer: "To submit, yes: the solution must be in a Managed Environment. To install, no: any Dataverse environment works." },
    { question: "What's the difference between a template and a managed item?", answer: "A template installs as an editable unmanaged copy that doesn't change when the publisher updates it. A managed item installs once per environment as a read-only managed copy that can be updated." },
    { question: "Who can approve catalog submissions?", answer: "People in the Catalog Approver or Catalog Administrator role. Admins can also turn on autoapproval for the whole tenant or for trusted publishers." },
    { question: "Can I publish a managed solution to the catalog?", answer: "No. Submit the unmanaged solution and choose managed item as the type if you want people to get a read-only copy." },
    { question: "Does the catalog work without Dataverse?", answer: "No. Microsoft says non-Dataverse environments aren't supported." }
  ],
  relatedTools: [],
  relatedPatterns: ["solution-segmentation-base-and-app-solutions", "solution-publisher-prefix-naming-standard", "managed-environments-sharing-limits-weekly-digest"],
  relatedLinks: [
    { href: "/guides/power-platform-managed-environments", label: "Managed Environments" },
    { href: "/guides/power-platform-managed-vs-unmanaged-solutions", label: "Managed vs unmanaged solutions" },
    { href: "/guides/power-apps-component-libraries", label: "Component libraries" }
  ],
  sources: [
    learnDoc("power-apps/maker/data-platform/catalog-overview", "Catalog in Power Platform"),
    learnDoc("power-platform/admin/administer-catalog", "Administer the catalog"),
    learnDoc("power-apps/maker/data-platform/submit-acquire-from-catalog", "View, submit, and install catalog items"),
    learnDoc("power-platform/developer/submit-catalog-items", "Using the catalog with Power Platform CLI")
  ]
};

/* ------------------------------------------------------------------ */
/* 3. Guest (B2B) users across the platform                            */
/* ------------------------------------------------------------------ */

const guestGuide: Guide = {
  slug: "power-platform-guest-users-b2b",
  title: "Guest users in Power Platform: what works in Power Apps, Power Automate, Dataverse and Copilot Studio",
  shortTitle: "Guest (B2B) users",
  description: "What Microsoft Entra B2B guests can do with canvas and model-driven apps, cloud flows, Dataverse data and Copilot Studio agents, which licence they need and from which tenant, and the settings that control their access.",
  eyebrow: "Admin and governance",
  keywords: [
    "Power Apps guest users",
    "share canvas app with guest",
    "Power Automate guest user",
    "Dataverse guest access restrictGuestUserAccess",
    "Copilot Studio external users",
    "Power Platform B2B",
    "guest licence Power Apps"
  ],
  published,
  updated,
  quickAnswer: "Guests are Microsoft Entra B2B accounts invited into your tenant. They can run canvas apps you share with them and can be run-only users or co-owners of cloud flows, but they need a licence: Power Apps included with Office or a per-user plan from their home tenant is recognised, while per-app plans are tied to an environment and aren't. Dataverse blocks guests by default in new environments; an admin turns that off per environment. In Copilot Studio, Microsoft only documents co-authoring for users in your organisation, and its multitenant mode (preview) doesn't support guest users. For anonymous or large external audiences, use Power Pages instead.",
  sections: [
    section(
      "basics",
      "What a guest is, and where to set things up",
      p("A guest is a user from another Microsoft Entra tenant (or a personal Microsoft account) invited into yours through B2B collaboration. Two tenants matter: the **resource tenant**, where your apps, flows and data live, and the guest's **home tenant**. Set up access in the resource tenant."),
      ul(
        "B2B external collaboration must be on in Entra ID. It's on by default, but check nobody turned it off.",
        "Only admins and people with the **Guest Inviter** role can add guests.",
        "Guests don't have to accept the invitation before opening a shared app; they're asked during sign-in. For flows and approvals they do need to accept it first."
      )
    ),
    section(
      "matrix",
      "What guests can do",
      table(
        ["Product", "Guests can", "Watch out for"],
        ["Canvas apps", "Run apps shared with them, in a browser or Power Apps mobile, including apps embedded in SharePoint", "Data sources must be shared with them too, or no connections are made. Microsoft Graph-based connectors return limited data"],
        ["Model-driven apps", "Run them with a per-app or per-user plan and a Dataverse security role", "Dataverse guest access must be allowed in the environment"],
        ["Cloud flows", "Create flows, run flows as a **Sharing-Run Only** user, edit and manage runs as a co-owner, and act on approvals", "No actionable approval emails in Outlook. Not supported in Process Mining"],
        ["Dataverse", "Read and write data if guest access is allowed and they have a role and licence", "Blocked by default in new environments"],
        ["Copilot Studio", "Microsoft's sharing guidance covers users in your organisation; it doesn't describe guests", "Co-authoring is only for individual users in your organisation, and multitenant mode (preview) doesn't support guest users"],
        ["Power Pages", "Sign in with Entra ID or other providers, or browse anonymously", "Dataverse data only, browser only"]
      )
    ),
    section(
      "licences",
      "Licences: which plan counts, and from which tenant",
      p("A guest needs a licence that covers what the app or flow uses. It can come from your tenant or the guest's home tenant, with one important exception."),
      table(
        ["What the guest runs", "Licences that work"],
        ["SharePoint list or library form, standard connectors only", "No licence, a SharePoint user licence, Power Apps included with Office, per-app or per-user"],
        ["SharePoint form or canvas app with premium connectors", "Per-app or per-user only"],
        ["Canvas app with standard connectors", "Power Apps included with Office, per-app or per-user"],
        ["Model-driven app", "Per-app or per-user only"],
        ["Cloud flows", "A Power Automate licence from the hosting tenant or the guest's home tenant"]
      ),
      ul(
        "**Per-app plans aren't recognised across tenants**, because they're scoped to one environment. Assign the per-app capacity in your environment instead.",
        "Included-with-Office and per-user plans are recognised across tenants, including national and sovereign clouds, but not across different Azure clouds.",
        "Apps that connect to Dataverse need a licence with Power Apps use rights for what the app does. For Dataverse connections the guest must be licensed from the tenant where the data lives.",
        "Cross-tenant licence recognition can't be switched off. Control access through authorisation instead, for example an environment security group that excludes guests."
      ),
      p("More on plans: " + list(g("power-apps-licensing-premium-per-app", "Power Apps licensing"), g("power-automate-licensing-premium-process", "Power Automate licensing"), g("power-platform-licensing-for-makers", "licensing for makers")))
    ),
    section(
      "apps",
      "Share a canvas app with a guest",
      ol(
        "Add the guest in Entra ID (**New guest user**) in your tenant.",
        "If they have no suitable licence at home, assign one in your tenant.",
        "Share the app with the guest from Power Apps, the same way as with a colleague. See " + g("share-power-apps-canvas-app", "share a canvas app") + ".",
        "Share the data too: the SharePoint site or list, the Dataverse security role, and so on.",
        "Send the guest the app's web link from its **Details** tab, or let them use **Open the app** in the sharing email."
      ),
      note("Guests who also have an account in your tenant, or who switch between tenants, should open the app in a separate browser profile or InPrivate window, so Power Apps picks up the right B2B identity. Power Apps mobile doesn't support Entra direct federation sign-in."),
      p("Connections are created in the app's tenant. Connectors such as SharePoint, Microsoft Teams, Office 365 Users, Office 365 Groups, Dataverse and Power BI create guest connections in the resource tenant. Microsoft notes that B2B users have limited Microsoft Graph permissions by default, so people search and profile actions often return less for guests. See " + g("office-365-users-search-people-power-apps-power-automate", "search for people") + ".")
    ),
    section(
      "flows",
      "Guests and cloud flows",
      ul(
        "Give a guest **Sharing-Run Only** access to let them run a flow, or add them as a co-owner to let them edit it and cancel or resubmit runs.",
        "Guests must accept the B2B invitation and consent to Power Automate. Guests who haven't accepted are removed from approval assignees, and if every assignee is a pending guest, creating the approval fails.",
        "Guests act on approvals in the Power Automate portal of your tenant, not from Outlook's actionable message and not from their home tenant.",
        "Some connectors can't search for or select a guest in a trigger or action.",
        "For B2B between different Microsoft clouds, both tenants have to allow the other cloud and set inbound and outbound cross-tenant access."
      )
    ),
    section(
      "dataverse",
      "Allow or block guests in Dataverse",
      p("Each Dataverse environment has a guest access setting. Microsoft says it's restricted for all new environments, and existing environments need it set manually. While restricted, guests can't query or change Dataverse data, can't run Dataverse-based apps or flows, can't create Dataverse connections, and any Dataverse connections they already own are disabled (not removed)."),
      ol(
        "In the Power Platform admin center, open the security area and go to **Identity and access** > **Guest access**.",
        "Select the environment.",
        "Turn the setting **On** to restrict guests or **Off** to allow them, then **Save**."
      ),
      code(`pac env list-settings --filter guest
pac env update-settings --name restrictGuestUserAccess --value false`, "Check and change the setting with the PAC CLI (select the environment first)"),
      ul(
        "The setting doesn't override Entra ID or Conditional Access guest policies.",
        "It doesn't affect apps in the environment that don't use Dataverse.",
        "Copilot Studio agents can use Microsoft Graph connectors as knowledge, so guests might still reach that content even when Dataverse guest access is blocked.",
        "To keep guests out of an environment entirely, give it a security group that doesn't include them. See " + pt("environment-security-group-restrict-access", "restrict an environment with a security group") + "."
      )
    ),
    section(
      "copilot-studio",
      "Guests and Copilot Studio agents",
      ul(
        "Microsoft says agents can be shared for collaborative authoring only with individual users in your organisation, and only with people who have a Copilot Studio per-user licence.",
        "For chat, agents are shared with users or security groups, and users need the ChatBotReaders privilege in the environment.",
        "**Multitenant mode** (preview) lets people from other tenants use an agent through Microsoft Teams and Microsoft Copilot. Microsoft notes that external B2B users aren't treated as users of the host tenant, even if their user type is Member, and that guest users aren't supported for authentication in that mode. Users sign in from their home tenant instead."
      ),
      p("For customer-facing agents, publish to a website or Power Pages instead. See " + g("copilot-studio-publish-agent-channels-sign-in", "publish an agent and choose sign-in") + ".")
    ),
    section(
      "pages",
      "When to use Power Pages instead",
      p("Guest access suits a handful of named partners who already have work accounts. For customers, suppliers or the public, Power Pages is usually a better fit: people can sign in with social or other identity providers, or browse anonymously, and you control their access with web roles and table permissions. The trade-off is that a Power Pages site works only with Dataverse data and only in a browser. See " + g("power-pages-authentication-identity-providers", "Power Pages identity providers") + ".")
    )
  ],
  faqs: [
    { question: "Do guests need a Power Apps licence?", answer: "For most apps, yes. Canvas apps with standard connectors need Power Apps included with Office, a per-app or a per-user plan. Premium connectors and model-driven apps need per-app or per-user. Only SharePoint forms with standard connectors can run with no Power Apps licence." },
    { question: "Does a guest's per-app licence from their home tenant work in my tenant?", answer: "No. Per-app plans are scoped to an environment, so they aren't recognised across tenants. Per-user and included-with-Office plans are." },
    { question: "Why can't a guest see Dataverse data in my app?", answer: "Dataverse guest access is restricted by default in new environments. An admin has to turn the restriction off for that environment, and the guest needs a security role and a licence." },
    { question: "Can a guest co-own a cloud flow?", answer: "Yes. Microsoft says a guest with the co-owner role can edit the flow and manage its runs. Run-only access needs the Sharing-Run Only role." },
    { question: "Can guests co-author Copilot Studio agents?", answer: "Microsoft documents co-authoring only for individual users in your organisation who have a Copilot Studio per-user licence." }
  ],
  relatedTools: [],
  relatedPatterns: ["environment-security-group-restrict-access", "tenant-isolation-cross-tenant-connections", "power-platform-admin-roles-least-privilege"],
  relatedLinks: [
    { href: "/guides/share-power-apps-canvas-app", label: "Share a canvas app" },
    { href: "/guides/power-platform-security-features-admin", label: "Security features for admins" },
    { href: "/guides/power-platform-tenant-settings", label: "Tenant settings" }
  ],
  sources: [
    learnDoc("power-apps/maker/canvas-apps/share-app-guests", "Share a canvas app with guest users"),
    learnDoc("power-automate/share-guest-users", "Support for guest users in Power Automate"),
    learnDoc("power-platform/admin/security/guest-access", "Guest access to Dataverse"),
    learnDoc("microsoft-copilot-studio/admin-share-bots", "Share agents with other users"),
    learnDoc("microsoft-copilot-studio/multi-tenant-overview", "Overview of multitenant mode in Copilot Studio (preview)")
  ]
};

/* ------------------------------------------------------------------ */
/* 4. PAC CLI commands for makers                                      */
/* ------------------------------------------------------------------ */

const pacCliGuide: Guide = {
  slug: "power-platform-pac-cli-commands-for-makers",
  title: "PAC CLI for makers: install it, sign in, and the commands you'll actually use",
  shortTitle: "PAC CLI commands for makers",
  description: "A maker's guide to the Power Platform CLI: the three ways to install it, authentication profiles, and the solution, canvas, Power Pages and environment commands people use most, in one table, with links to step-by-step patterns.",
  eyebrow: "ALM and deployment",
  keywords: [
    "PAC CLI commands",
    "Power Platform CLI cheat sheet",
    "pac solution export import",
    "pac auth create",
    "pac solution unpack pack",
    "install Power Platform CLI",
    "pac pages download upload"
  ],
  published,
  updated,
  quickAnswer: "Install the Power Platform CLI as the Visual Studio Code extension, as a .NET tool with dotnet tool install --global Microsoft.PowerApps.CLI.Tool, or with the Windows MSI. Sign in with pac auth create --environment <url>, check where you are with pac auth who or pac env who, and switch with pac auth select. The commands makers use most are pac solution export, import, unpack, pack, clone and check; pac canvas download; pac pages download and upload; and pac env list and select. Run pac help, or add help to any command group, to see every option.",
  sections: [
    section(
      "why",
      "Why a maker would use the CLI",
      p("Everything the CLI does can also be done somewhere in the portals, but the CLI does it the same way every time and can be scripted. Makers reach for it to export and import solutions without clicking through wizards, to put solution source in Git, to run solution checker before a release, and to move Power Pages sites between environments."),
      p("Admins use the same tool for environment and governance work. That side is covered in " + g("power-platform-admin-powershell-cli-api", "admin PowerShell, CLI and API") + ".")
    ),
    section(
      "install",
      "Install and update",
      table(
        ["Option", "Runs on", "Notes"],
        ["Visual Studio Code extension (Power Platform Tools)", "Windows, macOS, Linux", "Works in the VS Code terminal. Easiest if you already use VS Code"],
        [".NET tool", "Windows, macOS, Linux", "Needs .NET; Microsoft recommends .NET 10.0. Doesn't include `pac data`, `pac package deploy` or `pac package show`"],
        ["Windows MSI", "Windows", "Lets you manage installed versions"]
      ),
      code(`dotnet tool install --global Microsoft.PowerApps.CLI.Tool
dotnet tool update --global Microsoft.PowerApps.CLI.Tool`, "Install or update the .NET tool"),
      p("Type `pac` and press Enter to see the installed version on the second line of the output. `pac data`, `pac package deploy` and `pac package show` only work on Windows.")
    ),
    section(
      "auth",
      "Sign in: authentication profiles",
      p("Every command runs against the active authentication profile and its environment. Create one profile per environment and give each a name, so you always know where a command will land."),
      code(`pac auth create --name dev --environment https://contoso-dev.crm.dynamics.com
pac auth create --name test --environment https://contoso-test.crm.dynamics.com
pac auth list
pac auth select --name dev
pac auth who`, "Profiles for two environments"),
      table(
        ["Command", "Does"],
        ["`pac auth create`", "Signs in and stores a profile. Add `--deviceCode` for device code sign-in, or `--applicationId`, `--clientSecret` and `--tenant` for a service principal"],
        ["`pac auth list`", "Lists stored profiles; the active one is marked"],
        ["`pac auth select`", "Makes a profile active, by `--index` or `--name`"],
        ["`pac auth who`", "Shows the active profile"],
        ["`pac auth update`", "Changes a profile's name or target environment"],
        ["`pac auth delete`", "Removes one profile; `pac auth clear` removes them all"]
      ),
      p("Step by step, including service principals and switching safely: " + pt("pac-cli-auth-profiles-multiple-environments", "manage PAC CLI sign-ins for several environments") + ". For automation identities see " + pt("service-principal-application-user-deployments", "a service principal for deployments") + ".")
    ),
    section(
      "commands",
      "The commands makers use most",
      table(
        ["Job", "Command", "Notes"],
        ["See which environment you're in", "`pac env who`", "Add `--json` for script-friendly output"],
        ["List environments you can reach", "`pac env list`", "`--filter` narrows by name"],
        ["Change the active environment", "`pac env select --environment <url or name>`", "Changes it for the current profile"],
        ["List solutions", "`pac solution list`", "System solutions are hidden unless you add `--includeSystemSolutions`"],
        ["Export a solution", "`pac solution export --name <name> --path <file.zip>`", "Add `--managed` for a managed export"],
        ["Import a solution", "`pac solution import --path <file.zip>`", "Useful options: `--settings-file`, `--publish-changes`, `--activate-plugins`, `--stage-and-upgrade`, `--async`"],
        ["Generate a deployment settings file", "`pac solution create-settings`", "Lists environment variables and connection references to fill in per environment"],
        ["Unpack a solution to source files", "`pac solution unpack --zipfile <file.zip> --folder <folder>`", "XML format by default"],
        ["Pack source files into a solution", "`pac solution pack --zipfile <file.zip> --folder <folder>`", "Also reads the YAML format used by Git integration"],
        ["Start a solution project from an environment", "`pac solution clone --name <name>`", "Creates a project folder you can build and keep in Git"],
        ["Run solution checker", "`pac solution check --path <file.zip>`", "Uses the Solution Checker ruleset by default"],
        ["Get or set the online version", "`pac solution online-version --solution-name <name>`", "Add `--solution-version` to set it"],
        ["Publish all customisations", "`pac solution publish`", ""],
        ["Download a canvas app", "`pac canvas download --name <app name>`", "Saves the .msapp file"],
        ["List canvas apps", "`pac canvas list`", ""],
        ["List Power Pages sites", "`pac pages list`", ""],
        ["Download a Power Pages site", "`pac pages download --path <folder> --webSiteId <id>`", "Use `--modelVersion` for sites on the enhanced data model"],
        ["Upload a Power Pages site", "`pac pages upload --path <folder>`", "Pass the same `--modelVersion` you downloaded with"],
        ["List catalog items", "`pac catalog list`", "See " + g("power-platform-catalog-publish-install-reusable-components", "the catalog guide")]
      ),
      note("`pac canvas pack` and `pac canvas unpack` are deprecated. Microsoft recommends Power Platform Git integration for canvas app source control. See " + g("dataverse-git-integration", "Dataverse Git integration") + ".")
    ),
    section(
      "recipes",
      "Recipes that put the commands together",
      ul(
        pt("export-import-managed-solution-pac-cli", "Export and import a managed solution") + ": version, export, unpack and import in a repeatable sequence.",
        pt("deployment-settings-file-pac-cli", "Deployment settings file") + ": set environment variables and connections without import prompts. The free " + "[deployment settings generator](/tools/deployment-settings-generator) builds the file for you.",
        pt("solution-checker-quality-gate-pac-cli", "Solution checker as a quality gate") + ": fail a build on critical findings.",
        pt("unpack-solution-source-control-git", "Put a solution under Git") + ": unpack on every change and commit.",
        pt("canvas-app-source-code-review-pac-canvas", "Review canvas app changes as source code") + ".",
        pt("power-pages-pac-cli-download-upload-source-control", "Power Pages site in source control") + "."
      )
    ),
    section(
      "names",
      "Old command names you'll see in older posts",
      table(
        ["Old name", "Current name", "Changed in"],
        ["`pac org`", "`pac env`", "Version 1.32. The old name still works"],
        ["`pac powerpages`", "`pac pages`", "Version 1.32"],
        ["`pac paportal`", "`pac powerpages`, now `pac pages`", "Version 1.27"]
      ),
      p("The `--url` option on `pac auth create` is deprecated; use `--environment`. Many newer command groups, mostly for admins, are marked preview in Microsoft's reference, including `pac power-apps`, `pac power-automate`, `pac resource-query`, `pac governance` and `pac copilot-studio`.")
    ),
    section(
      "safety",
      "Habits that prevent mistakes",
      ol(
        "Run `pac auth who` before any import. Most CLI accidents are imports into the wrong environment.",
        "Name profiles after the environment (`dev`, `test`, `prod`), never `default`.",
        "Don't store personal profiles on shared machines. On build agents, create and clear profiles inside each run.",
        "Keep a deployment settings file per target environment instead of answering prompts."
      )
    )
  ],
  faqs: [
    { question: "How do I install the Power Platform CLI on a Mac?", answer: "Use the Visual Studio Code extension or the .NET tool. Both run on macOS. The Windows MSI is Windows only, and pac data and pac package deploy only work on Windows." },
    { question: "How do I check which environment the CLI is pointing at?", answer: "Run pac auth who to see the active profile, or pac env who to see the current Dataverse organisation." },
    { question: "Is pac org the same as pac env?", answer: "Yes. pac org was renamed to pac env in version 1.32. The old name still works, but Microsoft recommends pac env." },
    { question: "Can I still unpack a canvas app with pac canvas unpack?", answer: "The command still exists but is deprecated. Microsoft recommends Power Platform Git integration for canvas app source control." },
    { question: "How do I see every option for a command?", answer: "Run pac help, or add help to a command group, for example pac solution help." }
  ],
  relatedTools: ["deployment-settings-generator"],
  relatedPatterns: ["pac-cli-auth-profiles-multiple-environments", "export-import-managed-solution-pac-cli", "deployment-settings-file-pac-cli", "solution-checker-quality-gate-pac-cli"],
  relatedLinks: [
    { href: "/guides/power-platform-admin-powershell-cli-api", label: "Admin PowerShell, CLI and API" },
    { href: "/guides/power-platform-solutions-explained", label: "Solutions explained" },
    { href: "/guides/power-platform-pipelines-guide", label: "Power Platform pipelines" }
  ],
  sources: [
    learnDoc("power-platform/developer/cli/introduction", "What is Microsoft Power Platform CLI?"),
    learnDoc("power-platform/developer/howto/install-cli-net-tool", "Install Power Platform CLI with .NET Tool"),
    cliRef("", "Power Platform CLI command groups"),
    cliRef("auth", "pac auth"),
    cliRef("solution", "pac solution"),
    cliRef("canvas", "pac canvas"),
    cliRef("env", "pac env"),
    cliRef("pages", "pac pages")
  ]
};

/* ------------------------------------------------------------------ */
/* 5. Inventory and usage in the admin center                          */
/* ------------------------------------------------------------------ */

const inventoryGuide: Guide = {
  slug: "power-platform-inventory-usage-admin-center",
  title: "Find every app, flow and agent in your tenant: Power Platform inventory and usage",
  shortTitle: "Inventory and usage in the admin center",
  description: "How to use Inventory in the Power Platform admin center to find every agent, app, flow and Power Pages site, who owns it and what connectors it uses; what Usage shows; who can see them; the known gaps; and how to query the same data with the API, the admin connector, the CLI or Azure Resource Graph.",
  eyebrow: "Admin and governance",
  keywords: [
    "Power Platform inventory",
    "find all apps and flows in tenant",
    "Power Platform admin center inventory",
    "list all Copilot Studio agents tenant",
    "Power Platform usage analytics",
    "inventory API Power Platform",
    "who owns this flow"
  ],
  published,
  updated,
  quickAnswer: "In the Power Platform admin center, go to Manage > Inventory. It lists agents, apps, flows, Power Pages sites (preview), connectors, environments and environment groups for the whole tenant, updated within about 15 minutes. Filter, search, add columns (including Connectors) and select Download for a CSV. You need a Microsoft Entra role such as Power Platform administrator, Global reader or Dynamics 365 administrator; AI administrators and AI readers see only AI resources such as agents and agent flows. Usage (preview) shows the last 28 days of app users, flow runs and agent sessions. For automation, use the Power Platform inventory API, the Query Power Platform resources action in the Power Platform for Admins V2 connector, or Azure Resource Graph.",
  sections: [
    section(
      "where",
      "Where to find it",
      table(
        ["Go to", "Shows"],
        ["**Manage** > **Inventory**", "Everything in one list"],
        ["**Manage** > **Power Apps** > **App Inventory**", "Apps only"],
        ["**Manage** > **Power Automate** > **Flow Inventory**", "Flows only"],
        ["**Manage** > **Copilot Studio**", "Agents, agent flows and workflows"]
      ),
      p("New and changed resources appear within about 15 minutes. The count above the table updates as you filter.")
    ),
    section(
      "what",
      "What's in the inventory",
      table(
        ["Type", "Includes"],
        ["Agents", "Copilot Studio agents and Microsoft 365 Copilot Agent Builder agents"],
        ["Apps", "Canvas, model-driven, code and vibe apps, apps built in Copilot managed runtime, and Microsoft 365 Copilot App Builder apps"],
        ["Flows", "Power Automate cloud flows, Copilot Studio agent flows and Microsoft 365 Copilot Workflows agent workflows"],
        ["Power Pages sites", "Preview"],
        ["Connectors", "With operations, publisher and tier"],
        ["Environments and environment groups", ""]
      )
    ),
    section(
      "use",
      "Everyday questions it answers",
      table(
        ["Question", "How"],
        ["Who owns this app or flow?", "Search for it and read the **Owner** column"],
        ["What does a person who's leaving own?", "Filter by owner, then reassign. See " + pt("reassign-apps-flows-when-maker-leaves", "reassign apps and flows when a maker leaves")],
        ["What uses this connector?", "Add the **Connectors** column and filter on it. Do this before changing a [data policy](/guides/power-platform-data-policies-admin)"],
        ["How many agents do we have, and where?", "Filter to agents and group your CSV by environment"],
        ["What's in the default environment?", "Filter by environment type. See " + pt("default-environment-governance-routing", "bring the default environment under control")],
        ["Is anything new since last week?", "Sort by **Created on**"]
      ),
      p("Tips from Microsoft: filters are cumulative, and **Clear all filters** resets them. **Search** looks through the whole inventory, not just the rows loaded on screen. Filtering by environment name needs the full name; partial names don't match. Use **Add or remove columns** next to **Search** to show more columns. **Download** exports the whole inventory to CSV.")
    ),
    section(
      "actions",
      "Actions you can take from the list",
      ul(
        "**Block** and **Unblock** published agents and canvas apps. It's reversible. A blocked agent can still be seen and tested in Copilot Studio by its makers, but can't be used in other channels.",
        "**Delete** a resource.",
        "For bulk changes, such as reassigning many flows, use PowerShell or the CLI. See " + g("power-platform-admin-powershell-cli-api", "admin PowerShell, CLI and API") + "."
      )
    ),
    section(
      "usage",
      "Usage: what's actually being used",
      p("**Usage**, also under **Manage**, is in preview and still rolling out by region. It covers the last 28 days: active users launching canvas and model-driven apps, cloud flow runs and Copilot Studio agent sessions, with daily adoption and the top three apps, flows and agents. Each table can be sorted and leaves out deleted items. Microsoft says you need the Power Platform administrator role to see it. Put it next to Inventory to find things nobody uses any more, and to see which apps need a support plan because many people depend on them."),
      p("For health and failures rather than adoption, use **Monitor**, and for recommendations use **Actions**. See " + list(g("power-platform-admin-center-tour", "admin center tour"), g("power-platform-admin-actions-recommendations", "actions and recommendations")))
    ),
    section(
      "access",
      "Who can see it",
      p("Inventory uses Microsoft Entra roles, not Power Platform roles."),
      table(
        ["Role", "Sees"],
        ["Global administrator, Power Platform administrator, Dynamics 365 administrator, Global reader", "Everything"],
        ["AI administrator, AI reader", "Agents, agentic apps, agent flows, environments and environment groups only"]
      ),
      p("If a Conditional Access policy requires MFA for Azure Resource Manager, inventory might not load. Microsoft's fix is to include the Power Platform admin center application and **Microsoft Azure Management** in the MFA policy; the inventory page gives the application's client ID.")
    ),
    section(
      "gaps",
      "Known gaps",
      ul(
        "Classic chatbots aren't in the main inventory. Find them under **Manage** > **Copilot Studio** > **Classic chatbots**.",
        "For agents, **Modified on** and **Last modified by** show a dash.",
        "Model-driven apps have no **Owner** column, and only published apps are listed.",
        "A flow's **Owner** is the person who created it and doesn't change when ownership changes.",
        "Microsoft 365 Copilot workflow agent flows don't have environment information.",
        "The **Connectors** column isn't available in GCC, GCC High or DoD. Inventory isn't available in 21Vianet or air-gapped clouds."
      ),
      note("Data export (preview) stopped exporting inventory data after December 1, 2026. Usage and environment exports carry on for now. Move inventory reporting to the inventory API.")
    ),
    section(
      "automate",
      "Query the inventory from code",
      table(
        ["Option", "Good for"],
        ["Power Platform inventory API", "Your own reports and scripts"],
        ["Power Platform for Admins V2 connector, **Query Power Platform resources** action", "Scheduled admin flows, such as a weekly list of new agents"],
        ["`pac resource-query query-resources`", "Quick queries from a terminal (preview)"],
        ["Azure Resource Graph", "KQL queries alongside your Azure resources. Microsoft publishes sample queries"]
      ),
      note("The Query Power Platform resources action supports only delegated user sign-in. Microsoft says service principals and managed identities get 403 Forbidden, so run those flows with an admin's connection."),
      p("If you used the CoE Starter Kit for this, see " + g("power-platform-coe-starter-kit-vs-admin-center", "CoE Starter Kit vs admin center") + ". For a quick PowerShell export, see " + pt("export-power-platform-inventory-powershell", "export an inventory with PowerShell") + ".")
    )
  ],
  faqs: [
    { question: "How do I list every app and flow in my tenant?", answer: "In the Power Platform admin center, go to Manage > Inventory and select Download to export the whole list to CSV. You need a role such as Power Platform administrator or Global reader." },
    { question: "How quickly do new apps and flows appear in the inventory?", answer: "Microsoft says new and changed resources appear within about 15 minutes." },
    { question: "Why is the owner of a flow wrong in the inventory?", answer: "The Owner column for flows shows the person who created the flow and doesn't update when ownership changes." },
    { question: "Can a service principal call the inventory query action?", answer: "No. Microsoft says the Query Power Platform resources action supports only delegated user authentication; service principals and managed identities get 403 Forbidden." },
    { question: "Does Inventory replace the CoE Starter Kit?", answer: "For inventory, mostly yes. Microsoft no longer maintains the CoE Starter Kit and points admins to Inventory, Usage, Monitor and Actions in the admin center." }
  ],
  relatedTools: [],
  relatedPatterns: ["export-power-platform-inventory-powershell", "find-orphaned-apps-and-flows-powershell", "reassign-apps-flows-when-maker-leaves", "dlp-policy-connector-groups"],
  relatedLinks: [
    { href: "/guides/power-platform-admin-center-tour", label: "Power Platform admin center tour" },
    { href: "/guides/power-platform-coe-starter-kit-vs-admin-center", label: "CoE Starter Kit vs admin center" },
    { href: "/guides/power-platform-admin-powershell-cli-api", label: "Admin PowerShell, CLI and API" }
  ],
  sources: [
    learnDoc("power-platform/admin/power-platform-inventory", "Power Platform inventory"),
    learnDoc("power-platform/admin/inventory-api", "Power Platform inventory API"),
    learnDoc("power-platform/admin/inventory-sample-queries", "Inventory sample queries"),
    learnDoc("power-platform/admin/usage", "Usage in the Power Platform admin center"),
    changesDoc
  ]
};

/* ------------------------------------------------------------------ */
/* 6. Hub: Admin and ALM guides by task                                */
/* ------------------------------------------------------------------ */

const adminAlmHub: Guide = {
  slug: "power-platform-admin-alm-guides-by-task",
  title: "Admin and ALM guides by task: every governance, deployment and error guide in one place",
  shortTitle: "Admin and ALM guides by task",
  description: "Every BuilderVault guide, pattern and error page for Power Platform admins and for moving work between environments, organised by task: environments, security and access, data policies, licensing and capacity, inventory and monitoring, solutions, deployment, source control and fixing import errors.",
  eyebrow: "Admin and governance",
  keywords: [
    "Power Platform admin guides",
    "Power Platform governance guide",
    "Power Platform ALM guide",
    "solution import errors",
    "Power Platform deployment guides",
    "Power Platform admin how to"
  ],
  published,
  updated,
  quickAnswer: "New to administering Power Platform? Start with the admin center tour and the admin learning path at /start/admin. Otherwise, find the task you're on below: environments, security and access, data policies, licensing and capacity, inventory and monitoring, solutions, deployment, source control and automation, product-specific ALM, or fixing an import or deployment error. Each section links the guide to read, the patterns to copy and the error pages for what goes wrong.",
  sections: [
    section(
      "start",
      "Start here",
      table(
        ["Read", "When"],
        [g("power-platform-admin-center-tour", "Power Platform admin center tour"), "You're new to the admin center"],
        [g("power-platform-whats-new-december-2026", "What's new: December 2026"), "Catching up on this month's changes"],
        [g("power-platform-retirements-deprecations-tracker", "Retirements tracker"), "Checking whether something you use is going away"],
        [g("power-platform-environments-data-policies", "Environments and data policies"), "The two governance basics, explained for makers"]
      ),
      p("Step by step: the [admin and ALM learning path](/start/admin).")
    ),
    section(
      "environments",
      "Plan and manage environments",
      table(
        ["Read", "When"],
        [g("power-platform-environment-types", "Environment types"), "Choosing production, sandbox, developer or trial"],
        [g("power-platform-managed-environments", "Managed Environments"), "Turning on sharing limits, usage insights and other controls"],
        [g("power-apps-managed-environment-license-requirement-2027", "Managed environment licence change"), "Planning for the 2027 licence requirement"],
        [g("power-platform-environment-groups-rules", "Environment groups and rules"), "Applying the same settings to many environments"],
        [g("power-platform-tenant-settings", "Tenant settings"), "Controlling who can create environments and more"],
        [g("dataverse-for-teams-vs-dataverse-upgrade", "Dataverse for Teams vs Dataverse"), "Moving off Dataverse for Teams environments"]
      ),
      p("Patterns: " + list(pt("power-platform-environment-strategy", "environment strategy"), pt("default-environment-governance-routing", "default environment and routing"), pt("developer-environments-per-maker-branching", "developer environment per maker"), pt("environment-request-provisioning-flow", "provision environments from a request"), pt("environment-backup-restore-copy", "back up, restore and copy"), pt("managed-environments-sharing-limits-weekly-digest", "Managed Environments and sharing limits")))
    ),
    section(
      "security",
      "Security, identity and access",
      table(
        ["Read", "When"],
        [g("power-platform-security-features-admin", "Security features for admins"), "Reviewing what's available to protect the tenant"],
        [g("power-platform-guest-users-b2b", "Guest (B2B) users"), "Sharing apps, flows and agents with people outside your tenant"],
        [g("dataverse-application-users-service-principals", "Application users"), "Integrations and deployments that shouldn't run as a person"],
        [g("share-model-driven-app-security-roles", "Share a model-driven app"), "Giving people security roles for an app"],
        [g("hand-over-power-automate-flows-when-someone-leaves", "Hand over flows"), "Someone who owns flows is leaving"]
      ),
      p("Patterns: " + list(pt("power-platform-admin-roles-least-privilege", "admin roles with least privilege"), pt("environment-security-group-restrict-access", "restrict an environment with a security group"), pt("tenant-isolation-cross-tenant-connections", "tenant isolation"), pt("service-principal-application-user-deployments", "service principal for deployments"), pt("power-platform-activity-audit-logs-purview", "activity in the Purview audit log"))),
      p("Errors: " + list(e("access-blocked-by-conditional-access-policies-power-automate", "blocked by Conditional Access"), e("approval-user-not-member-of-environment-security-group", "user not in the environment security group"), e("principal-user-is-missing-privilege-dataverse", "principal user is missing privilege")))
    ),
    section(
      "policies",
      "Data policies and agent governance",
      table(
        ["Read", "When"],
        [g("power-platform-data-policies-admin", "Designing data policies"), "Grouping connectors into business, non-business and blocked"],
        [g("copilot-studio-agent-governance-data-policies", "Agent governance"), "Controlling what Copilot Studio agents can connect to"],
        [g("power-platform-admin-actions-recommendations", "Actions and recommendations"), "Working through the admin center's findings"]
      ),
      p("Patterns: " + list(pt("dlp-policy-connector-groups", "connector groups"), pt("dlp-connector-endpoint-filtering-action-control", "endpoint filtering and action control"), pt("dlp-policy-audit-export-powershell", "export and audit policies"))),
      p("Errors: " + list(e("app-not-compliant-data-loss-prevention-policies", "app not compliant with DLP"), e("datalosspreventionviolation-requires-users-to-sign-in-copilot-studio", "agent DLP violation: sign-in required")))
    ),
    section(
      "licensing",
      "Licensing, capacity and limits",
      table(
        ["Read", "When"],
        [g("power-platform-licensing-for-makers", "Licensing for makers"), "Explaining licences to makers"],
        [g("power-apps-licensing-premium-per-app", "Power Apps licensing"), "Premium and per-app plans"],
        [g("power-automate-licensing-premium-process", "Power Automate licensing"), "Premium and process plans"],
        [g("copilot-studio-licensing-copilot-credits", "Copilot Studio licensing and credits"), "Agents and Copilot Credits"],
        [g("ai-builder-credits-copilot-credits", "AI Builder credits and Copilot Credits"), "AI Builder consumption"],
        [g("power-platform-pay-as-you-go", "Pay-as-you-go"), "Billing environments to Azure"],
        [g("dataverse-capacity-storage-overage", "Dataverse storage capacity"), "Storage is running out"],
        [g("power-platform-request-limits", "Request limits"), "Throttling and API allocations"]
      ),
      p("Patterns: " + list(pt("dataverse-storage-capacity-reduce", "reduce Dataverse storage"), pt("power-platform-request-limits-monitor", "monitor request limits"))),
      p("Errors: " + list(e("insufficientmcscredits-environment-does-not-have-sufficient-copilot-credits", "not enough Copilot Credits"), e("ai-builder-credits-consumed-quota-exceeded", "AI Builder credits consumed"), e("429-rate-limit-exceeded-power-automate", "429 rate limit exceeded")))
    ),
    section(
      "inventory",
      "Inventory, monitoring and automation",
      table(
        ["Read", "When"],
        [g("power-platform-inventory-usage-admin-center", "Inventory and usage"), "Finding every app, flow and agent and who owns it"],
        [g("power-platform-coe-starter-kit-vs-admin-center", "CoE Starter Kit vs admin center"), "Replacing CoE Starter Kit reports"],
        [g("power-platform-admin-powershell-cli-api", "Admin PowerShell, CLI and API"), "Scripting admin work"],
        [g("on-premises-data-gateway-admin", "On-premises data gateway admin"), "Managing gateways and their users"]
      ),
      p("Patterns: " + list(pt("export-power-platform-inventory-powershell", "export an inventory with PowerShell"), pt("find-orphaned-apps-and-flows-powershell", "find orphaned apps and flows"), pt("reassign-apps-flows-when-maker-leaves", "reassign when a maker leaves"), pt("quarantine-canvas-app-powershell", "quarantine a canvas app"), pt("welcome-email-new-makers-admin-connector", "welcome new makers")))
    ),
    section(
      "solutions",
      "Package work in solutions",
      table(
        ["Read", "When"],
        [g("power-platform-solutions-explained", "Solutions explained"), "Starting with solutions"],
        [g("power-platform-managed-vs-unmanaged-solutions", "Managed vs unmanaged solutions"), "Choosing what to deploy"],
        [g("dataverse-solution-layers", "Solution layers"), "A change in production isn't showing"],
        [g("power-platform-connection-references-environment-variables", "Connection references and environment variables"), "Making a solution work in every environment"],
        [g("power-automate-solution-aware-cloud-flows", "Solution-aware cloud flows"), "Moving flows into solutions"],
        [g("power-platform-catalog-publish-install-reusable-components", "The Power Platform catalog"), "Sharing reusable solutions across the organisation"]
      ),
      p("Patterns: " + list(pt("solution-publisher-prefix-naming-standard", "publisher and prefix"), pt("solution-segmentation-base-and-app-solutions", "layered solutions"), pt("solution-version-numbering-scheme", "version numbering"), pt("solution-upgrade-update-patch-difference", "upgrade, update or patch"), pt("managed-properties-lock-solution-components", "managed properties"), pt("connection-references-for-solution-flows", "connection references for flows"), pt("dataverse-environment-variables-canvas-apps-flows", "environment variables in apps and flows"), pt("environment-variable-secrets-azure-key-vault", "Key Vault secrets"), pt("configuration-migration-tool-reference-data", "move reference data")))
    ),
    section(
      "deploy",
      "Deploy between environments",
      table(
        ["Read", "When"],
        [g("power-platform-pipelines-guide", "Power Platform pipelines"), "Deploying from inside Power Platform"],
        [g("power-platform-pac-cli-commands-for-makers", "PAC CLI commands for makers"), "Exporting, importing and checking from a terminal"]
      ),
      p("Patterns: " + list(pt("power-platform-pipelines-dev-test-prod", "pipelines for dev, test and production"), pt("power-platform-pipelines-approval-pre-deployment", "approval before production"), pt("export-import-managed-solution-pac-cli", "export and import with the CLI"), pt("deployment-settings-file-pac-cli", "deployment settings file"), pt("pac-cli-auth-profiles-multiple-environments", "PAC CLI profiles"), pt("github-actions-power-platform-deploy", "GitHub Actions"), pt("azure-devops-pipeline-power-platform-build-tools", "Azure DevOps"), pt("solution-checker-quality-gate-pac-cli", "solution checker gate"), pt("turn-on-flows-after-solution-import", "turn flows on after import"), pt("post-deployment-smoke-test-flow", "smoke test after deployment"), pt("production-hotfix-process-managed-solutions", "production hotfixes"))),
      p("Use the free [deployment settings generator](/tools/deployment-settings-generator) and the [solution layering checklist](/tools/solution-layering-checklist-generator).")
    ),
    section(
      "source",
      "Source control and testing",
      table(
        ["Read", "When"],
        [g("dataverse-git-integration", "Dataverse Git integration"), "Connecting a solution to a Git repository"],
        [g("power-apps-playwright-testing-test-engine-replacement", "Test with Playwright"), "Automated tests now that Test Engine is deprecated"]
      ),
      p("Patterns: " + list(pt("unpack-solution-source-control-git", "solution under Git"), pt("canvas-app-source-code-review-pac-canvas", "canvas app source review"), pt("canvas-app-automated-tests-test-studio", "Test Studio tests")))
    ),
    section(
      "product-alm",
      "ALM for each product",
      table(
        ["Read", "When"],
        [g("copilot-studio-agent-alm-solutions", "Copilot Studio agents in solutions"), "Moving agents between environments"],
        [g("power-pages-alm-solutions-pipelines", "Power Pages ALM"), "Moving sites between environments"],
        [g("power-apps-code-apps-connect-data-alm", "Code apps: data and deployment"), "Shipping a code app"],
        [g("power-automate-desktop-alm-version-control", "Desktop flow ALM and versions"), "Moving desktop flows"]
      ),
      p("Pattern: " + pt("power-pages-pac-cli-download-upload-source-control", "Power Pages site in source control") + ".")
    ),
    section(
      "errors",
      "Fix an import or deployment error",
      table(
        ["Message starts with", "Page"],
        ["Import failed due to missing dependencies", e("import-failed-due-to-missing-dependencies", "missing dependencies")],
        ["The solution is already installed on this system as a managed solution", e("solution-already-installed-as-managed-solution-unmanaged-mode", "already installed as managed")],
        ["Holding solution ... exists", e("holding-solution-upgrade-exists-cannot-update-solution", "holding solution exists")],
        ["Solution cannot be deleted due to dependencies", e("solution-cannot-be-deleted-due-to-dependencies", "cannot be deleted")],
        ["Failed deleting solution. Solution dependencies exist", e("failed-deleting-solution-dependencies-exist-cannot-uninstall", "circular dependencies")],
        ["Cannot start the requested operation ... another [Import] running", e("cannot-start-the-requested-operation-another-import-running", "another import running")],
        ["Solution is blocked from importing due to critical violations", e("solution-blocked-from-importing-due-to-critical-violations", "solution checker enforcement")],
        ["User is not authorized to read secrets", e("user-is-not-authorized-to-read-secrets-environment-variable-key-vault", "Key Vault environment variable")],
        ["Principal user ... Setup/Stub unlicensed user", e("solution-import-missing-privilege-unlicensed-administrative-access-mode", "unlicensed user missing privilege")],
        ["The flows in the solution are turned off after the import", e("flows-not-turned-on-after-solution-import-connection-references", "flows turned off")],
        ["Plug-in assembly does not contain the required types", e("plug-in-assembly-does-not-contain-the-required-types-8004418b", "8004418b")],
        ["The import file is too large to upload", e("the-import-file-is-too-large-to-upload-80040375", "80040375")],
        ["The solution file is invalid", e("the-solution-file-is-invalid-80048060", "80048060")],
        ["There was an error calculating dependencies", e("there-was-an-error-calculating-dependencies-8004f036-solution-import", "8004F036")],
        ["Patch version ... is invalid for parent version", e("solution-patch-import-error-80048539-8004f042-patch-version", "patch version")]
      ),
      p("More import errors: " + list(e("entitykey-with-selected-attributes-already-exists-solution-import", "entitykey already exists"), e("full-formxml-is-expected-to-create-a-form-solution-import", "full formXml is expected"), e("primaryname-attribute-not-found-for-entity-solution-import", "PrimaryName attribute not found"), e("error-code-80040203-invalid-argument-solution-import-bpf", "80040203"), e("exceeds-maximum-allowable-table-row-size-8060-bytes-solution-import", "row size 8060 bytes"), e("solution-exported-from-environment-with-more-components-schema-type", "schema type mismatch"), e("solution-import-failed-attribute-is-a-boolean-but-a-picklist-type-was-specified", "Boolean but Picklist"), e("ai-builder-models-fail-to-import-new-environment-error-state", "AI models in error state after import"))),
      p("Pipelines: " + list(e("pipelines-stuck-currently-deploying-version", "stuck on Currently deploying version"), e("resource-not-found-for-the-segment-deploymentstageruns-pipelines", "deploymentstageruns not found"))),
      p("Pattern: " + pt("solution-missing-dependencies-fix", "fix missing dependency errors") + ". For any other message, use the [error library](/errors) or the free [error finder](/tools/error-message-finder).")
    )
  ],
  faqs: [
    { question: "Where should a new Power Platform admin start?", answer: "Read the admin center tour, then follow the admin and ALM learning path at /start/admin. It covers environments, data policies, security and deployment in order." },
    { question: "What's the simplest way to move a solution from development to production?", answer: "Power Platform pipelines, run from inside Power Platform. If you need scripts or Git, use the PAC CLI patterns or GitHub Actions and Azure DevOps." }
  ],
  relatedTools: ["deployment-settings-generator", "solution-layering-checklist-generator", "error-message-finder"],
  relatedPatterns: ["power-platform-environment-strategy", "dlp-policy-connector-groups", "power-platform-pipelines-dev-test-prod"],
  relatedLinks: [
    { href: "/start/admin", label: "Admin and ALM learning path" },
    { href: "/guides/power-apps-guides-by-task", label: "Power Apps guides by task" },
    { href: "/guides/power-automate-guides-by-task", label: "Power Automate guides by task" }
  ],
  sources: [
    learnDoc("power-platform/admin/admin-documentation", "Power Platform admin center"),
    learnDoc("power-platform/alm/overview-alm", "Overview of application lifecycle management with Microsoft Power Platform")
  ]
};

export const round50AdminGuides: Guide[] = [decemberGuide, catalogGuide, guestGuide, pacCliGuide, inventoryGuide, adminAlmHub];
