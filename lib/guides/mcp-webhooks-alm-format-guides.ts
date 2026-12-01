import { code, learnDoc, note, ol, p, section, table, tool, ul, type Guide } from "./types";

// Checked on 2026-12-01 against the Power Apps docs (Use webhooks, Register a webhook, Azure Service Bus
// integration, Configure Azure integration, Work with Dataverse data in your Azure solution), the Copilot Studio
// docs and the SharePoint column formatting docs listed in each guide's sources.

const published = "2026-12-01";

export const webhooksServiceBusGuide: Guide = {
  slug: "dataverse-webhooks-azure-service-bus",
  title: "Dataverse webhooks vs Azure Service Bus: send events to other systems",
  shortTitle: "Dataverse webhooks and Service Bus",
  description: "Send Dataverse create, update and delete events to an external service with a webhook or an Azure Service Bus queue or topic. Compare the two, register them with the Plug-in Registration tool, choose authentication, and debug failures.",
  eyebrow: "Dataverse how-to",
  keywords: [
    "Dataverse webhook",
    "Dataverse Azure Service Bus",
    "Register New WebHook Plug-in Registration tool",
    "Dataverse service endpoint",
    "webhook vs service bus Dataverse",
    "Dataverse Azure Function webhook"
  ],
  published,
  updated: published,
  quickAnswer: "Both send the details of a Dataverse operation, such as an update to a contact, to code outside Dataverse without you writing a plug-in. A webhook posts JSON to your URL, such as an Azure Function, and can run synchronously or asynchronously. Azure Service Bus puts the same data on a queue or topic, handles high volumes and retries, but is asynchronous only. Register either in the Plug-in Registration tool, then add a step for the message and table.",
  sections: [
    section(
      "compare",
      "Webhook or Service Bus?",
      table(
        ["", "Webhook", "Azure Service Bus"],
        ["Where data goes", "An HTTPS POST to your URL", "A queue, topic or other Service Bus contract"],
        ["Sync or async", "Both", "Asynchronous only"],
        ["Scale", "Only as far as your web service can keep up", "Built for high volumes, with full queuing"],
        ["Receiver", "Any language or host that accepts a POST", "A listener app reading from Service Bus"],
        ["Security", "A key in a header or query string", "Shared access signature (SAS) rules in Azure"]
      ),
      p("Not a developer? A Power Automate flow with the Dataverse trigger, or [business events](/guides/dataverse-business-events-when-an-action-is-performed), often does the same job without Azure.")
    ),
    section(
      "webhook",
      "Register a webhook",
      ol(
        "Build the receiving endpoint, such as an Azure Function, and decide how it checks callers.",
        "In the Plug-in Registration tool, select **Register** > **Register New WebHook**.",
        "Enter a **Name**, the **Endpoint URL** and the **Authentication** type with its key values. Only ports 443 (HTTPS) and 80 are supported.",
        "Right-click the webhook and **Register New Step**: pick the message (such as Update), the table, filtering columns, stage and execution mode.",
        "Change a row and check that your endpoint received the request."
      ),
      table(
        ["Authentication", "What Dataverse sends"],
        ["WebhookKey", "A query string named code with your value. Fits Azure Functions"],
        ["HttpHeader", "One or more key value pairs in the request headers"],
        ["HttpQueryString", "One or more key value pairs in the query string"]
      ),
      note("Your endpoint must reject requests whose key doesn't match. Dataverse sends the key, but checking it is your code's job.")
    ),
    section(
      "payload",
      "What your endpoint receives",
      p("The body is JSON for the operation's execution context, the same data a plug-in gets: the message, the table, the user, and the Target row with the columns that changed. Headers also tell you where it came from."),
      table(
        ["Header", "Contains"],
        ["x-ms-dynamics-organization", "The environment's domain name"],
        ["x-ms-dynamics-entity-name", "The table's logical name"],
        ["x-ms-dynamics-request-name", "The message, such as Update"],
        ["x-ms-dynamics-msg-size-exceeded", "Only sent when the payload is over 256 KB"]
      ),
      code(`{
  "MessageName": "Update",
  "PrimaryEntityName": "contact",
  "InputParameters": [{
    "key": "Target",
    "value": { "Attributes": [ { "key": "firstname", "value": "James" } ] }
  }]
}`, "Shortened webhook body")
    ),
    section(
      "servicebus",
      "Send events to Azure Service Bus",
      ol(
        "In Azure, create the Service Bus namespace and a queue or topic, and set up SAS rules that let Dataverse send.",
        "In the Plug-in Registration tool, register a **Service Endpoint** with the connection details and the contract, such as Queue or Topic.",
        "Choose the message format: .NET binary, JSON or XML. Use JSON for non-.NET listeners.",
        "Register a step on the endpoint for the message and table, as you would for a plug-in.",
        "Write a listener that reads messages from the queue or a topic subscription."
      ),
      table(
        ["Contract", "Behaviour"],
        ["Queue", "Messages wait until a listener reads them. No active listener needed"],
        ["Topic", "Like a queue, but several subscribers each get a copy"],
        ["One-way and two-way", "Need an active listener. Two-way returns a string to Dataverse"],
        ["Event Hubs", "Sends to Azure Event Hubs for streaming and analytics"]
      ),
      note("If the payload is over 192 KB, Dataverse drops InputParameters, images and the parent context to make it fit. If it still doesn't fit, the message isn't sent.")
    ),
    section(
      "debug",
      "Retries and debugging",
      ul(
        "A webhook waits 60 seconds. Anything other than a 2xx response fails, and Dataverse only retries once, for 502, 503 and 504.",
        "Asynchronous webhook and Service Bus failures appear in **System Jobs** with a Failed status reason. Open the job to see the error.",
        "Tick the option to delete successful system jobs so they don't fill up the database.",
        "A synchronous step sends the data straight away. If the save fails afterwards, the row rolls back but the message has already gone, so receivers must cope with events for changes that didn't stick.",
        "Use filtering columns on Update steps so you only send events for the columns you care about."
      )
    )
  ],
  faqs: [
    {
      question: "What is the difference between a Dataverse webhook and Azure Service Bus?",
      answer: "A webhook posts JSON straight to your URL and can run synchronously or asynchronously. Service Bus puts the data on a queue or topic, scales to high volumes and is asynchronous only."
    },
    {
      question: "How do I register a webhook in Dataverse?",
      answer: "Use the Plug-in Registration tool: Register New WebHook with a name, endpoint URL and authentication, then register a step for the message and table that should call it."
    },
    {
      question: "Why does my Dataverse webhook fail?",
      answer: "The endpoint must answer with a 2xx status within 60 seconds. Check System Jobs for asynchronous steps, and check your endpoint's logs and key validation."
    },
    {
      question: "Can I send Dataverse events to Azure Service Bus without code?",
      answer: "Yes, mostly. Register a service endpoint and a step with the Plug-in Registration tool. You still need a listener application to read the messages."
    }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/dataverse-business-events-when-an-action-is-performed", label: "Dataverse business events" },
    { href: "/guides/dataverse-first-plug-in-step-by-step", label: "Your first Dataverse plug-in" },
    { href: "/guides/dataverse-business-rules-vs-flows-vs-plug-ins", label: "Business rules vs flows vs plug-ins" }
  ],
  sources: [
    learnDoc("power-apps/developer/data-platform/use-webhooks", "Use webhooks to create external handlers for server events"),
    learnDoc("power-apps/developer/data-platform/register-web-hook", "Register a webhook"),
    learnDoc("power-apps/developer/data-platform/azure-integration", "Azure Service Bus integration"),
    learnDoc("power-apps/developer/data-platform/configure-azure-integration", "Configure Azure integration with Dataverse")
  ]
};

export const mcpGuide: Guide = {
  slug: "copilot-studio-mcp-server-tools",
  title: "Add an MCP server to a Copilot Studio agent",
  shortTitle: "MCP servers in Copilot Studio",
  description: "Connect a Model Context Protocol (MCP) server to a Copilot Studio agent so it can use the server's tools and resources. Covers the onboarding wizard, API key and OAuth 2.0 sign-in, the custom connector route, data policies and trust.",
  eyebrow: "Copilot Studio how-to",
  keywords: [
    "Copilot Studio MCP",
    "Model Context Protocol Copilot Studio",
    "add MCP server to agent",
    "MCP custom connector",
    "x-ms-agentic-protocol mcp-streamable-1.0",
    "MCP tools resources Copilot Studio"
  ],
  published,
  updated: published,
  quickAnswer: "Turn on generative orchestration, then go to the agent's Tools page and select Add a tool > New tool > Model Context Protocol. Enter a server name, a description the agent will use to decide when to call it, and the server URL. Pick None, API key or OAuth 2.0 authentication, create the connection and select Add to agent. The server's tools and resources then appear in the agent, and changes on the server flow through automatically.",
  sections: [
    section(
      "what",
      "What MCP gives an agent",
      p("MCP is an open standard for exposing tools and data to AI models. An MCP server publishes a list of what it can do, and the agent reads that list instead of you configuring each action by hand."),
      table(
        ["MCP item", "In Copilot Studio"],
        ["Tools", "Functions the agent can call to do something, such as create a ticket. Supported"],
        ["Resources", "File-like data the agent can read for context. Supported"],
        ["Prompts", "Part of the MCP standard, but not supported in Copilot Studio"]
      ),
      p("When the server adds, changes or removes tools, the agent picks up the change automatically. You don't re-import anything.")
    ),
    section(
      "before",
      "Before you start",
      ul(
        "Turn on [generative orchestration](/guides/copilot-studio-generative-orchestration). MCP doesn't work without it.",
        "The server must use the Streamable HTTP transport. Copilot Studio stopped supporting SSE for MCP after August 2025.",
        "Only connect to servers you trust. You're responsible for what the agent can reach through them.",
        "Check your environment's data policies. If a policy restricts connectors, it also restricts the MCP server and its tools."
      )
    ),
    section(
      "wizard",
      "Add a server with the wizard",
      ol(
        "Open the agent and go to **Tools**.",
        "Select **Add a tool** > **New tool**, then **Model Context Protocol** under **Create new**.",
        "Enter the **Server name** and **Server description**. Write the description like a tool description: what the server does and when to use it.",
        "Enter the **Server URL**.",
        "Choose the authentication type, fill in its fields, and select **Create**.",
        "Create a new connection, then select **Add to agent**."
      ),
      table(
        ["Authentication", "What you provide"],
        ["None", "Nothing. Only for servers with no private data"],
        ["API key", "Where the key goes (header or query) and the parameter name. Each user or the maker supplies the key in the connection"],
        ["OAuth 2.0", "Dynamic discovery, dynamic or manual. Manual needs client ID, client secret, authorization URL, token URL and refresh URL"]
      ),
      note("With OAuth 2.0, Copilot Studio gives you a callback URL after you add the server. Add it to the app registration on the identity provider, or sign-in fails.")
    ),
    section(
      "connector",
      "Or connect through a custom connector",
      p("If you manage connectors centrally, create a custom connector instead. From **Tools** > **Add a tool** > **New tool** > **Custom connector**, Power Apps opens. Import an OpenAPI 2.0 file whose POST operation is marked as MCP:"),
      code(`swagger: '2.0'
info:
  title: Contoso tickets MCP
  version: 1.0.0
host: mcp.contoso.com
basePath: /
schemes:
  - https
paths:
  /mcp:
    post:
      summary: Contoso tickets MCP server
      x-ms-agentic-protocol: mcp-streamable-1.0
      operationId: InvokeMCP
      responses:
        '200':
          description: Success`, "OpenAPI file for an MCP custom connector"),
      p("The connector can then ship in a solution and be shared like any other connector. See [custom connectors](/guides/power-automate-custom-connector-quick-start) for the general steps.")
    ),
    section(
      "use",
      "Use and test it",
      ul(
        "The agent decides when to call the server's tools from their names and descriptions, together with the server description you wrote.",
        "Test in the test pane and open the activity map to see which tool ran and with what inputs.",
        "If the agent picks the wrong tool, improve the server description, or the tool descriptions on the server itself.",
        "To build your own server, use the official MCP SDKs and expose it over Streamable HTTP with API key or OAuth 2.0."
      )
    )
  ],
  faqs: [
    {
      question: "Does Copilot Studio support MCP?",
      answer: "Yes. Agents can use tools and resources from MCP servers that use the Streamable HTTP transport. Generative orchestration must be on. MCP prompts aren't supported."
    },
    {
      question: "How do I add an MCP server in Copilot Studio?",
      answer: "Go to Tools, select Add a tool, New tool, then Model Context Protocol. Enter the server name, description and URL, choose authentication, create the connection and add it to the agent."
    },
    {
      question: "Why won't my MCP server connect to Copilot Studio?",
      answer: "Check it uses Streamable HTTP, not SSE, that the authentication details match, that the OAuth callback URL is registered, and that no data policy blocks it."
    },
    {
      question: "Do data loss prevention policies apply to MCP servers?",
      answer: "Yes. If a data policy regulates Power Platform connectors, it also regulates the MCP server and its tools for your agent."
    }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/copilot-studio-generative-orchestration", label: "Copilot Studio generative orchestration" },
    { href: "/guides/power-automate-custom-connector-quick-start", label: "Custom connector quick start" },
    { href: "/guides/copilot-studio-child-and-connected-agents", label: "Child and connected agents" }
  ],
  sources: [
    learnDoc("microsoft-copilot-studio/agent-extend-action-mcp", "Extend your agent with Model Context Protocol"),
    learnDoc("microsoft-copilot-studio/mcp-add-existing-server-to-agent", "Connect your agent to an existing MCP server"),
    learnDoc("microsoft-copilot-studio/mcp-create-new-server", "Create a new MCP server")
  ]
};

export const copilotAlmGuide: Guide = {
  slug: "copilot-studio-agent-alm-solutions",
  title: "Move Copilot Studio agents between environments with solutions",
  shortTitle: "Copilot Studio agents in solutions (ALM)",
  description: "Put a Copilot Studio agent in a custom solution, add its topics, flows, connection references and environment variables, export it from dev, import it into test and production, and redo the settings that don't travel.",
  eyebrow: "Copilot Studio how-to",
  keywords: [
    "Copilot Studio ALM",
    "export Copilot Studio agent solution",
    "import Copilot Studio agent",
    "Copilot Studio preferred solution",
    "Copilot Studio agent pipelines",
    "Copilot Studio add required objects"
  ],
  published,
  updated: published,
  quickAnswer: "Agents start in the default solution, which you can't move between environments. Create a custom solution, set it as the preferred solution, and add the agent with Add existing > Agent. Use Add required objects to bring in its topics and flows, and add environment variables and connection references. Export from dev, import into the next environment, then set up authentication again and publish. Pipelines can automate the export and import.",
  sections: [
    section(
      "setup",
      "Set up a solution for your agents",
      ol(
        "In Copilot Studio, open the solution explorer and create a solution with your own publisher.",
        "Select **Set preferred solution** and pick it, so new agents are created there instead of the default solution.",
        "For an existing agent, open your solution, select **Add existing** > **Agent** > **Agent**, pick the agent and select **Add**.",
        "Open **Objects** > **Agents**, select the three dots on the agent, then **Advanced** > **Add required objects** to bring in its topics and flows.",
        "Add environment variables with **Add existing** > **More** > **Environment variable**, and add connection references the same way."
      ),
      p("See [managed vs unmanaged solutions](/guides/power-platform-managed-vs-unmanaged-solutions) and [connection references and environment variables](/guides/power-platform-connection-references-environment-variables) for the background.")
    ),
    section(
      "move",
      "Export and import",
      ol(
        "In dev, open the solution explorer, select your unmanaged solution and **Export solution**. Choose managed for test and production.",
        "If the agent uses custom connectors, import those first, in their own solution.",
        "In the target environment, select **Import solution**, pick the file and set the connection references and environment variable values when asked.",
        "If the import fails, select **Download log file**. The usual cause is a missing required component, so go back and run Add required objects."
      ),
      p("A managed solution can't be exported again, so always export from the unmanaged copy in dev.")
    ),
    section(
      "after",
      "After import: what to redo",
      table(
        ["Item", "What to do"],
        ["User authentication", "Configure it again in the target environment"],
        ["Channels", "Channel details arrive empty. Set up Teams, website and other channels again"],
        ["Publishing", "Publish the imported agent before you share it"],
        ["Agent icon", "Can take up to 24 hours to show everywhere"],
        ["Comments on topics and nodes", "Not exported"]
      ),
      note("Some knowledge sources and components stored separately in Dataverse may not come across. Test the imported agent's answers before you share it.")
    ),
    section(
      "pipelines",
      "Automate it with pipelines",
      p("Power Platform pipelines move solutions from dev to test to production for you, with optional approvals. You'll find them under **Pipelines** in the solution explorer. See [Power Platform pipelines](/guides/power-platform-pipelines-guide).")
    ),
    section(
      "rules",
      "Rules that prevent failed imports",
      ul(
        "Change topics in the Copilot Studio editor only. Editing or removing agent components straight in the solution makes export and import fail.",
        "Don't use periods in topic names. A solution with such an agent can't be exported.",
        "Removing an agent from a solution doesn't remove its components. Remove those separately.",
        "Agents with more than 250 topics or 100 entities should use Microsoft's classic export path."
      )
    )
  ],
  faqs: [
    {
      question: "How do I move a Copilot Studio agent to another environment?",
      answer: "Add the agent and its required objects to a custom solution, export it from the source environment, and import it into the target. Then set up authentication and channels again and publish."
    },
    {
      question: "Why is my Copilot Studio agent in the default solution?",
      answer: "New agents go to the default solution unless you set a preferred solution. Create a custom solution, set it as preferred, and add existing agents to it."
    },
    {
      question: "Why did my Copilot Studio solution import fail?",
      answer: "Most often the solution is missing a required component. Download the log file, then use Add required objects on the agent in dev and export again."
    },
    {
      question: "Does authentication come across when I import an agent?",
      answer: "No. Configure user authentication again in the target environment, set up channels, and publish the agent."
    }
  ],
  relatedTools: ["deployment-settings-generator", "solution-layering-checklist-generator"],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/power-platform-pipelines-guide", label: "Power Platform pipelines" },
    { href: "/guides/power-platform-managed-vs-unmanaged-solutions", label: "Managed vs unmanaged solutions" },
    { href: "/guides/copilot-studio-publish-agent-channels-sign-in", label: "Publish an agent with sign-in" }
  ],
  sources: [
    learnDoc("microsoft-copilot-studio/authoring-solutions-overview", "Create and manage solutions in Copilot Studio"),
    learnDoc("microsoft-copilot-studio/authoring-solutions-import-export", "Export and import agents using solutions")
  ]
};

export const columnFormattingGuide: Guide = {
  slug: "sharepoint-json-column-formatting",
  title: "SharePoint and Microsoft Lists JSON column formatting, with examples",
  shortTitle: "SharePoint JSON column formatting",
  description: "Format SharePoint and Microsoft Lists columns with JSON: colour a status, flag overdue dates, show people and links, reference other columns by internal name, and know which column types and features are supported.",
  eyebrow: "Power Platform how-to",
  keywords: [
    "SharePoint column formatting JSON",
    "Microsoft Lists format this column",
    "conditional formatting SharePoint list",
    "sp-field-severity",
    "@currentField @now @me",
    "SharePoint overdue date red"
  ],
  published,
  updated: published,
  quickAnswer: "Open the column's menu, then Column settings > Format this column, switch to Advanced mode and paste JSON. Each element has an elmType such as div or span, txtContent for its text, and style or attributes for its look. Use @currentField for the column's value, [$InternalName] for other columns in the row, and @now or @me for today and the current user. Formatting changes only how the list looks, never the data.",
  sections: [
    section(
      "start",
      "Open the formatting pane",
      ol(
        "In the list, open the drop-down on the column header.",
        "Select **Column settings** > **Format this column**.",
        "Use the simple options, or select **Advanced mode** to write JSON.",
        "Paste or type JSON, select **Preview**, then **Save**."
      ),
      ul(
        "Anyone who can create and manage views in the list can format columns.",
        "Formatting only changes the display. The stored values, and what Power Apps and flows see, stay the same.",
        "The editor checks your JSON against the schema and suggests properties as you type."
      ),
      tool("sharepoint-column-formatting-builder", "Build the JSON from a few choices instead of writing it by hand.")
    ),
    section(
      "status",
      "Example: colour a status column",
      p("This shows a coloured background and an icon based on a Choice column's value. The sp-field-severity classes give the theme's good, warning and blocked colours."),
      code(`{
  "$schema": "https://developer.microsoft.com/json-schemas/sp/v2/column-formatting.schema.json",
  "elmType": "div",
  "attributes": {
    "class": "=if(@currentField == 'Done', 'sp-field-severity--good', if(@currentField == 'In progress', 'sp-field-severity--low', if(@currentField == 'Blocked', 'sp-field-severity--blocked', ''))) + ' ms-fontColor-neutralSecondary'"
  },
  "children": [
    {
      "elmType": "span",
      "style": { "padding": "0 4px" },
      "attributes": {
        "iconName": "=if(@currentField == 'Done', 'CheckMark', if(@currentField == 'Blocked', 'ErrorBadge', 'Forward'))"
      }
    },
    { "elmType": "span", "txtContent": "@currentField" }
  ]
}`, "Status with colour and icon")
    ),
    section(
      "overdue",
      "Example: flag overdue dates",
      p("Dates compare directly with @now. To add days, add milliseconds: one day is 86400000."),
      code(`{
  "$schema": "https://developer.microsoft.com/json-schemas/sp/v2/column-formatting.schema.json",
  "elmType": "div",
  "txtContent": "@currentField",
  "style": {
    "color": "=if([$DueDate] <= @now && [$Status] != 'Done', '#a4262c', '')",
    "font-weight": "=if([$DueDate] <= @now + 604800000, '600', '400')"
  }
}`, "Red when overdue, bold when due within 7 days")
    ),
    section(
      "syntax",
      "The building blocks",
      table(
        ["Item", "Meaning"],
        ["elmType", "The element: div, span, a, img, svg, path, button, p or filepreview"],
        ["txtContent", "The text to show. If set, children are ignored"],
        ["style", "CSS properties from an allowed list, such as color and background-color"],
        ["attributes", "Allowed attributes only, such as class, href, target, title and iconName"],
        ["children", "Nested elements"],
        ["@currentField", "This column's value"],
        ["[$InternalName]", "Another column in the same row. It must be in the current view"],
        ["@me and @now", "The current user's email, and the current date and time"]
      ),
      p("Expressions can be Excel-style strings that start with =, as above, or the older operator and operands objects. Excel-style needs SharePoint Online or Server Subscription Edition 22H2 or later.")
    ),
    section(
      "names",
      "Internal names and complex columns",
      ul(
        "Refer to other columns by internal name, not display name. A space becomes _x0020_, so Due Date may be Due_x0020_Date. See the [internal name helper](/tools/sharepoint-internal-name-helper).",
        "Person columns: @currentField.title for the name and @currentField.email for the email. Also id, picture, department and jobTitle.",
        "Lookup columns: @currentField.lookupValue for the text and @currentField.lookupId for the id.",
        "Multi-value person, lookup and choice columns can loop with forEach.",
        "Hyperlink columns: @currentField.desc for the description."
      )
    ),
    section(
      "actions",
      "Buttons, flows and inline editing",
      ul(
        "A button with customRowAction can open the item, share it, delete it, or run a flow with executeFlow and the flow's id.",
        "setValue updates columns on the item without opening a form, such as setting Status to Done.",
        "inlineEditField lets users edit text, number, date, choice, person and lookup values in the grid, if they can edit the item."
      )
    ),
    section(
      "limits",
      "Limits",
      ul(
        "Not supported: the file name in document libraries, retention labels, sealed columns, and multi-line text with enhanced rich text.",
        "Links can only use http, https, mailto and tel.",
        "Images from outside your tenant are blocked unless the site allows them.",
        "No script. For custom code, developers use an SPFx field customizer.",
        "Columns you reference with [$Name] must be in the view, or the value is empty."
      )
    )
  ],
  faqs: [
    {
      question: "How do I format a SharePoint column with JSON?",
      answer: "Open the column header menu, select Column settings, Format this column, then Advanced mode. Paste the JSON, preview it and save."
    },
    {
      question: "How do I make an overdue date red in a SharePoint list?",
      answer: "Set the style color with an expression that compares the date to @now, such as if the due date is less than or equal to @now then a red hex colour, otherwise empty."
    },
    {
      question: "Why does my column formatting show nothing for another column?",
      answer: "Use the internal name in [$InternalName], and make sure that column is included in the current view."
    },
    {
      question: "Does column formatting change the data?",
      answer: "No. It only changes how values are displayed. Unless you add setValue or inline editing, the data is untouched."
    }
  ],
  relatedTools: ["sharepoint-column-formatting-builder", "sharepoint-internal-name-helper"],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/sharepoint-internal-column-names-power-automate", label: "SharePoint internal column names" },
    { href: "/guides/power-apps-customize-sharepoint-list-form", label: "Customize a SharePoint list form" },
    { href: "/guides/power-automate-sharepoint-quick-start", label: "Power Automate with SharePoint" }
  ],
  sources: [
    { href: "https://learn.microsoft.com/en-us/sharepoint/dev/declarative-customization/column-formatting", label: "Use column formatting to customize SharePoint" },
    { href: "https://learn.microsoft.com/en-us/sharepoint/dev/declarative-customization/formatting-syntax-reference", label: "Formatting syntax reference" },
    { href: "https://learn.microsoft.com/en-us/sharepoint/dev/declarative-customization/formatting-advanced", label: "Advanced formatting concepts" }
  ]
};
