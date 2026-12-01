import { code, learnDoc, note, ol, p, section, table, ul, type Guide } from "./types";

// Checked on 2026-12-01 against the Power Apps docs (Microsoft Dataverse business events, Create and use custom
// APIs), the AI Builder docs (Use your prompt in Power Automate) and the Copilot Studio docs listed in each guide's
// sources.

const published = "2026-12-01";

export const businessEventsGuide: Guide = {
  slug: "dataverse-business-events-when-an-action-is-performed",
  title: "Dataverse business events: trigger flows with When an action is performed",
  shortTitle: "Dataverse business events",
  description: "Use Dataverse business events to start Power Automate flows on events beyond create, update and delete, such as sharing a record or your own custom events. Covers the event catalog, custom APIs as events, external events, and design rules.",
  eyebrow: "Dataverse how-to",
  keywords: [
    "Dataverse business events",
    "When an action is performed trigger",
    "Dataverse event catalog",
    "custom API business event",
    "Power Automate trigger on record shared",
    "external events Dataverse"
  ],
  published,
  updated: published,
  quickAnswer: "Business events let a flow start when something other than a plain create, update or delete happens, such as a record being shared or a custom event you define. Add the table or custom API to an event catalog in your solution, then use the Dataverse trigger When an action is performed and pick the catalog, category and event. For your own events, create a custom API with no plug-in, Async Only steps and only request parameters, then call it when the event happens.",
  sections: [
    section(
      "what",
      "What business events add",
      p("The usual Dataverse trigger, **When a row is added, modified or deleted**, covers data changes. Many other things happen in Dataverse that flows couldn't easily react to without a plug-in. Business events expose those to Power Automate, Azure Service Bus, Event Hubs and webhooks."),
      table(
        ["You want to react to", "Use"],
        ["A row being created, updated or deleted", "**When a row is added, modified or deleted**"],
        ["A row being shared, or sharing changed or removed", "A table event in a catalog, with **When an action is performed**"],
        ["Your own event, such as Customer purchased", "A custom API cataloged as an event"],
        ["Something in another system, such as an ERP payment", "A custom API that the other system calls"]
      ),
      p("Business events only notify after the event completes. To change or cancel an operation, you still need a synchronous plug-in.")
    ),
    section(
      "catalog",
      "Put events in a catalog",
      p("Only cataloged events appear in the trigger. A catalog belongs to a solution and groups events into categories, for example:"),
      code(`Contoso Customer Management      (catalog = the solution)
├─ Tables                         (category)
│   ├─ Account
│   └─ Membership
└─ Customer events                (category)
    ├─ Entered store
    └─ Purchase product`, "Example catalog"),
      ul(
        "Adding a table to a category exposes all its operations together. You can't pick them one by one.",
        "User-owned tables also expose sharing events: GrantAccess, ModifyAccess and RevokeAccess.",
        "Add only tables and events that subscribers care about, not everything.",
        "The same table can appear in more than one catalog. A dependent solution can add categories under a base solution's catalog."
      ),
      p("Catalogs are stored in the Catalog and CatalogAssignment tables, which you add to the solution.")
    ),
    section(
      "trigger",
      "Start a flow from a business event",
      ol(
        "In Power Automate, create an automated cloud flow.",
        "Choose the Dataverse trigger **When an action is performed**.",
        "Pick the **Catalog**, **Category**, **Table name** where it applies, and **Action name**.",
        "Use the event's inputs and outputs in later steps, then save and test by making the event happen."
      ),
      note("Create, Update and Delete don't appear in this trigger for table events, because **When a row is added, modified or deleted** already covers them.")
    ),
    section(
      "custom",
      "Create your own event with a custom API",
      p("A custom API creates a new Dataverse message. Catalog it and calling the API becomes an event that flows can subscribe to. See [Dataverse custom APIs](/guides/dataverse-custom-api-create-call) for how to create one."),
      p("For an event that only notifies, Microsoft recommends these settings:"),
      table(
        ["Setting", "Value", "Why"],
        ["Plugin Type", "Empty", "No main logic that could fail the call"],
        ["Allowed custom processing step type", "Async Only", "Nobody can add synchronous steps that block or cancel it"],
        ["Request parameters", "Only what describes the event", "Subscribers look up anything else"],
        ["Response properties", "None", "Without synchronous logic, nothing can set them"]
      ),
      code(`POST [org]/api/data/v9.2/contoso_OnCustomerPurchase
Content-Type: application/json

{ "CustomerNumber": "C-1042", "OrderTotal": 129.50 }`, "Raise the event (Web API)")
    ),
    section(
      "external",
      "Events from other systems",
      p("Events in another system have already happened, so the call into Dataverse should be as unlikely to fail as possible."),
      ul(
        "Create the custom API with the notify-only settings above, so Dataverse has no logic to run during the call.",
        "Give the external system an application user in the environment and call the Web API with server-to-server authentication.",
        "Handle retries in the calling system for network errors and service protection limits.",
        "Do the real work, such as updating totals or sending emails, in flows that subscribe to the event."
      ),
      p("For example, a point-of-sale app calls contoso_OnCustomerPurchase after each sale. One flow sends a thank-you email and another updates the customer's lifetime spend. If either flow fails, the sale isn't affected.")
    ),
    section(
      "rules",
      "Design rules",
      table(
        ["Rule", "Meaning"],
        ["Clear intent", "Know why the event exists and how subscribers will use it"],
        ["Specific", "Subscribers shouldn't have to filter out events they don't care about. Avoid one generic event"],
        ["Lightweight", "Send only the data that describes the event, plus ids to look up more"],
        ["Not for data transfer", "Don't use events to export data. That's a misuse of business events"]
      ),
      p("Custom process actions can also be cataloged, for backward compatibility. For new events, Microsoft recommends custom APIs, because a process action can be turned off in the UI and others may be able to register synchronous steps on it.")
    )
  ],
  faqs: [
    {
      question: "What are Dataverse business events?",
      answer: "Events that Dataverse exposes to Power Automate and Azure services beyond plain data changes, such as sharing a record or a custom event you define. They are grouped in event catalogs in a solution."
    },
    {
      question: "Why is my event missing from When an action is performed?",
      answer: "Only events added to a catalog appear. Add the table or custom API to a catalog category in your solution. Create, Update and Delete aren't listed because the row added, modified or deleted trigger covers them."
    },
    {
      question: "How do I trigger a flow when a Dataverse record is shared?",
      answer: "Add the user-owned table to an event catalog, then use When an action is performed and pick the GrantAccess action for that table."
    },
    {
      question: "Can a business event stop or change the operation?",
      answer: "No. Business events notify subscribers after the event completes. To change or cancel an operation, use a synchronous plug-in."
    }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/dataverse-custom-api-create-call", label: "Dataverse custom APIs" },
    { href: "/guides/power-automate-dataverse-quick-start", label: "Power Automate with Dataverse" },
    { href: "/guides/dataverse-business-rules-vs-flows-vs-plug-ins", label: "Business rules vs flows vs plug-ins" }
  ],
  sources: [
    learnDoc("power-apps/developer/data-platform/business-events", "Microsoft Dataverse business events"),
    learnDoc("power-apps/developer/data-platform/custom-api", "Create and use custom APIs")
  ]
};

export const promptsGuide: Guide = {
  slug: "copilot-studio-ai-builder-prompts-reusable",
  title: "Reusable prompts in Copilot Studio and Power Automate",
  shortTitle: "Reusable prompts (Copilot Studio, AI Builder)",
  description: "Build a prompt once and reuse it as a Copilot Studio tool, in a topic, in an agent flow and in Power Automate with Run a prompt. Covers inputs, Dataverse knowledge, text and JSON output, testing, human review and prerequisites.",
  eyebrow: "Copilot Studio how-to",
  keywords: [
    "Copilot Studio prompt tool",
    "AI Builder prompt",
    "Run a prompt Power Automate",
    "prompt builder inputs",
    "prompt JSON output",
    "reusable AI prompt Power Platform"
  ],
  published,
  updated: published,
  quickAnswer: "A prompt is a saved set of instructions with named inputs that a generative model runs. Build it from Power Apps or Power Automate under AI hub > Prompts, or in Copilot Studio under Tools > Add a tool > Prompt. Add inputs by typing / in the instructions, test with sample values, and save. You can then use the same prompt as an agent tool, in a topic, in an agent flow, or in a cloud flow with the Run a prompt action.",
  sections: [
    section(
      "why",
      "Why use a saved prompt",
      p("Writing the same instructions into every flow and agent leads to slightly different results everywhere. A saved prompt keeps one tested version of the instructions, with clear inputs, that apps, flows and agents all call."),
      table(
        ["Good fit", "Not a good fit"],
        ["Classify, summarize or rewrite text", "Exact calculations or lookups. Use formulas or flow actions"],
        ["Pull named fields out of an email or document", "Invoices and receipts at scale. AI Builder's prebuilt document models are built for that"],
        ["Draft a reply for a person to check", "Anything sent to customers with no review"]
      )
    ),
    section(
      "build",
      "Build a prompt",
      table(
        ["Where you start", "Path"],
        ["Power Apps or Power Automate", "**AI hub** > **Prompts** > **Build your own prompt**"],
        ["Copilot Studio, as a tool", "Open the agent > **Tools** > **Add a tool** > **Prompt**"],
        ["Copilot Studio, in a topic", "Add a node > **Add a tool** > **New prompt**"],
        ["Power Automate, in a flow", "Add **Run a prompt** and choose **New custom prompt**"]
      ),
      ol(
        "Select the generated name at the top and give the prompt a clear name, such as Classify support email.",
        "Write the instructions, or start from a template.",
        "Type / or select **Add content** to insert an input: **Text**, or **Image or document**. You can also add **Knowledge**, such as a Dataverse table, to ground the answer.",
        "Enter a sample value for each input.",
        "Select **Test**, check the response, adjust the instructions, then **Save**."
      ),
      code(`Classify this support email into exactly one category:
Billing, Technical, Account, Other.

Email:
{Email body}

Reply with the category name only.`, "Example instructions with one input")
    ),
    section(
      "output",
      "Choose the output",
      table(
        ["Output", "Returns", "Use it for"],
        ["Text", "A single string", "Summaries, drafts, one-word labels"],
        ["JSON", "An object with named fields, with or without a schema", "Several values you'll use separately in a flow"],
        ["Document", "A Word document from a template (agent flows)", "Generated letters or reports"]
      ),
      p("JSON is the safer choice when the next step needs more than one value, such as a category and a priority. Each field becomes something you can pick in later steps, instead of parsing text.")
    ),
    section(
      "flow",
      "Use it in Power Automate",
      ol(
        "Add the action **Run a prompt**. It was called Create text with GPT using a prompt until May 2025.",
        "In **Prompt**, choose your saved prompt. Its inputs appear below it.",
        "Fill the inputs with dynamic content from earlier steps.",
        "Use the prompt's output in later actions, such as a Teams message or a Dataverse update."
      ),
      p("To keep a person in charge, add **Start and wait for an approval of text** after the prompt, put the prompt's output in **Suggested Text**, and only continue when the outcome is Approve. The approver can edit the text before approving.")
    ),
    section(
      "agent",
      "Use it in Copilot Studio",
      ul(
        "Added under **Tools**, the prompt is available to the agent and its topics. With [generative orchestration](/guides/copilot-studio-generative-orchestration), the agent calls it based on its name and description, and asks the user for missing inputs.",
        "In a topic, map the prompt's inputs to topic variables and save its outputs to variables for later nodes.",
        "In an agent flow, add **Run a prompt** from **AI capabilities**. There, the prompt only sees what's in its instructions and inputs, can use Dataverse as knowledge, and can use the code interpreter as its only tool."
      )
    ),
    section(
      "before",
      "Before you rely on it",
      ul(
        "Your environment must be in a supported region and have Dataverse.",
        "Running prompts uses Copilot Credits, and usage limits or throttling can apply.",
        "Pick the model from the dropdown in the instructions box, and test again after changing it.",
        "Test with real, messy inputs, not just tidy samples.",
        "Ask for a fixed format and a fallback, such as Other, so the output is predictable.",
        "Add human review where a wrong answer would cost money or reach a customer."
      )
    )
  ],
  faqs: [
    {
      question: "What is a prompt in Copilot Studio or AI Builder?",
      answer: "A saved set of instructions with named inputs that a generative model runs. You can reuse it in agents, topics, agent flows, Power Automate and apps."
    },
    {
      question: "How do I use a prompt in Power Automate?",
      answer: "Add the Run a prompt action, choose your prompt, fill its inputs with dynamic content, and use its output in later actions."
    },
    {
      question: "What happened to Create text with GPT using a prompt?",
      answer: "It was renamed Run a prompt in May 2025. It does the same job."
    },
    {
      question: "Can a prompt return JSON?",
      answer: "Yes. Choose JSON as the output to get an object with named fields, with or without a schema, so later steps can use each field directly."
    }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/power-automate-ai-builder-invoices-receipts-text", label: "AI Builder in Power Automate" },
    { href: "/guides/copilot-studio-generative-orchestration", label: "Copilot Studio generative orchestration" },
    { href: "/guides/copilot-studio-agent-call-power-automate-flow", label: "Call a flow from a Copilot Studio agent" }
  ],
  sources: [
    learnDoc("microsoft-copilot-studio/create-custom-prompt", "Create a prompt"),
    learnDoc("microsoft-copilot-studio/prompts-overview", "Prompts overview"),
    learnDoc("microsoft-copilot-studio/prompt-node-workflow", "Use the prompt node in agent flows"),
    learnDoc("ai-builder/use-a-custom-prompt-in-flow", "Use your prompt in Power Automate")
  ]
};

export const publishAgentGuide: Guide = {
  slug: "copilot-studio-publish-agent-channels-sign-in",
  title: "Publish a Copilot Studio agent to Teams and websites, with the right sign-in",
  shortTitle: "Publish a Copilot Studio agent with sign-in",
  description: "Pick a Copilot Studio authentication option (No authentication, Authenticate with Microsoft or Authenticate manually), set up Entra ID sign-in, publish, and add the agent to Teams, Microsoft 365 Copilot, SharePoint and a website.",
  eyebrow: "Copilot Studio how-to",
  keywords: [
    "Copilot Studio publish agent",
    "Copilot Studio authentication options",
    "Authenticate with Microsoft Copilot Studio",
    "Authenticate manually Entra ID Copilot Studio",
    "Copilot Studio agent on website",
    "Copilot Studio Require users to sign in"
  ],
  published,
  updated: published,
  quickAnswer: "Choose sign-in under Settings > Security > Authentication. Authenticate with Microsoft, the default for new agents, signs users in automatically in Teams, SharePoint, Power Apps and Microsoft 365 Copilot. Use Authenticate manually with Microsoft Entra ID for a custom website or other channels. No authentication lets anyone with the link chat. Then select Publish, open Channels, and add the agent where users are. Republish after every change.",
  sections: [
    section(
      "options",
      "The three sign-in options",
      table(
        ["Option", "What it does", "Use it for"],
        ["Authenticate with Microsoft", "Signs users in with Entra ID automatically. Default for new agents", "Teams, Microsoft 365 Copilot, SharePoint and Power Apps"],
        ["Authenticate manually", "You configure an identity provider, such as an Entra ID app registration", "A custom website, mobile app or other channels where you need to know the user"],
        ["No authentication", "No sign-in at all", "Public FAQ agents with no private data"]
      ),
      note("With No authentication, anyone who has the link can chat with the agent. Microsoft recommends authentication, especially for internal agents. A Power Platform data policy can also block No authentication.")
    ),
    section(
      "variables",
      "What the agent knows about the user",
      table(
        ["Variable", "Authenticate with Microsoft", "Authenticate manually"],
        ["User.DisplayName", "Yes", "Yes"],
        ["User.Id", "Yes", "Yes"],
        ["User.IsLoggedIn", "In some channels, not Teams", "Yes"],
        ["User.AccessToken", "No", "Yes"]
      ),
      p("If you turn authentication off later, these variables become unknown and any topic that uses them breaks. Don't turn off agent sign-in while tools rely on the user's own credentials either, because those tools stop working.")
    ),
    section(
      "manual",
      "Set up Authenticate manually with Entra ID",
      ol(
        "In the Azure portal, create an app registration for your organization's directory only (single tenant), and copy its **Application (client) ID**.",
        "Under **Authentication**, add a **Web** platform with the Bot Framework redirect URI below, and tick **Access tokens** and **ID tokens**.",
        "Add a credential. Microsoft recommends a federated credential using the issuer and value Copilot Studio shows you. A client secret is the fallback.",
        "Under **API permissions**, add Microsoft Graph delegated permissions **openid** and **profile**, and grant admin consent.",
        "In Copilot Studio, go to **Settings** > **Security** > **Authentication**, choose **Authenticate manually**, pick the Microsoft Entra ID V2 provider that matches your credential, and enter the client ID.",
        "Set scopes to at least profile and openid, plus what your knowledge needs, then save."
      ),
      code(`https://token.botframework.com/.auth/web/redirect
https://europe.token.botframework.com/.auth/web/redirect   (European data residency)`, "Redirect URI"),
      table(
        ["Knowledge or data", "Add scope"],
        ["SharePoint", "Sites.Read.All and Files.Read.All"],
        ["Graph connectors", "ExternalItem.Read.All"],
        ["Dataverse", "Your environment URL followed by /user_impersonation"]
      ),
      p("Leave **Require users to sign in** on. It adds a read-only system topic that asks unauthenticated users to sign in, and sends them to the Escalate topic if sign-in fails. It also lets agent sharing control who in your organization can chat."),
      p("To test, publish, open the test pane, select **Login**, sign in, and paste the validation code into the chat.")
    ),
    section(
      "publish",
      "Publish",
      ul(
        "Select **Publish** and confirm. It can take a few minutes, and it updates every connected channel.",
        "New conversations get the new version. Open conversations end after 30 minutes of inactivity, and in Teams users can type start over.",
        "Every change, including authentication, only takes effect after you publish again."
      )
    ),
    section(
      "channels",
      "Add the agent to channels",
      p("Select **Channels** at the top of the agent. What's available depends on your authentication option and what admins allow."),
      table(
        ["Channel", "Notes"],
        ["Teams and Microsoft 365 Copilot", "Use the install link, **Open the agent in Teams**, or **Make the agent available to others**"],
        ["SharePoint", "Works with Authenticate with Microsoft"],
        ["Custom website", "Embed the agent in your own site. Use Authenticate manually or No authentication"],
        ["Demo website", "For trying the agent only. Don't share its URL with customers"],
        ["Mobile app, Facebook, WhatsApp, Azure Bot Service channels", "Need manual or no authentication, and extra setup per channel"]
      ),
      note("Agents that use Entra ID sign-in can't be embedded in Power BI reports through iframe visuals.")
    ),
    section(
      "tools",
      "When tools sign in as the user",
      p("Tools and connectors can run with the user's own credentials instead of the maker's. Those only work in some channels: custom websites, Teams (with single sign-on set up), Omnichannel live chat and SharePoint. They don't work in the demo website, Facebook, the mobile app or Azure Bot Service channels. In Teams without single sign-on, they always fail.")
    )
  ],
  faqs: [
    {
      question: "Which authentication option should I use in Copilot Studio?",
      answer: "Authenticate with Microsoft for Teams, Microsoft 365 Copilot and SharePoint. Authenticate manually with Entra ID for a custom website or other channels. No authentication only for public agents with no private data."
    },
    {
      question: "Why don't my Copilot Studio changes show up in Teams?",
      answer: "Changes only reach channels after you select Publish. Publishing can take a few minutes, and open conversations keep the old version until they end. In Teams, type start over to begin a new conversation."
    },
    {
      question: "Can I put a Copilot Studio agent on my website?",
      answer: "Yes, through the Custom website channel. Use Authenticate manually or No authentication. The demo website is only for testing."
    },
    {
      question: "How do I get the user's name in a Copilot Studio agent?",
      answer: "With authentication on, use the User.DisplayName system variable. Authenticate manually also gives User.AccessToken for calling APIs as the user."
    }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/copilot-studio-first-agent-topics-teams", label: "Your first Copilot Studio agent" },
    { href: "/guides/copilot-studio-knowledge-sources", label: "Copilot Studio knowledge sources" },
    { href: "/guides/copilot-studio-child-and-connected-agents", label: "Child and connected agents" }
  ],
  sources: [
    learnDoc("microsoft-copilot-studio/configuration-end-user-authentication", "Configure user authentication in Copilot Studio"),
    learnDoc("microsoft-copilot-studio/configuration-authentication-azure-ad", "Configure user authentication with Microsoft Entra ID"),
    learnDoc("microsoft-copilot-studio/configure-enduser-authentication", "Configure user authentication for tools"),
    learnDoc("microsoft-copilot-studio/publication-fundamentals-publish-channels", "Publish and deploy your agent")
  ]
};
