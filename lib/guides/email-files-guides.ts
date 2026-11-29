import { canvasDoc, code, learnDoc, note, p, section, table, tool, ul, type Guide } from "./types";

// Checked on 2026-11-29 against "Connect to Office 365 Outlook from Power Apps", the Office 365 Outlook
// connector reference (limits and known issues), and the SharePoint connector reference (Copy file, Move
// file, Copy folder, Move folder). Option names for conflicts match the site's move and copy pattern.

const published = "2026-11-29";

export const sendEmailFromPowerAppsGuide: Guide = {
  slug: "power-apps-send-email-office-365-outlook",
  title: "Send an email from Power Apps with Office 365 Outlook",
  shortTitle: "Send email from Power Apps",
  description: "How to send email straight from a canvas app with Office365Outlook.SendEmailV2: recipients, an HTML body, attachments from a camera or the Attachments control, sending from a shared mailbox, and the limits to plan for.",
  eyebrow: "Power Fx how-to",
  keywords: [
    "Power Apps send email",
    "Office365Outlook.SendEmailV2",
    "Power Apps send email with attachment",
    "Power Apps send email from shared mailbox",
    "Power Apps HTML email",
    "Power Apps email multiple recipients"
  ],
  published,
  updated: published,
  quickAnswer: "Add the Office 365 Outlook connector to the app, then call Office365Outlook.SendEmailV2(To, Subject, Body) from a button. Separate several recipients with semicolons, write the body as HTML, and pass attachments as a table of records with Name and ContentBytes. The email is sent from the signed-in user's own mailbox. To send from a shared mailbox, use SharedMailboxSendEmailV2, which needs the user to have permission on that mailbox.",
  sections: [
    section(
      "basic",
      "Send a simple email",
      p("In Studio, add the **Office 365 Outlook** data source. It is a standard connector. Then set a button's **OnSelect**:"),
      code(`IfError(
    Office365Outlook.SendEmailV2(
        txtTo.Text,
        "Request " & galRequests.Selected.ID & " needs your review",
        "<p>Hello,</p><p>Please review <b>" & galRequests.Selected.Title & "</b> in the Requests app.</p>"
    ),
    Notify("The email wasn't sent: " & FirstError.Message, NotificationType.Error),
    Notify("Email sent.", NotificationType.Success)
)`, "SendEmailV2"),
      ul(
        "The email comes from the user who presses the button, through their own connection. Each user is asked to allow the connection the first time.",
        "Several recipients go in one text, separated by semicolons: `Concat(cmbPeople.SelectedItems, Mail, \";\")`.",
        "The body is HTML, so use `<p>` and `<br>` for line breaks. If the body includes text people typed, replace `&` with `&amp;` and `<` with `&lt;` first, so it can't break the layout."
      )
    ),
    section(
      "options",
      "Copies, importance and attachments",
      p("A record after the body holds the optional settings:"),
      code(`Office365Outlook.SendEmailV2(
    "finance@contoso.com",
    "Receipt for " & txtTitle.Text,
    "<p>Receipt attached.</p>",
    {
        Cc: User().Email,
        Importance: "High",
        Attachments: Table(
            {Name: "receipt.jpg", ContentBytes: Camera1.Photo}
        )
    }
)`, "Optional settings"),
      p("Files from an Attachments control in a form can be sent the same way, one record per file:"),
      code(`Attachments: ForAll(
    DataCardValue12.Attachments,
    {Name: ThisRecord.Name, ContentBytes: ThisRecord.Value}
)`, "Attachments from the Attachments control"),
      note("Microsoft notes that when Send an email (V2) has several attachments, the files can sometimes arrive invalid. If that happens, send them one at a time or from a flow, where Microsoft's workaround is to build the attachments in an array variable first.")
    ),
    section(
      "shared",
      "Send from a shared mailbox",
      code(`Office365Outlook.SharedMailboxSendEmailV2(
    "helpdesk@contoso.com",
    txtTo.Text,
    "Your ticket " & varTicket.ID,
    "<p>We've received your request.</p>"
)`, "SharedMailboxSendEmailV2"),
      ul(
        "Every user of the app needs permission to send from that mailbox, because the app uses their connection.",
        "It works for Microsoft 365 shared mailboxes. Microsoft says it doesn't work for a mailbox converted from a personal mailbox, and a Microsoft 365 group address can't be used.",
        "New permissions can take about two hours to apply.",
        "If users must not have rights on the mailbox, send the email from a flow instead, with a connection that does."
      )
    ),
    section(
      "limits",
      "Limits",
      table(
        ["Limit", "Value"],
        ["Calls per connection", "300 every 60 seconds. Each email is one call, however many recipients it has"],
        ["Size of one email", "49 MB"],
        ["An image inside the body as a data URI", "1 MB after encoding"]
      ),
      p("A timeout reply (504) doesn't mean the email wasn't sent, so retrying can send it twice. Microsoft also notes that Send an email (V2) doesn't return a message ID.")
    ),
    section(
      "alternatives",
      "When not to send from the app",
      table(
        ["If you need", "Use"],
        ["The user to check and send the email themselves", "`Launch(\"mailto:...\")`, which opens a draft in their mail app. See the [Launch pattern](/patterns/power-apps-launch-email-phone-maps-links)"],
        ["The email to come from one account, whoever uses the app", "A flow with Send an email (V2), called from the app"],
        ["An email after a save", "Put SendEmailV2 after the Patch in one IfError, so it only sends when the save worked"]
      )
    )
  ],
  faqs: [
    {
      question: "How do I send an email from Power Apps?",
      answer: "Add the Office 365 Outlook connector and call Office365Outlook.SendEmailV2(To, Subject, Body) from a button. Separate several recipients with semicolons."
    },
    {
      question: "How do I add an attachment to an email in Power Apps?",
      answer: "Pass a record after the body with Attachments set to a table of records that have Name and ContentBytes, such as {Attachments: Table({Name: \"photo.jpg\", ContentBytes: Camera1.Photo})}."
    },
    {
      question: "Who does the email come from?",
      answer: "The user who runs the app, because each user signs in to the Office 365 Outlook connection with their own account. To send from a shared mailbox, use SharedMailboxSendEmailV2."
    }
  ],
  relatedTools: ["power-fx-formatter"],
  relatedPatterns: ["power-apps-launch-email-phone-maps-links"],
  relatedLinks: [
    { href: "/errors/not-authorized-to-send-mail-on-behalf-of-sending-account", label: "Fix: not authorized to send mail on behalf of the account" },
    { href: "/guides/power-automate-outlook-quick-start", label: "Office 365 Outlook in Power Automate" },
    { href: "/guides/power-fx-iferror-and-app-onerror", label: "Handle errors with IfError" }
  ],
  sources: [
    canvasDoc("connections/connection-office365-outlook", "Connect to Office 365 Outlook from Power Apps"),
    learnDoc("connectors/office365", "Office 365 Outlook connector reference")
  ]
};

export const copyMoveSharePointFilesGuide: Guide = {
  slug: "power-automate-copy-move-sharepoint-files",
  title: "Copy or move SharePoint files and folders with Power Automate",
  shortTitle: "Copy or move SharePoint files",
  description: "How the SharePoint Copy file, Move file, Copy folder and Move folder actions work, what to do when a file with the same name is already there, how to move many files with Get files, and how to move a file when a status column changes.",
  eyebrow: "Power Automate how-to",
  keywords: [
    "Power Automate move file SharePoint",
    "Power Automate copy file SharePoint",
    "Power Automate move file to another site",
    "Power Automate move folder",
    "Power Automate archive files",
    "If another file is already there"
  ],
  published,
  updated: published,
  quickAnswer: "Use SharePoint Move file or Copy file. Give it the site the file is on, the file's identifier, the destination site and the destination folder, and choose what happens if a file with the same name is already there. The destination can be another site. To move many files, list them with Get files (properties only), filter, and run Move file in an Apply to each. Copy folder and Move folder take a whole folder the same way.",
  sections: [
    section(
      "actions",
      "The four actions",
      table(
        ["Action", "Moves or copies", "Keeps the original"],
        ["**Copy file**", "One file, like Copy to in the library", "Yes"],
        ["**Move file**", "One file, like Move to in the library", "No"],
        ["**Copy folder**", "A folder and what's in it", "Yes"],
        ["**Move folder**", "A folder and what's in it", "No"]
      ),
      p("All four take the same inputs:"),
      table(
        ["Input", "What to put in it"],
        ["**Current Site Address**", "The site the file is on now"],
        ["**File to Copy** or **File to Move**", "The file's **Identifier** from a trigger or Get files, not its ID number"],
        ["**Destination Site Address**", "The site to put it on. It can be a different site"],
        ["**Destination Folder**", "The folder path in that site, such as `/Shared Documents/Archive/2026`"],
        ["**If another file is already there**", "Fail this action, Replace, or copy or move it with a new name"]
      ),
      p("Each action returns details of the new file, including its Id, ItemId, Name and Path, which later steps can use.")
    ),
    section(
      "conflict",
      "When a file with that name is already there",
      table(
        ["Option", "What happens", "Use it when"],
        ["Fail this action", "The action fails and the file stays where it was", "You want to decide in a later step, with Run after set to has failed"],
        ["Replace", "The file at the destination is overwritten", "The destination should always hold the latest copy"],
        ["Copy or move with a new name", "SharePoint adds a number to the new file's name", "Both files must be kept"]
      ),
      p("Fail this action gives the [file already exists](/errors/sharepoint-file-already-exists-copy-move-power-automate) error. Pick the option on purpose rather than leaving it as it is.")
    ),
    section(
      "status",
      "Move a file when its status changes",
      table(
        ["Step", "Settings"],
        ["**When a file is created or modified (properties only)**", "The library. Add a trigger condition so it only runs when Status is Approved"],
        ["SharePoint: **Move file**", "**File to Move**: the trigger's **Identifier**. **Destination Folder**: a folder in another library, such as `/Approved Documents`. Conflict: Move with a new name"]
      ),
      note("Move it to a different library, or add the folder to the trigger condition. A file moved within the same library counts as a change there, and can start the flow again."),
      tool("trigger-condition-builder", "Write a trigger condition such as Status equals Approved, so the flow doesn't run on every edit.")
    ),
    section(
      "many",
      "Move many files",
      code(`Get files (properties only)
    Library: Documents
    Filter Query: Modified lt '@{addDays(utcNow(), -365)}'
    Top Count: 5000

Apply to each: body('Get_files_(properties_only)')?['value']
    Condition: items('Apply_to_each')?['{IsFolder}'] is equal to false
        Move file
            File to Move: items('Apply_to_each')?['{Identifier}']
            Destination Folder: /Shared Documents/Archive`, "Archive files older than a year"),
      ul(
        "Get files returns folders as well as files. Skip folders with `{IsFolder}`, or move whole folders with Move folder.",
        "SharePoint allows 600 calls per connection every 60 seconds. For thousands of files, keep the Apply to each's concurrency low and run the flow out of hours.",
        "A Filter Query on a large library needs an indexed column. See [the list view threshold error](/errors/exceeds-list-view-threshold-power-automate)."
      ),
      tool("odata-filter-query-builder", "Build the Filter Query for Get files, such as files modified more than a year ago.")
    ),
    section(
      "check",
      "Check it before you rely on it",
      ul(
        "Make sure the destination folder exists. Create it first with **Create new folder** if the path changes, for example one folder per year.",
        "Test with one file and check what came across: the columns you need, who it says created it, and its version history. The destination library needs the same columns for their values to be kept.",
        "Move file removes the original, so test on copies first."
      )
    )
  ],
  faqs: [
    {
      question: "How do I move a file to another SharePoint site with Power Automate?",
      answer: "Use Move file and set Destination Site Address to the other site. Current Site Address is the site the file is on now, and File to Move is its Identifier."
    },
    {
      question: "Why does Move file fail with a file already exists error?",
      answer: "A file with the same name is in the destination folder and If another file is already there is set to Fail this action. Choose Replace or Move with a new name, or handle the failure in a later step."
    },
    {
      question: "How do I move all files in a folder?",
      answer: "Use Move folder for the whole folder, or Get files (properties only) and Move file in an Apply to each to move only some of them."
    }
  ],
  relatedTools: ["trigger-condition-builder", "odata-filter-query-builder", "sharepoint-internal-name-helper"],
  relatedPatterns: ["move-copy-sharepoint-files-rename-conflict-power-automate"],
  relatedLinks: [
    { href: "/errors/sharepoint-file-not-found-404-power-automate", label: "Fix: SharePoint File Not Found (404)" },
    { href: "/guides/sharepoint-get-items-filter-query", label: "Get items and Filter Query" }
  ],
  sources: [learnDoc("connectors/sharepointonline", "SharePoint connector reference (Copy file, Move file, Copy folder, Move folder)")]
};
