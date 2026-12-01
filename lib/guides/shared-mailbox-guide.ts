import { automateDoc, code, learnDoc, note, ol, p, section, table, ul, type Guide } from "./types";

// Checked on 2026-12-01 against "Create a shared mailbox" (Microsoft 365 admin), "Shared mailboxes in Exchange
// Online" (Full Access, Send As, Send on Behalf, licensing, blocked sign-in, automapping), the Office 365 Outlook
// connector reference (shared mailbox actions and trigger, Original Mailbox Address, the May 2020 change, converted
// mailboxes, group addresses, the two-hour permission delay, HTTP with Microsoft Entra ID, actionable messages,
// shared calendars) and "Troubleshoot common issues with Outlook email in Power Automate".

const published = "2026-12-01";

export const sharedMailboxGuide: Guide = {
  slug: "power-automate-shared-mailbox-flows",
  title: "Shared mailbox flows in Power Automate: permissions, triggers, sending and replying",
  shortTitle: "Shared mailbox flows",
  description: "Everything a flow needs to work with a Microsoft 365 shared mailbox: the Full Access and Send As permissions, the shared mailbox trigger and send action, replying and moving mail with Original Mailbox Address, what doesn't work, and the errors you'll meet.",
  eyebrow: "Power Automate connectors",
  keywords: [
    "Power Automate shared mailbox",
    "When a new email arrives in a shared mailbox (V2)",
    "Send an email from a shared mailbox (V2)",
    "Power Automate shared mailbox permissions",
    "reply to email shared mailbox Power Automate",
    "Original Mailbox Address Power Automate",
    "shared mailbox Send As Full Access flow"
  ],
  published,
  updated: published,
  quickAnswer: "Give the account behind the flow's Outlook connection Full Access and Send As on the shared mailbox. Start the flow with When a new email arrives in a shared mailbox (V2), send with Send an email from a shared mailbox (V2), and on every action that works with a message from that mailbox, such as Reply, Move or Flag, fill in Original Mailbox Address with the shared address. Run the flow from a service account so it doesn't stop when one person leaves.",
  sections: [
    section(
      "permissions",
      "Permissions the connection needs",
      p("The flow acts as the account that signed in to its Office 365 Outlook connection. That account needs permissions on the shared mailbox, given by an administrator:"),
      table(
        ["Permission", "Lets the account", "Needed for"],
        ["Full Access", "Open the mailbox and read, move and delete its mail", "The trigger, reading, moving, flagging and replying"],
        ["Send As", "Send mail that looks like it came from the shared mailbox", "Sending from the shared address"],
        ["Send on Behalf", "Send mail shown as yourself on behalf of the mailbox", "Only if you want recipients to see who sent it"]
      ),
      p("Full Access alone can't send. Microsoft says a user with Full Access can't send email from the shared mailbox unless they also have Send As or Send on Behalf, and recommends Full Access and Send As together."),
      ol(
        "In the Exchange admin center, go to **Recipients > Mailboxes** and select the shared mailbox.",
        "Under **Mailbox permissions**, choose **Manage mailbox delegation**.",
        "Add the flow's account under **Read and manage (Full Access)** and **Send as**, then save."
      ),
      note("New permissions can take a while to apply. Microsoft's connector notes say about two hours. If the flow still fails after that, delete the Outlook connection and sign in again.")
    ),
    section(
      "trigger",
      "Start a flow when mail arrives",
      p("Use **When a new email arrives in a shared mailbox (V2)** and type the shared mailbox's address in **Original Mailbox Address**. Pick the **Folder** too if rules move mail out of the Inbox, because the trigger only watches the folder you choose."),
      ul(
        "One trigger watches one mailbox. To watch several shared mailboxes, build a flow for each.",
        "Microsoft notes that the shared mailbox trigger can sometimes fire for older emails that were moved into the folder, and says this is by design. If that matters, add a trigger condition on the received time, or check in the flow whether the message was already handled.",
        "Set **Include Attachments** to No when mail has many attachments, and read them with **Get Attachment (V2)** instead. Waiting for all attachments can make the trigger time out."
      )
    ),
    section(
      "send",
      "Send from the shared address",
      p("Use **Send an email from a shared mailbox (V2)**. Put the shared address in **Original Mailbox Address**, then fill To, Subject and Body as normal. The email comes from the shared mailbox."),
      table(
        ["Works", "Doesn't work"],
        ["A Microsoft 365 shared mailbox", "A personal mailbox that was converted to shared"],
        ["", "A Microsoft 365 group address"],
        ["", "Actionable messages, such as Send email with options and approval emails"]
      ),
      p("A plain **Send an email (V2)** sends from the connection's own mailbox unless you fill its **From (Send as)** box, which also needs Send As permission. The shared mailbox action makes the intent clearer to whoever maintains the flow.")
    ),
    section(
      "work",
      "Reply, move, flag and read attachments",
      p("Every action that uses a message ID from the shared mailbox has to be told which mailbox to look in. Open its advanced parameters and set **Original Mailbox Address** (or **Mailbox Address**) to the same shared address as the trigger. Without it, the action looks in the connection owner's own mailbox and fails."),
      code(`Trigger:  When a new email arrives in a shared mailbox (V2)
          Original Mailbox Address: support@contoso.com
Action:   Reply to email (V3)
          Message Id: Message Id (from the trigger)
          Original Mailbox Address: support@contoso.com
Action:   Move email (V2)
          Message Id: Message Id (from the trigger)
          Folder: Inbox/Handled
          Original Mailbox Address: support@contoso.com`, "Flow outline"),
      p("Microsoft says actions added before shared mailbox support arrived in May 2020 must be updated to set the mailbox address. If an old flow fails with Item ID doesn't belong to current mailbox, that's the reason."),
      note("Put the shared address in one environment variable or Compose and use it in the trigger and every action, so a typo in one place can't send an action to the wrong mailbox.")
    ),
    section(
      "beyond",
      "What the connector can't do",
      p("For a shared mailbox operation the Outlook connector doesn't offer, Microsoft points to **Invoke an HTTP request** from the **HTTP with Microsoft Entra ID** connector, calling Microsoft Graph. Set both the Microsoft Entra ID Resource URI and the Base Resource URL to `https://graph.microsoft.com`."),
      code(`GET https://graph.microsoft.com/v1.0/users/support@contoso.com/mailFolders/inbox/messages?$top=10`, "Read the latest messages through Graph"),
      p("Shared calendars are another trap. Each user sees a different calendar ID, so a flow that uses another person's connection can fail with ErrorItemNotFound. Run calendar actions with the calendar owner's connection.")
    ),
    section(
      "account",
      "Which account should own the flow",
      p("If the flow uses a person's connection, it stops when that person leaves or their permissions change. Use a service account: a licensed user account that owns the flow and its connections, and has Full Access and Send As on the shared mailboxes it serves."),
      p("The shared mailbox itself can't be that account. Every new shared mailbox has sign-in blocked by default, and its password is unknown, so nobody signs in to it directly. Shared mailboxes usually don't need a licence, unless they hold more than 50 GB, use an archive or are on litigation hold.")
    ),
    section(
      "errors",
      "Errors you may meet",
      table(
        ["Error", "Usual cause"],
        ["[The specified object was not found in the store](/errors/specified-object-was-not-found-in-the-store)", "No Full Access, or a wrong mailbox address"],
        ["[Item ID doesn't belong to current mailbox](/errors/item-id-doesnt-belong-to-current-mailbox-power-automate)", "Original Mailbox Address is empty on a later action"],
        ["[You are not authorized to send mail on behalf of the specified sending account](/errors/not-authorized-to-send-mail-on-behalf-of-sending-account)", "The account has no Send As permission on the mailbox"],
        ["[REST API is not yet supported for this mailbox](/errors/rest-api-is-not-yet-supported-for-this-mailbox)", "The mailbox isn't in Exchange Online"]
      )
    )
  ],
  faqs: [
    { question: "What permissions does a flow need on a shared mailbox?", answer: "The account behind the Outlook connection needs Full Access to read and manage mail, and Send As to send from the shared address." },
    { question: "How do I reply to an email in a shared mailbox with Power Automate?", answer: "Use Reply to email and set Original Mailbox Address to the shared mailbox's address. Without it the action looks in the connection owner's mailbox." },
    { question: "Can I use a converted mailbox with Send an email from a shared mailbox?", answer: "Microsoft says the action is expected to work for Microsoft 365 shared mailboxes only, not for personal mailboxes converted to shared." },
    { question: "Can a flow sign in as the shared mailbox?", answer: "No. Sign-in is blocked for new shared mailboxes by default. Use a user or service account that has permissions on the mailbox." }
  ],
  relatedTools: ["trigger-condition-builder"],
  relatedPatterns: ["save-email-attachments-sharepoint-shared-mailbox-flow"],
  relatedLinks: [
    { href: "/guides/power-automate-outlook-quick-start", label: "Outlook connector quick start" },
    { href: "/guides/hand-over-power-automate-flows-when-someone-leaves", label: "Hand over flows when someone leaves" }
  ],
  sources: [
    learnDoc("microsoft-365/admin/email/create-a-shared-mailbox", "Create a shared mailbox"),
    learnDoc("exchange/collaboration-exo/shared-mailboxes", "Shared mailboxes in Exchange Online"),
    learnDoc("connectors/office365", "Office 365 Outlook connector reference"),
    automateDoc("email-troubleshooting", "Troubleshoot common issues with Outlook email in Power Automate")
  ]
};
