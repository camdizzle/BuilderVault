import { code, learnDoc, note, ol, p, table, ul } from "../guides/types";
import type { ErrorPage } from "./types";

// Checked on 2026-12-01 against the Microsoft Teams connector reference (known issues, the 28 KB message size limit,
// BotNotInConversationRoster in government clouds, the trigger and listener adaptive card limitation, private channels,
// throttling), "Send a message in Teams using Power Automate", the Office 365 Outlook connector reference (common
// errors table, shared mailbox notes, general limits, the 504 retry note) and "Troubleshoot common issues with Outlook
// email in Power Automate".

const base = { product: "Power Automate" as const, published: "2026-12-01", updated: "2026-12-01" };

const teamsDoc = learnDoc("connectors/teams", "Microsoft Teams connector reference");
const teamsMessageDoc = learnDoc("power-automate/teams/send-a-message-in-teams", "Send a message in Teams using Power Automate");
const outlookDoc = learnDoc("connectors/office365", "Office 365 Outlook connector reference");
const emailTroubleshootDoc = learnDoc("power-automate/email-troubleshooting", "Troubleshoot common issues with Outlook email in Power Automate");

const teamsTooLarge: ErrorPage = {
  ...base,
  slug: "request-entity-too-large-teams-post-message-power-automate",
  message: "Request Entity too large",
  title: "Fix \"Request Entity too large\" when posting to Teams from Power Automate",
  shortTitle: "Request Entity too large (Teams)",
  description: "Why a Teams post or adaptive card from a flow fails with Request Entity too large, what counts toward the 28 KB message limit, and how to make the message fit.",
  keywords: ["Request Entity too large Teams", "Teams message size limit Power Automate", "Post message in a chat or channel too large", "adaptive card too large Teams flow", "Teams 28 KB limit"],
  quickAnswer: "Teams accepts messages up to about 28 KB, and that counts all the HTML: text, tables, links, mentions and images. Long HTML tables and images embedded as data are the usual cause. Post a short summary with a link to the full detail, split the content over several messages, or link to images instead of embedding them.",
  variants: ["413 Request Entity too large", "RequestEntityTooLarge"],
  meaning: [
    p("Microsoft documents a message size limit of approximately 28 KB for the Teams actions that post: Post message in a chat or channel, Reply with a message in a channel, the adaptive card actions and Update an adaptive card. The limit includes every HTML element in the message, not only the visible text, so a message that looks short can still be too big.")
  ],
  causes: [
    ol(
      "**An HTML table from Create HTML table.** Every row adds tags and attributes, so a few hundred rows passes 28 KB quickly.",
      "**An embedded image.** A picture put into the message as base64 data is far larger than the picture itself.",
      "**A large adaptive card.** A card that lists many items, with a container per row, adds up in the same way.",
      "**A whole email or document body** copied into the message."
    )
  ],
  fixes: [
    ol(
      "Check the size before posting. In a Compose, `length(outputs('Create_HTML_table'))` gives the number of characters, which is close to the size in bytes for plain text.",
      "Trim the content. Use **Select** to keep only the columns people need, and `take()` to keep the first rows.",
      "Link to the rest. Save the full table to a SharePoint file or list and post a link to it.",
      "Split it. Post a summary, then reply in the thread with further parts.",
      "Host images somewhere people can reach, such as SharePoint, and link to them rather than embedding them."
    ),
    code(`take(body('Select_open_requests'), 20)`, "Keep the first 20 rows")
  ],
  prevention: [ul("Treat Teams posts as notifications that point to the detail, not as the place the detail lives.", "Put the row count in the message, such as 20 of 143 open requests, and link to the full list.")],
  faqs: [
    { question: "What is the message size limit for Teams in Power Automate?", answer: "About 28 KB per message, counting all the HTML in it, such as text, images, links, tables and mentions." },
    { question: "Does the 28 KB limit apply to adaptive cards?", answer: "Yes. It applies to the adaptive card actions, including Post adaptive card and wait for a response and Update an adaptive card." }
  ],
  relatedTools: ["adaptive-card-preview-snippets"],
  relatedPatterns: ["teams-reply-in-thread-channel-message"],
  relatedLinks: [{ href: "/guides/power-automate-teams-quick-start", label: "Teams connector quick start" }],
  relatedErrors: ["botnotinconversationroster-teams-power-automate", "429-rate-limit-exceeded-power-automate"],
  sources: [teamsDoc, teamsMessageDoc]
};

const botRoster: ErrorPage = {
  ...base,
  slug: "botnotinconversationroster-teams-power-automate",
  message: "BotNotInConversationRoster - The bot is not part of the conversation roster",
  title: "Fix \"BotNotInConversationRoster\" when a flow posts to Teams",
  shortTitle: "BotNotInConversationRoster",
  description: "Why a Teams action that posts as the Flow bot fails with The bot is not part of the conversation roster, including in government cloud tenants, and how to post as User instead.",
  keywords: ["BotNotInConversationRoster", "The bot is not part of the conversation roster", "Flow bot Teams error", "Power Automate Teams GCC Flow bot", "Post as Flow bot fails"],
  quickAnswer: "The action posts as the Flow bot, and the bot can't post into that chat or channel. Microsoft documents this error for government cloud tenants (GCC, GCC High and DoD), where the Flow bot isn't supported. Change Post as to User. In a commercial tenant, also check that the Workflows app is allowed in the Teams admin center.",
  variants: ["The bot is not part of the conversation roster.", "BotNotInConversationRoster"],
  meaning: [
    p("When a Teams action posts as the Flow bot, the message comes from the Workflows app rather than from a person. Teams only lets a bot post into a conversation it belongs to. This error says the bot isn't on the list of members, the roster, for the chat or channel."),
    table(
      ["Post as", "Appears to come from", "Works in"],
      ["Flow bot", "Workflows", "Commercial tenants only"],
      ["User", "The owner of the Teams connection", "Commercial and government tenants"]
    )
  ],
  causes: [
    ol(
      "**A government cloud tenant.** Microsoft says the Flow bot poster option is available only in commercial tenants and documents this exact error for GCC, GCC High and DoD.",
      "**The Workflows app is blocked.** The posting actions need the Workflows app to be available and allowed in the Teams admin center.",
      "**A private channel.** Posting a message or adaptive card to a private channel isn't supported."
    )
  ],
  fixes: [
    ol(
      "Open the Teams action and change **Post as** from Flow bot to **User**. The message then comes from the person who owns the connection, so use a service account if it shouldn't look like a person.",
      "In a commercial tenant, ask a Teams administrator to check that the Workflows app is allowed under Manage apps and in the app permission policy that applies to the flow's owner.",
      "If the target is a private channel, post to a standard channel or a group chat instead."
    )
  ],
  prevention: [ul("In a government tenant, build every Teams action with Post as set to User from the start.", "Run Teams flows from a service account, so messages posted as User don't appear to come from a colleague.")],
  faqs: [
    { question: "Can I use the Flow bot in a GCC tenant?", answer: "No. Microsoft says the Flow bot poster option is available only in commercial tenants. Use the User option in GCC, GCC High and DoD." },
    { question: "Can a flow post to a private Teams channel?", answer: "Not with the Teams connector. Posting a message or adaptive card to a private channel isn't supported." }
  ],
  relatedTools: [],
  relatedPatterns: ["teams-post-as-flow-bot-user-choose"],
  relatedLinks: [{ href: "/guides/power-automate-teams-quick-start", label: "Teams connector quick start" }],
  relatedErrors: ["request-entity-too-large-teams-post-message-power-automate", "something-went-wrong-please-try-again-teams-adaptive-card"],
  sources: [teamsDoc, teamsMessageDoc]
};

const cardSomethingWrong: ErrorPage = {
  ...base,
  slug: "something-went-wrong-please-try-again-teams-adaptive-card",
  message: "Something went wrong, please try again",
  title: "Fix \"Something went wrong, please try again\" when someone answers a Teams adaptive card",
  shortTitle: "Something went wrong on a Teams adaptive card",
  description: "Why users see Something went wrong, please try again when they submit an adaptive card posted from a flow, and why Post adaptive card and wait for a response fixes it.",
  keywords: ["Something went wrong, please try again adaptive card", "When someone responds to an adaptive card not working", "Teams adaptive card submit error", "Post adaptive card in a chat or channel response", "Post adaptive card and wait for a response"],
  quickAnswer: "This is the known problem with a trigger and listener pair: one flow posts the card with Post adaptive card in a chat or channel, and a second flow starts with When someone responds to an adaptive card. The second flow doesn't send Teams the reply it expects, so the user sees this message. Use Post adaptive card and wait for a response in one flow instead.",
  variants: ["Something went wrong. Please try again."],
  meaning: [
    p("When someone selects a submit button on a card, Teams sends the answer to the flow and waits for a reply saying it was received. Microsoft documents that the When someone responds to an adaptive card trigger doesn't handle that reply when the card was posted by Post adaptive card in a chat or channel. Teams then shows the user an error, even though the flow may have run.")
  ],
  causes: [
    ol(
      "**A trigger and listener design.** One flow posts the card and a separate flow listens for responses.",
      "**A user outside the organisation.** When someone responds to an adaptive card doesn't work for guest or external users.",
      "**A flow outside the default environment.** That trigger works only in the default environment."
    )
  ],
  fixes: [
    ol(
      "Replace the pair with one flow that uses **Post adaptive card and wait for a response**. The flow pauses until someone answers, and the answers are available in the next steps.",
      "Set **Update message** on that action, so the card is replaced by a confirmation once it has been answered and can't be submitted twice.",
      "If the flow must not wait for long, keep the waiting part in a child flow, or post a link to a Power Apps form instead of a card."
    ),
    note("Post adaptive card and wait for a response waits for the first answer from anyone. To collect an answer from each person, send each one their own card, for example in an Apply to each with concurrency turned on.")
  ],
  prevention: [ul("Default to Post adaptive card and wait for a response for any card with a submit button.", "Keep the card's flow in the default environment if you need the When someone responds trigger, and test with a member account, not a guest.")],
  faqs: [
    { question: "Why does my Teams adaptive card say Something went wrong when I submit it?", answer: "If the card was posted with Post adaptive card in a chat or channel and a separate flow uses When someone responds to an adaptive card, Teams doesn't get the reply it expects. Use Post adaptive card and wait for a response instead." },
    { question: "Does When someone responds to an adaptive card work for guests?", answer: "No. Microsoft lists it as not working for guest or external users." }
  ],
  relatedTools: ["adaptive-card-preview-snippets"],
  relatedPatterns: ["adaptive-card-input-form-teams-collect-data", "update-adaptive-card-after-action-teams"],
  relatedLinks: [
    { href: "/guides/power-automate-teams-quick-start", label: "Teams connector quick start" },
    { href: "/guides/worked-example-adaptive-card-approval-teams", label: "Worked example: an adaptive card approval in Teams" }
  ],
  relatedErrors: ["botnotinconversationroster-teams-power-automate"],
  sources: [teamsDoc]
};

const restNotSupported: ErrorPage = {
  ...base,
  slug: "rest-api-is-not-yet-supported-for-this-mailbox",
  message: "REST API is not yet supported for this mailbox.",
  title: "Fix \"REST API is not yet supported for this mailbox\" in Power Automate",
  shortTitle: "REST API is not yet supported for this mailbox",
  description: "Why the Office 365 Outlook connector rejects a mailbox with REST API is not yet supported, from on-premises Exchange to Outlook.com accounts, and which connector or mailbox to use instead.",
  keywords: ["REST API is not yet supported for this mailbox", "Office 365 Outlook connector mailbox not supported", "Power Automate on-premises mailbox", "Outlook.com Power Automate error", "Office 365 Outlook REST API error"],
  quickAnswer: "The connection's mailbox isn't an Exchange Online mailbox the connector can reach. It is on a dedicated or on-premises Exchange server, it is a personal Outlook.com account, or it isn't licensed with a Microsoft 365 plan. Sign the connection in with a work or school account whose mailbox is in Exchange Online, or use the Outlook.com connector for a personal account.",
  variants: ["MailboxNotEnabledForRESTAPI", "REST API is not yet supported for this mailbox"],
  meaning: [p("The Office 365 Outlook connector talks to the mailbox through Exchange Online's REST interface. When the mailbox lives somewhere that doesn't offer it, every action and trigger on that connection fails with this message.")],
  causes: [
    ol(
      "**The mailbox is on premises.** In a hybrid organisation, a mailbox that hasn't been moved to Exchange Online, or one on a dedicated Exchange server, isn't supported.",
      "**A personal Outlook.com account** was used to sign in to the Office 365 Outlook connector.",
      "**The mailbox isn't licensed.** It isn't in a Microsoft 365 plan that includes Power Automate, or the user has no Exchange Online licence."
    )
  ],
  fixes: [
    ol(
      "Find out where the mailbox is. An Exchange administrator can check in the Exchange admin center whether it is in Exchange Online.",
      "For an on-premises mailbox, ask the administrator to move it to Exchange Online, or create the connection with an account whose mailbox is already there.",
      "For an Outlook.com address, use the **Outlook.com** connector instead.",
      "After any change, delete the Office 365 Outlook connection and create it again, so it picks up the new mailbox."
    )
  ],
  prevention: [ul("Run important email flows from a licensed service account with an Exchange Online mailbox.", "In a hybrid organisation, confirm that the flow owner's mailbox has moved before building on it.")],
  faqs: [
    { question: "Can Power Automate use an on-premises Exchange mailbox?", answer: "Not through the Office 365 Outlook connector. It needs a mailbox in Exchange Online." },
    { question: "How do I use an Outlook.com account in Power Automate?", answer: "Use the Outlook.com connector. The Office 365 Outlook connector is for work and school mailboxes." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [{ href: "/guides/power-automate-outlook-quick-start", label: "Outlook connector quick start" }],
  relatedErrors: ["access-to-odata-is-disabled-outlook-power-automate", "specified-object-was-not-found-in-the-store"],
  sources: [outlookDoc, emailTroubleshootDoc]
};

const odataDisabled: ErrorPage = {
  ...base,
  slug: "access-to-odata-is-disabled-outlook-power-automate",
  message: "Access to OData is disabled.",
  title: "Fix \"Access to OData is disabled\" in the Office 365 Outlook connector",
  shortTitle: "Access to OData is disabled",
  description: "Why Outlook actions in a flow fail with Access to OData is disabled, usually an Exchange policy that blocks REST access or the connector's user agents, and what an administrator can change.",
  keywords: ["Access to OData is disabled", "Office 365 Outlook Access to OData is disabled", "EWS application access policy Power Automate", "Outlook connector blocked by Exchange", "Power Automate Outlook REST disabled"],
  quickAnswer: "Exchange is refusing REST access for this mailbox. Usually an administrator has turned it off, or an EWS application access policy only allows certain apps and the connector's user agents aren't on the list. An Exchange administrator needs to allow the connector. You can't fix it from inside the flow.",
  variants: ["Access to OData is disabled"],
  meaning: [p("OData is the REST protocol the connector uses to reach the mailbox. Microsoft lists this as the error you see when the REST API isn't enabled for the mailbox, and notes that dedicated, sandbox or test accounts can show it too.")],
  causes: [
    ol(
      "**REST access is turned off** for the mailbox or the organisation.",
      "**An EWS application access policy** allows only listed applications, and the connector's user agents aren't on it.",
      "**A dedicated, sandbox or test account** that isn't a normal Exchange Online mailbox."
    )
  ],
  fixes: [
    ol(
      "Send the exact error and the mailbox address to your Exchange administrator.",
      "Ask them to check that REST access is enabled for the mailbox.",
      "If the organisation uses an EWS application access policy, ask them to add the user agents Microsoft lists for the connector, which include `Microsoft Flow*`, `PowerApps/*`, `azure-logic-apps/*` and `LogicAppsDesigner/*`. The full list is in the connector reference.",
      "If the account is a test or sandbox account, use a licensed account with an Exchange Online mailbox."
    )
  ],
  prevention: [ul("When an organisation tightens Exchange access, check its flows against the new policy before it takes effect.")],
  faqs: [{ question: "What does Access to OData is disabled mean in Power Automate?", answer: "Exchange is blocking REST access to the mailbox, often through a policy that only allows listed applications. An Exchange administrator needs to allow the connector." }],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [{ href: "/guides/power-automate-outlook-quick-start", label: "Outlook connector quick start" }],
  relatedErrors: ["rest-api-is-not-yet-supported-for-this-mailbox", "access-blocked-by-conditional-access-policies-power-automate"],
  sources: [outlookDoc]
};

const itemIdMailbox: ErrorPage = {
  ...base,
  slug: "item-id-doesnt-belong-to-current-mailbox-power-automate",
  message: "Item ID doesn't belong to current mailbox",
  title: "Fix \"Item ID doesn't belong to current mailbox\" in a shared mailbox flow",
  shortTitle: "Item ID doesn't belong to current mailbox",
  description: "Why an Outlook action that replies to, moves or flags an email from a shared mailbox fails with Item ID doesn't belong to current mailbox, and how to point the action at the right mailbox.",
  keywords: ["Item ID doesn't belong to current mailbox", "Item Id doesn't belong to the current mailbox", "shared mailbox reply Power Automate", "move email shared mailbox flow error", "Original Mailbox Address"],
  quickAnswer: "The email came from a shared mailbox, but the action looks for it in the connection owner's own mailbox. Fill in the action's Original Mailbox Address (or Mailbox Address) with the shared mailbox's address. Older flows built before shared mailbox support was added need this field set by hand.",
  variants: ["ErrorInvalidMailboxItemId", "Item Id doesn't belong to the current mailbox."],
  meaning: [p("Every email has an ID that is only valid in the mailbox it lives in. The trigger read the email from a shared mailbox, then a later action such as Reply to email, Move email, Flag email or Get attachment looked for that ID in your own mailbox and found that it belongs elsewhere.")],
  causes: [
    ol(
      "**The mailbox address is empty** on the action that works with the email, so it defaults to the connection owner's mailbox.",
      "**A flow built before May 2020**, when the connector added shared mailbox support. Microsoft says those actions must be updated to set the shared mailbox address.",
      "**The wrong address** is used, such as a person's address where the shared mailbox's is needed."
    )
  ],
  fixes: [
    ol(
      "Open each action after the trigger that uses the Message Id.",
      "Under advanced parameters, set **Original Mailbox Address** (or **Mailbox Address**) to the shared mailbox's address, the same one the trigger uses.",
      "Save, and test with a new email."
    ),
    note("The account behind the connection needs access to the shared mailbox. If the error changes to The specified object was not found in the store, the address is right but the permissions aren't.")
  ],
  prevention: [ul("Put the shared mailbox address in one variable or environment variable and use it in the trigger and every action.")],
  faqs: [{ question: "How do I reply to an email in a shared mailbox with Power Automate?", answer: "Use Reply to email and set Original Mailbox Address to the shared mailbox's address. Without it, the action looks in your own mailbox." }],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [{ href: "/guides/power-automate-outlook-quick-start", label: "Outlook connector quick start" }],
  relatedErrors: ["specified-object-was-not-found-in-the-store", "not-authorized-to-send-mail-on-behalf-of-sending-account"],
  sources: [outlookDoc, emailTroubleshootDoc]
};

const attachmentNull: ErrorPage = {
  ...base,
  slug: "parameter-attachment-content-cannot-be-null-or-empty",
  message: "Parameter 'Attachment Content' cannot be null or empty.",
  title: "Fix \"Parameter 'Attachment Content' cannot be null or empty\" in Send an email (V2)",
  shortTitle: "Attachment Content cannot be null or empty",
  description: "Why Send an email (V2) rejects an attachment with Attachment Content cannot be null or empty, from an empty file read to the wrong dynamic content, and how to pass file content the action accepts.",
  keywords: ["Parameter 'Attachment Content' cannot be null or empty", "Attachment Content cannot be null", "Send an email V2 attachment error", "Power Automate email attachment empty", "Power Automate attach file to email"],
  quickAnswer: "The action got an attachment with nothing in it. Check that the content comes from the File Content output of Get file content (or Get attachment), not from a name or ID, and that the file read actually returned something. If you are building the file from text, encode it first, as Microsoft suggests, with base64() for plain text.",
  variants: ["Attachment Content cannot be null or empty"],
  meaning: [p("Each attachment needs a name and content. The content is missing or empty, so the email isn't sent. The action checks this before it talks to Outlook, so nothing reaches the recipient.")],
  causes: [
    ol(
      "**The wrong dynamic content.** The file's name, path or ID was chosen instead of its content.",
      "**An empty read.** Get file content ran on a file with no content, or on a path that returned nothing, and its output was passed on.",
      "**An attachments array** built with Select or an Append to array variable step where the content key is misspelled or empty for some items.",
      "**Text passed as content** without encoding."
    )
  ],
  fixes: [
    ol(
      "Open the run history and look at the input of Send an email (V2). Find the attachment whose content is blank.",
      "Map content to the **File Content** output of Get file content, or to **Content Bytes** of Get attachment (V2).",
      "When the array is built in a loop, check each item has both Name and ContentBytes before appending it, and skip ones that don't.",
      "For text you build in the flow, such as a CSV, use the Create CSV table output or wrap text in `base64()` as described below."
    ),
    code(`[
  {
    "Name": "report.csv",
    "ContentBytes": "@{base64(body('Create_CSV_table'))}"
  }
]`, "Attachments array built from text")
  ],
  prevention: [ul("Add a condition before sending that checks the attachment's content isn't empty, and send without it or alert someone if it is.", "Keep attachments small. The connector's maximum mail content length is 49 MB, and inline images in the body are limited to 1 MB each after encoding.")],
  faqs: [{ question: "How do I attach a SharePoint file to an email in Power Automate?", answer: "Use Get file content, then in Send an email (V2) set the attachment name and set the content to the File Content output." }],
  relatedTools: ["power-automate-expression-builder"],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/power-automate-outlook-quick-start", label: "Outlook connector quick start" },
    { href: "/guides/power-apps-send-email-office-365-outlook", label: "Send email from Power Apps" }
  ],
  relatedErrors: ["request-failed-try-again-later-504-outlook-duplicate-emails"],
  sources: [emailTroubleshootDoc, outlookDoc]
};

const outlook504: ErrorPage = {
  ...base,
  slug: "request-failed-try-again-later-504-outlook-duplicate-emails",
  message: "{ \"status\": 504, \"message\": \"Request failed. Try again later\" }",
  title: "Fix \"Request failed. Try again later\" (504) and duplicate emails from Outlook in Power Automate",
  shortTitle: "Outlook 504 Request failed. Try again later",
  description: "Why Office 365 Outlook actions time out with a 504, why the email can still be sent and then sent again when the action retries, and how to stop duplicate emails.",
  keywords: ["Request failed. Try again later 504 Outlook", "Power Automate duplicate emails", "Send an email V2 sent twice", "Office 365 Outlook 504 gateway timeout", "Power Automate retry policy email"],
  quickAnswer: "The request to Outlook took longer than the service's time limit, so the action got a 504. That doesn't mean it failed: the email may have been sent anyway. The action then retries, up to four times by default, which is how people get the same email twice. Make the request smaller and faster, and for sends, set the action's retry policy to None if a duplicate is worse than a missed email.",
  variants: ["Request failed. Try again later", "504 GatewayTimeout Office 365 Outlook"],
  meaning: [
    p("Microsoft notes that the Graph API has a 30-second time-out and the Outlook REST API a 60-second one. When Outlook doesn't answer in time, the connector returns 504. Because the work may already be done, Microsoft warns that the default retries can produce duplicates, such as the same email sent twice.")
  ],
  causes: [
    ol(
      "**Large content.** Big attachments or images embedded in the body make the request slow.",
      "**Many recipients or many emails at once,** such as a loop with high concurrency sending to one mailbox.",
      "**A busy mailbox.** Office also limits each mailbox, so several flows using the same one can slow it down.",
      "**A temporary problem** in the service."
    )
  ],
  fixes: [
    ol(
      "Check the Sent Items folder of the sending mailbox before re-running anything. The email may have gone.",
      "Make the email smaller: link to files in SharePoint or OneDrive instead of attaching them, and don't embed large images.",
      "Lower the concurrency of loops that send email, so fewer requests reach the mailbox at the same time.",
      "If a duplicate is worse than a missed email, open the action's **Settings** and set **Retry policy** to None. Then add a step that runs after a failure and alerts someone, so a real failure isn't silent."
    ),
    table(
      ["Retry policy", "Effect on a 504"],
      ["Default", "Up to four retries. Reliable delivery, possible duplicates"],
      ["None", "No retries. No duplicates, but the run fails and needs handling"]
    )
  ],
  prevention: [ul("Send reports as links, not attachments.", "Keep within the connector's limits: 300 calls per connection every 60 seconds and 500 MB of email content per connection every 5 minutes for send actions.")],
  faqs: [
    { question: "Why does Power Automate send the same email twice?", answer: "A send action can time out with a 504 after the email has already gone. The action then retries, up to four times by default, and each retry can send it again." },
    { question: "Should I turn off retries on Send an email?", answer: "Only if a duplicate email is worse than a missed one. Without retries, add a step that runs after a failure so someone knows." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [{ href: "/guides/power-automate-outlook-quick-start", label: "Outlook connector quick start" }],
  relatedErrors: ["badgateway-502-power-automate", "429-rate-limit-exceeded-power-automate", "parameter-attachment-content-cannot-be-null-or-empty"],
  sources: [outlookDoc, emailTroubleshootDoc]
};

export const teamsOutlookErrors: ErrorPage[] = [teamsTooLarge, botRoster, cardSomethingWrong, restNotSupported, odataDisabled, itemIdMailbox, attachmentNull, outlook504];
