import { code, learnDoc, note, ol, p, section, table, ul, type Guide } from "./types";

// Checked on 2026-12-01 against the Power Apps docs (Write your first client script, Client API form context,
// setValue, setRequiredLevel, setVisible, setDisabled, setNotification, setFormNotification, preventDefault,
// OnPreStageChange, Share a model-driven app), the Power Platform admin docs (Create or edit a security role,
// Security roles and privileges) and the Copilot Studio docs (Hand off to a live agent, Use system topics).

const published = "2026-12-01";

export const formScriptsGuide: Guide = {
  slug: "model-driven-form-javascript-onload-onchange",
  title: "Model-driven form JavaScript: OnLoad, OnChange and formContext",
  shortTitle: "Model-driven form JavaScript",
  description: "Add JavaScript to a model-driven form: write a namespaced library, upload it as a web resource, attach OnLoad, OnChange and OnSave handlers with the execution context, use formContext to read and set values, show, hide, require and validate columns, and know when a business rule is the better choice.",
  eyebrow: "Power Apps how-to",
  keywords: [
    "model-driven form JavaScript",
    "formContext getAttribute setValue",
    "OnChange event JavaScript Dataverse form",
    "pass execution context as first parameter",
    "setRequiredLevel setVisible",
    "Xrm.Page deprecated formContext"
  ],
  published,
  updated: published,
  quickAnswer: "Write a JavaScript library with your functions under a namespace, upload it in a solution with New > More > Web resource (type JavaScript), then open the form, add it under Form Libraries, and add event handlers on the Events tab: On Load for the form, On Change for a column, On Save for saving. Tick Pass execution context as first parameter, and in the function call executionContext.getFormContext() to read and change the form. Save and publish the form.",
  sections: [
    section(
      "when",
      "Script or business rule?",
      table(
        ["You need to", "Use"],
        ["Show, hide, require or default a column on a condition", "A [business rule](/guides/dataverse-business-rules) first. No code to maintain"],
        ["Look up data from another row or table", "JavaScript with Xrm.WebApi"],
        ["Show a banner at the top of the form", "JavaScript with setFormNotification"],
        ["Block a save with custom validation", "JavaScript on On Save"],
        ["Enforce a rule for every app, flow and import", "Server-side: a business rule set to Entity scope, or a plug-in"]
      ),
      p("Form scripts only run in the form. Data changed by flows, imports or canvas apps never runs them, so don't rely on them for rules that must always hold.")
    ),
    section(
      "write",
      "Write the library",
      p("Model-driven apps have no script editor, so write the file in an editor such as Visual Studio Code. Put every function under a namespace named after your publisher, so another library can't overwrite it."),
      code(`window.Contoso ??= {};
(() => {
  // On Load: show a banner on new requests
  window.Contoso.requestOnLoad = (executionContext) => {
    const formContext = executionContext.getFormContext();
    if (formContext.ui.getFormType() === 1) {   // 1 = Create
      formContext.ui.setFormNotification("Fill in the asset first.", "INFO", "newRequest");
    }
  };

  // On Change of Request type: require a reason for replacements
  window.Contoso.requestTypeOnChange = (executionContext) => {
    const formContext = executionContext.getFormContext();
    const type = formContext.getAttribute("contoso_requesttype").getValue();
    const isReplacement = type === 100000001;
    formContext.getAttribute("contoso_reason").setRequiredLevel(isReplacement ? "required" : "none");
    formContext.getControl("contoso_reason").setVisible(isReplacement);
  };
})();`, "contoso_request-form.js")
    ),
    section(
      "upload",
      "Upload it and attach events",
      ol(
        "In your solution, select **New** > **More** > **Web resource**. Choose the file, enter a display name and name, and check the **Type** is **JavaScript (JS)**. The name gets your publisher prefix.",
        "Open the form in the form designer, select **Form Libraries** on the left, then **Add library**, and add your web resource.",
        "Select the **Events** tab, choose **On Load**, and select **+ Event Handler**. Pick your library, enter the function name such as Contoso.requestOnLoad, and tick **Pass execution context as first parameter**. Select **Done**.",
        "Select the column, such as Request type, then its **Events** tab, and add an **On Change** handler the same way.",
        "**Save** and **Publish** the form, then refresh the app in the browser to test."
      ),
      note("Forgetting **Pass execution context as first parameter** is the most common mistake. Without it, executionContext is undefined and the script fails with a script error when the form loads.")
    )
    ,
    section(
      "api",
      "The calls you'll use most",
      table(
        ["Call", "What it does"],
        ["formContext.getAttribute(\"name\").getValue()", "Reads a column's value"],
        ["getAttribute(\"name\").setValue(value)", "Sets a value. Choices take the number, dates a Date, lookups an array"],
        ["getAttribute(\"name\").setRequiredLevel(\"required\")", "Sets none, required or recommended"],
        ["formContext.getControl(\"name\").setVisible(false)", "Hides the control"],
        ["getControl(\"name\").setDisabled(true)", "Locks the control"],
        ["getControl(\"name\").setNotification(msg, id)", "Shows an error on the column and blocks saving until cleared"],
        ["formContext.ui.setFormNotification(msg, \"WARNING\", id)", "Banner at the top: ERROR, WARNING or INFO"],
        ["executionContext.getEventArgs().preventDefault()", "In On Save, cancels the save"]
      ),
      code(`// Lookup values are an array of { id, name, entityType }
formContext.getAttribute("contoso_assetid").setValue([
  { id: assetId, name: assetName, entityType: "contoso_asset" }
]);

// setValue doesn't run the column's On Change handlers. Fire them yourself if you need to.
formContext.getAttribute("contoso_requesttype").fireOnChange();`, "Lookups and fireOnChange"),
      ul(
        "Use the column's logical name, such as contoso_reason, not its display name.",
        "Hiding or disabling a control bound to a Business Required column means the form no longer requires it before saving.",
        "Don't use Xrm.Page. It has been deprecated since 2017. Use the formContext from the execution context.",
        "A formContext is only valid during the event it was passed to. Don't store it for later.",
        "Call services asynchronously, such as Xrm.WebApi with promises. Synchronous requests freeze the form."
      )
    ),
    section(
      "save",
      "Validate on save",
      code(`window.Contoso.requestOnSave = (executionContext) => {
  const formContext = executionContext.getFormContext();
  const needed = formContext.getAttribute("contoso_neededby").getValue();
  if (needed && needed < new Date()) {
    formContext.ui.setFormNotification("Needed by can't be in the past.", "ERROR", "neededBy");
    executionContext.getEventArgs().preventDefault();   // cancel this save
  } else {
    formContext.ui.clearFormNotification("neededBy");
  }
};`, "On Save handler"),
      p("preventDefault cancels the save, but other On Save handlers still run. On a form with a business process flow, calling it while the user moves stage causes an error. Validate stage moves in an OnPreStageChange handler instead, as covered on [the error page](/errors/unable-to-save-form-data-onsave-preventdefault-business-process-flow).")
    ),
    section(
      "alm",
      "Test and ship it",
      ul(
        "Press F12 in the browser and use the Sources tab to set breakpoints in your web resource while the form runs.",
        "Keep the web resource and the form in the same solution, so the library and its event handlers move together.",
        "After editing the file, upload the new version on the web resource and **Publish**. Users may need to refresh to get it."
      )
    )
  ],
  faqs: [
    {
      question: "How do I add JavaScript to a model-driven form?",
      answer: "Upload the script as a JavaScript web resource in a solution, add it to the form under Form Libraries, then add an event handler on the Events tab with the function name and Pass execution context as first parameter ticked. Save and publish the form."
    },
    {
      question: "Why is executionContext undefined in my form script?",
      answer: "The event handler doesn't have Pass execution context as first parameter ticked. Edit the handler on the form's Events tab, tick it, and publish the form again."
    },
    {
      question: "Why doesn't setValue run my OnChange handler?",
      answer: "setValue never triggers On Change handlers. Call fireOnChange on the same column after setting it if you need them to run."
    },
    {
      question: "Should I still use Xrm.Page?",
      answer: "No. Xrm.Page was deprecated in 2017. Get formContext from executionContext.getFormContext() instead."
    }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/dataverse-business-rules", label: "Dataverse business rules" },
    { href: "/guides/model-driven-command-bar-power-fx", label: "Command bar buttons with Power Fx" },
    { href: "/guides/model-driven-quick-create-quick-view-subgrid", label: "Quick create, quick view and subgrids" }
  ],
  sources: [
    learnDoc("power-apps/developer/model-driven-apps/clientapi/walkthrough-write-your-first-client-script", "Write your first client script"),
    learnDoc("power-apps/developer/model-driven-apps/clientapi/clientapi-form-context", "Client API form context"),
    learnDoc("power-apps/developer/model-driven-apps/clientapi/reference/attributes/setvalue", "setValue (Client API reference)"),
    learnDoc("power-apps/developer/model-driven-apps/clientapi/reference/save-event-arguments/preventdefault", "preventDefault (Client API reference)")
  ]
};

export const shareModelDrivenAppGuide: Guide = {
  slug: "share-model-driven-app-security-roles",
  title: "Share a model-driven app: security roles, App Opener and the app link",
  shortTitle: "Share a model-driven app",
  description: "Give people access to a model-driven app: build a security role from App Opener with privileges on your tables, assign the role to the app and to users or teams, send the web link, and fix the usual reasons users can't open the app or see data.",
  eyebrow: "Power Apps how-to",
  keywords: [
    "share model-driven app",
    "model-driven app security role",
    "App Opener security role",
    "model-driven app link users",
    "users can't see model-driven app",
    "model-driven app Entra group team"
  ],
  published,
  updated: published,
  quickAnswer: "Model-driven apps are shared through Dataverse security roles, not like canvas apps. Create a role by copying App Opener, give it privileges on every table in your app, then in Power Apps select ... > Share on the app, pick that role, and add the users or teams. No email goes out, so copy the Web link from the app's Details and send it yourself. Users must also be in the environment and have a Power Apps license.",
  sections: [
    section(
      "how",
      "How sharing works",
      p("A model-driven app has no data of its own. What a user can see and do is set by the security roles they hold, through privileges on each table, such as Read on Equipment Requests at User level and Create at Business Unit level. Sharing the app means two things: the app is linked to a role, and the user holds that role."),
      table(
        ["Users need", "Where it comes from"],
        ["To be a user in the environment", "Added by an admin. Being in Microsoft 365 isn't enough"],
        ["A license", "Power Apps, or a Dynamics 365 license that covers the app"],
        ["A security role linked to the app", "Share on the app"],
        ["Privileges on the app's tables", "The same security role"]
      ),
      p("The person sharing needs admin rights in the environment, or a role with at least the privileges they're handing out.")
    ),
    section(
      "role",
      "Create the role",
      ol(
        "In the **Power Platform admin center**, open the environment, select **Settings** > **Users + permissions** > **Security roles**.",
        "Select **App Opener**, then **Copy security role**, and name the copy, such as \"Equipment Requests user\".",
        "Open the new role. Search for each table in your app and set its privileges.",
        "Select **Save + close**."
      ),
      table(
        ["Privilege", "Lets users", "Typical level for staff"],
        ["Create", "Add rows", "User"],
        ["Read", "Open and see rows", "Business Unit or Organization"],
        ["Write", "Edit rows", "User"],
        ["Delete", "Remove rows", "None or User"],
        ["Append / Append to", "Link rows through lookups, such as a request to an asset", "Match Read"],
        ["Assign / Share", "Change the owner or share a row", "None for most users"]
      ),
      note("Starting from App Opener gives the minimum privileges a user needs to open a model-driven app. If you build a role from scratch and leave those out, users get errors before they see any data. A new role from + New role includes them when Include App Opener privileges for running Model-Driven apps is on, which is the default.")
    ),
    section(
      "share",
      "Share the app",
      ol(
        "In Power Apps, select **Apps**, then **...** next to the app, then **Share**.",
        "Select the app and pick your security role from the drop-down. This links the role to the app.",
        "Add people or teams under **People** and give them the role.",
        "If the app uses premium components, select **Request licenses** to ask your admin for Power Apps licenses.",
        "Select **Share**."
      ),
      p("Sharing a model-driven app doesn't send an email. Select the app, then **Details**, and copy the **Web link**, or the **Mobile QR code** for phones. Post it on a SharePoint page or send it yourself.")
    ),
    section(
      "groups",
      "Use Entra groups instead of people",
      p("For more than a handful of users, create a Dataverse group team linked to a Microsoft Entra security group or Microsoft 365 group, and give the role to the team. New starters added to the group get access without anyone touching the app."),
      p("The role's **Member's privilege inheritance** setting matters here. With Direct User (Basic) access level and Team privileges, the default, members can own their own rows. With Team privileges only, they can only work with rows the team owns. See [security roles for canvas apps](/guides/power-apps-dataverse-security-roles-canvas-app) for the same model from a canvas app.")
    ),
    section(
      "troubleshoot",
      "When users can't get in",
      table(
        ["Symptom", "Likely cause"],
        ["App isn't in their app list", "Their role isn't linked to the app, or they don't hold it"],
        ["\"You don't have permission\" errors on open", "The role is missing the App Opener privileges. Copy App Opener instead"],
        ["App opens but a table is empty", "No Read privilege on that table, or Read is at User level and they own no rows"],
        ["Can't pick a value in a lookup", "Missing Read on the lookup's table, or Append and Append to"],
        ["License error", "No Power Apps license, or not one that covers this app"]
      ),
      p("For the exact Dataverse privilege error, see [Principal user is missing privilege](/errors/principal-user-is-missing-privilege-dataverse).")
    )
  ],
  faqs: [
    {
      question: "How do I share a model-driven app with users?",
      answer: "Make sure they're users in the environment with a license, give them a security role with privileges on the app's tables, and in Power Apps use Share on the app to link that role to it. Then send them the Web link from the app's Details."
    },
    {
      question: "Why doesn't sharing a model-driven app send an email?",
      answer: "Model-driven apps don't send a sharing email. Copy the Web link from the app's Details page and send it yourself."
    },
    {
      question: "What is the App Opener security role?",
      answer: "A predefined role with the minimum privileges needed to open a model-driven app. Copy it and add privileges on your own tables to make a role for your app."
    },
    {
      question: "Can I share a model-driven app with a security group?",
      answer: "Yes. Create a Dataverse team linked to a Microsoft Entra group and give the security role to the team. Group members get the app through the team."
    }
  ],
  relatedTools: ["dataverse-table-naming-helper"],
  relatedPatterns: ["dataverse-column-security-profiles"],
  relatedLinks: [
    { href: "/guides/power-apps-dataverse-security-roles-canvas-app", label: "Dataverse security roles for canvas apps" },
    { href: "/guides/power-apps-build-first-model-driven-app", label: "Build your first model-driven app" },
    { href: "/errors/principal-user-is-missing-privilege-dataverse", label: "Principal user is missing privilege" }
  ],
  sources: [
    learnDoc("power-apps/maker/model-driven-apps/share-model-driven-app", "Share a model-driven app"),
    learnDoc("power-platform/admin/create-edit-security-role", "Create or edit a security role"),
    learnDoc("power-platform/admin/security-roles-privileges", "Security roles and privileges")
  ]
};

export const copilotHandoffGuide: Guide = {
  slug: "copilot-studio-hand-off-to-person",
  title: "Copilot Studio: hand a conversation off to a person",
  shortTitle: "Copilot Studio handoff to a person",
  description: "Get a Copilot Studio agent to pass users to a human: how the Escalate topic is triggered, adding a Transfer conversation node, what context the live agent receives, and what to do when you don't have a customer service engagement hub.",
  eyebrow: "Copilot Studio how-to",
  keywords: [
    "Copilot Studio hand off to live agent",
    "Copilot Studio Escalate topic",
    "Transfer conversation node",
    "Copilot Studio talk to agent",
    "va_AgentMessage va_LastPhrases",
    "Copilot Studio escalate without Omnichannel"
  ],
  published,
  updated: published,
  quickAnswer: "When a user asks for a person, or the agent can't work out what they want, it redirects to the Escalate system topic. With a connected engagement hub, such as Dynamics 365 Customer Service, add a Transfer conversation node to Escalate (Topic management > Transfer conversation) and the live agent gets the conversation history and variables. Without a hub, edit Escalate to give contact details, or call a flow that raises a ticket.",
  sections: [
    section(
      "triggers",
      "When escalation happens",
      table(
        ["Trigger", "What happens"],
        ["The user asks for a person, such as \"talk to agent\"", "The agent redirects to the Escalate system topic"],
        ["The agent can't work out what the user wants", "It can redirect to Escalate"],
        ["A Question node gets no valid answer", "Can be set to escalate"],
        ["A topic reaches a Transfer conversation node", "The transfer starts straight away"]
      ),
      p("Out of the box, Escalate just tells the user they need to speak to a person. Agents created in Copilot Studio don't include a Transfer conversation node in Escalate, while agents created from Dynamics 365 Customer Service do.")
    ),
    section(
      "hub",
      "Transfer to a live agent",
      p("A real handoff needs an engagement hub, the system your support staff work in. Microsoft documents the setup for Omnichannel for Customer Service in Dynamics 365. Connect the hub first, then:"),
      ol(
        "Go to **Topics**, open the **System** tab and select **Escalate**.",
        "At the bottom, select **Add node** > **Topic management** > **Transfer conversation**.",
        "Optionally write a **Private message to agent**, such as a summary built from variables. The user doesn't see it.",
        "**Save**, test in the test pane, and **Publish**."
      ),
      p("To hand off from inside a topic, add a Message node that tells the user a transfer is coming, then a Transfer conversation node under it. Conversations that reach Transfer conversation are counted as Escalated in analytics.")
    ),
    section(
      "context",
      "What the live agent receives",
      table(
        ["Variable", "Holds"],
        ["va_LastPhrases", "The user's last message, such as \"Can I return my item\""],
        ["va_Phrases", "The user's messages in the conversation"],
        ["va_LastTopic", "The last topic the user triggered"],
        ["va_Topics", "Topics triggered by the user, not by redirects"],
        ["va_AgentMessage", "Your private message to the agent"],
        ["va_ConversationId, va_BotId, va_Language", "IDs and language, for routing"],
        ["Your topic variables", "Every variable from the topics, such as StoreLocation"]
      ),
      p("Topic variables from every topic are merged before sending. If two topics use the same name, the most recent value wins, so give variables you want the agent to see distinct names, such as OrderNumber rather than Number.")
    ),
    section(
      "no-hub",
      "No engagement hub? Escalate another way",
      p("Many internal agents, such as an IT helpdesk in Teams, have no live chat team behind them. You can still give users a way to reach a person."),
      ol(
        "Open the **Escalate** system topic and replace its message with real contact options, such as the service desk phone number, hours and portal link.",
        "Add a Question node asking whether to raise a ticket.",
        "If yes, call an [agent flow](/guides/copilot-studio-agent-call-power-automate-flow) that creates the ticket, or posts the conversation summary to a support channel in Teams, and returns the ticket number.",
        "End with a Message node that gives the user the ticket number and what happens next."
      ),
      code(`Escalate topic (no hub)
  Message: "I can't solve this one. The service desk is on 0800 123 456, 8am to 6pm."
  Question: "Shall I raise a ticket for you?"   -> Topic.RaiseTicket (Boolean)
  Condition: Topic.RaiseTicket = true
    Tool: Create service desk ticket (agent flow)
          inputs: System.User.DisplayName, System.Activity.Text
    Message: "Done. Your ticket is {Topic.TicketNumber}. Someone will reply by email."
  Topic management: End current topic`, "Escalate without a live agent"),
      note("Pass only what the support team needs into the flow. Conversation text can contain personal data, so check where the ticket or Teams post ends up.")
    ),
    section(
      "tips",
      "Make handoffs work well",
      ul(
        "Tell users how to escalate in the Conversation Start message, such as \"Type talk to a person at any time\".",
        "Collect the key facts before transferring, such as order number or device, so the person doesn't ask again.",
        "Watch the Escalated rate in analytics. Topics that often lead to escalation are the ones to improve first.",
        "Don't customize system topics until you're comfortable building a whole conversation, as Microsoft recommends."
      )
    )
  ],
  faqs: [
    {
      question: "How do I make a Copilot Studio agent transfer to a human?",
      answer: "Connect an engagement hub such as Dynamics 365 Customer Service, then add a Transfer conversation node (Topic management, Transfer conversation) to the Escalate system topic or to any topic. The live agent gets the conversation history and variables."
    },
    {
      question: "What does the Escalate topic do in Copilot Studio?",
      answer: "It runs when a user asks for a person or when the agent can't work out the request. By default it only shows a message. Add a Transfer conversation node or your own steps to make it hand off."
    },
    {
      question: "Can a Copilot Studio agent escalate without Omnichannel?",
      answer: "It can't transfer a live chat without a hub, but you can edit the Escalate topic to show contact details or call an agent flow that raises a ticket or posts to a Teams channel."
    },
    {
      question: "What information does Copilot Studio pass to the live agent?",
      answer: "Context variables such as va_LastPhrases, va_Phrases, va_LastTopic, va_Topics, va_AgentMessage and va_ConversationId, plus all topic variables, merged across topics."
    }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/copilot-studio-first-agent-topics-teams", label: "Your first Copilot Studio agent" },
    { href: "/guides/copilot-studio-agent-call-power-automate-flow", label: "Copilot Studio agent flows" },
    { href: "/guides/copilot-studio-knowledge-sources", label: "Copilot Studio knowledge sources" }
  ],
  sources: [
    learnDoc("microsoft-copilot-studio/advanced-hand-off", "Hand off to a live agent"),
    learnDoc("microsoft-copilot-studio/authoring-system-topics", "Use system topics")
  ]
};
