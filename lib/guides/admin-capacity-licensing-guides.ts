import { learnDoc, note, ol, p, section, table, ul, type Guide } from "./types";

// Capacity and licensing guides (batch 4, part 2).
// Checked on 2026-12-02 against Microsoft's Power Platform admin articles: Dataverse capacity-based storage details,
// environments overview, pay-as-you-go plan and meters, requests limits and allocations, about Power Apps per app
// plans, licensing requirements for managed environments, types of Power Automate licenses and the deep dive on
// specific licenses; and Copilot Studio's "Billing rates and management" and "Standard harness licensing"
// (both updated November 2026). Prices aren't quoted because they change and vary by agreement.

const published = "2026-12-02";
const eyebrow = "Admin and governance";
const adminDoc = (page: string, label: string) => learnDoc(`power-platform/admin/${page}`, label);

const makersLicensing = { href: "/guides/power-platform-licensing-for-makers", label: "Licensing for makers" };
const managedEnvGuide = { href: "/guides/power-platform-managed-environments", label: "Managed Environments" };

export const capacityStorageGuide: Guide = {
  slug: "dataverse-capacity-storage-overage",
  title: "Dataverse storage capacity: database, file and log, and what happens when you run out",
  shortTitle: "Dataverse storage capacity",
  description: "How Dataverse storage capacity works for admins: the database, file and log pools, what counts in each, where to see usage, borrowing between pools, the stages a tenant goes through when it's over capacity, and how to get back under.",
  eyebrow,
  keywords: ["Dataverse storage capacity", "Dataverse database file log capacity", "Dataverse storage overage", "Power Platform capacity add-ons", "administration mode storage", "reduce Dataverse storage"],
  published,
  updated: published,
  quickAnswer: "Dataverse capacity is split into database, file and log pools at tenant level, built from a tenant default plus amounts that come with each licence and any add-ons you buy. Files and images use file capacity; audit logs, plug-in trace logs and elastic tables use log; everything else uses database. Spare database capacity can cover log or file overuse, and spare log can cover file. If you're still over, environment create, copy and restore are blocked straight away, sandboxes go into administration mode after 30 days, and they're disabled after 90.",
  sections: [
    section(
      "pools",
      "The three pools",
      table(
        ["Pool", "What uses it"],
        ["Database", "Rows in almost every table"],
        ["File", "Attachments, notes' files, file and full-size image columns, web resources"],
        ["Log", "Audit history, plug-in trace logs, elastic tables"]
      ),
      p("See usage in the Power Platform admin center under **Licensing > Capacity add-ons**, on the **Summary** and **Dataverse** tabs. You need the tenant admin, Power Platform administrator or Dynamics 365 administrator role, unless a tenant setting lets environment admins see it too.")
    ),
    section(
      "where",
      "Where capacity comes from",
      ul(
        "A tenant default when you sign up.",
        "An amount for each qualifying user licence.",
        "Database, file and log capacity add-ons you buy.",
        "Pay-as-you-go environments, which bill usage over the included amount to Azure instead of using the tenant pool."
      ),
      p("The default environment has its own allowance of 3 GB database, 3 GB file and 1 GB log, and can't grow beyond 1 TB. Creating a production or sandbox environment needs at least 1 GB of free database capacity.")
    ),
    section(
      "over",
      "When you go over",
      p("Microsoft first lets pools borrow from each other: database capacity can cover log or file overuse, and log can cover file. File can't cover the others, and database overuse can't be covered at all. If any pool is still over after that, the tenant enters the overage lifecycle."),
      table(
        ["Stage", "When", "What happens"],
        ["Restricted", "As soon as effective use passes 100%", "Creating, copying, restoring, recovering and converting environments, and adding Dataverse to one, are blocked"],
        ["Administration mode", "Still over after 30 days", "Affected sandbox environments are limited to admins"],
        ["Disabled", "Still over after 90 days", "Sign-in to affected sandboxes is blocked for everyone; only data export and recovery remain"]
      ),
      note("Sandbox environments with pay-as-you-go turned on don't go through these stages. Admins get emails and banners when a pool has less than 15% left.")
    ),
    section(
      "reduce",
      "Get back under",
      ol(
        "Find the biggest environments and tables on the **Dataverse** tab and in each environment's capacity analytics.",
        "Delete or archive old data with bulk deletion jobs, and check the deleted-record retention settings.",
        "Trim audit retention and turn off plug-in trace logging where you don't need it.",
        "Move large files to SharePoint or Azure storage instead of note attachments.",
        "Delete unused sandbox and trial environments.",
        "Buy add-on capacity, or turn on pay-as-you-go for specific environments."
      ),
      p("The [reduce Dataverse storage pattern](/patterns/dataverse-storage-capacity-reduce) walks through the clean-up steps.")
    )
  ],
  faqs: [
    {
      question: "Is there a size limit on a Dataverse environment?",
      answer: "Not a technical one, apart from the default environment's 1 TB cap. The limits are what your licences and add-ons entitle you to."
    },
    {
      question: "Why can't I create a new environment?",
      answer: "Usually because the tenant is over capacity, which blocks creating, copying and restoring environments, or because there's less than 1 GB of free database capacity."
    },
    {
      question: "Where do audit logs count?",
      answer: "Against log capacity. If log runs out, spare database capacity can cover it."
    }
  ],
  relatedTools: [],
  relatedPatterns: ["dataverse-storage-capacity-reduce", "dataverse-auditing-enable-read-history", "environment-backup-restore-copy"],
  relatedLinks: [{ href: "/guides/power-platform-pay-as-you-go", label: "Pay-as-you-go" }, { href: "/guides/dataverse-elastic-tables-vs-standard-tables", label: "Elastic tables" }],
  sources: [
    adminDoc("capacity-storage", "Dataverse capacity-based storage details"),
    adminDoc("environments-overview", "Power Platform environments overview")
  ]
};

export const payAsYouGoGuide: Guide = {
  slug: "power-platform-pay-as-you-go",
  title: "Power Platform pay-as-you-go: billing plans, meters and when it's cheaper",
  shortTitle: "Pay-as-you-go",
  description: "How Power Platform pay-as-you-go works: linking environments to an Azure subscription with a billing plan, the meters for Power Apps, Power Automate, Dataverse, Power Pages and Copilot Studio, who is and isn't charged, and when it beats prepaid licences.",
  eyebrow,
  keywords: ["Power Platform pay-as-you-go", "Power Apps per app meter", "Power Automate pay as you go flow runs", "billing plan Azure subscription", "pay as you go vs licences", "Copilot Studio pay as you go"],
  published,
  updated: published,
  quickAnswer: "Pay-as-you-go links an environment to an Azure subscription through a billing plan. Then you pay only for use: each unique user who opens an app in a month, each premium flow run, Dataverse storage over the included amount, Power Pages active users and Copilot Credits. Users who already have the right licence aren't charged, and standard-connector flows are free. It suits apps used by many people occasionally; prepaid licences are usually cheaper for heavy daily users.",
  sections: [
    section(
      "how",
      "How it works",
      ol(
        "Create a **billing plan** in the Power Platform admin center (or from Power Apps or Power Automate), choosing the Azure subscription and resource group.",
        "Add environments to it. Each environment can be in one billing plan at a time.",
        "Usage in those environments is billed to Azure through meters, and shows in Azure Cost Management.",
        "Remove an environment from the plan at any time to stop billing."
      ),
      p("Different billing plans for different departments let each pay for its own environments.")
    ),
    section(
      "meters",
      "What each meter charges for",
      table(
        ["Meter", "Counts", "Not charged"],
        ["Power Apps per app", "Unique users who open each app at least once a month", "Users with Power Apps Premium; Microsoft 365 users on standard-connector apps"],
        ["Power Automate flow runs", "Premium cloud and desktop flow runs; unattended and hosted runs cost more than cloud or attended", "Standard-connector flows; runs covered by a user's Premium licence or a Process licence; designer tests and resubmits of failed runs"],
        ["Dataverse", "Database and file use over 1 GB (or the allocated amount) per environment, and log use", "Usage within the included amount"],
        ["Power Pages", "Unique authenticated users who sign in each month", ""],
        ["Copilot Studio", "Copilot Credits used by agents", "Some use by Microsoft 365 Copilot licensed users"]
      ),
      note("In a pay-as-you-go environment, per app passes assigned to it are ignored, and Process licences and the unattended RPA add-on can't be used. Prices are on Microsoft's Power Apps and Power Automate pricing pages.")
    ),
    section(
      "when",
      "When it's the right choice",
      table(
        ["Pay-as-you-go fits", "Prepaid licences fit"],
        ["Many users who open an app a few times a month", "People who use apps every day"],
        ["A new app whose adoption you can't predict", "A known, stable user base"],
        ["Departments that want costs on their own Azure bill", "A central licence budget"],
        ["Avoiding storage overage in specific environments", "Plenty of pooled tenant capacity"]
      ),
      p("Turn on Azure budgets and alerts on the subscription so a popular app doesn't surprise anyone.")
    )
  ],
  faqs: [
    {
      question: "Who is charged by the Power Apps pay-as-you-go meter?",
      answer: "Each unique user who opens an app in the environment during the month, once per app. Users with Power Apps Premium aren't counted, and Microsoft 365 users aren't counted for apps that only use standard connectors."
    },
    {
      question: "Can I use Process licences in a pay-as-you-go environment?",
      answer: "No. Process licences and the unattended RPA add-on can't be used in pay-as-you-go environments; unattended runs are charged by the flow run meter instead."
    },
    {
      question: "Does linking to Azure raise request limits?",
      answer: "No. The Power Platform requests meter isn't available yet, so linking an environment doesn't raise the request limits of the users and flows in it."
    }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [makersLicensing, { href: "/guides/power-apps-licensing-premium-per-app", label: "Power Apps licensing" }, { href: "/guides/dataverse-capacity-storage-overage", label: "Dataverse storage capacity" }],
  sources: [
    adminDoc("pay-as-you-go-overview", "Pay-as-you-go plan"),
    adminDoc("pay-as-you-go-meters", "Pay-as-you-go meters")
  ]
};

export const requestLimitsGuide: Guide = {
  slug: "power-platform-request-limits",
  title: "Power Platform request limits: per user, per flow and for service principals",
  shortTitle: "Request limits",
  description: "What counts as a Power Platform request, the daily limits for each licence, the pooled limit for application users and service principals, how Process licences and flow groups add capacity to a flow, and what happens when you go over.",
  eyebrow,
  keywords: ["Power Platform request limits", "40000 requests per day", "Power Automate daily action limit", "non-licensed user request limit", "Process license 250000 requests", "Power Platform requests add-on"],
  published,
  updated: published,
  quickAnswer: "Every connector call, Dataverse operation and flow action counts as a request. Users with Power Apps Premium, Power Automate Premium or most Dynamics 365 licences get 40,000 requests a day; per app, pay-as-you-go and Microsoft 365 users get 6,000. Application users and service principals share a tenant pool that starts at 25,000 a day for Power Apps and Power Automate. A Process licence gives one flow 250,000 a day, and up to 10 can be stacked. Over the limit, you may be throttled.",
  sections: [
    section(
      "what",
      "What counts as a request",
      ul(
        "Power Apps: every call to a connector or Dataverse.",
        "Power Automate: every action, including connector calls, HTTP actions, variables and Compose. Failed actions and retries count too.",
        "Dataverse: create, read, update, delete, assign and share, including internal ones.",
        "Copilot Studio: calls to Power Automate flows. Agent flows use Copilot Credits instead."
      )
    ),
    section(
      "user",
      "Limits per licence",
      table(
        ["Licence", "Requests per 24 hours"],
        ["Power Apps Premium, Power Automate Premium, Dynamics 365 Enterprise and Professional", "40,000 per user"],
        ["Power Apps per app, pay-as-you-go, Microsoft 365 with Power Platform, Dynamics 365 Team Member", "6,000 per user"],
        ["Power Automate Process (per flow)", "250,000 per licence on that flow"],
        ["Power Pages login", "200"]
      ),
      p("Limits from several licences add up for apps, but not for Power Automate cloud flows: a flow uses its owner's single best limit.")
    ),
    section(
      "pool",
      "Application users and service principals",
      table(
        ["Tenant has", "Pooled requests per 24 hours"],
        ["Power Apps or Power Automate licences", "25,000 base, no accrual per licence"],
        ["Dynamics 365 Enterprise or Professional", "500,000 base plus 5,000 per licence, up to 10,000,000"]
      ),
      p("A cloud flow owned by a service principal uses this pool unless it has a Process licence, belongs to a flow group with one, or has a designated licensed user.")
    ),
    section(
      "more",
      "Getting more for a busy flow",
      ul(
        "Assign a **Process licence** to the flow (it must be in a solution): 250,000 requests a day, stackable to 10.",
        "Or put up to 25 solution-aware flows in a **flow group** that shares one Process licence's 250,000. Add child flows too; they don't inherit capacity.",
        "The Power Platform requests add-on adds 50,000 a day for a user, but can't be assigned to a single flow.",
        "Reduce actions: filter in the trigger or query, avoid Apply to each over large arrays, and batch updates."
      ),
      note("Microsoft is rolling out enforcement of the official per-user limits for cloud flows under user licences in phases from April 2027. Check your highest-use flows in the admin center's capacity reports now.")
    )
  ],
  faqs: [
    {
      question: "Do failed actions count towards the request limit?",
      answer: "Yes. Successful and failed actions both count, and so do retries."
    },
    {
      question: "Do request limits add up if a user has two licences?",
      answer: "For apps and Dataverse, yes. For Power Automate cloud flows, no; the flow gets the highest single limit."
    },
    {
      question: "How do I give one flow more capacity?",
      answer: "Put it in a solution and assign it a Process licence, which gives it 250,000 requests a day. Stack up to 10 for more, or share one across up to 25 flows with a flow group."
    }
  ],
  relatedTools: ["trigger-condition-builder", "odata-filter-query-builder"],
  relatedPatterns: [],
  relatedLinks: [{ href: "/guides/power-automate-limits", label: "Power Automate limits" }, { href: "/guides/dataverse-application-users-service-principals", label: "Application users" }],
  sources: [adminDoc("api-request-limits-allocations", "Requests limits and allocations")]
};

export const powerAppsLicensingGuide: Guide = {
  slug: "power-apps-licensing-premium-per-app",
  title: "Power Apps licensing for admins: Premium, per app, pay-as-you-go and Microsoft 365",
  shortTitle: "Power Apps licensing",
  description: "The ways to license Power Apps users: Power Apps Premium per user, per app passes allocated to environments, the pay-as-you-go meter, rights included with Microsoft 365 and Dynamics 365, trials, and how to allocate per app passes and check who needs a licence.",
  eyebrow,
  keywords: ["Power Apps licensing", "Power Apps Premium", "Power Apps per app plan", "allocate per app passes", "Power Apps Microsoft 365 license", "Power Apps license report"],
  published,
  updated: published,
  quickAnswer: "Microsoft 365 users can run apps that only use standard connectors in unmanaged environments. Anything premium (Dataverse, premium or custom connectors, on-premises data) needs Power Apps Premium per user, a per app pass for that app in that environment, or the pay-as-you-go meter. Per app passes aren't assigned to users in Microsoft 365: you allocate them to an environment in the Power Platform admin center, and they're used when apps there are shared. In managed environments every user needs a premium licence or meter.",
  sections: [
    section(
      "options",
      "The options",
      table(
        ["Option", "Covers", "Assigned to"],
        ["Microsoft 365 (seeded)", "Canvas apps with standard connectors only", "Comes with the user's Microsoft 365 licence"],
        ["Power Apps Premium", "Any number of apps and Power Pages sites, with premium connectors and Dataverse", "A user"],
        ["Power Apps per app", "One app or one Power Pages site, in one environment", "An environment, as passes"],
        ["Pay-as-you-go meter", "Any app, per unique monthly user", "An environment linked to Azure"],
        ["Dynamics 365", "Apps that extend that Dynamics 365 app's data; some licences give full premium rights", "A user"],
        ["Trials", "Premium for a limited time", "A user"]
      )
    ),
    section(
      "perapp",
      "Using per app passes",
      ol(
        "Buy per app plans. They appear under **Billing > Your products** in Microsoft 365, not under licences.",
        "In the Power Platform admin center, go to **Licensing > Capacity add-ons**, select **Manage**, and allocate passes to each environment (test and production both need them).",
        "In Power Apps, open the app's **Settings** and turn **Per-app licensing** on. It's on by default for apps created after October 1, 2020 in environments with passes.",
        "Share the app. Unlicensed users consume a pass when they open it."
      ),
      note("One pass covers one user for one app in one environment. A user who needs three apps uses three passes, so Premium is usually cheaper past two apps. Since January 2026 per app isn't offered to new customers through some channels, so check before planning on it.")
    ),
    section(
      "check",
      "Check who needs a licence",
      ul(
        "**Licensing > Power Apps** in the admin center shows licence use, and its report **Users requiring licenses in Managed Environments** lists unlicensed users there.",
        "Users can request a licence from the app; requests show in the admin center under **Actions > Recommendations** and in Microsoft 365 under **Billing > Licenses > Requests**.",
        "Auto-claim policies in tenant settings can give licences automatically when users need them."
      )
    )
  ],
  faqs: [
    {
      question: "Why don't per app plans show in the Microsoft 365 admin center licence list?",
      answer: "Per app plans aren't assigned to users. You allocate them to environments in the Power Platform admin center, and they're consumed when users open shared apps there."
    },
    {
      question: "Does a SharePoint-only app need a Power Apps licence?",
      answer: "Not in a normal environment: Microsoft 365 covers apps with standard connectors. In a managed environment it does, because every user there needs a premium licence."
    },
    {
      question: "Per app or Premium?",
      answer: "Per app suits people who use one or two apps. Once someone uses more, Premium per user usually costs less and is simpler to manage."
    }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [makersLicensing, { href: "/guides/power-apps-managed-environment-license-requirement-2027", label: "Managed environment licence requirement" }, { href: "/guides/power-platform-pay-as-you-go", label: "Pay-as-you-go" }],
  sources: [
    adminDoc("about-powerapps-perapp", "About Power Apps per app plans"),
    adminDoc("managed-environment-licensing", "Licensing requirements for managed environments"),
    adminDoc("pay-as-you-go-meters", "Pay-as-you-go meters")
  ]
};

export const managedEnvLicenceGuide: Guide = {
  slug: "power-apps-managed-environment-license-requirement-2027",
  title: "\"This app requires a valid Power Apps license\": the managed environment licence change",
  shortTitle: "Managed environment licence change",
  description: "Why users see \"This app requires a valid Power Apps license\" in managed environments, the notification stages, what changes in February 2027, which licences count, and how admins find and fix affected users before they're blocked.",
  eyebrow,
  keywords: ["This app requires a valid Power Apps license", "managed environment license February 2027", "managed environments licensing compliance", "Users requiring licenses in Managed Environments", "Power Apps license notification"],
  published,
  updated: published,
  quickAnswer: "Users without a premium licence who open apps in a managed environment now see \"This app requires a valid Power Apps license. Request a license from your admin.\" The notice goes from informational to warning to error a week apart. From February 2027, those users can't open apps in managed environments at all until they're licensed. Admins should run the Users requiring licenses in Managed Environments report now and either license those users or take the environment out of managed mode.",
  sections: [
    section(
      "what",
      "What's happening",
      p("Every active user in a managed environment has always needed a premium licence. Microsoft is now enforcing it. Admin notices started in March 2026, in-app notices for users in June 2026, and blocking starts in February 2027. It affects every app in the environment, including simple SharePoint apps."),
      table(
        ["Stage", "Message", "Then"],
        ["Informational", "This app requires a valid Power Apps license. Request a license from your admin.", "After 7 days"],
        ["Warning", "Same message, as a warning", "After 7 days"],
        ["Error", "Action required: This app requires a valid Power Apps license. Request a license from your admin for continued access.", "Blocked from February 2027"]
      )
    ),
    section(
      "counts",
      "What counts as a licence",
      ul(
        "Power Apps Premium or Power Automate Premium (either covers both apps and flows).",
        "A Dynamics 365 Enterprise licence with premium Power Apps rights, such as Sales Enterprise or Customer Service Enterprise.",
        "Per app passes allocated to the environment, or the per-app pay-as-you-go meter (apps only; flows need their own cover).",
        "Trials count while they last."
      ),
      p("Microsoft 365 licences don't count, and the Developer Plan doesn't include managed environment use.")
    ),
    section(
      "fix",
      "What admins should do",
      ol(
        "In the Power Platform admin center, go to **Licensing > Power Apps**, select **Download report**, and choose **Users requiring licenses in Managed Environments** for the latest month.",
        "For each environment, decide: license the users, allocate per app passes, link it to pay-as-you-go, or turn off Managed Environments if you don't need its features.",
        "Handle licence requests under **Actions > Recommendations**, or in Microsoft 365 under **Billing > Licenses > Requests**.",
        "Consider auto-claim policies so users get a licence when they first need one."
      ),
      note("Users who get a licence but haven't opened an app since keep showing in the report until they do.")
    )
  ],
  faqs: [
    {
      question: "Will apps be deleted in February 2027?",
      answer: "No. Apps stay in the environment. Unlicensed users can't open them until a licence is detected, then access comes back."
    },
    {
      question: "Does this affect environments that aren't managed?",
      answer: "No. Only environments with Managed Environments turned on are in scope."
    },
    {
      question: "My users only use a SharePoint list app. Are they affected?",
      answer: "Yes, if the app is in a managed environment. The rule applies to all active use there, not only premium apps."
    }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [managedEnvGuide, { href: "/guides/power-apps-licensing-premium-per-app", label: "Power Apps licensing" }],
  sources: [adminDoc("managed-environment-licensing", "Licensing requirements for managed environments")]
};

export const powerAutomateLicensingGuide: Guide = {
  slug: "power-automate-licensing-premium-process",
  title: "Power Automate licensing: Free, Premium, Process and Hosted Process explained",
  shortTitle: "Power Automate licensing",
  description: "The Power Automate licences and what each covers: rights included with Microsoft 365, Free, Premium per user, Process for flows and unattended bots, Hosted Process for hosted RPA, trials, and which licence applies to automated vs instant flows.",
  eyebrow,
  keywords: ["Power Automate licensing", "Power Automate Premium", "Power Automate Process license", "Hosted Process license", "unattended RPA license", "Power Automate per flow"],
  published,
  updated: published,
  quickAnswer: "Microsoft 365 users can build and run cloud flows with standard connectors. Power Automate Premium, per user, adds premium and custom connectors, attended desktop flows from the cloud, process mining and managed environment use. Power Automate Process is a capacity licence assigned to a cloud flow (premium for everyone who uses it, 250,000 requests a day) or to a machine as an unattended bot. Hosted Process covers Microsoft-hosted machines and hosted machine groups.",
  sections: [
    section(
      "types",
      "The licences",
      table(
        ["Licence", "Type", "What it covers"],
        ["Microsoft 365, Dynamics 365, Power Apps (seeded)", "User", "Cloud flows with standard connectors; premium only in context of the app that grants it"],
        ["Free", "User", "Cloud flows you don't share, and desktop flows on your own PC"],
        ["Premium", "User", "Premium and custom connectors, attended RPA from the cloud, process mining, AI Builder credits, managed environments; 40,000 requests a day"],
        ["Process", "Capacity", "One cloud flow (premium for all users) or one unattended bot on a machine; 250,000 requests a day"],
        ["Hosted Process", "Capacity", "One hosted machine or one bot in a hosted machine group"],
        ["Trial", "User", "Premium for 90 days, self-service; admin trials last 30 days"]
      )
    ),
    section(
      "whose",
      "Whose licence a flow uses",
      ul(
        "Automated and scheduled flows use the **flow owner's** licence.",
        "Instant flows and flows started from Power Apps use the **person running it**.",
        "A flow with a Process licence is covered for everyone, whoever owns or runs it. It must be in a solution.",
        "Flows triggered from a Power App can use the app's licence when they're associated with it."
      )
    ),
    section(
      "process",
      "When to buy Process",
      ul(
        "Unattended desktop flows: each bot on a machine is one Process licence, running one flow at a time.",
        "A business-critical flow that many unlicensed people trigger.",
        "A flow owned by a service principal that needs more than the pooled request limit.",
        "A flow that needs more than 40,000 actions a day."
      ),
      note("The unattended RPA add-on was replaced by Process and now works the same way. Process licences can't be used in pay-as-you-go environments. Registering a machine for unattended runs still needs a Premium user.")
    )
  ],
  faqs: [
    {
      question: "Do I need Power Automate Premium for a flow that uses SharePoint and Outlook?",
      answer: "No. Standard connectors are covered by Microsoft 365. Premium is needed for premium or custom connectors, desktop flows run from the cloud, and flows in managed environments."
    },
    {
      question: "What's the difference between Process and Premium?",
      answer: "Premium is for a person and covers everything they build and run. Process is for one flow or one bot, whoever uses it, and gives it a much higher request limit."
    },
    {
      question: "Which licence does a scheduled flow use?",
      answer: "The flow owner's. Instant and Power Apps-triggered flows use the licence of the person who runs them."
    }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [makersLicensing, { href: "/guides/power-automate-desktop-unattended-runs", label: "Unattended desktop flows" }, { href: "/guides/power-platform-request-limits", label: "Request limits" }],
  sources: [
    adminDoc("power-automate-licensing/types", "Types of Power Automate licenses"),
    adminDoc("power-automate-licensing/deep-dive-on-specific-license", "Deep dive on specific licenses")
  ]
};

export const copilotCreditsGuide: Guide = {
  slug: "copilot-studio-licensing-copilot-credits",
  title: "Copilot Studio licensing: Copilot Credits, billing rates and overage",
  shortTitle: "Copilot Studio licensing and credits",
  description: "How Copilot Studio is paid for: Copilot Credits (formerly messages), prepaid packs, pay-as-you-go and prepurchase, how many credits each feature uses, what Microsoft 365 Copilot users get at no charge, what happens at 125% of capacity, and where admins watch consumption.",
  eyebrow,
  keywords: ["Copilot Studio licensing", "Copilot Credits", "Copilot Studio billing rates", "Copilot Studio messages", "Copilot Studio capacity exceeded", "agent flow Copilot Credits"],
  published,
  updated: published,
  quickAnswer: "Copilot Studio agents use Copilot Credits, which replaced messages in September 2025. Buy them as prepaid monthly packs, pay-as-you-go through Azure, or a one-year prepurchase. A classic answer costs 1 credit, a generative answer 2, an agent action 5, tenant graph grounding 10, and agent flows 13 per 100 actions. Microsoft 365 Copilot users chatting with agents in Copilot Chat, Teams or SharePoint aren't charged for most of that. Unused credits don't roll over, and agents are blocked at 125% of prepaid capacity unless pay-as-you-go covers the overage.",
  sections: [
    section(
      "buy",
      "Ways to pay",
      table(
        ["Option", "How it works"],
        ["Prepaid Copilot Credit packs", "A monthly tenant allowance bought in the Microsoft 365 admin center, pooled and allocated to environments"],
        ["Pay-as-you-go", "Environments linked to Azure through a billing plan; pay at month end for credits used"],
        ["Prepurchase plan", "A one-year prepaid pool of commit units, bought in Azure, usable across eligible Microsoft products"],
        ["Microsoft 365 Copilot licence", "Users can use agents in Microsoft 365 with most features at no charge"]
      ),
      p("Makers need a Copilot Studio user licence, which is free but needs a prepaid pack in the tenant first. Trial users can build and test but not publish.")
    ),
    section(
      "rates",
      "What uses credits",
      table(
        ["Feature", "Copilot Credits"],
        ["Classic answer (authored topic response)", "1"],
        ["Generative answer", "2"],
        ["Agent action (including triggers, deep reasoning, topic transitions)", "5"],
        ["Tenant graph grounding", "10"],
        ["Agent flow actions", "13 per 100 actions"],
        ["Basic AI tools", "1 per 10 responses"],
        ["Standard AI tools", "15 per 10 responses"],
        ["Content processing", "8 per page"],
        ["Voice", "10 to 75 per minute, depending on the voice type"]
      ),
      p("Charges add up: a generative answer grounded in tenant graph data is 12 credits. Microsoft's agent usage estimator helps forecast.")
    ),
    section(
      "m365",
      "What Microsoft 365 Copilot users get",
      ul(
        "Classic answers, generative answers and tenant graph grounding are free when the agent runs as a signed-in Microsoft 365 Copilot user in Copilot Chat, Teams or SharePoint.",
        "Agent flows are free only when started by \"When an agent calls the flow\" during that user's conversation. Autonomous and event-triggered runs are charged.",
        "Computer-using agents and AI tools inside agent flows are still charged.",
        "Fair-use limits apply."
      )
    ),
    section(
      "overage",
      "When you run out",
      ul(
        "Credits are enforced monthly and unused ones don't carry over.",
        "At 125% of prepaid capacity, agents in the environment are blocked, including conversations in progress: \"This agent is currently unavailable. It has reached its usage limit.\"",
        "Agent flows are handled separately: new runs are blocked, running ones finish, and it resets when credits renew.",
        "With pay-as-you-go set up, agents keep running and the extra is billed to Azure.",
        "Admins get an email and an admin center notice. Reallocate, buy more, or add pay-as-you-go."
      ),
      p("Watch consumption in the Power Platform admin center under **Licensing > Copilot Studio**, where you can also set monthly limits per agent and reallocate credits between environments.")
    )
  ],
  faqs: [
    {
      question: "What replaced Copilot Studio messages?",
      answer: "Copilot Credits, from September 1, 2025. The quantity per pack and the pay-as-you-go rate didn't change."
    },
    {
      question: "Do Power Automate cloud flows called by an agent use Copilot Credits?",
      answer: "Regular Power Automate cloud flows use Power Automate licensing and request limits. Agent flows, built in Copilot Studio, use Copilot Credits."
    },
    {
      question: "Do unused Copilot Credits roll over?",
      answer: "No. Prepaid capacity is monthly, and unused credits don't carry over to the next month."
    }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [{ href: "/guides/copilot-studio-analytics-measure-agent", label: "Copilot Studio analytics" }, { href: "/guides/power-platform-pay-as-you-go", label: "Pay-as-you-go" }, makersLicensing],
  sources: [
    learnDoc("microsoft-copilot-studio/requirements-messages-management", "Billing rates and management"),
    learnDoc("microsoft-copilot-studio/billing-licensing", "Copilot Studio licensing"),
    adminDoc("pay-as-you-go-meters", "Pay-as-you-go meters")
  ]
};

export const adminCapacityLicensingGuides: Guide[] = [
  capacityStorageGuide,
  payAsYouGoGuide,
  requestLimitsGuide,
  powerAppsLicensingGuide,
  managedEnvLicenceGuide,
  powerAutomateLicensingGuide,
  copilotCreditsGuide
];
