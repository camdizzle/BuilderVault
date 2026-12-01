import { code, learnDoc, note, ol, p, section, table, ul, type Guide } from "./types";

// Checked on 2026-12-01 against the Copilot Studio docs (Orchestrate agent behavior with generative AI, Apply
// generative orchestration capabilities, FAQ for using generative orchestration) and the Power Apps docs (Elastic
// tables for developers, Create and edit elastic tables, Tutorial: Write and register a plug-in, Write a plug-in,
// Analyze plug-in performance).

const published = "2026-12-01";

export const generativeOrchestrationGuide: Guide = {
  slug: "copilot-studio-generative-orchestration",
  title: "Copilot Studio generative orchestration: how the agent picks topics and tools",
  shortTitle: "Copilot Studio generative orchestration",
  description: "How generative orchestration in Copilot Studio chooses topics, tools, knowledge and other agents from their names and descriptions, how it asks for missing inputs, how it differs from classic trigger phrases, and how to write descriptions it follows.",
  eyebrow: "Copilot Studio how-to",
  keywords: [
    "Copilot Studio generative orchestration",
    "generative vs classic orchestration",
    "Copilot Studio topic description",
    "Copilot Studio agent chooses topic",
    "Copilot Studio tool description",
    "Copilot Studio activity map"
  ],
  published,
  updated: published,
  quickAnswer: "With generative orchestration, the agent reads the names and descriptions of your topics, tools, knowledge sources and connected agents, plans which ones answer the user, asks for any missing inputs, and writes the reply itself. Classic orchestration matches trigger phrases to one topic. New agents use generative by default. The biggest lever is clear, distinct names and one or two sentence descriptions that say what each item does and doesn't do.",
  sections: [
    section(
      "compare",
      "Generative vs classic orchestration",
      table(
        ["", "Generative", "Classic"],
        ["How a topic is picked", "From its name and description", "From its trigger phrases"],
        ["Tools (actions)", "Called on their own, from name and description", "Only called from inside a topic"],
        ["Knowledge", "Searched whenever it might help", "Used as a fallback when no topic matches"],
        ["One message, several needs", "Combines topics, tools and knowledge", "Picks a single topic"],
        ["Missing inputs", "Asks for them automatically", "Needs Question nodes"],
        ["The reply", "Written by the agent", "Written in Message nodes"]
      ),
      p("For example, \"I need store hours and my nearest store\" can run a store hours topic and a store locator topic in one turn. Under classic orchestration only one of them would run.")
    ),
    section(
      "switch",
      "Turn it on or off",
      ol(
        "Open the agent and go to **Settings**.",
        "In **Generative AI**, find **Orchestration**.",
        "Under **Use generative AI orchestration for your agent's responses?**, select **Yes** for generative or **No** for classic, then save."
      ),
      p("New agents start with generative orchestration. If an admin has turned it off for the environment, agents there can only use classic."),
      p("Once it's on, topic Trigger nodes show **The agent chooses** instead of **User says a phrase**, and you edit the topic's description there.")
    ),
    section(
      "descriptions",
      "Write names and descriptions it can follow",
      p("Microsoft says the descriptions of topics, tools, agents and knowledge are the most important factor in what the agent picks. Names count too, and inputs and outputs with clear names and descriptions help."),
      ul(
        "Give each item a short, specific name. \"Weather forecast for tomorrow\" beats \"Answer question\".",
        "Keep the description to one or two sentences in the present tense, saying what it does.",
        "Say what it doesn't do when two items are close, such as current weather versus tomorrow's forecast.",
        "Avoid jargon and internal codes the user would never type.",
        "A couple of example user phrasings in a description can help. Don't add a long list."
      ),
      table(
        ["Weak", "Better"],
        ["Name: Leave. Description: Leave stuff", "Name: Book annual leave. Description: Books annual or sick leave for the signed-in employee and confirms the dates."],
        ["Name: Orders. Description: Handles orders", "Name: Check order status. Description: Looks up the delivery status of one order by its order number. Doesn't change or cancel orders."]
      ),
      note("If two topics have similar descriptions, the agent picks one of them, and which one is unpredictable. Merge them or make the difference explicit.")
    ),
    section(
      "inputs",
      "Inputs, outputs and slot filling",
      p("Give a topic or tool inputs with friendly names and descriptions. When the user's message doesn't contain a value, the agent asks for it, using those names and descriptions to word the question."),
      ul(
        "Validate an input with a list of accepted values or a Power Fx formula.",
        "Closed list and regex custom entities aren't supported as inputs here. Use a Question node when you need them, or when the wording of a question must be exact.",
        "Topics can return output variables instead of sending messages. The agent then writes the final answer from them.",
        "A topic that sends its own answer should also return an output saying it answered, so the agent doesn't answer twice."
      )
    ),
    section(
      "instructions",
      "Agent instructions",
      p("The agent's instructions shape the plan it makes. Use them to set tone and format, and to say which tool to use for what. Refer to tools by their names, and only to tools the agent actually has."),
      code(`You help employees with HR questions.
Use "Book annual leave" to request time off, never to check balances.
Use "Check leave balance" before booking if the user asks how many days they have.
Answer in two or three sentences and link to the policy page when you use knowledge.`, "Example instructions")
    ),
    section(
      "test",
      "Test with the activity map",
      p("In the test pane, open the activity map to see the plan the agent made: which topics, tools and knowledge it chose, in what order, and which inputs it asked for. When it picks the wrong item, fix the names and descriptions before adding instructions."),
      p("Results can vary with the model the agent uses, so re-test after changing it.")
    ),
    section(
      "caveats",
      "Things to know",
      ul(
        "Generative orchestration can be slower than classic, because the planner may run several rounds.",
        "It uses the last 10 turns of the conversation as history. Reset Conversation doesn't clear that history by default. Use a Clear variable values node with the conversation history option.",
        "Conversational boosting and the Multiple Topics Matched system topic aren't used.",
        "Links from knowledge sources show as plain text.",
        "Microsoft's FAQ and its main article disagree on language support, so test in your language before you rely on it."
      )
    )
  ],
  faqs: [
    {
      question: "What is generative orchestration in Copilot Studio?",
      answer: "A mode where the agent plans its answer by choosing topics, tools, knowledge and connected agents from their names and descriptions, asks for missing inputs, and writes the reply itself. Classic orchestration matches trigger phrases to a single topic."
    },
    {
      question: "Why does my Copilot Studio agent pick the wrong topic?",
      answer: "Usually because topic names or descriptions are vague or overlap. Give each topic a specific name and a one or two sentence description that says what it does and doesn't do, then check the activity map."
    },
    {
      question: "Do trigger phrases still matter with generative orchestration?",
      answer: "No. With generative orchestration the agent chooses topics from their descriptions. Trigger phrases are used by classic orchestration."
    },
    {
      question: "How do I turn off generative orchestration?",
      answer: "Go to the agent's Settings, then Generative AI, and under Orchestration select No for using generative AI orchestration. The agent then uses classic orchestration."
    }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/copilot-studio-first-agent-topics-teams", label: "Your first Copilot Studio agent" },
    { href: "/guides/copilot-studio-knowledge-sources", label: "Copilot Studio knowledge sources" },
    { href: "/guides/copilot-studio-agent-call-power-automate-flow", label: "Call a flow from a Copilot Studio agent" }
  ],
  sources: [
    learnDoc("microsoft-copilot-studio/advanced-generative-actions", "Orchestrate agent behavior with generative AI"),
    learnDoc("microsoft-copilot-studio/guidance/generative-orchestration", "Apply generative orchestration capabilities"),
    learnDoc("microsoft-copilot-studio/faqs-generative-orchestration", "FAQ for using generative orchestration")
  ]
};

export const elasticTablesGuide: Guide = {
  slug: "dataverse-elastic-tables-vs-standard-tables",
  title: "Dataverse elastic tables vs standard tables: when to use each",
  shortTitle: "Elastic vs standard tables",
  description: "Decide between Dataverse elastic tables, built on Azure Cosmos DB for very high volumes, and standard tables. Covers partitioning, time to live, session consistency, no multi-row transactions, and the features elastic tables don't support.",
  eyebrow: "Dataverse how-to",
  keywords: [
    "Dataverse elastic tables",
    "elastic table vs standard table",
    "elastic table partitionid",
    "elastic table time to live",
    "Dataverse Cosmos DB table",
    "elastic table limitations"
  ],
  published,
  updated: published,
  quickAnswer: "Use an elastic table for very large, fast-growing or bursty data, such as IoT readings, logs or millions of coupons, where you mostly read rows by key and can live without multi-row transactions. Use a standard table for normal business data that needs relationships, joins, business rules, charts or transactions. Elastic tables run on Azure Cosmos DB, scale out automatically and can delete rows on their own with time to live.",
  sections: [
    section(
      "choose",
      "The short decision",
      table(
        ["Choose elastic when", "Choose standard when"],
        ["You write or read huge volumes, such as tens of millions of rows an hour", "Volumes are ordinary business data"],
        ["The workload is spiky or grows fast", "You need strong consistency for every reader"],
        ["The data shape changes often, or is semi-structured JSON", "You need relational modeling and complex joins"],
        ["Rows should expire on their own", "You need transactions across rows or tables, including in plug-ins"]
      ),
      p("Many apps use both. Microsoft's example keeps customers and offers in standard tables and puts millions of coupons in an elastic table linked to them.")
    ),
    section(
      "create",
      "Create an elastic table",
      ol(
        "In Power Apps, go to **Tables** and select **New table** > **Set advanced properties**.",
        "Enter a display name and plural name.",
        "Expand **Advanced options** and set **Type** to **Elastic**.",
        "Set any other properties and select **Save**."
      ),
      p("Elastic tables count toward your Dataverse log capacity.")
    ),
    section(
      "partition",
      "Partitioning",
      p("Every elastic table has a **Partition Id** column. Rows with the same value form a logical partition, and Cosmos DB spreads partitions across servers to scale."),
      ul(
        "If you don't set it, the primary key is used. That's a good choice for write-heavy tables and for rows you mostly fetch by id.",
        "If you set your own value, such as a device id, you must set it when the row is created. It can't change later.",
        "Pick a value with many distinct values that spreads rows evenly. Each logical partition holds up to 20 GB.",
        "With a custom partition value, the primary key alone isn't unique. A row is identified by the primary key plus the partition value."
      )
    ),
    section(
      "ttl",
      "Time to live",
      p("Elastic tables get a **Time to live** column, in seconds. Set it on a row and Dataverse deletes the row that long after it was last modified. Leave it empty and the row stays, like a standard table."),
      note("A row already copied to a data lake by Synapse Link isn't deleted there when its time to live expires.")
    ),
    section(
      "consistency",
      "Consistency and transactions",
      ul(
        "Reads are strongly consistent within one session. Another session may not see a change straight away.",
        "Developers keep a session by sending back the session token returned by each write. See the code below.",
        "There are no multi-row transactions. A change set in a batch request or an ExecuteTransaction request runs, but isn't all-or-nothing.",
        "A synchronous PostOperation plug-in that throws an error doesn't roll back the row it fired on. Put validation in PreValidation.",
        "Deep insert, creating related rows in the same request, isn't supported."
      ),
      code(`POST [org]/api/data/v9.2/contoso_sensordatas
→ response header  x-ms-session-token: <token>

GET [org]/api/data/v9.2/contoso_sensordatas(<id>)
MSCRM.SessionToken: <token>`, "Read your own write with the session token (Web API)")
    ),
    section(
      "supported",
      "What works and what doesn't",
      table(
        ["Works on elastic tables", "Not supported (as of the current docs)"],
        ["Create, read, update and delete, including bulk messages", "Business rules and business process flows"],
        ["One-to-many relationships, and many-to-one where the many side is a standard table", "Many-to-many relationships to standard tables"],
        ["User or organization ownership, column security", "Table sharing, access teams and queues"],
        ["Auditing, change tracking, mobile offline, Dataverse search", "Charts and the Dataverse connector for Power BI"],
        ["File columns", "Alternate keys and duplicate detection"],
        ["JSON columns you can query", "Calculated, rollup, formula and currency columns"]
      ),
      p("Queries can't filter on columns of related tables. If you often need that, copy the column you filter on into the elastic table.")
    ),
    section(
      "throughput",
      "Loading lots of data",
      p("Use the bulk messages CreateMultiple, UpdateMultiple and DeleteMultiple for big loads. Microsoft says they give about ten times the throughput within the same API limits.")
    )
  ],
  faqs: [
    {
      question: "What is a Dataverse elastic table?",
      answer: "A Dataverse table stored in Azure Cosmos DB instead of SQL. It scales out automatically for very high volumes, supports time to live and JSON columns, and has fewer relational features than a standard table."
    },
    {
      question: "When should I use an elastic table instead of a standard table?",
      answer: "When you have very large or bursty volumes, such as sensor data or logs, read rows mostly by key, and don't need multi-row transactions, joins, business rules or charts."
    },
    {
      question: "Do elastic tables support business rules?",
      answer: "No. Business rules, business process flows, charts, alternate keys, duplicate detection and calculated or rollup columns aren't supported on elastic tables."
    },
    {
      question: "How do I create an elastic table?",
      answer: "In Power Apps, select New table, then Set advanced properties, expand Advanced options and set Type to Elastic before you save."
    }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/dataverse-virtual-tables-sharepoint-sql", label: "Dataverse virtual tables" },
    { href: "/guides/dataverse-table-relationships-lookups-cascade", label: "Dataverse table relationships" },
    { href: "/errors/cannot-create-related-entities-elastic-table-deep-insert", label: "Cannot create related entities error" }
  ],
  sources: [
    learnDoc("power-apps/maker/data-platform/create-edit-elastic-tables", "Create and edit elastic tables"),
    learnDoc("power-apps/developer/data-platform/elastic-tables", "Elastic tables for developers")
  ]
};

export const firstPluginGuide: Guide = {
  slug: "dataverse-first-plug-in-step-by-step",
  title: "Your first Dataverse plug-in, step by step",
  shortTitle: "Your first Dataverse plug-in",
  description: "Write, sign, register and test a Dataverse plug-in in C#: create the project, implement IPlugin, register an assembly and step with the Plug-in Registration tool, then debug with system jobs and the plug-in trace log.",
  eyebrow: "Dataverse how-to",
  keywords: [
    "Dataverse plug-in tutorial",
    "first plug-in Dataverse C#",
    "Plug-in Registration tool register step",
    "IPlugin Execute example",
    "plug-in trace log Dataverse",
    "pac plugin init"
  ],
  published,
  updated: published,
  quickAnswer: "Create a .NET Framework class library, add the Microsoft.CrmSdk.CoreAssemblies NuGet package, and write a class that implements IPlugin. Sign the assembly, build it, and register it with the Plug-in Registration tool. Then register a step: the message (such as Create), the table, the stage and sync or async. Create a row to test, and check System Jobs or the plug-in trace log when it fails.",
  sections: [
    section(
      "before",
      "Before you start",
      ul(
        "Check you need a plug-in at all. A business rule or cloud flow is easier to own. See [Business rules vs cloud flows vs plug-ins](/guides/dataverse-business-rules-vs-flows-vs-plug-ins).",
        "You need the System Administrator or System Customizer role in a dev environment.",
        "Install Visual Studio and the Plug-in Registration tool. Power Platform CLI can install the tool and create the project for you.",
        "Don't build in production. Register in dev, then move it in a solution."
      ),
      p("This example creates a follow-up task one week after an account is created. Microsoft uses the same example in its tutorial.")
    ),
    section(
      "project",
      "Create the project",
      ol(
        "In Visual Studio, create a **Class Library (.NET Framework)** project on a supported framework version. The project name becomes the assembly name.",
        "Right-click the project, select **Manage NuGet Packages**, and install **Microsoft.CrmSdk.CoreAssemblies**.",
        "Rename Class1.cs to FollowupPlugin.cs."
      ),
      p("Or run this in an empty folder to get a ready-made project:"),
      code(`pac plugin init`, "Power Platform CLI"),
      note("Don't reference other DLLs you'd need to upload. Only your own assembly is registered. The SDK assemblies are already on the server.")
    ),
    section(
      "code",
      "Write the plug-in",
      p("A plug-in is a class with one method, Execute. Dataverse passes in a service provider that gives you the context of the event, a tracing service and a way to call Dataverse."),
      code(`using System;
using System.ServiceModel;
using Microsoft.Xrm.Sdk;

public class FollowupPlugin : IPlugin
{
    public void Execute(IServiceProvider serviceProvider)
    {
        var tracing = (ITracingService)serviceProvider.GetService(typeof(ITracingService));
        var context = (IPluginExecutionContext)serviceProvider.GetService(typeof(IPluginExecutionContext));

        if (!context.InputParameters.Contains("Target") || !(context.InputParameters["Target"] is Entity))
            return;

        var factory = (IOrganizationServiceFactory)serviceProvider.GetService(typeof(IOrganizationServiceFactory));
        var service = factory.CreateOrganizationService(context.UserId);

        try
        {
            var task = new Entity("task");
            task["subject"] = "Send e-mail to the new customer.";
            task["scheduledend"] = DateTime.Now.AddDays(7);

            if (context.OutputParameters.Contains("id"))
            {
                var accountId = new Guid(context.OutputParameters["id"].ToString());
                task["regardingobjectid"] = new EntityReference("account", accountId);
            }

            tracing.Trace("FollowupPlugin: creating the task.");
            service.Create(task);
        }
        catch (FaultException<OrganizationServiceFault> ex)
        {
            throw new InvalidPluginExecutionException("An error occurred in FollowupPlugin.", ex);
        }
    }
}`, "FollowupPlugin.cs"),
      ul(
        "**Target** holds the row being created or updated.",
        "On Create, the new row's id is in OutputParameters once the row exists, so read it in PostOperation.",
        "Keep the class stateless. Dataverse caches and reuses the instance, so don't store data in fields.",
        "Throw InvalidPluginExecutionException to show the user a message and, in a synchronous step, cancel the operation."
      )
    ),
    section(
      "sign",
      "Sign and build",
      ol(
        "Open the project's **Properties** and go to **Signing**.",
        "Tick **Sign the assembly**, choose **New** in the key file list, give it a name and clear the password option.",
        "Build with F6. The DLL is in the project's bin\\Debug folder."
      )
    ),
    section(
      "register",
      "Register the assembly and a step",
      ol(
        "Open the Plug-in Registration tool and sign in to your dev environment.",
        "Select **Register** > **New Assembly** and browse to your DLL.",
        "Keep isolation mode **Sandbox** and location **Database**, then select **Register Selected Plug-ins**.",
        "Right-click your plug-in class and select **Register New Step**.",
        "Set **Message** to Create, **Primary Entity** to account, **Stage** to PostOperation and **Execution Mode** to Asynchronous, then register it."
      ),
      table(
        ["Setting", "What it means"],
        ["Message", "The operation that fires it, such as Create, Update or Delete"],
        ["Primary Entity", "The table"],
        ["Stage", "PreValidation, PreOperation or PostOperation"],
        ["Execution Mode", "Synchronous makes the user wait. Asynchronous runs as a system job afterwards"],
        ["Filtering attributes (Update only)", "Only fire when these columns change"]
      ),
      note("The assembly and step go into the Default Solution. Add both to your own unmanaged solution before you move them to test or production.")
    ),
    section(
      "test",
      "Test and debug",
      ol(
        "Create an account in a model-driven app.",
        "After a moment, open it and check the **Activities** timeline for the new task.",
        "If there's no task, open **System Jobs** in advanced settings, filter by Account, and open the failed job to read its error and trace.",
        "For trace output from every run, set **Enable logging to plug-in trace log** to **All** in system settings, then read the **Plug-In Trace Log** records."
      ),
      code(`GET [org]/api/data/v9.2/plugintracelogs?$select=messageblock&$filter=typename eq 'FollowupPlugin'`, "Read trace messages with the Web API"),
      p("Use **All** only while you debug. Set it back to **Exception** or **Off** afterwards.")
    ),
    section(
      "rules",
      "Rules that keep plug-ins healthy",
      ul(
        "A message operation, including all its plug-ins, must finish within 2 minutes or Dataverse throws a timeout.",
        "Keep synchronous plug-ins short, and move slow work to asynchronous steps or cloud flows.",
        "Use filtering attributes on Update steps so the plug-in doesn't fire on every save.",
        "Check context.Depth if your plug-in updates the same table, to stop it calling itself in a loop.",
        "Write useful trace messages. They're the main way to see what happened in production."
      )
    )
  ],
  faqs: [
    {
      question: "How do I create a Dataverse plug-in?",
      answer: "Create a .NET Framework class library, add the Microsoft.CrmSdk.CoreAssemblies package, implement IPlugin, sign and build the assembly, then register it and a step with the Plug-in Registration tool."
    },
    {
      question: "Should my plug-in be synchronous or asynchronous?",
      answer: "Use synchronous when the logic must finish before the save and may need to cancel it. Use asynchronous for anything that can happen afterwards, so users don't wait."
    },
    {
      question: "Where do I see plug-in errors?",
      answer: "For asynchronous steps, open the failed system job. For trace output, turn on the plug-in trace log in system settings and read the Plug-In Trace Log records."
    },
    {
      question: "How long can a Dataverse plug-in run?",
      answer: "The whole message operation, including its synchronous and asynchronous plug-ins, must finish within 2 minutes, or Dataverse throws a timeout exception."
    }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/dataverse-business-rules-vs-flows-vs-plug-ins", label: "Business rules vs flows vs plug-ins" },
    { href: "/guides/power-platform-managed-vs-unmanaged-solutions", label: "Managed vs unmanaged solutions" },
    { href: "/guides/model-driven-xrm-webapi-related-rows", label: "Xrm.WebApi for related rows" }
  ],
  sources: [
    learnDoc("power-apps/developer/data-platform/tutorial-write-plug-in", "Tutorial: Write and register a plug-in"),
    learnDoc("power-apps/developer/data-platform/write-plug-in", "Write a plug-in"),
    learnDoc("power-apps/developer/data-platform/register-plug-in", "Register a plug-in"),
    learnDoc("power-apps/developer/data-platform/analyze-performance", "Analyze plug-in performance")
  ]
};
