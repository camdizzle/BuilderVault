import { automateDoc, code, learnDoc, note, ol, p, table, ul } from "../guides/types";
import type { ErrorPage } from "./types";

// Checked on 2026-12-01 against "Common errors creating and assigning Power Automate Approvals" (attachment, requestor,
// record ID, custom option, title, security group and permissions errors, the 5 MB default and the 50 MB combined
// limit, the Email settings and Privacy + Security steps), "Create approval flows with attachments", "Create custom
// response options for approval flows" (five responses in Outlook, Everyone must approve size limit) and
// "Approvals: known issues" (28-day wait, split create and wait actions, abandoned approvals).

const base = { product: "Power Automate" as const, published: "2026-12-01", updated: "2026-12-01" };

const approvalErrorsDoc = learnDoc("troubleshoot/power-platform/power-automate/approvals/common-errors-creating-and-assigning-flow-approvals", "Common errors creating and assigning Power Automate Approvals");
const attachmentsDoc = automateDoc("approval-attachments", "Create approval flows with attachments");
const customResponsesDoc = automateDoc("create-approval-response-options", "Create custom response options for approval flows");
const knownIssuesDoc = automateDoc("approvals-known-issues", "Approvals: known issues");
const securityGroupDoc = learnDoc("power-platform/admin/control-user-access", "Control user access to environments with security groups");

const attachmentTooLarge: ErrorPage = {
  ...base,
  slug: "approval-attachment-file-size-limit-exceeded",
  message: "Attachment file size limit exceeded. Please contact your admin to make sure the limit is properly configured (The default is 5MB).",
  title: "Fix \"Attachment file size limit exceeded\" in a Power Automate approval",
  shortTitle: "Approval attachment file size limit exceeded",
  description: "Why an approval with a file attached fails on size, the 5 MB default per file and the 50 MB limit for all files together, how an administrator raises the per-file limit, and what to send when the file is still too big.",
  keywords: ["Attachment file size limit exceeded approval", "CdsApiAttachmentSizeLimitExceeded", "CombinedAttachmentSizeLimitExceeded", "Power Automate approval attachment size limit", "approval attachment 5MB limit", "combined attachment size exceeds the limit of 50MB"],
  quickAnswer: "Approvals store their attachments in the environment's Dataverse database, which accepts files up to 5 MB by default. An administrator can raise that limit in the Power Platform admin center, under the environment's Settings, Email, Email settings, Attachments. All the attachments on one approval together can't be more than 50 MB, and that limit can't be changed. For bigger files, send a link to the file instead of the file itself.",
  variants: [
    "CdsApiAttachmentSizeLimitExceeded",
    "The combined attachment size of 68.9MB exceeds the limit of 50MB.",
    "CombinedAttachmentSizeLimitExceeded"
  ],
  meaning: [
    p("An approval with attachments saves each file in the Dataverse database of the environment the flow runs in. Dataverse refuses a file that is bigger than the environment's maximum attachment size, and the approval action fails."),
    table(
      ["Error", "Limit", "Can it change?"],
      ["Attachment file size limit exceeded", "Each file, 5 MB by default", "Yes, an administrator sets it per environment"],
      ["The combined attachment size exceeds the limit of 50MB", "All files on one approval together", "No"]
    )
  ],
  causes: [
    ol(
      "One file is bigger than the environment's maximum attachment size, which is 5 MB unless an administrator changed it.",
      "Several files are each under the limit but add up to more than 50 MB.",
      "The flow attaches a different file than you expect, such as the original scan instead of a compressed copy."
    )
  ],
  fixes: [
    p("**See the size.** Open the failed run and check the size of the file in the action that read it, such as **Get file content** or **Get file properties**. The combined-size message names the total."),
    p("**Raise the per-file limit.** A Power Platform or Dynamics 365 administrator can raise it for the environment:"),
    ol(
      "Sign in to the Power Platform admin center and select **Environments**, then the environment.",
      "Select **Settings** on the command bar.",
      "Select **Email**, then **Email settings**.",
      "In the **Attachments** section, change the maximum file size. It is set in kilobytes, so 5 MB is 5,120 KB."
    ),
    note("This setting is for the whole environment. It also changes the largest file anyone can attach to an email or note in Dataverse, so agree on the new value with the environment's owner."),
    p("**Send a link instead.** For files that are larger, or approvals that would go over 50 MB in total, leave the file where it is and put a link in **Details**. Approval details accept Markdown, so the link is clickable:"),
    code(`[Open the contract](https://contoso.sharepoint.com/sites/legal/Shared%20Documents/Contract.pdf)`, "Details"),
    p("Make sure the approvers can open the file. A link to a library they have no access to fails at the approver's end, not in the flow.")
  ],
  prevention: [
    ul(
      "Before the approval, check the file size with **Get file properties** and choose between attaching the file and sending a link.",
      "Attach only the files the approver needs to decide. Put supporting documents behind a link.",
      "If approvals regularly carry large files, agree a per-file limit for the environment with its administrator before you build the flow."
    )
  ],
  faqs: [
    { question: "What is the maximum attachment size for a Power Automate approval?", answer: "Each file can be as large as the environment's Dataverse attachment limit, which is 5 MB by default. All files on one approval together can't be more than 50 MB." },
    { question: "How do I increase the approval attachment size limit?", answer: "An administrator opens the environment in the Power Platform admin center, selects Settings, Email, Email settings, and raises the maximum file size in the Attachments section. The value is in kilobytes." },
    { question: "Can I send a file larger than 50 MB for approval?", answer: "Not as an attachment. Put a link to the file in the approval's Details instead, and check that the approvers have access to it." }
  ],
  relatedTools: [],
  relatedPatterns: ["power-automate-approval-with-sharepoint-status-sync"],
  relatedLinks: [
    { href: "/guides/power-automate-approvals-quick-start", label: "Approvals quick start" }
  ],
  relatedErrors: ["approval-attachment-file-extension-is-blocked", "approval-attachment-content-not-valid-base64", "approval-attachment-name-is-invalid"],
  sources: [approvalErrorsDoc, attachmentsDoc]
};

const attachmentBlocked: ErrorPage = {
  ...base,
  slug: "approval-attachment-file-extension-is-blocked",
  message: "Attachment file extension is blocked. Please contact your admin if changes need to be made to the block list.",
  title: "Fix \"Attachment file extension is blocked\" in a Power Automate approval",
  shortTitle: "Approval attachment file extension is blocked",
  description: "Why an approval fails when you attach certain file types, where the blocked list lives in the Power Platform admin center, and how to send the file without changing it.",
  keywords: ["Attachment file extension is blocked", "CdsApiAttachmentBlockedFileExtension", "Power Automate approval attachment blocked", "approval attachment file type not allowed", "Dataverse blocked attachments"],
  quickAnswer: "Approvals save attachments in Dataverse, and Dataverse refuses file types on the environment's blocked attachments list. Check the attachment name the flow sends: it decides the extension. If the type should be allowed, an administrator removes it from the list under the environment's Settings, Product, Privacy + Security, Blocked Attachments. Otherwise, send a link to the file or a zipped copy.",
  variants: ["CdsApiAttachmentBlockedFileExtension"],
  meaning: [
    p("For security, Dataverse keeps a list of file extensions that can't be stored as attachments in each environment. The list usually includes executable and script types. The approval action passes your file to Dataverse, Dataverse refuses it, and the action fails."),
    p("Dataverse checks the extension of the **Attachments Name** you give the action, not the file's real contents.")
  ],
  causes: [
    ol(
      "The file's type is on the environment's blocked list, for example a script or program file.",
      "The attachment name was built with the wrong extension, such as a name copied from another field.",
      "An administrator added the type to the list after the flow was built."
    )
  ],
  fixes: [
    p("**Check the name the flow sends.** Open the failed run and read **Attachments Name** in the approval action's inputs. Fix the expression if the extension is wrong."),
    p("**Ask for the type to be allowed.** If the file type is safe and needed, an administrator changes the list:"),
    ol(
      "Sign in to the Power Platform admin center and select **Environments**, then the environment.",
      "Select **Settings** on the command bar.",
      "Select **Product**, then **Privacy + Security**.",
      "Under **Blocked Attachments**, remove the extension from the list, which is separated by semicolons, and save."
    ),
    note("The list protects every app and email in the environment, not only approvals. Expect an administrator to say no for executable types."),
    p("**Send it another way.** Put a link to the file in the approval's **Details**, or send a zipped copy if `zip` isn't blocked in your environment.")
  ],
  prevention: [
    ul(
      "Before the approval, check the extension and send a link for types your environment blocks.",
      "Build the attachment name from the source file's own name, such as the **Name** from **Get file properties**, so the extension always matches the file."
    )
  ],
  faqs: [
    { question: "Where is the blocked attachments list for Power Automate approvals?", answer: "In the Power Platform admin center, under the environment's Settings, Product, Privacy + Security, Blocked Attachments. It is the Dataverse list for the whole environment." },
    { question: "Does Power Automate check the file contents or the name?", answer: "The extension in the attachment name decides whether Dataverse accepts the file. Give the attachment a name whose extension matches the real file." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/power-automate-approvals-quick-start", label: "Approvals quick start" }
  ],
  relatedErrors: ["approval-attachment-file-size-limit-exceeded", "approval-attachment-name-is-invalid"],
  sources: [approvalErrorsDoc, learnDoc("power-platform/admin/settings-privacy-security", "Manage privacy and security settings")]
};

const attachmentNotBase64: ErrorPage = {
  ...base,
  slug: "approval-attachment-content-not-valid-base64",
  message: "The content for attachment '...' is not a valid base64 encoded string.",
  title: "Fix \"The content for attachment is not a valid base64 encoded string\" in a Power Automate approval",
  shortTitle: "Approval attachment content is not valid base64",
  description: "Why the approval action refuses an attachment's content, how to pass file content from SharePoint, OneDrive, Outlook and Forms correctly, and what to do when the content is empty.",
  keywords: ["The content for attachment is not a valid base64 encoded string", "AttachmentContentNotValidBase64String", "AttachmentEmptyContentNotSupported", "Power Automate approval attachment content", "approval attachment base64 error"],
  quickAnswer: "Attachments Content has to be the file's content, as the File Content output of an action such as Get file content, or text encoded with the base64() expression. The error means the action received something else, often the file name, a link, plain text, or a whole object. If the message says the content is empty, the file is 0 bytes or the action that should read it returned nothing.",
  variants: [
    "AttachmentContentNotValidBase64String",
    "The content for attachment '...' is empty. Attachments with empty content are not supported.",
    "AttachmentEmptyContentNotSupported"
  ],
  meaning: [
    p("An approval attachment has two parts: **Attachments Name**, with the extension, and **Attachments Content**, the file itself. The content must be file data. Most connectors that return files already return it in the right form. Any other text in that box is refused."),
    p("A 0-byte file is refused too, with the second message.")
  ],
  causes: [
    ol(
      "The content box holds the file's name, path, link or identifier, not its content.",
      "The content box holds typed text or a Compose output that is plain text.",
      "The content was taken from the wrong place in a larger output, such as a whole attachment object or the trigger body.",
      "The action that should read the file failed, returned nothing, or read an empty file."
    )
  ],
  fixes: [
    p("**Pick the right dynamic content.** The content comes from the action that reads the file, not the action that finds it:"),
    table(
      ["Source", "Read the file with", "Put in Attachments Content"],
      ["SharePoint library", "Get file content", "File Content"],
      ["OneDrive for Business", "Get file content", "File Content"],
      ["An email's attachments", "The trigger, with Include Attachments set to Yes, or Get Attachment (V2)", "Attachments Content"],
      ["A manual trigger with a File input", "The trigger", "The file's content"]
    ),
    p("**Encode text yourself.** To attach text you built in the flow, such as a CSV table, wrap it in `base64()`:"),
    code(`base64(body('Create_CSV_table'))`, "Expression"),
    p("**Read the file before you attach it.** If you only have the file's identifier from a trigger or **Get files**, add **Get file content** with that identifier and use its **File Content**."),
    p("**Handle empty files.** For the empty-content message, add a **Condition** before the approval that checks the file size is more than 0, and send the approval without the attachment when it isn't.")
  ],
  prevention: [
    ul(
      "Name the action that reads the file clearly, such as **Get contract file**, so the right File Content is easy to pick.",
      "Test the flow with the file types and sizes people really send, including a file with no content."
    )
  ],
  faqs: [
    { question: "What goes in Attachments Content in a Power Automate approval?", answer: "The file's content, usually the File Content output of Get file content, or text encoded with the base64() expression. Not the file name or a link." },
    { question: "How do I attach an email attachment to an approval?", answer: "Set Include Attachments to Yes on the email trigger, or use Get Attachment (V2), and use Attachments Name and Attachments Content from that output." }
  ],
  relatedTools: ["power-automate-expression-builder"],
  relatedPatterns: ["attach-sharepoint-list-attachments-email-power-automate"],
  relatedLinks: [
    { href: "/guides/power-automate-approvals-quick-start", label: "Approvals quick start" }
  ],
  relatedErrors: ["parameter-attachment-content-cannot-be-null-or-empty", "approval-attachment-file-size-limit-exceeded", "approval-attachment-name-is-invalid"],
  sources: [approvalErrorsDoc, attachmentsDoc]
};

const attachmentName: ErrorPage = {
  ...base,
  slug: "approval-attachment-name-is-invalid",
  message: "The attachment name '...' is invalid.",
  title: "Fix \"The attachment name is invalid\" in a Power Automate approval",
  shortTitle: "Approval attachment name is invalid",
  description: "Which characters an approval attachment name can't contain, and an expression that cleans a file name before it is attached.",
  keywords: ["The attachment name is invalid", "InvalidAttachmentName", "Power Automate approval attachment name", "approval attachment invalid characters", "clean file name Power Automate"],
  quickAnswer: "The name in Attachments Name contains a character that isn't allowed, such as a comma, slash, backslash, pipe, question mark, asterisk, angle bracket or double quote. A name built from a path or a title often has one. Use only the file's name with its extension, and replace those characters before the approval.",
  variants: ["InvalidAttachmentName"],
  meaning: [
    p("The approval action checks the name of each attachment before it saves the file. Microsoft lists characters such as `,` `/` `\\` `|` `?` `*` `>` `<` and `\"` as invalid, and says the list isn't limited to these.")
  ],
  causes: [
    ol(
      "The name is a full path or a link, which contains slashes.",
      "The name is built from an item's title or a form answer that contains a comma, a question mark or quotes.",
      "The name is built from a date and time in a format with slashes, such as `12/01/2026`."
    )
  ],
  fixes: [
    p("**Use the file's own name.** Take **Name** or **File name with extension** from **Get file properties** or the trigger, not the full path or link."),
    p("**Replace bad characters.** When you build a name from other text, clean it in a **Compose** before the approval:"),
    code(`replace(replace(replace(replace(replace(replace(replace(replace(replace(outputs('Title'), ',', ''), '/', '-'), '\\', '-'), '|', '-'), '?', ''), '*', ''), '<', ''), '>', ''), '"', '')`, "Expression"),
    p("Then add the extension: `concat(outputs('Clean_name'), '.pdf')`."),
    p("**Format dates without slashes.** Use `formatDateTime(utcNow(), 'yyyy-MM-dd')` in file names.")
  ],
  prevention: [
    ul(
      "Clean every name built from user input before you attach the file.",
      "Keep names short and plain: letters, numbers, spaces, hyphens and underscores."
    )
  ],
  faqs: [
    { question: "Which characters can't be in a Power Automate approval attachment name?", answer: "Microsoft lists characters such as comma, slash, backslash, pipe, question mark, asterisk, angle brackets and double quotes, and says the list isn't limited to these." }
  ],
  relatedTools: ["power-automate-expression-builder"],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/power-automate-approvals-quick-start", label: "Approvals quick start" }
  ],
  relatedErrors: ["approval-attachment-content-not-valid-base64", "approval-attachment-file-extension-is-blocked"],
  sources: [approvalErrorsDoc]
};

const requestorInvalid: ErrorPage = {
  ...base,
  slug: "approval-requestor-must-be-single-valid-user",
  message: "The approval requestor must be a single, valid user account within your organization",
  title: "Fix \"The approval requestor must be a single, valid user account within your organization\"",
  shortTitle: "Requestor must be a single, valid user",
  description: "Why the Requestor box of an approval fails, the formats it accepts, and how to fill it from a SharePoint Person column, a form or the flow's trigger.",
  keywords: ["The approval requestor must be a single, valid user account", "InvalidApprovalRequestor", "Power Automate approval requestor", "Requestor field approval error", "approval requestor email"],
  quickAnswer: "Requestor accepts one user from your organisation, as an email address, a sign-in name or a Microsoft Entra object ID. The error means the value was empty, held more than one person, was a display name, or named an account that doesn't exist, such as an outside address or a shared mailbox. Open the failed run, read the Requestor input, and pass exactly one user's email.",
  variants: ["InvalidApprovalRequestor"],
  meaning: [
    p("**Requestor** is an optional box on the approval actions that shows approvers who asked for the approval. When it is filled, Power Automate looks the value up in your organisation's directory. This error means the lookup didn't find exactly one user.")
  ],
  causes: [
    ol(
      "The value is empty for this run, because the column or answer it comes from was blank.",
      "The value holds more than one person, such as a multi-person column joined with semicolons.",
      "The value is a display name, or a Person column's whole object, instead of an email.",
      "The address is a shared mailbox, a group, or someone outside your organisation.",
      "A Microsoft Forms response from an anonymous form, where the responder's email is `anonymous`."
    )
  ],
  fixes: [
    p("**Read the value that was sent.** Open the failed run, select the approval action and read **Requestor** in its inputs."),
    p("**Use one email.** For a SharePoint item, the creator is a reliable choice:"),
    code(`triggerBody()?['Author']?['Email']`, "Expression"),
    p("For a multi-person column, take the first person: `first(triggerBody()?['Requesters'])?['Email']`."),
    p("**Leave it empty when there's no real user.** Requestor is optional. If the request comes from an anonymous form or a system, leave the box blank and name the source in **Details** instead.")
  ],
  prevention: [
    ul(
      "Fill Requestor from a field that always holds one user, such as Created By.",
      "For anonymous forms, never map the responder's email to Requestor."
    )
  ],
  faqs: [
    { question: "Is Requestor required in a Power Automate approval?", answer: "No. It is optional. Leave it empty when the request doesn't come from one user in your organisation." },
    { question: "Can the Requestor hold several people?", answer: "No. It must be a single user account. Use Assigned to for several approvers." }
  ],
  relatedTools: ["power-automate-expression-builder"],
  relatedPatterns: ["power-automate-start-approval-from-power-apps"],
  relatedLinks: [
    { href: "/guides/power-automate-choice-person-lookup-values", label: "Read Choice, Person and Lookup values" }
  ],
  relatedErrors: ["required-field-assignedto-contained-no-valid-users"],
  sources: [approvalErrorsDoc]
};

const titleMissing: ErrorPage = {
  ...base,
  slug: "approval-required-field-title-is-missing-or-empty",
  message: "Required field 'title' is missing or empty",
  title: "Fix \"Required field 'title' is missing or empty\" in a Power Automate approval",
  shortTitle: "Approval title is missing or empty",
  description: "Why an approval saves fine and then fails because its Title is empty for some runs, and how to give the title a fallback.",
  keywords: ["Required field 'title' is missing or empty", "InvalidApprovalCreateRequestTitleMissing", "Power Automate approval title empty", "approval title error", "Start and wait for an approval title"],
  quickAnswer: "Every approval needs a Title. The designer makes you fill the box, so this error appears when the title comes only from dynamic content that was empty for this run, such as a blank list column or form answer. Add fixed text to the title, or use coalesce() to fall back to a default.",
  variants: ["InvalidApprovalCreateRequestTitleMissing"],
  meaning: [
    p("The approval was created without a title. The title is the first thing approvers see in the email, in Teams and in the approvals list, so Power Automate refuses to create the approval without one.")
  ],
  causes: [
    ol(
      "The title is only one piece of dynamic content, and that value was empty for this item.",
      "The title is an expression that returned an empty string or null, such as a lookup that found nothing."
    )
  ],
  fixes: [
    p("**Add fixed text.** A title such as `Expense claim: ` followed by the dynamic content is never empty."),
    p("**Give an empty value a fallback.**"),
    code(`coalesce(triggerBody()?['Title'], 'Request with no title')`, "Expression"),
    p("`coalesce` returns the first value that isn't null. For a value that can be an empty string, use `if(empty(...), 'default', ...)` instead.")
  ],
  prevention: [
    ul(
      "Make the column or form question used in the title required.",
      "Start every approval title with fixed text that says what kind of request it is."
    )
  ],
  faqs: [
    { question: "Why did my approval fail with title is missing when the flow saved fine?", answer: "The title came from dynamic content that was empty for this run. Add fixed text or a fallback with coalesce()." }
  ],
  relatedTools: ["power-automate-expression-builder"],
  relatedPatterns: ["coalesce-empty-null-handling-power-automate"],
  relatedLinks: [
    { href: "/guides/power-automate-approvals-quick-start", label: "Approvals quick start" }
  ],
  relatedErrors: ["required-field-assignedto-contained-no-valid-users", "approval-requestor-must-be-single-valid-user"],
  sources: [approvalErrorsDoc]
};

const recordIdInvalid: ErrorPage = {
  ...base,
  slug: "approval-provided-record-id-is-null-or-invalid",
  message: "The provided record id '...' is null or invalid",
  title: "Fix \"The provided record id is null or invalid\" in Wait for an approval",
  shortTitle: "Approval record ID is null or invalid",
  description: "Why Wait for an approval fails on its Approval ID, where the right ID comes from, and how to split creating and waiting without losing the ID.",
  keywords: ["The provided record id is null or invalid", "InvalidXrmRecordId", "Wait for an approval error", "Approval ID Power Automate", "Create an approval Wait for an approval"],
  quickAnswer: "Wait for an approval needs the Approval ID that Create an approval returned, a GUID like 00000000-0000-0000-0000-000000000000. The error means the value was empty or wasn't a GUID: the wrong dynamic content was picked, Create an approval was in a branch that didn't run, or the ID was stored and read back incorrectly. Pass Approval ID from Create an approval.",
  variants: ["InvalidXrmRecordId"],
  meaning: [
    p("Most flows use **Start and wait for an approval**, which creates the approval and waits for it in one action. Some flows split it into **Create an approval** and **Wait for an approval**, to send a reminder or do other work in between. The wait action finds the approval by its ID. This error means the ID it was given was empty or not in GUID form.")
  ],
  causes: [
    ol(
      "The wait action's **Approval ID** holds other dynamic content, such as the item ID or the approval's title.",
      "Create an approval is inside a Condition branch or loop that didn't run, so its output is empty.",
      "The ID was saved to a list or table and read back with extra text, quotes or spaces.",
      "The ID was typed in by hand while testing."
    )
  ],
  fixes: [
    p("**Use the ID from Create an approval.** In the wait action, select **Approval ID** from the **Create an approval** section of dynamic content, or use:"),
    code(`outputs('Create_an_approval')?['body/name']`, "Expression"),
    p("Check the action name in the expression matches yours, with spaces as underscores."),
    p("**Keep create and wait together.** Microsoft's known issues page warns that if someone answers before the flow reaches the wait action, the flow can get stuck. Put the wait action straight after the create action, or run the other work in a parallel branch."),
    p("**Trim stored IDs.** If the ID comes from a list column, use `trim()` on it and check it with a Compose before the wait.")
  ],
  prevention: [
    ul(
      "Use Start and wait for an approval unless you need to do work while the approval is open.",
      "When you split them, keep both actions at the same level of the flow, not in different branches."
    )
  ],
  faqs: [
    { question: "Where do I get the Approval ID for Wait for an approval?", answer: "From the Create an approval action's output, named Approval ID in dynamic content." },
    { question: "Should I use Create an approval and Wait for an approval or Start and wait for an approval?", answer: "Start and wait for an approval is simpler and avoids this error. Split the actions only when the flow has to do something while the approval is open, and keep the wait close to the create." }
  ],
  relatedTools: ["power-automate-expression-builder"],
  relatedPatterns: ["power-automate-approval-timeout-escalation"],
  relatedLinks: [
    { href: "/guides/power-automate-approvals-quick-start", label: "Approvals quick start" }
  ],
  relatedErrors: ["cannot-wait-on-this-approval-in-its-current-state", "approval-timed-out-after-30-days-power-automate"],
  sources: [approvalErrorsDoc, knownIssuesDoc]
};

const cannotWait: ErrorPage = {
  ...base,
  slug: "cannot-wait-on-this-approval-in-its-current-state",
  message: "Cannot wait on this approval in its current state.",
  title: "Fix \"Cannot wait on this approval in its current state\" in Power Automate",
  shortTitle: "Cannot wait on this approval in its current state",
  description: "Why Wait for an approval fails for an approval that is no longer open, how approvals end up expired or abandoned, and how to restart the request.",
  keywords: ["Cannot wait on this approval in its current state", "ApprovalSubscriptionNotAllowed", "Wait for an approval failed", "abandoned approval Power Automate", "expired approval Power Automate"],
  quickAnswer: "Wait for an approval can only wait on an approval that is still open. When it ran, this approval had already expired or been abandoned, usually because the ID belongs to an old approval whose flow timed out, or a later run reused a stored ID. Create a new approval and wait on that one.",
  variants: ["ApprovalSubscriptionNotAllowed"],
  meaning: [
    p("The approval ID was valid, but the approval was no longer active. Microsoft says the wait action can only wait on active approvals, and this one was already expired or abandoned.")
  ],
  causes: [
    ol(
      "The flow reads an approval ID stored earlier, in a list or table, and the approval has since ended.",
      "The flow that created the approval timed out. Microsoft says an approval flow can wait for 28 days. After that the flow fails, and the approval stays in the approvals list with no flow waiting on it.",
      "A run was resubmitted, and it waits on an approval from the original run."
    )
  ],
  fixes: [
    p("**Create a new approval.** An approval that has expired or been abandoned can't be reopened. Run the flow again, or let it create a fresh approval, then wait on the new ID."),
    p("**Check before waiting on a stored ID.** If your flow waits on IDs saved earlier, keep a status column next to the ID and only wait on approvals you know are still open."),
    p("**Plan for long approvals.** For approvals that can take weeks, add a timeout and a reminder or escalation before the 28-day limit. The [timeout and escalation pattern](/patterns/power-automate-approval-timeout-escalation) shows how.")
  ],
  prevention: [
    ul(
      "Wait on an approval in the same run that created it.",
      "Set a timeout shorter than 28 days on long approvals, and decide what happens when it runs out."
    )
  ],
  faqs: [
    { question: "Can I reopen an expired Power Automate approval?", answer: "No. Create a new approval and wait on it." },
    { question: "How long can a flow wait for an approval?", answer: "Microsoft's known issues page says an approval flow can wait for 28 days. After that the flow fails, and the approval stays in the approvals list without a flow waiting on it." }
  ],
  relatedTools: [],
  relatedPatterns: ["power-automate-approval-timeout-escalation"],
  relatedLinks: [
    { href: "/guides/power-automate-limits", label: "Power Automate limits" }
  ],
  relatedErrors: ["approval-provided-record-id-is-null-or-invalid", "approval-timed-out-after-30-days-power-automate"],
  sources: [approvalErrorsDoc, knownIssuesDoc]
};

const customOptionsInvalid: ErrorPage = {
  ...base,
  slug: "approval-response-options-are-invalid",
  message: "The response options provided for this approval are invalid. Options must be less than 100 characters and cannot be blank.",
  title: "Fix \"The response options provided for this approval are invalid\" in Power Automate",
  shortTitle: "Approval response options are invalid",
  description: "The rules for custom response options in a Power Automate approval, why a blank or long option fails, and the limits on how many options approvers see in Outlook.",
  keywords: ["The response options provided for this approval are invalid", "InvalidApprovalCustomOptions", "Power Automate custom responses error", "approval response options 100 characters", "custom response approval blank option"],
  quickAnswer: "Each custom response option must have text and be shorter than 100 characters. The error usually comes from an empty extra row left in the Response options list, or an option filled from dynamic content that was blank or too long. Remove empty rows and keep options short, such as Approve, Reject, Need more information.",
  variants: ["InvalidApprovalCustomOptions"],
  meaning: [
    p("With the **Custom Responses** approval types, you list the buttons approvers can choose. Power Automate checks the list when it creates the approval and refuses it if any option is blank or 100 characters or longer.")
  ],
  causes: [
    ol(
      "An empty row was left at the end of the **Response options** list after selecting **Add new item**.",
      "An option comes from dynamic content that was empty for this run.",
      "An option is a long sentence, or a value from a column that holds long text."
    )
  ],
  fixes: [
    p("**Remove blank rows.** Open the action and delete any empty **Response options Item**."),
    p("**Keep each option short.** Put explanations in **Details**, and keep the buttons to a few words."),
    p("**Check dynamic options.** If you build options from data, make sure none can be empty, or switch to a fixed list.")
  ],
  prevention: [
    ul(
      "Use five options or fewer. Microsoft says Outlook and Outlook on the web show only the first five custom responses in the email's actionable section.",
      "Avoid **Everyone must approve** with custom responses for large groups. Microsoft says these can fail because of the size limit of the results field.",
      "Use the option text exactly in a **Switch** to read the outcome, so keep it simple to match."
    )
  ],
  faqs: [
    { question: "How long can a custom response option be in a Power Automate approval?", answer: "Less than 100 characters, and it can't be blank." },
    { question: "How many custom responses can an approval have?", answer: "Microsoft says Outlook and Outlook on the web show only the first five custom responses in the approval email, so five or fewer works best." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/power-automate-approvals-quick-start", label: "Approvals quick start" }
  ],
  relatedErrors: ["approval-required-field-title-is-missing-or-empty"],
  sources: [approvalErrorsDoc, customResponsesDoc]
};

const securityGroup: ErrorPage = {
  ...base,
  slug: "approval-user-not-member-of-environment-security-group",
  message: "Could not create a CDS system record representing user '...'. Please ask a database administrator to add the user to the authorized security group.",
  title: "Fix \"Could not create a CDS system record representing user\" in a Power Automate approval",
  shortTitle: "Approval user not in the environment's security group",
  description: "Why an approval fails for some people when the environment is limited to a security group, who has to be in the group, and the related general permissions error.",
  keywords: ["Could not create a CDS system record representing user", "XrmApplyUserNotMemberOfSecurityGroup", "XrmApprovalsGeneralPermissionsError", "approval security group error Power Automate", "add the user to the authorized security group"],
  quickAnswer: "The environment's Dataverse database is limited to a security group, and someone involved in the approval isn't in it. Microsoft says the creators, requestors and approvers of approvals all have to be members. The group's owner adds the named user, and the flow works on the next run. The general permissions variant means the approvals security roles were changed or a custom plug-in blocks the approvals tables.",
  variants: [
    "XrmApplyUserNotMemberOfSecurityGroup",
    "Encountered a general permissions error trying to access the Dataverse database. This could be caused by modification of the approvals administrator or user roles, or by an incompatible plugin.",
    "XrmApprovalsGeneralPermissionsError"
  ],
  meaning: [
    p("Every person in an approval needs a user record in the environment's Dataverse database. When an environment is tied to a security group, Dataverse only creates user records for members of that group. The approval couldn't add the user named in the message, so it failed.")
  ],
  causes: [
    ol(
      "An approver, requestor or the flow's owner isn't a member of the environment's security group.",
      "The approval was assigned to someone new, such as a new manager, who was never added to the group.",
      "For the general permissions variant: someone changed the Approvals Administrator or Approvals User security roles, or a custom plug-in restricts the approvals tables."
    )
  ],
  fixes: [
    p("**Add the user to the group.** The user's ID is in the message. The owner of the security group adds that user in the Microsoft 365 admin center or Microsoft Entra admin center. To see which group the environment uses, an administrator opens the environment in the Power Platform admin center and selects **Edit**."),
    p("**For general permissions errors**, an administrator checks that the approvals security roles haven't been changed, and that no custom plug-in blocks access to the approvals tables for users or for the Power Automate service account that creates approval records.")
  ],
  prevention: [
    ul(
      "Before you assign approvals to a new team, check they are in the environment's security group.",
      "Run approval flows in an environment whose security group includes everyone who approves."
    )
  ],
  faqs: [
    { question: "Who needs to be in the security group for Power Automate approvals?", answer: "Microsoft says everyone who creates, requests or receives approvals in that environment." },
    { question: "Can a maker fix the security group error?", answer: "Usually not. The security group's owner or an administrator adds the user." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/power-automate-approvals-quick-start", label: "Approvals quick start" }
  ],
  relatedErrors: ["approvals-dataverse-database-not-ready", "required-field-assignedto-contained-no-valid-users"],
  sources: [approvalErrorsDoc, securityGroupDoc]
};

export const approvalErrorsTwo: ErrorPage[] = [
  attachmentTooLarge,
  attachmentBlocked,
  attachmentNotBase64,
  attachmentName,
  requestorInvalid,
  titleMissing,
  recordIdInvalid,
  cannotWait,
  customOptionsInvalid,
  securityGroup
];
