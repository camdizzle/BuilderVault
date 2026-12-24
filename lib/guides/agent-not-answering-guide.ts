import { code, learnDoc, note, ol, p, section, table, ul, type Guide } from "./types";

// Checked on 2026-12-10 against the Copilot Studio support articles "SharePoint knowledge sources don't return results",
// "Resolve responsible AI content filter errors", "Generative AI isn't available error message", "Copilot Studio usage
// limit and agent unavailable errors" and "Agent doesn't respond in the Test your agent panel" (SupportArticles-docs
// support/power-platform/copilot-studio), plus "Knowledge sources summary", "Knowledge source settings", "Key concepts:
// publish and deploy your agent" and "Connect and configure an agent for Teams and Microsoft Copilot" on Microsoft Learn.
// Deliberately a symptom-first hub: the detail lives in the knowledge sources, generative answers node, generative
// orchestration and test/debug guides, which this one links to rather than repeats.

const published = "2026-12-10";
const updated = "2026-12-24";
const mcs = (page: string, label: string) => learnDoc(`microsoft-copilot-studio/${page}`, label);
const support = (page: string, label: string) => learnDoc(`troubleshoot/power-platform/copilot-studio/${page}`, label);

export const agentNotAnsweringGuide: Guide = {
  slug: "copilot-studio-agent-not-answering",
  title: "Why isn't my Copilot Studio agent answering? Fix \"I'm not sure\" and ignored knowledge",
  shortTitle: "Copilot Studio agent not answering",
  description: "Troubleshoot a Copilot Studio agent that says \"I'm not sure how to help with that\", ignores its knowledge sources, answers from the web instead, picks the wrong topic, works in the test pane but not in Teams, or doesn't respond at all.",
  eyebrow: "Copilot Studio how-to",
  keywords: [
    "Copilot Studio agent not answering",
    "Copilot Studio I'm not sure how to help with that",
    "Copilot Studio agent ignores knowledge",
    "Copilot Studio agent wrong topic",
    "Copilot Studio works in test pane not in Teams",
    "Copilot Studio SharePoint knowledge no answer",
    "Copilot Studio agent not responding"
  ],
  published,
  updated,
  quickAnswer: "First find which kind of failure it is. If the agent works in the test pane but not in Teams or on your site, publish it and type \"start over\" in the chat, because running conversations keep the old version. If it says \"I'm not sure how to help with that\", its knowledge search found nothing it could use: usually the content isn't indexed yet, the user can't open the file, the file is encrypted, a filter or Search only selected sources excludes it, or content moderation blocked the answer without saying so. If it picks the wrong topic, the topic descriptions (or trigger phrases, in classic orchestration) overlap. If it shows an error code, look the code up. Then use the activity map to confirm the cause before you change anything.",
  sections: [
    section(
      "triage",
      "Start here: match the symptom",
      table(
        ["What you see", "Most likely cause", "Go to"],
        ["Works in the test pane, wrong or old answers in Teams or on the website", "The change isn't published, or the conversation is still on the old version", "[Test pane works, channel doesn't](/guides/copilot-studio-agent-not-answering#channel)"],
        ["\"I'm not sure how to help with that. Can you try rephrasing?\"", "Knowledge search returned nothing usable, or the answer was blocked", "[The agent says it's not sure](/guides/copilot-studio-agent-not-answering#not-sure)"],
        ["Answers from the internet or general knowledge, not your files", "Web search or ungrounded answers are on", "[It ignores your sources](/guides/copilot-studio-agent-not-answering#ignores-sources)"],
        ["Runs the wrong topic, or the same topic for everything", "Overlapping descriptions or trigger phrases", "[It picks the wrong topic](/guides/copilot-studio-agent-not-answering#wrong-topic)"],
        ["An error message with an error code", "A limit, setting or failing tool", "[It shows an error](/guides/copilot-studio-agent-not-answering#errors)"],
        ["No reply at all after the greeting, in the test pane only", "A firewall or proxy buffering the test chat connection", "[The test pane goes silent](/guides/copilot-studio-agent-not-answering#silent)"]
      ),
      p("Whatever the symptom, reproduce it in the test pane with the activity map open first. It shows whether the agent searched knowledge, which topic or tool it chose, and what came back. Our guide to [testing and debugging an agent](/guides/copilot-studio-test-debug-agent) shows where everything is.")
    ),
    section(
      "channel",
      "Test pane works, channel doesn't",
      p("The test pane always runs your latest saved draft. Teams, Microsoft 365 Copilot and your website run the last **published** version, and only for new sessions."),
      ol(
        "Select **Publish** after every change. Microsoft says publishing can take a few minutes.",
        "In Teams, type **start over** in the existing chat. A conversation that was already running keeps the old version, and in Teams it can take up to an hour for the new version to take effect otherwise.",
        "On other channels, start a new conversation. Most channels end a session after 30 minutes of inactivity, and only then pick up the new version.",
        "If you changed the agent's name, icon or description, users who installed it from a shared link must reinstall it to see the new details."
      ),
      p("If it still differs, check the things the test pane does differently:"),
      ul(
        "**Sign-in.** The test pane uses your account and your connections. A user who can't open a SharePoint file, or who isn't signed in at all, gets no answer from it. With **No authentication**, SharePoint and Dataverse knowledge aren't read.",
        "**Copilot Credits.** Agent flows called from the test chat aren't blocked when the environment has no credits, but the same flow can be blocked in Teams, on a website or when the agent runs on its own.",
        "**A Teams SystemError after republishing.** Teams can keep using a previously published version. Microsoft's workaround is to turn the agent off and on again in the Teams admin center, turn the Teams channel off and on in Copilot Studio, and publish again."
      )
    ),
    section(
      "not-sure",
      "The agent says it's not sure",
      p("\"I'm not sure how to help with that. Can you try rephrasing?\" means no topic answered, and the knowledge search either found nothing or found something it wasn't allowed to use. Several of these causes are silent: no error, no warning, it just looks like the document doesn't exist."),
      table(
        ["Cause", "How to check", "Fix"],
        ["The content isn't indexed yet", "Search SharePoint for a unique word from the file. If SharePoint search can't find it, the agent can't either", "Wait for indexing, or ask a site owner to select **Re-index site** in the site's search settings"],
        ["The user can't open the file", "Have that user open the exact file link, or ask the same question in Microsoft 365 Copilot Chat", "Give them at least Read access. Missing permission returns no results, not an error"],
        ["The file is encrypted", "It asks for a password, uses Double Key Encryption, or has a sensitivity label that encrypts", "Publish an unprotected copy where the agent can read it. Encrypted files can show as Ready and still never answer"],
        ["A filter excludes it", "Open the SharePoint source and check **Advanced settings** for Title, Author, Modified by or Modified on filters", "Relax the filter, or check that a filter variable holds the value you expect"],
        ["The node only searches its own sources", "Open the generative answers node and look at **Search only selected sources**", "Add the source to the node, or turn the setting off"],
        ["The answer had no citation", "**Allow ungrounded responses** is off in Generative AI settings", "An uncited answer is withheld. Ask for in-text citations in the instructions and remove rigid formatting rules"],
        ["Content moderation blocked it", "Nothing on screen. Connect Application Insights and look for filtered generative answers", "Try a lower moderation level, and test that answers stay accurate"],
        ["The file is too big or the page isn't supported", "Without a Microsoft 365 Copilot licence in the tenant, SharePoint files over 7 MB aren't used. Classic pages and modern pages with SPFx components aren't used", "Split the file, upload it to the agent instead (up to 512 MB), or move the text to a supported page"]
      ),
      p("SharePoint search hands the agent only its top three results to summarize. If the right document isn't near the top of a normal SharePoint search for the user's words, give it a clearer title and opening paragraph, or narrow the source to the folder that holds it."),
      p("For SharePoint lists, Dataverse search must be on in the environment, lists over 35,000 rows answer less reliably, and you should keep to 10 lists per agent. The [knowledge sources guide](/guides/copilot-studio-knowledge-sources) covers the source types, limits and sync times in full."),
      note("If Restricted SharePoint Search is turned on in your tenant, SharePoint knowledge returns nothing for every user, however the agent is set up. Ask your SharePoint admin to add the sites to the allowed list.")
    ),
    section(
      "ignores-sources",
      "It ignores your sources",
      p("If the agent gives a plausible answer that isn't in your content, it's filling the gap from somewhere else. Three settings control that:"),
      table(
        ["Setting", "Where", "Turn it off when"],
        ["**Use information from the Web** (the same thing as **Web Search** on the Overview page)", "Settings > Generative AI, or the Knowledge section of Overview", "Answers must come only from your organization's content"],
        ["**Allow ungrounded responses**", "Settings > Generative AI, Knowledge section", "The agent must say it doesn't know rather than answer from the model's general knowledge"],
        ["**Allow the AI to use its own general knowledge**", "Each generative answers node", "That topic must only answer from its own sources"]
      ),
      p("With ungrounded responses off, a turn that used no knowledge source or tool is blocked and the Fallback topic runs. That's usually what you want for HR, policy or legal answers, so edit the [Fallback system topic](/guides/copilot-studio-system-topics) to offer a link or a person instead of only asking to rephrase."),
      p("If it searches the wrong source rather than the web, look at the source names and descriptions. With generative orchestration and more than 25 sources, the agent picks which to search from their descriptions, so \"Policies\" loses to \"HR policies: annual leave, sick leave, expenses and travel\"."),
      p("To keep one topic to one set of documents, use a [generative answers node](/guides/copilot-studio-generative-answers-node) with **Search only selected sources** on.")
    ),
    section(
      "wrong-topic",
      "It picks the wrong topic",
      p("How the agent chooses depends on its orchestration mode, shown under **Settings** > **Generative AI**."),
      table(
        ["", "Generative orchestration", "Classic orchestration"],
        ["Chooses from", "Topic, tool, knowledge and agent names and descriptions", "Trigger phrases"],
        ["Usual cause of wrong picks", "Two items with vague or overlapping descriptions", "Two topics sharing similar trigger phrases"],
        ["Fix", "Give each item a specific name and a one or two sentence description that says what it does and doesn't do", "Make the phrases distinct, and keep a phrase in only one topic"],
        ["When it's unsure", "Picks one of the similar items, unpredictably", "Shows the Multiple Topics Matched prompt"]
      ),
      ul(
        "Check the activity map to see what it chose and why, then fix the descriptions before adding instructions. The map's written rationale is AI-generated, so trust the steps over the explanation.",
        "Look at the agent's instructions. An instruction that names a tool the agent doesn't have, or that tells it to always use one topic, overrides good descriptions.",
        "If a topic runs when it shouldn't straight after another conversation, remember generative orchestration uses the last 10 turns as history. Reset Conversation doesn't clear that history by default.",
        "If a knowledge answer appears where you expected a topic, the topic's description doesn't match how users phrase the request. Add a couple of real user phrasings to the description."
      ),
      p("The [generative orchestration guide](/guides/copilot-studio-generative-orchestration) has worked examples of weak and better descriptions, and [entities and slot filling](/guides/copilot-studio-entities-slot-filling) covers topics that start but then keep asking the same question.")
    ),
    section(
      "errors",
      "It shows an error",
      p("When the agent replies with an error code instead of an answer, the code tells you which part failed."),
      table(
        ["Error", "What it means", "Fix"],
        ["ContentFiltered", "The question or the answer tripped the responsible AI filter", "See [ContentFiltered](/errors/contentfiltered-responsible-ai-copilot-studio)"],
        ["OpenAIRateLimitReached and the other usage limit codes", "The environment hit a per-minute or per-hour generative AI quota", "See [OpenAIRateLimitReached](/errors/openairatelimitreached-usage-limit-reached-copilot-studio)"],
        ["\"This agent is currently unavailable. It has reached its usage limit.\"", "The environment is out of Copilot Credits capacity", "See [agent unavailable](/errors/enforcementmessage-agent-currently-unavailable-usage-limit-copilot-studio)"],
        ["GenerativeAINotAvailable", "Generative AI needs data to move across regions and that's off", "See [GenerativeAINotAvailable](/errors/generativeainotavailable-features-with-generative-ai-not-available-copilot-studio)"],
        ["FlowActionBadRequest", "An agent flow's inputs or outputs no longer match the agent, often only in Teams", "See [FlowActionBadRequest](/errors/flowactionbadrequest-copilot-studio-agent-flow-teams)"],
        ["AuthenticationNotConfigured", "A knowledge source or tool needs sign-in the agent doesn't have", "See [AuthenticationNotConfigured](/errors/authenticationnotconfigured-bot-requires-sign-in-copilot-studio)"],
        ["SharePointSearchFailed, SharePoint429 and the other SharePoint codes", "The SharePoint search failed or was throttled, rather than finding nothing", "See [SharePointSearchFailed](/errors/sharepointsearchfailed-copilot-studio-knowledge) and [SharePoint429](/errors/sharepoint429-dataversefiles429-copilot-studio-knowledge-throttled)"],
        ["DataverseSearchFailed and the Dataverse401, 429, 500 and 503 codes", "Dataverse knowledge search failed", "See [DataverseSearchFailed](/errors/dataversesearchfailed-copilot-studio-dataverse-knowledge)"],
        ["ContextTokenLimitExceeded", "Instructions, history, tools and results didn't fit in the model", "See [ContextTokenLimitExceeded](/errors/contexttokenlimitexceeded-copilot-studio-maximum-context-length)"],
        ["AIPluginOperationNotFound or LatestPublishedVersionNotFound", "The published copy of the agent is missing or out of step, often after an import", "See [republish the agent](/errors/aipluginoperationnotfound-latestpublishedversionnotfound-copilot-studio-republish)"],
        ["ContentError", "A topic has a broken node, bad YAML or a formula error", "See [ContentError](/errors/contenterror-copilot-studio-agent-content-error)"]
      ),
      p("The two other usage limit codes are long, so here they are in full. Both mean the same as OpenAIRateLimitReached, one for knowledge search and one for generative orchestration:"),
      code(`GenAISearchandSummarizeRateLimitReached
GenAIToolPlannerRateLimitReached`, "Usage limit error codes"),
      p("Errors from flows and connectors, such as FlowActionTimedOut and ConnectorRequestFailure, are in the [Copilot Studio error library](/errors#copilot-studio).")
    ),
    section(
      "silent",
      "The test pane goes silent",
      p("If the test pane shows the greeting and then nothing, but the messages appear on the agent's Activity page, the problem is usually your network, not the agent. The test chat receives replies over a streaming connection that some firewalls and proxies hold back until the request ends. It shows up most with agent flows, connected agents, computer use and some connectors."),
      ol(
        "Open your browser's developer tools and go to the **Network** tab.",
        "Start a new test conversation and find the request ending in **/subscribe**.",
        "If its size stays at 0 or its time is stuck on Pending, ask your network team to allow or bypass inspection for the Copilot Studio service addresses."
      )
    ),
    section(
      "evidence",
      "Prove the cause before you change it",
      ul(
        "**Activity map** (test pane): shows the plan, each knowledge search with its query and sources, and each topic or tool with its inputs and outputs.",
        "**Activity** page: real sessions from Teams, Microsoft 365 Copilot and other channels, with transcripts. You see only your own sessions unless an admin turns on transcript sharing.",
        "**Application Insights**: the only place filtered answers show up. Connect it under the agent's settings, then run a query like the one below."
      ),
      code(`customEvents
| extend cd = todynamic(customDimensions)
| where name == "GenerativeAnswers"
| extend result = tostring(cd.Result), conversationId = tostring(cd.conversationId)
| where result contains "Filtered"
| project timestamp, conversationId, result
| order by timestamp desc`, "Find generative answers blocked by content moderation (KQL)"),
      note("Change one thing at a time and retest with the same question. Copilot Studio changes often, and several fixes at once make it hard to know which one worked.")
    )
  ],
  faqs: [
    {
      question: "Why does my Copilot Studio agent say \"I'm not sure how to help with that\"?",
      answer: "No topic matched and the knowledge search found nothing it could use. Common causes are content that isn't indexed yet, a user without access to the file, an encrypted file, a filter or Search only selected sources excluding the source, an answer withheld for having no citation, or content moderation blocking the answer."
    },
    {
      question: "Why does my agent work in the test pane but not in Teams?",
      answer: "The test pane runs your latest draft, while Teams runs the last published version. Publish the agent, then type start over in the Teams chat, because a running conversation keeps the old version. Also check that the agent signs users in, since SharePoint knowledge only answers with the user's own access."
    },
    {
      question: "How do I stop a Copilot Studio agent answering from the internet?",
      answer: "Turn off Use information from the Web (Web Search) and Allow ungrounded responses in the agent's Generative AI settings, and turn off Allow the AI to use its own general knowledge in each generative answers node."
    },
    {
      question: "Why does my agent pick the wrong topic?",
      answer: "With generative orchestration it chooses from names and descriptions, so two topics with vague or overlapping descriptions get confused. With classic orchestration it matches trigger phrases, so overlapping phrases cause the same problem. Use the activity map to see what it chose."
    },
    {
      question: "Why does my agent ignore a SharePoint file I can see?",
      answer: "You may be able to open it while the user can't, it may not be indexed yet, it may be encrypted by a sensitivity label or password, or it may be over the 7 MB SharePoint limit that applies without a Microsoft 365 Copilot licence in the tenant."
    }
  ],
  relatedTools: [],
  relatedPatterns: ["copilot-studio-answer-only-from-your-documents", "copilot-studio-validate-input-ismatch-question-node"],
  relatedLinks: [
    { href: "/guides/copilot-studio-knowledge-sources", label: "Copilot Studio knowledge sources" },
    { href: "/guides/copilot-studio-generative-orchestration", label: "Copilot Studio generative orchestration" },
    { href: "/guides/copilot-studio-test-debug-agent", label: "Test and debug a Copilot Studio agent" },
    { href: "/guides/copilot-studio-publish-agent-channels-sign-in", label: "Publish an agent and set up sign-in" }
  ],
  sources: [
    support("knowledge/sharepoint-no-response", "SharePoint knowledge sources don't return results"),
    support("generative-answers/agent-response-filtered-by-responsible-ai", "Resolve responsible AI content filter errors"),
    support("generative-answers/generative-ai-not-available", "Generative AI isn't available error message"),
    support("licensing/throttling-errors-agents", "Copilot Studio usage limit and agent unavailable errors"),
    support("authoring/agent-test-no-response", "Agent doesn't respond in the Test your agent panel"),
    mcs("knowledge-copilot-studio", "Knowledge sources summary"),
    mcs("publication-fundamentals-publish-channels", "Key concepts: publish and deploy your agent"),
    mcs("publication-add-bot-to-microsoft-teams", "Connect and configure an agent for Teams and Microsoft Copilot")
  ]
};
