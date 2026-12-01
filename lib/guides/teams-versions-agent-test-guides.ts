import { code, learnDoc, note, ol, p, section, table, ul, type Guide } from "./types";

// Checked on 2026-12-01 against the Power Apps docs (Embed a canvas app as personal app in Teams, Embed a canvas
// app as tab app, Share a canvas app, Save and publish canvas apps, Restore a canvas app, Understand coauthoring
// and copresence) and the Copilot Studio docs listed in each guide's sources.

const published = "2026-12-01";

export const teamsAppGuide: Guide = {
  slug: "power-apps-add-canvas-app-to-teams",
  title: "Add a Power Apps canvas app to Microsoft Teams as a personal app or tab",
  shortTitle: "Power Apps in Teams",
  description: "Put a canvas app built in Power Apps into Microsoft Teams. Add it as a personal app with Add to Teams, pin it to a channel as a tab, use Teams context like theme and team ID with Param(), and fix the usual policy and sharing problems.",
  eyebrow: "Power Apps how-to",
  keywords: [
    "Power Apps add to Teams",
    "embed canvas app in Teams",
    "Power Apps Teams tab",
    "Power Apps Param theme Teams",
    "App was not found in tenant",
    "Power Apps Teams custom app policy"
  ],
  published,
  updated: published,
  quickAnswer: "Share the app first, then in Power Apps select Apps, the app's More actions (...) and Add to Teams. Select Add to Teams again and open Teams, then add it for yourself, to a team or to a chat. To put it on a channel, select + on the channel, choose Power Apps and pick the app. Inside the app, Param(\"theme\"), Param(\"teamId\") and other Teams context values tell you where it's running.",
  sections: [
    section(
      "before",
      "Before you start",
      ul(
        "Build the app in a regular Dataverse or other environment. Dataverse for Teams environments are deprecated, so don't start new apps there.",
        "Share the app with the people who'll use it, and give them access to its data. Adding it to Teams doesn't share it.",
        "Teams custom app policies must allow uploading or interacting with custom apps. If Add to Teams fails, ask your Teams admin.",
        "The app and the Teams account must be in the same tenant, or you'll see \"App was not found in tenant\"."
      )
    ),
    section(
      "personal",
      "Add it as a personal app",
      ol(
        "In Power Apps, select **Apps**, then **More actions** (...) on the app, then **Add to Teams**.",
        "If the app has no description, select **Edit details** and add one. **Advanced settings** lets you set a name, website, terms of use and privacy policy.",
        "Select **Add to Teams** and open Teams, in the desktop app or on the web.",
        "Select **Add** for yourself, or use **Add to team** or **Add to chat**."
      ),
      p("Pin it on the Teams app bar so it's one click away. To roll it out to everyone, choose **Download app** and give the file to a Teams admin, who can publish it to your organization's app catalog."),
      p("You can also play the app in the browser and select **Add to Teams** from the top right of the web player.")
    ),
    section(
      "tab",
      "Add it as a channel tab",
      ol(
        "In Teams, open the team and channel.",
        "Select **+** to add a tab and choose **Power Apps**.",
        "Pick your app and select **Save**."
      ),
      p("The app opens inside the channel for anyone in the team who has access to it.")
    ),
    section(
      "context",
      "Use Teams context in the app",
      p("When the app runs in Teams, `Param()` returns Teams context values. Use them to match the Teams theme, filter data to the current team or channel, or change behavior on phones."),
      code(`// Screen Fill that follows the Teams theme
Switch(
    Param("theme"),
    "dark", RGBA(32, 31, 31, 1),
    RGBA(243, 242, 241, 1)
)

// Only show requests for the current team
Filter(Requests, TeamId = Param("teamId"))`, "Formulas"),
      table(
        ["Value", "What it gives you"],
        ["theme", "The Teams theme, such as dark"],
        ["teamId, groupId", "The team, and its Microsoft 365 group (groupId isn't available in private channels)"],
        ["channelId, channelType", "The channel the tab is in"],
        ["chatId", "The chat, when the app is added to a chat"],
        ["hostClientType", "The kind of Teams client the app is running in"],
        ["userTeamRole", "The user's role in the team"],
        ["locale", "The user's language setting"]
      ),
      note("These values come from Teams, so publish the app and test it inside Teams, not in Studio.")
    ),
    section(
      "issues",
      "Known limits inside Teams",
      ul(
        "In the Teams desktop app, images and PDFs must load over https, and some sensors such as Location and Compass aren't supported.",
        "In the Teams mobile app, people can't download attachments from the app. Use Teams desktop for that.",
        "The \"new version available\" notice that appears in the browser doesn't appear in Teams. People get the update the next time they reopen the app.",
        "Turn on app preload in the app's settings to make it open faster in Teams."
      )
    )
  ],
  faqs: [
    {
      question: "How do I add a Power Apps app to Teams?",
      answer: "In Power Apps, select Apps, open More actions on the app and select Add to Teams. Then open Teams and add it for yourself, to a team or to a chat. Share the app with users first."
    },
    {
      question: "Why does Add to Teams fail or say the app was not found?",
      answer: "Either your Teams custom app policy doesn't allow custom apps, or the app is in a different tenant from your Teams account. Ask your Teams admin to check the custom app settings."
    },
    {
      question: "How do I know which team the app is running in?",
      answer: "Use Param(\"teamId\") or Param(\"groupId\"). groupId isn't available in private channels. Publish and test inside Teams, because the values come from Teams."
    },
    {
      question: "Do I still need Dataverse for Teams to build a Teams app?",
      answer: "No. Dataverse for Teams environments are deprecated. Build the app in a regular environment and add it to Teams."
    }
  ],
  relatedTools: ["power-apps-color-token-generator"],
  relatedPatterns: ["canvas-app-teams-tab-context-theme", "teams-channel-notification-deep-link-to-app"],
  relatedLinks: [
    { href: "/guides/share-power-apps-canvas-app", label: "Share a canvas app and its data" },
    { href: "/guides/dataverse-for-teams-vs-dataverse-upgrade", label: "Dataverse for Teams deprecation" }
  ],
  sources: [
    learnDoc("power-apps/teams/embed-teams-app", "Embed a canvas app as personal app in Teams"),
    learnDoc("power-apps/teams/embed-teams-tab", "Embed a canvas app as tab app in Teams"),
    learnDoc("power-apps/maker/canvas-apps/share-app", "Share a canvas app")
  ]
};

export const appVersionsGuide: Guide = {
  slug: "power-apps-versions-restore-coauthoring",
  title: "Power Apps versions, restore and coauthoring: save, roll back and edit together",
  shortTitle: "App versions, restore and coauthoring",
  description: "How saving, AutoSave and publishing create versions of a canvas app, how to roll back to an earlier version, and how two makers can work on the same app with copresence or coauthoring, including the limits.",
  eyebrow: "Power Apps how-to",
  keywords: [
    "Power Apps restore previous version",
    "Power Apps version history",
    "Power Apps rollback app",
    "Power Apps coauthoring",
    "Power Apps someone else is editing",
    "Power Apps AutoSave"
  ],
  published,
  updated: published,
  quickAnswer: "Every save creates a version, and AutoSave saves every two minutes by default. Users only see the version marked Live, which changes when you publish. To roll back, open Apps, select the app, then Details > Versions, pick a version and select Restore, which makes it a new latest version, then Publish this version. Two makers can't edit at once by default: the second gets read-only mode. Turn on Coauthoring in Settings > Updates > New to edit together.",
  sections: [
    section(
      "save-publish",
      "Save, AutoSave and publish",
      table(
        ["Action", "What it does"],
        ["Save", "Stores your changes as a new version. Users don't see them yet"],
        ["Save with version notes", "Saves and records what changed. Use it for anything you might roll back to"],
        ["AutoSave", "Saves every two minutes. Turn it on or off in **Settings** > **General**"],
        ["Publish", "Makes the latest saved version **Live** for everyone the app is shared with"],
        ["Download a copy", "Saves an .msapp file you can keep as a backup"]
      ),
      p("Users get the new version the next time they open or refresh the app. In a browser, people who have it open see a message asking them to refresh. In Teams, Power BI and SharePoint forms they don't.")
    ),
    section(
      "restore",
      "Roll back to an earlier version",
      ol(
        "In Power Apps, select **Apps**, select the app, then **Details**.",
        "Open the **Versions** tab. The **Live** version is what users run.",
        "Select the version you want and select **Restore**, then confirm.",
        "The restored version is added as a new latest version. Select **Publish this version** to make it live."
      ),
      note("For versions older than six months, Power Apps repackages the app from the oldest version available, so it can behave differently from when it was first saved. Test it before you publish."),
      p("Restore only rolls back the app. Data, flows and Dataverse tables it uses aren't rolled back with it.")
    ),
    section(
      "copresence",
      "When someone else has the app open: copresence",
      ul(
        "The first maker to open the app gets editing control. Anyone who opens it after gets read-only mode.",
        "The command bar shows who else is in the app, and Tree view shows what they're working on.",
        "Select **Override** in read-only mode to take editing control.",
        "After two hours without activity, Power Apps asks the editor to keep editing or switch to read-only, so someone else can take over."
      ),
      note("Overriding takes control from the other maker. If AutoSave is off, they're asked to save a copy of their changes.")
    ),
    section(
      "coauthoring",
      "Edit together with coauthoring",
      ol(
        "Open the app in Studio and select **Settings** > **Updates** > **New**.",
        "Search for **coauthor** and turn on **Coauthoring**."
      ),
      p("Up to 10 makers can then edit at once and see each other's changes as they happen, with their initials on the part they're editing."),
      table(
        ["Limit", "Details"],
        ["Same control", "Two people can edit one control at the same time and overwrite each other"],
        ["Unavailable while others edit", "Search, Save as, opening another app, Undo and Redo, Cut, switching authoring versions"],
        ["Language", "Locked to the locale of the first maker who opened the app"],
        ["Can cause problems", "Renaming controls, adding AI Builder or geospatial controls"],
        ["Live monitor", "Coauthoring is off while Monitor is in use"]
      ),
      p("Agree who owns which screen before you start, and save with version notes at each milestone.")
    )
  ],
  faqs: [
    {
      question: "How do I restore a previous version of a Power Apps app?",
      answer: "In Power Apps, select Apps, select the app, then Details and the Versions tab. Select the version, select Restore and confirm. It's added as a new version, then select Publish this version to make it live for users."
    },
    {
      question: "Why does Power Apps say someone else is editing the app?",
      answer: "Without coauthoring, only one maker can edit at a time. The first one in has control and others get read-only mode. Select Override to take control, or turn on Coauthoring in Settings, Updates, New."
    },
    {
      question: "How many people can coauthor a canvas app?",
      answer: "Up to 10 makers or browser tabs at once. Anyone beyond that gets read-only mode."
    },
    {
      question: "Do users see my changes as soon as I save?",
      answer: "No. Saving creates a version only you and other makers see. Users get it after you publish, the next time they open or refresh the app."
    }
  ],
  relatedTools: ["power-apps-naming-linter"],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/share-power-apps-canvas-app", label: "Share a canvas app and its data" },
    { href: "/guides/power-apps-live-monitor-app-checker", label: "Live monitor and App checker" }
  ],
  sources: [
    learnDoc("power-apps/maker/canvas-apps/save-publish-app", "Save and publish canvas apps"),
    learnDoc("power-apps/maker/canvas-apps/restore-an-app", "Restore a canvas app to a previous version"),
    learnDoc("power-apps/maker/canvas-apps/copresence-power-apps-studio", "Understand coauthoring and copresence")
  ]
};

export const entitiesGuide: Guide = {
  slug: "copilot-studio-entities-slot-filling",
  title: "Copilot Studio entities and slot filling: capture dates, IDs and choices",
  shortTitle: "Entities and slot filling",
  description: "Use prebuilt entities like Date and time, Email and Money in Copilot Studio Question nodes, create closed list and regex custom entities, turn on smart matching and synonyms, and control when the agent skips a question it already has the answer to.",
  eyebrow: "Copilot Studio how-to",
  keywords: [
    "Copilot Studio entities",
    "Copilot Studio slot filling",
    "Copilot Studio custom entity regex",
    "Copilot Studio closed list entity synonyms",
    "Copilot Studio smart matching",
    "Copilot Studio skip question ask every time"
  ],
  published,
  updated: published,
  quickAnswer: "An entity tells a Question node what kind of answer to look for, such as a date, an email address or one of your product names. Copilot Studio has prebuilt entities and lets you add your own in Settings > Entities: a closed list of values with synonyms, or a regular expression for IDs. When a user gives the answer before it's asked, slot filling stores it and the question is skipped. Set Skip question to Ask every time on a node that must always ask.",
  sections: [
    section(
      "prebuilt",
      "Prebuilt entities",
      p("Prebuilt entities cover the common types: Email, Date and time, Person name, Phone number, Color, Country, City, Number, Money, Age, Duration and more. See them all in **Settings** > **Entities**."),
      ol(
        "Add a node and choose **Ask a question**.",
        "Under **Identify**, pick the entity, such as **Date and time** or **Email**.",
        "Rename the variable under **Save user response as**."
      ),
      p("The variable gets the entity's type. Money saves \"1,000 dollars\" as the number 1000, and Date and time saves a date.")
    ),
    section(
      "closed-list",
      "Closed list entities for your own values",
      ol(
        "Go to **Settings** > **Entities** > **Add an entity** > **New entity** > **Closed list**.",
        "Add each value under **List items**, with synonyms, such as hiking with trekking.",
        "Turn on **Smart matching** so misspellings and close meanings still match.",
        "Save, then use it under **Identify** in a Question node."
      ),
      p("You can upload values as a text file up to 3 MB, one per line, with synonyms separated by `|`."),
      note("For long or changing lists, such as every product or customer, don't use a closed list. Look the value up from Dataverse or another source with a flow or tool instead.")
    ),
    section(
      "regex",
      "Regex entities for IDs and codes",
      p("Use a regular expression entity for values with a fixed shape, such as a ticket number like INC000001 or a three-digit room number."),
      code(`INC[0-9]{6}          ticket number
[0-9]{3}             room number
(?i)emp-[0-9]{5}     employee ID, any case`, "Regex entity patterns"),
      ul(
        "Matching is case sensitive by default. Start the pattern with `(?i)` to ignore case.",
        "Combine alternatives with `|`.",
        "Regex entities can beat prebuilt ones when numbers in a sentence confuse the agent, such as \"2 towels and 1 pillow to room 101\"."
      )
    ),
    section(
      "slot-filling",
      "Slot filling and skipping questions",
      p("Slot filling puts a recognized value into the question's variable. With proactive slot filling, if a user says \"I need a refund for order INC000123\" at the start, the agent fills the order number and skips that Question node later."),
      p("To force a question to be asked anyway, open the node's **...** > **Properties** > **Question behavior**, and under **Skip question** select **Ask every time**. Use it for confirmations and anything that must be fresh.")
    ),
    section(
      "options",
      "Useful Question node options",
      table(
        ["Option", "What it does"],
        ["Select options for user", "Shows the entity's values as buttons"],
        ["Include metadata", "Saves a record with `.Value`, `.Literal` and `.ConfidenceScore` instead of just the value"],
        ["One of multiple entities", "Accepts up to five entity types, such as an account number or a phone number, and saves a record"],
        ["Accept multiple values", "Saves a table, for answers like several dates"]
      ),
      p("Use `.ConfidenceScore` to ask for confirmation when the agent isn't sure, which helps on voice channels with noisy audio.")
    )
  ],
  faqs: [
    {
      question: "How do I create a custom entity in Copilot Studio?",
      answer: "Open your agent's Settings, select Entities, then Add an entity and New entity. Choose Closed list for a fixed set of values with synonyms, or Regular expression for patterns like ticket numbers."
    },
    {
      question: "Why does my agent skip a question?",
      answer: "Slot filling already found a value for that entity earlier in the conversation. To always ask, set the Question node's Skip question property to Ask every time."
    },
    {
      question: "What does smart matching do?",
      answer: "It matches what the user typed against your closed list values with fuzzy logic, so misspellings and related words still match the right value."
    },
    {
      question: "Are regex entities case sensitive?",
      answer: "Yes, by default. Add (?i) at the start of the pattern to make it case insensitive."
    }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/copilot-studio-first-agent-topics-teams", label: "Build your first Copilot Studio agent" },
    { href: "/guides/copilot-studio-generative-orchestration", label: "Generative orchestration" }
  ],
  sources: [
    learnDoc("microsoft-copilot-studio/advanced-entities-slot-filling", "Use entities and slot filling in agents"),
    learnDoc("microsoft-copilot-studio/guidance/slot-filling-best-practices", "Entities and slot filling best practices")
  ]
};

export const agentTestingGuide: Guide = {
  slug: "copilot-studio-test-debug-agent",
  title: "Test and debug a Copilot Studio agent: test pane, variables, activity map and snapshots",
  shortTitle: "Test and debug agents",
  description: "Find out why a Copilot Studio agent answered the way it did. Use the test pane with Track between topics, watch variables, read the activity map for generative orchestration, save a snapshot, and review real sessions on the Activity page.",
  eyebrow: "Copilot Studio how-to",
  keywords: [
    "Copilot Studio test pane",
    "Copilot Studio debug agent",
    "Copilot Studio activity map",
    "Copilot Studio track between topics",
    "Copilot Studio save snapshot dialog.json",
    "Copilot Studio test variables"
  ],
  published,
  updated: published,
  quickAnswer: "Select Test to open the test pane and chat with the agent. Turn on Track between topics under the ... menu to follow the conversation through each topic, and open Variables > Test to watch values change. For agents with generative orchestration, the activity map shows the plan, each tool or topic it ran, and their inputs and outputs. Select Reset to start over, and Save snapshot to download diagnostics.",
  sections: [
    section(
      "pane",
      "Use the test pane",
      ul(
        "Select **Test** at the top of any page if the pane is hidden, then type as a user would.",
        "Select one of the agent's replies to jump to the topic and node that sent it. Nodes that ran show a colored check mark.",
        "Under **...**, turn on **Track between topics** to follow the conversation as it moves from topic to topic.",
        "Select **Reset** at the top of the pane to forget the conversation and start again. Saving a topic doesn't clear the conversation, so reset after big changes."
      )
    ),
    section(
      "variables",
      "Watch variables",
      p("Select **Variables** on the toolbar, then the **Test** tab. Expand a category to see current values, and select a variable to see its properties. It's the fastest way to see whether an entity filled a slot, or a flow returned what you expected.")
    ),
    section(
      "activity-map",
      "Read the activity map",
      p("With generative orchestration on, the activity map shows the plan the agent made for each message and every step it took: topics, tools, knowledge searches and child agents."),
      table(
        ["What to check", "Where"],
        ["Which tool or topic it picked", "The steps in the map"],
        ["Missing or invalid inputs", "Highlighted on the step"],
        ["What a tool returned", "Select the step to see inputs and outputs"],
        ["Where an answer came from", "A knowledge step shows the query, answer and sources"],
        ["Slow steps", "The timing on each step"]
      ),
      p("Turn on **Show activity map when testing** under **...** to open it automatically. If it keeps collapsing on every turn, turn that setting off and open it when you need it."),
      note("The map's rationale text is AI-generated and can be wrong. Trust the inputs and outputs over the explanation.")
    ),
    section(
      "snapshot",
      "Save a snapshot",
      p("Under **...**, select **Save snapshot**. You get botContent.zip with two files:"),
      table(
        ["File", "Holds"],
        ["dialog.json", "Conversation diagnostics, including detailed error descriptions"],
        ["botContent.yml", "The agent's topics, entities and variables"]
      ),
      note("Snapshots can contain sensitive information from the test conversation. Share them carefully, for example only with Microsoft support.")
    ),
    section(
      "beyond",
      "Test beyond the test pane",
      ul(
        "Use **...** > **Manage connections** to set the sign-ins the test chat uses for tools and flows.",
        "The test pane doesn't behave exactly like published channels. Inactivity and timer triggers may not fire there, so publish and test in a real channel such as Teams.",
        "The agent's **Activity** page lists real sessions with their status, transcript and activity map, including Teams, Microsoft 365 Copilot and SharePoint channels."
      ),
      p("By default you only see your own sessions on the Activity page, unless an admin turns on sharing of activity transcripts. Viewing history also needs an Exchange license and mailbox, and the page is for agents with generative orchestration.")
    )
  ],
  faqs: [
    {
      question: "How do I see which topic my Copilot Studio agent used?",
      answer: "In the test pane, select the agent's reply to jump to the topic and node that sent it, or turn on Track between topics under the ... menu. With generative orchestration, the activity map also shows each topic and tool it chose."
    },
    {
      question: "How do I reset the test conversation?",
      answer: "Select the Reset icon at the top of the test pane. Saving a topic doesn't clear the conversation on its own."
    },
    {
      question: "Why don't I see the activity map?",
      answer: "The activity map is only available for agents with generative orchestration turned on. Turn on Show activity map when testing under the ... menu to open it automatically."
    },
    {
      question: "What's in a Copilot Studio snapshot?",
      answer: "A botContent.zip file with dialog.json, which has conversation diagnostics and error details, and botContent.yml, which has the agent's topics, entities and variables."
    }
  ],
  relatedTools: ["adaptive-card-preview-snippets"],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/copilot-studio-analytics-measure-agent", label: "Measure an agent with analytics" },
    { href: "/guides/copilot-studio-entities-slot-filling", label: "Entities and slot filling" }
  ],
  sources: [
    learnDoc("microsoft-copilot-studio/authoring-test-bot", "Test your agent"),
    learnDoc("microsoft-copilot-studio/authoring-review-activity", "Review agent activity")
  ]
};
