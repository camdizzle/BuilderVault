import { code, learnDoc, note, ol, p, section, table, tool, ul, type Guide } from "./types";

// Checked on 2026-11-30 against the Power Apps docs (Create or edit quick create forms, Create or edit quick view
// forms, Add and configure a subgrid component, Power Apps grid control, Modern commanding overview, Customize the
// command bar using command designer, Using Power Fx with commands, Modern commanding known limitations) and the
// Copilot Studio docs (Knowledge sources summary, Unstructured data as a knowledge source, Add SharePoint as a
// knowledge source).

const published = "2026-11-30";

export const modelDrivenFormsGuide: Guide = {
  slug: "model-driven-quick-create-quick-view-subgrid",
  title: "Model-driven forms: quick create, quick view and subgrids",
  shortTitle: "Quick create, quick view and subgrids",
  description: "Make model-driven forms faster to use: a quick create form for adding related rows without leaving the page, a quick view form that shows the parent's details from a lookup, a subgrid of related rows, and the Power Apps grid for editing those rows inline.",
  eyebrow: "Power Apps how-to",
  keywords: [
    "quick create form model-driven app",
    "quick view form lookup",
    "add subgrid to form Power Apps",
    "editable subgrid model-driven",
    "Power Apps grid control enable editing",
    "enable quick create forms table"
  ],
  published,
  updated: published,
  quickAnswer: "A model-driven main form gets three helpers. A quick create form is a short form that opens in a side pane when users select + New from a lookup, a subgrid or the Create button, so they add a row without leaving the page. A quick view form shows read-only details of the row picked in a lookup, such as the customer's phone and email. A subgrid lists related rows, such as all the requests for an asset. To edit those rows inline, swap the subgrid's control to the Power Apps grid and set Enable editing to Yes.",
  sections: [
    section(
      "which",
      "Which one do you need",
      table(
        ["You want to", "Use"],
        ["Add a related row without leaving the record", "Quick create form"],
        ["Show details of the row picked in a lookup", "Quick view form"],
        ["List the child rows of this record", "Subgrid"],
        ["Edit those child rows in place", "Subgrid with the Power Apps grid, editing on"]
      ),
      p("The examples below use an Asset table and an Equipment Request table with a lookup from Request to Asset, as in [your first model-driven app](/guides/power-apps-build-first-model-driven-app). All three are built in the form designer inside a solution, and none of them need code.")
    ),
    section(
      "quick-create",
      "Quick create forms",
      p("A quick create form opens in a pane over the page. Users get it from **Create** on the navigation bar, or from **+ New** on a lookup or a subgrid. When they save, the new row is filled into the lookup or appears in the subgrid."),
      ol(
        "Open the table in your solution and, under **Properties** > **Advanced options**, tick **Enable quick create forms**. Save the table.",
        "Make sure the table is added to the app. Quick create only shows for tables in the app.",
        "Go to **Forms** > **New form** > **Quick create form**.",
        "Drag in the few columns people need to start a row, such as Name, Request type and Needed by. Leave the rest for the main form.",
        "Select **Save and publish**."
      ),
      ul(
        "Only one quick create form is used per table. If there are several, the first in the form order wins, and you can't assign them to security roles.",
        "The layout is fixed at one section with three columns.",
        "It can't hold subgrids, quick view forms, web resources, iFrames, Notes or Bing Maps.",
        "Columns that are required on the table still have to be filled, so include them or the save fails."
      ),
      note("Keep the quick create form short. It's for starting a row fast, and users can open the full main form afterwards for the rest.")
    ),
    section(
      "quick-view",
      "Quick view forms",
      p("A quick view form is a read-only card that shows columns from the row a lookup points at. On an Equipment Request, it can show the chosen asset's serial number, location and warranty end date, so nobody has to open the asset."),
      ol(
        "On the **parent** table, here Asset, go to **Forms** > **New form** > **Quick view form**.",
        "Add the columns to show and select **Save and publish**.",
        "Open the **child** table's main form, here Equipment Request.",
        "Select **Components** > **Quick view**, then pick the **Lookup** column (Asset) and the quick view form you just made. Select **Done**.",
        "Select **Save and publish**."
      ),
      ul(
        "The quick view only appears when the lookup has a value. Empty lookup, no card.",
        "It's read-only. Users edit the asset on the asset's own form.",
        "Quick view forms don't run form scripts and can't be assigned to security roles.",
        "You can only add one to a form that has a lookup to that table."
      )
    ),
    section(
      "subgrid",
      "Subgrids",
      p("A subgrid lists related rows on the parent's form, such as every Equipment Request for an Asset, with + New and the other grid commands above it."),
      ol(
        "Open the Asset main form and add a one-column section where the list should go.",
        "Select the section, then **Components** > **Subgrid**.",
        "Tick **Show related records**, pick the **Table** (Equipment Requests, through the Asset lookup) and the **Default view**. Select **Done**.",
        "In the subgrid's properties, set the options below, then **Save and publish**."
      ),
      table(
        ["Option", "What it does"],
        ["Allow users to change view", "Lets users switch to other views of the table"],
        ["Show all views", "Lets them pick any view of the table. Clear it to list only selected views"],
        ["Hide search box", "Removes the search box above the grid"],
        ["Show chart only", "Shows a chart of the rows instead of the list"],
        ["Maximum number of rows", "Rows per page, from 2 to 250"],
        ["Hide on phone", "Hides the subgrid on phones to keep the form short"]
      ),
      p("Without **Show related records**, the subgrid lists every row in the view, not just this asset's. That's almost never what you want on a record form.")
    ),
    section(
      "editable",
      "Edit rows inline with the Power Apps grid",
      p("The Power Apps grid control replaces the older read-only and editable grids. It gives infinite scrolling, selecting up to 1,000 rows at a time, and inline editing. Editing is off until you turn it on."),
      ol(
        "In the form designer, select **Components**, expand **Grid** and pick **Power Apps grid control**. If it isn't listed, select the subgrid, then **+ Component** under **Components** in the right pane, and pick it there.",
        "Set **Enable editing** to **Yes**.",
        "Leave **Show row status icons** on, so users see when a row is saving or invalid.",
        "Select **Done**, then **Save and publish**."
      ),
      ul(
        "Editable grids show toggles for Yes/No columns and pickers for choices and dates, which is how users can tell the grid is editable.",
        "To make all of a table's views editable, add the control to the table in classic solution explorer instead of to one subgrid.",
        "**Use first column for lookup edits** shows the lookup view's first column when editing a lookup cell, instead of the primary column.",
        "Customizing lookup cells isn't supported when the grid is editable."
      ),
      note("Business rules and required columns still apply in the grid. If a row won't save, the row status icon shows why.")
    )
  ],
  faqs: [
    {
      question: "Why doesn't my quick create form show up?",
      answer: "Check that Enable quick create forms is ticked on the table, the table is added to the app, and the form is published. Only the first quick create form in the form order is used."
    },
    {
      question: "Can I edit data in a quick view form?",
      answer: "No. Quick view forms are read-only and only show when the lookup they're tied to has a value. Users edit the row on its own main form."
    },
    {
      question: "How do I make a subgrid editable in a model-driven app?",
      answer: "Change the subgrid's component to the Power Apps grid control and set Enable editing to Yes, then save and publish the form. The control isn't editable by default."
    },
    {
      question: "Why does my subgrid show rows that aren't related to the record?",
      answer: "Show related records isn't ticked. Without it, the subgrid lists every row in the chosen view instead of only the rows linked to this record."
    }
  ],
  relatedTools: ["dataverse-table-naming-helper"],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/power-apps-build-first-model-driven-app", label: "Build your first model-driven app" },
    { href: "/guides/dataverse-table-relationships-lookups-cascade", label: "Dataverse table relationships" },
    { href: "/guides/dataverse-business-rules", label: "Dataverse business rules" }
  ],
  sources: [
    learnDoc("power-apps/maker/model-driven-apps/create-edit-quick-create-forms", "Create or edit quick create forms"),
    learnDoc("power-apps/maker/model-driven-apps/create-edit-quick-view-forms", "Create or edit quick view forms"),
    learnDoc("power-apps/maker/model-driven-apps/form-designer-add-configure-subgrid", "Add and configure a subgrid component"),
    learnDoc("power-apps/maker/model-driven-apps/the-power-apps-grid-control", "Power Apps grid control")
  ]
};

export const commandBarPowerFxGuide: Guide = {
  slug: "model-driven-command-bar-power-fx",
  title: "Add a command bar button with Power Fx in a model-driven app",
  shortTitle: "Command bar buttons with Power Fx",
  description: "Use the command designer to add your own buttons to a model-driven app's command bar: where they can go, a Run formula action with Patch and Notify, a Visible formula that uses Self.Selected, sharing the command component library, and the limits to know first.",
  eyebrow: "Power Apps how-to",
  keywords: [
    "model-driven app command bar Power Fx",
    "command designer Power Apps",
    "custom button model-driven app",
    "Self.Selected.Item",
    "modern commanding visibility formula",
    "command component library"
  ],
  published,
  updated: published,
  quickAnswer: "Open the model-driven app in the app designer, select ... next to a table's page, then Edit command bar and pick a location such as Main form or Main grid. Choose Power Fx when asked, select New > Command, set the label and icon, set Action to Run formula and write the formula, such as Patch(Accounts, Self.Selected.Item, {...}). For conditional buttons, set Visibility to Show on condition from formula. Save and Publish, then wait a few minutes before testing.",
  sections: [
    section(
      "where",
      "Where a button can go",
      table(
        ["Location", "Shows on"],
        ["Main grid", "The full-page list of the table's rows. The first five commands also show as quick actions"],
        ["Main form", "The top of the table's main form"],
        ["Subgrid view", "Subgrids of this table on other tables' forms"],
        ["Associated view", "The Related tab of a parent row showing this table"]
      ),
      p("Modern commands only show in the app you're editing, so a button added for one app doesn't leak into others. The global header and dashboard command bars can't be changed in the command designer.")
    ),
    section(
      "create",
      "Create the command",
      ol(
        "In **Solutions**, open the solution, select the model-driven app and choose **...** > **Edit** to open the app designer.",
        "In **Pages**, select **...** next to the table's view, then **Edit command bar**.",
        "Pick the location, such as **Main form**, and select **Edit**.",
        "The first time, choose **Power Fx**. This creates the app's command component library, which stores the formulas. You can still use JavaScript later.",
        "Select **New** > **Command**. Set the **Label**, an **Icon**, a **Tooltip title** and the **Accessibility text**.",
        "Set **Action** to **Run formula** and write the formula in the formula bar.",
        "Drag the button where you want it, select **Save and Publish**, then **Play** to test."
      ),
      note("Publishing Power Fx commands runs in the background and can take a few minutes, longer the first time. If the button doesn't appear, wait, then refresh the app.")
    ),
    section(
      "action",
      "Write the action",
      p("Commands use Power Fx much like a canvas app, with Dataverse as the only data source. **Self.Selected** is the row the button is acting on: the open record on a form, or the selected rows in a grid."),
      code(`// Main form button: mark the request approved and tell the user
Patch(
    'Equipment Requests',
    Self.Selected.Item,
    { 'Request Status': 'Request Status (Equipment Requests)'.Approved, 'Approved on': Now() }
);
Notify("Request approved", NotificationType.Success)`, "Approve button (Main form)"),
      code(`// Main grid button: close every selected request
ForAll(
    Self.Selected.AllItems,
    Patch('Equipment Requests', ThisRecord, { 'Request Status': 'Request Status (Equipment Requests)'.Closed })
);
Notify(CountRows(Self.Selected.AllItems) & " requests closed")`, "Close selected (Main grid)"),
      table(
        ["Field", "What it holds"],
        ["Self.Selected.Item", "The one selected row. Blank when nothing or more than one is selected"],
        ["Self.Selected.AllItems", "A table of all selected rows. Empty when nothing is selected"],
        ["Self.Selected.State", "The form mode: FormMode.Edit, FormMode.New or FormMode.View"],
        ["Self.Selected.Unsaved", "True when the form has unsaved changes. Always false while AutoSave is on, the default"]
      ),
      p("The form is saved before the command runs, so the formula works on saved data. **Navigate** also works: pass a custom page to open it, or a table, such as Navigate(Accounts), to open its default view."),
      tool("power-fx-formatter", "Paste a long command formula into the formatter to tidy it before saving.")
    ),
    section(
      "visible",
      "Show the button only when it applies",
      p("Set **Visibility** to **Show on condition from formula**, select **Visible** next to the formula bar, and write a formula that returns true or false."),
      table(
        ["Show when", "Visible formula"],
        ["At least one row is selected", "CountRows(Self.Selected.AllItems) > 0"],
        ["More than one row is selected", "CountRows(Self.Selected.AllItems) > 1"],
        ["The record is new", "Self.Selected.State = FormMode.New"],
        ["A column has a value", "!IsBlank(Self.Selected.Item.Email)"],
        ["The user can update the row", "RecordInfo(Self.Selected.Item, RecordInfo.EditPermission)"]
      ),
      p("These replace the classic ribbon rules, such as SelectionCountRule and FormStateRule, with one formula each.")
    ),
    section(
      "share",
      "Share it and move it between environments",
      ul(
        "Power Fx commands need the command component library shared with users, as well as a security role that gives them access to the data.",
        "Commands are solution components, so they travel with the app in your solution through dev, test and production.",
        "An app has one command component library. Commands can't be reused in another app, but you can copy a command and paste it into another app or location.",
        "To add another table as a data source, open the command component library in canvas studio and add it there."
      )
    ),
    section(
      "limits",
      "Limits to know first",
      ul(
        "Dataverse is the only data source. For other data, open a custom page from the button.",
        "Not every canvas function works. IntelliSense may suggest unsupported functions without showing an error, so test each button.",
        "Power Fx commands don't run in the Dynamics 365 App for Outlook or in a model-driven app hosted in a portal.",
        "Classic out-of-the-box commands can't be edited in the command designer until Microsoft migrates them to modern commands.",
        "Run formula and formula visibility can only be set from the app designer, not from the Commands area in Solutions or Tables.",
        "After changing a column, refresh the data source in the command component library so the formula sees the new metadata."
      ),
      note("The error \"Unable to initialize component manager. There are multiple component libraries associated with your app\" means the app has more than one library linked. Remove the extra AppElement entries so only one is left.")
    )
  ],
  faqs: [
    {
      question: "How do I add a custom button to a model-driven app?",
      answer: "Open the app in the app designer, select Edit command bar next to a table's page, choose the location, then New and Command. Set Action to Run formula, write a Power Fx formula, and save and publish."
    },
    {
      question: "How do I get the current record in a command bar formula?",
      answer: "Use Self.Selected.Item for the single record, such as the open form's record, or Self.Selected.AllItems for all the rows selected in a grid."
    },
    {
      question: "Why doesn't my Power Fx command show up after publishing?",
      answer: "Publishing the command component library takes a few minutes in the background. Wait, refresh the app, and check that the Visible formula isn't returning false and that users have the library shared with them."
    },
    {
      question: "Can a model-driven command use SharePoint or SQL data?",
      answer: "Not directly. Dataverse is the only data source for commands. Open a custom page from the button with Navigate and use other connectors there."
    }
  ],
  relatedTools: ["power-fx-formatter", "patch-formula-builder"],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/power-apps-build-first-model-driven-app", label: "Build your first model-driven app" },
    { href: "/guides/model-driven-quick-create-quick-view-subgrid", label: "Quick create, quick view and subgrids" },
    { href: "/guides/model-driven-vs-canvas-apps", label: "Model-driven vs canvas apps" }
  ],
  sources: [
    learnDoc("power-apps/maker/model-driven-apps/command-designer-overview", "Modern commanding overview"),
    learnDoc("power-apps/maker/model-driven-apps/use-command-designer", "Customize the command bar using command designer"),
    learnDoc("power-apps/maker/model-driven-apps/commanding-use-powerfx", "Using Power Fx with commands"),
    learnDoc("power-apps/maker/model-driven-apps/command-designer-limitations", "Modern commanding known limitations")
  ]
};

export const copilotKnowledgeGuide: Guide = {
  slug: "copilot-studio-knowledge-sources",
  title: "Copilot Studio knowledge sources: SharePoint, websites, files and Dataverse",
  shortTitle: "Copilot Studio knowledge sources",
  description: "Ground a Copilot Studio agent in your own content: which knowledge sources exist, how SharePoint is read, the source limits, the settings that stop it answering from general knowledge, and why an agent says it can't find an answer that's in your files.",
  eyebrow: "Copilot Studio how-to",
  keywords: [
    "Copilot Studio knowledge sources",
    "Copilot Studio SharePoint knowledge",
    "add knowledge Copilot Studio",
    "Copilot Studio generative answers",
    "Copilot Studio agent not finding answers",
    "Copilot Studio upload files knowledge"
  ],
  published,
  updated: published,
  quickAnswer: "Open the agent and select Add knowledge on the Overview or Knowledge page. Pick a source: a public website, a SharePoint site or list, uploaded files, Dataverse tables, or an enterprise connector. Give it a name and a description that says what's in it, then Add to agent. SharePoint, Dataverse and connectors need the agent to sign users in with Microsoft, and users only get answers from content they can already open. With generative orchestration an agent can use up to 25 websites and 25 SharePoint URLs.",
  sections: [
    section(
      "types",
      "The kinds of knowledge",
      table(
        ["Source", "What it reads", "Sign-in needed"],
        ["Public website", "Bing results limited to the sites you list", "No"],
        ["Files", "Documents uploaded to the agent and stored in Dataverse", "No"],
        ["SharePoint", "Sites, folders, files and lists, through SharePoint search", "Yes, the user's Microsoft Entra ID"],
        ["Dataverse", "Tables in the environment", "Yes"],
        ["Enterprise connectors", "Content indexed by Microsoft Search, such as ServiceNow or Confluence", "Yes"]
      ),
      p("Knowledge answers questions from content. To make the agent *do* something, such as raise a ticket, add a tool or an [agent flow](/guides/copilot-studio-agent-call-power-automate-flow) instead.")
    ),
    section(
      "add",
      "Add a source",
      ol(
        "Open the agent and select **Add knowledge** on the **Overview** or **Knowledge** page.",
        "Pick the source. For a SharePoint site, select **SharePoint** under **Featured** and paste the site or folder URL. Use Shift + Enter between several URLs.",
        "Give it a clear **name** and **description**, such as \"HR policies: leave, expenses and travel\". With generative orchestration, the agent uses the description to decide which source to search.",
        "Select **Add to agent**, and wait until the source shows **Ready** on the Knowledge page.",
        "Test in the test pane with questions your users actually ask, and check the citations point at the right files."
      ),
      note("Sources added on the Overview or Knowledge page are used by the whole agent. To use a source only for one subject, add it to a generative answers node inside that topic instead.")
    ),
    section(
      "sharepoint",
      "Two ways to use SharePoint",
      p("The Add knowledge dialog offers SharePoint twice, and they behave differently."),
      table(
        ["", "SharePoint (Featured)", "Upload files > SharePoint"],
        ["Where content lives", "Stays in SharePoint", "Copied into Dataverse"],
        ["Freshness", "Real time, once SharePoint search has indexed it", "Synced every four to six hours"],
        ["Dataverse storage", "None", "Uses your storage"],
        ["Sensitivity labels", "Supported", "Not supported"],
        ["Filters", "Title, author, modified by, modified date", "None"]
      ),
      ul(
        "Users need at least Read access to the site or list. Each user only gets answers from content they can open.",
        "New or changed files aren't found until SharePoint search has indexed them.",
        "Renaming the site or folder breaks the link. Update the source with the new URL.",
        "If your tenant has Restricted SharePoint Search turned on, SharePoint knowledge is blocked.",
        "For lists, pick up to 10 at a time, and keep to about 10 per agent. Lists over 35,000 rows answer slower and less accurately."
      )
    ),
    section(
      "limits",
      "Limits",
      table(
        ["Source", "Generative orchestration", "Classic orchestration"],
        ["Public websites", "25", "4 URLs"],
        ["SharePoint URLs", "25", "4 per generative answers node"],
        ["Uploaded files", "All", "Limited by Dataverse storage"],
        ["Dataverse", "Unlimited", "2 sources, up to 15 tables each"],
        ["Connectors", "Unlimited", "2 per agent"]
      ),
      ul(
        "An agent can hold up to 500 knowledge objects, counting files, folders, articles and websites. Delete some before adding more.",
        "A folder over the limit is indexed up to the limit, and the rest is skipped without a warning.",
        "With more than 25 sources, the agent picks which to search from their descriptions, so good descriptions matter.",
        "Knowledge answers are billed at the generative answers messaging rate, and files copied into Dataverse use your storage."
      )
    ),
    section(
      "only-sources",
      "Answer only from your sources",
      p("By default an agent may fill gaps from the web or the model's general knowledge. For policy or HR answers, turn that off so it says it doesn't know instead of guessing."),
      ol(
        "In **Settings** > **Generative AI**, turn off **Use information from the web** (Web Search).",
        "Turn off the setting that allows answers from the model's general knowledge (**Allow ungrounded responses** or **Use general knowledge**, depending on your version).",
        "In any generative answers node, turn off **Allow the AI to use its own general knowledge**."
      ),
      p("With those off, a question no source covers goes to the Fallback topic, where you can offer a human handover or a link.")
    ),
    section(
      "troubleshoot",
      "When the agent can't find an answer that's there",
      table(
        ["Cause", "Fix"],
        ["The source isn't Ready yet", "Wait for indexing. Turning on Dataverse knowledge can take 5 to 30 minutes, and uploaded SharePoint files sync every four to six hours"],
        ["The user can't open the file", "Share the site or file with them. The agent respects their permissions"],
        ["The file is Confidential, Highly Confidential or password protected", "These files can't be used for answers"],
        ["The answer came back without a citation", "With ungrounded answers off, uncited answers are dropped. Add an instruction such as \"Always include an in-text citation to the source document\" and remove instructions that force a rigid format"],
        ["The file name has characters SharePoint doesn't allow, or the type isn't supported", "Rename or convert the file"],
        ["The agent isn't signing users in", "Set authentication to Authenticate with Microsoft. With No authentication, SharePoint isn't read"]
      ),
      note("You can't force a refresh of synced files. If content changed and the agent is behind, wait for the next sync or use the Featured SharePoint option, which reads SharePoint directly.")
    )
  ],
  faqs: [
    {
      question: "How do I add SharePoint as a knowledge source in Copilot Studio?",
      answer: "Open the agent, select Add knowledge, choose SharePoint, paste the site or folder URL, add a name and description, and select Add to agent. The agent must use Authenticate with Microsoft."
    },
    {
      question: "How many knowledge sources can a Copilot Studio agent have?",
      answer: "Up to 500 knowledge objects. With generative orchestration it can use 25 public websites and 25 SharePoint URLs, and above 25 sources it chooses which to search from their descriptions."
    },
    {
      question: "Why does my Copilot Studio agent say it can't find information that's in SharePoint?",
      answer: "Common causes are that the content isn't indexed yet, the user doesn't have access to the file, the file is labelled Confidential, or the answer had no citation while ungrounded responses are off."
    },
    {
      question: "How do I stop a Copilot Studio agent answering from the internet?",
      answer: "Turn off web search and general knowledge in the Generative AI settings, and turn off Allow the AI to use its own general knowledge in each generative answers node."
    }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/copilot-studio-agent-call-power-automate-flow", label: "Copilot Studio agent flows" },
    { href: "/guides/power-automate-sharepoint-quick-start", label: "SharePoint in Power Automate" },
    { href: "/guides/power-automate-ai-builder-invoices-receipts-text", label: "AI Builder in Power Automate" }
  ],
  sources: [
    learnDoc("microsoft-copilot-studio/knowledge-copilot-studio", "Knowledge sources summary"),
    learnDoc("microsoft-copilot-studio/knowledge-unstructured-data", "Unstructured data as a knowledge source"),
    learnDoc("microsoft-copilot-studio/knowledge-add-sharepoint", "Add SharePoint as a knowledge source")
  ]
};
