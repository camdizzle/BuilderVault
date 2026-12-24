import { code, learnDoc, note, ol, p, table, ul } from "../guides/types";
import type { ErrorPage } from "./types";

// Checked on 2026-12-24 against "Resolve Microsoft Copilot Studio agent error codes" (SupportArticles-docs
// support/power-platform/copilot-studio/authoring/error-codes.md, ms.date 10/28/2026). These are the codes in that
// reference that had no page on this site yet. The error text and Microsoft's resolution come from that article; the
// extra diagnosis steps point at screens and guides that already exist on this site.

const base = { product: "Copilot Studio" as const, published: "2026-12-24", updated: "2026-12-24" };

const errorCodesDoc = learnDoc("troubleshoot/power-platform/copilot-studio/authoring/error-codes", "Resolve Microsoft Copilot Studio agent error codes");
const promptActionDoc = learnDoc("ai-builder/use-a-custom-prompt-in-mcs", "Use a prompt in Copilot Studio");
const quotasDoc = learnDoc("microsoft-copilot-studio/requirements-quotas", "Quotas and limits for Copilot Studio");
const powerFxDoc = learnDoc("microsoft-copilot-studio/advanced-power-fx", "Create expressions using Power Fx in Copilot Studio");
const topicsDoc = learnDoc("microsoft-copilot-studio/authoring-create-edit-topics", "Create and edit topics in Copilot Studio");
const publishDoc = learnDoc("microsoft-copilot-studio/publication-fundamentals-publish-channels", "Publish and deploy your agent");
const flowDoc = learnDoc("microsoft-copilot-studio/advanced-use-flow", "Call an agent flow from an agent");
const runOnlyDoc = learnDoc("power-automate/create-team-flows", "Share a cloud flow (run-only permissions)");
const ssoDoc = learnDoc("microsoft-copilot-studio/configure-sso", "Configure single sign-on in Copilot Studio");

const promptsGuide = { href: "/guides/copilot-studio-ai-builder-prompts-reusable", label: "Reusable prompts in Copilot Studio" };
const toolsGuide = { href: "/guides/copilot-studio-tools-connectors", label: "Tools and connectors in Copilot Studio" };
const flowGuide = { href: "/guides/copilot-studio-agent-call-power-automate-flow", label: "Run a Power Automate flow from an agent" };
const fxGuide = { href: "/guides/copilot-studio-power-fx-formulas", label: "Power Fx in Copilot Studio" };
const testGuide = { href: "/guides/copilot-studio-test-debug-agent", label: "Test and debug a Copilot Studio agent" };
const publishGuide = { href: "/guides/copilot-studio-publish-agent-channels-sign-in", label: "Publish an agent and set up sign-in" };
const almGuide = { href: "/guides/copilot-studio-agent-alm-solutions", label: "Move agents between environments with solutions" };
const slowGuide = { href: "/guides/why-is-my-copilot-studio-agent-slow", label: "Why is my Copilot Studio agent slow?" };
const governGuide = { href: "/guides/copilot-studio-agent-governance-data-policies", label: "Copilot Studio governance and data policies" };

const testPane = "Reproduce the problem in the **Test** pane. Makers see the full message and the node that failed there, while agent users see only the error code.";

const aiModelBadRequest: ErrorPage = {
  ...base,
  slug: "aimodelactionbadrequest-copilot-studio-prompt-input-output-type",
  message: "The output of the prompt evaluated to {ActualType} but expected {ExpectedType}.",
  title: "Fix AIModelActionBadRequest: prompt input missing or output type doesn't match",
  shortTitle: "AIModelActionBadRequest: prompt input or output type mismatch",
  description: "Why a prompt action in a Copilot Studio agent fails with AIModelActionBadRequest, what each of its four messages means, and how to fix missing inputs, blank values and output type mismatches.",
  keywords: ["AIModelActionBadRequest", "Copilot Studio prompt action error", "The output of the prompt evaluated to", "input parameter for prompt is missing", "input parameter for prompt is blank but is required", "Copilot Studio prompt output type"],
  quickAnswer: "A prompt action got an input it couldn't use or returned a different type from the one the agent expects. If the message says an input is missing or blank, connect that input to a variable and make sure the variable has a value before the prompt runs. If it says the output evaluated to one type but expected another, change the prompt's output (text or JSON) or the variable that receives it so the two types match.",
  variants: [
    "AIModelActionBadRequest",
    "The input parameter {ParameterName} for prompt {PromptName} is missing.",
    "The input parameter {ParameterName} for prompt {PromptName} is blank but is required.",
    "Expected: {ExpectedType}. Actual: {ActualType}."
  ],
  meaning: [
    p("A prompt action runs an AI Builder prompt from a topic or as a tool. Copilot Studio checks the inputs before it calls the prompt and checks the output type after. This code means one of those checks failed, so the prompt either never ran or its answer couldn't be stored."),
    table(
      ["Message says", "What failed"],
      ["The input parameter ... is missing", "A required prompt input isn't connected to anything"],
      ["The input parameter ... is blank but is required", "The input is connected, but the variable is empty at run time"],
      ["The output of the prompt evaluated to ... but expected ...", "The prompt returned text where the agent expects a record, or the other way round"],
      ["Expected: ... Actual: ...", "Another type mismatch between the prompt and the variable"]
    )
  ],
  causes: [
    ol(
      "Someone added a new input to the prompt after the action was placed in the topic, and the action wasn't updated.",
      "The variable feeding the input is filled later in the topic, or only on one branch, so it's blank when the prompt runs.",
      "The prompt's output was switched between text and JSON, but the topic still stores it in the old variable type.",
      "The JSON output's shape changed (a field renamed or removed), so it no longer matches the record the topic expects."
    )
  ],
  fixes: [
    p(testPane),
    ol(
      "Open the topic and select the prompt action. Check that every input in the list has a variable or value.",
      "For a blank input, move the node that sets the variable above the prompt, or add a condition that skips the prompt when the value is blank.",
      "For a type mismatch, open the prompt and check its output setting. If it returns JSON, store it in a record variable. If it returns text, store it in a string variable.",
      "If you changed the shape of the prompt's JSON output, save the prompt, then refresh or re-add the prompt action in the topic and reselect the output variable.",
      "Save, test the topic again in the test pane, then publish."
    ),
    note("A blank input often comes from a question the user skipped. Give the question a default value, or check it with `IsBlank()` in a condition before you call the prompt.")
  ],
  prevention: [
    ul(
      "After you change a prompt's inputs or output, open every topic and tool that uses it and recheck the action.",
      "Keep one prompt per job, with a fixed output shape, rather than one prompt that changes over time.",
      "Add the prompt's main question to a test set so a broken prompt shows up before you publish."
    )
  ],
  faqs: [
    { question: "Does AIModelActionBadRequest mean the AI model failed?", answer: "No. It means the inputs or the output type didn't match what the prompt action expects. The model either wasn't called or its answer couldn't be stored in the variable." },
    { question: "How do I avoid blank required inputs?", answer: "Set the variable before the prompt runs, give questions a default, or add a condition that checks the value with IsBlank before calling the prompt." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [promptsGuide, fxGuide, testGuide],
  relatedErrors: ["aimodelactionrequesttimeout-copilot-studio-prompt-timed-out", "connectorpowerfxerror-copilot-studio-power-fx-expression-failed"],
  sources: [errorCodesDoc, promptActionDoc]
};

const aiModelTimeout: ErrorPage = {
  ...base,
  slug: "aimodelactionrequesttimeout-copilot-studio-prompt-timed-out",
  message: "The prompt prompt-name execution timed out.",
  title: "Fix AIModelActionRequestTimeout: the prompt execution timed out",
  shortTitle: "AIModelActionRequestTimeout: prompt execution timed out",
  description: "Why a prompt or AI Builder model called from a Copilot Studio agent times out, Microsoft's 100 second limit, and how to make the prompt fast enough to finish.",
  keywords: ["AIModelActionRequestTimeout", "Copilot Studio prompt timed out", "The prompt execution timed out", "AI Builder model timeout Copilot Studio", "Copilot Studio prompt 100 seconds"],
  quickAnswer: "The call to the prompt or AI Builder model took longer than Copilot Studio waits. Microsoft says the call must finish within 100 seconds. Make the prompt do less: send it less text, ask for a shorter answer, split one big prompt into smaller ones, or switch to a faster model in the prompt's settings.",
  variants: ["AIModelActionRequestTimeout", "The prompt execution timed out."],
  meaning: [
    p("When a topic or tool runs a prompt, the agent waits for the answer. If the AI Builder model doesn't answer within 100 seconds, the agent stops waiting and raises this code. The prompt may still finish later, but the agent has already moved on.")
  ],
  causes: [
    ol(
      "The prompt receives a lot of input, such as a whole document, a long conversation or a large JSON record.",
      "The prompt asks for a long answer, such as a full report or many items.",
      "The prompt uses a slower, more capable model, or reasoning that takes longer.",
      "The service is busy, so the same prompt sometimes finishes and sometimes doesn't."
    )
  ],
  fixes: [
    p(testPane),
    ol(
      "Open the prompt and test it on its own in the prompt builder with the same input. Note how long it takes.",
      "Cut the input. Pass only the fields or paragraphs the prompt needs, not whole records or files.",
      "Ask for a shorter answer, for example a summary in five bullet points instead of a full report.",
      "Split one large prompt into two smaller prompts that run one after the other.",
      "If the prompt's settings let you choose a model, try a faster one and compare the results.",
      "For work that really takes minutes, start it from an agent flow and send the result to the user later instead of waiting in the conversation."
    )
  ],
  prevention: [
    ul(
      "Keep prompts focused on one job with a bounded input size.",
      "Test prompts with the largest input you expect, not just a short sample.",
      "Watch slow prompts in Application Insights so you see them before users report them."
    )
  ],
  faqs: [
    { question: "How long can a prompt run in Copilot Studio?", answer: "Microsoft's resolution for this error says the call to the AI Builder model must not exceed 100 seconds." },
    { question: "Can I raise the prompt timeout?", answer: "Microsoft doesn't document a setting for it. Make the prompt faster, or move long work into an agent flow that reports back later." }
  ],
  relatedTools: [],
  relatedPatterns: ["copilot-studio-agent-flow-respond-first-then-continue"],
  relatedLinks: [promptsGuide, slowGuide],
  relatedErrors: ["aimodelactionbadrequest-copilot-studio-prompt-input-output-type", "flowactiontimedout-copilot-studio-flow-timed-out", "executiontimeout-operationtimeout-copilot-studio-tool-call-timed-out"],
  sources: [errorCodesDoc, promptActionDoc]
};

const pluginOperation: ErrorPage = {
  ...base,
  slug: "aipluginoperationnotfound-latestpublishedversionnotfound-copilot-studio-republish",
  message: "Sorry, the bot can't talk for a while. It's something the bot's owner needs to address.",
  title: "Fix AIPluginOperationNotFound and LatestPublishedVersionNotFound: republish the agent",
  shortTitle: "AIPluginOperationNotFound and LatestPublishedVersionNotFound",
  description: "Why a Copilot Studio agent says it can't talk for a while, or can't retrieve its latest published version, after an import or solution deployment, and how republishing fixes it.",
  keywords: ["AIPluginOperationNotFound", "LatestPublishedVersionNotFound", "Sorry, the bot can't talk for a while", "Unable to retrieve the latest published version of the agent", "Copilot Studio agent not working after import", "Copilot Studio republish agent"],
  quickAnswer: "Both codes mean the running copy of the agent is missing or out of step with what you built. Open the agent in Copilot Studio and select Publish. Microsoft says AIPluginOperationNotFound often follows an import or a solution deployment, and LatestPublishedVersionNotFound means there's no published version to load. After publishing, start a new conversation to test.",
  variants: [
    "AIPluginOperationNotFound",
    "LatestPublishedVersionNotFound",
    "Unable to retrieve the latest published version of the agent."
  ],
  meaning: [
    p("Users talk to the published version of an agent, not the draft you edit. These two codes mean that published version is missing or doesn't match the agent's tools and topics, so the agent can't answer."),
    table(
      ["Code", "Message", "Usual cause"],
      ["AIPluginOperationNotFound", "Sorry, the bot can't talk for a while. It's something the bot's owner needs to address.", "The agent was imported or deployed in a solution and its published copy is out of step"],
      ["LatestPublishedVersionNotFound", "Unable to retrieve the latest published version of the agent.", "The agent has never been published in this environment, or the publish didn't finish"]
    )
  ],
  causes: [
    ol(
      "The agent was imported into a new environment, or deployed with a solution or pipeline, and nobody published it there.",
      "A publish was started but failed or was interrupted.",
      "A tool or action the published version uses was removed or changed by the import."
    )
  ],
  fixes: [
    ol(
      "Open the agent in the environment where the error happens.",
      "Check that its connections and connection references are set. An import often leaves them empty.",
      "Select **Publish** and wait for it to finish without errors.",
      "Start a new conversation in the channel (in Teams, type `start over` or open a new chat) and test again.",
      "If publishing fails, fix the errors it shows first, then publish again."
    ),
    note("Publishing in one environment doesn't publish the copy in another. After every solution import or pipeline run, publish the agent in the target environment.")
  ],
  prevention: [
    ul(
      "Add a publish step to your deployment checklist or pipeline for every environment.",
      "Set connection references before publishing, so the published agent has working tools.",
      "Test the published agent in its channel, not only in the test pane, after each deployment."
    )
  ],
  faqs: [
    { question: "Why does my agent work in the test pane but not in Teams?", answer: "The test pane runs your latest draft. Teams and other channels run the published version. If that version is missing or out of date, you see these errors there. Publish the agent." },
    { question: "Does importing a solution publish the agent?", answer: "Don't rely on it. Microsoft says AIPluginOperationNotFound can happen when an agent is published through an import or a solution deployment, and the fix is to republish the agent." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [publishGuide, almGuide],
  relatedErrors: ["connectoroperationnotfound-copilot-studio-operation-id-not-found", "connectedagentbotnotpublished-copilot-studio-connected-agent-not-published"],
  sources: [errorCodesDoc, publishDoc]
};

const asyncPayload: ErrorPage = {
  ...base,
  slug: "asyncresponsepayloadtoolarge-copilot-studio-connector-output-too-large",
  message: "The output returned from the connector was too large to be handled by the agent. Try reducing its size by utilizing available connector filters or by limiting the number of configured action outputs.",
  title: "Fix AsyncResponsePayloadTooLarge: connector output too large for the agent",
  shortTitle: "AsyncResponsePayloadTooLarge: connector output too large",
  description: "Why a connector tool in a Copilot Studio agent returns more data than the agent can handle, and how to shrink it with filters, top counts, selected columns and fewer outputs.",
  keywords: ["AsyncResponsePayloadTooLarge", "The output returned from the connector was too large", "Copilot Studio connector output too large", "Copilot Studio tool response too big", "reduce connector output Copilot Studio"],
  quickAnswer: "A connector tool returned more data than the agent can take in. Ask the connector for less: add a filter, set a top count, choose only the columns you need, and in the tool's outputs keep only the fields the agent uses. Microsoft's quotas page lists the payload limit for the Copilot Studio web app.",
  variants: ["AsyncResponsePayloadTooLarge", "The output returned from the connector was too large to be handled by the agent."],
  meaning: [
    p("When a connector action runs as a tool or inside a topic, its whole response comes back to the agent. If that response is bigger than the agent's payload limit, the agent rejects it with this code instead of trying to read it."),
    p("A related code, [TooMuchDataToHandle](/errors/toomuchdatatohandle-copilot-studio), is about the total request to the model being too big. Cutting the connector's output fixes both.")
  ],
  causes: [
    ol(
      "A list action, such as SharePoint Get items or Dataverse List rows, has no filter or top count, so it returns hundreds of rows.",
      "Each row includes every column, including long text, HTML or file content.",
      "The tool's outputs pass the whole response to the agent instead of a few fields.",
      "An action returns file content or images inline."
    )
  ],
  fixes: [
    p(testPane),
    ol(
      "Open the tool or topic action and find the list or search action that runs before the error.",
      "Add a filter so it returns only matching rows, for example only open items or only the user's records.",
      "Set the top count to a small number, such as 10 or 20.",
      "Use the action's select or view setting to return only the columns you need.",
      "In the tool's outputs, keep only the fields the agent uses to answer.",
      "If you need to work with a lot of data, move the work into an agent flow that filters and summarises it, and return just the summary."
    ),
    note("An agent rarely needs more than a handful of rows to answer one question. If users ask for \"everything\", send them a link to the list or report instead.")
  ],
  prevention: [
    ul(
      "Give every list action in a tool a filter and a top count.",
      "Return IDs and titles first, and fetch details for one item only when the user picks it.",
      "Test tools against your biggest real list, not an empty test list."
    )
  ],
  faqs: [
    { question: "What is the size limit for connector output in Copilot Studio?", answer: "Microsoft points to the Copilot Studio web app limits on the quotas and limits page. Rather than working close to the limit, return only the rows and columns the agent needs." },
    { question: "Is this the same as TooMuchDataToHandle?", answer: "No. AsyncResponsePayloadTooLarge is about one connector's response. TooMuchDataToHandle is about the whole request to the model. Cutting connector output usually fixes both." }
  ],
  relatedTools: [],
  relatedPatterns: ["copilot-studio-connector-tool-ai-and-fixed-inputs"],
  relatedLinks: [toolsGuide, flowGuide],
  relatedErrors: ["toomuchdatatohandle-copilot-studio", "contexttokenlimitexceeded-copilot-studio-maximum-context-length", "outgoingmessagesizetoobig-copilot-studio-message-too-large"],
  sources: [errorCodesDoc, quotasDoc]
};

const operationNotFound: ErrorPage = {
  ...base,
  slug: "connectoroperationnotfound-copilot-studio-operation-id-not-found",
  message: "The operation id {OperationId} of connection reference with name {ConnectionReferenceName} was not found.",
  title: "Fix ConnectorOperationNotFound: the connector operation id was not found",
  shortTitle: "ConnectorOperationNotFound: operation id was not found",
  description: "Why a Copilot Studio agent calls a connector operation that no longer exists, usually after a custom connector update or solution import, and how to refresh or re-add the action.",
  keywords: ["ConnectorOperationNotFound", "The operation id of connection reference was not found", "Copilot Studio custom connector operation removed", "Copilot Studio connector action missing", "Copilot Studio refresh connector action"],
  quickAnswer: "The agent is calling a connector operation that isn't in the connector any more. This happens when a custom connector is updated and an operation is renamed or removed, or when a solution import brings a different version of the connector. Open the tool or topic, refresh the action (or remove it and add it again), check the operation still exists in the custom connector, then save and publish.",
  variants: ["ConnectorOperationNotFound", "The operation id of connection reference was not found."],
  meaning: [
    p("Each connector action an agent uses is stored as an operation ID plus a connection reference. When the agent runs, it asks the connector for that operation. If the connector definition no longer has an operation with that ID, the call fails with this code.")
  ],
  causes: [
    ol(
      "A custom connector was edited and the operation's ID (the `operationId` in its definition) changed or the operation was deleted.",
      "A solution import brought in an older or newer version of the custom connector.",
      "The agent was moved to an environment where the connector is a different version.",
      "A certified connector retired or renamed an operation."
    )
  ],
  fixes: [
    ol(
      "Note the operation ID and connection reference name in the message.",
      "Open the topic or tool that contains the connector action and refresh the action. If refreshing doesn't help, remove the action and add it again.",
      "For a custom connector, open it in Power Automate or Power Apps and check that the operation still exists and that its operation ID is unchanged.",
      "If the solution brought in the wrong version of the connector, import the right version, then refresh the action.",
      "Save the agent and publish it again."
    )
  ],
  prevention: [
    ul(
      "Treat a custom connector's operation IDs as fixed. Add new operations instead of renaming old ones.",
      "Keep the custom connector in the same solution as the agent, so they always move together.",
      "After a connector update, test every agent and flow that uses it before publishing."
    )
  ],
  faqs: [
    { question: "What is an operation ID?", answer: "It's the internal name of one action in a connector's definition. Copilot Studio stores it when you add the action, so renaming it in the connector breaks the agent." },
    { question: "Why did this start after a solution import?", answer: "The import probably brought a different version of the custom connector, where the operation has another ID or doesn't exist. Import the matching version, or refresh the action in the agent." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [toolsGuide, almGuide],
  relatedErrors: ["http404notfound-copilot-studio-tool-call", "aipluginoperationnotfound-latestpublishedversionnotfound-copilot-studio-republish", "connectorrequestfailure-connector-returned-http-error-copilot-studio"],
  sources: [errorCodesDoc, publishDoc]
};

const connectorFx: ErrorPage = {
  ...base,
  slug: "connectorpowerfxerror-copilot-studio-power-fx-expression-failed",
  message: "Power Fx expression evaluation failed: {ErrorDetails}",
  title: "Fix ConnectorPowerFxError: Power Fx expression evaluation failed",
  shortTitle: "ConnectorPowerFxError: Power Fx expression evaluation failed",
  description: "Why a Power Fx formula in a Copilot Studio connector action's inputs fails at run time, the common causes (types, blanks, syntax), and how to find and fix the formula.",
  keywords: ["ConnectorPowerFxError", "Power Fx expression evaluation failed", "Copilot Studio Power Fx error", "Copilot Studio connector input formula", "Copilot Studio formula blank value"],
  quickAnswer: "A Power Fx formula in one of a connector action's inputs failed when the agent ran it. Open the topic, find the connector action, and check each input that uses a formula. The usual causes are comparing text to a number without Value() or Text(), a blank variable, or a function used the wrong way. Guard blanks with IsBlank, Coalesce or IfError, and read the details part of the message for the exact problem.",
  variants: ["ConnectorPowerFxError", "Power Fx expression evaluation failed"],
  meaning: [
    p("Connector action inputs in a topic can be plain values or Power Fx formulas. The formula is worked out when the action runs. If it fails, the action never calls the connector and the agent reports this code with the formula's own error in the details.")
  ],
  causes: [
    ol(
      "A type mismatch, such as comparing text to a number, or passing a record where text is expected.",
      "A blank or null variable, often from a question the user skipped or a tool that returned nothing.",
      "A syntax error that the editor didn't flag because the formula refers to a variable that changed type.",
      "A function used with the wrong arguments, or one Copilot Studio doesn't support."
    )
  ],
  fixes: [
    p(testPane),
    ol(
      "Read the details after the colon in the message. They name the function or type that failed.",
      "Open the topic that contains the connector action and look at each input that uses a formula.",
      "Use the formula bar's error indicators to find red underlines.",
      "Convert types explicitly, for example `Value(Topic.Quantity)` or `Text(Topic.OrderId)`.",
      "Guard blank values with `Coalesce()`, `IsBlank()` or `IfError()`.",
      "Test again with sample values, including an empty one, then publish."
    ),
    code(`Coalesce(Topic.Email, System.User.Email)
If(IsBlank(Topic.Quantity), 1, Value(Topic.Quantity))`, "Guard blank inputs")
  ],
  prevention: [
    ul(
      "Give questions sensible defaults so variables are rarely blank.",
      "Keep formulas in connector inputs short. Work values out in a Set variable node first, where they're easier to test.",
      "Test topics with empty and unexpected answers, not just the happy path."
    )
  ],
  faqs: [
    { question: "Is Power Fx in Copilot Studio the same as in Power Apps?", answer: "It's the same language, but Copilot Studio supports a subset of functions and uses its own variable scopes such as Topic, Global and System." },
    { question: "Why didn't the editor warn me?", answer: "Some problems only appear at run time, such as a blank value or a value of a different type than the variable usually holds." }
  ],
  relatedTools: [],
  relatedPatterns: ["copilot-studio-validate-input-ismatch-question-node"],
  relatedLinks: [fxGuide, toolsGuide, testGuide],
  relatedErrors: ["contenterror-copilot-studio-agent-content-error", "aimodelactionbadrequest-copilot-studio-prompt-input-output-type", "connectorrequestfailure-connector-returned-http-error-copilot-studio"],
  sources: [errorCodesDoc, powerFxDoc]
};

const consent: ErrorPage = {
  ...base,
  slug: "consentnotprovidedbyuser-copilot-studio-sso-consent",
  message: "No consent provided for SSO connection.",
  title: "Fix ConsentNotProvidedByUser: no consent provided for SSO connection",
  shortTitle: "ConsentNotProvidedByUser: no consent for SSO connection",
  description: "Why a Copilot Studio agent with single sign-on stops with ConsentNotProvidedByUser, what the user has to do, and how makers can make the consent prompt easier to complete.",
  keywords: ["ConsentNotProvidedByUser", "No consent provided for SSO connection", "Copilot Studio SSO consent", "Copilot Studio connection consent card", "Copilot Studio single sign-on connection"],
  quickAnswer: "The agent needs to use the user's own connection through single sign-on, and the user hasn't approved it yet. The user has to confirm the connection in the agent's sign-in or connection prompt in the chat. If they closed or ignored it, they should start the conversation again and approve the prompt when it appears.",
  variants: ["ConsentNotProvidedByUser", "No consent provided for SSO connection."],
  meaning: [
    p("When a tool or knowledge source runs as the signed-in user, the agent asks the user to confirm the connection the first time. Until the user approves it, the agent can't act for them, so the call stops with this code.")
  ],
  causes: [
    ol(
      "The user closed, ignored or scrolled past the connection prompt.",
      "The user is on a channel or client that didn't show the prompt clearly.",
      "The user's earlier consent was removed, so the agent asks again."
    )
  ],
  fixes: [
    p("For the user:"),
    ol(
      "Start a new conversation with the agent.",
      "Ask the same question again.",
      "When the agent shows the connection or sign-in prompt, select the option to allow or connect."
    ),
    p("For the maker:"),
    ol(
      "Test the agent in the channel your users use, and check the prompt appears.",
      "If users don't need their own identity for the tool, set the tool's authentication to the maker's connection instead.",
      "Tell users in the greeting that the agent will ask to connect the first time they use a tool."
    )
  ],
  prevention: [
    ul(
      "Only use end-user authentication on tools that really need the user's own permissions.",
      "Mention the one-time connection step in the agent's welcome message.",
      "Check single sign-on settings after any change to the agent's authentication."
    )
  ],
  faqs: [
    { question: "Does the user have to consent every time?", answer: "Normally no. They confirm the connection once and the agent reuses it, unless the consent is removed or the connection changes." },
    { question: "Can a maker consent for all users?", answer: "Not for a tool that runs as the end user, because it acts with each user's own permissions. Use a maker-provided connection if the tool doesn't need the user's identity." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [publishGuide, toolsGuide],
  relatedErrors: ["msaluiexception-copilot-studio-tool-call-sign-in-required", "authenticationnotconfigured-bot-requires-sign-in-copilot-studio", "http401unauthorized-invalidauthenticationtoken-copilot-studio-tool-call"],
  sources: [errorCodesDoc, ssoDoc]
};

const contentError: ErrorPage = {
  ...base,
  slug: "contenterror-copilot-studio-agent-content-error",
  message: "ContentError",
  title: "Fix ContentError in Copilot Studio: a problem in your agent's topics",
  shortTitle: "ContentError: a problem in the agent's content",
  description: "What the catch-all ContentError code means in Copilot Studio, the three usual causes (a node missing properties, bad YAML from the code editor, a broken Power Fx formula) and how to track it down.",
  keywords: ["ContentError", "Copilot Studio ContentError", "Copilot Studio topic error", "Copilot Studio node missing required properties", "Copilot Studio code editor YAML error", "Copilot Studio invalid YAML"],
  quickAnswer: "ContentError is Copilot Studio's catch-all for a problem in the agent's own content, and its message changes to describe the problem. The usual causes are a node with a required property left empty, invalid YAML pasted into the topic code editor, or a Power Fx formula with an error. Open the topic named in the details, fix the node, save and publish.",
  variants: ["ContentError"],
  meaning: [
    p("Unlike most codes, ContentError has no fixed message. Microsoft describes it as a catch-all for problems with your agent's content, and the message gives the details. It means the topic itself is broken, not a connector, flow or knowledge source.")
  ],
  causes: [
    ol(
      "A node is missing a required property, such as a question with no variable or a message with no text.",
      "YAML added or edited in the topic's code editor is invalid, or refers to something that doesn't exist.",
      "A Power Fx formula in a condition, variable or message contains an error."
    )
  ],
  fixes: [
    p(testPane),
    ol(
      "Read the details in the message. They usually name the topic and node.",
      "Open the topic. Nodes with problems show a warning or error marker.",
      "Fill in any empty required property.",
      "If you edited the topic in the code editor, open it again and check the YAML you changed. Undo the edit if you can't see the problem.",
      "Check formulas for red underlines and fix them.",
      "Save, check the topic checker shows no errors, and publish."
    )
  ],
  prevention: [
    ul(
      "Make code editor changes in small steps and save between them.",
      "Don't publish while the topic checker shows errors.",
      "Keep a copy of the YAML before a big edit so you can paste it back."
    )
  ],
  faqs: [
    { question: "Why does ContentError have different messages?", answer: "It's a catch-all. Copilot Studio fills in the message with the specific problem, so read the details rather than the code." },
    { question: "Can editing YAML cause ContentError?", answer: "Yes. Microsoft lists invalid YAML added with the code editor as one of the common causes." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [testGuide, fxGuide],
  relatedErrors: ["connectorpowerfxerror-copilot-studio-power-fx-expression-failed", "redirecttononexistentdialog-dialog-not-found-copilot-studio", "infiniteloopinbotcontent-action-executed-more-than-times-copilot-studio"],
  sources: [errorCodesDoc, topicsDoc, powerFxDoc]
};

const executionTimeout: ErrorPage = {
  ...base,
  slug: "executiontimeout-operationtimeout-copilot-studio-tool-call-timed-out",
  message: "This tool call timed out. The operation took too long to complete. Error details: Timeout · execution.",
  title: "Fix ExecutionTimeout and OperationTimeout: this tool call timed out",
  shortTitle: "ExecutionTimeout and OperationTimeout: tool call timed out",
  description: "Why a Copilot Studio tool or flow call times out with ExecutionTimeout or OperationTimeout, how the two codes differ, and how to make the work finish in time.",
  keywords: ["ExecutionTimeout", "OperationTimeout", "This tool call timed out", "The operation took too long to complete", "Copilot Studio tool timeout", "Copilot Studio Timeout execution"],
  quickAnswer: "Both codes show the same message: the tool call took too long. ExecutionTimeout means your own steps were too slow, so break the work into smaller steps, remove actions it doesn't need and check loops. OperationTimeout means a service the tool calls was too slow, so narrow the query, add filters, page through large results and retry with backoff.",
  variants: ["ExecutionTimeout", "OperationTimeout", "This tool call timed out. The operation took too long to complete."],
  meaning: [
    p("Copilot Studio stops waiting for a tool or flow action after its configured timeout. Microsoft uses two codes with the same message, depending on where the time went."),
    table(
      ["Code", "Where the time went", "Fix it by"],
      ["ExecutionTimeout", "The tool's own execution path, such as many actions, loops or transformations", "Making your logic shorter and faster"],
      ["OperationTimeout", "A dependent service the tool calls", "Asking that service for less, or retrying"]
    )
  ],
  causes: [
    ol(
      "A tool or flow does too much in one call: many actions, nested loops or big transformations.",
      "A query asks a service for a large result with no filter or paging.",
      "The service the tool calls is slow or throttling.",
      "A loop runs far more times than expected because its condition is wrong."
    )
  ],
  fixes: [
    p("For ExecutionTimeout, as Microsoft recommends:"),
    ol(
      "Break large workflows into smaller steps.",
      "Optimise query and transformation logic.",
      "Remove actions that aren't needed from the main path.",
      "Check loops and branching conditions for wasted work."
    ),
    p("For OperationTimeout:"),
    ol(
      "Narrow the query and add filters.",
      "Add retry with backoff for timeouts that come and go.",
      "Use paging for large result sets.",
      "Check the target service's performance and request limits."
    ),
    note("If the work genuinely takes minutes, don't make the user wait. Have an agent flow reply straight away and send the result later.")
  ],
  prevention: [
    ul(
      "Time each tool in the test pane with realistic data before publishing.",
      "Give every query a filter and a row limit.",
      "Watch tool durations in Application Insights."
    )
  ],
  faqs: [
    { question: "What's the difference between ExecutionTimeout and OperationTimeout?", answer: "They show the same message. ExecutionTimeout points at your own long execution path. OperationTimeout points at a slow service the tool depends on." },
    { question: "Is this the same as FlowActionTimedOut?", answer: "No. FlowActionTimedOut is specific to agent flows, which must answer within 100 seconds. These two codes apply to tool calls in general." }
  ],
  relatedTools: [],
  relatedPatterns: ["copilot-studio-agent-flow-respond-first-then-continue"],
  relatedLinks: [slowGuide, toolsGuide, flowGuide],
  relatedErrors: ["http408requesttimeout-copilot-studio-tool-call-timed-out", "flowactiontimedout-copilot-studio-flow-timed-out", "aimodelactionrequesttimeout-copilot-studio-prompt-timed-out"],
  sources: [errorCodesDoc, flowDoc]
};

const flowBadGateway: ErrorPage = {
  ...base,
  slug: "flowactionbadgateway-copilot-studio-agent-flow-502",
  message: "The flow {FlowName} ({FlowId}) failed to run with response code {ResponseCode}, error code: {FlowErrorCode}. Error details: {FlowErrorDetails}",
  title: "Fix FlowActionBadGateway: agent flow failed with a 502 Bad Gateway",
  shortTitle: "FlowActionBadGateway: agent flow returned 502",
  description: "Why a Copilot Studio agent flow fails with FlowActionBadGateway (HTTP 502), how to find the failing action in run history, and why every branch must reach the action that responds to the agent.",
  keywords: ["FlowActionBadGateway", "Copilot Studio flow 502", "agent flow failed to run with response code 502", "Copilot Studio agent flow Bad Gateway", "Respond to the agent action missing"],
  quickAnswer: "Power Automate returned HTTP 502 when it ran the agent flow. Usually an action inside the flow failed, such as a connector call to a back-end service, or the flow ended before it sent its response to the agent. Open the flow's run history, find the failed action and fix it, and make sure every path through the flow, error branches included, reaches the action that returns values to the agent.",
  variants: ["FlowActionBadGateway", "failed to run with response code 502"],
  meaning: [
    p("The agent called an agent flow and Power Automate answered with 502 Bad Gateway instead of the flow's outputs. The message includes the flow's name and ID, the response code and the flow's own error code, which point you at the failing run.")
  ],
  causes: [
    ol(
      "An action inside the flow failed, often a connector call to a back-end service.",
      "A branch of the flow, such as an error-handling scope, ends without reaching the action that responds to the agent.",
      "The back-end service was briefly unavailable.",
      "A connection used by the flow is broken or needs signing in again."
    )
  ],
  fixes: [
    ol(
      "Copy the flow name from the message and open the flow's run history in Power Automate.",
      "Open the failed run and find the action with the red mark. Its error tells you what to fix: the connection, the inputs or the back-end endpoint.",
      "Use the flow checker to find other errors.",
      "Check every path through the flow, including conditions and error-handling scopes. Each one must reach the action that returns values to the agent.",
      "If the back-end was only briefly unavailable, wait a moment and try again."
    ),
    note("A common trap is a Try/Catch pattern where the Catch scope sends an email and stops. Add the respond action to the Catch path too, with a friendly error value the agent can say.")
  ],
  prevention: [
    ul(
      "Put the respond-to-agent action on every path, including failures.",
      "Use a try, catch and finally pattern so the agent always gets an answer.",
      "Keep slow back-end calls after the respond action when the agent doesn't need their result."
    )
  ],
  faqs: [
    { question: "Is 502 a Copilot Studio problem?", answer: "Rarely. Microsoft says the failure usually happens inside the flow, in an action such as a connector call, or because the flow ended before responding to the agent." },
    { question: "How do I find the failing action?", answer: "Open the flow's run history in Power Automate, open the failed run, and look for the action marked as failed." }
  ],
  relatedTools: [],
  relatedPatterns: ["copilot-studio-agent-flow-respond-first-then-continue", "copilot-studio-escalate-raise-ticket-agent-flow"],
  relatedLinks: [flowGuide, { href: "/guides/power-automate-try-catch-finally-scope", label: "Try, catch and finally in Power Automate" }, { href: "/guides/troubleshoot-failed-flow-run", label: "Troubleshoot a failed flow run" }],
  relatedErrors: ["flowactionbadrequest-copilot-studio-agent-flow-teams", "flowactionexception-no-output-received-from-flow-copilot-studio", "flowactiontimedout-copilot-studio-flow-timed-out", "badgateway-502-power-automate"],
  sources: [errorCodesDoc, flowDoc]
};

const makerConnection: ErrorPage = {
  ...base,
  slug: "flowmakerconnectionblocked-copilot-studio-maker-connection-not-allowed",
  message: "The flow with name {FlowName} is using a maker connection, which isn't allowed. Error Code: FlowMakerConnectionBlocked",
  title: "Fix FlowMakerConnectionBlocked: the flow is using a maker connection, which isn't allowed",
  shortTitle: "FlowMakerConnectionBlocked: maker connection not allowed",
  description: "Why an admin setting blocks a Copilot Studio agent flow from running with the maker's own connection, and how to share the flow with run-only permissions so each user's connection is used.",
  keywords: ["FlowMakerConnectionBlocked", "is using a maker connection, which isn't allowed", "Copilot Studio maker credentials blocked", "agent flow run-only permissions", "Copilot Studio flow maker connection"],
  quickAnswer: "Your administrator doesn't allow agent flows to run with the maker's own credentials. Open the flow in Power Automate and share it with run-only permissions, so the connections are provided by the person running it rather than by you. Then test the agent again with a normal user account.",
  variants: ["FlowMakerConnectionBlocked", "is using a maker connection, which isn't allowed"],
  meaning: [
    p("By default a flow can run with the connections of the person who built it. Some organisations block that for agents, so that nobody can use an agent to act with the maker's permissions. When that rule is on and the flow uses a maker connection, the call is refused with this code.")
  ],
  causes: [
    ol(
      "The flow's connections are the maker's, and an admin blocked maker credentials for agent flows.",
      "The flow was built before the admin setting changed.",
      "The flow was copied or imported with the maker's connections still in place."
    )
  ],
  fixes: [
    ol(
      "Open the flow named in the message in Power Automate.",
      "Go to the flow's run-only users setting and share it with run-only permissions.",
      "For each connection, choose that it's provided by the run-only user, not the maker's connection.",
      "Save, then test the agent with an account that isn't yours.",
      "If users then see sign-in prompts, that's expected: each user now connects with their own account."
    ),
    note("Don't try to get round the block. Your admin set it so agents act with each user's own permissions. Talk to them if a flow really needs a shared service account.")
  ],
  prevention: [
    ul(
      "Build agent flows with run-only user connections from the start.",
      "Ask your admin which connection rules apply to agents before you build.",
      "Use a service account connection only when your admin has approved it."
    )
  ],
  faqs: [
    { question: "Why would an admin block maker connections?", answer: "So an agent can't do things with the maker's permissions that the person chatting couldn't do themselves." },
    { question: "Will users need a licence?", answer: "They need whatever their own connections require, for example a premium licence for premium connectors used with their own account." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [flowGuide, governGuide],
  relatedErrors: ["flowactionbadgateway-copilot-studio-agent-flow-502", "datalosspreventionviolation-requires-users-to-sign-in-copilot-studio", "consentnotprovidedbyuser-copilot-studio-sso-consent"],
  sources: [errorCodesDoc, runOnlyDoc]
};

const outgoingSize: ErrorPage = {
  ...base,
  slug: "outgoingmessagesizetoobig-copilot-studio-message-too-large",
  message: "Outgoing message size too large.",
  title: "Fix OutgoingMessageSizeTooBig: outgoing message size too large",
  shortTitle: "OutgoingMessageSizeTooBig: outgoing message too large",
  description: "Why a Copilot Studio agent's reply is too big for the channel (for example 262,144 bytes on Direct Line), and how to send a link or a smaller variable instead.",
  keywords: ["OutgoingMessageSizeTooBig", "Outgoing message size too large", "The request content length exceeded limit of 262,144 bytes", "Copilot Studio Direct Line message size", "Copilot Studio message too large"],
  quickAnswer: "The agent tried to send a message bigger than the channel accepts. Some channels, such as Direct Line, limit a message to 262,144 bytes. Send a link to the file instead of the file, and check your message nodes don't output a large variable such as a whole JSON record or a long block of text. Pass only the part the user needs.",
  variants: ["OutgoingMessageSizeTooBig", "The request content length exceeded limit of 262,144 bytes."],
  meaning: [
    p("Every channel has a maximum message size. When the agent's outgoing message, including any attachment or card, is bigger than that, the channel rejects it and the agent reports this code."),
    code("The request content length exceeded limit of 262,144 bytes.", "Direct Line wording")
  ],
  causes: [
    ol(
      "A message node outputs a variable with a lot of text, such as a whole JSON response turned into text.",
      "The agent sends a file or image as an attachment instead of a link.",
      "An Adaptive Card contains a long table or many repeated items."
    )
  ],
  fixes: [
    ol(
      "Find the node that sends the message just before the error in the test pane.",
      "If it sends a file, upload the file somewhere users can reach, such as SharePoint, and send a link instead.",
      "If it outputs a variable, show only the fields the user needs instead of the whole value.",
      "Shorten long Adaptive Cards: show the first few items and link to the rest.",
      "Test again in the channel where the error happened."
    )
  ],
  prevention: [
    ul(
      "Never output a raw tool response or JSON record in a message node.",
      "Send files as links.",
      "Check message sizes in the channels you publish to, not only in the test pane."
    )
  ],
  faqs: [
    { question: "What is the message size limit?", answer: "It depends on the channel. Microsoft's example is Direct Line, which rejects content over 262,144 bytes. Copilot Studio's quotas page lists channel data limits for Omnichannel." },
    { question: "Is this the same as AsyncResponsePayloadTooLarge?", answer: "No. AsyncResponsePayloadTooLarge is about data coming in from a connector. OutgoingMessageSizeTooBig is about the message the agent sends out." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [{ href: "/guides/copilot-studio-adaptive-cards-topics", label: "Adaptive Cards in Copilot Studio topics" }, publishGuide],
  relatedErrors: ["asyncresponsepayloadtoolarge-copilot-studio-connector-output-too-large", "openaimaxtokenlengthexceeded-copilot-studio-response-too-large"],
  sources: [errorCodesDoc, quotasDoc]
};

// SystemError is left out on purpose: Microsoft gives no message and only says to contact support.

export const copilotStudioErrorsThree: ErrorPage[] = [
  aiModelBadRequest,
  aiModelTimeout,
  pluginOperation,
  asyncPayload,
  operationNotFound,
  connectorFx,
  consent,
  contentError,
  executionTimeout,
  flowBadGateway,
  makerConnection,
  outgoingSize
];
