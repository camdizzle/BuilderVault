import { code, learnDoc, note, ol, p, section, table, ul, type Guide } from "./types";

// Checked on 2026-12-01 against the Copilot Studio docs (Add other agents overview, Add a child agent, Connect to
// an existing Copilot Studio agent, Multi-agent orchestration patterns and best practices) and the Power Apps docs
// (Create and use custom APIs, Create a custom API in Power Apps, Power Apps component framework overview, Create
// your first component, Package a code component, Code components for canvas apps, Add code components to a column
// or table, Debug code components, Limitations).

const published = "2026-12-01";

export const multiAgentGuide: Guide = {
  slug: "copilot-studio-child-and-connected-agents",
  title: "Copilot Studio child agents vs connected agents: building multi-agent setups",
  shortTitle: "Copilot Studio child and connected agents",
  description: "Split a Copilot Studio agent into child agents or connect other published agents. Compare the two, add each one step by step, pass inputs and conversation history, and know when one agent is still the better choice.",
  eyebrow: "Copilot Studio how-to",
  keywords: [
    "Copilot Studio child agent",
    "Copilot Studio connected agent",
    "Copilot Studio multi-agent",
    "child agent vs connected agent",
    "Let other agents connect to and use this one",
    "Copilot Studio add an agent"
  ],
  published,
  updated: published,
  quickAnswer: "A child agent lives inside your main agent and shares its context. Use it to group the instructions, tools and knowledge for one task. A connected agent is a separate, published agent in the same environment with its own settings and publishing. Use it when another team owns it or several agents reuse it. Add either from the main agent's Agents page. Microsoft's advice is to start with one agent and split only when you see a clear need.",
  sections: [
    section(
      "compare",
      "Child agent or connected agent?",
      table(
        ["", "Child agent", "Connected agent"],
        ["Where it lives", "Inside the main agent", "A separate agent in the same environment"],
        ["Context", "Always gets the main agent's context", "Conversation history is optional"],
        ["Settings and model", "Uses the main agent's", "Has its own"],
        ["Publishing", "Published with the main agent", "Published on its own. The main agent uses its latest published version"],
        ["Best for", "One task, one maker or small team", "Separate teams, reuse across agents, separate ALM or sign-in"]
      ),
      p("Microsoft also supports agents built elsewhere: A2A protocol agents, and in preview, Microsoft Foundry agents, Fabric data agents and Microsoft 365 Agents SDK agents. This guide covers the two Copilot Studio types.")
    ),
    section(
      "when",
      "Do you need more than one agent?",
      p("Splitting adds a second layer of planning, which makes answers a little slower and gives you more to maintain. Microsoft's guidance is to start with one agent and split only when you clearly need to."),
      table(
        ["Split when", "Stay with one agent when"],
        ["The agent has so many tools, topics and agents that it picks the wrong one. Microsoft mentions 30 to 40 choices as the point where this can start", "You have a handful of topics and tools"],
        ["A task needs its own tools or knowledge", "You only have one knowledge source"],
        ["A team needs to own and publish its part separately", "One maker owns everything"],
        ["The same capability is reused by several agents", "Nothing is reused"]
      )
    ),
    section(
      "child",
      "Add a child agent",
      ol(
        "Open the main agent and go to **Agents**, then select **Add**.",
        "Select **New child agent** and give it a clear name, such as Expense claims.",
        "Under **When will this be used?**, keep **The agent chooses - Based on description**, and write a description of what it handles.",
        "Write its instructions. Type / to reference tools, variables or Power Fx.",
        "Optionally add **Knowledge** and **Tools** that only this child agent uses.",
        "Select **Save**."
      ),
      ul(
        "By default the main agent hands the child a task in plain language, and the child returns a summary of what it did.",
        "Select **Add input** to define named inputs with a description and type. The agent asks the user for any it doesn't have.",
        "Select **Add output** to return values. Under **After running**, choose **Don't respond** (the default), a generated response, a specific message or an Adaptive Card.",
        "Child agents have their own tool limits, separate from the main agent's."
      )
    ),
    section(
      "connected",
      "Connect an existing Copilot Studio agent",
      p("First check the other agent meets these conditions:"),
      ul(
        "It's in the same environment as the main agent.",
        "It's published.",
        "**Let other agents connect to and use this one** is on in its Settings. It's on by default.",
        "You own it or it's shared with you. Depending on its sign-in settings, users may also need it shared with them."
      ),
      ol(
        "In the main agent, go to **Agents** and select **Add** next to **Add an agent**.",
        "Under **Select an agent in your environment**, choose the agent.",
        "Review its name and description. Rewrite the description so the main agent knows exactly when to call it.",
        "Clear **Pass conversation history to this agent** if it shouldn't see the earlier conversation, then save."
      ),
      note("The description you write here doesn't update when the other team changes their agent. Review it after their releases, and remember the main agent only sees their changes once they publish.")
    ),
    section(
      "topics",
      "Call an agent from a topic",
      p("To hand off at a fixed point in a conversation, add a node in the topic, open **Add an agent**, and pick the child or connected agent. The topic carries on when that agent finishes.")
    ),
    section(
      "limits",
      "Limits to plan around",
      ul(
        "A main agent that has connected agents can't itself be connected to another main agent. An agent without connected agents can be connected to several.",
        "Child agents can have their own child agents.",
        "Citations may be lost when an agent passes its answer back to the main agent.",
        "A connected agent that needs user sign-in can't be called from a main agent that uses Generic OAuth 2.0.",
        "Child and connected agents follow the main agent's **Use general knowledge** setting."
      )
    ),
    section(
      "practices",
      "Make the split work",
      ul(
        "Only the main agent talks to the user. Sub-agents do their task and report back.",
        "Give each agent a distinct name and description that don't overlap. See [generative orchestration](/guides/copilot-studio-generative-orchestration) for how descriptions drive the choice.",
        "Give each agent its own knowledge source, not copies of the same one.",
        "Write instructions as direct commands, and state each sub-agent's role.",
        "Test with questions that belong to no agent, to check the main agent doesn't force them on one.",
        "Use the **Enabled** toggle on the Agents page to switch an agent off while you test."
      )
    )
  ],
  faqs: [
    {
      question: "What is the difference between a child agent and a connected agent in Copilot Studio?",
      answer: "A child agent lives inside the main agent, shares its context and is published with it. A connected agent is a separate published agent in the same environment, with its own settings, tools and publishing, that the main agent calls."
    },
    {
      question: "Why can't I see an agent to connect in Copilot Studio?",
      answer: "The agent must be in the same environment, published, allow connections from other agents in its settings, and be owned by or shared with you."
    },
    {
      question: "Does a connected agent see the conversation history?",
      answer: "Only if Pass conversation history to this agent is selected when you add it. A child agent always gets the main agent's context."
    },
    {
      question: "When should I split a Copilot Studio agent into several agents?",
      answer: "When it starts picking the wrong tools or topics, when a task needs its own tools or knowledge, when another team must own a part, or when a capability is reused. Otherwise one agent is simpler and faster."
    }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/copilot-studio-generative-orchestration", label: "Copilot Studio generative orchestration" },
    { href: "/guides/copilot-studio-first-agent-topics-teams", label: "Your first Copilot Studio agent" },
    { href: "/guides/copilot-studio-knowledge-sources", label: "Copilot Studio knowledge sources" }
  ],
  sources: [
    learnDoc("microsoft-copilot-studio/authoring-add-other-agents", "Add other agents overview"),
    learnDoc("microsoft-copilot-studio/add-agent-child-agent", "Add a child agent"),
    learnDoc("microsoft-copilot-studio/add-agent-copilot-studio-agent", "Connect to an existing Copilot Studio agent"),
    learnDoc("microsoft-copilot-studio/guidance/multi-agent-patterns", "Multi-agent orchestration patterns and best practices")
  ]
};

export const customApiGuide: Guide = {
  slug: "dataverse-custom-api-create-call",
  title: "Dataverse custom APIs: create your own message and call it from flows and code",
  shortTitle: "Dataverse custom APIs",
  description: "Create a Dataverse custom API with request parameters and response properties, back it with a plug-in, choose action or function and the binding type, then call it from the Web API, the SDK and Power Automate.",
  eyebrow: "Dataverse how-to",
  keywords: [
    "Dataverse custom API",
    "create custom API Power Apps",
    "custom API plug-in",
    "custom API vs custom action",
    "call custom API Power Automate",
    "custom API function vs action"
  ],
  published,
  updated: published,
  quickAnswer: "A custom API is your own Dataverse message, such as contoso_EscalateCase, with named inputs and outputs. Create it in a solution with New > More > Other > Custom API, then add request parameters and response properties. Write a plug-in that reads InputParameters and sets OutputParameters, register the assembly, and set the API's Plugin Type. Call it from the Web API, the SDK, or Power Automate's Perform an unbound action.",
  sections: [
    section(
      "what",
      "What a custom API is for",
      p("A custom API wraps your server logic in a named operation with typed inputs and outputs. Apps, flows and other developers call it like any built-in Dataverse message, and Dataverse runs your plug-in to do the work."),
      ul(
        "Reuse one piece of logic from a canvas app, a flow and an integration.",
        "Hide several steps behind one call, such as escalating a case and reassigning it.",
        "Create your own business event that other systems can subscribe to. A custom API doesn't need a plug-in for that."
      ),
      p("Custom APIs replace custom process actions for developers. Actions are no-code, but custom APIs give more control over types, binding, privacy and who can extend them.")
    ),
    section(
      "design",
      "Decide the design first",
      p("Several properties can't be changed after you create the API. Changing them means deleting and recreating it, so settle these first."),
      table(
        ["Property", "Choose"],
        ["Unique name", "Starts with your publisher prefix, such as contoso_EscalateCase"],
        ["Binding type", "**Global** for no specific table, **Entity** for one row, **EntityCollection** for a table's rows"],
        ["Is Function", "Off for an Action (POST, can change data). On for a Function (GET, reads only, needs at least one response property)"],
        ["Allowed custom processing step type", "**None**, **Async Only**, or **Sync and Async** to control whether others can add plug-in steps"],
        ["Enabled for Workflow", "On only if classic workflows must call it. It must then be an Action with simple parameter types"],
        ["Is Private", "On before you ship a managed solution, if you don't want others to rely on it"]
      ),
      note("The Dataverse connector in Power Automate can only run actions, not functions. If flows need to call it, make it an Action.")
    ),
    section(
      "create",
      "Create it in Power Apps",
      ol(
        "Open your unmanaged solution and select **New** > **More** > **Other** > **Custom API**.",
        "Fill in the unique name, name, display name, binding type, Is Function and the other properties, then **Save**. Leave **Plugin Type** empty for now.",
        "Select **New** > **More** > **Other** > **Custom API Request Parameter** for each input. Set the custom API, unique name, type and whether it's optional.",
        "Select **New** > **More** > **Other** > **Custom API Response Property** for each output."
      ),
      p("You can call the API straight away. Without a plug-in, response properties come back with default values such as null, which is a quick way to test the shape."),
      p("The Plug-in Registration tool also has a custom API designer, which Microsoft calls the better experience. Teams with ALM pipelines can define custom APIs in solution files instead.")
    ),
    section(
      "plugin",
      "Write the plug-in",
      p("The plug-in is an ordinary IPlugin class. Request parameters arrive in InputParameters, and you set response properties in OutputParameters."),
      code(`public class EscalateCase : IPlugin
{
    public void Execute(IServiceProvider serviceProvider)
    {
        var context = (IPluginExecutionContext)serviceProvider.GetService(typeof(IPluginExecutionContext));
        var tracing = (ITracingService)serviceProvider.GetService(typeof(ITracingService));

        if (context.MessageName != "contoso_EscalateCase" || context.Stage != 30)
        {
            tracing.Trace("Not registered for the main operation.");
            return;
        }

        var caseRef = (EntityReference)context.InputParameters["Target"];   // Entity binding
        var reason = (string)context.InputParameters["Reason"];

        // Your logic goes here, such as raising the case priority and choosing an owner.
        var newOwner = new EntityReference("systemuser", context.InitiatingUserId);

        context.OutputParameters["AssignedTo"] = newOwner;
    }
}`, "Custom API plug-in (C#)"),
      ol(
        "Build, sign and register the assembly with the Plug-in Registration tool. Don't register a step for it.",
        "Open the custom API record and set **Plugin Type** to your class.",
        "Add the assembly and plug-in type to your solution."
      ),
      p("For the plug-in basics, see [Your first Dataverse plug-in](/guides/dataverse-first-plug-in-step-by-step).")
    ),
    section(
      "call",
      "Call it",
      code(`POST [org]/api/data/v9.2/contoso_DoSomething
Content-Type: application/json

{ "Reason": "Customer called twice" }`, "Unbound action (Web API)"),
      code(`POST [org]/api/data/v9.2/incidents(<case id>)/Microsoft.Dynamics.CRM.contoso_EscalateCase
Content-Type: application/json

{ "Reason": "Customer called twice" }`, "Action bound to a table (Web API)"),
      ul(
        "Bound APIs need the full name, Microsoft.Dynamics.CRM. followed by the unique name. Entity binding adds a Target parameter for you.",
        "In Power Automate, use the Dataverse actions **Perform an unbound action** or **Perform a bound action** and pick your API from the list.",
        "In .NET, create an OrganizationRequest with the unique name and parameters, or generate typed classes with pac modelbuilder build.",
        "A function with string parameters that contain characters such as & or / needs parameter aliases in the URL. An action avoids that."
      ),
      p("If a call fails with Resource not found for the segment, check the name, and for a function check it has a response property. See [the error page](/errors/resource-not-found-for-the-segment-dataverse).")
    ),
    section(
      "ship",
      "Ship it safely",
      ul(
        "Ship in a managed solution, and set the **Is Customizable** managed property to false on the API and each parameter and property.",
        "Set **Is Private** to true unless you intend to support other developers using it.",
        "Use **Execute Privilege Name** to require an existing privilege before anyone can call it.",
        "You can't pass secure or unsecure configuration to the main plug-in. If you need it, register a plug-in on the API's PostOperation stage instead."
      )
    )
  ],
  faqs: [
    {
      question: "What is a custom API in Dataverse?",
      answer: "Your own Dataverse message with named request parameters and response properties, usually backed by a plug-in. Apps, flows and code call it like any built-in operation."
    },
    {
      question: "Should I use a custom API or a custom process action?",
      answer: "Microsoft positions custom APIs as the developer option, with more control over types, binding, privacy and extension. Custom process actions are no-code but more limited."
    },
    {
      question: "How do I call a Dataverse custom API from Power Automate?",
      answer: "Make it an Action, not a Function, then use the Dataverse connector's Perform an unbound action or Perform a bound action and pick your API."
    },
    {
      question: "Do I need to register a plug-in step for a custom API?",
      answer: "No. Register the assembly, then set the custom API's Plugin Type to your class. Dataverse runs it as the main operation."
    }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/dataverse-first-plug-in-step-by-step", label: "Your first Dataverse plug-in" },
    { href: "/guides/dataverse-business-rules-vs-flows-vs-plug-ins", label: "Business rules vs flows vs plug-ins" },
    { href: "/guides/power-platform-managed-vs-unmanaged-solutions", label: "Managed vs unmanaged solutions" }
  ],
  sources: [
    learnDoc("power-apps/developer/data-platform/custom-api", "Create and use custom APIs"),
    learnDoc("power-apps/developer/data-platform/create-custom-api-maker-portal", "Create a custom API in Power Apps")
  ]
};

export const firstPcfGuide: Guide = {
  slug: "power-apps-first-pcf-code-component",
  title: "Your first PCF code component for Power Apps",
  shortTitle: "Your first PCF code component",
  description: "Build a Power Apps component framework (PCF) code component in TypeScript: create the project with pac pcf init, edit the manifest, write init, updateView and getOutputs, test in the local harness, then deploy to Dataverse and use it in model-driven and canvas apps.",
  eyebrow: "Power Apps how-to",
  keywords: [
    "PCF code component tutorial",
    "Power Apps component framework first component",
    "pac pcf init",
    "pac pcf push",
    "code component canvas app",
    "PCF updateView getOutputs"
  ],
  published,
  updated: published,
  quickAnswer: "Install Node.js and Power Platform CLI, then run pac pcf init with a namespace, name and the field template. Describe your properties in ControlManifest.Input.xml, write the logic in index.ts (init, updateView, getOutputs and destroy), and test with npm start watch. Deploy with pac pcf push or a solution, then add it to a form column, or to a canvas app through Get more components.",
  sections: [
    section(
      "what",
      "What a code component is",
      p("A code component is a control you write in TypeScript that renders inside an app like the built-in ones. On a model-driven form it can replace a column's text box with a slider, a map or a star rating. A dataset component can replace a view or subgrid."),
      ul(
        "It loads with the form, unlike an HTML web resource, which loads separately in a frame.",
        "One component can be reused across tables, forms and apps.",
        "It ships in a solution like any other customization.",
        "PCF isn't supported in on-premises environments."
      ),
      note("Licensing: a component that calls external services directly from the browser makes the app premium. Code components in model-driven apps on Dataverse already need Power Apps licenses.")
    ),
    section(
      "setup",
      "Set up and create the project",
      ul(
        "Install Visual Studio Code, Node.js (LTS) and Power Platform CLI.",
        "Install the .NET SDK or Visual Studio Build Tools to package solutions."
      ),
      code(`mkdir StarRating
cd StarRating
pac pcf init --namespace Contoso --name StarRating --template field --run-npm-install`, "Create a field component"),
      p("Use the **field** template for a control bound to one column, and **dataset** for one bound to a view or subgrid.")
    ),
    section(
      "manifest",
      "Describe it in the manifest",
      p("ControlManifest.Input.xml declares the component's name, version, properties and files. Each property is either bound to a column or an input you set when you add the component."),
      code(`<manifest>
  <control namespace="Contoso" constructor="StarRating" version="0.0.1"
           display-name-key="Star rating" description-key="Pick 1 to 5 stars"
           control-type="standard">
    <type-group name="numbers">
      <type>Whole.None</type>
      <type>Decimal</type>
    </type-group>
    <property name="value" display-name-key="Rating"
              of-type-group="numbers" usage="bound" required="true" />
    <resources>
      <code path="index.ts" order="1" />
      <css path="css/StarRating.css" order="1" />
    </resources>
  </control>
</manifest>`, "ControlManifest.Input.xml"),
      p("After changing properties, run npm run refreshTypes so the IInputs and IOutputs types match.")
    ),
    section(
      "code",
      "Write the component",
      p("A field component implements four methods. Power Apps calls them, not you."),
      table(
        ["Method", "When it runs", "What to do"],
        ["init", "Once, when the control loads", "Build your HTML and keep the notifyOutputChanged callback"],
        ["updateView", "Whenever data or layout changes", "Read the latest value from context and redraw"],
        ["getOutputs", "After you call notifyOutputChanged", "Return the new value for bound properties"],
        ["destroy", "When the control is removed", "Remove event listeners"]
      ),
      code(`export class StarRating implements ComponentFramework.StandardControl<IInputs, IOutputs> {
  private value = 0;
  private notify!: () => void;
  private container!: HTMLDivElement;

  public init(context: ComponentFramework.Context<IInputs>, notifyOutputChanged: () => void,
              state: ComponentFramework.Dictionary, container: HTMLDivElement): void {
    this.notify = notifyOutputChanged;
    this.container = container;
    this.render(context);
  }

  public updateView(context: ComponentFramework.Context<IInputs>): void {
    this.render(context);
  }

  public getOutputs(): IOutputs {
    return { value: this.value };
  }

  public destroy(): void {
    this.container.innerHTML = "";
  }

  private render(context: ComponentFramework.Context<IInputs>): void {
    this.value = context.parameters.value.raw ?? 0;
    this.container.innerHTML = "";
    for (let i = 1; i <= 5; i++) {
      const star = document.createElement("button");
      star.textContent = i <= this.value ? "★" : "☆";
      star.disabled = context.mode.isControlDisabled;
      star.onclick = () => { this.value = i; this.notify(); };
      this.container.appendChild(star);
    }
  }
}`, "index.ts")
    ),
    section(
      "test",
      "Test locally",
      code(`npm run build
npm start watch`, "Build and open the test harness"),
      p("npm start watch opens a local test harness in the browser and rebuilds when you save. Set input values in the harness and watch the outputs. Some features, such as Dataverse calls, only work once the component is deployed.")
    ),
    section(
      "deploy",
      "Deploy to Dataverse",
      p("For quick iterations in a dev environment, push the component straight in:"),
      code(`pac auth create --url https://yourorg.crm.dynamics.com
pac pcf push --publisher-prefix contoso`, "Push to a dev environment"),
      p("To ship it, package it in a solution:"),
      code(`mkdir Solutions
cd Solutions
pac solution init --publisher-name Contoso --publisher-prefix contoso
pac solution add-reference --path ..
dotnet build`, "Package in a solution"),
      p("A debug build makes an unmanaged solution and a release build makes a managed one. Import the zip from bin into the target environment. Bump the version in the manifest whenever you ship a change.")
    ),
    section(
      "use",
      "Use it in an app",
      table(
        ["App type", "How to add it"],
        ["Model-driven form", "In the form designer, select the column, add the component under **Components**, choose web, phone and tablet, then save and publish"],
        ["Model-driven view or subgrid", "Add a dataset component to the table or subgrid's components"],
        ["Canvas app", "Turn on **Power Apps component framework for canvas apps** for the environment, then in Studio select **Add** (+) > **Get more components** > **Code**"]
      ),
      p("The canvas switch is in the Power Platform admin center under the environment's **Settings** > **Product** > **Features**. It needs a system administrator.")
    ),
    section(
      "limits",
      "Limits",
      ul(
        "Dataverse-dependent APIs, including WebAPI, aren't available in canvas apps yet.",
        "Bundle all libraries into your component, or use the React and Fluent platform libraries. Don't load scripts from the web at runtime.",
        "Don't store data in localStorage or sessionStorage.",
        "Custom authentication isn't supported in canvas apps. Use connectors for data.",
        "Studio warns makers when an app contains code components, because the component code can reach security tokens. Only import components you trust."
      )
    )
  ],
  faqs: [
    {
      question: "What is a PCF control in Power Apps?",
      answer: "A code component built with the Power Apps component framework in TypeScript. It renders inside model-driven forms, views, canvas apps and Power Pages like a built-in control."
    },
    {
      question: "How do I create a PCF component?",
      answer: "Install Node.js and Power Platform CLI, then run pac pcf init with a namespace, a name and the field or dataset template. Edit the manifest and index.ts, then test with npm start watch."
    },
    {
      question: "How do I add a code component to a canvas app?",
      answer: "Enable Power Apps component framework for canvas apps in the environment's features, import the solution that contains it, then in Studio choose Add, Get more components and the Code tab."
    },
    {
      question: "What is the difference between a PCF component and a canvas component?",
      answer: "A canvas component is built in Power Apps Studio from other controls and Power Fx. A PCF code component is written in TypeScript, works in model-driven apps too, and ships in a solution."
    }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/power-apps-component-libraries", label: "Power Apps component libraries" },
    { href: "/guides/model-driven-custom-pages", label: "Model-driven custom pages" },
    { href: "/guides/power-platform-managed-vs-unmanaged-solutions", label: "Managed vs unmanaged solutions" }
  ],
  sources: [
    learnDoc("power-apps/developer/component-framework/overview", "Power Apps component framework overview"),
    learnDoc("power-apps/developer/component-framework/implementing-controls-using-typescript", "Create your first component"),
    learnDoc("power-apps/developer/component-framework/import-custom-controls", "Package a code component"),
    learnDoc("power-apps/developer/component-framework/component-framework-for-canvas-apps", "Code components for canvas apps"),
    learnDoc("power-apps/developer/component-framework/limitations", "Limitations")
  ]
};
