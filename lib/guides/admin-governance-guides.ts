import { code, learnDoc, note, ol, p, section, table, ul, type Guide } from "./types";

// Admin and governance guides (batch 4, part 1).
// Checked on 2026-12-02 against Microsoft's Power Platform admin articles: managed environments overview, enable,
// licensing, limit sharing and solution checker enforcement; environment groups and their rules; environments
// overview; environment routing; "Important changes coming" (unmanaged developer environments); data policies and
// connector classification; tenant settings; security overview, IP firewall and customer-managed key; CoE Starter
// Kit transition and overview; PowerShell support; on-premises data gateway management; application users; Actions
// (formerly Advisor); and control user access with security groups.

const published = "2026-12-02";
const eyebrow = "Admin and governance";
const adminDoc = (page: string, label: string) => learnDoc(`power-platform/admin/${page}`, label);

const adminTour = { href: "/guides/power-platform-admin-center-tour", label: "Tour of the Power Platform admin center" };
const adminPath = { href: "/start/admin", label: "Admin learning path" };

export const managedEnvironmentsGuide: Guide = {
  slug: "power-platform-managed-environments",
  title: "Managed Environments in Power Platform: what you get and what it costs",
  shortTitle: "Managed Environments",
  description: "What turning on Managed Environments does, the features it unlocks (sharing limits, usage insights, solution checker enforcement, IP firewall, environment groups and more), the licence every user then needs, and how to turn it on safely.",
  eyebrow,
  keywords: ["Managed Environments", "Power Platform managed environment", "enable managed environment", "managed environment licensing", "limit sharing Power Apps", "solution checker enforcement"],
  published,
  updated: published,
  quickAnswer: "Managed Environments is a switch on an environment that unlocks premium governance features: limits on sharing, weekly usage insights, solution checker enforcement on import, maker welcome content, IP firewall, customer-managed keys, environment groups and more. In return, every user running apps or flows there needs a premium licence (Power Apps Premium, Power Automate Premium, or a qualifying Dynamics 365 licence), or the environment needs per app or pay-as-you-go cover. From February 2027, unlicensed users can't open apps in managed environments.",
  sections: [
    section(
      "features",
      "What it unlocks",
      table(
        ["Feature", "What it does"],
        ["Limit sharing", "Stop canvas apps being shared with security groups, cap how many people, turn off flow sharing, and control agent sharing"],
        ["Usage insights", "A weekly digest email of top and inactive apps, flows and agents"],
        ["Solution checker enforcement", "Warn or block when an imported solution has critical issues"],
        ["Maker welcome content", "Your own getting-started message when makers open Power Apps"],
        ["Environment groups and rules", "Apply settings to many environments at once"],
        ["Environment routing", "Send makers to their own developer environment instead of the default one"],
        ["IP firewall and IP cookie binding", "Only allow Dataverse access from your networks"],
        ["Customer-managed key, Lockbox, extended backup", "Enterprise data protection controls"],
        ["Data policies for desktop flows", "Govern desktop flow action groups"]
      )
    ),
    section(
      "licence",
      "The licence rule",
      p("Managed Environments is included with standalone Power Apps, Power Automate, Copilot Studio, Power Pages and Dynamics 365 licences. The catch is that **every active user** in a managed environment needs one:"),
      ul(
        "Running an app: Power Apps Premium, Power Automate Premium, or a Dynamics 365 Enterprise licence with premium Power Apps rights. Either Premium licence also covers running flows there.",
        "Or the environment is covered by capacity: Power Apps per app passes, or the per-app pay-as-you-go meter (which covers apps only, not flows).",
        "Microsoft 365 licences alone don't count, even for apps that only use SharePoint.",
        "The Developer Plan doesn't include Managed Environments for running assets."
      ),
      note("This isn't a new rule, but Microsoft now enforces it. Users without a licence see in-app notices that escalate weekly, and from February 2027 they can't open apps in managed environments. See [the managed environment licence requirement](/guides/power-apps-managed-environment-license-requirement-2027).")
    ),
    section(
      "enable",
      "Turn it on",
      ol(
        "Check who uses the environment and that they're licensed. Use the **Users requiring licenses in Managed Environments** report under **Licensing > Power Apps** in the admin center.",
        "In the Power Platform admin center, go to **Manage > Environments**, select **...** next to the environment and choose **Enable Managed Environments**.",
        "Pick your settings: sharing limits, usage insights recipients, solution checker level, welcome content.",
        "Select **Enable**. Change settings later with **Edit Managed Environments**."
      ),
      p("You need the Power Platform Administrator or Dynamics 365 Administrator role. Environment Admins can't change it. Production, sandbox and trial environments need Dataverse first."),
      code("Set-AdminPowerAppEnvironmentGovernanceConfiguration -EnvironmentName <EnvironmentId> `\n  -UpdatedGovernanceConfiguration ([pscustomobject]@{ protectionLevel = \"Standard\"; settings = [pscustomobject]@{ extendedSettings = @{} } })", "Enable with PowerShell")
    ),
    section(
      "watch",
      "Things to know first",
      ul(
        "Sharing limits apply when someone next shares; people who already have access keep it. They can take up to an hour to apply.",
        "Copying or restoring between environments needs both to be managed, or both unmanaged.",
        "Unmanaged developer environments are deprecated: they're suspended from December 15, 2026 and deleted from January 15, 2027 unless you make them managed.",
        "Turning it off is possible with PowerShell, but first stop using the features that need it."
      )
    )
  ],
  faqs: [
    {
      question: "Do Managed Environments cost extra?",
      answer: "There's no separate charge. It's included with standalone Power Platform and Dynamics 365 licences, but every active user in the environment then needs one of those licences, or the environment needs per app or pay-as-you-go cover."
    },
    {
      question: "Can users with only Microsoft 365 use apps in a managed environment?",
      answer: "No. Microsoft 365 seeded rights don't satisfy the requirement, even for apps that only use standard connectors. From February 2027 those users are blocked from opening the apps."
    },
    {
      question: "Who can turn on Managed Environments?",
      answer: "Power Platform Administrators and Dynamics 365 Administrators. Environment Admins and delegated admins can see the setting but can't change it."
    }
  ],
  relatedTools: [],
  relatedPatterns: ["managed-environments-sharing-limits-weekly-digest", "power-platform-environment-strategy"],
  relatedLinks: [adminTour, { href: "/guides/power-platform-environment-groups-rules", label: "Environment groups and rules" }, adminPath],
  sources: [
    adminDoc("managed-environment-overview", "Managed environments overview"),
    adminDoc("managed-environment-licensing", "Licensing requirements for managed environments"),
    adminDoc("managed-environment-enable", "Enable managed environments"),
    adminDoc("managed-environment-sharing-limits", "Limit sharing")
  ]
};

export const environmentGroupsGuide: Guide = {
  slug: "power-platform-environment-groups-rules",
  title: "Environment groups and rules: govern many environments at once",
  shortTitle: "Environment groups and rules",
  description: "Use environment groups to organize managed environments like folders and push the same settings to all of them with rules: how groups work, the rules available, routing new developer environments into a group, and common group designs.",
  eyebrow,
  keywords: ["environment groups Power Platform", "environment group rules", "Power Platform governance at scale", "environment routing group", "publish rules environment group"],
  published,
  updated: published,
  quickAnswer: "An environment group is a folder of managed environments. Rules you publish on the group, such as sharing limits, solution checker enforcement, backup retention, AI features or the release channel, are applied to every environment in it and locked there. Create groups in Manage > Environment groups, configure rules, select Publish rules, then add environments, or route new personal developer environments straight into a group.",
  sections: [
    section(
      "how",
      "How groups work",
      ul(
        "Only managed environments can be in a group.",
        "Each environment belongs to one group. Groups can't overlap or nest.",
        "A group can mix regions and environment types.",
        "A published rule locks that setting in every environment in the group. There are no per-environment exceptions.",
        "An environment added later inherits the rules. One removed keeps its last settings but becomes editable again."
      )
    ),
    section(
      "rules",
      "Rules you can set",
      table(
        ["Area", "Example rules"],
        ["Sharing", "Sharing controls for canvas apps, solution-aware cloud flows, and agents (Editor and Viewer)"],
        ["Quality and ALM", "Solution checker enforcement, unmanaged customizations, default deployment pipeline"],
        ["Data and safety", "Back-up retention, advanced connector policy, content security policy"],
        ["AI", "AI-powered Copilot features, generative AI settings, AI prompts, external models, knowledge sources for agents"],
        ["Makers", "Maker welcome content, maker guidelines, usage insights, release channel"],
        ["Cost", "Draw from the tenant credit pool"]
      ),
      p("Rules marked preview in the admin center are in public preview. Configure only the ones you need; anything left alone stays under each environment's own control.")
    ),
    section(
      "steps",
      "Create and use a group",
      ol(
        "In the Power Platform admin center, go to **Manage > Environment groups** and select **New group**.",
        "Open the group's **Rules** tab, set each rule you need and **Save** it.",
        "Select **Publish rules**. Changed rules show in bold with an asterisk until published.",
        "Select **Add environments** to bring in existing managed environments.",
        "To route makers' new personal developer environments into the group, select **Environment Routing** and choose the group."
      )
    ),
    section(
      "designs",
      "Common designs",
      table(
        ["Group", "Typical rules"],
        ["Personal productivity (routed developer environments)", "Tight sharing limits, short backup retention, welcome content"],
        ["Dev and test", "Preview features on, solution checker set to warn"],
        ["Production", "Solution checker set to block, unmanaged customizations off, longer backup retention"],
        ["Copilot pilot", "AI features on for a test group only"],
        ["Regional (Europe, North America)", "Data and AI rules that match local compliance"]
      )
    )
  ],
  faqs: [
    {
      question: "Can an environment be in two environment groups?",
      answer: "No. Each environment belongs to one group, and groups can't be nested."
    },
    {
      question: "Can I make an exception for one environment in a group?",
      answer: "Not currently. Move that environment to a different group, or leave the rule unset on the group so each environment controls it."
    },
    {
      question: "Do unmanaged environments work with groups?",
      answer: "No. Turn on Managed Environments first, then add the environment to a group."
    }
  ],
  relatedTools: [],
  relatedPatterns: ["power-platform-environment-strategy", "default-environment-governance-routing", "developer-environments-per-maker-branching"],
  relatedLinks: [{ href: "/guides/power-platform-managed-environments", label: "Managed Environments" }, { href: "/guides/power-platform-environment-types", label: "Environment types" }],
  sources: [
    adminDoc("environment-groups", "Environment groups"),
    adminDoc("environment-groups-rules", "Rules for environment groups"),
    adminDoc("default-environment-routing", "Environment routing")
  ]
};

export const environmentTypesGuide: Guide = {
  slug: "power-platform-environment-types",
  title: "Power Platform environment types: default, production, sandbox, developer and trial",
  shortTitle: "Environment types",
  description: "The Power Platform environment types and what each is for, what the default environment can and can't do, who can create each type, security groups, the 2026 developer environment changes, and a simple environment layout to start with.",
  eyebrow,
  keywords: ["Power Platform environment types", "sandbox vs production environment", "default environment Power Platform", "developer environment deprecated", "Power Apps Developer Plan environment", "environment security group"],
  published,
  updated: published,
  quickAnswer: "Production is for live work and gets backups. Sandbox is for development and testing and can be copied and reset. Default is the shared environment every licensed user lands in; it can't be deleted or manually backed up, so don't run important apps there. Developer environments are personal; since November 15, 2026 new ones must be managed, one per user. Trial environments expire after 30 days. Dataverse for Teams environments are being retired.",
  sections: [
    section(
      "types",
      "The types",
      table(
        ["Type", "Use it for", "Notes"],
        ["Production", "Live apps, flows and agents", "Needs 1 GB of free database capacity to create"],
        ["Sandbox", "Development and test", "Supports copy and reset; can be put in administration mode"],
        ["Default", "Personal productivity and trying things", "One per tenant, shared by everyone, can't be deleted"],
        ["Developer", "One maker's own building space", "Managed only for new ones; one per user"],
        ["Trial", "Short tests", "Expires after 30 days; one per user"],
        ["Dataverse for Teams", "Apps inside one team", "Deprecated; no new ones, retiring in 2027"]
      )
    ),
    section(
      "default",
      "The default environment",
      ul(
        "Every licensed user is added as an Environment Maker, so it fills up with personal apps and flows.",
        "It includes 3 GB of database, 3 GB of file and 1 GB of log capacity, and can't grow past 1 TB.",
        "You can't delete it, can't assign a security group to it, and can't back it up manually.",
        "Rename it to something like \"Personal productivity\" so nobody mistakes it for production.",
        "Power Platform admins aren't automatically System Administrators in it any more."
      ),
      p("Use [environment routing](/patterns/default-environment-governance-routing) to send new makers to their own developer environments instead.")
    ),
    section(
      "developer",
      "Developer environments and the Developer Plan in 2026",
      p("Microsoft has deprecated **unmanaged** developer environments, including the ones the free Power Apps Developer Plan used to create."),
      table(
        ["Date", "What happens"],
        ["November 15, 2026", "No new unmanaged developer environments; signing up for the Developer Plan no longer creates one"],
        ["December 15, 2026", "Existing unmanaged developer environments are suspended"],
        ["January 15, 2027", "Suspended ones start being deleted"]
      ),
      p("Managed developer environments carry on, one per user, and routing creates them automatically. Users running assets in a managed developer environment need premium licences. Turn on Managed Environments for any developer environment you want to keep, or move its solutions out, before December 15, 2026.")
    ),
    section(
      "access",
      "Control who gets in",
      ul(
        "Assign a Microsoft Entra security group (or Microsoft 365 group) to a production or sandbox environment so only its licensed members become users.",
        "Adding a group to an environment that has users disables everyone who isn't in the group.",
        "Nested groups aren't pre-provisioned; use a Dataverse group team for them.",
        "Use tenant settings to control who can create production, sandbox, trial and developer environments."
      )
    ),
    section(
      "layout",
      "A layout to start with",
      ol(
        "Default: personal productivity only, renamed and governed with data policies.",
        "One developer environment per maker, routed into an environment group.",
        "A shared sandbox for test, a production environment for live apps, both with security groups.",
        "Move work between them with solutions and pipelines. See [solutions explained](/guides/power-platform-solutions-explained)."
      )
    )
  ],
  faqs: [
    {
      question: "Can I still get a free developer environment with the Power Apps Developer Plan?",
      answer: "Not an unmanaged one. Since November 15, 2026, signing up no longer creates a developer environment, and new developer environments are managed, one per user. Running assets in a managed environment needs premium licences."
    },
    {
      question: "Should I build production apps in the default environment?",
      answer: "No. Everyone can make things there, it can't be manually backed up or restricted with a security group, and it's meant for personal productivity. Use a production environment."
    },
    {
      question: "What's the difference between sandbox and production?",
      answer: "Both are full environments with Dataverse. Sandbox adds copy and reset and administration mode, and is meant for development and testing. Production is for live work."
    }
  ],
  relatedTools: ["deployment-settings-generator"],
  relatedPatterns: ["power-platform-environment-strategy", "environment-security-group-restrict-access", "environment-backup-restore-copy"],
  relatedLinks: [{ href: "/guides/power-platform-environments-data-policies", label: "Environments for makers" }, { href: "/guides/dataverse-for-teams-vs-dataverse-upgrade", label: "Dataverse for Teams retirement" }],
  sources: [
    adminDoc("environments-overview", "Power Platform environments overview"),
    learnDoc("power-platform/important-changes-coming", "Important changes coming in Power Platform"),
    adminDoc("control-user-access", "Control user access to environments")
  ]
};

export const dataPoliciesAdminGuide: Guide = {
  slug: "power-platform-data-policies-admin",
  title: "Design Power Platform data policies (DLP): groups, scope and advanced connector policies",
  shortTitle: "Designing data policies",
  description: "How Power Platform data (DLP) policies work for admins: Business, Non-Business and Blocked groups, connectors you can't block, tenant vs environment scope, how several policies combine, custom connectors by URL pattern, what happens to existing apps and flows, and the new advanced connector policies.",
  eyebrow,
  keywords: ["Power Platform DLP policy", "data policy Business Non-Business Blocked", "advanced connector policies", "connectors that can't be blocked", "custom connector URL pattern DLP", "DLP flow suspended"],
  published,
  updated: published,
  quickAnswer: "A data policy sorts connectors into Business, Non-Business and Blocked. An app or flow can only use connectors from one of the first two groups, and can't use Blocked ones at all. New connectors land in Non-Business by default. Core connectors such as SharePoint, Teams, Outlook and Dataverse can't be blocked by classic policies. When a policy changes, existing apps and flows that break it are suspended. Advanced connector policies are a newer, allowlist model that can restrict any certified connector.",
  sections: [
    section(
      "groups",
      "The three groups",
      table(
        ["Group", "Effect"],
        ["Business", "Connectors for company data. Can be used together"],
        ["Non-Business", "Personal or low-risk connectors. Can be used together, but not with Business ones"],
        ["Blocked", "Can't be used at all"]
      ),
      p("The rule is about mixing: SharePoint (Business) and Gmail (Non-Business) can't be in the same app or flow. Move connectors into Business together if they genuinely need to share data.")
    ),
    section(
      "scope",
      "Scope and stacking",
      ul(
        "A **tenant-level** policy covers all environments, all except some, or only some. Only tenant admins create them.",
        "An **environment-level** policy covers one environment. Environment admins can create these.",
        "Several policies can apply to one environment. Together they act as the most restrictive combination: blocked anywhere means blocked.",
        "Start with a tenant policy for every environment, then add stricter ones for the default environment."
      )
    ),
    section(
      "unblockable",
      "Connectors you can't block",
      p("Classic policies can't block core Microsoft 365 and Power Platform connectors, including SharePoint, OneDrive for Business, Excel Online (Business), Microsoft Teams, Office 365 Outlook, Office 365 Users, Planner, Power BI, Approvals, Notifications, Dataverse and Copilot Studio. You can still put them in Business or Non-Business."),
      p("Dataverse is the only premium connector that can't be blocked. You can block all third-party connectors, and all Microsoft premium connectors except Dataverse.")
    ),
    section(
      "custom",
      "Custom and HTTP connectors",
      ul(
        "Environment policies list custom connectors by name.",
        "Tenant policies classify custom connectors by host URL pattern. The last pattern, `*`, catches everything else and can be Blocked, Business, Non-Business or Ignore.",
        "HTTP, HTTP with Microsoft Entra ID and the HTTP webhook can be classified like other connectors. Child flows depend on HTTP internally, so blocking it can break them.",
        "Endpoint filtering restricts which URLs or servers connectors such as HTTP and SQL Server can reach, and action control blocks specific actions."
      )
    ),
    section(
      "change",
      "What happens when you change a policy",
      ol(
        "The change cascades to each environment.",
        "Apps, flows and agents check for it and are evaluated.",
        "Those that break the policy are suspended or quarantined.",
        "Connections to a fully blocked connector are disabled, and running items that use them fail."
      ),
      note("Big tenants take a while to apply changes. Export the current state first and check impact with the [DLP audit pattern](/patterns/dlp-policy-audit-export-powershell) before tightening a policy.")
    ),
    section(
      "acp",
      "Advanced connector policies",
      p("Advanced connector policies (ACP) are an allowlist: every certified connector is blocked unless you allow it, and they can restrict connectors classic policies can't, including SharePoint and Teams, and MCP servers. Custom and HTTP connectors aren't supported in ACP yet, so keep classic policies for those, and virtual connectors (such as Copilot Studio features) won't be supported.")
    )
  ],
  faqs: [
    {
      question: "Why was my flow suspended after a DLP change?",
      answer: "It uses connectors from both Business and Non-Business, or a connector that's now Blocked, under the new policy. Change the flow, or ask the admin to reclassify the connector, then turn the flow back on."
    },
    {
      question: "Can I block SharePoint or Teams with a data policy?",
      answer: "Not with a classic data policy. You can classify them as Business or Non-Business. Advanced connector policies can restrict them."
    },
    {
      question: "What happens when two data policies disagree?",
      answer: "Both apply, and the result is the most restrictive. If any policy blocks a connector, it's blocked in that environment."
    }
  ],
  relatedTools: [],
  relatedPatterns: ["dlp-policy-connector-groups", "dlp-connector-endpoint-filtering-action-control", "dlp-policy-audit-export-powershell"],
  relatedLinks: [{ href: "/guides/power-platform-environments-data-policies", label: "Data policies for makers" }, adminTour],
  sources: [
    adminDoc("wp-data-loss-prevention", "Data policies"),
    adminDoc("dlp-connector-classification", "Connector classification")
  ]
};

export const tenantSettingsGuide: Guide = {
  slug: "power-platform-tenant-settings",
  title: "Power Platform tenant settings every admin should review",
  shortTitle: "Tenant settings",
  description: "The Power Platform admin center tenant settings that matter most: who can create environments, trials and developer environments, capacity assignment, AI and Copilot settings, auto-claim licence policies, analytics, weekly digest and Lockbox.",
  eyebrow,
  keywords: ["Power Platform tenant settings", "who can create environments", "restrict trial environments", "environment assignments developer", "tenant analytics Power Platform", "auto-claim licence Power Apps"],
  published,
  updated: published,
  quickAnswer: "Tenant settings live in the Power Platform admin center under Manage > Tenant settings and need the Power Platform Administrator or Dynamics 365 Administrator role. Review the environment assignment settings (who can create production, sandbox, trial and developer environments), add-on capacity assignment, AI and Copilot data settings, auto-claim licence policies, tenant analytics, and the routing and weekly digest settings for managed environments.",
  sections: [
    section(
      "where",
      "Where they are",
      p("Sign in to the Power Platform admin center, select **Manage**, then **Tenant settings**. You need the Power Platform Administrator or Dynamics 365 Administrator role in Microsoft Entra ID.")
    ),
    section(
      "review",
      "The ones to review first",
      table(
        ["Setting", "Why it matters"],
        ["Environment assignments: Production", "Who can create production and sandbox environments, which use capacity"],
        ["Environment assignments: Trial", "Stops trial environments piling up"],
        ["Environment assignments: Developer", "Who can create developer environments by hand (routing isn't affected)"],
        ["Environment routing: Personal development", "Sends makers to their own managed developer environment"],
        ["Add-on capacity assignments", "Who can hand out add-on capacity such as per app passes"],
        ["Auto-claim policies for Power Apps and Power Automate", "Whether users are given licences automatically when they need one"],
        ["Analytics", "Turns on tenant-level analytics, which the security score needs"],
        ["Copilot Studio authors", "Limits agent building to a security group"],
        ["Data sharing for Copilot AI features", "Whether Microsoft can review prompts and outputs to improve features"],
        ["Weekly digest", "Extra recipients for the managed environment digest"],
        ["Customer Lockbox", "Requires your approval before Microsoft engineers access data (managed environments)"],
        ["Environment retention policies", "How long inactive environments are kept"]
      )
    ),
    section(
      "approach",
      "A sensible starting point",
      ol(
        "Restrict production, sandbox and trial creation to admins, and offer a request process instead.",
        "Turn on environment routing so new makers get their own space.",
        "Turn on tenant analytics.",
        "Limit Copilot Studio authors to a group while you set agent policies.",
        "Decide on auto-claim policies with whoever owns licence spend."
      ),
      p("An [environment request flow](/patterns/environment-request-provisioning-flow) gives people a way to get environments once self-service is off.")
    )
  ],
  faqs: [
    {
      question: "How do I stop everyone creating environments?",
      answer: "In Tenant settings, set Environment assignments for Production and Trial to Only specific admins. For developer environments, set the Developer assignment, and use environment routing to give each maker one managed developer environment."
    },
    {
      question: "Do tenant settings need managed environments?",
      answer: "Most don't. A few, such as Customer Lockbox, environment routing and the weekly digest, only apply to managed environments."
    }
  ],
  relatedTools: [],
  relatedPatterns: ["environment-request-provisioning-flow", "power-platform-admin-roles-least-privilege", "default-environment-governance-routing"],
  relatedLinks: [adminTour, { href: "/guides/power-platform-environment-types", label: "Environment types" }],
  sources: [adminDoc("tenant-settings", "Tenant settings")]
};

export const securityFeaturesGuide: Guide = {
  slug: "power-platform-security-features-admin",
  title: "Power Platform security features: security score, IP firewall, CMK, Lockbox and more",
  shortTitle: "Security features for admins",
  description: "A tour of the Power Platform admin center Security area: the security score and recommendations, security groups on environments, tenant isolation, IP firewall and IP cookie binding, customer-managed keys, Lockbox, auditing, and which need managed environments.",
  eyebrow,
  keywords: ["Power Platform security", "Power Platform IP firewall", "customer-managed key Power Platform", "Customer Lockbox Power Platform", "Power Platform security score", "tenant isolation"],
  published,
  updated: published,
  quickAnswer: "The admin center's Security area has an overview with a security score (Low, Medium or High) and recommendations, plus pages for data protection, identity and access, and compliance. Key controls are environment security groups, tenant isolation, data policies, IP firewall and IP cookie binding, customer-managed encryption keys, Customer Lockbox and auditing. Several, including IP firewall, CMK and Lockbox, need managed environments. The score needs tenant analytics turned on.",
  sections: [
    section(
      "overview",
      "Security overview and score",
      ul(
        "Go to **Security > Overview** in the admin center. Only tenant admins see the score and recommendations.",
        "The score is a percentage of the possible points, shown as Low (0 to 50), Medium (51 to 80) or High (81 to 100). It's in preview, so treat it as a guide.",
        "Turn on tenant-level analytics first; it can take 24 hours for the score to appear.",
        "Features that need managed environments are marked with a meter icon."
      )
    ),
    section(
      "controls",
      "The main controls",
      table(
        ["Control", "What it protects against", "Managed environment needed"],
        ["Security group on an environment", "People who shouldn't be in the environment", "No"],
        ["Tenant isolation", "Connections to other tenants' data", "No"],
        ["Data policies", "Data moving between the wrong services", "No"],
        ["IP firewall", "Dataverse access from outside your networks, stolen tokens", "Yes"],
        ["IP cookie binding", "Session cookies replayed from another IP", "Yes"],
        ["Customer-managed key", "Your own key for data at rest, which you can revoke", "Yes"],
        ["Customer Lockbox", "Microsoft engineers accessing data without approval", "Yes"],
        ["Auditing", "Not knowing who changed or read data", "No"]
      )
    ),
    section(
      "firewall",
      "IP firewall in practice",
      ol(
        "Go to **Security > Identity and access > IP firewall** and pick the environment.",
        "Turn it on and list allowed ranges in CIDR format, separated by commas.",
        "Leave **audit-only mode** on at first. Requests are allowed but logged, so you can see what would break.",
        "Decide whether Microsoft trusted services, service tags and application users can bypass it.",
        "Turn off audit-only when the logs look right."
      )
    ),
    section(
      "cmk",
      "Customer-managed key",
      p("All data is encrypted at rest with Microsoft-managed keys by default. CMK lets you use your own RSA key in Azure Key Vault through a Power Platform enterprise policy, which covers Dataverse, Power Automate and several Dynamics 365 apps. Revoking the key locks the environments that use it, so plan key management carefully. Custom actions in desktop flows aren't available where BYOK is used.")
    )
  ],
  faqs: [
    {
      question: "Why doesn't my Power Platform security score show?",
      answer: "Tenant-level analytics must be turned on, and the page can take up to 24 hours to fill in after that. Only tenant admins see the score."
    },
    {
      question: "Does IP firewall block Power Automate and Power Apps?",
      answer: "It checks requests to Dataverse. Apps and flows that read or write Dataverse from a disallowed IP are blocked, unless a bypass such as service tags or application users applies. Use audit-only mode first to find out."
    }
  ],
  relatedTools: [],
  relatedPatterns: ["tenant-isolation-cross-tenant-connections", "environment-security-group-restrict-access", "power-platform-activity-audit-logs-purview", "dataverse-auditing-enable-read-history"],
  relatedLinks: [{ href: "/guides/power-platform-managed-environments", label: "Managed Environments" }, { href: "/guides/power-platform-data-policies-admin", label: "Designing data policies" }],
  sources: [
    adminDoc("security/security-overview", "Security overview"),
    adminDoc("ip-firewall", "IP firewall in Power Platform environments"),
    adminDoc("customer-managed-key", "Manage your customer-managed encryption key")
  ]
};

export const coeStarterKitGuide: Guide = {
  slug: "power-platform-coe-starter-kit-vs-admin-center",
  title: "CoE Starter Kit in 2026: what replaced it and when it's still useful",
  shortTitle: "CoE Starter Kit vs admin center",
  description: "The Power Platform CoE Starter Kit no longer gets updates. What it did, which admin center features now cover each part (Inventory, Usage, Monitor, Actions, managed environments), what the kit still does that the product doesn't, and how to decide.",
  eyebrow,
  keywords: ["CoE Starter Kit", "CoE Starter Kit deprecated", "Center of Excellence Power Platform", "Power Platform admin center inventory", "CoE Starter Kit alternative", "Power Platform governance tools"],
  published,
  updated: published,
  quickAnswer: "Microsoft has stopped investing in the CoE Starter Kit. It's still available, but gets no new features and issues aren't reviewed. Its core jobs now live in the Power Platform admin center: Inventory for every app, flow and agent; Usage for adoption; Monitor for health; Actions for recommendations; and managed environments for sharing limits, digests and welcome content. Start there, and only add pieces of the kit for gaps such as maker surveys, bulk permission changes or clean-up workflows.",
  sections: [
    section(
      "status",
      "Where things stand",
      p("The kit was a set of Power Apps, flows, Dataverse tables and Power BI reports that collected an inventory of the tenant and ran governance processes. Microsoft now recommends the admin center as the central place for governance, and the kit is a sample you maintain yourself if you keep using it.")
    ),
    section(
      "map",
      "What replaces each part",
      table(
        ["Kit capability", "Use instead"],
        ["Inventory of apps, flows and makers", "Admin center Inventory"],
        ["Power BI dashboard of adoption", "Admin center Usage, and tenant analytics"],
        ["Monitoring runs and health", "Admin center Monitor"],
        ["Compliance and clean-up prompts", "Admin center Actions (recommendations), with the Power Platform for Admins V2 connector to automate"],
        ["Welcome email to new makers", "Managed environment maker welcome content"],
        ["Highly shared app checks", "Managed environment sharing limits (proactive)"],
        ["DLP editor", "Data policies pages, which show impact per environment"],
        ["Scripts and exports", "Power Platform CLI, Power Platform API and PowerShell"]
      )
    ),
    section(
      "gaps",
      "What the kit still does that the product doesn't",
      ul(
        "Bulk updating permissions.",
        "Workflows that clean up abandoned resources after asking owners.",
        "Surveys of makers and an ideas backlog with ROI estimates."
      ),
      p("If you need these, take only those components, own them like any internal solution, and test them after platform updates. For desktop automation programmes, the separate Automation Kit covers project tracking and savings.")
    ),
    section(
      "people",
      "A CoE is people, not a kit",
      p("Microsoft's own guidance is that tools are a means to an end. A working Center of Excellence needs owners, a support channel, training, templates and clear rules for what a compliant app or maker looks like. Write those down first, then pick the tools.")
    )
  ],
  faqs: [
    {
      question: "Is the CoE Starter Kit deprecated?",
      answer: "It isn't removed, but Microsoft no longer adds features or reviews issues. Security vulnerabilities can still be reported. Microsoft recommends the Power Platform admin center for governance."
    },
    {
      question: "Should I install the CoE Starter Kit today?",
      answer: "Start with the admin center's Inventory, Usage, Monitor and Actions, plus managed environments. Install kit components only to fill a specific gap, and plan to maintain them yourself."
    }
  ],
  relatedTools: [],
  relatedPatterns: ["export-power-platform-inventory-powershell", "find-orphaned-apps-and-flows-powershell", "welcome-email-new-makers-admin-connector"],
  relatedLinks: [adminTour, adminPath],
  sources: [
    learnDoc("power-platform/guidance/coe/starter-kit", "CoE Starter Kit transition to Power Platform admin center"),
    learnDoc("power-platform/guidance/coe/overview", "CoE Starter Kit overview")
  ]
};

export const adminScriptingGuide: Guide = {
  slug: "power-platform-admin-powershell-cli-api",
  title: "Automate Power Platform admin: PowerShell, PAC CLI, the API and the admin connector",
  shortTitle: "Admin PowerShell, CLI and API",
  description: "Which tool to use to script Power Platform administration: the Power Apps admin PowerShell modules, the Power Platform CLI (pac admin), the Power Platform API, and the Power Platform for Admins V2 connector in flows, with install steps and examples.",
  eyebrow,
  keywords: ["Power Platform PowerShell", "Microsoft.PowerApps.Administration.PowerShell", "pac admin", "Power Platform API", "Power Platform for Admins V2 connector", "Add-PowerAppsAccount"],
  published,
  updated: published,
  quickAnswer: "Use the Power Apps admin PowerShell module for environment, app, flow and policy tasks; it needs Windows PowerShell 5.x, not PowerShell 7. Use the Power Platform CLI (pac admin) for environment lifecycle and CI pipelines on any OS. Use the Power Platform API for your own services, and the Power Platform for Admins V2 connector to automate admin tasks in cloud flows.",
  sections: [
    section(
      "choose",
      "Which tool",
      table(
        ["Tool", "Best for", "Runs on"],
        ["Admin PowerShell module", "Inventory, app and flow ownership, managed environment settings, data policies", "Windows PowerShell 5.x"],
        ["Power Platform CLI (pac)", "Creating, copying, backing up and resetting environments; ALM in pipelines", "Windows, macOS, Linux"],
        ["Power Platform API", "Your own apps and services calling admin operations over REST", "Anywhere"],
        ["Power Platform for Admins V2 connector", "Admin automation inside cloud flows, such as acting on recommendations", "Power Automate"]
      )
    ),
    section(
      "powershell",
      "Get started with PowerShell",
      code("Install-Module -Name Microsoft.PowerApps.Administration.PowerShell -Scope CurrentUser\nInstall-Module -Name Microsoft.PowerApps.PowerShell -AllowClobber -Scope CurrentUser\nAdd-PowerAppsAccount\nGet-AdminPowerAppEnvironment | Select-Object DisplayName, EnvironmentName", "Install, sign in and list environments"),
      ul(
        "The modules use .NET Framework, so run them in Windows PowerShell 5.x, not PowerShell 6 or later.",
        "Sign-in lasts up to eight hours.",
        "Use `-Endpoint usgov` (or the right value) for government clouds.",
        "Non-admins can run the maker module, but only see their own resources."
      )
    ),
    section(
      "cli",
      "Get started with the CLI",
      code("pac auth create --name admin\npac admin list\npac admin create --name \"Contoso Test\" --type Sandbox --region unitedstates\npac admin backup --environment <id> --label \"Before release\"", "Common pac admin commands"),
      p("The CLI also runs solution export and import, so one tool covers both environment setup and deployments in a pipeline. See [PAC CLI auth profiles](/patterns/pac-cli-auth-profiles-multiple-environments).")
    ),
    section(
      "tips",
      "Tips",
      ul(
        "Run scheduled admin scripts as a service principal, not a person's account.",
        "Export before you change: data policies, environment settings and ownership.",
        "Test on a sandbox; some cmdlets act on every environment you can see."
      )
    )
  ],
  faqs: [
    {
      question: "Why does Power Apps admin PowerShell fail in PowerShell 7?",
      answer: "The modules are built on .NET Framework, which PowerShell 6 and later don't load. Run them in Windows PowerShell 5.x."
    },
    {
      question: "Should I use PowerShell or the Power Platform CLI?",
      answer: "Use the CLI for environment lifecycle and ALM in pipelines, especially off Windows. Use PowerShell for inventory, ownership and governance settings that the CLI doesn't cover."
    }
  ],
  relatedTools: ["deployment-settings-generator"],
  relatedPatterns: ["export-power-platform-inventory-powershell", "find-orphaned-apps-and-flows-powershell", "quarantine-canvas-app-powershell", "pac-cli-auth-profiles-multiple-environments"],
  relatedLinks: [adminTour, { href: "/guides/power-platform-managed-environments", label: "Managed Environments" }],
  sources: [
    adminDoc("powerapps-powershell", "PowerShell support for Power Apps and Power Automate"),
    learnDoc("power-platform/developer/cli/reference/admin", "Power Platform CLI admin commands")
  ]
};

export const gatewayAdminGuide: Guide = {
  slug: "on-premises-data-gateway-admin",
  title: "Administer the on-premises data gateway for Power Platform",
  shortTitle: "On-premises data gateway admin",
  description: "Run the on-premises data gateway well: clusters and high availability, who can see and manage gateways in the Power Platform admin center, gateway users and connection sharing, load balancing, updates, and gateways vs desktop flow machines.",
  eyebrow,
  keywords: ["on-premises data gateway admin", "gateway cluster Power Platform", "manage gateways Power Platform admin center", "gateway administrator role", "gateway load balancing", "gateway update"],
  published,
  updated: published,
  quickAnswer: "The on-premises data gateway lets Power Apps, Power Automate, Power BI and Fabric reach data inside your network, such as SQL Server or file shares. Install it as a cluster of two or more members for high availability, keep members on the same, recent version, and manage clusters in the admin center under Manage > Data. Global admins, Fabric admins and Gateway Administrators can manage them there. Desktop flows no longer use gateways; register machines instead.",
  sections: [
    section(
      "what",
      "What it's for",
      p("Cloud services can't reach servers inside your network directly. The gateway, installed on a server inside the network, makes an outbound connection to Azure and passes requests through. Connections for SQL Server, file system, SharePoint Server, Oracle and other on-premises sources pick a gateway when they're created.")
    ),
    section(
      "setup",
      "Set it up for production",
      ol(
        "Install the standard (not personal mode) gateway on a server that's always on and near the data.",
        "Register it in the same region as your environments.",
        "Add a second member to the cluster on another server, using the same recovery key.",
        "Turn on **Distribute requests across all active gateways in this cluster** for load balancing.",
        "Add backup admins and keep the recovery key somewhere safe."
      ),
      note("Install the gateway on a server, not a laptop. If it sleeps, every flow and app using it fails.")
    ),
    section(
      "admin-center",
      "Manage gateways in the admin center",
      ul(
        "Go to **Manage**, then **Data (preview)** under Data.",
        "Global admins and Fabric admins can turn on **Tenant administration** to see every gateway in the organization; others see the ones they administer.",
        "See clusters, members, versions and status, and check status on demand.",
        "Enable or disable members, remove stale ones, and manage gateway users and their permissions.",
        "Change settings such as cloud data sources, custom connectors and load balancing."
      )
    ),
    section(
      "ops",
      "Day-to-day",
      ul(
        "Update monthly. Microsoft supports recent versions only; keep every member on the same one.",
        "Give makers **Can use** on connections rather than gateway admin rights.",
        "Monitor CPU and memory on gateway servers during busy flows.",
        "Data policies apply to connections through the gateway like any other connector."
      ),
      p("For desktop flows, gateways are deprecated outside China regions. Use [registered machines](/guides/power-automate-desktop-register-machine).")
    )
  ],
  faqs: [
    {
      question: "Who can manage gateways in the Power Platform admin center?",
      answer: "Users with the Microsoft Entra Global Administrator, Fabric Administrator or Gateway Administrator role. Global and Fabric admins can switch on tenant administration to see all gateways."
    },
    {
      question: "Do I need a gateway for desktop flows?",
      answer: "No. Desktop flows use direct machine registration. Gateways for desktop flows are deprecated except in China regions."
    }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [{ href: "/guides/power-automate-sql-server-quick-start", label: "SQL Server in Power Automate" }, adminTour],
  sources: [
    adminDoc("onpremises-data-gateway-management", "On-premises data gateway management"),
    learnDoc("data-integration/gateway/service-gateway-onprem", "What is an on-premises data gateway?")
  ]
};

export const applicationUsersGuide: Guide = {
  slug: "dataverse-application-users-service-principals",
  title: "Application users in Dataverse: service principals for integrations and flows",
  shortTitle: "Application users",
  description: "What a Dataverse application user is, when to use one instead of a person's account, how to create one from a Microsoft Entra app registration or managed identity, giving it security roles, request limits, and using it as a flow owner or run owner.",
  eyebrow,
  keywords: ["Dataverse application user", "service principal Dataverse", "create application user Power Platform admin center", "S2S Dataverse", "flow owned by service principal", "managed identity Dataverse"],
  published,
  updated: published,
  quickAnswer: "An application user is a Dataverse user that represents an app registration (or managed identity) in Microsoft Entra ID, not a person. Integrations, scheduled jobs and production flows use it so they don't break when someone leaves. Create it in the admin center under the environment's Settings > Users + permissions > Application users, pick the Entra app, and give it a security role. It doesn't need a licence, and its requests come from the tenant's pooled non-licensed limit.",
  sections: [
    section(
      "why",
      "When to use one",
      ul(
        "An integration that reads or writes Dataverse from another system.",
        "Production cloud flows and desktop flow connections that shouldn't depend on one employee.",
        "Pipelines that deploy solutions.",
        "Anything that must keep working through people leaving and password changes."
      )
    ),
    section(
      "create",
      "Create one",
      ol(
        "In Microsoft Entra ID, create an app registration and a client secret or certificate (or use a managed identity).",
        "In the Power Platform admin center, open the environment, then **Settings > Users + permissions > Application users**.",
        "Select **New app user**, then **Add an app**, and find the app registration by name or ID.",
        "Pick the business unit and assign security roles with only the privileges it needs.",
        "Select **Create**."
      ),
      note("You can have one application user per Entra app per environment. Only app registrations appear in the list; search by ID for multitenant apps.")
    ),
    section(
      "limits",
      "Licences and limits",
      ul(
        "Application users don't need a licence.",
        "Their requests count against the tenant's pooled non-licensed limit: 25,000 base requests a day for Power Apps and Power Automate, or more with Dynamics 365 licences.",
        "A cloud flow owned by a service principal uses that pool unless it has a Process licence or a designated licensed user.",
        "Application users can reach environments protected by a security group without being in the group."
      ),
      p("See [request limits](/guides/power-platform-request-limits) for the numbers.")
    )
  ],
  faqs: [
    {
      question: "Does an application user need a Power Apps licence?",
      answer: "No. Application users are unlicensed. Their API requests come from the tenant's pooled limit for non-licensed users."
    },
    {
      question: "Can a cloud flow be owned by an application user?",
      answer: "Yes. Flows in solutions can be owned by a service principal. Give heavy ones a Process licence so they don't use up the shared non-licensed pool."
    }
  ],
  relatedTools: [],
  relatedPatterns: ["power-platform-admin-roles-least-privilege"],
  relatedLinks: [{ href: "/guides/dataverse-security-roles-privileges-access-levels", label: "Security roles and access levels" }, { href: "/guides/power-automate-desktop-flow-connections", label: "Desktop flow connections and run owner" }],
  sources: [
    adminDoc("manage-application-users", "Manage application users"),
    adminDoc("api-request-limits-allocations", "Requests limits and allocations")
  ]
};

export const actionsRecommendationsGuide: Guide = {
  slug: "power-platform-admin-actions-recommendations",
  title: "Power Platform Actions (formerly Advisor): recommendations for admins",
  shortTitle: "Actions and recommendations",
  description: "What the Actions page in the Power Platform admin center (previously Advisor) recommends, where the recommendations appear, the weekly Teams summary card, and how to act on them by hand or automatically with flows.",
  eyebrow,
  keywords: ["Power Platform Advisor", "Power Platform admin center Actions", "Power Platform recommendations", "unused apps recommendation", "Power Platform for Admins V2 recommendations"],
  published,
  updated: published,
  quickAnswer: "The Actions page in the Power Platform admin center scans managed environments and their apps weekly and recommends fixes: inactive apps to clean up, overshared apps, unlicensed users, security improvements and more. Act on each one inline, or automate the response with the Power Platform for Admins V2 connector or PowerShell. Admins can also get a weekly Teams card with the top two recommendations by installing the Power Apps app in Teams.",
  sections: [
    section(
      "what",
      "What it looks at",
      p("Actions analyses managed environments and the resources in them. Recommendations also show in context: on the admin center home page (the Advisor card), Security, Copilot, Monitor and Deployment pages, and in the Power Apps and Power Automate maker portals."),
      ul(
        "Apps and flows nobody has used for a long time.",
        "Apps shared with everyone or large groups.",
        "Users in managed environments who need a licence.",
        "Security settings that would raise your security score."
      )
    ),
    section(
      "act",
      "Act on recommendations",
      ol(
        "Open **Actions** in the admin center.",
        "Pick a recommendation to see the affected resources.",
        "Take the inline action, such as contacting owners, or export the list.",
        "For repeating clean-ups, build a scheduled flow with the Power Platform for Admins V2 connector."
      )
    )
  ],
  faqs: [
    {
      question: "Why don't I see recommendations for some environments?",
      answer: "Actions analyses managed environments. Turn on Managed Environments for environments you want included."
    },
    {
      question: "How often are recommendations updated?",
      answer: "The tenant is scanned weekly."
    }
  ],
  relatedTools: [],
  relatedPatterns: ["find-orphaned-apps-and-flows-powershell"],
  relatedLinks: [adminTour, { href: "/guides/power-platform-coe-starter-kit-vs-admin-center", label: "CoE Starter Kit vs admin center" }],
  sources: [adminDoc("power-platform-advisor", "Actions overview")]
};

export const adminGovernanceGuides: Guide[] = [
  managedEnvironmentsGuide,
  environmentGroupsGuide,
  environmentTypesGuide,
  dataPoliciesAdminGuide,
  tenantSettingsGuide,
  securityFeaturesGuide,
  coeStarterKitGuide,
  adminScriptingGuide,
  gatewayAdminGuide,
  applicationUsersGuide,
  actionsRecommendationsGuide
];
