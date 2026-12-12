import { learnDoc, note, ol, p, table, ul } from "../guides/types";
import type { ErrorPage } from "./types";

// Checked on 2026-12-12 against "Resolve Microsoft Copilot Studio agent error codes" (SupportArticles-docs
// support/power-platform/copilot-studio/authoring/error-codes.md, ms.date 10/28/2026). The tool call codes there
// share a few on-screen messages (all four 5xx codes show the same text), so related codes are grouped on one page
// where they would otherwise be thin.

const base = { product: "Copilot Studio" as const, published: "2026-12-12", updated: "2026-12-12" };

const errorCodesDoc = learnDoc("troubleshoot/power-platform/copilot-studio/authoring/error-codes", "Resolve Microsoft Copilot Studio agent error codes");
const testDoc = learnDoc("microsoft-copilot-studio/authoring-test-bot", "Test your agent");

const toolsGuide = { href: "/guides/copilot-studio-tools-connectors", label: "Give an agent tools and connectors" };
const testGuide = { href: "/guides/copilot-studio-test-debug-agent", label: "Test and debug a Copilot Studio agent" };
const notAnsweringGuide = { href: "/guides/copilot-studio-agent-not-answering", label: "Why isn't my Copilot Studio agent answering?" };
const publishGuide = { href: "/guides/copilot-studio-publish-agent-channels-sign-in", label: "Publish an agent and set up sign-in" };
const mcpGuide = { href: "/guides/copilot-studio-mcp-server-tools", label: "Add an MCP server to an agent" };
const flowGuide = { href: "/guides/copilot-studio-agent-call-power-automate-flow", label: "Let an agent run a flow" };
const licensingGuide = { href: "/guides/copilot-studio-licensing-copilot-credits", label: "Copilot Studio licensing and Copilot Credits" };

const findTheCall = "Run the same question in the test pane and open the activity map. It shows which tool ran, the inputs the agent filled in and the error that came back.";

const badRequest: ErrorPage = {
  ...base,
  slug: "http400badrequest-http422unprocessableentity-copilot-studio-tool-call",
  message: "Bad Request. Error code: HTTP400BadRequest",
  title: "Fix HTTP400BadRequest and HTTP422UnprocessableEntity in a Copilot Studio tool call",
  shortTitle: "HTTP400BadRequest or HTTP422UnprocessableEntity: tool inputs rejected",
  description: "Why a Copilot Studio agent's tool call fails with Bad Request or Unprocessable Entity, how the two differ, and how to fix the inputs the agent sends.",
  keywords: ["HTTP400BadRequest", "HTTP422UnprocessableEntity", "Copilot Studio Bad Request tool", "Copilot Studio Unprocessable Entity", "Copilot Studio tool call failed inputs"],
  quickAnswer: "The service behind the tool rejected what the agent sent. Bad Request (400) means the request itself was broken: a required parameter is missing, a value has the wrong data type, or the JSON is malformed. Unprocessable Entity (422) means the request was well formed but a value broke a rule, such as a date in the wrong format or a choice that isn't allowed. Check the inputs in the test pane, describe each input's format on the tool, and validate values before the call.",
  variants: ["HTTP400BadRequest", "HTTP422UnprocessableEntity", "Bad Request.", "Unprocessable Entity."],
  meaning: [
    p("Both codes mean the request reached the service and the service refused it because of what was in it. Retrying the same request won't help. Something in the inputs has to change."),
    table(
      ["Code", "On screen", "What the service objected to"],
      ["HTTP400BadRequest", "Bad Request.", "The request syntax or parameters: missing required fields, wrong data types, malformed JSON"],
      ["HTTP422UnprocessableEntity", "Unprocessable Entity.", "The values: wrong field format, a value outside the allowed list, or a business rule in the target system"]
    )
  ],
  causes: [
    ol(
      "The orchestrator left a required input empty because the tool's input description didn't say it was needed or where to get it.",
      "A value has the wrong type, such as text where the tool expects a number or a date.",
      "A complex input, such as a JSON body, was built by hand and has a syntax error.",
      "A value breaks a rule in the target system, such as a status that isn't allowed or a date in the past.",
      "The tool's schema changed in the target system and the agent still sends the old shape."
    )
  ],
  fixes: [
    ol(
      findTheCall,
      "Compare each input with the tool's schema. Confirm every required parameter is present and each value has the expected data type.",
      "For a JSON body, validate the formatting. A missing quote or trailing comma is enough to cause a 400.",
      "For a 422, check field-level formats and allowed values, and any business rule the target system applies.",
      "Call the tool again with known-good sample data. If that works, the problem is the values the agent fills in, not the tool.",
      "Improve each input's description on the tool so the orchestrator knows the format, such as \"Date in YYYY-MM-DD format\".",
      "Where a value comes from the user, ask for it in a Question node with the right entity, so it's validated before the tool call."
    )
  ],
  prevention: [
    ul(
      "Give every tool input a clear description, with the expected format and an example.",
      "Validate user-supplied values before the tool call rather than letting the service reject them.",
      "Re-test tools after the target system or connector changes."
    )
  ],
  faqs: [
    { question: "What's the difference between HTTP 400 and 422 in Copilot Studio?", answer: "A 400 means the request itself was invalid, such as a missing parameter or malformed JSON. A 422 means the request was well formed but a value broke a validation rule, such as a wrong format or a value that isn't allowed." },
    { question: "Will retrying fix a Bad Request error?", answer: "No. The same inputs will be rejected again. Fix the inputs, or the descriptions that tell the agent how to fill them." }
  ],
  relatedTools: [],
  relatedPatterns: ["copilot-studio-validate-input-ismatch-question-node"],
  relatedLinks: [toolsGuide, testGuide, { href: "/guides/copilot-studio-entities-slot-filling", label: "Entities and slot filling" }],
  relatedErrors: ["connectorrequestfailure-connector-returned-http-error-copilot-studio", "http404notfound-copilot-studio-tool-call"],
  sources: [errorCodesDoc, testDoc]
};

const unauthorized: ErrorPage = {
  ...base,
  slug: "http401unauthorized-invalidauthenticationtoken-copilot-studio-tool-call",
  message: "Unauthorized. Error code: HTTP401Unauthorized",
  title: "Fix HTTP401Unauthorized and InvalidAuthenticationToken in a Copilot Studio tool call",
  shortTitle: "HTTP401Unauthorized or InvalidAuthenticationToken: tool sign-in failed",
  description: "Why a Copilot Studio agent's tool call fails with Unauthorized or InvalidAuthenticationToken, and how to fix the connection, the expired token or the rotated credentials behind it.",
  keywords: ["HTTP401Unauthorized", "InvalidAuthenticationToken", "Copilot Studio Unauthorized tool", "Copilot Studio connection expired", "Copilot Studio tool authentication failed"],
  quickAnswer: "The tool's call reached the service without credentials it would accept. Unauthorized (401) means the credentials were missing or expired, such as an expired OAuth token, a wrong API key or rotated service principal secrets. InvalidAuthenticationToken means the token was malformed or stale. Reauthenticate the connection, or remove and recreate it, then test it before you publish again.",
  variants: ["HTTP401Unauthorized", "InvalidAuthenticationToken", "Unauthorized."],
  meaning: [
    p("Both codes are about who the tool is calling as. The service couldn't confirm the identity, so it didn't look at the request. That's different from HTTP403Forbidden, where the service knows who you are but you don't have access."),
    table(
      ["Code", "Usual reason", "Usual fix"],
      ["HTTP401Unauthorized", "Missing or expired credentials", "Reauthenticate, or fix the API key or service principal secret"],
      ["InvalidAuthenticationToken", "Malformed or stale token data", "Remove and recreate the connection"]
    )
  ],
  causes: [
    ol(
      "The connection's OAuth token expired, often after a password change or a sign-in policy change.",
      "The API key or connection settings on a custom connector are wrong.",
      "The service principal's client secret was rotated and the connection still uses the old one.",
      "The cached token is corrupted, which shows as InvalidAuthenticationToken.",
      "The connector isn't configured correctly in Copilot Studio, for example it was added without finishing the connection."
    )
  ],
  fixes: [
    ol(
      findTheCall,
      "Open the agent's **Tools** page, select the tool and check its connection. Reauthenticate it if it shows an error.",
      "For InvalidAuthenticationToken, remove the connection and create it again, then reauthenticate the connector.",
      "For a custom connector, validate the API key or the connection settings against the service.",
      "If the connection uses a service principal, check whether its credentials were rotated and update the connection.",
      "Clear the browser or app cache if the error continues, then retry.",
      "Test the connection in the test pane before you publish again."
    ),
    note("If each user signs in with their own account, the fix may be on the user's side. Ask them to sign out of the agent and sign in again.")
  ],
  prevention: [
    ul(
      "Track when service principal secrets expire and rotate them before they do.",
      "Test each tool's connection after any change to accounts, passwords or app registrations.",
      "Use a connection owned by a stable service account where your design allows it."
    )
  ],
  faqs: [
    { question: "What's the difference between HTTP401Unauthorized and InvalidAuthenticationToken?", answer: "A 401 means the credentials were missing or expired. InvalidAuthenticationToken means the token itself was malformed or stale. Both are fixed on the connection, but InvalidAuthenticationToken usually needs the connection removed and recreated." },
    { question: "Is a 401 the same as a 403 in Copilot Studio?", answer: "No. A 401 means the service couldn't confirm who is calling. A 403 means it knows who is calling but that account doesn't have permission." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [toolsGuide, publishGuide, testGuide],
  relatedErrors: ["msaluiexception-copilot-studio-tool-call-sign-in-required", "http403forbidden-copilot-studio-tool-call", "authenticationnotconfigured-bot-requires-sign-in-copilot-studio"],
  sources: [errorCodesDoc]
};

const msalUi: ErrorPage = {
  ...base,
  slug: "msaluiexception-copilot-studio-tool-call-sign-in-required",
  message: "MsalUiException. Error code: MsalUiException",
  title: "Fix MsalUiException in a Copilot Studio tool call",
  shortTitle: "MsalUiException: interactive sign-in needed",
  description: "Why a Copilot Studio agent's tool call fails with MsalUiException when a token can't be refreshed silently, and how to clear it by signing in again.",
  keywords: ["MsalUiException", "Copilot Studio MsalUiException", "Copilot Studio tool sign in required", "silent token acquisition failed Copilot Studio", "Copilot Studio interactive sign-in"],
  quickAnswer: "The tool needed a fresh token and couldn't get one without asking you to sign in. That happens when silent token acquisition fails, for example after a password change or when a new consent or multifactor prompt is waiting. Sign out, sign in again, complete any prompts, then retry the tool call.",
  variants: ["MsalUiException"],
  meaning: [p("MSAL is the Microsoft sign-in library. It normally refreshes tokens in the background. A UI exception means it can't do that this time and needs the person to sign in interactively before the tool can run.")],
  causes: [
    ol(
      "The person's password changed or their session was revoked.",
      "A Conditional Access or multifactor policy now needs a fresh sign-in.",
      "The tool asks for a permission the person hasn't consented to yet.",
      "The cached sign-in expired."
    )
  ],
  fixes: [
    ol(
      "Sign out of the app or channel where you use the agent, then sign in again to refresh your token.",
      "Complete any interactive prompts, such as multifactor authentication or a consent request.",
      "Retry the tool call once sign-in has finished.",
      "If it keeps happening, ask your admin whether a sign-in policy or a required consent changed."
    )
  ],
  prevention: [ul("Tell users the agent may ask them to sign in again after password or policy changes.", "Grant admin consent for permissions your tools need, so users don't hit a consent prompt mid-conversation.")],
  faqs: [
    { question: "What does MsalUiException mean in Copilot Studio?", answer: "The tool couldn't get a token silently and needs you to sign in interactively. Sign out, sign in again, complete any prompts and retry." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [publishGuide, toolsGuide],
  relatedErrors: ["http401unauthorized-invalidauthenticationtoken-copilot-studio-tool-call", "authenticationnotconfigured-bot-requires-sign-in-copilot-studio"],
  sources: [errorCodesDoc]
};

const forbidden: ErrorPage = {
  ...base,
  slug: "http403forbidden-copilot-studio-tool-call",
  message: "Forbidden. Error code: HTTP403Forbidden",
  title: "Fix HTTP403Forbidden in a Copilot Studio tool call",
  shortTitle: "HTTP403Forbidden: the tool's account has no access",
  description: "Why a Copilot Studio agent's tool call fails with Forbidden even though sign-in worked, and how to check roles, admin consent, sharing and environment scope.",
  keywords: ["HTTP403Forbidden", "Copilot Studio Forbidden tool", "Copilot Studio tool permission denied", "Copilot Studio admin consent tool", "Copilot Studio connector 403"],
  quickAnswer: "The service knows who the tool is calling as, but that user or app doesn't have permission to the resource. Check the account's roles in the target system, the app registration's permissions and admin consent, whether the item or site is shared with that account, and that the tool points at the right tenant and environment.",
  variants: ["HTTP403Forbidden", "Forbidden."],
  meaning: [p("Sign-in worked, so this isn't a connection problem. The target system checked the account's permissions and said no. The fix is almost always in the target system's security, not in Copilot Studio.")],
  causes: [
    ol(
      "The connection's account doesn't have the role the action needs, such as write access to a SharePoint list or a Dataverse security role.",
      "The app registration is missing an API permission, or admin consent hasn't been granted.",
      "The resource is shared with the maker but not with the account the tool runs as.",
      "The tool points at a different tenant or environment from the one the account has access to."
    )
  ],
  fixes: [
    ol(
      findTheCall,
      "Work out which account the tool runs as: the maker's connection or each user's own sign-in.",
      "In the target system, check that account's roles and permissions for this resource.",
      "For a custom connector or app registration, check its API permissions and whether admin consent is required and granted.",
      "Check resource-level sharing and delegation, such as list or site permissions.",
      "Confirm the tenant and environment the tool uses are the ones the account belongs to."
    ),
    note("If the tool runs with each user's own credentials, one user can get a 403 while another doesn't. Test with an account that has the same access as your users, not only your maker account.")
  ],
  prevention: [ul("Document which account each tool runs as and what access it needs.", "Test with a user account, not only the maker's, before you publish.")],
  faqs: [
    { question: "Why does the tool work for me but give 403 to users?", answer: "If the tool uses each user's own sign-in, it can only do what that user can do. Your maker account probably has more access than they do." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [toolsGuide, { href: "/guides/copilot-studio-agent-governance-data-policies", label: "Agent governance and data policies" }],
  relatedErrors: ["http401unauthorized-invalidauthenticationtoken-copilot-studio-tool-call", "403-forbidden-power-automate"],
  sources: [errorCodesDoc]
};

const notFound: ErrorPage = {
  ...base,
  slug: "http404notfound-copilot-studio-tool-call",
  message: "Not Found. Error code: HTTP404NotFound",
  title: "Fix HTTP404NotFound in a Copilot Studio tool call",
  shortTitle: "HTTP404NotFound: the tool's resource doesn't exist",
  description: "Why a Copilot Studio agent's tool call fails with Not Found, and how to check the IDs, URLs, environment and tenant the tool uses.",
  keywords: ["HTTP404NotFound", "Copilot Studio Not Found tool", "Copilot Studio tool 404", "Copilot Studio wrong item ID", "Copilot Studio connector item does not exist"],
  quickAnswer: "The tool asked for something that isn't there: a wrong item ID, a mistyped URL, a deleted record, or the right ID in the wrong environment or tenant. Check the ID or URL the agent sent in the test pane, confirm the resource still exists, and prefer picking resources from a list over typed IDs.",
  variants: ["HTTP404NotFound", "Not Found."],
  meaning: [p("The service understood the request and the caller was allowed to ask, but the resource it pointed to doesn't exist where the tool looked.")],
  causes: [
    ol(
      "The orchestrator invented or guessed an ID because the tool's input description didn't say where it comes from.",
      "A site, list or table URL was typed by hand and has a typo.",
      "The record or item was deleted.",
      "The ID is valid in another environment or tenant, often after moving the agent between environments.",
      "Some services return 404 instead of 403 when the account can't see the resource."
    )
  ],
  fixes: [
    ol(
      findTheCall,
      "Check the resource ID or URL the tool sent and confirm it's correct.",
      "Confirm the resource still exists in the target system.",
      "Check the environment and tenant the tool points at, especially after deploying a solution to a new environment.",
      "Replace typed IDs with dynamic selection, such as a dropdown in the tool's settings or a lookup step that finds the ID first.",
      "If the resource exists, check that the tool's account can see it."
    )
  ],
  prevention: [ul("Use environment variables for site and list addresses so they change with each environment.", "Have the agent look up IDs rather than guess them.")],
  faqs: [
    { question: "Why does my tool work in the test environment but return 404 in production?", answer: "The tool probably uses an ID or URL that only exists in the test environment. Use environment variables or dynamic selection so it points at the right resource in each environment." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [toolsGuide, { href: "/guides/copilot-studio-agent-alm-solutions", label: "Move agents between environments" }],
  relatedErrors: ["connectorrequestfailure-connector-returned-http-error-copilot-studio", "http403forbidden-copilot-studio-tool-call"],
  sources: [errorCodesDoc]
};

const requestTimeout: ErrorPage = {
  ...base,
  slug: "http408requesttimeout-copilot-studio-tool-call-timed-out",
  message: "This tool call timed out. The operation took too long to complete. Error details: Timeout · execution. Error code: HTTP408RequestTimeout",
  title: "Fix \"This tool call timed out\" (HTTP408RequestTimeout) in Copilot Studio",
  shortTitle: "HTTP408RequestTimeout: this tool call timed out",
  description: "Why a Copilot Studio agent says \"This tool call timed out\", and how to make the call smaller, retry it safely or move slow work out of the conversation.",
  keywords: ["HTTP408RequestTimeout", "This tool call timed out", "Copilot Studio tool timeout", "The operation took too long to complete Copilot Studio", "Copilot Studio Timeout execution"],
  quickAnswer: "The tool call took longer than the client or network allowed. Check for network latency, send and request less data, add retries with increasing waits, and move long-running work to an asynchronous pattern, such as an agent flow that responds first and finishes the slow part afterwards.",
  variants: ["HTTP408RequestTimeout", "This tool call timed out. The operation took too long to complete.", "Error details: Timeout · execution"],
  meaning: [
    p("The request didn't finish within the allowed time. Unlike a 5xx error, the service didn't report a failure. It simply didn't answer in time."),
    note("If the tool is an agent flow, see FlowActionTimedOut too. An agent waits up to 100 seconds for an agent flow to respond.")
  ],
  causes: [
    ol(
      "The tool returns a large payload, such as a whole list instead of a few filtered rows.",
      "A slow query or report runs inside the call.",
      "Network latency or instability between the service and Copilot Studio.",
      "Work that should run in the background is done while the user waits."
    )
  ],
  fixes: [
    ol(
      findTheCall,
      "Reduce the payload: filter at the source, select fewer columns and return fewer rows.",
      "Check network stability and latency to the service, especially for on-premises data through a gateway.",
      "Add retries with an increasing delay for calls that sometimes run slow.",
      "For work that takes a long time, respond to the user first and finish the work asynchronously."
    )
  ],
  prevention: [ul("Design tools to return only what the agent needs to answer.", "Keep long-running jobs out of the conversation turn.")],
  faqs: [
    { question: "What does \"This tool call timed out\" mean in Copilot Studio?", answer: "The tool took longer than allowed. Return less data, speed up the query, retry with backoff, or move long work to an asynchronous pattern." }
  ],
  relatedTools: [],
  relatedPatterns: ["copilot-studio-agent-flow-respond-first-then-continue"],
  relatedLinks: [{ href: "/guides/why-is-my-copilot-studio-agent-slow", label: "Why is my Copilot Studio agent slow?" }, flowGuide],
  relatedErrors: ["flowactiontimedout-copilot-studio-flow-timed-out", "copilot-studio-tool-temporarily-unavailable-http500-502-503-504"],
  sources: [errorCodesDoc]
};

const tooManyRequests: ErrorPage = {
  ...base,
  slug: "http429toomanyrequests-copilot-studio-tool-call-throttled",
  message: "Too Many Requests. Error code: HTTP429TooManyRequests",
  title: "Fix HTTP429TooManyRequests in a Copilot Studio tool call",
  shortTitle: "HTTP429TooManyRequests: the tool was throttled",
  description: "Why a Copilot Studio agent's tool call fails with Too Many Requests, and how to slow calls down, back off and respect Retry-After.",
  keywords: ["HTTP429TooManyRequests", "Copilot Studio Too Many Requests", "Copilot Studio tool throttled", "Copilot Studio Retry-After", "Copilot Studio connector throttling"],
  quickAnswer: "The service behind the tool is throttling: the agent called it more often than its limits allow. Add delays between calls, retry with exponential backoff, limit how many calls run at once in batch work, wait as long as the Retry-After header says when there is one, and watch usage in analytics.",
  variants: ["HTTP429TooManyRequests", "Too Many Requests."],
  meaning: [
    p("This is the target service's limit, not a Copilot Studio usage limit. The service is asking the caller to slow down. The request will usually work if it's sent again after a wait."),
    note("A Copilot Studio usage limit shows a different message, such as \"Usage limit reached\". See OpenAIRateLimitReached for that.")
  ],
  causes: [
    ol(
      "Many users are calling the same tool through one shared connection.",
      "The agent calls the tool several times in one turn, such as once per item in a list.",
      "A batch or autonomous job sends calls in parallel.",
      "The connector's own per-connection limit is low."
    )
  ],
  fixes: [
    ol(
      findTheCall,
      "Add a delay between calls when the agent or a flow loops over items.",
      "Retry with exponential backoff instead of retrying straight away.",
      "Limit concurrency for batch operations, such as the degree of parallelism in a flow's loop.",
      "Respect the Retry-After header when the service sends one.",
      "Monitor usage and throttling in analytics to see when the limit is reached."
    )
  ],
  prevention: [ul("Fetch several items in one call where the service allows it, instead of one call per item.", "Spread scheduled or autonomous work across time rather than running it all at once.")],
  faqs: [
    { question: "Is HTTP429TooManyRequests a Copilot Studio limit?", answer: "No. It comes from the service the tool calls. Copilot Studio's own usage limits show different messages." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [toolsGuide, { href: "/guides/copilot-studio-analytics-measure-agent", label: "Measure an agent with analytics" }],
  relatedErrors: ["openairatelimitreached-usage-limit-reached-copilot-studio", "429-rate-limit-exceeded-power-automate", "quotaexceeded-copilot-studio-tool-call-quota"],
  sources: [errorCodesDoc]
};

const temporarilyUnavailable: ErrorPage = {
  ...base,
  slug: "copilot-studio-tool-temporarily-unavailable-http500-502-503-504",
  message: "This tool is temporarily unavailable. The service didn't respond or is currently unavailable. Error details: Service availability · 5xx.",
  title: "Fix \"This tool is temporarily unavailable\" (HTTP 500, 502, 503, 504) in Copilot Studio",
  shortTitle: "This tool is temporarily unavailable (5xx)",
  description: "What \"This tool is temporarily unavailable\" means in a Copilot Studio agent, how the 500, 502, 503 and 504 codes behind it differ, and how to retry safely.",
  keywords: ["This tool is temporarily unavailable", "HTTP500InternalServerError", "HTTP502BadGateway", "HTTP503ServiceUnavailable", "HTTP504GatewayTimeout", "Copilot Studio Service availability 5xx"],
  quickAnswer: "The service behind the tool failed or didn't respond. The same message covers four codes: 500 (an internal error), 502 (a bad response from an upstream service), 503 (the service is down or overloaded) and 504 (the upstream service was too slow). Retry after a short wait, check the service's health page, and add a retry policy with exponential backoff. For a 504, check whether the work actually finished before you retry.",
  variants: ["HTTP500InternalServerError", "HTTP502BadGateway", "HTTP503ServiceUnavailable", "HTTP504GatewayTimeout", "Error details: Service availability · 5xx"],
  meaning: [
    p("A 5xx code means the problem is on the service's side, not in what the agent sent. These failures are often temporary, so a retry after a wait usually works. The error code tells you which kind of failure it was."),
    table(
      ["Code", "What happened", "What to do first"],
      ["HTTP500InternalServerError", "The service hit an unexpected internal error", "Retry, then check the service health dashboard"],
      ["HTTP502BadGateway", "An upstream service returned an invalid response", "Wait and retry, then check the endpoint URL and connector setup"],
      ["HTTP503ServiceUnavailable", "The service is down for maintenance or overloaded", "Retry later with a longer wait"],
      ["HTTP504GatewayTimeout", "The upstream service didn't respond in time", "Check whether the work finished, then retry"]
    )
  ],
  causes: [
    ol(
      "A temporary fault or an incident at the service.",
      "Planned maintenance or overload, which shows as 503.",
      "A slow query or a large payload, which can show as 504.",
      "A wrong endpoint URL or connector configuration, which can show as 502."
    )
  ],
  fixes: [
    ol(
      findTheCall,
      "Retry after a short wait. Transient failures are common.",
      "Check connector and service health dashboards, and vendor status pages, for active incidents or maintenance.",
      "For a 502, validate the endpoint URL and the connector's configuration.",
      "For a 504, check whether the service completed the work despite the timeout before you retry, so you don't create a duplicate. Then reduce the payload, optimise slow queries or split the work into smaller batches.",
      "Add a retry policy with exponential backoff, and increase the timeout where the tool supports it.",
      "If it keeps failing, note the time of the request and any correlation details, and contact support for that service."
    )
  ],
  prevention: [
    ul(
      "Defer noncritical work until the service is stable rather than retrying in a tight loop.",
      "Use circuit-breaker style controls so repeated failures stop calling the service for a while.",
      "Make actions that create records safe to retry, for example by checking for an existing record first."
    )
  ],
  faqs: [
    { question: "What does \"This tool is temporarily unavailable\" mean in Copilot Studio?", answer: "The service behind the tool returned a 5xx error or didn't respond. It's a service-side problem. Retry after a wait and check the service's health." },
    { question: "Should I retry a 504 Gateway Timeout straight away?", answer: "Check first whether the work finished. A 504 means the gateway gave up waiting, but the back-end service may still have completed the request." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [notAnsweringGuide, toolsGuide, mcpGuide],
  relatedErrors: ["http408requesttimeout-copilot-studio-tool-call-timed-out", "connectorrequestfailure-connector-returned-http-error-copilot-studio"],
  sources: [errorCodesDoc]
};

const quotaExceeded: ErrorPage = {
  ...base,
  slug: "quotaexceeded-copilot-studio-tool-call-quota",
  message: "QuotaExceeded. Error code: QuotaExceeded",
  title: "Fix QuotaExceeded in a Copilot Studio tool call",
  shortTitle: "QuotaExceeded: the tool's quota is used up",
  description: "Why a Copilot Studio agent's tool call fails with QuotaExceeded when a monthly, daily or concurrency quota runs out, and how to cut calls or raise the quota.",
  keywords: ["QuotaExceeded", "Copilot Studio QuotaExceeded", "Copilot Studio tool quota", "Copilot Studio daily quota exceeded", "Copilot Studio concurrency limit tool"],
  quickAnswer: "A monthly, daily or concurrency entitlement for the tool has run out. Unlike throttling, waiting a few seconds won't help. Check usage in admin analytics, cut unnecessary tool calls, combine several calls into one where you can, and review whether the licence or quota plan needs upgrading.",
  variants: ["QuotaExceeded"],
  meaning: [p("A quota is an allowance over a period, such as calls per day or per month, or a number of calls running at the same time. Once it's used up, calls fail until the period resets, the concurrent calls finish, or the quota is raised.")],
  causes: [
    ol(
      "More conversations or a new autonomous trigger pushed usage past the allowance.",
      "The agent calls a tool more often than it needs to, such as every turn instead of once.",
      "Several small calls are made where one larger call would do.",
      "The licence or plan has a lower quota than the workload needs."
    )
  ],
  fixes: [
    ol(
      "Check usage in admin analytics to see which quota ran out and when.",
      "Reduce unnecessary tool calls, for example by storing a result in a variable instead of calling the tool again.",
      "Consolidate operations where possible, such as one call that returns several items.",
      "Review the licence or quota plan and upgrade it if the workload genuinely needs more."
    )
  ],
  prevention: [ul("Watch usage trends before you add new channels or autonomous triggers.", "Write tool descriptions that stop the orchestrator calling a tool when it doesn't need to.")],
  faqs: [
    { question: "What's the difference between QuotaExceeded and HTTP429TooManyRequests?", answer: "A 429 is short-term throttling, so a retry after a wait usually works. QuotaExceeded means an allowance for a period or for concurrent calls is used up, so you need to reduce usage, wait for the reset or raise the quota." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [licensingGuide, { href: "/guides/copilot-studio-analytics-measure-agent", label: "Measure an agent with analytics" }],
  relatedErrors: ["http429toomanyrequests-copilot-studio-tool-call-throttled", "insufficientmcscredits-environment-does-not-have-sufficient-copilot-credits"],
  sources: [errorCodesDoc]
};

export const copilotStudioToolErrors: ErrorPage[] = [badRequest, unauthorized, msalUi, forbidden, notFound, requestTimeout, tooManyRequests, temporarilyUnavailable, quotaExceeded];
