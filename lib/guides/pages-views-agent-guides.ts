import { code, learnDoc, note, ol, p, section, table, ul, type Guide } from "./types";

// Checked on 2026-11-30 against the Power Apps docs (Overview of custom pages, Add a custom page to your
// model-driven app, Design a custom page, Use Power Fx in a custom page, Known issues with custom pages, Navigate to
// a custom page by using client API, Understand model-driven app views, Create and edit public or system views,
// Create or edit filters in views, Sort rows in a view, Choose and configure columns, Create or edit a system
// chart, Create or edit dashboards, Reporting considerations) and the Copilot Studio docs (Quickstart: Create and
// deploy an agent, Create and edit topics, Set topic triggers, Work with variables, Connect and configure an agent
// for Teams and Microsoft 365).

const published = "2026-11-30";

export const customPagesGuide: Guide = {
  slug: "model-driven-custom-pages",
  title: "Custom pages: put a canvas page inside a model-driven app",
  shortTitle: "Custom pages in model-driven apps",
  description: "Build a custom page for a model-driven app: create it from the app designer, design it with responsive containers, pass it a record with Navigate and Param, open it as a full page, dialog or side pane, publish it the right way, and know the limits before you start.",
  eyebrow: "Power Apps how-to",
  keywords: [
    "custom page model-driven app",
    "add custom page to model-driven app",
    "open custom page as dialog",
    "custom page Param recordId",
    "Navigate custom page Power Fx",
    "custom page vs embedded canvas app"
  ],
  published,
  updated: published,
  quickAnswer: "A custom page is a one-screen canvas page that lives inside a model-driven app. Open the app in the app designer, select Add page > Custom page > Create custom page, and build it in Power Apps Studio with any connector. Save and Publish it, then publish the model-driven app too, or the app keeps showing the old version. Open it from the site map, from a command bar button with Navigate, or as a dialog or side pane with Xrm.Navigation.navigateTo in JavaScript.",
  sections: [
    section(
      "why",
      "When a custom page is the right tool",
      p("Model-driven forms and views are quick to build but fixed in layout. A custom page gives you the canvas designer for one screen, such as a guided intake page, a map, a summary of several tables, or a dialog that asks for a reason before closing a request."),
      table(
        ["Use", "When"],
        ["Main form, view or dashboard", "A standard record form or list does the job. Always try these first"],
        ["Custom page", "You need a free layout, several tables on one screen, other connectors, or a dialog"],
        ["Embedded canvas app", "Older approach that sits on a form only. Microsoft recommends custom pages instead for tighter integration and better performance"],
        ["Standalone canvas app", "The app isn't model-driven at all"]
      ),
      p("Custom pages follow the model-driven app's license and sharing. They don't count toward app limits and don't need sharing separately with users.")
    ),
    section(
      "create",
      "Create the page",
      ol(
        "In **Solutions**, open the solution, select the model-driven app and select **Edit**.",
        "In the app designer, select **Add page** > **Custom page** > **Create custom page**. Power Apps Studio opens in a new tab.",
        "Add data from **Data**: Dataverse tables or any Power Apps connector.",
        "Build one screen. Use a vertical container as the top level and set it to fill the page, as below.",
        "**Save** and **Publish** in Power Apps Studio, then close the tab.",
        "Back in the app designer, select **Dismiss** on the prompt, then **Publish** the app and **Preview** it."
      ),
      code(`// Top-level container fills the page
X = 0
Y = 0
Width = Parent.Width
Height = Parent.Height

// App object: avoid page-level scroll bars
MinScreenHeight = 200
MinScreenWidth = 200`, "Layout starting point"),
      note("Publish order matters. After every change, publish the custom page first, then publish each model-driven app that uses it. Until you do, users keep getting the last version the app was published with.")
    ),
    section(
      "design",
      "Make it look like the rest of the app",
      ul(
        "Custom pages support a set of controls: modern Label, Text Box, Date Picker, Button, Combo Box, Check Box, Toggle, Radio Group, Slider and Rating, plus containers, Gallery, Icon, Image, Edit and Display forms, canvas components and code components.",
        "Text in a custom page is scaled up by 1.33, so divide the size you want by 1.33. A 14 point label needs FontSize 10.52, and a 17 point title needs 12.75.",
        "The theme matches the model-driven app's default blue automatically.",
        "Keep one screen per page and move between pages with Navigate. You can turn on **Settings** > **Display** > **Enable multiple screens**, but then you manage the screen stack yourself.",
        "Tab order follows the layout, so you don't set TabIndex."
      ),
      p("Build the layout with [responsive containers](/guides/power-apps-responsive-layout-containers) so the page works from a wide monitor down to a narrow side pane.")
    ),
    section(
      "open",
      "Open the page and pass it a record",
      p("From the site map, users open it like any other page. From Power Fx, in another custom page or a [command bar button](/guides/model-driven-command-bar-power-fx), use Navigate."),
      code(`// Open a custom page
Navigate( 'Request Review Page' )

// Open it with the selected record
Navigate( RequestGallery.Selected, { Page: 'Request Review Page' } )

// In the target page, load that record
frmReview.Item = LookUp( 'Equipment Requests', 'Equipment Request' = GUID( Param("id") ) )

// Close the page or dialog and go back
Back()`, "Navigate, Param and Back"),
      p("Navigate from Power Fx always opens inline. To open a page as a centered dialog or a side dialog, use JavaScript with navigateTo, pageType custom and the page's logical name from the solution. A record passed this way arrives as Param(\"recordId\")."),
      code(`Xrm.Navigation.navigateTo(
  { pageType: "custom", name: "new_requestreviewpage_1a2b3",
    entityName: "new_equipmentrequest", recordId: requestId },
  { target: 2, position: 2, width: { value: 500, unit: "px" }, title: "Review request" }
);`, "JavaScript: open as a side dialog (position 1 is centered)")
    ),
    section(
      "limits",
      "Limits and known issues",
      table(
        ["Limit", "Guidance"],
        ["Custom pages per app", "Up to 25. More slows the first launch after each publish"],
        ["Connectors across all custom pages", "Up to 10"],
        ["Connection references across all custom pages", "Up to 20"],
        ["Session", "The canvas session can time out after 8 hours and asks the user to refresh"]
      ),
      ul(
        "All custom pages in an app share one set of connections, so users are asked to consent to every connector the first time, even for pages they haven't opened.",
        "If a user selects Don't allow on the consent prompt, the page loads with no data and no warning.",
        "Third-party cookies must be allowed in the browser.",
        "Not supported in the Dynamics 365 App for Outlook. On mobile it's in preview, online only, with no barcode scanning, camera or attachments.",
        "Going back to a page doesn't restore its state. It loads fresh.",
        "App.ConfirmExit and users' date and number format settings aren't supported.",
        "Another maker can only edit the page after you share it with them."
      )
    )
  ],
  faqs: [
    {
      question: "How do I add a custom page to a model-driven app?",
      answer: "Open the app in the app designer and select Add page, Custom page, then Create custom page. Build it in Power Apps Studio, save and publish it, then publish the model-driven app."
    },
    {
      question: "Why don't my custom page changes show in the app?",
      answer: "The model-driven app keeps the version of the custom page it was last published with. Publish the custom page, then publish every model-driven app that uses it."
    },
    {
      question: "How do I pass a record to a custom page?",
      answer: "Use Navigate with the record and the Page option, then read Param(\"id\") in the custom page and use LookUp with GUID to load it. From JavaScript navigateTo, pass recordId and read Param(\"recordId\")."
    },
    {
      question: "Can a custom page open as a dialog?",
      answer: "Yes, but only from JavaScript with Xrm.Navigation.navigateTo and target 2. Navigate in Power Fx always opens the page inline."
    }
  ],
  relatedTools: ["power-fx-formatter"],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/power-apps-build-first-model-driven-app", label: "Build your first model-driven app" },
    { href: "/guides/model-driven-command-bar-power-fx", label: "Command bar buttons with Power Fx" },
    { href: "/guides/model-driven-vs-canvas-apps", label: "Model-driven vs canvas apps" }
  ],
  sources: [
    learnDoc("power-apps/maker/model-driven-apps/model-app-page-overview", "Overview of custom pages for model-driven apps"),
    learnDoc("power-apps/maker/model-driven-apps/add-page-to-model-app", "Add a custom page to your model-driven app"),
    learnDoc("power-apps/maker/model-driven-apps/page-powerfx-in-model-app", "Use Power Fx in a custom page"),
    learnDoc("power-apps/developer/model-driven-apps/clientapi/navigate-to-custom-page-examples", "Navigate to a custom page by using client API"),
    learnDoc("power-apps/maker/model-driven-apps/model-app-page-issues", "Known issues with custom pages")
  ]
};

export const viewsChartsDashboardsGuide: Guide = {
  slug: "model-driven-views-charts-dashboards",
  title: "Model-driven views, charts and dashboards",
  shortTitle: "Views, charts and dashboards",
  description: "Give model-driven app users the lists and numbers they need: create public views with columns, filters and sorting, build system charts, combine them on a dashboard, add them to the app, and avoid the 50,000-row chart limit.",
  eyebrow: "Power Apps how-to",
  keywords: [
    "model-driven app views",
    "create public view Dataverse",
    "model-driven app chart",
    "model-driven dashboard",
    "view filter related table",
    "chart not showing in model-driven app"
  ],
  published,
  updated: published,
  quickAnswer: "Views, charts and dashboards are all built in a solution. For a view, open the table's Views area, select Add view, add columns with + View column, set filters with Edit filters and sorting with Sort by, then Save and publish. For a chart, open the table's Charts area and select New chart. For a dashboard, select New > Dashboard, pick a layout, and add up to six charts or lists. Then make sure the app includes them, or users won't see them.",
  sections: [
    section(
      "views",
      "Views: the lists users work from",
      p("A view sets which columns show, their order and width, the default sort, and a filter. Users pick views from the view selector, and the same views feed subgrids, charts and dashboards."),
      table(
        ["Type", "Who makes it", "Notes"],
        ["Public", "Makers", "Shown in the view selector. Use these in subgrids and dashboards"],
        ["System", "Built in", "Quick Find, Advanced Find, Associated and Lookup. Not in the view selector and can't be deleted"],
        ["Personal", "Users", "Made with Create view in the app. Visible only to that user unless shared"]
      ),
      p("The Quick Find view also decides which columns the search box searches, and the Lookup view decides what users see when they pick a row in a lookup. Both are worth a look on every custom table.")
    ),
    section(
      "create-view",
      "Create a public view",
      ol(
        "In **Solutions**, open the table and select the **Views** area, then **Add view**. Give it a name such as \"Open requests due this week\" and select **Create**.",
        "Select **+ View column**, or drag columns in from **Table columns**. The **Related** tab adds columns from parent tables, such as the asset's location.",
        "Set the sort with **Sort by**, and add a second level with **Then sort by**.",
        "Select **Edit filters** to open the expression builder. Use **Add row** for a condition and **Add group** for an Or group.",
        "Select **Save and publish**."
      ),
      ul(
        "Keep views lean. Each extra column slows the grid.",
        "Leave out the column you filter on. In a view of open requests, a Status column says Open on every row. Put it in the view name instead.",
        "To filter on a related table, use **Add related table**. The only operator it allows is Contains data, for example \"has at least one open request\".",
        "Public views with Contains data or Does not contain data filters don't show up in legacy Advanced Find."
      )
    ),
    section(
      "charts",
      "Charts",
      ol(
        "Open the table and select **Charts** under **Data experiences**, then **New chart**.",
        "Pick the **Column** to measure, the **Aggregate**, such as Count or Sum, and the **Chart type**, such as Column, Bar, Pie or Doughnut.",
        "Select **Next**, pick the category column for the horizontal axis, and select **Apply**.",
        "Select **Save**, then **Publish**."
      ),
      table(
        ["Option", "What it does"],
        ["Aggregate", "Text columns allow Count: All or Count: Non-empty. Number columns also allow Sum, Average, Max and Min"],
        ["Add a series", "Plots a second measure on the same chart"],
        ["Add a category", "Splits by a second column, such as status by month. Up to two categories and one series"],
        ["Stacked / 100% Stacked", "Stacks values on bar, column and area charts"],
        ["Top / Bottom", "Shows only the highest or lowest few, such as the top 5 assets by requests"]
      ),
      p("A chart has no fixed data. It runs over whichever view the user has selected, so \"Requests by status\" over \"My open requests\" shows only theirs."),
      note("Charts and dashboard lists only work over fewer than 50,000 rows. Above that, users see \"The maximum record limit is exceeded. Reduce the number of records.\" Filter the view down, for example to this quarter. See [the error page](/errors/maximum-record-limit-exceeded-model-driven-chart) for fixes.")
    ),
    section(
      "dashboards",
      "Dashboards",
      ol(
        "In the solution, select **New** > **Dashboard** and pick a layout: 2-column, 3-column, 3-column varied width or 4-column overview. Power BI embedded is a separate option.",
        "Name the dashboard.",
        "Select the chart or list icon in a tile, then pick the **Record Type** (table), **View** and **Chart**, and select **Add**.",
        "Add up to six components, then **Save**, **Close** and **Publish**."
      ),
      p("System dashboards are visible to every user once published. Users can also build their own personal dashboards and set one as their default."),
      p("For reports beyond what charts can do, embed a Power BI report instead. See [Power BI with Power Apps and Power Automate](/guides/power-bi-power-apps-power-automate-integration).")
    )
    ,
    section(
      "app",
      "Make sure the app shows them",
      p("A new view, chart or dashboard isn't always visible in an app automatically. If the app was set to include only selected views or charts for a table, add the new ones."),
      ol(
        "Open the app in the app designer.",
        "Select the table's page, then the views or charts, and tick the new ones. Add dashboards to the navigation as a page.",
        "**Save** and **Publish** the app."
      ),
      note("If a view appears in the table but not in a subgrid or dashboard setup, its query may combine an outer join with a filter on the related table, which those editors don't support. Rewrite the filter, or set the view as the table's default public view.")
    )
  ],
  faqs: [
    {
      question: "How do I create a view in a model-driven app?",
      answer: "In a solution, open the table's Views area and select Add view. Add columns, set the sort and filters, and select Save and publish. Then make sure the app includes the view."
    },
    {
      question: "Why doesn't my new chart show up in the app?",
      answer: "The app was probably built with specific charts selected for the table. Open the app in the app designer, select the new chart for the table, then save and publish the app."
    },
    {
      question: "How many charts can a model-driven dashboard have?",
      answer: "A standard dashboard holds up to six components, which can be charts or lists."
    },
    {
      question: "Can a model-driven view filter on a related table?",
      answer: "Yes. In the expression builder, use Add related table. Contains data is the only operator allowed on the related table."
    }
  ],
  relatedTools: ["dataverse-table-naming-helper"],
  relatedPatterns: ["dataverse-views-in-canvas-app-filter"],
  relatedLinks: [
    { href: "/guides/power-apps-build-first-model-driven-app", label: "Build your first model-driven app" },
    { href: "/guides/model-driven-quick-create-quick-view-subgrid", label: "Quick create, quick view and subgrids" },
    { href: "/guides/power-bi-power-apps-power-automate-integration", label: "Power BI with Power Apps and Power Automate" }
  ],
  sources: [
    learnDoc("power-apps/maker/model-driven-apps/create-edit-views", "Understand model-driven app views"),
    learnDoc("power-apps/maker/model-driven-apps/create-edit-views-app-designer", "Create and edit public or system views"),
    learnDoc("power-apps/maker/model-driven-apps/create-edit-view-filters", "Create or edit filters in views"),
    learnDoc("power-apps/maker/model-driven-apps/create-edit-system-chart", "Create or edit a system chart"),
    learnDoc("power-apps/maker/model-driven-apps/create-edit-dashboards", "Create or edit dashboards")
  ]
};

export const firstCopilotAgentGuide: Guide = {
  slug: "copilot-studio-first-agent-topics-teams",
  title: "Your first Copilot Studio agent: topics, variables and publishing to Teams",
  shortTitle: "First Copilot Studio agent",
  description: "Build a Copilot Studio agent from start to finish: describe it, add knowledge, write a topic with questions, conditions and variables, choose the right trigger, test it, publish it, and add it to Teams and Microsoft 365 Copilot for your team or the whole organization.",
  eyebrow: "Copilot Studio how-to",
  keywords: [
    "create Copilot Studio agent",
    "Copilot Studio topics",
    "Copilot Studio variables",
    "publish Copilot Studio agent to Teams",
    "Copilot Studio trigger The agent chooses",
    "Copilot Studio Microsoft 365 Copilot channel"
  ],
  published,
  updated: published,
  quickAnswer: "Go to copilotstudio.microsoft.com, describe what the agent should do in up to 1,024 characters, and Copilot Studio drafts its name, description and instructions. Add knowledge so it can answer questions, and add topics for conversations that must follow set steps, such as booking leave. Test it in the test pane, select Publish, then open Channels > Microsoft 365 and Microsoft Teams and select Add channel. Share it with your team, or submit it to the org catalog for admin approval.",
  sections: [
    section(
      "plan",
      "Plan what the agent does",
      table(
        ["Users want to", "Build it with"],
        ["Ask questions answered in documents", "[Knowledge sources](/guides/copilot-studio-knowledge-sources)"],
        ["Go through set steps, such as a leave request", "A topic with questions and conditions"],
        ["Get something done in another system", "A tool, such as an [agent flow](/guides/copilot-studio-agent-call-power-automate-flow)"]
      ),
      p("Most first agents need knowledge plus two or three topics. Start small: an IT help agent that answers from the IT policies site, plus one topic that collects details for a new laptop request.")
    ),
    section(
      "create",
      "Create the agent",
      ol(
        "Sign in at **copilotstudio.microsoft.com**.",
        "In the box on the **Home** page, describe the agent in your own words, up to 1,024 characters. Say who it's for, what it helps with and how it should answer.",
        "Copilot Studio creates the agent and opens its **Overview** page with a generated name, description and instructions. Edit them until they read the way you want.",
        "Optionally change the icon: select it in the top bar, then **Change icon**. Use a PNG under 72 KB and at most 192 × 192 pixels."
      ),
      code(`You help staff at Contoso with IT questions.
Answer from the IT policies site. Keep answers short and link the source.
If someone needs new equipment, use the New laptop request topic.
If you can't answer, say so and suggest raising a ticket at the IT portal.`, "Example instructions"),
      note("A trial license lets you build and test an agent, but not publish it. Sort out licensing before you promise users a date.")
    ),
    section(
      "topics",
      "Write a topic",
      p("A topic is a conversation path made of nodes. Under generative orchestration the agent picks a topic from its name and description. Under classic orchestration it picks from trigger phrases."),
      ol(
        "Go to **Topics**, select **Add a topic** > **From blank**.",
        "Select **Details** and name the topic, such as \"New laptop request\". Don't use periods in topic names.",
        "On the **Trigger** node, describe when to use it, for example \"The user wants a new or replacement laptop.\"",
        "Select **Add node** (+) under the trigger and build the conversation, then **Save**."
      ),
      table(
        ["Node", "Use it to"],
        ["Message", "Send the user a message"],
        ["Question", "Ask something and save the answer to a variable"],
        ["Adaptive Card", "Show a form with buttons or input fields"],
        ["Condition", "Branch on a variable, such as reason = Broken"],
        ["Variable management", "Set, parse or clear variables"],
        ["Topic management", "Go to another topic, transfer to a person, or end the topic or conversation"],
        ["Tool", "Call a flow, connector or other tool"],
        ["Advanced", "Generative answers, HTTP requests, events and more"]
      ),
      code(`Trigger: The agent chooses
  "The user wants a new or replacement laptop."
Question: "Is this a replacement or a new starter?"   -> Topic.RequestType
Condition: Topic.RequestType = "Replacement"
  Question: "What's wrong with the current laptop?"  -> Topic.Reason
Tool: Create laptop request (agent flow)  inputs: RequestType, Reason, user email
Message: "Done. Your request number is {Topic.RequestNumber}."
Topic management: End current topic`, "New laptop request topic")
    ),
    section(
      "triggers",
      "Pick the right trigger",
      table(
        ["Trigger", "Fires when"],
        ["The agent chooses", "The topic's name and description match the user's message. Default with generative orchestration"],
        ["User says a phrase", "The message matches its trigger phrases. Default with classic orchestration"],
        ["It's redirected to", "Another topic sends the user here"],
        ["The user is inactive for a while", "The user goes quiet, such as to send a reminder"],
        ["A message is received", "Any message arrives, before topic matching"]
      ),
      p("With The agent chooses, the description is the trigger, so write it like a sentence about the user's goal. Vague descriptions such as \"Laptops\" make the agent pick the wrong topic.")
    ),
    section(
      "variables",
      "Variables",
      table(
        ["Scope", "Available in"],
        ["Topic", "Only the topic that made it. The default"],
        ["Global", "Every topic. Change a topic variable's scope to make it global"],
        ["System", "Every topic, set by Copilot Studio, such as System.User.DisplayName and System.Conversation.Id"],
        ["Environment", "Read-only values from Power Platform environment variables"]
      ),
      ul(
        "A Question node saves the answer to a variable, named in **Save user response as**. Rename it so formulas stay readable.",
        "A variable's type, such as String, Number, Boolean, Record or Table, is fixed by the first value it gets.",
        "Use topic inputs and outputs to pass values when one topic redirects to another, instead of making everything global.",
        "Conditions can use Power Fx. Select **Formula** in the condition builder for anything the visual editor can't express."
      )
    ),
    section(
      "test",
      "Test it",
      ul(
        "Open the **Test** pane and talk to the agent the way your users will, typos and all.",
        "Follow the checkmarks on each node as it runs to see which path the conversation took.",
        "Open the variables panel to watch the values change.",
        "Start a new test session after each change, so old variables don't hide problems."
      )
    ),
    section(
      "publish",
      "Publish to Teams and Microsoft 365 Copilot",
      ol(
        "Select **Publish**, then **Publish** again to confirm. Publish at least once before adding a channel.",
        "Select **Channels** on the top menu, then the **Microsoft 365 and Microsoft Teams** tile.",
        "Keep **Make agent available in Microsoft Copilot** ticked if users should reach it in Microsoft 365 Copilot too. Otherwise it's Teams only.",
        "Select **Add channel**. To try it yourself, select **See agent in Teams**, then **Add**."
      ),
      table(
        ["Availability option", "Who gets it"],
        ["Copy link", "Anyone who can access the agent and opens the link. Not in the Teams mobile app"],
        ["Show to my teammates and shared users", "People you shared the agent with, in the Shared with you section of the Agent Store"],
        ["Show to everyone in my org", "Everyone, after a Teams admin approves it in the org catalog"],
        ["Download .zip", "An app package an admin can upload to Teams"]
      ),
      ul(
        "Later content changes go live when you publish again, with no new admin approval. Ongoing chats keep the old version until the user types \"start over\".",
        "Changing the icon or descriptions means users who installed from a link reinstall, and an approved agent is submitted again.",
        "Your organization must allow Power Platform apps in Teams.",
        "Turn on authentication so people outside your organization can't use the agent. SharePoint knowledge doesn't work in group chats and channels."
      )
    )
  ],
  faqs: [
    {
      question: "How do I create an agent in Copilot Studio?",
      answer: "Sign in at copilotstudio.microsoft.com and describe what the agent should do on the Home page. Copilot Studio drafts the name, description and instructions, which you can edit on the Overview page."
    },
    {
      question: "How do I publish a Copilot Studio agent to Teams?",
      answer: "Publish the agent, then go to Channels, select Microsoft 365 and Microsoft Teams, and select Add channel. Share it with chosen users, or submit it to the org catalog so a Teams admin can approve it for everyone."
    },
    {
      question: "What is the difference between topic and global variables in Copilot Studio?",
      answer: "A topic variable only exists in the topic that created it, which is the default. A global variable can be read and set in every topic in the agent."
    },
    {
      question: "Why does my Copilot Studio agent pick the wrong topic?",
      answer: "With generative orchestration the agent matches the user's message to each topic's name and description. Make the descriptions specific about the user's goal, and different from each other."
    }
  ],
  relatedTools: ["power-fx-formatter"],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/copilot-studio-knowledge-sources", label: "Copilot Studio knowledge sources" },
    { href: "/guides/copilot-studio-agent-call-power-automate-flow", label: "Copilot Studio agent flows" },
    { href: "/guides/power-automate-teams-quick-start", label: "Teams in Power Automate" }
  ],
  sources: [
    learnDoc("microsoft-copilot-studio/fundamentals-get-started", "Quickstart: Create and deploy an agent"),
    learnDoc("microsoft-copilot-studio/authoring-create-edit-topics", "Create and edit topics"),
    learnDoc("microsoft-copilot-studio/authoring-triggers", "Set topic triggers"),
    learnDoc("microsoft-copilot-studio/authoring-variables-about", "Work with variables"),
    learnDoc("microsoft-copilot-studio/publication-add-bot-to-microsoft-teams", "Connect and configure an agent for Teams and Microsoft 365")
  ]
};
