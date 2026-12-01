import { code, learnDoc, note, ol, p, section, table, ul, type Guide } from "./types";

// Checked on 2026-12-01 against the AI Builder docs (document processing overview, requirements, create, tag, train
// and publish, use in Power Automate, form processor component), the Microsoft 365 Copilot extensibility docs
// (Agent Builder overview, choose between Agent Builder and Copilot Studio, copy an agent to Copilot Studio), and the
// Power Apps docs (form types, create and edit forms, tabs, sections, header, form settings, calculated columns,
// rollup columns and formula columns).

const published = "2026-12-01";

const aiDoc = (page: string, label: string) => learnDoc(`ai-builder/${page}`, label);
const m365Doc = (page: string, label: string) => learnDoc(`microsoft-365/copilot/extensibility/${page}`, label);
const mdaDoc = (page: string, label: string) => learnDoc(`power-apps/maker/model-driven-apps/${page}`, label);
const dvDoc = (page: string, label: string) => learnDoc(`power-apps/maker/data-platform/${page}`, label);

export const docProcessingGuide: Guide = {
  slug: "ai-builder-custom-document-processing-model",
  title: "Train an AI Builder document processing model to read your own forms",
  shortTitle: "Custom document processing",
  description: "Build a custom AI Builder model that pulls fields, tables, checkboxes and signatures out of your own documents. Pick the right document type, group layouts into collections, tag samples, train and publish, then use it in a flow or a canvas app.",
  eyebrow: "Power Automate how-to",
  keywords: [
    "AI Builder document processing",
    "AI Builder custom model",
    "extract data from PDF Power Automate",
    "AI Builder Process documents action",
    "AI Builder fixed template vs general documents",
    "AI Builder collections"
  ],
  published,
  updated: published,
  quickAnswer: "In Power Apps or Power Automate, open AI hub > AI models > Extract custom information from documents > Create custom model. Choose Fixed template documents (same layout every time), General documents (varied layouts) or Invoices. List the fields and tables to extract, upload at least five samples per layout, tag them, train, quick test and publish. Then use the Process documents action in a flow.",
  sections: [
    section(
      "when",
      "Prebuilt or custom?",
      table(
        ["Your documents", "Use"],
        ["Standard invoices or receipts", "The prebuilt invoice or receipt model, no training"],
        ["Invoices with extra fields the prebuilt model misses", "A custom model of type **Invoices**, which adds to the prebuilt fields"],
        ["Your own forms, such as an application or inspection sheet", "A custom model of type **Fixed template documents**"],
        ["Contracts, letters or forms where content moves around", "A custom model of type **General documents**"]
      ),
      p("Fixed template works when fields sit in roughly the same place every time, and it can read signatures. General documents handles changing layouts and complex formats but supports fewer languages.")
    ),
    section(
      "prepare",
      "Prepare sample documents",
      ul(
        "PDF, JPG or PNG. Text PDFs give better results than scans. TIFF works when the model runs in a flow, but not for training.",
        "Each file up to 20 MB. Images between 50 x 50 and 10,000 x 10,000 pixels.",
        "At least **five samples per layout**. Use real variety: different values, some blank optional fields.",
        "Remove passwords from PDFs first.",
        "Fields or table rows that break across pages aren't supported."
      )
    ),
    section(
      "build",
      "Build, tag and train",
      ol(
        "Open **AI hub** (under **... More** in Power Apps or Power Automate) > **AI models** > **Extract custom information from documents** > **Create custom model**.",
        "Choose the document type.",
        "Add each **field** (text, number with its decimal separator, or date with its order of day, month and year), **checkbox** and **table** with its columns.",
        "Create a **collection** for each layout, for example one per supplier's form, and upload at least five samples to each. A model can have up to 200 collections.",
        "Tag each sample: draw a box around a value and pick the field it belongs to. For tables, draw the table, then click between rows and Ctrl + click between columns.",
        "Select **Train**. When it finishes, use **Quick test** with a document the model hasn't seen.",
        "Select **Publish**."
      ),
      note("Quick test stops after 90 seconds with a 408 error. Test with shorter documents. Large documents work in a flow.")
    ),
    section(
      "flow",
      "Use the model in a flow",
      code(`Trigger: When a file is created (SharePoint document library)
Action:  Process documents
  AI model:      Supplier application form
  Document type: PDF Document
  Form:          File Content (from the trigger)
  Pages:         1-2           (optional)

Condition: Total confidence score is greater than 0.8
  Yes: Create item in the Applications list
  No:  Start an approval so a person checks the values`, "Process documents with a confidence check"),
      ul(
        "Each extracted value has a **value** and a **confidence score** from 0 to 1. Route low-confidence results to a person.",
        "For a long document with one form in it, set **Pages** to that form's pages. It's faster and costs less.",
        "Document processing calls are limited to 360 per 60 seconds per environment, across all models."
      )
    ),
    section(
      "app",
      "Use the model in a canvas app",
      p("Insert the **Form processor** component and bind it to your published model. People take a photo or upload a file, and the component exposes **Fields**, **Tables** and **Results**, including each value's confidence. Patch the values into your data source after people check them.")
    )
  ],
  faqs: [
    {
      question: "How many documents do I need to train an AI Builder model?",
      answer: "At least five per layout. Group documents with the same layout into a collection and add five or more samples to each collection."
    },
    {
      question: "What's the difference between fixed template and general documents in AI Builder?",
      answer: "Fixed template is for documents where fields appear in similar places each time, and it supports signatures. General documents handles varied or complex layouts."
    },
    {
      question: "What is the AI Builder action called in Power Automate?",
      answer: "Process documents. It was called Extract information from documents before May 2025."
    }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/power-automate-ai-builder-invoices-receipts-text", label: "AI Builder prebuilt models in flows" },
    { href: "/guides/power-platform-licensing-for-makers", label: "Power Platform licensing for makers" }
  ],
  sources: [
    aiDoc("form-processing-model-overview", "Document processing model overview"),
    aiDoc("form-processing-model-requirements", "Requirements and limitations for a document processing model"),
    aiDoc("create-form-processing-model", "Create a document processing custom model"),
    aiDoc("tag-form-processing-model", "Tag documents"),
    aiDoc("form-processing-train", "Train and publish your document processing model"),
    aiDoc("form-processing-model-in-flow", "Use a document processing model in Power Automate")
  ]
};

export const agentBuilderGuide: Guide = {
  slug: "agent-builder-vs-copilot-studio",
  title: "Agent Builder in Microsoft 365 Copilot vs Copilot Studio: which to use",
  shortTitle: "Agent Builder vs Copilot Studio",
  description: "When an agent built in Microsoft 365 Copilot's Agent Builder is enough, when you need Copilot Studio, and how to copy an Agent Builder agent into Copilot Studio when it outgrows it, including what doesn't carry over.",
  eyebrow: "Copilot Studio how-to",
  keywords: [
    "Agent Builder vs Copilot Studio",
    "Microsoft 365 Copilot Agent Builder",
    "copy agent to Copilot Studio",
    "declarative agent Microsoft 365",
    "when to use Copilot Studio",
    "build agent in Microsoft 365 Copilot"
  ],
  published,
  updated: published,
  quickAnswer: "Start in Agent Builder, inside the Microsoft 365 Copilot app and Teams, when the agent only needs instructions and knowledge from SharePoint, websites or Copilot connectors, for people in your organization. Use Copilot Studio when it needs to take actions in other systems, run workflows, reach external users or other channels, or move through dev, test and production. An Agent Builder agent can be copied into Copilot Studio later.",
  sections: [
    section(
      "compare",
      "Side by side",
      table(
        ["", "Agent Builder", "Copilot Studio"],
        ["Where you build", "Microsoft 365 Copilot app (web) and Teams desktop and web", "A separate Copilot Studio site"],
        ["How you build", "Describe it, or fill in instructions and knowledge", "Instructions, knowledge, tools, topics and flows"],
        ["Actions in other systems", "No", "Yes, with connectors, flows and APIs"],
        ["Who can use the agent", "People in your organization", "Internal or external users"],
        ["Where it runs", "Microsoft 365 Copilot", "Teams, Microsoft 365 Copilot, websites and other channels"],
        ["Lifecycle", "Test, share, submit to the org catalog", "Environments, solutions, deployment and analytics"],
        ["Managed in", "Microsoft 365 admin center", "Power Platform admin center"]
      )
    ),
    section(
      "agent-builder",
      "What Agent Builder is good at",
      ul(
        "An onboarding helper that answers from your HR SharePoint site.",
        "A project agent grounded in a team's documents and a few approved websites.",
        "A policy assistant with clear instructions on tone and what not to answer."
      ),
      p("Test it in the **Try it** tab, then share it with people or groups, or submit it to your organization's agent catalog."),
      note("When you share an agent with SharePoint knowledge, file sharing only happens automatically for specific security groups, not \"everyone in the organization\". Check that the people you share with can open the files.")
    ),
    section(
      "copilot-studio",
      "When to move to Copilot Studio",
      ul(
        "The agent must **do** something: create a ticket, update a record, start an approval.",
        "It needs conditional logic or a guided conversation with topics.",
        "It must reach customers or partners, or a channel such as a public website.",
        "You need dev, test and production environments, versioning and rollback.",
        "You want usage analytics, data policies and connector controls from the Power Platform admin center."
      ),
      p("Needing the agent across many departments isn't, on its own, a reason to use Copilot Studio. Choose by what the agent must do and how it must be run.")
    ),
    section(
      "copy",
      "Copy an Agent Builder agent to Copilot Studio",
      ol(
        "In Agent Builder, open the agent's **More options (...)** menu and select **Copy to Copilot Studio**.",
        "Pick an environment. It needs Dataverse, a supported region and a security role that lets you create agents.",
        "Open the copy in Copilot Studio, save it, add what didn't carry over, test it, then publish.",
        "Tell the people you shared the original with, and retire the original if you no longer need it."
      ),
      table(
        ["Copied", "Not copied, so redo it"],
        ["Name, description, instructions, suggested prompts, icon", "Copilot connectors knowledge: set up connectors"],
        ["SharePoint sites, folders and files", "Embedded files: upload them again"],
        ["Websites used as knowledge", "Teams chats and email as knowledge: add the Teams or Outlook connector"],
        ["", "Documents, charts and code: turn on code interpreter"],
        ["", "Image generation: not supported in Copilot Studio"]
      ),
      p("The copy is a snapshot. Later changes to the original don't flow through. Copying needs a Copilot Studio or Microsoft 365 Copilot license and the Dataverse entitlement in your Microsoft 365 license.")
    )
  ],
  faqs: [
    {
      question: "What is Agent Builder in Microsoft 365 Copilot?",
      answer: "A way to build declarative agents inside the Microsoft 365 Copilot app and Teams by describing them, with instructions and knowledge from SharePoint, websites and Copilot connectors. It can't call external services or run workflows."
    },
    {
      question: "Can I move an Agent Builder agent to Copilot Studio?",
      answer: "Yes. Use More options > Copy to Copilot Studio and pick an environment. Instructions, SharePoint and website knowledge carry over. Connector knowledge, embedded files and some capabilities must be set up again."
    },
    {
      question: "Should I use Agent Builder or Copilot Studio?",
      answer: "Agent Builder if the agent only answers questions from approved content for people in your organization. Copilot Studio if it needs actions, workflows, external users, other channels or managed deployments."
    }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/copilot-studio-first-agent-topics-teams", label: "Your first Copilot Studio agent" },
    { href: "/guides/copilot-studio-knowledge-sources", label: "Copilot Studio knowledge sources" },
    { href: "/guides/copilot-studio-publish-agent-channels-sign-in", label: "Publish a Copilot Studio agent" }
  ],
  sources: [
    learnDoc("microsoft-365-copilot/extensibility/copilot-studio-agent-builder", "Agent Builder overview"),
    m365Doc("copilot-studio-experience", "Choose between Agent Builder and Copilot Studio"),
    m365Doc("copy-agent-to-copilot-studio", "Copy an agent from Agent Builder to Copilot Studio")
  ]
};

export const mainFormGuide: Guide = {
  slug: "model-driven-main-forms-tabs-sections",
  title: "Design model-driven main forms: tabs, sections, header and form order",
  shortTitle: "Model-driven main forms",
  description: "Lay out a model-driven app's main form so people find things fast. Tabs and sections, the header and its flyout, hiding parts on phones, giving roles their own form, setting the form order and fallback form, and when to use quick create instead.",
  eyebrow: "Power Apps how-to",
  keywords: [
    "model-driven main form",
    "model-driven form tabs sections",
    "model-driven form header",
    "form order fallback form",
    "assign form to security role",
    "model-driven form designer"
  ],
  published,
  updated: published,
  quickAnswer: "Open the table in a solution, select Forms, and edit the main form. Put the most-used columns in the first tab, group them into sections of up to four columns, and put up to four key columns in the header. Use more tabs for less-used details. To give a group its own form, create another main form and assign it to their security roles in Form settings, then set the form order and a fallback form.",
  sections: [
    section(
      "types",
      "Which form type",
      table(
        ["Form", "Use it for"],
        ["Main", "Viewing and editing a row: the full page"],
        ["Quick create", "Adding a row from a side panel without leaving the current screen"],
        ["Quick view", "Showing read-only details of a looked-up row inside another form"],
        ["Card", "A compact layout in views and on phones"]
      )
    ),
    section(
      "layout",
      "Tabs, sections and columns",
      ul(
        "**Tabs** split the form into pages. A tab can have up to three columns of sections. Choose whether it's expanded by default.",
        "**Sections** group related columns, such as Contact details. A section can have up to four columns. Sections with no visible columns are hidden.",
        "Put what people use daily in the first tab. Put rarely used fields and audit details in later tabs.",
        "Turn on **Hide on phone** for tabs and sections that don't matter on a small screen.",
        "Required or locked columns can't be removed, and a tab or section holding them can't be deleted."
      ),
      p("Fewer columns and subgrids on the first tab also make the form load faster. Each subgrid and related lookup is another request.")
    ),
    section(
      "header",
      "The header and its flyout",
      p("The header shows up to four columns at the top of every tab, such as Status, Owner, Priority and Due date. Selecting the chevron opens the header flyout, which shows all header columns and lets people edit them. Hide the flyout with **Show header flyout** if you don't want editing there.")
    ),
    section(
      "roles",
      "A form per role, form order and fallback",
      ol(
        "Create a second main form with **New form** > **Main form**. It starts as a copy of the top main form.",
        "Open **Form settings** > **Security role**, and pick the roles that should see it.",
        "Under **Form order**, drag the forms into the order they should open by default.",
        "Under **Fallback form**, make sure one form is shown to anyone whose roles match no other form.",
        "Select **Save and publish**."
      ),
      p("If people can open more than one main form, they switch between them with the form selector, using each form's title. Quick create, quick view and card forms can't be assigned to roles. In the app designer you can also limit which forms an app includes."),
      note("Each extra form is another thing to keep in step when columns change. Two or three role-specific forms are usually plenty. Business rules can show and hide fields on one form instead.")
    ),
    section(
      "publish",
      "Save and publish",
      p("Select **Save and publish** for users to see changes. A table always needs at least one main form and one fallback form, so create the replacement before deleting a form.")
    )
  ],
  faqs: [
    {
      question: "How do I show a different form to different users in a model-driven app?",
      answer: "Create another main form, then in Form settings > Security role, assign it to the roles that should see it. Set the form order and a fallback form for everyone else."
    },
    {
      question: "How many columns can a model-driven form section have?",
      answer: "Up to four. Tabs can have up to three columns of sections."
    },
    {
      question: "Why can't I delete a model-driven form?",
      answer: "It's the only main form or the only fallback form for the table. Create or designate another one first. You also can't delete a tab or section that contains required or locked columns."
    }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/model-driven-quick-create-quick-view-subgrid", label: "Quick create, quick view and subgrids" },
    { href: "/guides/dataverse-business-rules", label: "Dataverse business rules" },
    { href: "/guides/model-driven-app-navigation-site-map", label: "Model-driven app navigation" }
  ],
  sources: [
    mdaDoc("types-forms", "Types of model-driven app forms"),
    mdaDoc("create-and-edit-forms", "Create, edit or configure forms"),
    mdaDoc("add-move-or-delete-tabs-on-form", "Add, configure, move or delete tabs"),
    mdaDoc("add-move-or-delete-sections-on-form", "Add, configure, move or delete sections"),
    mdaDoc("form-designer-header-properties", "Configure header properties"),
    mdaDoc("control-access-forms", "Manage model-driven app form settings")
  ]
};

export const rollupGuide: Guide = {
  slug: "dataverse-formula-calculated-rollup-columns",
  title: "Dataverse formula, calculated and rollup columns: which one to use",
  shortTitle: "Formula, calculated and rollup columns",
  description: "Let Dataverse work out values for you. How formula, calculated and rollup columns differ, when each recalculates, their limits, and the totals-from-child-rows case that only a rollup column handles.",
  eyebrow: "Dataverse how-to",
  keywords: [
    "Dataverse rollup column",
    "Dataverse calculated column",
    "Dataverse formula column",
    "rollup column recalculate",
    "calculated vs rollup column",
    "Dataverse sum child records"
  ],
  published,
  updated: published,
  quickAnswer: "Use a formula column (Power Fx) or a calculated column for values worked out from the same row or a parent row, such as Price times Quantity or days since created. They're calculated when the row is read, so they're always current. Use a rollup column for totals over related child rows, such as the sum of order lines. Rollups are calculated by background jobs, at least an hour apart by default, so they lag.",
  sections: [
    section(
      "compare",
      "The three options",
      table(
        ["", "Formula", "Calculated", "Rollup"],
        ["Language", "Power Fx", "Condition and action editor", "Aggregate with filters"],
        ["Works on", "This row and related rows", "This row and its parent", "Child or related rows"],
        ["When it updates", "When read", "When read", "Background job, or Recalculate"],
        ["Typical use", "Total price, status label", "Follow-up date, weighted value", "Sum, count, min, max, average of children"]
      ),
      p("You can't turn an existing simple column into any of these. Create a new column. Microsoft advises against mixing calculated and formula columns in each other's formulas.")
    ),
    section(
      "formula",
      "Formula columns",
      code(`// Total price
Price * 'Number of units'

// Size label
If('Estimated value' > 10000, "Large", "Standard")`, "Formula column examples"),
      ul(
        "The formula decides the column type. Later edits must return the same type.",
        "Formulas can be up to 1,000 characters, and a chain of formula columns can be 10 deep.",
        "A formula column can't refer to itself, and workflows and plug-ins can't trigger on it.",
        "Formula columns that use UTCNow or UTCToday can't be used in a rollup."
      )
    ),
    section(
      "calculated",
      "Calculated columns",
      ul(
        "Build them with conditions and actions, using functions such as ADDDAYS, DIFFINDAYS, CONCAT and TRIMLEFT.",
        "They can read the parent row through a lookup, such as the account on a contact, but not Customer or other multi-table lookups.",
        "Up to five calculated columns can be chained, and calculations span two tables at most.",
        "Dates in DIFF functions must use the same date behavior.",
        "Workflows and plug-ins can't trigger on them, and duplicate detection ignores them."
      )
    ),
    section(
      "rollup",
      "Rollup columns",
      p("A rollup adds up related rows: SUM, COUNT, MIN, MAX or AVG, with filters, such as the total of open order lines on an order or high-priority open cases for an account."),
      table(
        ["Job", "What it does"],
        ["Mass Calculate Rollup Field", "Fills every existing row, 12 hours after the column is created or changed"],
        ["Calculate Rollup Field", "Updates rows that changed since, at least an hour apart by default"],
        ["Recalculate on the form", "Updates one row now, up to 50,000 related rows"]
      ),
      note("If people need the total the moment they save a child row, a rollup will look wrong. Show the related rows with a subgrid, recalculate in a flow, or tell people when the total updates. Admins can change job timing in System Jobs.")
    ),
    section(
      "apps",
      "In apps and flows",
      ul(
        "All three are read-only. Apps and flows read them like any other column but can't write to them.",
        "In a canvas app, refresh the data source after a save to see new formula or calculated values.",
        "A flow that needs an up-to-date rollup should compute the total itself with List rows and an aggregate, rather than reading the rollup straight after a change."
      )
    )
  ],
  faqs: [
    {
      question: "Why isn't my Dataverse rollup column updating?",
      answer: "Rollups are calculated by background system jobs, the first run 12 hours after creating the column and later runs at least an hour apart by default. Select the calculator icon on the form and Recalculate to update one row now."
    },
    {
      question: "What's the difference between a calculated and a rollup column?",
      answer: "A calculated column works from the row itself and its parent and is up to date when read. A rollup column totals related child rows and is updated by scheduled jobs."
    },
    {
      question: "Should I use a formula column or a calculated column?",
      answer: "Both suit values from the same row. Formula columns use Power Fx, which canvas app makers already know. Calculated columns use a condition and action editor. Don't reference one type from the other."
    }
  ],
  relatedTools: [],
  relatedPatterns: ["dataverse-formula-columns-power-fx"],
  relatedLinks: [
    { href: "/guides/dataverse-column-data-types", label: "Dataverse column data types" },
    { href: "/guides/dataverse-table-relationships-lookups-cascade", label: "Relationships, lookups and cascade" },
    { href: "/guides/dataverse-business-rules-vs-flows-vs-plug-ins", label: "Business rules vs flows vs plug-ins" }
  ],
  sources: [
    dvDoc("formula-columns", "Work with formula columns"),
    dvDoc("define-calculated-fields", "Define calculated columns"),
    dvDoc("define-rollup-fields", "Define rollup columns")
  ]
};
