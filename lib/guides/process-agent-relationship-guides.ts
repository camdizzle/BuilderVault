import { code, learnDoc, note, ol, p, section, table, ul, type Guide } from "./types";

// Checked on 2026-11-30 against the Power Automate docs (Business process flows overview, Tutorial: Create a
// business process flow), the Power Apps docs (Dataverse table relationships, Create and edit 1:N relationships,
// Create many-to-many relationships, Create a relationship between tables), and the Copilot Studio docs listed in
// the agent flow guide's sources.

const published = "2026-11-30";

export const businessProcessFlowsGuide: Guide = {
  slug: "dataverse-business-process-flows",
  title: "Business process flows: guide users through stages in a model-driven app",
  shortTitle: "Business process flows",
  description: "Build a business process flow for a Dataverse table: stages, steps, required steps, branches, security roles and activation, plus the limits, the Yes/No gotcha and how to react to stage changes with a cloud flow.",
  eyebrow: "Dataverse how-to",
  keywords: [
    "business process flow",
    "create business process flow Power Apps",
    "business process flow stages steps",
    "business process flow branching",
    "business process flow security roles",
    "business process flow required step"
  ],
  published,
  updated: published,
  quickAnswer: "A business process flow is a bar of stages across the top of a model-driven form, each with steps that map to columns. In a solution, select New > Automation > Process > Business process flow, pick the table, add stages and steps, mark the steps people must fill as Required, then Validate, Activate, and give users' security roles access to it. Only System Administrator and System Customizer can see a new one until you do.",
  sections: [
    section(
      "what",
      "What a business process flow does",
      p("A business process flow shows the stages of a process, such as Submit, Review, Order and Deliver, at the top of the form. Each stage holds steps, and each step is a column the user fills in. Users move on with **Next Stage**."),
      table(
        ["It does", "It doesn't"],
        ["Show where a record is in the process", "Run logic by itself. Pair it with business rules, flows or form scripts"],
        ["Block the next stage until required steps are filled", "Replace security. It guides users, it doesn't stop them editing the form"],
        ["Span up to five tables, such as Request then Order", "Work in canvas apps. It's a model-driven feature"],
        ["Store each record's progress in its own table, for views and charts", "Keep its name in sync. Existing records keep the name they started with"]
      ),
      p("It suits processes people follow on the same record over days or weeks. For a single sign-off, an [approval flow](/guides/power-automate-approvals-quick-start) is simpler.")
    ),
    section(
      "license",
      "Before you start",
      ul(
        "A Dataverse table for the process, such as the Equipment Request table from [your first model-driven app](/guides/power-apps-build-first-model-driven-app). All custom tables support business process flows.",
        "A Power Apps or Power Automate per user license, or a Dynamics 365 license with business process flow rights, to create one.",
        "A solution to build it in. Since August 2022 you can't create them from Power Automate outside a solution."
      )
    ),
    section(
      "create",
      "Create the flow",
      ol(
        "In **Solutions**, open your solution and select **New** > **Automation** > **Process** > **Business process flow**.",
        "Enter a display name, pick the table and select **Create**. The designer opens with one stage.",
        "Select the stage and set its display name and, if you like, a category in **Properties**. Select **Apply**.",
        "Drag more **Stage** components onto the + signs for each stage of the process.",
        "Open a stage's **Details**, drag a **Step** into it, pick its column, and tick **Required** if users must fill it before moving on.",
        "Select **Validate**, then **Save**. A draft can't be used yet.",
        "Select **Activate**."
      ),
      table(
        ["Stage", "Steps (columns)"],
        ["Submit", "Request type (required), Needed by (required)"],
        ["Review", "Approver (required), Review notes"],
        ["Order", "Supplier, Order number (required)"],
        ["Deliver", "Delivered on (required)"]
      ),
      note("A required step on a Yes/No column only counts as filled when it's **Yes**. If No is a valid answer, use a Choice column instead.")
    ),
    section(
      "security",
      "Give users access",
      p("A new business process flow is visible only to System Administrator and System Customizer. Users with other roles won't see the bar at all until you grant access."),
      ol(
        "In the designer, select **Edit Security Roles**.",
        "Open each role that should use the process and go to the **Business Process Flows** tab.",
        "Set the privileges for your flow, for example Create, Read and Write at the right level, and select **Save**."
      ),
      p("If a table has more than one active process, select **Order Process Flow** to choose which one new records get. Users get the first one in the order that their roles allow, and can change it with **Switch Process**.")
    ),
    section(
      "branch",
      "Branch on a value",
      p("Drag a **Condition** between two stages to send records down different paths, such as skipping Review for requests under a set amount."),
      ul(
        "A branch rule can only use steps from the stage just before it.",
        "Combine conditions with AND or with OR, not both in one rule.",
        "Branches can go up to 10 levels deep, and peer branches must merge into one stage or all end the process."
      )
    ),
    section(
      "automate",
      "React when the stage changes",
      p("Each process has its own Dataverse table, named after the flow, that stores the active stage of every record. Use it in views and charts, such as \"Requests in Review\", or trigger a cloud flow from it."),
      code(`Trigger:  When a row is added, modified or deleted (Microsoft Dataverse)
  Change type:  Modified
  Table name:   your process table, for example Equipment Request Process
  Select columns:  activestageid

Then: Get a row by ID on the Process Stages table with the new activestageid
      to read the stage name, and act on it (email, Teams post, update the request).`, "Cloud flow on a stage change"),
      note("Business process flow tables aren't added to a solution automatically. Add the process table to the solution yourself before you export it, or it won't move to the next environment.")
    )
    ,
    section(
      "limits",
      "Limits and gotchas",
      table(
        ["Limit", "Value"],
        ["Active business process flows per table", "10"],
        ["Stages per process", "30"],
        ["Steps per stage", "30"],
        ["Tables in one process", "5"]
      ),
      ul(
        "Required steps on any stage, including disabled columns, must be filled before the form saves or the stage changes.",
        "Hiding a column on the form hides it in the process bar too.",
        "A workflow set to run on Stage Exit of the last stage never runs, because there's no stage change. Use a global workflow on Process Completed instead.",
        "Ticking **Business process flows** on a custom table adds columns that can't be removed."
      )
    )
  ],
  faqs: [
    {
      question: "How do I create a business process flow in Power Apps?",
      answer: "Open a solution and select New, Automation, Process, Business process flow. Pick the table, add stages and steps, then validate, activate it, and give users' security roles access."
    },
    {
      question: "Why don't users see my business process flow?",
      answer: "New business process flows are visible only to System Administrator and System Customizer. Grant the users' security roles privileges on it with Edit Security Roles, and make sure it's activated."
    },
    {
      question: "Can a business process flow span more than one table?",
      answer: "Yes. One process can include up to five tables, linked through one-to-many relationships, such as a request stage followed by an order stage."
    },
    {
      question: "How many business process flows can a table have?",
      answer: "Up to 10 active business process flows per table, each with up to 30 stages and 30 steps per stage."
    }
  ],
  relatedTools: ["dataverse-table-naming-helper"],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/power-apps-build-first-model-driven-app", label: "Build your first model-driven app" },
    { href: "/guides/dataverse-business-rules", label: "Dataverse business rules" },
    { href: "/guides/power-automate-dataverse-quick-start", label: "Dataverse in Power Automate" }
  ],
  sources: [
    learnDoc("power-automate/business-process-flows-overview", "Business process flows overview"),
    learnDoc("power-automate/create-business-process-flow", "Tutorial: Create a business process flow"),
    learnDoc("power-automate/enhance-business-process-flows-branching", "Enhance business process flows with branching")
  ]
};

export const tableRelationshipsGuide: Guide = {
  slug: "dataverse-table-relationships-lookups-cascade",
  title: "Dataverse table relationships: one-to-many, many-to-many and cascade behaviour",
  shortTitle: "Dataverse table relationships",
  description: "How Dataverse relationships work: lookups and one-to-many relationships, many-to-many with an intersect table, which one to pick, how to create them, what each cascade behaviour does on delete, assign and share, and how to set related rows from Power Apps and Power Automate.",
  eyebrow: "Dataverse how-to",
  keywords: [
    "Dataverse table relationships",
    "Dataverse one-to-many relationship",
    "Dataverse many-to-many relationship",
    "Dataverse cascade delete",
    "Dataverse relationship behavior parental referential",
    "Dataverse lookup column"
  ],
  published,
  updated: published,
  quickAnswer: "There are only two kinds of Dataverse relationship. One-to-many puts a lookup column on the child table, so each child points at one parent. Many-to-many uses a hidden intersect table, so rows on both sides can link to many others. Create either from the table's Relationships area. For one-to-many, choose the behaviour too: Parental cascades delete, assign and share to the children, Remove Link clears the lookup, and Restrict blocks deleting a parent that still has children.",
  sections: [
    section(
      "types",
      "One-to-many or many-to-many",
      table(
        ["Type", "How it's stored", "Example"],
        ["**One-to-many (1:N)**", "A lookup column on the child table", "One Project has many Tasks"],
        ["**Many-to-one (N:1)**", "The same thing, seen from the child", "Each Task belongs to one Project"],
        ["**Many-to-many (N:N)**", "A hidden relationship table holding pairs of IDs", "Students and Courses, or Requests and Tags"]
      ),
      p("Adding a lookup column creates a one-to-many relationship. Many-to-one appears in the designer only because it groups relationships by table. It's the same relationship from the other side."),
      p("Pick many-to-many only for a plain link with no extra data. If the link needs its own details, such as an enrolment date or a grade, create a third table with two lookups instead. You can add columns, views and security to that table, which you can't do with the hidden one.")
    ),
    section(
      "create",
      "Create a relationship",
      ol(
        "In your solution, open the table and select **Relationships**.",
        "Select **New relationship** and choose **Many-to-one**, **One-to-many** or **Many-to-many**.",
        "Pick the related table. For one-to-many and many-to-one, set the lookup column's display name and whether it's required.",
        "Expand **Advanced options** to set the relationship behaviour and how related rows appear in model-driven apps.",
        "Select **Done**, then **Save table**."
      ),
      note("With **One-to-many**, the lookup is created on the related table, not the one you have open. If you want the lookup on the current table, choose **Many-to-one**.")
    ),
    section(
      "behaviour",
      "Relationship behaviour",
      p("Every one-to-many relationship decides what happens to the children when something happens to the parent."),
      table(
        ["Behaviour", "Delete the parent", "Assign or share the parent"],
        ["**Parental**", "The children are deleted too", "The children follow the parent"],
        ["**Referential, Remove Link**", "The children stay, with the lookup cleared", "The children are unaffected"],
        ["**Referential, Restrict Delete**", "Blocked while children exist", "The children are unaffected"],
        ["**Custom**", "Your choice per action", "Your choice per action"]
      ),
      p("With **Custom**, each action, Assign, Share, Unshare, Reparent, Delete and Merge, gets its own setting such as Cascade All, Cascade Active, Cascade User Owned, Cascade None, Remove Link or Restrict."),
      table(
        ["Use", "When"],
        ["Parental", "The child means nothing without its parent, like order lines on an order"],
        ["Remove Link", "The child stands on its own, like a task that can outlive a project"],
        ["Restrict Delete", "Deleting the parent would leave a hole, like a category still used by products"]
      ),
      note("Restrict Delete is behind the error [The object you tried to delete is associated with another object](/errors/object-you-tried-to-delete-is-associated-with-another-object-dataverse). Delete or move the children first.")
    ),
    section(
      "parental",
      "One parent per table",
      p("A table can have many relationships to other tables, but usually only one of them can cascade like a parent. Dataverse stops a second cascading relationship on the same child table, so a row never has two parents that both try to delete or reassign it."),
      ul(
        "A custom table can't be the parent in a cascading relationship with a system table as the child.",
        "If a relationship you add only offers Cascade None, Remove Link and Restrict, the child table already has a parental relationship."
      )
    ),
    section(
      "apps",
      "Set related rows from apps and flows",
      table(
        ["Where", "One-to-many (lookup)", "Many-to-many"],
        ["Canvas app", "Patch the lookup with a record, such as `Project: cmbProject.Selected`", "`Relate` and `Unrelate`"],
        ["Power Automate", "Set the lookup to the entity set name and ID, such as `cr123_projects(<id>)`", "**Relate rows** and **Unrelate rows** actions"],
        ["Model-driven app", "The lookup on the form", "The related rows subgrid or Related tab"]
      ),
      code(`// One-to-many: set the lookup on the child
Patch(Tasks, Defaults(Tasks), { Name: txtTask.Text, Project: galProjects.Selected })

// Many-to-many: link and unlink
Relate(galRequests.Selected.Tags, cmbTag.Selected);
Unrelate(galRequests.Selected.Tags, ThisItem)`, "Power Fx"),
      p("The [Patch lookup and choice columns](/patterns/patch-dataverse-lookup-and-choice-columns), [Relate and Unrelate](/patterns/relate-unrelate-dataverse-many-to-many) and [set a lookup in a flow](/patterns/dataverse-set-lookup-odata-bind-power-automate) patterns go further.")
    ),
    section(
      "delete",
      "Change or delete a relationship",
      ul(
        "After creating a one-to-many relationship, you can only change the lookup's display name and description.",
        "Deleting a one-to-many relationship deletes its lookup column. Remove the column from forms and views first, or the delete is blocked by the dependency.",
        "Deleting a many-to-many relationship deletes its relationship table and every link stored in it."
      )
    )
  ],
  faqs: [
    {
      question: "What is the difference between one-to-many and many-to-many in Dataverse?",
      answer: "One-to-many adds a lookup on the child table so each child has one parent. Many-to-many uses a hidden relationship table so rows on both sides can link to many rows on the other side."
    },
    {
      question: "How do I make deleting a parent row delete its children in Dataverse?",
      answer: "Set the one-to-many relationship's behaviour to Parental, or use Custom with Delete set to Cascade All."
    },
    {
      question: "Why can't I set cascade behaviour on my relationship?",
      answer: "The child table probably already has a parental relationship. Dataverse allows only one cascading parent per child table, so others are limited to Cascade None, Remove Link or Restrict."
    },
    {
      question: "Should I use a many-to-many relationship or a link table?",
      answer: "Use many-to-many for a plain link. Use a third table with two lookups when the link needs its own columns, such as a date, a role or a status."
    }
  ],
  relatedTools: ["dataverse-table-naming-helper", "patch-formula-builder"],
  relatedPatterns: ["relate-unrelate-dataverse-many-to-many", "patch-dataverse-lookup-and-choice-columns", "dataverse-set-lookup-odata-bind-power-automate", "dataverse-polymorphic-lookup-patch-power-apps"],
  relatedLinks: [
    { href: "/guides/power-apps-build-first-model-driven-app", label: "Build your first model-driven app" },
    { href: "/guides/power-apps-choice-lookup-person-columns", label: "Choice, lookup and person columns" },
    { href: "/guides/power-automate-dataverse-quick-start", label: "Dataverse in Power Automate" }
  ],
  sources: [
    learnDoc("power-apps/maker/data-platform/create-edit-entity-relationships", "Dataverse table relationships"),
    learnDoc("power-apps/maker/data-platform/create-edit-1n-relationships-portal", "Create and edit 1:N or N:1 relationships"),
    learnDoc("power-apps/maker/data-platform/create-edit-nn-relationships-portal", "Create many-to-many table relationships"),
    learnDoc("power-apps/maker/data-platform/data-platform-entity-lookup", "Create a relationship between tables")
  ]
};

export const copilotAgentFlowGuide: Guide = {
  slug: "copilot-studio-agent-call-power-automate-flow",
  title: "Copilot Studio: let an agent run a flow with an agent flow",
  shortTitle: "Copilot Studio agent flows",
  description: "Give a Copilot Studio agent a flow it can call: create an agent flow with the When an agent calls the flow trigger, return values with Respond to the agent within 100 seconds, add it as a tool with a clear description, and know how agent flows are billed compared with cloud flows.",
  eyebrow: "Copilot Studio how-to",
  keywords: [
    "Copilot Studio agent flow",
    "When an agent calls the flow",
    "Respond to the agent",
    "Copilot Studio call Power Automate flow",
    "Copilot Studio add tool flow",
    "agent flow Copilot Credits"
  ],
  published,
  updated: published,
  quickAnswer: "In Copilot Studio, open the agent, go to Tools > Add a tool, and create a new Agent flow. Add inputs to the When an agent calls the flow trigger, add your actions, put the outputs on Respond to the agent, and publish. Then add the flow as a tool with a description that says when to use it. The flow must answer within 100 seconds, with Asynchronous response turned off. Agent flows are billed in Copilot Credits, not through Power Automate licenses.",
  sections: [
    section(
      "what",
      "Agent flows in one minute",
      p("An agent answers from knowledge, but it needs a flow to do something: look up an order in Dataverse, create a SharePoint item or send an approval. An **agent flow** is a flow built for that. The agent passes it inputs, the flow runs, and the agent uses the outputs in its reply."),
      table(
        ["", "Agent flow", "Power Automate cloud flow"],
        ["Built in", "Copilot Studio", "Power Automate"],
        ["Billed through", "Copilot Credits, per action", "Power Automate licenses"],
        ["Premium connectors", "Yes, without a Power Automate premium license", "Need Power Automate Premium"],
        ["Sharing", "Can't be copied, shared or given co-owners or run-only users in Copilot Studio", "Normal sharing"]
      ),
      p("Every flow an agent calls needs the trigger **When an agent calls the flow** and the action **Respond to the agent**, and it must be a solution flow.")
    ),
    section(
      "before",
      "Before you start",
      ul(
        "Access to Copilot Studio with a license that includes flows in Copilot Studio.",
        "A Dataverse environment. Agent flows aren't supported in Dataverse for Teams environments.",
        "An agent to add the flow to."
      )
    ),
    section(
      "create",
      "Create the agent flow",
      p("This example lets an agent answer \"Where is my request?\" from a Dataverse table."),
      ol(
        "Open the agent and go to **Tools** > **Add a tool**. Under **Create new**, select **Agent flow**.",
        "The designer opens with the trigger and the response action already in place.",
        "On **When an agent calls the flow**, add a text input named RequestNumber.",
        "Add **List rows** from Dataverse on the Requests table, with a filter on the request number and Row count 1.",
        "On **Respond to the agent**, add outputs such as Status and NeededBy, set from the first row.",
        "Select **Publish**."
      ),
      code(`Trigger:  When an agent calls the flow
  Inputs:  RequestNumber (Text)

List rows (Microsoft Dataverse)
  Table name:  Requests
  Filter rows: cr123_requestnumber eq '@{triggerBody()?['text']}'
  Row count:   1

Respond to the agent
  Status    = first(outputs('List_rows')?['body/value'])?['cr123_status@OData.Community.Display.V1.FormattedValue']
  NeededBy  = first(outputs('List_rows')?['body/value'])?['cr123_neededby']`, "Example flow (your column names will differ)"),
      note("The input's token name, shown here as text, depends on the order you add inputs. Pick it from the dynamic content list rather than typing it. The [Dataverse filter rows guide](/guides/dataverse-list-rows-filter-rows) explains the filter syntax.")
    ),
    section(
      "tool",
      "Add the flow as a tool",
      ol(
        "In the agent, go to **Tools** > **Add a tool** and select **Flow**.",
        "Pick your published flow and select **Add and configure**.",
        "Give it a clear **Name** and **Description**. The agent reads the description to decide when to call the flow.",
        "Under **Inputs**, choose how the agent fills each input, for example by asking the user.",
        "Under **Completion**, choose what the agent does after the flow runs, then select **Save**."
      ),
      table(
        ["Weak description", "Strong description"],
        ["Gets request", "Looks up an equipment request by its request number and returns its status and the date it's needed by. Use when someone asks where their request is."]
      ),
      p("A flow added on the **Tools** page can be called by the agent from any conversation. To call it only at a fixed point, open a topic, select **Add node** > **Add a tool** and pick the flow. That adds an Action node, and only that topic can use it.")
    ),
    section(
      "timeout",
      "The 100-second rule",
      p("The flow must reach **Respond to the agent** within 100 seconds, and the action's **Asynchronous response** setting, under **Networking**, must be off. Otherwise the agent gives up waiting."),
      ul(
        "Keep queries narrow and return only the fields the agent needs.",
        "Put slow work, such as an approval or a long file job, after **Respond to the agent**. The flow keeps running for up to 30 days after it has answered.",
        "Tell the user what happens next, for example \"I've sent it for approval and you'll get an email.\""
      )
    ),
    section(
      "connections",
      "Whose connections the flow uses",
      p("By default an agent flow runs with the connections the maker set up, so every user acts with the maker's access. Agent flows can't be given run-only users in Copilot Studio. If each person must act with their own access, Microsoft documents run-only user credentials for cloud flows called from an authenticated agent."),
      note("If the flow uses the maker's connection, the agent can return data the user couldn't open themselves. Filter by the signed-in user, or use run-only user connections, for anything personal or sensitive.")
    ),
    section(
      "billing",
      "How agent flows are billed",
      table(
        ["Item", "Copilot Credits"],
        ["Agent flow actions", "13 per 100 actions"],
        ["Generative answer", "2"],
        ["Agent action", "5"]
      ),
      ul(
        "Each trigger run counts as an action, including polling trigger checks that don't start a run.",
        "Runs started by **When an agent calls the flow** while a user with a Microsoft 365 Copilot license is chatting with the agent aren't charged.",
        "Test runs from the Copilot Studio test pane or the flow designer don't use capacity.",
        "When the environment has no Copilot Credits left, new agent flow runs are blocked. The agent keeps answering other questions."
      )
    ),
    section(
      "trouble",
      "When the agent doesn't call the flow",
      table(
        ["Problem", "What to check"],
        ["The flow isn't listed in Add a tool", "It must be published, be in a solution, and use both When an agent calls the flow and Respond to the agent"],
        ["The agent never picks the tool", "Rewrite the description to say what it does and when to use it, in the words users actually type"],
        ["The agent times out", "The flow took longer than 100 seconds to respond, or Asynchronous response is on"],
        ["The agent asks for inputs it already has", "Set how each input is filled under Inputs, or rename inputs so their purpose is obvious"],
        ["Runs fail for some users only", "A cloud flow set to use run-only user connections, where those users lack access to the data"]
      )
    )
  ],
  faqs: [
    {
      question: "How do I call a Power Automate flow from a Copilot Studio agent?",
      answer: "Create a flow with the When an agent calls the flow trigger and the Respond to the agent action, publish it, and add it to the agent from Tools, Add a tool, Flow, with a clear description."
    },
    {
      question: "Do agent flows need a Power Automate license?",
      answer: "No. Agent flows are billed in Copilot Studio by usage, in Copilot Credits, and can use premium connectors. Cloud flows built in Power Automate still use Power Automate licensing."
    },
    {
      question: "How long can an agent flow take to respond?",
      answer: "It must reach Respond to the agent within 100 seconds. Put longer work after that action, where the flow can keep running for up to 30 days."
    },
    {
      question: "Why doesn't my agent use my flow?",
      answer: "The agent chooses tools from their descriptions. Describe what the flow does and when to use it, and check that it's published and in a solution."
    }
  ],
  relatedTools: ["power-automate-expression-builder", "odata-filter-query-builder"],
  relatedPatterns: ["teams-post-as-flow-bot-user-choose"],
  relatedLinks: [
    { href: "/guides/dataverse-list-rows-filter-rows", label: "Filter rows in Dataverse List rows" },
    { href: "/guides/power-automate-child-flows-run-a-child-flow", label: "Child flows" },
    { href: "/guides/power-automate-ai-builder-invoices-receipts-text", label: "AI Builder in Power Automate" }
  ],
  sources: [
    learnDoc("microsoft-copilot-studio/advanced-flow-create", "Create an agent flow as a tool"),
    learnDoc("microsoft-copilot-studio/advanced-use-flow", "Call an agent flow from an agent"),
    learnDoc("microsoft-copilot-studio/flow-agent", "Add an agent flow as a tool to an agent"),
    learnDoc("microsoft-copilot-studio/flows-faqs", "FAQ for agent flows"),
    learnDoc("microsoft-copilot-studio/requirements-messages-management", "Billing rates and management")
  ]
};
