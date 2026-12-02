import { code, learnDoc, note, ol, p, section, table, ul, type Guide } from "./types";

// Connector quick starts (batch 6, part 1).
// Checked on 2026-12-02 against the connector reference pages for Word Online (Business), Microsoft To-Do (Business),
// Microsoft Entra ID, Office 365 Groups, OneNote (Business), Microsoft Bookings, Shifts for Microsoft Teams,
// Azure Blob Storage, Azure DevOps and File System.

const published = "2026-12-02";
const eyebrow = "Power Automate connectors";
const ref = (id: string, label: string) => learnDoc(`connectors/${id}/`, label);
const limitsLink = { href: "/guides/power-automate-limits", label: "Power Automate limits" };
const licensingLink = { href: "/guides/power-platform-licensing-for-makers", label: "Licensing for makers" };

export const wordQuickStart: Guide = {
  slug: "power-automate-word-online-quick-start",
  title: "Word Online (Business) in Power Automate: fill a template and convert to PDF",
  shortTitle: "Word connector quick start",
  description: "Use the Word Online (Business) connector to fill a Word template from a flow, save it, and convert it to PDF, with the template rules, the premium licence and the known limits that trip people up.",
  eyebrow,
  keywords: ["Populate a Microsoft Word template", "Power Automate Word template", "Convert Word Document to PDF", "Word Online Business connector", "Power Automate generate document"],
  published,
  updated: published,
  quickAnswer: "Word Online (Business) has three actions and no triggers: Populate a Microsoft Word template, Convert Word Document to PDF, and Create a Microsoft Word document with the given content. Build the template in desktop Word with plain text, picture, combo box, drop-down and repeating section content controls, each with a unique title. The connector is premium in Power Automate and Power Apps, takes files up to 10 MB, and allows 100 calls per connection per minute.",
  sections: [
    section(
      "template",
      "Build the template",
      ol(
        "In desktop Word on Windows, turn on the **Developer** tab.",
        "Insert a **Plain Text** content control for each field, and give each a unique **Title** in Properties. The title becomes the field name in the flow.",
        "Use a **Repeating Section** content control around a table row for lists such as order lines.",
        "Save the .docx to SharePoint or OneDrive for Business."
      ),
      note("Rich text, date picker, check box, building block gallery and legacy form controls aren't supported, and images in headers aren't filled. Templates can't be created on a Mac.")
    ),
    section(
      "actions",
      "The three actions",
      table(
        ["Action", "What it does"],
        ["Populate a Microsoft Word template", "Fills the content controls and returns the document's content"],
        ["Convert Word Document to PDF", "Returns a PDF of a .docx stored in SharePoint or OneDrive"],
        ["Create a Microsoft Word document with the given content", "Builds a document from content you pass in"]
      )
    ),
    section(
      "flow",
      "A complete flow: a PDF letter for each new list item",
      ol(
        "Trigger: SharePoint **When an item is created**.",
        "**Populate a Microsoft Word template**: pick the library and template, then map list columns to the fields.",
        "OneDrive or SharePoint **Create file**: name it with the item ID and `.docx`, content from the previous step.",
        "**Convert Word Document to PDF**: point it at the file you just created.",
        "**Create file** again with the PDF content, or attach it to **Send an email (V2)**."
      ),
      code(`concat('Letter-', triggerOutputs()?['body/ID'], '.docx')`, "File name"),
      p("A newly created file can take about a minute to be available. If the PDF step says the file isn't found, add a short **Delay** or a retry policy.")
    ),
    section(
      "limits",
      "Limits worth knowing",
      ul(
        "Input files up to 10 MB, and conversion times out after 2 minutes.",
        "Only one mailto address per hyperlink, and images don't resize to fit.",
        "Files with a Confidential or Highly Confidential label can't be converted to PDF.",
        "The populate action fails if conditional access requires MFA for the connection.",
        "SharePoint Server (on-premises) isn't supported."
      )
    )
  ],
  faqs: [
    { question: "Is the Word connector premium?", answer: "Yes in Power Automate, Power Apps and Copilot Studio. It's standard only in Logic Apps." },
    { question: "Why is a field missing in the flow?", answer: "The content control has no title, a duplicate title, or an unsupported control type. Fix it in desktop Word and reselect the template." },
    { question: "Can I convert a file without saving it first?", answer: "No. Convert Word Document to PDF reads a file from SharePoint or OneDrive, so create the .docx first." }
  ],
  relatedTools: ["power-automate-expression-builder"],
  relatedPatterns: ["populate-word-template-convert-pdf-power-automate"],
  relatedLinks: [{ href: "/guides/power-automate-sharepoint-quick-start", label: "SharePoint connector quick start" }, licensingLink],
  sources: [ref("wordonlinebusiness", "Word Online (Business) connector reference")]
};

export const todoQuickStart: Guide = {
  slug: "power-automate-microsoft-to-do-quick-start",
  title: "Microsoft To Do in Power Automate: add to-dos from email, forms and lists",
  shortTitle: "To Do connector quick start",
  description: "Create, update and list Microsoft To Do tasks from a flow with the To-Do (Business) connector, use the current V2 and V3 actions, and avoid the deprecated ones.",
  eyebrow,
  keywords: ["Power Automate Microsoft To Do", "Add a to-do (V3)", "To-Do Business connector", "flagged email to To Do", "Power Automate create task To Do"],
  published,
  updated: published,
  quickAnswer: "Use Microsoft To-Do (Business), a standard connector. Add a to-do (V3) creates a task in a list you pick, Update to-do (V2) changes it, and List to-do's by folder (V2) reads a list. The triggers fire when a to-do is created or updated in a specific folder (V2). Avoid any action or trigger without a version number: they used the old Outlook Tasks API, which stopped returning data in February 2023. The connection reads the To Do of the person who signed in.",
  sections: [
    section(
      "ops",
      "Triggers and actions to use",
      table(
        ["Name", "Type"],
        ["When a new to-do in a specific folder is created (V2)", "Trigger"],
        ["When a to-do in a specific folder is updated (V2)", "Trigger"],
        ["Add a to-do (V3)", "Action"],
        ["Get a to-do (V3)", "Action"],
        ["Update to-do (V2) / Delete to-do (V2)", "Action"],
        ["List to-do's by folder (V2)", "Action"],
        ["Create a to-do list (V2) / List all to-do lists (V2)", "Action"]
      ),
      p("Triggers check every two minutes, so a run can start a little after the change. The connection allows 100 calls per minute.")
    ),
    section(
      "flow",
      "A complete flow: a to-do for each flagged email",
      ol(
        "Trigger: Office 365 Outlook **When an email is flagged (V4)**.",
        "**Add a to-do (V3)**: pick the list, set **Title** to the subject and **Body content** to a short preview and the sender.",
        "Set **Due Date** if you want, for example three days out."
      ),
      code(`addDays(utcNow(), 3)`, "Due Date")
    ),
    section(
      "limits",
      "Things to know",
      ul(
        "To Do is personal. A flow can't add to-dos to someone else's lists. For shared team work, use [Planner](/guides/power-automate-planner-quick-start).",
        "Assigned to, owner and extended properties aren't available through the To Do API.",
        "Not available in GCC High, DoD or China clouds."
      )
    )
  ],
  faqs: [
    { question: "Why does my old To Do flow return nothing?", answer: "It uses an unversioned or deprecated action built on the retired Outlook Tasks API. Replace it with the V2 or V3 version." },
    { question: "Can I assign a to-do to a colleague?", answer: "No. Use Planner, which supports assignees." },
    { question: "Is it premium?", answer: "No, it's a standard connector." }
  ],
  relatedTools: ["date-format-tester"],
  relatedPatterns: [],
  relatedLinks: [{ href: "/guides/power-automate-planner-quick-start", label: "Planner connector quick start" }, { href: "/guides/power-automate-outlook-quick-start", label: "Outlook connector quick start" }],
  sources: [ref("todo", "Microsoft To-Do (Business) connector reference")]
};

export const entraQuickStart: Guide = {
  slug: "power-automate-microsoft-entra-id-quick-start",
  title: "Microsoft Entra ID in Power Automate: users, groups and membership",
  shortTitle: "Entra ID connector quick start",
  description: "Create and update users, add people to security groups and check membership from a flow with the Microsoft Entra ID connector, including the permissions it needs and what it can't do.",
  eyebrow,
  keywords: ["Microsoft Entra ID connector", "Azure AD connector Power Automate", "Add user to group Power Automate", "Check group membership (V2)", "Power Automate create user"],
  published,
  updated: published,
  quickAnswer: "The Microsoft Entra ID connector (formerly Azure AD) is standard and has actions only, no triggers. Use Add user to group, Get group members, Check group membership (V2), Get groups of a user (V2), Create user and Update user. The signed-in account needs Entra permissions to change the users and groups involved, and connections can't be shared. It doesn't work with mail-enabled security groups or role-assignable groups.",
  sections: [
    section(
      "actions",
      "Useful actions",
      table(
        ["Action", "Use it for"],
        ["Add user to group", "Onboarding: put a new starter in security groups"],
        ["Get group members", "Reports and approvals that go to a group"],
        ["Check group membership (V2)", "Branching on whether someone is in a group"],
        ["Get groups of a user (V2)", "Auditing a person's access"],
        ["Create user / Update user", "Provisioning and keeping job titles or departments in sync"]
      ),
      p("The old Check group membership and Get groups of a user actions are deprecated. Use the V2 versions.")
    ),
    section(
      "flow",
      "A complete flow: approve access to an app's security group",
      ol(
        "Trigger: Microsoft Forms **When a new response is submitted**, then **Get response details**.",
        "**Start and wait for an approval** sent to the app owner.",
        "If approved, **Add user to group** with the group's object ID and the responder's user ID or UPN.",
        "Email the requester the outcome."
      ),
      p("Use a security group that controls an environment or app, and let the flow be the only way people join it.")
    ),
    section(
      "limits",
      "Limits",
      ul(
        "200 calls per connection per minute.",
        "Custom (extension) attributes aren't returned.",
        "Mail-enabled security groups and groups that can be assigned roles aren't supported. Use Office 365 Groups or Exchange for mail groups.",
        "Conditional access that requires MFA on the connection can break it."
      )
    )
  ],
  faqs: [
    { question: "Is the Entra ID connector premium?", answer: "No, it's standard." },
    { question: "Why do I get Authorization_RequestDenied?", answer: "The connection's account doesn't have permission to change that user or group. Use an account with the right Entra role." },
    { question: "Can I add someone to a Microsoft 365 group?", answer: "Use the Office 365 Groups connector's Add member to group for Microsoft 365 groups." }
  ],
  relatedTools: [],
  relatedPatterns: ["check-microsoft-365-group-membership-power-apps", "environment-security-group-restrict-access"],
  relatedLinks: [{ href: "/guides/power-automate-office-365-groups-quick-start", label: "Office 365 Groups connector quick start" }, { href: "/guides/power-automate-approvals-quick-start", label: "Approvals quick start" }],
  sources: [ref("azuread", "Microsoft Entra ID connector reference")]
};

export const groupsQuickStart: Guide = {
  slug: "power-automate-office-365-groups-quick-start",
  title: "Office 365 Groups in Power Automate: members, group calendars and Graph calls",
  shortTitle: "Office 365 Groups quick start",
  description: "Add and remove Microsoft 365 group members, react to membership changes, list members for approvals and notices, add group calendar events, and call Graph with Send an HTTP request V2.",
  eyebrow,
  keywords: ["Office 365 Groups connector", "Add member to group Power Automate", "List group members Power Automate", "When a group member is added or removed", "Send an HTTP request V2 Office 365 Groups"],
  published,
  updated: published,
  quickAnswer: "Office 365 Groups is a standard connector for Microsoft 365 groups. List group members, Add member to group and Remove member from group cover most needs, and When a group member is added or removed starts a flow on membership changes. Send an HTTP request V2 calls Microsoft Graph for things the actions don't cover, with limited permissions. It can't change mail-enabled security groups or distribution lists.",
  sections: [
    section(
      "ops",
      "Triggers and actions",
      table(
        ["Name", "Type"],
        ["When a group member is added or removed", "Trigger"],
        ["When there is a new event", "Trigger"],
        ["List group members", "Action"],
        ["Add member to group / Remove member from group", "Action"],
        ["List groups", "Action"],
        ["Create a group event (V2)", "Action"],
        ["Send an HTTP request V2", "Action"]
      ),
      p("Triggers check every two minutes. The membership trigger can replay changes it has already sent, so make the flow safe to run twice for the same person.")
    ),
    section(
      "flow",
      "A complete flow: welcome new team members",
      ol(
        "Trigger: **When a group member is added or removed**, pick the group.",
        "Add a **Condition** that checks the change is an addition, not a removal.",
        "Use Office 365 Users **Get user profile (V2)** with the member's ID.",
        "Post a welcome in Teams or send an email with links to the team's resources."
      ),
      p("For List group members, turn on **Pagination** in the action's settings to get more than the first page. Don't follow `@odata.nextLink` yourself.")
    ),
    section(
      "limits",
      "Limits",
      ul(
        "100 calls per connection per minute.",
        "Mail-enabled security groups and distribution lists can't be updated; use the Exchange admin center.",
        "Role-assignable groups aren't supported.",
        "Send an HTTP request V2 only has some Graph permissions, so some calls fail with Forbidden."
      )
    )
  ],
  faqs: [
    { question: "Office 365 Groups or Entra ID connector?", answer: "Office 365 Groups for Microsoft 365 groups (Teams, SharePoint sites). Entra ID for security groups and user accounts." },
    { question: "Why does List group members stop at 100?", answer: "Turn on Pagination in the action's settings and set a threshold." },
    { question: "Is it premium?", answer: "No, it's standard." }
  ],
  relatedTools: ["parse-json-schema-generator"],
  relatedPatterns: ["check-microsoft-365-group-membership-power-apps"],
  relatedLinks: [{ href: "/guides/power-automate-microsoft-entra-id-quick-start", label: "Entra ID connector quick start" }, { href: "/guides/power-automate-teams-quick-start", label: "Teams connector quick start" }],
  sources: [ref("office365groups", "Office 365 Groups connector reference")]
};

export const oneNoteQuickStart: Guide = {
  slug: "power-automate-onenote-quick-start",
  title: "OneNote (Business) in Power Automate: create pages from emails, forms and meetings",
  shortTitle: "OneNote connector quick start",
  description: "Create OneNote pages and sections from a flow with HTML, set the page title, react to new pages, and know the account and region limits of the OneNote (Business) connector.",
  eyebrow,
  keywords: ["OneNote Business connector", "Power Automate create OneNote page", "Create page in a section", "OneNote page title Power Automate", "Create a page in Quick Notes"],
  published,
  updated: published,
  quickAnswer: "OneNote (Business) is standard. Create page in a section takes HTML as the page content, and the page title comes from a title tag in that HTML, because there is no title box. Create a page in Quick Notes drops a page into the default notebook. Triggers fire on a new page, section or section group, and check only every 20 minutes. The connection sees only notebooks the signed-in account can open.",
  sections: [
    section(
      "ops",
      "Triggers and actions",
      table(
        ["Name", "Type"],
        ["When a new page is created in a section", "Trigger"],
        ["When a new section is created", "Trigger"],
        ["Create page in a section", "Action"],
        ["Create a page in Quick Notes", "Action"],
        ["Create section in a notebook", "Action"],
        ["Get page content / Update page content", "Action"],
        ["Get sections in notebook", "Action"]
      )
    ),
    section(
      "flow",
      "A complete flow: meeting notes page from a calendar event",
      ol(
        "Trigger: Office 365 Outlook **When an upcoming event is starting soon (V3)**.",
        "**Create page in a section**: pick the notebook and section, and build the HTML below."
      ),
      code(`<html>
  <head><title>@{triggerOutputs()?['body/subject']}</title></head>
  <body>
    <p>Start: @{triggerOutputs()?['body/start']}</p>
    <h2>Agenda</h2><p></p>
    <h2>Actions</h2><p></p>
  </body>
</html>`, "Page content")
    ),
    section(
      "limits",
      "Limits",
      ul(
        "100 calls per connection per minute; triggers poll every 20 minutes.",
        "Get page content isn't supported in Power Apps.",
        "Create a page in Quick Notes isn't available in GCC, GCC High, Azure Government or China clouds.",
        "Notebook names can't contain `* \" : < > ? / | %`.",
        "A custom section value must be the section's API URL, not its name."
      )
    )
  ],
  faqs: [
    { question: "How do I set the page title?", answer: "Put a <title> tag in the head of the HTML you send." },
    { question: "Why can't I see a team notebook?", answer: "The connection's account can't open it. Sign in with an account that has access." },
    { question: "Is it premium?", answer: "No, it's standard." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [{ href: "/guides/power-automate-outlook-calendar-quick-start", label: "Outlook calendar quick start" }],
  sources: [ref("onenote", "OneNote (Business) connector reference")]
};

export const bookingsQuickStart: Guide = {
  slug: "power-automate-microsoft-bookings-quick-start",
  title: "Microsoft Bookings in Power Automate: react to new, changed and cancelled appointments",
  shortTitle: "Bookings connector quick start",
  description: "Start a flow when a Microsoft Bookings appointment is created, updated or cancelled, send the details to a list or Teams, and know the Bookings admin and five-flow limits.",
  eyebrow,
  keywords: ["Microsoft Bookings Power Automate", "When a appointment is Created Bookings", "Bookings connector", "Bookings appointment to SharePoint list"],
  published,
  updated: published,
  quickAnswer: "The Microsoft Bookings connector (preview, standard) is almost all triggers: an appointment is created, updated or cancelled. Its one action lists the booking businesses you administer. Only a Bookings admin of that business can create the triggers, each Bookings mailbox supports at most five flows, and you need a licence that includes Bookings. Use the trigger data to log appointments, notify staff or send custom follow-ups.",
  sections: [
    section(
      "ops",
      "Triggers and action",
      table(
        ["Name", "Type"],
        ["When a appointment is Created", "Trigger"],
        ["When an Appointment is Updated", "Trigger"],
        ["When an appointment is Cancelled", "Trigger"],
        ["List Booking Businesses where user is an admin", "Action"]
      ),
      p("The trigger names are spelled as Microsoft wrote them. Search for \"appointment\" in the designer.")
    ),
    section(
      "flow",
      "A complete flow: log bookings to a SharePoint list",
      ol(
        "Trigger: **When a appointment is Created**, pick the booking mailbox.",
        "SharePoint **Create item** with the customer name, email, service and start time.",
        "Add a second flow on **When an appointment is Cancelled** that finds the item with **Get items** and a filter on the appointment ID, then updates its status."
      ),
      p("Store the appointment ID on the list item. It's the only reliable way to match later updates and cancellations.")
    ),
    section(
      "limits",
      "Known issues",
      ul(
        "Only Bookings admins can create triggers, not tenant admins who aren't Bookings admins.",
        "At most five flows per Bookings mailbox.",
        "Errors such as Staff not part of Bookings Business or Invalid authority mean the account isn't an admin of that booking business.",
        "Cancel Reason isn't filled in for one-to-one bookings.",
        "100 calls per connection per minute."
      )
    )
  ],
  faqs: [
    { question: "Can a flow create a booking?", answer: "Not with this connector, which has no create action. Use Microsoft Graph's Bookings API through a premium HTTP or custom connector." },
    { question: "Why can't I pick my booking page?", answer: "Your account must be an admin of that booking business in Bookings." },
    { question: "Is it premium?", answer: "No, it's standard, and it's in preview." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [{ href: "/guides/power-automate-sharepoint-quick-start", label: "SharePoint connector quick start" }],
  sources: [ref("microsoftbookings", "Microsoft Bookings connector reference")]
};

export const shiftsQuickStart: Guide = {
  slug: "power-automate-shifts-quick-start",
  title: "Shifts for Microsoft Teams in Power Automate: schedules, swaps and time off",
  shortTitle: "Shifts connector quick start",
  description: "Create and read shifts, approve time off and swap requests, and react to schedule changes in Teams Shifts from a flow with the Shifts for Microsoft Teams connector.",
  eyebrow,
  keywords: ["Shifts for Microsoft Teams connector", "Power Automate Shifts", "Approve a Time Off request", "Create a new Shift Power Automate", "Teams Shifts automation"],
  published,
  updated: published,
  quickAnswer: "Shifts for Microsoft Teams is a standard connector with triggers for shifts, swap requests, time-off requests, offer-shift requests and open-shift requests being created, updated or deleted. Actions create, read and delete shifts and open shifts, and approve or decline requests. Everything works on one team's schedule, which must already exist. Triggers aren't supported in GCC.",
  sections: [
    section(
      "ops",
      "Triggers and actions",
      table(
        ["Name", "Type"],
        ["When a Shift is created, updated or deleted", "Trigger"],
        ["When a Time Off request is created, updated or deleted", "Trigger"],
        ["When a Swap Shifts request is created, updated or deleted", "Trigger"],
        ["Create a new Shift / Get a Shift / Delete a Shift", "Action"],
        ["List all Shifts in a team", "Action"],
        ["Create a new Open Shift / List all Open Shifts in a team", "Action"],
        ["Approve a Time Off request / Approve a Swap Shifts request", "Action"]
      )
    ),
    section(
      "flow",
      "A complete flow: auto-approve short time off",
      ol(
        "Trigger: **When a Time Off request is created, updated or deleted**, pick the team.",
        "Add a **Condition** that the request is new and the time off is one day or less.",
        "If true, **Approve a Time Off request** with a message. Otherwise post it to the manager in Teams."
      ),
      code(`dateDifference(<start date>, <end date>)`, "Length of the request (pick the dates from the trigger)")
    ),
    section(
      "limits",
      "Limits",
      ul(
        "100 calls per connection per minute.",
        "Triggers aren't supported in GCC.",
        "The connection's account needs permission to manage the team's schedule to approve requests or change shifts."
      ),
      note("To sync with a workforce management system, Microsoft also offers dedicated Shifts connectors managed by admins. Use flows for lighter rules like the one above.")
    )
  ],
  faqs: [
    { question: "Why can't I see my team?", answer: "The team has no Shifts schedule yet, or your account isn't a member. Open Shifts in Teams and create the schedule first." },
    { question: "Can I bulk-create a rota?", answer: "Yes. Read rows from Excel or SharePoint and call Create a new Shift in an Apply to each, keeping within 100 calls a minute." },
    { question: "Is it premium?", answer: "No, it's standard." }
  ],
  relatedTools: ["date-format-tester"],
  relatedPatterns: [],
  relatedLinks: [{ href: "/guides/power-automate-teams-quick-start", label: "Teams connector quick start" }, { href: "/guides/power-automate-approvals-quick-start", label: "Approvals quick start" }],
  sources: [ref("shifts", "Shifts for Microsoft Teams connector reference")]
};

export const blobQuickStart: Guide = {
  slug: "power-automate-azure-blob-storage-quick-start",
  title: "Azure Blob Storage in Power Automate: upload, read and share files",
  shortTitle: "Azure Blob Storage quick start",
  description: "Connect a flow to Azure Blob Storage, upload and read blobs, react to new files, create SAS links for sharing, and pick an authentication type, with the V2 actions and the known limits.",
  eyebrow,
  keywords: ["Azure Blob Storage Power Automate", "Create blob (V2)", "Create SAS URI by path", "When a blob is added or modified", "Power Automate archive to blob"],
  published,
  updated: published,
  quickAnswer: "Azure Blob Storage is premium in Power Automate and Power Apps. Use the V2 actions: Create blob (V2), Get blob content (V2), Lists blobs (V2), Copy blob (V2), Delete blob (V2) and Create SAS URI by path (V2). The trigger When a blob is added or modified (properties only) (V2) watches one folder, not its subfolders. Connect with an access key, Microsoft Entra ID or a service principal. Storage accounts behind a firewall aren't supported from Power Platform.",
  sections: [
    section(
      "connect",
      "Pick how to connect",
      table(
        ["Authentication", "Shareable", "Notes"],
        ["Access key", "Yes", "Storage account name and key; simple, but the key opens the whole account"],
        ["Microsoft Entra ID integrated", "No", "Uses the signed-in user's Azure RBAC role on the storage"],
        ["Service principal", "No", "An app registration with a role on the storage account"],
        ["Client certificate", "Yes", "Certificate-based app authentication"]
      ),
      p("The deprecated (non-V2) actions don't work with Entra ID connections. Use V2 throughout.")
    ),
    section(
      "flow",
      "A complete flow: archive SharePoint files to blob storage",
      ol(
        "Trigger: SharePoint **When a file is created (properties only)** in a library.",
        "SharePoint **Get file content**.",
        "**Create blob (V2)**: storage account, container path such as `/archive/2026`, blob name from the file name, content from the previous step.",
        "Optionally **Create SAS URI by path (V2)** to send a time-limited link."
      )
    ),
    section(
      "limits",
      "Limits",
      ul(
        "1,500 calls per connection per minute (150 for Extract archive to folder).",
        "100 MB per message; Copy blob (V2) to another account is limited to 50 MB.",
        "Blob names and paths can't contain URL-encoded characters.",
        "No on-premises data gateway support, and firewalled storage accounts aren't reachable from Power Platform.",
        "The trigger skips subfolders and can pick up files late.",
        "Create SAS URI by path ignores the start time you set."
      )
    )
  ],
  faqs: [
    { question: "Why do I get 403 from my storage account?", answer: "Its firewall only allows selected networks. Power Platform isn't supported there; allow public access with key or Entra ID authentication, or use a different integration." },
    { question: "Is Azure Blob Storage premium?", answer: "Yes in Power Automate, Power Apps and Copilot Studio." },
    { question: "Why doesn't the trigger see files in subfolders?", answer: "It only watches the folder you pick. Add a flow per folder, or list blobs on a schedule with Lists blobs (V2)." }
  ],
  relatedTools: ["power-automate-expression-builder"],
  relatedPatterns: [],
  relatedLinks: [licensingLink, limitsLink],
  sources: [ref("azureblob", "Azure Blob Storage connector reference")]
};

export const devOpsQuickStart: Guide = {
  slug: "power-automate-azure-devops-quick-start",
  title: "Azure DevOps in Power Automate: work items, pull requests and pipelines",
  shortTitle: "Azure DevOps quick start",
  description: "Create and update work items, react to pull requests, pushes and builds, run a pipeline and call the Azure DevOps REST API from a flow, with authentication options and known issues.",
  eyebrow,
  keywords: ["Azure DevOps connector Power Automate", "Create a work item Power Automate", "When a work item is updated", "Run a pipeline Power Automate", "Send an HTTP request to Azure DevOps"],
  published,
  updated: published,
  quickAnswer: "Azure DevOps is a premium connector in Power Automate. Triggers fire when a work item is created, updated or closed, when a pull request is created or closed, when code is pushed and when a build completes. Actions create and update work items, create pull requests, run a pipeline and send any REST call with Send an HTTP request to Azure DevOps. Connections sign in with Entra ID or a service principal; personal access tokens aren't supported.",
  sections: [
    section(
      "ops",
      "Triggers and actions",
      table(
        ["Name", "Type"],
        ["When a work item is created / updated / closed", "Trigger"],
        ["When a pull request is created / closed (Git)", "Trigger"],
        ["When code is pushed (Git)", "Trigger"],
        ["When a build completes", "Trigger"],
        ["Create a work item / Update a work item", "Action"],
        ["Get work item details", "Action"],
        ["Create a pull request", "Action"],
        ["Run a pipeline", "Action"],
        ["Send an HTTP request to Azure DevOps", "Action"]
      ),
      p("Older work item triggers marked deprecated still appear. Pick the ones without the label.")
    ),
    section(
      "flow",
      "A complete flow: turn a Teams request into a bug",
      ol(
        "Trigger: Microsoft Forms **When a new response is submitted** (or a Teams message action).",
        "**Create a work item**: organization, project, type Bug, title and description from the form.",
        "Post the new work item link back to the requester."
      ),
      note("Images in Repro Steps have limits, and Create a work item can occasionally return 404. Add a retry policy and keep descriptions as text.")
    ),
    section(
      "limits",
      "Known issues",
      ul(
        "300 calls per connection per minute.",
        "When a work item is updated doesn't fire for link-only changes.",
        "Some fields aren't returned in work item responses; use Send an HTTP request to Azure DevOps to read them.",
        "Personal access tokens aren't supported. User connections act with that user's permissions.",
        "Organizations in several directories only work in the home tenant."
      )
    )
  ],
  faqs: [
    { question: "Is the Azure DevOps connector premium?", answer: "Yes in Power Automate, Power Apps and Copilot Studio." },
    { question: "How do I read a custom field?", answer: "Use Send an HTTP request to Azure DevOps with the work items REST API and parse the fields in the JSON." },
    { question: "Can a flow deploy a solution?", answer: "Run a pipeline can start a pipeline that uses Power Platform Build Tools. The deployment logic lives in the pipeline, not in the flow." }
  ],
  relatedTools: ["parse-json-schema-generator"],
  relatedPatterns: ["azure-devops-pipeline-power-platform-build-tools"],
  relatedLinks: [licensingLink, { href: "/guides/power-automate-http-quick-start", label: "HTTP quick start" }],
  sources: [ref("visualstudioteamservices", "Azure DevOps connector reference")]
};

export const fileSystemQuickStart: Guide = {
  slug: "power-automate-file-system-quick-start",
  title: "File System in Power Automate: read and write files on a network share",
  shortTitle: "File System quick start",
  description: "Use the File System connector and an on-premises data gateway to watch a Windows folder or network share, read files, write output and move files to SharePoint, with the size and timeout limits.",
  eyebrow,
  keywords: ["File System connector Power Automate", "Power Automate network share", "on-premises file share flow", "When a file is created File System", "Power Automate copy file to SharePoint from share"],
  published,
  updated: published,
  quickAnswer: "The File System connector reaches folders on Windows machines and network shares through an on-premises data gateway. Create the connection with a root folder (a local path or UNC path such as \\\\server\\share), a Windows username and password, and the gateway. Triggers fire when a file is created or modified in a folder, not in subfolders. Files are limited to 30 MB (20 MB for Create file), and calls through the gateway time out after 30 seconds.",
  sections: [
    section(
      "connect",
      "Set up the connection",
      ol(
        "Install an [on-premises data gateway](/guides/power-automate-on-premises-data-gateway) on a server that can reach the share.",
        "Add a File System connection with **Root folder**, **Username** (domain\\user), **Password** and the **Gateway**.",
        "Use a service account that can read and write the share, not a person's account."
      )
    ),
    section(
      "ops",
      "Triggers and actions",
      table(
        ["Name", "Type"],
        ["When a file is created (properties only)", "Trigger"],
        ["When a file is added or modified (properties only)", "Trigger"],
        ["List files in folder", "Action"],
        ["Get file content / Get file content using path", "Action"],
        ["Create file / Update file", "Action"],
        ["Copy file / Rename File / Delete file", "Action"]
      )
    ),
    section(
      "flow",
      "A complete flow: move scanned files to SharePoint",
      ol(
        "Trigger: **When a file is created (properties only)** on the scanner's output folder.",
        "**Get file content** with the file's ID.",
        "SharePoint **Create file** in the right library.",
        "**Delete file** on the share once the upload succeeds."
      )
    ),
    section(
      "limits",
      "Limits",
      ul(
        "30 MB per file, 20 MB for Create file, 30-second timeout through the gateway.",
        "100 calls per connection per minute.",
        "Changes in subfolders don't fire the triggers, and with Split On off one run may not return every new file.",
        "The connector is standard, but using a gateway makes the flow premium in Power Automate."
      )
    )
  ],
  faqs: [
    { question: "Why does the trigger miss some files?", answer: "Files in subfolders don't count, and with Split On disabled a run may not include every file. Keep Split On on, and watch each folder you need." },
    { question: "Can I use a mapped drive letter?", answer: "Use the UNC path instead. The gateway runs as a service and doesn't see a user's mapped drives." },
    { question: "Do I need a premium licence?", answer: "Yes. The File System connector is labelled standard, but on-premises data gateway use requires a premium licence in Power Automate." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [{ href: "/guides/power-automate-on-premises-data-gateway", label: "Use a gateway as a maker" }, { href: "/guides/on-premises-data-gateway-admin", label: "Gateway admin" }],
  sources: [ref("filesystem", "File System connector reference")]
};

export const connectorQuickStarts6a: Guide[] = [
  wordQuickStart,
  todoQuickStart,
  entraQuickStart,
  groupsQuickStart,
  oneNoteQuickStart,
  bookingsQuickStart,
  shiftsQuickStart,
  blobQuickStart,
  devOpsQuickStart,
  fileSystemQuickStart
];
