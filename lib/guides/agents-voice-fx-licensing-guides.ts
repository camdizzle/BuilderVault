import { code, learnDoc, note, ol, p, section, table, ul, type Guide } from "./types";

// Checked on 2026-12-01 against the Copilot Studio docs (event triggers, voice agents, Power Fx in topics) and the
// Power Platform admin docs (Licensing overview, Power Apps licensing FAQs, Power Platform licensing FAQs, Types
// of Power Automate licenses) listed in each guide's sources.

const published = "2026-12-01";

export const licensingGuide: Guide = {
  slug: "power-platform-licensing-for-makers",
  title: "Power Platform licensing for makers: when your app or flow needs a premium license",
  shortTitle: "Licensing for makers",
  description: "A maker's guide to Power Apps and Power Automate licensing. What Microsoft 365 already includes, which features make an app or flow premium, who needs the license, how to check an app's license designation, and what changes in February 2027.",
  eyebrow: "Power Platform how-to",
  keywords: [
    "Power Apps premium license",
    "Power Automate premium connector license",
    "do I need a Power Apps license",
    "Microsoft 365 Power Apps license rights",
    "Power Automate Process license",
    "Power Apps license designation"
  ],
  published,
  updated: published,
  quickAnswer: "Microsoft 365 licenses include Power Apps and Power Automate for standard connectors such as SharePoint, Outlook and Teams. An app or flow becomes premium when it uses a premium or custom connector, Dataverse, an on-premises data gateway, or other premium features. Then every person who runs the app, or the owner of an automated flow, needs a premium license such as Power Apps Premium or Power Automate Premium. Check an app's designation on its Details page.",
  sections: [
    section(
      "included",
      "What Microsoft 365 already gives you",
      ul(
        "Build and run canvas apps and cloud flows that use **standard connectors**: SharePoint, Excel Online, Outlook, Teams, OneDrive, Planner and others.",
        "You don't need a license to build canvas apps. Building model-driven apps needs one.",
        "The free Power Automate license lets you build and run cloud flows with standard connectors, without sharing them, and run desktop flows on your own machine.",
        "The Microsoft 365 admin center may show a Dataverse service plan. That doesn't give you rights to run custom Dataverse apps or premium flows."
      )
    ),
    section(
      "premium",
      "What makes an app or flow premium",
      table(
        ["Feature", "Premium?"],
        ["SharePoint, Excel Online, Outlook, Teams, OneDrive", "No, standard"],
        ["Premium connectors, such as SQL Server, HTTP, Salesforce", "Yes"],
        ["Custom connectors", "Yes"],
        ["Dataverse tables", "Yes"],
        ["On-premises data gateway", "Yes"],
        ["Model-driven apps", "Yes, always, because they run on Dataverse"],
        ["Unattended desktop flows", "Yes, with a Process license"]
      ),
      p("Connectors show a **Premium** label when you add them. In Power Apps, select the app, then **Details**, to see its license designation. After you remove premium connectors, publish the app so the designation updates.")
    ),
    section(
      "who",
      "Who needs the license",
      table(
        ["Scenario", "Who needs a premium license"],
        ["Premium canvas or model-driven app", "Every user who runs it"],
        ["Automated or scheduled premium flow", "The flow's owner, or a Process license on the flow"],
        ["Instant premium flow run by people", "Each person who runs it"],
        ["Instant flow started from a Power Apps app", "Each user, through their Power Apps Premium license"],
        ["Automated flow associated with a Power Apps app", "The flow owner, through a Power Apps Premium license"],
        ["Guest running a shared app", "A license from your tenant or the guest's home tenant"]
      ),
      p("A **Power Automate Process** license is assigned to a flow, not a person. The flow can then use premium connectors no matter who owns it, which helps when the owner leaves or the flow serves many people.")
    ),
    section(
      "options",
      "License options to ask about",
      ul(
        "**Power Apps Premium**: per user, for any number of apps and Power Pages sites.",
        "**Power Apps per app**: one app or site per user. Since January 2, 2026 it isn't available to new customers through some purchasing channels.",
        "**Pay-as-you-go**: links an environment to an Azure subscription and bills for the people who actually used the app each month.",
        "**Power Automate Premium**: per user, for premium and custom connectors, desktop flows in attended mode, and process mining.",
        "**Power Automate Process**: per flow or machine, for unattended desktop flows and business-critical flows.",
        "**Developer Plan**: free, for building and testing, not production. Since November 15, 2026 it no longer creates a developer environment, and new developer environments are managed, so running things there needs premium licences."
      ),
      p("Copilot Studio agents use Copilot Credits rather than these licenses. Prices change, so check Microsoft's pricing pages and the Power Platform Licensing Guide for current terms.")
    ),
    section(
      "2027",
      "Stricter checks from February 2027",
      p("Microsoft says it will enforce existing licensing rules more strictly from February 2027 in three areas that were applied leniently:"),
      ul(
        "Apps in **managed environments**, where all active use needs a qualifying license, even for standard apps.",
        "**Model-driven apps**.",
        "Apps used **outside a licensed Dynamics 365** application."
      ),
      note("Admins can download Power Apps license reports from the Power Platform admin center to see which users need a license before then."),
      p("This guide is a summary for makers. Your organization's agreement and the current Licensing Guide are what count.")
    )
  ],
  faqs: [
    {
      question: "Can I use Power Apps with just a Microsoft 365 license?",
      answer: "Yes, for canvas apps that use standard connectors such as SharePoint, Excel Online, Outlook and Teams. Premium connectors, custom connectors, Dataverse and on-premises gateways need a premium license."
    },
    {
      question: "How do I know if my app is premium?",
      answer: "In Power Apps, select the app and open Details to see its license designation. Connectors also show a Premium label when you add them."
    },
    {
      question: "Who needs a license for a scheduled flow that uses a premium connector?",
      answer: "The flow's owner needs Power Automate Premium, or the flow needs a Power Automate Process license assigned to it."
    },
    {
      question: "Do I need a license to build a canvas app?",
      answer: "No. You don't need a license to build canvas apps. You need one to build model-driven apps, and people need the right license to run premium apps."
    }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/choose-data-source-power-apps", label: "Choose a data source for Power Apps" },
    { href: "/guides/power-platform-environments-data-policies", label: "Environments and data policies" }
  ],
  sources: [
    learnDoc("power-platform/admin/pricing-billing-skus", "Licensing overview for Microsoft Power Platform"),
    learnDoc("power-platform/admin/powerapps-licensing-faq", "Power Apps licensing FAQs"),
    learnDoc("power-platform/admin/powerapps-flow-licensing-faq", "Power Platform licensing FAQs"),
    learnDoc("power-platform/admin/power-automate-licensing/types", "Types of Power Automate licenses")
  ]
};

export const autonomousAgentGuide: Guide = {
  slug: "copilot-studio-autonomous-agents-event-triggers",
  title: "Copilot Studio autonomous agents: run an agent from an event trigger",
  shortTitle: "Autonomous agents and triggers",
  description: "Make a Copilot Studio agent act on its own when something happens, such as a new SharePoint item, a Dataverse row change or a schedule. Add an event trigger, write payload instructions, test it, understand whose credentials it uses, and keep Copilot Credit use under control.",
  eyebrow: "Copilot Studio how-to",
  keywords: [
    "Copilot Studio autonomous agent",
    "Copilot Studio event trigger",
    "Copilot Studio add trigger",
    "Copilot Studio trigger payload",
    "Copilot Studio recurrence trigger",
    "autonomous agent Copilot Credits"
  ],
  published,
  updated: published,
  quickAnswer: "Turn on generative orchestration, then on the agent's Overview page go to Triggers and select Add trigger. Pick an event, such as When an item is created in SharePoint or a Recurrence, sign in, and set the event parameters and the payload the agent receives. Add payload instructions that say what to do, give the agent the tools or topics it needs, test with Test trigger, and publish. Triggers run with the maker's credentials, and every payload uses Copilot Credits.",
  sections: [
    section(
      "what",
      "What makes an agent autonomous",
      p("Topic triggers wait for someone to type. Event triggers start the agent when something happens elsewhere, with no user in the conversation. The trigger sends a payload, a JSON or text message describing the event, and the agent plans what to do with it like a message from a user."),
      table(
        ["Example trigger", "Use it to"],
        ["When an item is created in SharePoint", "Triage a new request and route it"],
        ["When a row is added, modified or deleted (Dataverse)", "React to a case or order change"],
        ["When a file is created in OneDrive", "Read and summarize a new document"],
        ["When a task is completed in Planner", "Update a status report or notify a team"],
        ["Recurrence", "Run a check on a schedule"]
      ),
      p("Which triggers you see depends on your organization's data policies.")
    ),
    section(
      "before",
      "Before you add a trigger",
      ul(
        "Generative orchestration must be on for the agent.",
        "The environment needs solution-aware cloud flow sharing turned on.",
        "Give the agent the tools, flows or topics it will call, set to use maker authentication so they don't stop to ask a user to sign in.",
        "Write the agent's general instructions first, so you know what's left for each trigger."
      )
    ),
    section(
      "add",
      "Add and configure the trigger",
      ol(
        "On the agent's **Overview** page, go to **Triggers** and select **Add trigger**.",
        "Pick the trigger and sign in to its connector if asked, then select **Next**.",
        "Set the event parameters, such as the site and list, or the Dataverse table.",
        "Keep the default payload or write your own, and add payload instructions.",
        "Create the trigger. To change it later, select **...** next to it, then **Edit in Power Automate**."
      ),
      code(`A new IT request was created. Read the Title and Description.
Classify it as Hardware, Software or Access.
Use the "Update request category" tool to save the category,
then post a summary in the IT Requests Teams channel.`, "Example payload instructions"),
      p("Payload instructions are for this one event. Keep them consistent with the agent's general instructions, because conflicting instructions cause errors or odd results.")
    ),
    section(
      "test",
      "Test before you publish",
      ol(
        "Make the event happen once, for example by creating a test item in the list.",
        "On the **Overview** page, select the **Test trigger** icon next to the trigger.",
        "Pick the event instance and select **Start testing**.",
        "Open the activity map in the test pane to see what the agent did with the payload."
      ),
      p("The agent doesn't react to real events until you publish. After that, every run appears on the agent's **Activity** page.")
    ),
    section(
      "risks",
      "Credentials, cost and limits",
      ul(
        "**Maker credentials.** Triggers only authenticate with the maker's account. Anyone who can talk to the agent might reach data or actions through those credentials, and Copilot Studio warns you before publishing.",
        "**Sensitive payloads.** The payload can contain data that the agent's actions then send elsewhere. Only include the fields the agent needs.",
        "**Copilot Credits.** Each payload is billed like a user message. A Recurrence every 10 minutes is 144 runs a day, before any tool calls.",
        "**Throttling.** Very frequent triggers use more resources and can be throttled.",
        "**Keep plans short.** Microsoft recommends fewer than 15 actions or topics in a row for reliable runs."
      ),
      note("Admins can block event triggers with data policies. Agree the use of maker credentials with your admin before you publish an autonomous agent.")
    )
  ],
  faqs: [
    {
      question: "How do I make a Copilot Studio agent autonomous?",
      answer: "Turn on generative orchestration, then add an event trigger from the Triggers section of the agent's Overview page. The trigger sends a payload when the event happens, and the agent acts on it without a user."
    },
    {
      question: "Whose account does an event trigger use?",
      answer: "The agent maker's. Triggers can only authenticate with the maker's credentials, which is why Copilot Studio shows a warning before you publish an agent with authenticated triggers."
    },
    {
      question: "Do event triggers cost Copilot Credits?",
      answer: "Yes. Each trigger payload is processed like a user message and billed at the Copilot Credits rates, so frequent triggers add up quickly."
    },
    {
      question: "How do I test a trigger?",
      answer: "Make the event happen once, then select the Test trigger icon next to the trigger on the Overview page, choose the event and select Start testing. Use the activity map to see what the agent did."
    }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/copilot-studio-generative-orchestration", label: "Generative orchestration" },
    { href: "/guides/copilot-studio-test-debug-agent", label: "Test and debug an agent" }
  ],
  sources: [
    learnDoc("microsoft-copilot-studio/authoring-triggers-about", "Event trigger overview"),
    learnDoc("microsoft-copilot-studio/authoring-trigger-event", "Add an event trigger")
  ]
};

export const voiceAgentGuide: Guide = {
  slug: "copilot-studio-voice-phone-agents",
  title: "Copilot Studio voice agents: answer phone calls with speech and keypad input",
  shortTitle: "Voice and phone agents",
  description: "Turn a Copilot Studio agent into a phone agent. Choose basic or real-time voice, turn on voice and the Telephony channel, set up speech and DTMF input, barge-in, silence handling and transfers, and connect a phone number through Azure Communication Services or Teams Phone.",
  eyebrow: "Copilot Studio how-to",
  keywords: [
    "Copilot Studio voice agent",
    "Copilot Studio telephony",
    "Copilot Studio IVR",
    "Copilot Studio DTMF",
    "Copilot Studio phone number Azure Communication Services",
    "Teams Phone agent Copilot Studio"
  ],
  published,
  updated: published,
  quickAnswer: "Open the agent's Settings, select Voice and turn on Enable voice, then choose Basic (topics with classic orchestration) or Real-time voice (generative orchestration with a speech-to-speech model). Set Question nodes to the Speech & DTMF modality so callers can talk or press keys, and tune barge-in, silence and reprompts. Then turn on the Telephony channel and connect a phone number, for example from Azure Communication Services.",
  sections: [
    section(
      "types",
      "Basic or real-time voice",
      table(
        ["", "Basic voice", "Real-time voice"],
        ["How it decides", "Topics and classic orchestration", "Generative orchestration"],
        ["Speech", "Speech recognition and text to speech", "A speech-to-speech model"],
        ["Teams Phone agent (preview)", "Supported", "Not supported"],
        ["Best for", "Menus, forms and predictable call flows", "Open-ended conversations"]
      )
    ),
    section(
      "enable",
      "Turn on voice",
      ol(
        "Open the agent's **Settings** and select **Voice**.",
        "Select **Enable voice**, and choose **Basic** or **Real-time voice**.",
        "Keep **Make voice the default modality** on, so new nodes are built for speech.",
        "Turn on the **Telephony** channel. Enable voice only changes authoring, so the agent can't take calls without it."
      ),
      p("Enabling voice adds the system topics **Silence detection**, **Speech unrecognized** and **Unknown dial pad press**, and turns on **Increase accuracy with agent data**, which uses your trigger phrases to improve recognition."),
      note("Turning Enable voice off again while Telephony is on can break the agent, because the keypad (DTMF) triggers stop working.")
    ),
    section(
      "questions",
      "Build questions for callers",
      ul(
        "Set each Question node's modality to **Speech & DTMF**, so callers can say an answer or press keys.",
        "In the node's **Properties** > **Voice**, choose **Allow barge-in** so callers can interrupt long prompts.",
        "Set a silence timeout per node, or use the agent setting.",
        "Choose how often to reprompt (up to twice) and what to say.",
        "Pick a fallback when the caller still isn't understood: **Hang up**, **Escalate**, set a variable, or redirect to a topic."
      ),
      table(
        ["Setting", "Default"],
        ["DTMF interdigit timeout", "3,000 ms between key presses"],
        ["DTMF termination timeout", "2,000 ms"],
        ["Utterance end timeout", "1,500 ms of silence ends a phrase (max 3,000)"],
        ["Speech recognition timeout", "12,000 ms"],
        ["Silence detection", "No silence timeout"]
      ),
      p("Use SSML tags such as break, emphasis and prosody in messages to control pauses and pace.")
    ),
    section(
      "calls",
      "Long waits, transfers and hanging up",
      ul(
        "**Latency messages** play while a slow flow runs. By default one starts after 500 ms and plays for at least 5 seconds.",
        "**Transfer conversation** in Topic management sends the call to an external phone number, or to a person with Teams Phone.",
        "**End conversation** hangs up.",
        "The **Answering Machine Detection** system topic leaves a message when a call reaches voicemail."
      )
    ),
    section(
      "phone",
      "Connect a phone number",
      table(
        ["Route", "Notes"],
        ["Azure Communication Services", "Get a new number or bring an existing one"],
        ["Dynamics 365 Contact Center", "For agents used in a contact center"],
        ["Teams Phone agent (preview)", "Basic voice only, no generative orchestration, needs Teams Phone licenses and tenant enablement"]
      ),
      note("Voice agents aren't available in every region. Check Microsoft's voice documentation for current availability before you plan a rollout.")
    )
  ],
  faqs: [
    {
      question: "How do I make a Copilot Studio agent answer phone calls?",
      answer: "Turn on Enable voice in the agent's Voice settings, build questions with the Speech & DTMF modality, then turn on the Telephony channel and connect a phone number, for example through Azure Communication Services."
    },
    {
      question: "Can callers press keys instead of speaking?",
      answer: "Yes. Voice agents accept DTMF keypad input. Set the Question node's modality to Speech & DTMF, and use the Unknown dial pad press system topic for keys you don't handle."
    },
    {
      question: "What's the difference between basic and real-time voice agents?",
      answer: "Basic voice agents use topics and classic orchestration with speech recognition. Real-time voice agents use generative orchestration with a speech-to-speech model for more natural conversations."
    },
    {
      question: "Can a voice agent transfer a call to a person?",
      answer: "Yes. Use Transfer conversation under Topic management to transfer to an external phone number, or to a person through Teams Phone."
    }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/copilot-studio-entities-slot-filling", label: "Entities and slot filling" },
    { href: "/guides/copilot-studio-hand-off-to-person", label: "Hand off to a person" }
  ],
  sources: [
    learnDoc("microsoft-copilot-studio/voice-overview", "Voice agents overview"),
    learnDoc("microsoft-copilot-studio/voice-configuration", "Configure voice capabilities"),
    learnDoc("microsoft-copilot-studio/voice-teams-phone-agent", "Integrate voice agents with Teams Phone agent (preview)")
  ]
};

export const studioPowerFxGuide: Guide = {
  slug: "copilot-studio-power-fx-formulas",
  title: "Power Fx in Copilot Studio: formulas for variables and conditions in topics",
  shortTitle: "Power Fx in Copilot Studio",
  description: "Write Power Fx formulas in Copilot Studio topics. Where the formula editor is, how to reference topic, global, system and environment variables, which functions work, data types, and common formulas for text, dates and conditions.",
  eyebrow: "Copilot Studio how-to",
  keywords: [
    "Copilot Studio Power Fx",
    "Copilot Studio formula",
    "Copilot Studio set variable formula",
    "Copilot Studio condition formula",
    "Copilot Studio System variables",
    "Copilot Studio Global variable"
  ],
  published,
  updated: published,
  quickAnswer: "In a Set a variable value node, select the > arrow in To value, open the Formula tab, type the formula in the fx box and select Insert. In a Condition node, select ... > Change to formula. Reference variables with a prefix: Topic.customerName, Global.orderId, System.Conversation.Id or Environment.apiUrl. Use commas between arguments, because Copilot Studio uses US-style formulas.",
  sections: [
    section(
      "where",
      "Where you can write formulas",
      table(
        ["Node", "How"],
        ["Set a variable value", "In **To value**, select **>**, then the **Formula** tab, type in **fx** and select **Insert**"],
        ["Condition", "Select **...** on the Condition node, then **Change to formula**, and build it the same way"]
      ),
      p("To show a variable in a Message node, use the **{x}** button to insert it.")
    ),
    section(
      "variables",
      "Reference variables",
      table(
        ["Prefix", "Variable kind", "Example"],
        ["Topic.", "Variables in this topic", "`Topic.customerName`"],
        ["Global.", "Variables shared across topics", "`Global.orderId`"],
        ["System.", "Built-in conversation values", "`System.Conversation.Id`"],
        ["Environment.", "Power Platform environment variables", "`Environment.supportEmail`"]
      ),
      note("Use commas between function arguments, even if your Power Apps formulas use semicolons. Copilot Studio formulas use US-style number formats.")
    ),
    section(
      "examples",
      "Formulas you'll use often",
      code(`// Uppercase a name the user gave
Upper(Text(Topic.customerName))

// Booking is at least 14 days away
Topic.bookingDate > DateAdd(Now(), 14)

// Default when a value is missing
Coalesce(Topic.department, "General")

// Build a reference number
"REQ-" & Text(Now(), "yyyymmdd-hhmmss")

// Check an email's format
IsMatch(Topic.email, Match.Email)`, "Power Fx in Copilot Studio")
    ),
    section(
      "functions",
      "Functions and data types",
      table(
        ["Type", "Functions available"],
        ["Text", "Text, Concatenate, Len, Lower, Upper, Proper, IsMatch, Match, StartsWith, EndsWith, Find, Replace, Substitute"],
        ["Logic", "And, Or, Not, If, Switch"],
        ["Numbers", "Value, Decimal, Float, Int, Round, RoundUp, RoundDown, Trunc"],
        ["Tables and records", "Filter, Search, LookUp, ForAll, First, Last, Index, CountRows, Concat, JSON, ParseJSON"],
        ["Dates", "Date, DateValue, DateTimeValue, Now, Today, DateAdd, DateDiff, Weekday"],
        ["Blanks and errors", "Blank, Coalesce, IsBlank, IsEmpty, IfError, IsError"]
      ),
      ul(
        "Choice isn't a supported data type in Copilot Studio formulas.",
        "Literals work as in Power Apps: `\"text\"`, `true`, `[1, 2, 3]` for a table and `{ id: 1 }` for a record."
      ),
      p("Formulas transform values. To read or write data, call a tool, a connector or an agent flow, then work with its outputs in a formula.")
    )
  ],
  faqs: [
    {
      question: "How do I use a formula in Copilot Studio?",
      answer: "In a Set a variable value node, select the arrow next to To value, open the Formula tab, enter the formula in the fx box and select Insert. For a Condition node, select ... and Change to formula."
    },
    {
      question: "How do I reference a variable in a Copilot Studio formula?",
      answer: "Use its prefix: Topic. for topic variables, Global. for global variables, System. for system variables such as System.Conversation.Id, and Environment. for environment variables."
    },
    {
      question: "Why does my formula with semicolons fail in Copilot Studio?",
      answer: "Copilot Studio formulas use commas between arguments and US-style numbers, even when your Power Apps region uses semicolons."
    }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/power-fx-commas-vs-semicolons", label: "Commas vs semicolons in Power Fx" },
    { href: "/guides/copilot-studio-entities-slot-filling", label: "Entities and slot filling" }
  ],
  sources: [
    learnDoc("microsoft-copilot-studio/advanced-power-fx", "Create expressions using Power Fx")
  ]
};
