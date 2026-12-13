import { learnDoc, note, ol, p, table, ul } from "../guides/types";
import type { ErrorPage } from "./types";

// Checked on 2026-12-13 against the Copilot Studio support articles in SupportArticles-docs
// (support/power-platform/copilot-studio): authoring/error-codes.md (ms.date 10/28/2026) for the knowledge search and
// model limit codes, knowledge/enterprise-data.md (Troubleshoot enterprise knowledge sources) for the real-time
// connector knowledge errors, and knowledge/sharepoint-no-response.md. The "no answer, no error" SharePoint symptoms
// already live in the copilot-studio-agent-not-answering guide, so these pages cover only errors with on-screen text
// and link to that guide for the silent cases. Codes that share one message and one fix are grouped on one page.

const base = { product: "Copilot Studio" as const, published: "2026-12-13", updated: "2026-12-13" };

const support = (page: string, label: string) => learnDoc(`troubleshoot/power-platform/copilot-studio/${page}`, label);
const errorCodesDoc = support("authoring/error-codes", "Resolve Microsoft Copilot Studio agent error codes");
const enterpriseDoc = support("knowledge/enterprise-data", "Troubleshoot enterprise knowledge sources");
const sharePointDoc = support("knowledge/sharepoint-no-response", "SharePoint knowledge sources don't return results");
const quotasDoc = learnDoc("microsoft-copilot-studio/requirements-quotas", "Quotas and limits in Copilot Studio");
const realTimeDoc = learnDoc("microsoft-copilot-studio/knowledge-real-time-connectors", "Add real-time knowledge with connectors");

const notAnswering = { href: "/guides/copilot-studio-agent-not-answering", label: "Why isn't my Copilot Studio agent answering?" };
const knowledgeGuide = { href: "/guides/copilot-studio-knowledge-sources", label: "Copilot Studio knowledge sources" };
const testGuide = { href: "/guides/copilot-studio-test-debug-agent", label: "Test and debug a Copilot Studio agent" };
const appInsightsGuide = { href: "/guides/copilot-studio-application-insights-monitoring", label: "Monitor an agent with Application Insights" };
const orchestrationGuide = { href: "/guides/copilot-studio-generative-orchestration", label: "Generative orchestration in Copilot Studio" };
const toolsGuide = { href: "/guides/copilot-studio-tools-connectors", label: "Give an agent tools and connectors" };
const flowGuide = { href: "/guides/copilot-studio-agent-call-power-automate-flow", label: "Let an agent run a flow" };
const variablesGuide = { href: "/guides/copilot-studio-variables-global-topic-scope", label: "Copilot Studio variables" };
const dataverseSearchGuide = { href: "/guides/power-apps-dataverse-search-canvas-app", label: "Dataverse search in Power Apps" };
const gatewayGuide = { href: "/guides/power-automate-on-premises-data-gateway", label: "Use an on-premises data gateway as a maker" };

const platformMessage = "This is a system issue on our side. Nothing you need to fix.";
const serviceMessage = "This isn't a configuration problem. The owning service needs to investigate.";
const retryAdvice = "Retry the same question after a few minutes. Start a new conversation in the test pane so you aren't reusing a failed turn.";
const statusAdvice = "If it keeps failing for more than an hour, check the Service health page in the Microsoft 365 admin center for Copilot Studio, SharePoint or Dataverse incidents, then open a support request with the conversation ID from the test pane.";

const sharePointSearchFailed: ErrorPage = {
  ...base,
  slug: "sharepointsearchfailed-copilot-studio-knowledge",
  message: `${platformMessage} Error details: Platform runtime - SharePointSearchFailed.`,
  title: "Fix SharePointSearchFailed, SharePoint500 and SharePoint503 in Copilot Studio",
  shortTitle: "SharePointSearchFailed: SharePoint knowledge search failed",
  description: "What SharePointSearchFailed, SharePoint500 and SharePoint503 mean when a Copilot Studio agent searches SharePoint knowledge, why Microsoft says there's nothing to fix, and what to check when it keeps happening.",
  keywords: ["SharePointSearchFailed", "SharePoint500 Copilot Studio", "SharePoint503 Copilot Studio", "Copilot Studio SharePoint knowledge error", "Platform runtime SharePointSearchFailed"],
  quickAnswer: "The agent tried to search a SharePoint knowledge source and the search failed on Microsoft's side. Microsoft's guidance for all three codes is the same: it isn't your configuration, so retry later and contact support if it continues. If the agent gives no error at all and just says it isn't sure, that's a different problem: permissions, indexing or file limits, covered in the agent-not-answering guide.",
  variants: [
    "Error details: Platform runtime - SharePointSearchFailed.",
    `${serviceMessage} Error details: SharePoint500.`,
    `${serviceMessage} Error details: SharePoint503.`
  ],
  meaning: [
    p("When a question needs SharePoint knowledge, the agent runs a Microsoft Search query as the signed-in user and summarizes the top results. These codes mean that search call didn't come back with results or an empty answer. It failed."),
    table(
      ["Code", "Microsoft's description"],
      ["SharePointSearchFailed", "A platform-side SharePoint search failure. Retry later, and contact support if it continues"],
      ["SharePoint500", "A service-side issue. Retry later, and contact support if it continues"],
      ["SharePoint503", "Temporary service unavailability. Retry later"]
    )
  ],
  causes: [
    ol(
      "A temporary fault in the Copilot Studio search runtime or in SharePoint Online.",
      "A SharePoint or Microsoft Search incident affecting your tenant.",
      "A burst of requests that the service rejected while under load. If you see SharePoint429 instead, that's throttling, which has its own page."
    )
  ],
  fixes: [
    ol(
      retryAdvice,
      "Ask the same question in Microsoft 365 Copilot Chat with the same account. If that fails too, the problem is SharePoint search itself, not your agent.",
      statusAdvice,
      "While you wait, keep users moving: edit the Fallback or On Error topic so it offers a link to the SharePoint site or a way to reach a person."
    ),
    note("Don't rebuild the knowledge source because of these codes. Removing and re-adding it doesn't help with a service-side failure, and you lose any filters and descriptions you set.")
  ],
  prevention: [
    ul(
      "Connect Application Insights so you can see how often these codes occur and whether they line up with a service incident.",
      "Give the On Error system topic a helpful message instead of the default, so a temporary failure doesn't leave users stuck."
    )
  ],
  faqs: [
    { question: "Is SharePointSearchFailed caused by permissions?", answer: "No. A user who can't open a file gets no results and no error, so the agent says it isn't sure. SharePointSearchFailed means the search call itself failed on the service side." },
    { question: "How long should I wait before contacting support?", answer: "Microsoft only says to retry later. If the same question fails for more than an hour and Microsoft 365 Copilot Chat also can't search the content, check Service health and open a support request." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [notAnswering, knowledgeGuide, appInsightsGuide],
  relatedErrors: ["sharepoint429-dataversefiles429-copilot-studio-knowledge-throttled", "bingsearchfailed-foundryiqsearchfailed-copilot-studio"],
  sources: [errorCodesDoc, sharePointDoc]
};

const sharePointThrottled: ErrorPage = {
  ...base,
  slug: "sharepoint429-dataversefiles429-copilot-studio-knowledge-throttled",
  message: "SharePoint is limiting requests right now. Try again later. Error details: SharePoint429.",
  title: "Fix SharePoint429 and DataverseFiles429: \"SharePoint is limiting requests right now\" in Copilot Studio",
  shortTitle: "SharePoint is limiting requests right now (SharePoint429)",
  description: "Why a Copilot Studio agent says \"SharePoint is limiting requests right now\" with SharePoint429 or DataverseFiles429, what throttling means here, and how to cut the number of knowledge searches the agent makes.",
  keywords: ["SharePoint429", "DataverseFiles429", "DataverseFileAttachment429", "SharePoint is limiting requests right now", "Copilot Studio SharePoint throttling"],
  quickAnswer: "The service that holds the agent's knowledge is throttling requests: it received too many in a short time and is asking callers to slow down. Microsoft's fix is to wait and retry. If it happens often, reduce how many searches each question triggers: fewer overlapping sources, clearer source descriptions, and a narrower SharePoint scope.",
  variants: [
    "SharePoint is limiting requests right now. Try again later. Error details: DataverseFiles429.",
    "DataverseFileAttachment429"
  ],
  meaning: [
    p("A 429 is a \"too many requests\" response. The services behind knowledge search limit how fast one tenant or app can call them. When the agent goes over that rate, the search is refused until the window resets."),
    p("Microsoft's error code reference lists DataverseFileAttachment429 with the on-screen text \"SharePoint is limiting requests right now\" and the detail DataverseFiles429. The fix is the same as for SharePoint429: wait and retry.")
  ],
  causes: [
    ol(
      "Many users asking questions at the same time, such as right after the agent is announced to a large team.",
      "Generative orchestration searching several knowledge sources for each question because their descriptions overlap.",
      "Other apps and flows in the tenant making heavy SharePoint calls at the same time.",
      "Load testing or a test set run sending many questions in a short period."
    )
  ],
  fixes: [
    ol(
      "Wait a minute and ask again. Throttling clears on its own once the request rate drops.",
      "Open the activity map for a typical question and count the knowledge searches. If one question searches several SharePoint sources, merge them or give each a specific description so the agent picks one.",
      "Point the source at the site, library or folder that actually holds the answers rather than a whole site collection.",
      "Spread out heavy runs. Schedule test set runs and bulk testing away from busy hours.",
      "If it continues at normal traffic, check Service health and open a support request."
    )
  ],
  prevention: [
    ul(
      "Keep knowledge sources few and well described, so each question searches only what it needs.",
      "Roll a new agent out to groups in stages instead of to everyone at once.",
      "Watch for these codes in Application Insights so you see a trend before users report it."
    )
  ],
  faqs: [
    { question: "Can I raise the SharePoint throttling limit for my agent?", answer: "Microsoft doesn't document a setting for it in Copilot Studio. The supported fix is to wait and retry, and to reduce the number of searches the agent makes." },
    { question: "Does SharePoint429 mean my agent is out of Copilot Credits?", answer: "No. Running out of capacity shows a different message about the agent being unavailable or a usage limit. SharePoint429 is the knowledge service throttling search calls." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [knowledgeGuide, orchestrationGuide, { href: "/guides/why-is-my-copilot-studio-agent-slow", label: "Why is my Copilot Studio agent slow?" }],
  relatedErrors: ["sharepointsearchfailed-copilot-studio-knowledge", "openairatelimitreached-usage-limit-reached-copilot-studio"],
  sources: [errorCodesDoc]
};

const bingSearchFailed: ErrorPage = {
  ...base,
  slug: "bingsearchfailed-foundryiqsearchfailed-copilot-studio",
  message: `${platformMessage} Error details: Platform runtime - BingSearchFailed.`,
  title: "Fix BingSearchFailed and FoundryIQSearchFailed in Copilot Studio",
  shortTitle: "BingSearchFailed: website knowledge search failed",
  description: "What BingSearchFailed and FoundryIQSearchFailed mean in a Copilot Studio agent, why they aren't caused by your settings, and how to keep the agent useful while the search service recovers.",
  keywords: ["BingSearchFailed", "FoundryIQSearchFailed", "Copilot Studio Bing search error", "Copilot Studio public website knowledge error", "Platform runtime BingSearchFailed"],
  quickAnswer: "The agent tried to search public website knowledge (or web search) through Bing, or a Foundry IQ knowledge source, and that search failed on Microsoft's side. Microsoft says there's nothing to fix in your agent: retry later and contact support if it continues. If instead you can't publish because of too many website sources, that's TooManyPublicSiteSearchSources.",
  variants: ["Error details: Platform runtime - FoundryIQSearchFailed."],
  meaning: [
    p("Public website sources and the **Use information from the Web** setting are searched through Bing. Foundry IQ knowledge sources are searched through Azure AI Foundry. When either search call fails inside the platform, the agent reports one of these codes instead of an answer."),
    p("Microsoft's error code reference gives the same resolution for both: a platform-side search failure, so retry later and contact support if it continues.")
  ],
  causes: [
    ol(
      "A temporary failure in the Bing or Foundry IQ search service, or in the Copilot Studio runtime calling it.",
      "A wider service incident affecting your region."
    )
  ],
  fixes: [
    ol(
      retryAdvice,
      "Check whether other questions that use the same source fail too. If only one site fails, confirm the site still loads in a browser and hasn't moved.",
      statusAdvice
    )
  ],
  prevention: [
    ul(
      "Don't let one public website be the only source for business-critical answers. Upload the key pages as files or add them to SharePoint as well.",
      "Give the On Error system topic a message that points users somewhere useful when search is down."
    )
  ],
  faqs: [
    { question: "Does BingSearchFailed mean my website was blocked?", answer: "Microsoft describes it as a platform-side Bing search failure, not a problem with your configuration. If a single site always fails while others work, check that the URL is still public and reachable." },
    { question: "Is BingSearchFailed the same as the Bing sources limit error?", answer: "No. TooManyPublicSiteSearchSources stops you publishing because a generative answers node has more than four website sources. BingSearchFailed happens at run time when a search fails." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [knowledgeGuide, notAnswering],
  relatedErrors: ["toomanypublicsitesearchsources-exceeded-limit-of-bing-sources-copilot-studio", "sharepointsearchfailed-copilot-studio-knowledge"],
  sources: [errorCodesDoc]
};

const dataverseSearchFailed: ErrorPage = {
  ...base,
  slug: "dataversesearchfailed-copilot-studio-dataverse-knowledge",
  message: `${platformMessage} Error details: Platform runtime - DataverseSearchFailed.`,
  title: "Fix DataverseSearchFailed in a Copilot Studio agent with Dataverse knowledge",
  shortTitle: "DataverseSearchFailed: Dataverse knowledge search failed",
  description: "Why a Copilot Studio agent shows DataverseSearchFailed when it searches Dataverse knowledge, even though the message says there's nothing to fix, and the three checks Microsoft recommends.",
  keywords: ["DataverseSearchFailed", "Copilot Studio Dataverse knowledge error", "Platform runtime DataverseSearchFailed", "Copilot Studio Dataverse search failed"],
  quickAnswer: "The message says it's a system issue, but Microsoft's resolution points at the connection: reauthenticate the Dataverse connection in the knowledge source settings, check that the user has a licence and permission to read the tables, and contact support only if it still fails after that.",
  variants: [],
  meaning: [
    p("When the agent answers from Dataverse tables, it searches them through Dataverse search using a connection. DataverseSearchFailed means that search failed. Although the on-screen text says there's nothing you need to fix, Microsoft lists user connection errors as a cause.")
  ],
  causes: [
    ol(
      "The Dataverse connection used by the knowledge source has expired or its credentials changed.",
      "The user asking the question doesn't have a licence or a security role that can read the table.",
      "Dataverse search is turned off in the environment, so the tables can't be searched.",
      "A platform-side failure in the search service."
    )
  ],
  fixes: [
    ol(
      "Open the agent's **Knowledge** page, select the Dataverse source and reauthenticate its connection.",
      "Check that the user has a licence that covers the agent and a security role with read access to the tables in the source.",
      "Ask an admin to confirm Dataverse search is on for the environment in the Power Platform admin center, under the environment's **Settings** > **Product** > **Features**.",
      "Test again in a new conversation. If it still fails after reauthenticating, open a support request with the conversation ID."
    )
  ],
  prevention: [
    ul(
      "Use a connection owned by a service account or the agent's sign-in, not a maker who might leave.",
      "Keep the tables in the source to the ones the agent needs to answer from."
    )
  ],
  faqs: [
    { question: "The message says nothing needs fixing. Why should I reauthenticate?", answer: "Microsoft's resolution for DataverseSearchFailed starts with reauthenticating the Dataverse connection, because user connection errors are a known cause. Only if that doesn't work is it treated as a support case." },
    { question: "Does Dataverse knowledge need Dataverse search turned on?", answer: "Yes. Dataverse knowledge, and SharePoint lists used as knowledge, rely on Dataverse search in the environment." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [knowledgeGuide, dataverseSearchGuide, notAnswering],
  relatedErrors: ["dataversestructured401-copilot-studio-dataverse-knowledge", "dataversestructured429-500-503-copilot-studio"],
  sources: [errorCodesDoc, quotasDoc]
};

const dataverseStructured401: ErrorPage = {
  ...base,
  slug: "dataversestructured401-copilot-studio-dataverse-knowledge",
  message: "Search ran into an authentication issue. This usually resolves on its own. Nothing to fix on your side. Error details: Dataverse401.",
  title: "Fix DataverseStructured401: \"Search ran into an authentication issue\" in Copilot Studio",
  shortTitle: "DataverseStructured401: search ran into an authentication issue",
  description: "What \"Search ran into an authentication issue\" with Dataverse401 means in a Copilot Studio agent, and how to fix the permissions and environment mismatch behind it when it doesn't clear on its own.",
  keywords: ["DataverseStructured401", "Dataverse401", "Search ran into an authentication issue", "Copilot Studio Dataverse 401", "Copilot Studio Dataverse knowledge permissions"],
  quickAnswer: "Dataverse refused the agent's knowledge search because the identity making it isn't authorized. If it doesn't clear on a retry, Microsoft's fix is to grant the agent's identity the Dataverse permissions it needs, confirm the knowledge source is in the same environment as the agent, then try again.",
  variants: ["DataverseStructured401", "Error details: Dataverse401."],
  meaning: [
    p("A 401 is \"unauthorized\": the request had no valid identity, or that identity isn't allowed to call the service. Here it comes from the Dataverse search behind a Dataverse knowledge source. The on-screen text says it usually resolves on its own, but Microsoft notes it can also mean missing permissions for the agent's identity or the user's account.")
  ],
  causes: [
    ol(
      "The agent's identity or the user's account lacks the Dataverse permissions needed to search the tables.",
      "The knowledge source points at a different environment from the one the agent runs in, for example after the agent was imported into another environment.",
      "A short-lived token problem that clears on retry."
    )
  ],
  fixes: [
    ol(
      "Retry once in a new conversation. If it works, it was a transient token issue.",
      "Grant the required Dataverse permissions to the agent's identity, and check the user has a security role that can read the tables.",
      "Open the knowledge source and confirm its environment matches the agent's environment. After moving an agent between environments, re-add Dataverse sources that still point at the old one.",
      "Retry after the permission change. Role changes can take a few minutes to apply."
    )
  ],
  prevention: [
    ul(
      "Move agents between environments in solutions, and check every Dataverse knowledge source after each import.",
      "Grant table access through a security role you also use for the app that owns the data, so the agent and the app stay in step."
    )
  ],
  faqs: [
    { question: "The message says nothing to fix. When should I act?", answer: "If the error comes back after a retry, act. Microsoft lists missing permissions for the agent's identity or user account, and a knowledge source in a different environment, as causes." },
    { question: "Is Dataverse401 the same as a tool call 401?", answer: "No. HTTP401Unauthorized comes from a tool or connector the agent calls. Dataverse401 comes from searching a Dataverse knowledge source." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [knowledgeGuide, { href: "/guides/copilot-studio-agent-alm-solutions", label: "Copilot Studio agent ALM with solutions" }],
  relatedErrors: ["dataversesearchfailed-copilot-studio-dataverse-knowledge", "dataversestructured429-500-503-copilot-studio", "http401unauthorized-invalidauthenticationtoken-copilot-studio-tool-call"],
  sources: [errorCodesDoc, enterpriseDoc]
};

const dataverseStructuredService: ErrorPage = {
  ...base,
  slug: "dataversestructured429-500-503-copilot-studio",
  message: "Dataverse is limiting requests right now. Try again later. Error details: Dataverse429.",
  title: "Fix DataverseStructured429, 500 and 503 in Copilot Studio Dataverse knowledge",
  shortTitle: "Dataverse is limiting requests right now (Dataverse429, 500, 503)",
  description: "What \"Dataverse is limiting requests right now\" and the Dataverse500 and Dataverse503 errors mean when a Copilot Studio agent searches Dataverse knowledge, and how to cut the load that causes throttling.",
  keywords: ["DataverseStructured429", "DataverseStructured500", "DataverseStructured503", "Dataverse is limiting requests right now", "Dataverse429 Copilot Studio"],
  quickAnswer: "Dataverse429 means Dataverse throttled the agent's knowledge searches: retry with a growing delay, make the knowledge source smaller and spread heavy load out. Dataverse500 and Dataverse503 are service-side failures: retry later, and contact support if a 500 keeps happening.",
  variants: [
    `${serviceMessage} Error details: Dataverse500.`,
    `${serviceMessage} Error details: Dataverse503.`
  ],
  meaning: [
    table(
      ["Code", "On screen", "What to do"],
      ["DataverseStructured429", "Dataverse is limiting requests right now. Try again later.", "Throttled or timed out. Retry with exponential backoff, reduce the source size, spread load"],
      ["DataverseStructured500", "This isn't a configuration problem.", "Service-side issue. Retry later, contact support if it continues"],
      ["DataverseStructured503", "This isn't a configuration problem.", "Temporarily unavailable. Retry later"]
    )
  ],
  causes: [
    ol(
      "Many questions hitting the same Dataverse knowledge source at once.",
      "A large source, with many tables or wide tables, that makes each search expensive.",
      "Other heavy Dataverse work in the environment at the same time, such as bulk imports or many flows.",
      "A temporary Dataverse service fault (500 or 503)."
    )
  ],
  fixes: [
    ol(
      "Wait and ask again. For a 429, each retry should wait longer than the last.",
      "Trim the knowledge source to the tables and columns the agent needs to answer from.",
      "Move bulk imports and heavy flows in the same environment away from the hours the agent is busiest.",
      "For a 500 that repeats, check Service health and open a support request with the conversation ID."
    )
  ],
  prevention: [
    ul(
      "Keep Dataverse knowledge sources focused. A small source is quicker to search and less likely to be throttled.",
      "If an agent flow or tool also reads Dataverse, return only the columns you need."
    )
  ],
  faqs: [
    { question: "Are DataverseStructured429 errors caused by my flows?", answer: "They can be. Dataverse limits apply across the environment, so heavy flow or import activity can make the agent's searches more likely to be throttled." },
    { question: "Is Dataverse500 something I can fix?", answer: "Microsoft describes it as a service-side issue for the owning service to investigate. Retry later and contact support if it continues." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [knowledgeGuide, { href: "/guides/copilot-studio-guides-by-task", label: "Copilot Studio guides by task" }],
  relatedErrors: ["dataversesearchfailed-copilot-studio-dataverse-knowledge", "dataversestructured401-copilot-studio-dataverse-knowledge"],
  sources: [errorCodesDoc]
};

const contextTokenLimit: ErrorPage = {
  ...base,
  slug: "contexttokenlimitexceeded-copilot-studio-maximum-context-length",
  message: "The request exceeds the model's maximum context length. Please reduce the number of messages or functions and try again.",
  title: "Fix ContextTokenLimitExceeded: \"The request exceeds the model's maximum context length\" in Copilot Studio",
  shortTitle: "ContextTokenLimitExceeded: request exceeds maximum context length",
  description: "Why a Copilot Studio agent fails with ContextTokenLimitExceeded, what fills the model's context (instructions, history, tool descriptions and results), and how to shrink each part.",
  keywords: ["ContextTokenLimitExceeded", "exceeds the model's maximum context length", "Copilot Studio context length", "Copilot Studio too many tools", "Copilot Studio token limit"],
  quickAnswer: "Everything the agent sends the model in one request didn't fit: the instructions, the conversation so far, the descriptions of every tool and topic it can use, and the results from knowledge and tools. Shorten the instructions, give the agent fewer tools, topics and sources, make tools and flows return only the fields you need, and start a new conversation if the current one is long.",
  variants: ["ContextTokenLimitExceeded"],
  meaning: [
    p("A model can only read a fixed amount of text per request, measured in tokens. With generative orchestration, each request includes:"),
    ul(
      "The agent's instructions.",
      "The conversation history.",
      "The name and description of every tool, topic, child agent and knowledge source it can choose from.",
      "Results returned by knowledge searches, tools and agent flows in this turn."
    ),
    p("When the total goes over the limit, the request is refused with this error.")
  ],
  causes: [
    ol(
      "A tool or agent flow returns a large payload, such as a whole record set or a full JSON response, when the agent needs a few fields.",
      "The agent has a long list of tools, topics and sources. Copilot Studio allows up to 128 tools, but Microsoft advises keeping to around 25 to 30 for good results.",
      "Very long instructions, often pasted policy text that belongs in a knowledge source.",
      "A long conversation that has built up a lot of history."
    )
  ],
  fixes: [
    ol(
      "Open the activity map for the failing turn and look at the outputs of each tool and flow. The biggest output is usually the cause.",
      "Change the tool or agent flow to return only the fields the agent needs. In a flow, use Select to keep just those columns before the Respond to the agent action.",
      "Shorten the agent instructions. Move reference material into a knowledge source.",
      "Remove or disable tools, topics and knowledge sources the agent doesn't use, or split the work across child agents that each have a smaller set.",
      "Start a new conversation and try again. If it works, the history was the problem."
    )
  ],
  prevention: [
    ul(
      "Design every tool output for the model: short, named fields, not raw API responses.",
      "Review the agent's tool and topic count before each release, and split into child agents as it grows."
    )
  ],
  faqs: [
    { question: "What's the difference between ContextTokenLimitExceeded and TooMuchDataToHandle?", answer: "Both mean the request to the model was too big. ContextTokenLimitExceeded names the model's context length. TooMuchDataToHandle points at the amount of data returned by actions. The fixes overlap: return less data, use fewer tools, shorten the conversation." },
    { question: "Can I raise the context limit?", answer: "No. The limit belongs to the model. Reduce what goes into each request instead." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [orchestrationGuide, toolsGuide, { href: "/guides/copilot-studio-child-and-connected-agents", label: "Child and connected agents" }],
  relatedErrors: ["toomuchdatatohandle-copilot-studio", "openaimaxtokenlengthexceeded-copilot-studio-response-too-large", "conversationstatetoolarge-copilot-studio"],
  sources: [errorCodesDoc, quotasDoc]
};

const tooMuchData: ErrorPage = {
  ...base,
  slug: "toomuchdatatohandle-copilot-studio",
  message: "The request is resulting in too much data to handle, please evaluate the amount of data being returned by your actions.",
  title: "Fix TooMuchDataToHandle: \"too much data to handle\" in a Copilot Studio agent",
  shortTitle: "TooMuchDataToHandle: too much data from actions",
  description: "Why a Copilot Studio agent fails with TooMuchDataToHandle after a tool, connector or agent flow runs, and how to cut the data the action returns to what the agent needs.",
  keywords: ["TooMuchDataToHandle", "too much data to handle Copilot Studio", "Copilot Studio action returns too much data", "Copilot Studio flow output too large"],
  quickAnswer: "The request sent to the model was bigger than the maximum allowed size, and the usual cause is a tool, connector or agent flow returning far more data than the agent needs. Find the action in the activity map and change it to return only the necessary fields and rows.",
  variants: ["TooMuchDataToHandle"],
  meaning: [
    p("Each request to the model includes the user's message, the outputs from actions that already ran, the tools that were called and the conversation history. TooMuchDataToHandle means that request went over the maximum size. Microsoft's resolution focuses on the data your actions return.")
  ],
  causes: [
    ol(
      "A connector action such as \"Get items\" or \"List rows\" returning every column and hundreds of rows.",
      "An agent flow passing a whole JSON response or file content back to the agent.",
      "Several large tool outputs in the same turn adding up.",
      "A long conversation history on top of large outputs."
    )
  ],
  fixes: [
    ol(
      "Reproduce it in the test pane and check each tool's output in the activity map.",
      "In connector actions, set Top Count, a filter query and select columns so only the rows and fields needed come back.",
      "In agent flows, shape the data with Select or Compose before returning it, and return text summaries rather than raw arrays where you can.",
      "If the user asked a broad question, add a Question node or instruction that narrows it first, such as asking for a date range."
    )
  ],
  prevention: [
    ul(
      "Treat tool outputs as part of a prompt: small, named and relevant.",
      "Test each tool with the largest realistic result before publishing."
    )
  ],
  faqs: [
    { question: "Does TooMuchDataToHandle mean my flow failed?", answer: "Not necessarily. The flow can succeed and still return more data than the agent can send to the model. Reduce what the flow returns." },
    { question: "How is this different from AsyncResponsePayloadTooLarge?", answer: "AsyncResponsePayloadTooLarge is about a connector's output. TooMuchDataToHandle is about the total request to the model being too large. Cutting action output fixes both." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [flowGuide, toolsGuide],
  relatedErrors: ["contexttokenlimitexceeded-copilot-studio-maximum-context-length", "openaimaxtokenlengthexceeded-copilot-studio-response-too-large"],
  sources: [errorCodesDoc]
};

const maxTokenLength: ErrorPage = {
  ...base,
  slug: "openaimaxtokenlengthexceeded-copilot-studio-response-too-large",
  message: "The request is resulting in a response that is too large to handle, please try re-phrasing the question to be more precise.",
  title: "Fix OpenAIMaxTokenLengthExceeded: \"a response that is too large to handle\" in Copilot Studio",
  shortTitle: "OpenAIMaxTokenLengthExceeded: response too large",
  description: "Why a Copilot Studio agent says the request is resulting in a response that is too large to handle, why it isn't only an OpenAI problem, and how to get answers that fit.",
  keywords: ["OpenAIMaxTokenLengthExceeded", "response that is too large to handle", "Copilot Studio response too large", "Copilot Studio max token length"],
  quickAnswer: "The model would have had to write more than its maximum response length. Despite the name, it can happen with any model. Ask a more specific question or for less content at once, and if the agent has a lot of tools, topics and sources, reduce them, because the model's output when it picks tools and sources counts toward the limit too.",
  variants: ["OpenAIMaxTokenLengthExceeded"],
  meaning: [
    p("This is the output side of the model's limits. ContextTokenLimitExceeded is about what goes into the model. OpenAIMaxTokenLengthExceeded is about how much it has to write back, including the plan it produces when choosing which tools and sources to use.")
  ],
  causes: [
    ol(
      "A request for a very long answer, such as \"list every policy\" or \"write a full report\".",
      "Instructions that ask for long, rigid formatting on every answer.",
      "An agent with so many tools, topics and sources that the planning step itself is long."
    )
  ],
  fixes: [
    ol(
      "Ask for less in one turn: one section, one item or a summary first.",
      "Remove instructions that force long answers, and ask for short answers with an offer to say more.",
      "Reduce the number of tools, topics and knowledge sources the agent can choose from, or split them across child agents.",
      "For long documents, use a flow or prompt that writes the output to a file and returns a link."
    )
  ],
  prevention: [
    ul(
      "Write instructions that favour short answers by default.",
      "Add a test set question that asks for something large, so you catch this before users do."
    )
  ],
  faqs: [
    { question: "Does OpenAIMaxTokenLengthExceeded mean I'm using an OpenAI model?", answer: "No. Microsoft notes the error can occur with any model, not only OpenAI models." },
    { question: "Will retrying the same question help?", answer: "Rarely. The same question tends to need the same long answer. Rephrase it to ask for less." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [orchestrationGuide, { href: "/guides/copilot-studio-agent-evaluation-test-sets", label: "Test an agent with test sets" }],
  relatedErrors: ["contexttokenlimitexceeded-copilot-studio-maximum-context-length", "toomuchdatatohandle-copilot-studio"],
  sources: [errorCodesDoc, quotasDoc]
};

const conversationState: ErrorPage = {
  ...base,
  slug: "conversationstatetoolarge-copilot-studio",
  message: "Conversation state size exceeds the maximum allowed limit.",
  title: "Fix ConversationStateTooLarge in a Copilot Studio agent",
  shortTitle: "ConversationStateTooLarge: conversation state too big",
  description: "Why a Copilot Studio conversation fails with \"Conversation state size exceeds the maximum allowed limit\", which variables cause it, and how to keep large data out of conversation state.",
  keywords: ["ConversationStateTooLarge", "Conversation state size exceeds the maximum allowed limit", "Copilot Studio variables too large", "Copilot Studio conversation state"],
  quickAnswer: "The conversation is holding too much data in its variables. Store less: clear variables you no longer need by setting them to blank, don't keep large JSON objects, tables or long text in global variables, and fetch big data from a flow or Dataverse when you need it instead of carrying it through the conversation.",
  variants: ["ConversationStateTooLarge"],
  meaning: [
    p("Copilot Studio keeps every variable's value for the life of the conversation, or of the topic for topic variables. That saved data is the conversation state, and it has a maximum size. When variables grow past it, the conversation fails with this error.")
  ],
  causes: [
    ol(
      "A global variable holding a whole table or JSON response from a flow or connector.",
      "Long text, such as a document's content, stored in a variable.",
      "A loop that keeps appending to a variable.",
      "Long, complex conversations that collect many large variables across topics."
    )
  ],
  fixes: [
    ol(
      "Find the large variables: open the variables panel in the test pane while you reproduce the conversation.",
      "Set variables to blank once you've used them, especially after a flow returns a large result.",
      "Make variables topic-scoped unless another topic really needs the value.",
      "Return only the fields you need from flows and tools, and keep IDs rather than whole records.",
      "Split very long processes into smaller topics, and save progress to Dataverse or another store with a flow."
    )
  ],
  prevention: [
    ul(
      "Use global variables only for data that has to persist across topics.",
      "Never store full API responses, arrays of records or file content in conversation variables."
    )
  ],
  faqs: [
    { question: "Does ConversationStateTooLarge clear if I start over?", answer: "A new conversation starts with empty state, so it will work until the variables grow again. Fix the variables that hold the large data." },
    { question: "Where should I keep large data instead?", answer: "In Dataverse, SharePoint or another store, read and written by an agent flow when the conversation needs it." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [variablesGuide, flowGuide],
  relatedErrors: ["contexttokenlimitexceeded-copilot-studio-maximum-context-length", "toomuchdatatohandle-copilot-studio"],
  sources: [errorCodesDoc, quotasDoc]
};

const connectionGone: ErrorPage = {
  ...base,
  slug: "copilot-studio-knowledge-configured-connection-no-longer-present",
  message: "The configured connection is no longer present.",
  title: "Fix \"The configured connection is no longer present\" for Copilot Studio enterprise knowledge",
  shortTitle: "Knowledge connection is no longer present or not valid",
  description: "Fix the connection errors Copilot Studio shows when you add or edit a real-time knowledge source such as Salesforce, ServiceNow, Zendesk or Azure SQL: connection not present, no longer active, credentials not valid, or access forbidden.",
  keywords: ["The configured connection is no longer present", "The configured connection is no longer active", "Credentials are missing or not valid for the connection", "Access to the requested resource is forbidden Copilot Studio", "Copilot Studio knowledge connection error"],
  quickAnswer: "The knowledge source's connection was deleted, lost its configuration, or its credentials stopped working, or the account doesn't have access to the data. Reconnect or recreate the connection from the agent's Knowledge page, sign in again with an account that can read the data, and check that account's roles in the source system.",
  variants: [
    "The configured connection is no longer active.",
    "Credentials are missing or not valid for the connection.",
    "Access to the requested resource is forbidden."
  ],
  meaning: [
    p("Real-time knowledge sources, such as Salesforce, ServiceNow Knowledge, Zendesk and Azure SQL, query the source system through a connector connection. Microsoft lists these design-time errors, which appear when you add or edit the source, add tables or preview data:"),
    table(
      ["Message", "Likely issue", "Fix"],
      ["The configured connection is no longer present.", "The connection was removed in the maker portal", "Check the connection for every knowledge source and reconfigure where needed"],
      ["The configured connection is no longer active.", "The connection's configuration was lost or isn't valid", "Reconfigure the connection and try again"],
      ["Credentials are missing or not valid for the connection.", "The credentials changed or expired", "Reconnect on the Knowledge page or in the maker portal"],
      ["Access to the requested resource is forbidden.", "The account lacks permission in the source system", "Assign the right roles, or ask the source system's admin for access"]
    )
  ],
  causes: [
    ol(
      "Someone deleted the connection under Connections in Power Apps or Power Automate, often while tidying up.",
      "The account's password changed, or its token expired or was revoked.",
      "The agent was moved to another environment where the connection doesn't exist.",
      "The account can sign in but doesn't have a role that can read the tables or articles."
    )
  ],
  fixes: [
    ol(
      "Open the agent's **Knowledge** page and select the source. Reconnect it, or pick or create a working connection.",
      "Sign in with an account that has read access in the source system. Test that account directly in Salesforce, ServiceNow, Zendesk or SQL first.",
      "For a forbidden error, ask the source system's admin to grant the role or permission set the data needs.",
      "If the agent came from another environment, create the connection there and point the source at it."
    )
  ],
  prevention: [
    ul(
      "Use a dedicated service account for shared knowledge connections, with a password policy your team manages.",
      "Use connection references in solutions so each environment's connection is set at import.",
      "Tell admins which connections agents depend on before they clean up connections."
    )
  ],
  faqs: [
    { question: "Which knowledge sources can show these errors?", answer: "Enterprise data knowledge sources that use real-time knowledge connectors, such as Salesforce, ServiceNow Knowledge, Zendesk and Azure SQL." },
    { question: "Do I need to delete and re-add the knowledge source?", answer: "Usually not. Reconnecting or reselecting a working connection on the Knowledge page is enough. Re-add it only if the source can't be edited." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [knowledgeGuide, { href: "/guides/copilot-studio-agent-alm-solutions", label: "Copilot Studio agent ALM with solutions" }],
  relatedErrors: ["copilot-studio-knowledge-no-tables-found", "copilot-studio-knowledge-unable-to-connect-firewall-bad-gateway", "copilot-studio-servicenow-knowledge-hibernation-mode"],
  sources: [enterpriseDoc, realTimeDoc]
};

const serviceNowHibernation: ErrorPage = {
  ...base,
  slug: "copilot-studio-servicenow-knowledge-hibernation-mode",
  message: "We can't connect to your ServiceNow instance because it's currently in hibernation mode.",
  title: "Fix \"We can't connect to your ServiceNow instance because it's currently in hibernation mode\" in Copilot Studio",
  shortTitle: "ServiceNow instance is in hibernation mode",
  description: "Why Copilot Studio can't connect to a ServiceNow knowledge source because the instance is hibernating, and how to wake it and keep it awake for testing.",
  keywords: ["ServiceNow hibernation mode Copilot Studio", "We can't connect to your ServiceNow instance", "Copilot Studio ServiceNow knowledge error", "ServiceNow developer instance hibernating"],
  quickAnswer: "The ServiceNow instance is asleep. Sign in to the instance directly in a browser to wake it, wait until it's fully up, then try adding or editing the knowledge source again.",
  variants: [],
  meaning: [
    p("ServiceNow puts some instances, typically personal developer instances, into hibernation when they haven't been used for a while. A hibernating instance doesn't answer API calls, so Copilot Studio can't list its tables or query it.")
  ],
  causes: [
    ol(
      "The agent points at a ServiceNow developer or test instance that went idle.",
      "Nobody signed in to the instance recently, so ServiceNow hibernated it."
    )
  ],
  fixes: [
    ol(
      "Open the instance URL in a browser and sign in. Follow any prompt to wake the instance.",
      "Wait until the instance's normal home page loads.",
      "Go back to the agent's **Knowledge** page and retry the step that failed."
    )
  ],
  prevention: [
    ul(
      "Point production agents at a production ServiceNow instance, which doesn't hibernate the way developer instances can.",
      "When you demo with a developer instance, sign in to it shortly beforehand."
    )
  ],
  faqs: [
    { question: "Will the agent wake the ServiceNow instance itself?", answer: "No. Microsoft's mitigation is to sign in to the ServiceNow instance directly, then try again." },
    { question: "Why do I need Your connections for ServiceNow Knowledge articles?", answer: "Knowledge Article is one of the tables Microsoft excludes from the structured table list because it holds unstructured text. Use the Your connections option to add it as unstructured knowledge." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [knowledgeGuide],
  relatedErrors: ["copilot-studio-knowledge-configured-connection-no-longer-present", "copilot-studio-knowledge-no-tables-found"],
  sources: [enterpriseDoc, realTimeDoc]
};

const noTables: ErrorPage = {
  ...base,
  slug: "copilot-studio-knowledge-no-tables-found",
  message: "We couldn't find any tables for the given connection.",
  title: "Fix \"We couldn't find any tables for the given connection\" in Copilot Studio knowledge",
  shortTitle: "We couldn't find any tables for the given connection",
  description: "Why Copilot Studio finds no tables when you add a Salesforce, ServiceNow, Zendesk or SQL knowledge source, what makes a table queryable, and which tables need the Your connections option instead.",
  keywords: ["We couldn't find any tables for the given connection", "Copilot Studio no tables found knowledge", "Copilot Studio queryable tables", "Copilot Studio Salesforce knowledge article table", "Copilot Studio Your connections unstructured"],
  quickAnswer: "The connection works but Copilot Studio didn't find any queryable tables through it. Check the account can see tables in the source system, and if you're after knowledge articles, add them with the Your connections option, because article tables are excluded from the structured table list.",
  variants: [],
  meaning: [
    p("For structured real-time knowledge, Copilot Studio lists the tables you can query through the connection. A queryable table holds structured data that can be included in search queries. Some tables are left out on purpose because they hold unstructured text."),
    table(
      ["Source", "Tables that need the Your connections option"],
      ["ServiceNow", "Knowledge Article"],
      ["Zendesk", "Articles"],
      ["Salesforce", "Knowledge Article, Knowledge Article Version"]
    ),
    p("In Salesforce, the table's Queryable property decides whether it can be queried, and Article Version History, Article View Statistics, Article Vote Statistics and Account Change Event can't be.")
  ],
  causes: [
    ol(
      "You expected to add knowledge articles, which only appear through the Your connections (unstructured) option.",
      "The connection's account can sign in but has no access to any queryable tables.",
      "The database or instance has no tables the connector can query."
    )
  ],
  fixes: [
    ol(
      "If you want articles, cancel and add the source again with **Your connections**, which adds unstructured data.",
      "Sign in to the source system as the connection's account and confirm it can see the tables you need.",
      "Grant the account read access to those tables, then retry."
    )
  ],
  prevention: [
    ul("Decide up front whether the agent needs records (structured) or articles (unstructured), because they're added in different ways.")
  ],
  faqs: [
    { question: "What is a queryable table in Copilot Studio?", answer: "A table that can be queried to retrieve data, holding structured data that can be used in search queries and data retrieval." },
    { question: "How do I add Salesforce knowledge articles to an agent?", answer: "Use the Your connections option, which adds them as unstructured data. Knowledge Article and Knowledge Article Version are excluded from the structured table list." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [knowledgeGuide],
  relatedErrors: ["copilot-studio-knowledge-configured-connection-no-longer-present", "copilot-studio-servicenow-knowledge-hibernation-mode"],
  sources: [enterpriseDoc, learnDoc("microsoft-copilot-studio/knowledge-unstructured-data", "Unstructured data as a knowledge source")]
};

const firewallGateway: ErrorPage = {
  ...base,
  slug: "copilot-studio-knowledge-unable-to-connect-firewall-bad-gateway",
  message: "Unable to establish connection to the knowledge source.",
  title: "Fix \"Unable to establish connection to the knowledge source\" in Copilot Studio",
  shortTitle: "Unable to connect to the knowledge source (firewall or gateway)",
  description: "Why Copilot Studio can't reach an enterprise knowledge source such as Azure SQL, with the bad gateway and firewall errors, and how to check the instance, gateway and public network access settings.",
  keywords: ["Unable to establish connection to the knowledge source", "Unable to connect to the knowledge source due to firewall issues", "Copilot Studio knowledge bad gateway", "Copilot Studio Azure SQL knowledge firewall", "Copilot Studio Deny Public Network Access"],
  quickAnswer: "Copilot Studio can't reach the system behind the knowledge source over the network. Check the instance is running, that the data gateway (if you use one) is online and set up for it, that Deny Public Network Access isn't blocking access you need, and that firewall rules allow the connection.",
  variants: ["Unable to connect to the knowledge source due to firewall issues."],
  meaning: [
    table(
      ["Message", "Microsoft's error name", "Likely issue"],
      ["Unable to establish connection to the knowledge source.", "Bad gateway", "The instance isn't reachable, or the gateway or Deny Public Network Access settings are wrong"],
      ["Unable to connect to the knowledge source due to firewall issues.", "Connection firewall", "Firewall rules block the connection"]
    )
  ],
  causes: [
    ol(
      "The database or instance is stopped, paused or under maintenance.",
      "The on-premises data gateway is offline, or not configured for this data source.",
      "Deny Public Network Access is on for the instance while the connection needs public access.",
      "The server's firewall doesn't allow connections from the service."
    )
  ],
  fixes: [
    ol(
      "Confirm the instance is running and reachable, and that there's no maintenance or network incident.",
      "If you use a gateway, check it's online and that the data source is set up on it with working credentials.",
      "In the instance's security or networking settings, check **Deny Public Network Access**. If public access is required, allow it, or route the connection through a gateway or private networking your admins support.",
      "Add firewall rules that allow the connection, following your organization's network policy.",
      "Retry the step on the agent's **Knowledge** page."
    )
  ],
  prevention: [
    ul(
      "Agree the network path with your database and network admins before you build the agent.",
      "Monitor the gateway and keep it updated, because an offline gateway breaks every source that uses it."
    )
  ],
  faqs: [
    { question: "Does an Azure SQL knowledge source need public network access?", answer: "Not always, but if Deny Public Network Access is on, the connection must reach the server another way your admins support, such as a gateway. Microsoft lists that setting as a cause of the bad gateway error." },
    { question: "Is this the same as the HTTP 502 tool error?", answer: "No. This message appears when you add or edit an enterprise knowledge source. A 502 from a tool call at run time is covered on the tool temporarily unavailable page." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [knowledgeGuide, gatewayGuide],
  relatedErrors: ["copilot-studio-knowledge-configured-connection-no-longer-present", "copilot-studio-tool-temporarily-unavailable-http500-502-503-504"],
  sources: [enterpriseDoc, realTimeDoc]
};

export const copilotStudioKnowledgeErrors: ErrorPage[] = [
  sharePointSearchFailed,
  sharePointThrottled,
  bingSearchFailed,
  dataverseSearchFailed,
  dataverseStructured401,
  dataverseStructuredService,
  contextTokenLimit,
  tooMuchData,
  maxTokenLength,
  conversationState,
  connectionGone,
  serviceNowHibernation,
  noTables,
  firewallGateway
];
