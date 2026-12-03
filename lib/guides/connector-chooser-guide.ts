import { automateDoc, learnDoc, note, p, section, table, ul, type Guide } from "./types";

// Connector chooser. Licence tiers are the ones stated in each connector quick start on this site, which were
// checked against the Microsoft connector reference pages (2026-11-20 to 2026-12-02).

const published = "2026-12-03";
const qs = (slug: string, label: string) => `[${label}](/guides/power-automate-${slug}-quick-start)`;

export const connectorChooserGuide: Guide = {
  slug: "power-automate-which-connector-should-i-use",
  title: "Which connector should I use? Pick the right Power Automate connector for the job",
  shortTitle: "Which connector should I use?",
  description: "A task-first guide to choosing a Power Automate connector: files, email, chat, tasks, people, data, signatures, other business systems and on-premises servers, with the licence tier of each and a link to its quick start.",
  eyebrow: "Power Automate connectors",
  keywords: ["which Power Automate connector", "choose a connector Power Automate", "Power Automate connector list", "standard vs premium connectors", "Power Automate connectors by task"],
  published,
  updated: published,
  quickAnswer: "Start from where the data lives, not from the action you want. Files people share belong in SharePoint, personal files in OneDrive, team tasks in Planner and personal ones in To Do, business data in Dataverse or SQL Server, and servers inside your network need a gateway. Then check the tier: Microsoft 365 connectors such as SharePoint, Outlook and Teams are standard, while Dataverse, SQL Server, HTTP, custom connectors and most business-system connectors are premium and need a Power Automate Premium licence.",
  sections: [
    section(
      "files",
      "Files and documents",
      table(
        ["You want to", "Use", "Tier"],
        ["Work with files a team shares", qs("sharepoint", "SharePoint"), "Standard"],
        ["Work with one person's files", qs("onedrive", "OneDrive for Business"), "Standard"],
        ["Fill a Word template or convert to PDF", qs("word-online", "Word Online (Business)"), "Premium"],
        ["Read or write rows in a workbook", qs("excel", "Excel Online (Business)"), "Standard"],
        ["Store files in Azure", qs("azure-blob-storage", "Azure Blob Storage"), "Premium"],
        ["Exchange files with a partner's server", qs("sftp-ssh", "SFTP - SSH"), "Standard"],
        ["Read a folder on a Windows server", qs("file-system", "File System"), "Standard, but needs a gateway (premium)"],
        ["Create notes pages", qs("onenote", "OneNote (Business)"), "Standard"]
      )
    ),
    section(
      "communicate",
      "Email, chat and notifications",
      table(
        ["You want to", "Use", "Tier"],
        ["Send or react to work email", qs("outlook", "Office 365 Outlook"), "Standard"],
        ["Create meetings or read calendars", qs("outlook-calendar", "Outlook calendar actions"), "Standard"],
        ["Post to a team or chat", qs("teams", "Microsoft Teams"), "Standard"],
        ["Send email from a Google account", qs("gmail", "Gmail"), "Standard"],
        ["Post to Slack", qs("slack", "Slack"), "Standard"],
        ["Alert someone on their phone", qs("power-apps-notification", "Power Apps Notification V2"), "Standard"]
      ),
      note("The old Notifications connector (Send me a mobile notification) is deprecated. Use Teams, email or Power Apps Notification V2 instead.")
    ),
    section(
      "work",
      "Tasks, approvals and scheduling",
      table(
        ["You want to", "Use", "Tier"],
        ["Ask someone to approve something", qs("approvals", "Approvals"), "Standard"],
        ["Track team tasks", qs("planner", "Planner"), "Standard"],
        ["Add personal to-dos", qs("microsoft-to-do", "Microsoft To Do"), "Standard"],
        ["Collect answers from a form", qs("forms", "Microsoft Forms"), "Standard"],
        ["React to customer appointments", qs("microsoft-bookings", "Microsoft Bookings"), "Standard"],
        ["Manage frontline schedules", qs("shifts", "Shifts for Microsoft Teams"), "Standard"],
        ["Send documents for signature", qs("docusign", "Docusign"), "Standard (needs a Docusign plan)"]
      )
    ),
    section(
      "people",
      "People and groups",
      table(
        ["You want to", "Use", "Tier"],
        ["Add people to a Microsoft 365 group or team", qs("office-365-groups", "Office 365 Groups"), "Standard"],
        ["Create users or manage security groups", qs("microsoft-entra-id", "Microsoft Entra ID"), "Standard"]
      ),
      p("To look up a person's profile, manager or photo, use the Office 365 Users connector. The [people search guide](/guides/office-365-users-search-people-power-apps-power-automate) shows how.")
    ),
    section(
      "data",
      "Business data",
      table(
        ["You want to", "Use", "Tier"],
        ["Store app data with security and relationships", qs("dataverse", "Microsoft Dataverse"), "Premium"],
        ["Read or write a SQL database", qs("sql-server", "SQL Server"), "Premium"],
        ["Sync with a CRM", qs("salesforce", "Salesforce"), "Premium"],
        ["Raise or read IT tickets", qs("servicenow", "ServiceNow"), "Premium"],
        ["Create or track issues", qs("jira", "Jira"), "Premium"],
        ["Create work items or run pipelines", qs("azure-devops", "Azure DevOps"), "Premium"]
      )
    ),
    section(
      "anything-else",
      "When there's no connector",
      table(
        ["You want to", "Use", "Tier"],
        ["Call any REST API", qs("http", "HTTP"), "Premium"],
        ["Reuse an API across many flows and apps", qs("custom-connector", "Custom connector"), "Premium"],
        ["Run PowerShell or admin scripts", qs("azure-automation", "Azure Automation"), "Premium"],
        ["Call SharePoint's REST API without premium", "[Send an HTTP request to SharePoint](/guides/power-automate-send-http-request-to-sharepoint)", "Standard"],
        ["Reach data inside your network", "[On-premises data gateway](/guides/power-automate-on-premises-data-gateway)", "Premium"]
      )
    ),
    section(
      "before-you-build",
      "Before you build",
      ul(
        "**Check the licence.** One premium connector makes the whole flow premium. The [licensing guide](/guides/power-platform-licensing-for-makers) explains who needs which licence.",
        "**Check the limits.** Each connector has its own calls-per-minute limit, which you often hit before Power Automate's own [limits](/guides/power-automate-limits).",
        "**Check data policies.** Your admin may block some connectors, or stop business and non-business connectors being used together.",
        "**Use a service account** for connections in flows that run for a team, so the flow doesn't stop when someone leaves."
      )
    )
  ],
  faqs: [
    { question: "How do I know if a connector is premium?", answer: "The connector shows a Premium label in the designer. Microsoft's connector reference also lists each connector's tier." },
    { question: "SharePoint or Dataverse for app data?", answer: "SharePoint is standard and fine for simple lists. Choose Dataverse when you need relationships, row-level security, large volumes or delegation-friendly queries; it's premium." },
    { question: "What if no connector exists for my system?", answer: "Use the HTTP action for a one-off call, or build a custom connector when several flows or apps need the same API. Both are premium." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/power-platform-licensing-for-makers", label: "Licensing for makers" },
    { href: "/guides/power-automate-limits", label: "Power Automate limits" },
    { href: "/guides/copilot-studio-tools-connectors", label: "Connectors as Copilot Studio tools" }
  ],
  sources: [
    learnDoc("connectors/connector-reference/", "Connector reference overview"),
    learnDoc("connectors/connector-reference/connector-reference-premium-connectors", "List of all Premium tier connectors"),
    automateDoc("limits-and-config", "Limits of automated, scheduled and instant flows")
  ]
};
