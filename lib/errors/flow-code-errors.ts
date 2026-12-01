import { automateDoc, code, learnDoc, ol, p, table, ul } from "../guides/types";
import type { ErrorPage } from "./types";

// Checked on 2026-12-01 against the Power Automate "Cloud flow error code reference" (FlowCheckerError,
// DuplicateActionName, MissingRequiredProperty, ContentConversionFailed, InvalidConnection, ConnectionNotConfigured,
// ActionTimedOut, OperationTimedOut, WorkflowRunActionRepetitionQuotaExceeded, FlowRunQuotaExceeded,
// DirectApiAuthorizationRequired), "Troubleshoot cloud flow errors", and "Limits and configuration in Power Automate"
// (30-day run duration, apply to each items, 120-second synchronous requests, Power Platform requests per 24 hours by
// performance profile). Where the error reference and the limits page differ, the limits page is used.

const base = { product: "Power Automate" as const, published: "2026-12-01", updated: "2026-12-01" };

const errorRefDoc = automateDoc("error-reference", "Cloud flow error code reference");
const troubleshootDoc = automateDoc("troubleshoot-flow-errors", "Troubleshoot cloud flow errors");
const limitsDoc = automateDoc("limits-and-config", "Limits and configuration in Power Automate");

const flowChecker: ErrorPage = {
  ...base,
  slug: "flowcheckererror-power-automate",
  message: "FlowCheckerError",
  title: "Fix \"FlowCheckerError\" when saving a flow in Power Automate",
  shortTitle: "FlowCheckerError",
  description: "Why Power Automate won't save a flow and reports FlowCheckerError, how to open the list of problems, and the usual causes: empty required fields, missing connections and references across parallel branches.",
  keywords: ["FlowCheckerError", "Power Automate flow checker error", "flow won't save", "Power Automate save error", "Flow checker errors"],
  quickAnswer: "The flow checker found problems that stop the flow saving. Select the error banner or Flow checker to see every issue, select each one to jump to the action, then fill required fields, choose connections and fix broken expressions. Save again and the checker runs automatically.",
  variants: ["Flow checker found errors", "The flow has errors. Fix them before saving."],
  meaning: [p("Before saving, Power Automate checks the whole flow. FlowCheckerError means at least one action or the trigger failed that check. The error itself doesn't say which, but the Flow checker lists each problem.")],
  causes: [ol("A required field is empty.", "A connector action has no connection selected.", "An expression uses dynamic content from a parallel branch, which isn't guaranteed to exist when this action runs.", "The trigger's inputs are incomplete.")],
  fixes: [ol("Select the error banner, or **Flow checker** in the toolbar, to see the full list.", "Select each item to go to the action it's about.", "Fill in required fields, choose connections and fix expressions.", "Save again."), p("For a reference across parallel branches, move the action that needs the value after the point where the branches join.")],
  prevention: [ul("Save often while building, so problems show up one at a time.", "Give actions clear names so the checker's list is easy to follow.")],
  faqs: [{ question: "Why won't my Power Automate flow save?", answer: "The flow checker found problems. Open Flow checker to see each one, fix them and save again." }],
  relatedTools: ["power-automate-expression-builder"],
  relatedPatterns: [],
  relatedLinks: [{ href: "/guides/troubleshoot-failed-flow-run", label: "Troubleshoot a failed flow run" }],
  relatedErrors: ["missingrequiredproperty-power-automate", "duplicateactionname-power-automate"],
  sources: [errorRefDoc, troubleshootDoc]
};

const duplicateName: ErrorPage = {
  ...base,
  slug: "duplicateactionname-power-automate",
  message: "DuplicateActionName",
  title: "Fix \"DuplicateActionName\" in a Power Automate flow",
  shortTitle: "DuplicateActionName",
  description: "Why a flow fails with DuplicateActionName after copying an action or editing a flow definition, and how to rename the duplicate and update the expressions that refer to it.",
  keywords: ["DuplicateActionName", "Power Automate duplicate action name", "copy paste action Power Automate error", "rename action Power Automate expressions", "Power Automate action name already exists"],
  quickAnswer: "Two actions in the flow have the same internal name, usually after pasting a copied action or editing the flow's code by hand. Find both, rename one with ... > Rename, and update any expression that pointed at the old name, such as outputs('Compose').",
  variants: [],
  meaning: [p("Each action has an internal name, which expressions use to refer to it, such as `outputs('Get_items')`. The names must be unique across the whole flow, including inside loops and scopes.")],
  causes: [ol("An action was copied and pasted without renaming it.", "A flow definition was edited by hand and two actions share a key.", "An action was renamed to a name another action already has.")],
  fixes: [ol("Search the flow for actions with the same name. Check inside Apply to each, Condition and Scope blocks too.", "Rename one with **...** > **Rename**.", "Update expressions that referred to the old name."), code(`outputs('Compose')        // before
outputs('Compose_total')  // after renaming the action`, "Expression")],
  prevention: [ul("Rename every action as soon as you add it, with a name that says what it does.")],
  faqs: [{ question: "Why do Power Automate expressions break after renaming an action?", answer: "Expressions refer to actions by name. Update outputs('Old_name') to the new name wherever it's used." }],
  relatedTools: ["power-automate-expression-builder"],
  relatedPatterns: [],
  relatedLinks: [{ href: "/guides/troubleshoot-failed-flow-run", label: "Troubleshoot a failed flow run" }],
  relatedErrors: ["flowcheckererror-power-automate"],
  sources: [errorRefDoc]
};

const missingRequired: ErrorPage = {
  ...base,
  slug: "missingrequiredproperty-power-automate",
  message: "MissingRequiredProperty",
  title: "Fix \"MissingRequiredProperty\" in a Power Automate flow",
  shortTitle: "MissingRequiredProperty",
  description: "Why a flow reports MissingRequiredProperty, from a required field left empty to dynamic content that is blank at run time or an unset environment variable after importing a solution.",
  keywords: ["MissingRequiredProperty", "Power Automate required field empty", "Power Automate required property", "environment variable no value flow", "dynamic content empty required field"],
  quickAnswer: "A required field on an action or the trigger is empty. Open the action, find fields marked with a red asterisk that are blank, and fill them. If the field uses dynamic content, the value may be empty for this run. After a solution import, check every environment variable has a value.",
  variants: [],
  meaning: [p("Required fields are marked with a red asterisk. The error appears when one has no value, either when you save or when a run reaches the action and the value it was given is empty.")],
  causes: [ol("An action was added but not finished.", "Dynamic content in a required field was empty for this run.", "The flow came from a solution and an environment variable has no value in this environment.")],
  fixes: [ol("Open the action named in the error.", "Fill every blank field with a red asterisk.", "For dynamic content, check the run's inputs and supply a default with `coalesce()` if the value can be empty.", "For solution flows, set the environment variables' current values in the target environment."), code(`coalesce(triggerBody()?['Title'], 'No title')`, "Default for a value that can be empty")],
  prevention: [ul("Give environment variables default values, and check them as part of each deployment.")],
  faqs: [{ question: "What does MissingRequiredProperty mean in Power Automate?", answer: "A required field on an action or trigger is empty, either because it was never filled or because the dynamic content used was empty at run time." }],
  relatedTools: ["power-automate-expression-builder"],
  relatedPatterns: [],
  relatedLinks: [{ href: "/guides/power-platform-connection-references-environment-variables", label: "Connection references and environment variables" }],
  relatedErrors: ["flowcheckererror-power-automate", "connectionnotconfigured-power-automate"],
  sources: [errorRefDoc]
};

const contentConversion: ErrorPage = {
  ...base,
  slug: "contentconversionfailed-power-automate",
  message: "ContentConversionFailed",
  title: "Fix \"ContentConversionFailed\" in a Power Automate flow",
  shortTitle: "ContentConversionFailed",
  description: "Why a flow can't convert a value between actions, such as text where a number is expected, an array where one item is expected, or a date in the wrong format, and the conversion functions that fix it.",
  keywords: ["ContentConversionFailed", "Power Automate conversion error", "Power Automate type conversion", "array expected object Power Automate", "Power Automate date format conversion"],
  quickAnswer: "A value passed from one action to another is the wrong type: text where a number or yes/no is expected, a list where one item is expected, a date in the wrong format, or file content in a text field. Look at the failed action's inputs in the run, then convert explicitly with int(), float(), bool(), string(), json() or first().",
  variants: [],
  meaning: [p("Actions expect each input to be a particular type. When the value doesn't match and can't be converted automatically, the action fails with ContentConversionFailed.")],
  causes: [ol("Text passed where a number or yes/no value is expected.", "An array passed to an input that takes one object.", "A date in a format the action doesn't expect, such as day first.", "File content passed to a text input.")],
  fixes: [
    table(["Problem", "Fix"], ["Text that holds a number", "`int()` or `float()`"], ["Text that holds true or false", "`bool()`"], ["A list where one item is needed", "`first()`"], ["Text that holds JSON", "`json()`"], ["A date in another format", "`parseDateTime()` with a format, then `formatDateTime()`"]),
    code(`parseDateTime('14/03/2026', 'en-GB')`, "Read a day-first date")
  ],
  prevention: [ul("Convert values where they enter the flow, so later actions get the right type.")],
  faqs: [{ question: "What does ContentConversionFailed mean?", answer: "A value passed between actions is the wrong type and couldn't be converted. Convert it with a function such as int(), bool(), json() or first()." }],
  relatedTools: ["power-automate-expression-builder", "date-format-tester"],
  relatedPatterns: [],
  relatedLinks: [{ href: "/guides/power-automate-numbers-int-float-decimal", label: "Numbers in Power Automate" }],
  relatedErrors: ["flowcheckererror-power-automate"],
  sources: [errorRefDoc]
};

const invalidConnection: ErrorPage = {
  ...base,
  product: "Connections and sign-in",
  slug: "invalidconnection-power-automate",
  message: "InvalidConnection",
  title: "Fix \"InvalidConnection\" in a Power Automate flow",
  shortTitle: "InvalidConnection",
  description: "Why a flow fails with InvalidConnection or The connection is not valid, from a password change or MFA reset to a deleted connection, and how to fix it and stop it happening to production flows.",
  keywords: ["InvalidConnection", "The connection is not valid", "Power Automate broken connection", "Power Automate connection expired", "fix connection Power Automate"],
  quickAnswer: "The flow points to a connection that is broken, deleted or expired, often after the person who made it changed their password or had MFA reset. Open the flow, select each action with a warning and choose Change connection or Add new connection, sign in, and save.",
  variants: ["The connection is not valid."],
  meaning: [p("Each action uses a connection, which holds a sign-in to the service. When that sign-in stops working or the connection is removed, every action that uses it fails.")],
  causes: [ol("The connection's owner changed their password or had MFA reset.", "The connection was deleted from the Connections page.", "An administrator removed the connection.", "The flow was imported into an environment where the connection doesn't exist.")],
  fixes: [ol("Open the flow in edit mode. Actions with a broken connection show a warning.", "Select the action, then **Change connection** or **Add new connection**.", "Sign in with an account that has access.", "Save and test the flow."), p("You can also fix the connection itself on the **Connections** page, where a broken one shows **Fix connection**.")],
  prevention: [ul("Run production flows under a service account, or a service principal connection where the connector supports one, rather than a person's account.", "Check the Connections page for warnings after password or MFA changes.")],
  faqs: [{ question: "What does The connection is not valid mean in Power Automate?", answer: "The connection was deleted or its sign-in expired. Re-authenticate it or create a new one, and select it in each action." }],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [{ href: "/guides/hand-over-power-automate-flows-when-someone-leaves", label: "Hand over flows when someone leaves" }],
  relatedErrors: ["connectionnotconfigured-power-automate", "failed-to-refresh-access-token-for-service", "refresh-token-expired-due-to-inactivity-power-automate"],
  sources: [errorRefDoc, troubleshootDoc]
};

const notConfigured: ErrorPage = {
  ...base,
  product: "Connections and sign-in",
  slug: "connectionnotconfigured-power-automate",
  message: "ConnectionNotConfigured",
  title: "Fix \"ConnectionNotConfigured\" in a Power Automate flow",
  shortTitle: "ConnectionNotConfigured",
  description: "Why an action has no connection after a solution import or a new step, and how to set connection references so solution flows run in the target environment.",
  keywords: ["ConnectionNotConfigured", "Power Automate connection not configured", "connection reference not set", "solution import connection reference", "Power Automate select connection"],
  quickAnswer: "An action needs a connection and none is selected. In a solution flow, the connection reference behind it has no connection in this environment. Open Solutions > Default Solution > Connection References and set a connection on each one, or select a connection on the action in the designer.",
  variants: [],
  meaning: [p("Actions in solution flows use connection references, which point to a real connection in each environment. ConnectionNotConfigured means the chain stops somewhere: the action has no connection, or its reference has none.")],
  causes: [ol("A solution was imported without mapping its connection references.", "A new action was added and its connection step was skipped.", "The connection reference was never given a connection in this environment.")],
  fixes: [ol("Open the flow and find the action with the connection warning.", "Select an existing connection or create one.", "For solution flows, go to **Solutions** > **Default Solution** > **Connection References**.", "Set a connection on each reference, then turn the flow on.")],
  prevention: [ul("Use a deployment settings file so pipelines set connection references on import.", "Check connection references after each import before turning flows on.")],
  faqs: [{ question: "How do I fix connection references after importing a solution?", answer: "Open the Default Solution, go to Connection References, and set a connection on each one. Then turn the flows on." }],
  relatedTools: ["deployment-settings-generator"],
  relatedPatterns: [],
  relatedLinks: [{ href: "/guides/power-platform-connection-references-environment-variables", label: "Connection references and environment variables" }],
  relatedErrors: ["invalidconnection-power-automate", "flows-not-turned-on-after-solution-import-connection-references", "missingrequiredproperty-power-automate"],
  sources: [errorRefDoc]
};

const actionTimedOut: ErrorPage = {
  ...base,
  slug: "actiontimedout-power-automate",
  message: "ActionTimedOut",
  title: "Fix \"ActionTimedOut\" in a Power Automate flow",
  shortTitle: "ActionTimedOut",
  description: "Why one action in a flow times out, from a slow API to a big query, how to set the action's Timeout setting, and when a polling pattern is the better fix.",
  keywords: ["ActionTimedOut", "Power Automate action timed out", "Power Automate action timeout setting", "HTTP action timeout Power Automate", "Power Automate 120 seconds timeout"],
  quickAnswer: "One action ran longer than it was allowed and was cancelled. Make the work smaller first: filter and limit queries, and move large files differently. If the action is waiting on something slow by design, set a longer Timeout in its Settings as an ISO 8601 duration such as PT5M. A synchronous call can't wait longer than 120 seconds, so very slow APIs need a polling pattern.",
  variants: ["The action timed out."],
  meaning: [p("Every action has a time limit. When it passes, the action is cancelled and the run shows ActionTimedOut. Synchronous outbound requests, such as most HTTP calls, are limited to 120 seconds however you set the timeout.")],
  causes: [ol("An HTTP action calling a slow API.", "A query returning far more rows than needed.", "A large file upload or download.", "An approval whose expiry passed.")],
  fixes: [ol("Reduce the work: add a filter and a row limit to queries, and select only the columns you need.", "Open the action's **Settings** and set **Timeout**, for example `PT5M` for five minutes.", "For an API that takes longer than 120 seconds, start the job, then check its status in a Do until loop with a Delay.", "Add a step that runs after the action has timed out, so the flow handles it.")],
  prevention: [ul("Set explicit timeouts on approvals and webhooks, and plan what happens when they expire.")],
  faqs: [{ question: "How do I increase an action's timeout in Power Automate?", answer: "Open the action's Settings and set Timeout to an ISO 8601 duration such as PT10M. A synchronous request still can't run longer than 120 seconds." }],
  relatedTools: [],
  relatedPatterns: ["do-until-polling-loop-timeout-power-automate"],
  relatedLinks: [{ href: "/guides/power-automate-limits", label: "Power Automate limits" }],
  relatedErrors: ["operationtimedout-power-automate", "approval-timed-out-after-30-days-power-automate"],
  sources: [errorRefDoc, limitsDoc]
};

const operationTimedOut: ErrorPage = {
  ...base,
  slug: "operationtimedout-power-automate",
  message: "OperationTimedOut",
  title: "Fix \"OperationTimedOut\" and \"Flow run timed out\" in Power Automate",
  shortTitle: "OperationTimedOut",
  description: "Why a long wait in a flow, such as a webhook, an approval or Delay until, runs out of time, the 30-day limit on every run, and how to split long processes into several runs.",
  keywords: ["OperationTimedOut", "Flow run timed out", "Power Automate 30 day limit", "Power Automate webhook timeout", "Power Automate long running flow"],
  quickAnswer: "A long-running step, such as a webhook waiting for a callback, an approval or Delay until, waited longer than allowed. Every run also stops after 30 days. Set explicit timeouts and handle them with Configure run after, and split processes that last longer than 30 days into several runs that share state in a list or table.",
  variants: ["Flow run timed out.", "Flow run timed out. Please try again."],
  meaning: [p("A flow run can last at most 30 days, counted from when it started, including time spent waiting for approvals. After that, anything still pending times out. A single long wait can also time out sooner if it has its own limit.")],
  causes: [ol("An HTTP webhook action waiting for a callback that never came.", "An approval with no expiry, reaching the 30-day limit.", "A Delay until set to a date more than 30 days after the run started.", "An external service that never sent its response.")],
  fixes: [ol("Set an explicit timeout on webhook and approval actions.", "Add a branch with **Configure run after** set to **has timed out**, to remind, escalate or close the item.", "For processes longer than 30 days, store the state in a SharePoint list or Dataverse table, end the run, and let a scheduled flow pick it up later.")],
  prevention: [ul("Design any flow that waits for people to finish within 30 days, with reminders and escalation.")],
  faqs: [{ question: "How long can a Power Automate flow run?", answer: "30 days from the start of the run. Pending steps such as approvals time out after that." }],
  relatedTools: [],
  relatedPatterns: ["power-automate-approval-timeout-escalation"],
  relatedLinks: [{ href: "/guides/power-automate-limits", label: "Power Automate limits" }],
  relatedErrors: ["actiontimedout-power-automate", "approval-timed-out-after-30-days-power-automate"],
  sources: [errorRefDoc, troubleshootDoc, limitsDoc]
};

const repetitionQuota: ErrorPage = {
  ...base,
  slug: "workflowrunactionrepetitionquotaexceeded-power-automate",
  message: "WorkflowRunActionRepetitionQuotaExceeded",
  title: "Fix \"WorkflowRunActionRepetitionQuotaExceeded\" in an Apply to each loop",
  shortTitle: "WorkflowRunActionRepetitionQuotaExceeded",
  description: "Why an Apply to each loop fails when it gets too many items, the 5,000 and 100,000 limits by performance profile, and how to filter or batch the data before looping.",
  keywords: ["WorkflowRunActionRepetitionQuotaExceeded", "Apply to each limit 5000", "Apply to each 100000 items", "Power Automate loop too many items", "Power Automate foreach limit"],
  quickAnswer: "The Apply to each loop was given more items than it can process: 5,000 for flows on the Low performance profile, such as Microsoft 365 licences, and 100,000 for the others. Filter the data at the source with a Filter Query and Top Count, use Select or Filter array instead of a loop where you can, and split large jobs over several runs.",
  variants: [],
  meaning: [p("Microsoft's limits page sets how many array items one Apply to each can process. The limit depends on the flow's performance profile, which comes from the licence behind it.")],
  causes: [ol("Get items or List rows returned a whole list or table without a filter.", "The loop is over an array built by an earlier step that grew larger than expected.")],
  fixes: [
    table(["Performance profile", "Typical licences", "Apply to each items"], ["Low", "Free, Microsoft 365, Power Automate Plan 1", "5,000"], ["Medium and above", "Power Automate Premium, Process", "100,000"]),
    ol("Add a Filter Query to the data action so only the rows you need come back.", "Use **Select** to reshape and **Filter array** to filter instead of looping.", "Process big jobs in batches, for example by date range, over several runs.")
  ],
  prevention: [ul("Always filter at the source, and keep loops for work that really needs one action per item.")],
  faqs: [{ question: "What is the Apply to each limit in Power Automate?", answer: "5,000 items for the Low performance profile and 100,000 for the others." }],
  relatedTools: ["odata-filter-query-builder"],
  relatedPatterns: [],
  relatedLinks: [{ href: "/guides/power-automate-limits", label: "Power Automate limits" }],
  relatedErrors: ["flowrunquotaexceeded-power-automate", "exceeds-list-view-threshold-power-automate"],
  sources: [errorRefDoc, limitsDoc]
};

const runQuota: ErrorPage = {
  ...base,
  slug: "flowrunquotaexceeded-power-automate",
  message: "FlowRunQuotaExceeded",
  title: "Fix \"FlowRunQuotaExceeded\" when a flow uses too many actions",
  shortTitle: "FlowRunQuotaExceeded",
  description: "Why a flow is slowed or stopped for using too many actions in a day, the request limits by performance profile, and how to cut the number of actions a flow runs.",
  keywords: ["FlowRunQuotaExceeded", "Power Automate daily action limit", "Power Platform request limits", "Power Automate actions per day", "Power Automate throttled too many actions"],
  quickAnswer: "The flow, or the account behind it, used more actions in 24 hours than its licence allows. Every action counts, including Compose and variables, and failed actions too. Cut the count by replacing loops with Select and Filter array, filtering at the source and polling less often. If the work really needs more, a Process licence gives the flow its own, larger allowance.",
  variants: [],
  meaning: [
    p("Power Automate limits Power Platform requests per 24 hours by performance profile. Every action is a request, from Initialize variable to a connector call, and successful and failed actions both count."),
    table(["Performance profile", "Requests per 24 hours"], ["Low", "10,000"], ["Medium", "200,000"], ["High (Process licence)", "500,000"])
  ],
  causes: [ol("A loop over many items with several actions inside.", "A trigger that fires very often.", "Polling with a short Delay inside a Do until loop.")],
  fixes: [ol("Check usage in the Power Platform admin center analytics for Power Automate.", "Replace Apply to each with Select and Filter array where possible.", "Filter at the source so fewer items reach loops.", "Add trigger conditions so the flow runs only when it needs to.", "If the volume is real, move the flow to a Process licence.")],
  prevention: [ul("Count the actions per run and multiply by runs per day before building a high-volume flow.")],
  faqs: [{ question: "Do Compose and variables count towards Power Automate limits?", answer: "Yes. Every action counts as a request, including built-in ones, and failed actions count too." }],
  relatedTools: ["trigger-condition-builder"],
  relatedPatterns: [],
  relatedLinks: [{ href: "/guides/power-automate-limits", label: "Power Automate limits" }, { href: "/guides/power-platform-licensing-for-makers", label: "Licensing for makers" }],
  relatedErrors: ["workflowrunactionrepetitionquotaexceeded-power-automate", "429-rate-limit-exceeded-power-automate"],
  sources: [errorRefDoc, limitsDoc]
};

const directApi: ErrorPage = {
  ...base,
  slug: "directapiauthorizationrequired-power-automate",
  message: "DirectApiAuthorizationRequired",
  title: "Fix \"DirectApiAuthorizationRequired\" for a flow with premium connectors",
  shortTitle: "DirectApiAuthorizationRequired",
  description: "Why a flow with HTTP, SQL Server, Dataverse or a custom connector fails with DirectApiAuthorizationRequired, whose licence counts for instant and automated flows, and the licence options.",
  keywords: ["DirectApiAuthorizationRequired", "Power Automate premium licence error", "premium connector licence flow", "Power Automate Premium required", "flow premium connector Microsoft 365 licence"],
  quickAnswer: "The flow uses a premium connector, and the account that needs a premium licence doesn't have one. For a flow someone starts, such as a button or an app, that's the person running it. For scheduled and automated flows, it's the owner. Assign Power Automate Premium to that person, or license the flow itself with a Process licence.",
  variants: [],
  meaning: [p("Premium connectors include HTTP, SQL Server, Dataverse and custom connectors. A Microsoft 365 licence doesn't cover them. The error appears at run time when the licence check fails.")],
  causes: [ol("Someone with only a Microsoft 365 licence ran an instant flow that uses a premium connector.", "The owner of a scheduled or automated flow lost their premium licence.", "A flow linked to a Power App was separated from it, so it no longer uses the app's licence.")],
  fixes: [ol("Find which connector is premium. The error usually names it.", "Assign Power Automate Premium to the person who runs the flow, or to the owner for automated and scheduled flows.", "For a flow many people trigger, consider a Process licence for the flow instead of licensing each person.")],
  prevention: [ul("Check each connector's premium label before building a flow for people on Microsoft 365 licences.")],
  faqs: [{ question: "Whose licence counts for a flow with premium connectors?", answer: "For instant flows, the person running it. For automated and scheduled flows, the owner. A Process licence covers the flow itself." }],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [{ href: "/guides/power-platform-licensing-for-makers", label: "Licensing for makers" }],
  relatedErrors: ["user-does-not-have-a-service-plan-adequate-for-non-standard-connection", "flowrunquotaexceeded-power-automate"],
  sources: [errorRefDoc]
};

const httpZero: ErrorPage = {
  ...base,
  product: "Power Apps",
  slug: "http-status-0-blocked-request-power-apps",
  message: "Status 0",
  title: "Fix HTTP status 0 and blocked calls in Power Apps and Power Automate",
  shortTitle: "HTTP status 0 or a blocked call",
  description: "Why a Power Apps or Power Automate call fails with status 0, (failed), (canceled) or a proxy's 403, 407 or 502 page, how to tell the network from the service, and what to give your network team.",
  keywords: ["Power Apps HTTP status 0", "Power Apps network error status 0", "Live Monitor status 0", "407 Proxy Authentication Required Power Apps", "Zscaler Power Apps blocked"],
  quickAnswer: "Status 0 isn't a response from Microsoft. It means the request never got an answer, usually because a proxy, firewall, SSL inspection or a browser extension blocked or cut it. Check whether it works on another network, such as a phone hotspot. If it does, give your network team a HAR file and ask them to allow the Power Platform addresses and skip SSL inspection for them.",
  variants: ["HTTP 0", "Status code 0", "(failed)", "(canceled)", "407 Proxy Authentication Required"],
  meaning: [p("A request that fails with status 0 has no headers and no body, because nothing answered it. A 403, 407, 502 or 503 can also come from a proxy rather than the service. Microsoft's own responses carry headers such as `x-ms-correlation-id` or `x-ms-request-id`, so a failed response without them probably came from something in between.")],
  causes: [ol("A corporate proxy, firewall or SSL inspection device, such as Zscaler or Netskope, blocked or broke the connection.", "A DNS filter blocked a Power Platform address.", "A browser extension, such as an ad blocker, or antivirus software cancelled the request.", "An unstable connection: Wi-Fi drops, VPN disconnects, or the device going to sleep.")],
  fixes: [
    ol("Press F12, open the **Network** tab and reproduce the problem.", "Select the failed request. If **Remote Address** shows only a port and no IP address, the request was stopped before it left your network.", "Try the same app on another network, such as a phone hotspot, and in a private window without extensions.", "If it only fails on the corporate network, save a HAR file and send it to your network team with the failing URLs and the time."),
    p("Ask the network team to allow the Power Platform URLs and IP ranges Microsoft publishes, to skip SSL inspection for them, and to keep the CORS headers Power Platform returns intact.")
  ],
  prevention: [ul("When rolling out an app to a new site or office, test it on that site's network before launch.")],
  faqs: [{ question: "What does status 0 mean in Power Apps Live Monitor?", answer: "The request got no response at all. It was blocked or cut before reaching the service, usually by a proxy, firewall, browser extension or a dropped connection." }],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [{ href: "/guides/power-apps-live-monitor-app-checker", label: "Live Monitor and App checker" }],
  relatedErrors: ["access-blocked-by-conditional-access-policies-power-automate", "badgateway-502-power-automate"],
  sources: [learnDoc("troubleshoot/power-platform/power-apps/connections/troubleshoot-http-0-responses", "Troubleshoot HTTP 0 responses and other blocked calls in Power Apps"), learnDoc("power-platform/admin/online-requirements", "Power Platform URLs and IP address ranges")]
};

export const flowCodeErrors: ErrorPage[] = [flowChecker, duplicateName, missingRequired, contentConversion, invalidConnection, notConfigured, actionTimedOut, operationTimedOut, repetitionQuota, runQuota, directApi, httpZero];
