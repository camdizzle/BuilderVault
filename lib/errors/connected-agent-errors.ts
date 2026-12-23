import { learnDoc, note, ol, p, table, ul } from "../guides/types";
import type { ErrorPage } from "./types";

// Checked on 2026-12-23 against "Resolve Microsoft Copilot Studio agent error codes" (SupportArticles-docs
// support/power-platform/copilot-studio/authoring/error-codes.md, ms.date 10/28/2026), the five ConnectedAgent codes.
// Multi-agent behaviour (connected agents must be published, live in the same environment, and can't have their own
// connected agents) also matches the child and connected agents guide on this site.

const base = { product: "Copilot Studio" as const, published: "2026-12-23", updated: "2026-12-23" };

const errorCodesDoc = learnDoc("troubleshoot/power-platform/copilot-studio/authoring/error-codes", "Resolve Microsoft Copilot Studio agent error codes");
const connectDoc = learnDoc("microsoft-copilot-studio/add-agent-copilot-studio-agent", "Connect to an existing Copilot Studio agent");
const authDoc = learnDoc("microsoft-copilot-studio/configuration-end-user-authentication", "Configure user authentication in Copilot Studio");

const multiAgentGuide = { href: "/guides/copilot-studio-child-and-connected-agents", label: "Child agents vs connected agents" };
const orchestrationGuide = { href: "/guides/copilot-studio-generative-orchestration", label: "How generative orchestration chooses" };
const publishGuide = { href: "/guides/copilot-studio-publish-agent-channels-sign-in", label: "Publish an agent and set up sign-in" };
const testGuide = { href: "/guides/copilot-studio-test-debug-agent", label: "Test and debug a Copilot Studio agent" };
const almGuide = { href: "/guides/copilot-studio-agent-alm-solutions", label: "Move agents between environments with solutions" };

const schemaName = "The message names the connected agent by its schema name, not its display name. Find the schema name in the connected agent's **Settings** > **Advanced** > **Metadata**, or in the solution that holds it.";

const authMismatch: ErrorPage = {
  ...base,
  slug: "connectedagentauthmismatch-copilot-studio-connected-agent-authentication",
  message: "Your connected agent with schema name {AgentSchemaName} has an authentication mismatch with the main agent.",
  title: "Fix ConnectedAgentAuthMismatch: connected agent has an authentication mismatch",
  shortTitle: "ConnectedAgentAuthMismatch: authentication mismatch with the main agent",
  description: "Why a Copilot Studio main agent can't call its connected agent because their authentication settings differ, the compatibility rules Microsoft documents, and how to line the two agents up.",
  keywords: ["ConnectedAgentAuthMismatch", "connected agent authentication mismatch", "Copilot Studio multi-agent authentication", "Copilot Studio connected agent sign-in", "has an authentication mismatch with the main agent"],
  quickAnswer: "The main (orchestrator) agent and the connected agent use authentication settings that can't work together. Open both agents at Settings > Security > Authentication and make them match, for example both on Authenticate with Microsoft. A connected agent with No authentication works under any main agent. A connected agent that needs sign-in must use the same method as the main agent, and manual authentication (Generic OAuth2) on the main agent only works if both use the same manual configuration.",
  variants: ["ConnectedAgentAuthMismatch", "has an authentication mismatch with the main agent"],
  meaning: [
    p("When the main agent hands a request to a connected agent, it passes the user's sign-in along. If the connected agent expects a different kind of sign-in, it can't accept the call, so Copilot Studio stops with this code."),
    table(
      ["Connected agent", "Main agent", "Works?"],
      ["No authentication", "Any setting", "Yes"],
      ["Authenticate with Microsoft", "Authenticate with Microsoft", "Yes"],
      ["Authenticate with Microsoft", "No authentication or manual", "No"],
      ["Manual (Generic OAuth2)", "The same manual configuration", "Yes"],
      ["Requires sign-in", "Manual with a different configuration", "No"]
    )
  ],
  causes: [
    ol(
      "One agent uses **Authenticate with Microsoft** and the other uses **No authentication** or manual authentication.",
      "Both use manual authentication but with different OAuth providers or settings.",
      "Someone changed the authentication on one agent after the two were connected, and republished only that one.",
      "The agents were imported into a new environment and only one was reconfigured."
    )
  ],
  fixes: [
    ol(
      "Open the main agent and go to **Settings** > **Security** > **Authentication**. Note the method.",
      "Open the connected agent and check the same page.",
      "Make both use the same method, for example both **Authenticate with Microsoft**.",
      "If you use manual authentication, give both agents the same OAuth provider and settings.",
      "If the connected agent doesn't need to know who the user is, consider setting it to **No authentication**, which works under any main agent.",
      "Publish the connected agent, then the main agent, and test again."
    ),
    note(schemaName)
  ],
  prevention: [
    ul(
      "Decide the sign-in method once for a whole multi-agent setup and write it down.",
      "Keep connected agents in the same solution as the main agent, so they move between environments together.",
      "Test the main agent after any change to a connected agent's security settings."
    )
  ],
  faqs: [
    { question: "Can a connected agent have no authentication when the main agent requires sign-in?", answer: "Yes. Microsoft's rules say a connected agent with No authentication accepts calls from a main agent with any authentication setting." },
    { question: "Does manual authentication work with connected agents?", answer: "Only if both agents use the same manual authentication configuration, or the connected agent needs no authentication. Generic OAuth2 on the main agent isn't compatible with a connected agent that requires a different sign-in." }
  ],
  relatedTools: [],
  relatedPatterns: ["copilot-studio-child-agent-inputs-outputs"],
  relatedLinks: [multiAgentGuide, publishGuide],
  relatedErrors: ["connectedagentbotnotfound-copilot-studio-connected-agent-not-found", "authenticationnotconfigured-bot-requires-sign-in-copilot-studio"],
  sources: [errorCodesDoc, authDoc, connectDoc]
};

const notFound: ErrorPage = {
  ...base,
  slug: "connectedagentbotnotfound-copilot-studio-connected-agent-not-found",
  message: "Connected agent with schema name {AgentSchemaName} not found.",
  title: "Fix ConnectedAgentBotNotFound: connected agent not found in Copilot Studio",
  shortTitle: "ConnectedAgentBotNotFound: connected agent not found",
  description: "Why a Copilot Studio main agent can't find one of its connected agents, and how to fix the environment, schema name, permission or timing problem behind it.",
  keywords: ["ConnectedAgentBotNotFound", "Connected agent with schema name not found", "Copilot Studio connected agent not found", "Copilot Studio multi-agent not found", "Copilot Studio subagent missing"],
  quickAnswer: "The main agent looked for a connected agent and couldn't find it. Check that the connected agent exists in the same environment as the main agent, that the schema name in the main agent's setup is correct, and that you have access to it. If you created the connected agent a few minutes ago, wait and try again.",
  variants: ["ConnectedAgentBotNotFound", "Connected agent with schema name not found."],
  meaning: [
    p("Connected agents are separate agents that live alongside the main agent in one environment. The main agent stores a reference to each one by schema name. When it can't resolve that reference at run time, the call fails with this code.")
  ],
  causes: [
    ol(
      "The connected agent was deleted, or was never imported into this environment.",
      "The main agent was moved to another environment, such as test or production, without the connected agent.",
      "The schema name the main agent refers to doesn't match the connected agent, for example after it was recreated.",
      "You don't have access to the connected agent.",
      "The connected agent was created moments ago and isn't available yet."
    )
  ],
  fixes: [
    ol(
      "In Copilot Studio, switch to the main agent's environment and confirm the connected agent is listed there.",
      "Open the main agent's **Agents** page and check the connected agent is still shown. If it's missing or broken, remove it and add it again.",
      "Compare the schema name in the error with the connected agent's schema name.",
      "Check that you, or the account testing, can open the connected agent.",
      "If the agent is new, wait a few minutes, then test again."
    ),
    note(schemaName)
  ],
  prevention: [
    ul(
      "Put the main agent and its connected agents in the same solution, so an import brings all of them.",
      "Don't delete and recreate a connected agent. Edit and republish it, so its schema name stays the same.",
      "After every deployment, run one test that reaches each connected agent."
    )
  ],
  faqs: [
    { question: "Can a connected agent be in a different environment?", answer: "No. Microsoft says the connected agent must exist in the same environment as the orchestrator agent." },
    { question: "Why does it work in development but not in production?", answer: "Usually the connected agent wasn't deployed to production, or was deployed as a new agent with a different schema name. Deploy both agents in one solution." }
  ],
  relatedTools: [],
  relatedPatterns: ["copilot-studio-child-agent-inputs-outputs"],
  relatedLinks: [multiAgentGuide, almGuide, testGuide],
  relatedErrors: ["connectedagentbotnotpublished-copilot-studio-connected-agent-not-published", "connectedagentauthmismatch-copilot-studio-connected-agent-authentication"],
  sources: [errorCodesDoc, connectDoc]
};

const notPublished: ErrorPage = {
  ...base,
  slug: "connectedagentbotnotpublished-copilot-studio-connected-agent-not-published",
  message: "Connected agent with schema name {AgentSchemaName} needs to be published to be invoked.",
  title: "Fix ConnectedAgentBotNotPublished: connected agent needs to be published",
  shortTitle: "ConnectedAgentBotNotPublished: connected agent not published",
  description: "Why a Copilot Studio main agent can't call a connected agent that hasn't been published, and the order to publish multi-agent setups in.",
  keywords: ["ConnectedAgentBotNotPublished", "needs to be published to be invoked", "Copilot Studio connected agent not published", "Copilot Studio publish connected agent", "Copilot Studio multi-agent publish"],
  quickAnswer: "A main agent can only call the published version of a connected agent. Open the connected agent in Copilot Studio, select Publish, wait for it to finish, then go back to the main agent and test again.",
  variants: ["ConnectedAgentBotNotPublished", "needs to be published to be invoked"],
  meaning: [
    p("A connected agent is a full agent with its own publishing. Saving changes isn't enough: the main agent calls what was last published. An agent that has never been published can't be called at all.")
  ],
  causes: [
    ol(
      "The connected agent was built and saved but never published.",
      "The connected agent was imported into a new environment and not published there.",
      "A publish of the connected agent failed or is still running."
    )
  ],
  fixes: [
    ol(
      "Open the connected agent in Copilot Studio.",
      "Select **Publish** and wait until it completes.",
      "Go back to the main agent and test again."
    ),
    note("If you changed the connected agent and the main agent still behaves the old way, that's the same cause: publish the connected agent again.")
  ],
  prevention: [
    ul(
      "Publish connected agents before the main agent that uses them.",
      "After importing a solution, publish every agent in it, connected agents first.",
      "Use [child agents](/guides/copilot-studio-child-and-connected-agents) instead when the work belongs to one agent only: they publish with the main agent."
    )
  ],
  faqs: [
    { question: "Does publishing the main agent also publish its connected agents?", answer: "No. Each connected agent is published on its own. Child agents, which live inside the main agent, are published with it." },
    { question: "Which version of a connected agent does the main agent use?", answer: "The published version. Saved but unpublished changes aren't used until you publish the connected agent." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [multiAgentGuide, publishGuide, almGuide],
  relatedErrors: ["connectedagentbotnotfound-copilot-studio-connected-agent-not-found", "connectedagentgptcomponentnotfound-copilot-studio-no-gpt-component"],
  sources: [errorCodesDoc, connectDoc]
};

const chaining: ErrorPage = {
  ...base,
  slug: "connectedagentchainingnotsupported-copilot-studio-agent-chaining",
  message: "Agent chaining detected. Your agent cannot be connected to agent with schema name {AgentSchemaName} as it already has a connected agent.",
  title: "Fix ConnectedAgentChainingNotSupported: agent chaining detected in Copilot Studio",
  shortTitle: "ConnectedAgentChainingNotSupported: agent chaining detected",
  description: "Why Copilot Studio refuses to connect an agent that already has its own connected agents, and how to flatten a multi-agent design into one level.",
  keywords: ["ConnectedAgentChainingNotSupported", "Agent chaining detected", "Copilot Studio agent chaining", "Copilot Studio nested connected agents", "as it already has a connected agent"],
  quickAnswer: "Copilot Studio supports one level of connected agents. A main agent can connect to other agents, but those agents can't have connected agents of their own. Flatten the design: connect every agent directly to the main agent, or move the nested agent's work into child agents, topics or tools inside the first-level agent.",
  variants: ["ConnectedAgentChainingNotSupported", "Agent chaining detected.", "as it already has a connected agent"],
  meaning: [
    p("You tried to connect agent B to agent A, and agent B already has a connected agent C. That makes a chain A to B to C, which isn't supported."),
    table(
      ["Design", "Supported?"],
      ["Main agent connects to agents B and C", "Yes"],
      ["Agent B is connected to several main agents", "Yes, if B has no connected agents"],
      ["Main agent connects to B, and B connects to C", "No"]
    )
  ],
  causes: [
    ol(
      "The agent you're adding already has its own connected agents.",
      "Someone added a connected agent to an agent that other main agents already use."
    )
  ],
  fixes: [
    ol(
      "Draw the agents and their connections, and find where the chain has two levels.",
      "Connect the lower agent directly to the main agent instead of through the middle one.",
      "Or remove the middle agent's connected agent and move that work into the middle agent as a [child agent](/guides/copilot-studio-child-and-connected-agents), topic or tool.",
      "Publish the changed agents and test the main agent again."
    )
  ],
  prevention: [
    ul(
      "Treat agents that other agents connect to as leaves: give them child agents, topics and tools, but no connected agents.",
      "Start with one agent and split only when there's a clear reason, as Microsoft recommends.",
      "Before adding a connected agent to an existing agent, check whether other main agents already connect to it."
    )
  ],
  faqs: [
    { question: "How many levels of connected agents does Copilot Studio support?", answer: "One. A main agent can connect to several agents, but a connected agent can't have connected agents of its own." },
    { question: "Can a child agent have its own connected agent?", answer: "Child agents live inside their parent agent. Keep the design to one level of connected agents from the main agent, and use child agents, topics and tools for the rest." }
  ],
  relatedTools: [],
  relatedPatterns: ["copilot-studio-child-agent-inputs-outputs"],
  relatedLinks: [multiAgentGuide, orchestrationGuide],
  relatedErrors: ["connectedagentbotnotfound-copilot-studio-connected-agent-not-found", "connectedagentgptcomponentnotfound-copilot-studio-no-gpt-component"],
  sources: [errorCodesDoc, connectDoc]
};

const gptComponent: ErrorPage = {
  ...base,
  slug: "connectedagentgptcomponentnotfound-copilot-studio-no-gpt-component",
  message: "No GPT component found for connected agent with schema name {AgentSchemaName}.",
  title: "Fix ConnectedAgentGptComponentNotFound: no GPT component found for connected agent",
  shortTitle: "ConnectedAgentGptComponentNotFound: connected agent has no description or instructions",
  description: "Why Copilot Studio says no GPT component was found for a connected agent, and how adding a description and instructions lets the main agent decide when to call it.",
  keywords: ["ConnectedAgentGptComponentNotFound", "No GPT component found for connected agent", "Copilot Studio connected agent description", "Copilot Studio connected agent instructions", "Copilot Studio GPT component"],
  quickAnswer: "The connected agent has no description or instructions, and the main agent needs them to know when to call it. Open the connected agent, go to its Overview page, fill in a clear Description and Instructions, publish it, then test the main agent again.",
  variants: ["ConnectedAgentGptComponentNotFound", "No GPT component found for connected agent"],
  meaning: [
    p("In Copilot Studio, an agent's description and instructions are stored in what the error calls its GPT component. Generative orchestration reads the connected agent's description to decide whether to hand a request to it. Without it, the main agent has nothing to plan with.")
  ],
  causes: [
    ol(
      "The connected agent was created with an empty description or no instructions.",
      "The description or instructions were removed and the agent was republished.",
      "The connected agent is an older or classic agent that was never given instructions."
    )
  ],
  fixes: [
    ol(
      "Open the connected agent in Copilot Studio.",
      "Go to its **Overview** page.",
      "Write a **Description** that says what the agent handles and what it doesn't, in one or two sentences.",
      "Write **Instructions** for how it should respond.",
      "Publish the connected agent.",
      "Go back to the main agent and test again."
    ),
    note("The description is also what the main agent uses to choose between agents, so a vague one leads to wrong hand-offs even after the error is gone. See [how generative orchestration chooses](/guides/copilot-studio-generative-orchestration).")
  ],
  prevention: [
    ul(
      "Give every agent a description and instructions before you connect it to anything.",
      "Make each connected agent's description distinct from the main agent's topics and tools.",
      "Include a connected-agent question in your [test set](/guides/copilot-studio-agent-evaluation-test-sets)."
    )
  ],
  faqs: [
    { question: "What is a GPT component in Copilot Studio?", answer: "It's the part of an agent that holds its description and instructions for generative AI. The main agent reads it to decide when to call a connected agent." },
    { question: "Is a description enough, or do I need instructions too?", answer: "Microsoft's fix is to make sure the connected agent has both a clear description and instructions, then republish it." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [orchestrationGuide, multiAgentGuide, testGuide],
  relatedErrors: ["connectedagentbotnotpublished-copilot-studio-connected-agent-not-published", "connectedagentchainingnotsupported-copilot-studio-agent-chaining"],
  sources: [errorCodesDoc, connectDoc]
};

export const connectedAgentErrors: ErrorPage[] = [authMismatch, notFound, notPublished, chaining, gptComponent];
