import { code, learnDoc, note, ol, p, table, ul } from "../guides/types";
import type { ErrorPage } from "./types";

// Checked on 2026-12-25 against Microsoft support articles (SupportArticles-docs, support/power-platform/power-automate):
// - flow-run-issues/triggers-troubleshoot.md (ms.date 08/07/2026): "Looks like this workflow is disabled by your
//   organization", suspended flows, flow checker reports the data policy violation.
// - approvals/common-errors-creating-and-assigning-flow-approvals.md (ms.date 04/28/2026): ResourceDisabledInTenant and
//   ApplicationDisabledInTenant messages; approvals/flow-approval-cds-provisioning-errors.md (ms.date 04/28/2026):
//   AADApplicationDisabled, the enterprise applications to enable, Conditional Access.
// - process-mining/process-mining-license-error.md (ms.date 09/14/2024): "has not been assigned any License" and both
//   resolutions.
// Also checked: Impact of data policies on apps and flows (power-platform/admin/dlp-impact-policies-apps-flows) and
// Connector classification (power-platform/admin/dlp-connector-classification).
// Why no Teams-specific pages: the only Teams and Flow bot errors Microsoft publishes word for word (in the Teams
// connector reference's known issues) already have pages in teams-outlook-errors.ts. Microsoft's Teams Workflows webhook
// documentation describes limits but publishes no further error text, so these three uncovered Power Automate errors
// from the support articles fill the slots instead.

const base = { product: "Power Automate" as const, published: "2026-12-25", updated: "2026-12-25" };

const triggersDoc = learnDoc("troubleshoot/power-platform/power-automate/flow-run-issues/triggers-troubleshoot", "Troubleshoot cloud flow triggers");
const dlpImpactDoc = learnDoc("power-platform/admin/dlp-impact-policies-apps-flows", "Impact of data policies on apps and flows");
const dlpClassDoc = learnDoc("power-platform/admin/dlp-connector-classification", "Connector classification in data policies");
const approvalErrorsDoc = learnDoc("troubleshoot/power-platform/power-automate/approvals/common-errors-creating-and-assigning-flow-approvals", "Common errors creating and assigning Power Automate Approvals");
const provisioningDoc = learnDoc("troubleshoot/power-platform/power-automate/approvals/flow-approval-cds-provisioning-errors", "Approvals Dataverse provisioning errors and recommendations");
const miningLicenceDoc = learnDoc("troubleshoot/power-platform/power-automate/process-mining/process-mining-license-error", "The user has not been assigned any license error in process mining");
const miningOverviewDoc = learnDoc("power-automate/process-advisor-overview", "Overview of process mining and task mining in Power Automate");

const workflowDisabled: ErrorPage = {
  ...base,
  slug: "looks-like-this-workflow-is-disabled-by-your-organization",
  message: "Looks like this workflow is disabled by your organization",
  title: "Fix \"Looks like this workflow is disabled by your organization\" in Power Automate",
  shortTitle: "Workflow is disabled by your organization",
  description: "Why Power Automate refuses to create or run a flow with this message, how a data policy (DLP) causes it, how to find the policy and the connector it blocks, and what makers and admins can change.",
  keywords: [
    "Looks like this workflow is disabled by your organization",
    "workflow disabled by your organization Power Automate",
    "flow blocked by data policy",
    "DLP policy blocks flow",
    "flow suspended data policy",
    "Power Automate connector blocked"
  ],
  quickAnswer: "A data policy (DLP) set by your admins blocks a connector the flow uses, or puts two of its connectors in groups that can't be mixed. Microsoft says you can see this message when you create a flow in the portal or through an integration. Open Flow checker to see which connectors it objects to, then remove or replace them. If the flow genuinely needs them, an admin has to find the tenant or environment policy that blocks it and change it.",
  variants: [
    "Looks like this workflow is disabled by your organization.",
    "Suspended (flow status after a data policy change)"
  ],
  meaning: [
    p("Admins use data policies to decide which connectors can be used in an environment and which can be used together. Connectors are put in **Business**, **Non-business** or **Blocked** groups. A flow can use connectors from only one of the first two groups, and none from **Blocked**."),
    p("This message means the flow you're creating, or the template or integration that's creating it for you, uses a connector the policy doesn't allow. Power Automate stops it before it can be saved and run."),
    p("An existing flow that breaks a new or changed policy behaves differently: Power Automate marks it **Suspended** and its trigger stops firing until the maker fixes it. Microsoft says this happens in the background in polling mode, so it can come some time after the policy change.")
  ],
  causes: [
    ol(
      "A connector in the flow is in the **Blocked** group of a policy that covers this environment.",
      "The flow mixes a **Business** connector, such as SharePoint, with a **Non-business** one, such as a social media or personal email connector.",
      "The flow uses an HTTP step or the **When an HTTP request is received** trigger, which admins can classify or block like any other connector.",
      "A template, a Teams workflow or another product creating the flow for you uses a connector your organisation has blocked.",
      "A tenant-level policy applies on top of the environment's own policy, so a connector that's fine in one place is blocked here."
    )
  ],
  fixes: [
    ol(
      "Open the flow in the designer, or create it without the step that fails, and select **Flow checker** (the stethoscope icon). It lists the data policy problems.",
      "Note the connectors it names. If one is blocked, replace it with an allowed one, for example Office 365 Outlook instead of a personal email connector.",
      "If two connectors clash between Business and Non-business, redesign the flow to use connectors from one group only.",
      "Save the flow. When Flow checker is clear, turn it on. A flow that was **Suspended** needs to be turned on again after the fix.",
      "If the flow really needs the blocked connector, send your admin the flow's name, environment and the connectors involved."
    ),
    p("**For admins:** in the Power Platform admin center, open **Data policies**, check both tenant-level and environment-level policies that include the environment, and find the one that blocks the connector. Then decide whether to move the connector to the right group, or to leave the policy and help the maker redesign."),
    note("Don't look for a way around a data policy. Policies exist to protect business data, so ask your admin when one gets in the way of real work.")
  ],
  prevention: [
    ul(
      "Before building, ask your admin which connectors are Business, Non-business and Blocked in the environment you use.",
      "Build business automation in an environment whose policy matches what it needs, rather than in the default environment.",
      "Admins: tell makers before tightening a policy, and check which flows will be suspended first."
    )
  ],
  faqs: [
    { question: "What does \"Looks like this workflow is disabled by your organization\" mean?", answer: "A data policy (DLP) set by your admins blocks a connector the flow uses, or doesn't allow two of its connectors to be used together. Power Automate stops the flow being created or run." },
    { question: "How do I find which connector is blocked?", answer: "Open the flow in the designer and select Flow checker. It lists the data policy violations and the connectors involved." },
    { question: "Can I fix it myself?", answer: "Only by removing or replacing the connectors the policy doesn't allow. Changing the policy itself needs a Power Platform admin." },
    { question: "Why was my existing flow suspended?", answer: "A data policy was created or changed after the flow was built, and the flow now breaks it. Fix the violation that Flow checker reports, then turn the flow on again." }
  ],
  relatedTools: ["error-message-finder"],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/why-power-automate-flow-turned-off-or-suspended", label: "Why was my flow turned off or suspended?" },
    { href: "/guides/power-platform-data-policies-admin", label: "Data policies for admins" },
    { href: "/guides/power-platform-environments-data-policies", label: "Environments and data policies" }
  ],
  relatedErrors: ["403-forbidden-power-automate", "problem-with-the-flows-trigger"],
  sources: [triggersDoc, dlpImpactDoc, dlpClassDoc]
};

const approvalsAppDisabled: ErrorPage = {
  ...base,
  slug: "approvals-resource-or-flow-application-disabled-by-tenant-administrator",
  message: "Resource 'https://publishers.crm.dynamics.com' has been disabled by your tenant administrator. Contact your tenant administrator and request that they enable 'https://publishers.crm.dynamics.com' in the Azure Portal.",
  title: "Fix approvals failing with \"has been disabled by your tenant administrator\" (AADApplicationDisabled)",
  shortTitle: "Approvals: resource or Flow application disabled by tenant admin",
  description: "Why a Power Automate approval fails because a Microsoft Entra enterprise application is disabled or blocked, which applications Approvals needs, and what a tenant administrator has to switch back on.",
  keywords: [
    "has been disabled by your tenant administrator",
    "AADApplicationDisabled",
    "ResourceDisabledInTenant",
    "ApplicationDisabledInTenant",
    "The Flow Enterprise Application has been disabled",
    "publishers.crm.dynamics.com disabled",
    "approvals provisioning failed Entra application"
  ],
  quickAnswer: "Approvals keep their data in a Dataverse database, and setting that up needs certain Microsoft Entra enterprise applications to be allowed to sign in. Your tenant has disabled one of them, or Conditional Access blocks it. A tenant administrator has to open Enterprise applications in Microsoft Entra ID and enable Dataverse (Dynamics CRM Online), Microsoft Flow Service and Microsoft Flow Dataverse Integration Service for user sign-in, and check that Conditional Access allows them. Then run the approval flow again.",
  variants: [
    "ResourceDisabledInTenant",
    "ApplicationDisabledInTenant",
    "Failed to create the Dataverse database in this environment with status code 'AADApplicationDisabled'.",
    "The Flow Enterprise Application has been disabled by your tenant administrator. Contact your tenant administrator and request that they enable Microsoft Flow applications 'Microsoft Flow Service' (AppID: '...') and 'Microsoft Flow CDS Integration Service' (AppID: '...') in the Azure Portal."
  ],
  meaning: [
    p("The first approval in an environment creates a Dataverse database and installs the Approvals solution in it. Later approvals read and write that database. Both steps sign in through enterprise applications in your Microsoft Entra tenant."),
    p("This message means one of those applications is turned off for sign-in, or blocked for the user by a Conditional Access policy, so Power Automate can't reach the database. Microsoft says the exact wording depends on how far the environment got: no database yet, a database without Approvals, or Approvals already installed."),
    table(
      ["Message mentions", "Code", "Application that's disabled"],
      ["the resource `publishers.crm.dynamics.com`", "ResourceDisabledInTenant", "Dataverse, also shown as Dynamics CRM Online"],
      ["The Flow Enterprise Application", "ApplicationDisabledInTenant", "Microsoft Flow Service and the Flow Dataverse (CDS) integration service"],
      ["status code 'AADApplicationDisabled'", "AADApplicationDisabled", "Either of the above, during database creation"]
    )
  ],
  causes: [
    ol(
      "A tenant administrator set **Enabled for users to sign-in** to **No** on the Dataverse (Dynamics CRM Online) enterprise application, often while tidying up apps that looked unused.",
      "The Microsoft Flow Service or Flow Dataverse integration application was disabled the same way.",
      "A Conditional Access policy blocks one of these applications for the user who runs the approval, for example by location or device.",
      "The environment's database was never created because the first approval hit this block, so every later approval fails too."
    )
  ],
  fixes: [
    p("This needs a tenant administrator. Send them the full error from the failed run."),
    ol(
      "In the Azure portal or Microsoft Entra admin center, go to **Microsoft Entra ID** > **Enterprise applications**.",
      "Find the Dataverse application. Microsoft identifies it by the application ID shown below this list.",
      "Open its **Properties** and set **Enabled for users to sign-in** to **Yes**.",
      "Do the same for **Microsoft Flow Service** and **Microsoft Flow Dataverse Integration Service** (shown as Microsoft Flow CDS Integration Service in older messages).",
      "Check Conditional Access policies that target these applications, and make sure they allow the people who use approvals.",
      "Run the approval flow again. If the database still wasn't created, the first successful run creates it, which can take several minutes."
    ),
    code("00000007-0000-0000-c000-000000000000", "Dataverse (Dynamics CRM Online) application ID"),
    p("Afterwards, an administrator can confirm in the Power Platform admin center that the environment has a Dataverse database in the **Ready** state and that the Approvals solutions appear under **Solutions**.")
  ],
  prevention: [
    ul(
      "Document these three applications as required for Power Automate, so they aren't disabled in a clean-up of enterprise applications.",
      "Test Conditional Access changes against a Power Automate approval before rolling them out.",
      "Run one test approval in each new environment before makers start building."
    )
  ],
  faqs: [
    { question: "What is AADApplicationDisabled in Power Automate approvals?", answer: "It means a Microsoft Entra enterprise application that Approvals needs, usually Dataverse (Dynamics CRM Online), is disabled for sign-in in your tenant or blocked by Conditional Access, so the approvals database can't be created or used." },
    { question: "Can a maker fix this?", answer: "No. A tenant administrator has to enable the applications in Microsoft Entra ID and check Conditional Access. The maker can only send them the error." },
    { question: "Which applications must be enabled for approvals?", answer: "Microsoft lists Microsoft Flow Service, Microsoft Flow Dataverse Integration Service, and Dynamics CRM Online or Dataverse. All three must be enabled for user sign-in and not blocked by Conditional Access." }
  ],
  relatedTools: ["error-message-finder"],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/power-automate-approvals-quick-start", label: "Approvals quick start" },
    { href: "/guides/power-platform-security-features-admin", label: "Security features for admins" }
  ],
  relatedErrors: ["approvals-dataverse-database-not-ready", "access-blocked-by-conditional-access-policies-power-automate", "approvals-connection-owner-was-not-found-in-graph"],
  sources: [approvalErrorsDoc, provisioningDoc]
};

const miningLicence: ErrorPage = {
  ...base,
  slug: "process-mining-user-has-not-been-assigned-any-license",
  message: "Error loading users for this process: the user (id=<GUID>) has not been assigned any License. Please contact your system administrator to assign license to this user for the action to succeed.",
  title: "Fix \"the user has not been assigned any License\" when opening a process in process mining",
  shortTitle: "Process mining: user has not been assigned any License",
  description: "Why a process in Power Automate process mining won't open because it's shared with a user who has left or has no licence, and the two ways Microsoft documents to remove that user.",
  keywords: [
    "has not been assigned any License process mining",
    "Error loading users for this process",
    "process mining licence error",
    "Power Automate process mining shared user left",
    "process advisor licence error"
  ],
  quickAnswer: "The process is shared with someone who no longer has a Power Automate licence, usually because they left or their account was disabled, and process mining fails while loading the people it's shared with. Remove that user's access: either delete the user from Dataverse, or run a one-off flow that revokes their access to the process with Dataverse's Revoke Access action. The user's ID is in the error message.",
  variants: ["Error loading users for this process"],
  meaning: [
    p("When you open a process in process mining, Power Automate loads everyone the process is shared with. If one of them has no Power Automate licence, loading fails and the process shows this error instead of opening."),
    p("The GUID in the message is that user's ID in Dataverse. Keep it: you need it for the fix.")
  ],
  causes: [
    ol(
      "Someone the process was shared with left the organisation and their licence was removed.",
      "Their account was disabled.",
      "Their Power Automate licence was taken away or never assigned."
    )
  ],
  fixes: [
    p("**Option 1: delete the user from Dataverse.** An administrator removes the user record from the environment, following Microsoft's guidance on deleting a user. Use this when the person has left for good."),
    p("**Option 2: revoke their access with a flow.** This removes only their access to this process."),
    ol(
      "In Power Automate, select **My flows** > **+ New flows** > **Instant cloud flow**.",
      "Add the Dataverse action **Perform an unbound action** and set **Action Name** to **Revoke Access**.",
      "Set **Target** to the process, using the process ID from the process's address in your browser, in the format shown below.",
      "In **Revoke**, enter the JSON below, with the user ID from the error message.",
      "Run the flow, then open the process again."
    ),
    code(`Target:  /msdyn_pminferredtasks(<PROCESS-ID>)

Revoke:
{
  "systemuserid": "<USER-ID>",
  "@{string('@odata.type')}": "#Microsoft.Dynamics.CRM.systemuser"
}`, "Values for Perform an unbound action")
  ],
  prevention: [
    ul(
      "Keep the list of people a process is shared with short, and review it when people leave.",
      "Include process mining processes in your leaver checklist alongside flows and apps. See the flow handover guide."
    )
  ],
  faqs: [
    { question: "Why does the whole process fail when only one user has no licence?", answer: "Process mining loads every user the process is shared with when it opens the process. If one of them has no Power Automate licence, that load fails and the process shows the error." },
    { question: "Where do I find the user ID?", answer: "It's the GUID in the error message, after id=." },
    { question: "Do I need to give the user a licence again?", answer: "Not if they no longer need the process. Microsoft's documented fixes are to delete the user from Dataverse or to revoke their access to the process." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/power-automate-process-mining-getting-started", label: "Get started with process mining" },
    { href: "/guides/hand-over-power-automate-flows-when-someone-leaves", label: "Hand over flows when someone leaves" }
  ],
  relatedErrors: ["user-account-is-disabled-power-automate-connection"],
  sources: [miningLicenceDoc, miningOverviewDoc]
};

export const teamsWorkflowsErrors: ErrorPage[] = [workflowDisabled, approvalsAppDisabled, miningLicence];
