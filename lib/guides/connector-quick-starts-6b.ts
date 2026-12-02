import { automateDoc, code, learnDoc, note, ol, p, section, table, ul, type Guide } from "./types";

// Connector quick starts and the maker gateway guide (batch 6, part 2).
// Checked on 2026-12-02 against the connector reference pages for SFTP - SSH, Salesforce, ServiceNow, Jira, Slack,
// Gmail, Docusign, Power Apps Notification V2, Notifications and Azure Automation, the Power Apps doc on push
// notifications for the mobile app, the Power Apps doc on managing a gateway, and the Power Automate gateway and
// limits docs.

const published = "2026-12-02";
const eyebrow = "Power Automate connectors";
const ref = (id: string, label: string) => learnDoc(`connectors/${id}/`, label);
const licensingLink = { href: "/guides/power-platform-licensing-for-makers", label: "Licensing for makers" };
const httpLink = { href: "/guides/power-automate-http-quick-start", label: "HTTP quick start" };

export const gatewayMakerGuide: Guide = {
  slug: "power-automate-on-premises-data-gateway",
  title: "Use an on-premises data gateway in Power Apps and Power Automate",
  shortTitle: "Use a gateway as a maker",
  description: "A maker's guide to the on-premises data gateway: when you need one, which type to install, the Can use, Can use + share and Admin permissions, creating and sharing connections, and the licence and size limits.",
  eyebrow,
  keywords: ["on-premises data gateway Power Automate", "Power Apps gateway connection", "gateway Can use + share", "connect flow to on-premises SQL", "gateway personal mode Power Apps"],
  published,
  updated: published,
  quickAnswer: "A gateway is a Windows service on a machine inside your network that relays requests between Power Platform and data that isn't in the cloud, such as SQL Server, a file share or SharePoint Server. Install the standard gateway, not personal mode, which only works with Power BI. Then create a connection that picks the gateway, or ask the gateway admin for Can use or Can use + share. Any app or flow that uses a gateway needs a premium licence.",
  sections: [
    section(
      "when",
      "When you need one",
      table(
        ["Data", "Gateway?"],
        ["SQL Server on your own network", "Yes"],
        ["Files on a Windows server or network share", "Yes (File System connector)"],
        ["SharePoint Server (on-premises)", "Yes"],
        ["Azure SQL Database, SharePoint Online, Dataverse", "No"]
      ),
      p("Cloud services can't reach servers behind your firewall. The gateway makes an outbound connection to Azure, so you don't open inbound ports.")
    ),
    section(
      "setup",
      "Get a gateway",
      ol(
        "Check whether your organization already has one. In Power Apps or Power Automate, open **Gateways** (under More or Data) to see those you can use.",
        "If not, install the **on-premises data gateway** (standard mode) on an always-on server that can reach the data, and sign in with your work account.",
        "Configure it for your firewall, and add a second admin so it isn't tied to one person.",
        "Create a connection, such as SQL Server, choose **Connect using on-premises data gateway**, and pick the gateway."
      ),
      note("Install it on a server, not a laptop. If the machine sleeps or restarts, every app and flow using it fails until it's back.")
    ),
    section(
      "permissions",
      "Gateway permissions",
      table(
        ["Permission", "What the user can do"],
        ["Can use", "Create connections on the gateway for their own apps and flows, but not share the gateway"],
        ["Can use + share", "Create connections and have the gateway shared automatically when they share an app"],
        ["Admin", "Full control: users, permissions, connections to any data source, deleting the gateway"]
      ),
      p("For Can use and Can use + share, the admin also picks which data sources the user can connect to. Only gateway admins can create connections for custom connectors.")
    ),
    section(
      "share",
      "Sharing apps that use a gateway",
      ul(
        "Some connections, such as SQL Server with SQL authentication, are shared with the app's users when you share the app.",
        "Others require each user to sign in with their own credentials, and those users need gateway access.",
        "Manage a gateway's connections under **Gateways** > the gateway > **Connections**."
      )
    ),
    section(
      "limits",
      "Limits",
      ul(
        "Using a gateway makes an app or flow premium.",
        "Writes (inserts and updates) through the gateway have payload size limits.",
        "Connectors set their own limits through the gateway, such as 30 MB files and a 30-second timeout for File System.",
        "For desktop flows, use machine registration instead of a gateway."
      )
    )
  ],
  faqs: [
    { question: "Can I use the personal mode gateway with Power Apps?", answer: "No. Personal mode only works with Power BI. Install the standard gateway." },
    { question: "Why can't I see the gateway when creating a connection?", answer: "You haven't been given Can use on it, or it's registered in a different region from your environment. Ask the gateway admin." },
    { question: "Do I need a gateway for Azure SQL?", answer: "No. Azure SQL Database and Managed Instance connect directly from the cloud." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [{ href: "/guides/on-premises-data-gateway-admin", label: "Gateway admin" }, { href: "/guides/power-automate-sql-server-quick-start", label: "SQL Server quick start" }, { href: "/guides/power-automate-file-system-quick-start", label: "File System quick start" }, licensingLink],
  sources: [learnDoc("power-apps/maker/canvas-apps/gateway-management", "Manage an on-premises data gateway in Power Apps"), automateDoc("gateway-reference", "What is an on-premises data gateway?"), automateDoc("limits-and-config", "Limits of automated, scheduled and instant flows")]
};

export const sftpQuickStart: Guide = {
  slug: "power-automate-sftp-ssh-quick-start",
  title: "SFTP - SSH in Power Automate: pick up and drop off files on an SFTP server",
  shortTitle: "SFTP connector quick start",
  description: "Connect a flow to an SFTP server with a password or SSH key, watch a folder for new files, download and upload files, and avoid the timestamp, size and folder traps of the SFTP - SSH connector.",
  eyebrow,
  keywords: ["SFTP SSH connector Power Automate", "Power Automate SFTP", "SFTP When a file is added or modified", "SFTP private key Power Automate", "upload file to SFTP flow"],
  published,
  updated: published,
  quickAnswer: "Use SFTP - SSH, a standard connector that replaced the deprecated SFTP connector. Connect with the host, port, user name and a password or an OpenSSH private key (convert PuTTY .ppk keys to .pem). The triggers poll a folder and compare last-modified times, ignore subfolders, and skip files over 50 MB, so for bigger files use the properties-only trigger with Get file content. Upload to a different folder from the one you watch.",
  sections: [
    section(
      "ops",
      "Triggers and actions",
      table(
        ["Name", "Type"],
        ["When a file is added or modified", "Trigger (returns content, small files)"],
        ["When files are added or modified (properties only)", "Trigger (metadata, any size)"],
        ["List files in folder", "Action"],
        ["Get file content / Get file content using path", "Action"],
        ["Create file / Update file", "Action"],
        ["Copy file / Rename File / Delete file / Create folder", "Action"]
      )
    ),
    section(
      "flow",
      "A complete flow: move partner files into SharePoint",
      ol(
        "Trigger: **When files are added or modified (properties only)** on `/outbound`.",
        "**Get file content** with the file's ID.",
        "SharePoint **Create file** in the incoming library.",
        "**Rename File** or **Copy file** to `/processed`, so the next run doesn't see it again."
      )
    ),
    section(
      "traps",
      "Traps",
      ul(
        "Files uploaded with their original (older) timestamp are missed. Ask the sender to turn off timestamp preservation.",
        "Results can arrive up to about twice the polling interval late.",
        "The content trigger only selects files of 15 MB or less; chunked actions handle up to 1 GB.",
        "150 calls per connection per minute, and the connector opens several connections per IP, which some servers limit.",
        "Some servers aren't supported, including Globalscape, IBM DataPower and VShell."
      ),
      note("If the server allows only listed IP addresses, add the Power Platform outbound IP ranges for your region.")
    )
  ],
  faqs: [
    { question: "Is SFTP - SSH premium?", answer: "No, it's standard." },
    { question: "Why does my key fail?", answer: "It's probably a PuTTY .ppk key. Convert it to OpenSSH .pem format and paste the whole key, including the BEGIN and END lines." },
    { question: "Why did the flow miss a file?", answer: "The file kept an older timestamp, sat in a subfolder, or was over the size limit for the trigger you used." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [{ href: "/guides/power-automate-file-system-quick-start", label: "File System quick start" }, { href: "/guides/power-automate-sharepoint-quick-start", label: "SharePoint quick start" }],
  sources: [ref("sftpwithssh", "SFTP - SSH connector reference")]
};

export const salesforceQuickStart: Guide = {
  slug: "power-automate-salesforce-quick-start",
  title: "Salesforce in Power Automate: read, create and sync records",
  shortTitle: "Salesforce quick start",
  description: "Connect a flow to Salesforce, start on new or changed records, read with Get records or SOQL, create and upsert records, and avoid the API access, picklist and token problems.",
  eyebrow,
  keywords: ["Salesforce connector Power Automate", "Execute a SOQL query Power Automate", "Salesforce upsert external ID", "Salesforce When a record is created", "sync Salesforce to Dataverse"],
  published,
  updated: published,
  quickAnswer: "Salesforce is a premium connector. Triggers fire when a record is created or modified. Get records and Execute a SOQL query read data, Create record and Update record (V3) write it, and Insert or Update (Upsert) a Record by External ID (V2) is best for syncs. The Salesforce org needs API access enabled (trial orgs don't have it) and the session IP lock turned off. Multi-select picklists can't be written with Create or Update.",
  sections: [
    section(
      "ops",
      "Triggers and actions",
      table(
        ["Name", "Type"],
        ["When a record is created", "Trigger"],
        ["When a record is modified", "Trigger"],
        ["Get records / Get record", "Action"],
        ["Execute a SOQL query", "Action"],
        ["Create record / Update record (V3) / Delete record", "Action"],
        ["Insert or Update (Upsert) a Record by External ID (V2)", "Action"],
        ["Send an HTTP request", "Action"]
      )
    ),
    section(
      "flow",
      "A complete flow: copy new Salesforce accounts to Dataverse",
      ol(
        "Trigger: **When a record is created**, object Accounts.",
        "Dataverse **Add a new row** to Accounts with the name, phone and website, and store the Salesforce Id in a column.",
        "For updates, add a second flow on **When a record is modified** that finds the row by the stored Id and updates it."
      ),
      code(`SELECT Id, Name, Phone FROM Account WHERE LastModifiedDate = TODAY`, "Execute a SOQL query")
    ),
    section(
      "traps",
      "Known issues",
      ul(
        "900 calls per connection per minute and 50 concurrent requests.",
        "Get records and SOQL use the Query API, so some records may not be returned; filter tightly.",
        "When a record is modified doesn't fire for attachment changes.",
        "Update record (V3) can apply Salesforce defaults because of the auto-assign header.",
        "Bad_OAuth_Token means the token expired. Sign in to the connection again.",
        "Sign-in through a custom Salesforce domain isn't supported for new connections."
      )
    )
  ],
  faqs: [
    { question: "Is Salesforce premium?", answer: "Yes in Power Automate, Power Apps and Copilot Studio." },
    { question: "Why do I get API_DISABLED_FOR_ORG?", answer: "The Salesforce edition or user profile doesn't include API access. Trial orgs don't have it." },
    { question: "How do I write a multi-select picklist?", answer: "Create and Update record don't support it. Use Send an HTTP request to the Salesforce REST API." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [{ href: "/guides/power-automate-dataverse-quick-start", label: "Dataverse quick start" }, licensingLink],
  sources: [ref("salesforce", "Salesforce connector reference")]
};

export const serviceNowQuickStart: Guide = {
  slug: "power-automate-servicenow-quick-start",
  title: "ServiceNow in Power Automate: create incidents and read records",
  shortTitle: "ServiceNow quick start",
  description: "Create, update and list ServiceNow records such as incidents from a flow, pick an authentication type, schedule checks because there are no triggers, and handle the known issues.",
  eyebrow,
  keywords: ["ServiceNow connector Power Automate", "create ServiceNow incident Power Automate", "ServiceNow List Records", "ServiceNow Power Apps", "ServiceNow OAuth Power Automate"],
  published,
  updated: published,
  quickAnswer: "ServiceNow is a premium connector with actions only, no triggers. Create Record, Update Record, Get Record and List Records work on any table, such as incident, with the permissions of the connection's account. Connect with OAuth, Entra ID user login, Entra ID with a certificate or basic authentication, using a service-now.com instance URL. To react to changes, run a scheduled flow that lists recently updated records, or have ServiceNow call an HTTP-triggered flow.",
  sections: [
    section(
      "ops",
      "Useful actions",
      table(
        ["Action", "Use it for"],
        ["Create Record", "Raise an incident or request from a form, email or Teams"],
        ["Update Record", "Add work notes or change state"],
        ["Get Record / List Records", "Read a ticket, or tickets that match a query"],
        ["Upload a binary file as an attachment", "Attach screenshots or files"],
        ["Get catalog items / Order item", "Self-service requests from the catalog"],
        ["Get Knowledge Articles", "Search the knowledge base (needs the sn_km_api plugin)"]
      )
    ),
    section(
      "flow",
      "A complete flow: incident from a Teams message",
      ol(
        "Trigger: Teams **For a selected message (V2)**.",
        "**Create Record**: table incident, short description from the first line of the message, caller from the user who ran it.",
        "Reply in the Teams thread with the incident number from the result."
      ),
      p("Use an integration account with only the roles the flow needs, because the actions can reach any table that account can.")
    ),
    section(
      "traps",
      "Known issues",
      ul(
        "600 calls per connection per minute.",
        "Create Record ignores the full description field.",
        "Get Records can return Invalid Table in Power Apps; call it from a flow instead.",
        "Only service-now.com instance URLs are supported.",
        "Invalid redirect_uri means the Redirect URL in the ServiceNow OAuth app registry needs updating."
      )
    )
  ],
  faqs: [
    { question: "Is ServiceNow premium?", answer: "Yes in Power Automate, Power Apps and Copilot Studio." },
    { question: "How do I start a flow when an incident changes?", answer: "There's no trigger. Use a scheduled flow with List Records filtered on sys_updated_on, or a ServiceNow business rule that calls an HTTP-triggered flow." },
    { question: "Why can't I read a table?", answer: "The connection's account lacks the role for it. Check its roles in ServiceNow." }
  ],
  relatedTools: ["recurrence-schedule-planner"],
  relatedPatterns: [],
  relatedLinks: [{ href: "/guides/power-automate-teams-quick-start", label: "Teams quick start" }, httpLink],
  sources: [ref("service-now", "ServiceNow connector reference")]
};

export const jiraQuickStart: Guide = {
  slug: "power-automate-jira-quick-start",
  title: "Jira in Power Automate: create issues, comment and react to JQL",
  shortTitle: "Jira quick start",
  description: "Connect a flow to Jira Cloud with an API token, create and edit issues, add comments, move issues through transitions, and start flows from new issues or a JQL query.",
  eyebrow,
  keywords: ["Jira connector Power Automate", "create Jira issue Power Automate", "Jira API token Power Automate", "When a new issue is returned by a JQL query", "Jira transition Power Automate"],
  published,
  updated: published,
  quickAnswer: "Jira is a premium connector. Connect with an API token (your email, the token and your Jira URL) or OAuth; passwords aren't supported. Triggers fire on a new issue, a closed issue or a new result from a JQL query, checking every minute. Create a new issue (V3), Edit Issue (V2), Add comment (V2) and Performs an issue transition do the writing. Create a new issue only fills simple field types, so required complex fields make it fail.",
  sections: [
    section(
      "ops",
      "Triggers and actions",
      table(
        ["Name", "Type"],
        ["When a new issue is created (V2)", "Trigger"],
        ["When a new issue is returned by a JQL query (V2)", "Trigger"],
        ["When an issue is closed (V2)", "Trigger"],
        ["Create a new issue (V3)", "Action"],
        ["Get issue by key (V2) / Get list of issues", "Action"],
        ["Edit Issue (V2) / Add comment (V2)", "Action"],
        ["Get list of Transitions / Performs an issue transition", "Action"]
      )
    ),
    section(
      "flow",
      "A complete flow: notify Teams about high-priority bugs",
      ol(
        "Trigger: **When a new issue is returned by a JQL query (V2)** with the query below.",
        "Post the key, summary and link to a Teams channel."
      ),
      code(`project = APP AND issuetype = Bug AND priority = Highest AND created >= -1d`, "JQL"),
      p("Always bound the JQL with a project or date. An unbounded query returns 400 Bad Request.")
    ),
    section(
      "traps",
      "Known issues",
      ul(
        "100 calls per connection per minute.",
        "A search right after a write may not show the change yet.",
        "Use a valid email as the username for Jira Cloud, or the connection seems to work but fails.",
        "The project picker shows the first 50 projects; use Get projects (V2) for more.",
        "Jira Server behind a firewall isn't supported.",
        "An expired API token gives 400 errors; create a new connection."
      )
    )
  ],
  faqs: [
    { question: "Is Jira premium?", answer: "Yes in Power Automate, Power Apps and Copilot Studio." },
    { question: "Why does Create a new issue fail on a required field?", answer: "The field is a complex type the action can't fill. Make it optional, set a default in Jira, or create the issue with an HTTP call to the Jira REST API." },
    { question: "How do I close an issue?", answer: "Get list of Transitions for the issue, then Performs an issue transition with the ID of the Done transition." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [{ href: "/guides/power-automate-teams-quick-start", label: "Teams quick start" }, licensingLink],
  sources: [ref("jira", "Jira connector reference")]
};

export const slackQuickStart: Guide = {
  slug: "power-automate-slack-quick-start",
  title: "Slack in Power Automate: post messages and manage channels",
  shortTitle: "Slack quick start",
  description: "Post messages to Slack channels from a flow, create and join channels, read messages, and use the current V2 actions instead of the deprecated ones in the Slack connector.",
  eyebrow,
  keywords: ["Slack connector Power Automate", "Post message (V2) Slack", "Power Automate send Slack message", "Slack Create a channel Power Automate"],
  published,
  updated: published,
  quickAnswer: "Slack is a standard connector. Post message (V2) sends a message to a channel, Create a channel makes public or private channels, Join a public channel and List public channels manage them, and the preview actions read messages and replies. The only trigger fires when a file is created in a channel. Use the V2 actions; older Post message, List channels and Create a group are deprecated.",
  sections: [
    section(
      "ops",
      "Triggers and actions",
      table(
        ["Name", "Type"],
        ["When a file is created", "Trigger"],
        ["Post message (V2)", "Action"],
        ["Create a channel", "Action (public or private)"],
        ["Join a public channel / List public channels", "Action"],
        ["List conversation messages / List message replies", "Action (preview)"],
        ["Get user profile", "Action (preview)"],
        ["Set do not disturb", "Action"]
      )
    ),
    section(
      "flow",
      "A complete flow: post new SharePoint requests to Slack",
      ol(
        "Trigger: SharePoint **When an item is created**.",
        "**Post message (V2)**: pick the channel and write the text, with a link to the item."
      ),
      code(`New request from @{triggerOutputs()?['body/Author/DisplayName']}: <@{triggerOutputs()?['body/{Link}']}|@{triggerOutputs()?['body/Title']}>`, "Message text (Slack link syntax)")
    ),
    section(
      "traps",
      "Things to know",
      ul(
        "100 calls per connection per minute; the trigger polls every two minutes.",
        "Keep messages short. The connector's notes give different maximum lengths, and Slack truncates long messages.",
        "Messages are posted as the connected user, so use a dedicated account if posts shouldn't come from you."
      )
    )
  ],
  faqs: [
    { question: "Is Slack premium?", answer: "No, it's standard." },
    { question: "How do I post to a private channel?", answer: "The connection's account must be a member of the private channel before it appears in the list." },
    { question: "Can a flow start when a message is posted?", answer: "Not with this connector. Its only trigger is for new files. Use Slack's own workflows or webhooks to call an HTTP-triggered flow." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [{ href: "/guides/power-automate-sharepoint-quick-start", label: "SharePoint quick start" }, { href: "/guides/power-automate-teams-quick-start", label: "Teams quick start" }],
  sources: [ref("slack", "Slack connector reference")]
};

export const gmailQuickStart: Guide = {
  slug: "power-automate-gmail-quick-start",
  title: "Gmail in Power Automate: send, read and the Google data policy",
  shortTitle: "Gmail quick start",
  description: "Send and read Gmail from a flow, understand why flows with a personal Gmail account can only use some connectors, and work around the trigger's skipped-email issues.",
  eyebrow,
  keywords: ["Gmail connector Power Automate", "Power Automate Gmail send email", "Gmail When a new email arrives", "Gmail connector Google policy", "Gmail flow disabled"],
  published,
  updated: published,
  quickAnswer: "Gmail is a standard connector with one trigger, When a new email arrives, and actions to send, reply, search, read, trash and delete email. With a consumer account (@gmail.com), Google's policy only lets the flow use Google services, built-in actions and a short list of Microsoft connectors such as SharePoint, OneDrive, Excel, Teams and SQL; other flows are saved turned off. Google Workspace accounts aren't limited, and you can lift the limit by using your own Google app.",
  sections: [
    section(
      "ops",
      "Trigger and actions",
      table(
        ["Name", "Type"],
        ["When a new email arrives", "Trigger"],
        ["Send email (V2)", "Action"],
        ["Reply to email (V2)", "Action"],
        ["Search emails / Get email details", "Action"],
        ["Move email to trash / Delete email", "Action"]
      )
    ),
    section(
      "policy",
      "The Google data policy",
      ul(
        "Applies to consumer accounts (@gmail.com and @googlemail.com) on the default shared app.",
        "Allowed with them: Google services, built-in actions such as Control, Data operations, Variables and Schedule, and a limited set of Microsoft connectors.",
        "A flow that mixes Gmail with anything else is saved but turned off.",
        "To avoid it, use a Google Workspace account, or connect with **Bring your own application** and your own Google client ID and secret."
      )
    ),
    section(
      "traps",
      "Limits and known issues",
      ul(
        "60 calls per connection per minute, and a daily work-unit quota; each Send email (V2) uses 100.",
        "The trigger can skip emails when more than 300 arrive in 30 seconds, and can miss some with attachments on Workspace accounts.",
        "Messages up to 35 MB, attachments up to 30 MB."
      )
    )
  ],
  faqs: [
    { question: "Why is my Gmail flow turned off?", answer: "It uses a connector Google's policy doesn't allow with a consumer Gmail account. Use a Workspace account or your own Google app." },
    { question: "Is Gmail premium?", answer: "No, it's standard." },
    { question: "Should I use Gmail for business email?", answer: "Use Office 365 Outlook if your organization is on Microsoft 365. Gmail suits Google Workspace organizations and personal projects." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [{ href: "/guides/power-automate-outlook-quick-start", label: "Outlook quick start" }],
  sources: [ref("gmail", "Gmail connector reference")]
};

export const docusignQuickStart: Guide = {
  slug: "power-automate-docusign-quick-start",
  title: "Docusign in Power Automate: send envelopes and react to signatures",
  shortTitle: "Docusign quick start",
  description: "Send documents for signature from a flow with Docusign templates or files, track envelope status with Connect triggers, and save the signed copy back to SharePoint.",
  eyebrow,
  keywords: ["Docusign connector Power Automate", "Power Automate send for signature", "Create envelope using template", "When an envelope status changes (Connect)", "Docusign SharePoint flow"],
  published,
  updated: published,
  quickAnswer: "The Docusign connector is standard in Power Automate. Create envelope using template with recipients and tabs is the quickest way to send a document, or build one with Create envelope (V2), add recipients and Send envelope. When an envelope status changes (Connect) (V3) starts a flow when it's signed, declined or voided; it needs Docusign Connect enabled on your Docusign account and registers the webhook for you. Avoid actions marked deprecated.",
  sections: [
    section(
      "ops",
      "Triggers and actions",
      table(
        ["Name", "Type"],
        ["When an envelope status changes (Connect) (V3)", "Trigger"],
        ["When a Docusign Connect event occurs (Account-level)", "Trigger"],
        ["Create envelope using template with recipients and tabs", "Action"],
        ["Create envelope (V2) / Add recipient to an envelope (V2)", "Action"],
        ["Send envelope / Resend the envelope / Void the envelope", "Action"],
        ["List envelopes", "Action (up to 1,000)"],
        ["Generate Embedded Signing URL (V2)", "Action"]
      )
    ),
    section(
      "flow",
      "A complete flow: contract signing from SharePoint",
      ol(
        "Trigger: SharePoint **For a selected item**.",
        "**Create envelope using template with recipients and tabs**: pick the template, set the signer's name and email from the item.",
        "Store the envelope ID on the item.",
        "A second flow on **When an envelope status changes (Connect) (V3)** finds the item by envelope ID, saves the signed document and sets the status."
      )
    ),
    section(
      "traps",
      "Things to know",
      ul(
        "250 calls per connection per minute.",
        "Connect triggers need Docusign Connect on your plan. Ask your Docusign admin if the trigger won't save.",
        "Several older actions are marked deprecated. Use the V2 and current versions."
      ),
      note("Your Docusign plan is billed separately. Each envelope a flow sends counts against it.")
    )
  ],
  faqs: [
    { question: "Is Docusign premium in Power Automate?", answer: "No, it's standard, but you need a Docusign account and plan." },
    { question: "Why doesn't my status trigger fire?", answer: "Docusign Connect isn't enabled for the account, or the connection's user lacks permission to configure it." },
    { question: "Can users sign inside a Power App?", answer: "Generate Embedded Signing URL (V2) returns a signing link you can open from the app." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [{ href: "/guides/power-automate-sharepoint-quick-start", label: "SharePoint quick start" }, { href: "/guides/power-automate-approvals-quick-start", label: "Approvals quick start" }],
  sources: [ref("docusign", "Docusign connector reference")]
};

export const pushNotificationQuickStart: Guide = {
  slug: "power-automate-power-apps-notification-quick-start",
  title: "Send push notifications to the Power Apps mobile app from a flow",
  shortTitle: "Power Apps Notification quick start",
  description: "Use the Power Apps Notification V2 connector to send a push notification that opens a canvas or model-driven app on a phone, pass parameters to open the right record, and replace the deprecated Notifications connector.",
  eyebrow,
  keywords: ["Power Apps Notification V2", "Send push notification V2", "Power Apps mobile push notification", "Param() push notification", "Notifications connector deprecated"],
  published,
  updated: published,
  quickAnswer: "Power Apps Notification V2 has one action, Send push notification V2, which sends a notification to users of the Power Apps mobile app and opens your app when they tap it. For a canvas app, pass JSON parameters such as { \"CaseID\": 42 } and read them in the app with Param(\"CaseID\"). For a model-driven app, choose the table, form or view and row ID. Recipients must have opened the app on that device in the last 30 days, be signed in and allow notifications.",
  sections: [
    section(
      "send",
      "Send a notification",
      ol(
        "In a flow, add **Send push notification V2**.",
        "Pick the app, then the recipients: a user's email or a security group.",
        "Write the **Message**.",
        "For a canvas app, add **Parameters** as JSON. For a model-driven app, set the table, form or view, and row ID."
      ),
      code(`{ "CaseID": 42 }`, "Parameters")
    ),
    section(
      "open",
      "Open the right screen",
      code(`// App.StartScreen
If(
    !IsBlank(Param("CaseID")),
    CaseDetailScreen,
    HomeScreen
)

// CaseDetailScreen.OnVisible
Set(varCase, LookUp(Cases, ID = Value(Param("CaseID"))))`, "Canvas app"),
      p("Param() always returns text, so convert numbers with Value().")
    ),
    section(
      "requirements",
      "Requirements and limits",
      ul(
        "Recipients need the Power Apps mobile app, must have opened your app in the last 30 days, be signed in and allow notifications.",
        "One flow action sends to one user or security group at a time.",
        "Notifications to views aren't supported for the Sales app."
      ),
      note("The older Notifications connector (Send me a mobile notification, Send me an email notification) is deprecated. Move email notices to Office 365 Outlook and phone alerts to this connector or Teams.")
    )
  ],
  faqs: [
    { question: "Why didn't the notification arrive?", answer: "The user hasn't opened the app on that phone in the last 30 days, isn't signed in, or blocked notifications for Power Apps." },
    { question: "Is it premium?", answer: "No, it's standard." },
    { question: "Can I notify someone on the web?", answer: "Push notifications are for the mobile app. Use Teams or email for desktop users." }
  ],
  relatedTools: ["power-fx-formatter"],
  relatedPatterns: ["teams-channel-notification-deep-link-to-app"],
  relatedLinks: [{ href: "/guides/power-automate-teams-quick-start", label: "Teams quick start" }, { href: "/guides/power-automate-outlook-quick-start", label: "Outlook quick start" }],
  sources: [ref("powerappsnotificationv2", "Power Apps Notification V2 connector reference"), learnDoc("power-apps/mobile/power-apps-mobile-notification", "Create push notifications for the Power Apps mobile app"), ref("flowpush", "Notifications connector reference (deprecated)")]
};

export const azureAutomationQuickStart: Guide = {
  slug: "power-automate-azure-automation-quick-start",
  title: "Azure Automation in Power Automate: run a runbook and get its output",
  shortTitle: "Azure Automation quick start",
  description: "Start an Azure Automation runbook from a flow with Create job, pass parameters, wait for the result, read the job output, and pick an authentication type.",
  eyebrow,
  keywords: ["Azure Automation connector Power Automate", "run runbook from Power Automate", "Create job Azure Automation", "Get job output Power Automate", "PowerShell from Power Automate"],
  published,
  updated: published,
  quickAnswer: "Azure Automation is a premium connector with three actions: Create job, Get status of job and Get job output. Create job starts a runbook with parameters, in Azure or on a hybrid worker, and can wait for it to finish. Use it to run PowerShell your flow can't, such as Exchange or on-premises admin tasks. Connect with OAuth, a service principal or managed identity; guest users aren't supported.",
  sections: [
    section(
      "ops",
      "The three actions",
      table(
        ["Action", "What it does"],
        ["Create job", "Starts a runbook with input parameters, optionally on a hybrid worker group"],
        ["Get status of job", "Returns the job's status, such as Running or Completed"],
        ["Get job output", "Returns what the runbook wrote to output"]
      )
    ),
    section(
      "flow",
      "A complete flow: set a mailbox's out-of-office from a form",
      ol(
        "Trigger: Microsoft Forms **When a new response is submitted**, then **Get response details**.",
        "**Create job**: subscription, resource group, Automation account, runbook, and the parameters from the form. Leave **Wait for Job** on.",
        "**Get job output** with the job ID.",
        "Email the requester the result."
      ),
      code(`param(
    [Parameter(Mandatory=$true)][string]$Mailbox,
    [Parameter(Mandatory=$true)][string]$Message
)
Connect-ExchangeOnline -ManagedIdentity -Organization contoso.onmicrosoft.com
Set-MailboxAutoReplyConfiguration -Identity $Mailbox -AutoReplyState Enabled -InternalMessage $Message
Write-Output "Done for $Mailbox"`, "Runbook (PowerShell)")
    ),
    section(
      "traps",
      "Things to know",
      ul(
        "1,200 calls per connection per minute.",
        "Only subscriptions in the user's home tenant are supported; guest users should use a service principal.",
        "A runbook that runs longer than the flow's action timeout should be started without waiting, then checked with Get status of job in a Do until loop."
      )
    )
  ],
  faqs: [
    { question: "Is Azure Automation premium?", answer: "Yes in Power Automate, Power Apps and Copilot Studio." },
    { question: "Why is Get job output empty?", answer: "The runbook didn't use Write-Output, or the job hadn't finished. Wait for the job or check its status first." },
    { question: "Runbook or desktop flow?", answer: "Runbooks for scripts and admin tasks with APIs or PowerShell modules. Desktop flows for apps that only have a user interface." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [httpLink, licensingLink],
  sources: [ref("azureautomation", "Azure Automation connector reference")]
};

export const connectorQuickStarts6b: Guide[] = [
  gatewayMakerGuide,
  sftpQuickStart,
  salesforceQuickStart,
  serviceNowQuickStart,
  jiraQuickStart,
  slackQuickStart,
  gmailQuickStart,
  docusignQuickStart,
  pushNotificationQuickStart,
  azureAutomationQuickStart
];
