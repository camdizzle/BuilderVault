import { code, learnDoc, note, ol, p, section, table, ul, type Guide } from "./types";

// Checked on 2026-12-01 against the Power Apps docs (Mobile offline for model-driven apps overview, Set up mobile
// offline, Optimize the offline profile, Best practices for offline, Install the Power Apps mobile app,
// Xrm.WebApi retrieveRecord, retrieveMultipleRecords, createRecord, updateRecord, isAvailableOffline) and the
// Copilot Studio docs (Monitor agent performance, Monitor conversational agent effectiveness).

const published = "2026-12-01";

export const mobileOfflineGuide: Guide = {
  slug: "model-driven-app-mobile-offline",
  title: "Model-driven apps on phones: Power Apps mobile and offline profiles",
  shortTitle: "Model-driven apps on mobile and offline",
  description: "Run a model-driven app on phones and tablets with Power Apps mobile, turn on offline-first mode, build an offline profile with the right tables and filters, stay inside the sync limits, and test it before rollout.",
  eyebrow: "Power Apps how-to",
  keywords: [
    "model-driven app offline",
    "mobile offline profile Power Apps",
    "Can be used offline model-driven",
    "Power Apps mobile model-driven app",
    "offline-first model-driven app",
    "offline profile filters limits"
  ],
  published,
  updated: published,
  quickAnswer: "Users run model-driven apps on phones through the Power Apps mobile app. To work without signal, open the app in the app designer, go to Settings > General, turn on Can be used offline, and create a profile with New profile with current app data. Then trim each table's rows with filters, because everything in the profile downloads to the device. Keep it under about 200,000 rows and 1 GB, publish, and test in airplane mode.",
  sections: [
    section(
      "mobile",
      "Run the app on a phone",
      ol(
        "Users install **Power Apps** from the App Store, Google Play or the Microsoft Store and sign in with their work account.",
        "The app appears under **All apps** once it's shared with them through a security role. See [Share a model-driven app](/guides/share-model-driven-app-security-roles).",
        "Apps in non-production environments are hidden until the user turns on **Show non-production apps** in Settings.",
        "Users can pin the app to their home screen from its tile."
      ),
      p("Without offline set up, the app works online only and stops when the connection drops. Microsoft doesn't recommend that for field users."),
      p("Build a separate, lighter app for mobile users if your desktop app has many tables and views. Every table and view in the app is metadata the phone has to download.")
    ),
    section(
      "offline-first",
      "How offline-first works",
      p("With offline turned on, the app copies the data in its offline profile to the device and always works from that local copy, with or without signal. It syncs changes both ways in the background, every few minutes when connected. Users don't switch modes or remember to sync."),
      table(
        ["Mode", "Behaviour"],
        ["Online only", "Works like the browser. Unusable without a connection"],
        ["Offline-first, no connection", "Changes save on the device and sync when signal returns"],
        ["Offline-first, connected", "Still uses local data, and syncs automatically every few minutes"]
      ),
      note("Users only see data in the profile, even when they have signal. If they sometimes need records outside it, turn on **Allow users to work in online mode** on the **Features** tab so they can switch from the Device status page.")
    ),
    section(
      "setup",
      "Turn on offline",
      ol(
        "Check each table you need has **Can be taken offline** ticked under the table's **Settings** > **Advanced options**.",
        "Open the app in the app designer and select **Settings** on the command bar.",
        "On the **General** tab, turn **Can be used offline** on.",
        "Pick **Default** to allow offline for everyone with the app, or **Restricted to selected users** to name users in the Power Platform admin center.",
        "Select **New profile with current app data**, review the proposed filter for every table, then **Publish** the app."
      ),
      p("Making apps offline-capable needs Environment Maker, System Customizer or System Administrator. Users need Read on the **Mobile offline profile** table, which Basic User has. Custom roles need it added.")
    ),
    section(
      "profile",
      "Build a lean profile",
      table(
        ["Kind of table", "Example", "Row filter"],
        ["Standalone, shown as a list", "Equipment Requests", "Organization rows (user's or team's) or a Custom filter"],
        ["Related, shown in lookups", "Assets", "Related rows only"],
        ["Reference data", "Locations, categories", "All rows or a Custom filter such as Active"]
      ),
      ul(
        "Add every table a form, view or form script uses, including lookups. A view that references a table outside the profile isn't available offline.",
        "Filter large tables by status, owner, region or date, such as appointments from last month to three months ahead.",
        "Adding a Custom filter to a Related rows only table combines them with OR, so more rows download, not fewer.",
        "Avoid Contains, Begins with and Ends with, many OR conditions and multi-level relationship filters. They make the sync query slow.",
        "Use **Select only required columns** in the table's profile settings to skip unused columns. Include columns your scripts read.",
        "Set a longer **Sync interval** on tables that rarely change, such as a product catalogue."
      ),
      table(
        ["Keep under", "Value"],
        ["Rows in the profile", "200,000 for good performance. Over 3,000,000 isn't supported"],
        ["Tables", "100"],
        ["Data size", "1 GB"],
        ["Files and images", "4 GB"],
        ["Related tables in a profile", "15, or the profile won't publish"]
      )
    ),
    section(
      "works",
      "What works offline",
      ul(
        "Business rules run offline.",
        "Business process flows work if they use a single table and their process table is in the profile. Users get Next stage and Previous stage.",
        "Form scripts can check whether a table is available offline before querying it, and some query options differ offline. See [Xrm.WebApi in form scripts](/guides/model-driven-xrm-webapi-related-rows).",
        "Notes on the timeline need the Notes and Users tables in the profile. Filter Notes, as attachments make it large.",
        "Field-level security isn't applied offline, so leave secured columns out of the profile if that matters.",
        "Privilege changes reach the device at the next sync. Edits a user is no longer allowed to make fail when they sync."
      )
    ),
    section(
      "test",
      "Test before rollout",
      ol(
        "Install the app on a test phone, let the first sync finish, then turn on airplane mode.",
        "Open every view and form and compare with the browser. Missing rows mean a profile filter or a missing table.",
        "Ask a few real users with different roles to try it, since a manager may download far more rows than a field worker.",
        "Check each user's **Device status** page for sync size and errors, then roll out to everyone."
      ),
      note("The app downloads its metadata when it starts. After changing a form or view, close and reopen the app on the device to pick up the change.")
    )
  ],
  faqs: [
    {
      question: "How do I make a model-driven app work offline?",
      answer: "In the app designer, open Settings, turn on Can be used offline on the General tab, create an offline profile with New profile with current app data, adjust the filters for each table, and publish the app."
    },
    {
      question: "How much data can a model-driven offline profile hold?",
      answer: "Microsoft recommends fewer than 200,000 rows, 100 tables, 1 GB of data and 4 GB of files and images. More than 3,000,000 rows isn't supported."
    },
    {
      question: "Why can't users see some records offline?",
      answer: "Offline-first apps only show rows in the offline profile, even with signal. Widen the table's filter, add the missing related table, or allow online mode so users can switch."
    },
    {
      question: "Do business rules work in offline model-driven apps?",
      answer: "Yes. Business rules run offline, and business process flows work when they use one table and their process table is in the offline profile."
    }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/power-apps-build-first-model-driven-app", label: "Build your first model-driven app" },
    { href: "/guides/power-apps-offline-savedata-loaddata", label: "Offline canvas apps with SaveData and LoadData" },
    { href: "/guides/share-model-driven-app-security-roles", label: "Share a model-driven app" }
  ],
  sources: [
    learnDoc("power-apps/mobile/mobile-offline-overview", "Mobile offline for model-driven apps overview"),
    learnDoc("power-apps/mobile/setup-mobile-offline", "Set up mobile offline for model-driven apps"),
    learnDoc("power-apps/mobile/mobile-offline-guidelines", "Optimize the offline profile"),
    learnDoc("power-apps/mobile/best-practices-offline", "Best practices for developing an app for offline use")
  ]
};

export const xrmWebApiGuide: Guide = {
  slug: "model-driven-xrm-webapi-related-rows",
  title: "Xrm.WebApi: read and update related rows from model-driven form JavaScript",
  shortTitle: "Xrm.WebApi in form scripts",
  description: "Use Xrm.WebApi in model-driven form scripts to read a related row, list child rows, create and update rows and set lookups with @odata.bind, with $select and $expand, async/await, error handling, and the differences when the app runs offline.",
  eyebrow: "Power Apps how-to",
  keywords: [
    "Xrm.WebApi.retrieveRecord",
    "Xrm.WebApi.retrieveMultipleRecords",
    "Xrm.WebApi.updateRecord odata.bind",
    "model-driven JavaScript read related record",
    "Xrm.WebApi expand select",
    "Xrm.WebApi offline"
  ],
  published,
  updated: published,
  quickAnswer: "Xrm.WebApi calls Dataverse from a model-driven form script and returns promises. Use retrieveRecord to read one row, retrieveMultipleRecords with $select and $filter for a list, and createRecord and updateRecord with a data object. Set lookups with the lookup's navigation property plus @odata.bind, pointing at the plural table name and the row id. Always use $select, await the call, and catch errors so the form doesn't fail silently.",
  sections: [
    section(
      "when",
      "When to reach for Xrm.WebApi",
      p("formContext only sees the columns on the open form. When a script needs anything else, such as the asset's warranty date when a request picks an asset, or a count of open requests for it, call Dataverse with Xrm.WebApi."),
      table(
        ["Method", "Does"],
        ["retrieveRecord", "Reads one row by id"],
        ["retrieveMultipleRecords", "Reads a list with $select, $filter, $orderby, $top and $expand, or FetchXML"],
        ["createRecord", "Creates a row and returns its id"],
        ["updateRecord", "Updates columns on a row"],
        ["deleteRecord", "Deletes a row"]
      ),
      p("Tables use their logical name, such as contoso_asset. Columns use logical names too, and lookups are read as _contoso_assetid_value.")
    ),
    section(
      "read",
      "Read the row a lookup points at",
      code(`window.Contoso ??= {};
window.Contoso.assetOnChange = async (executionContext) => {
  const formContext = executionContext.getFormContext();
  const asset = formContext.getAttribute("contoso_assetid").getValue();
  formContext.ui.clearFormNotification("warranty");
  if (!asset) return;

  const assetId = asset[0].id.replace(/[{}]/g, "");
  try {
    const row = await Xrm.WebApi.retrieveRecord(
      "contoso_asset", assetId, "?$select=contoso_name,contoso_warrantyend");
    const end = row.contoso_warrantyend ? new Date(row.contoso_warrantyend) : null;
    if (end && end < new Date()) {
      formContext.ui.setFormNotification(
        row.contoso_name + " is out of warranty.", "WARNING", "warranty");
    }
  } catch (e) {
    formContext.ui.setFormNotification("Couldn't check the warranty: " + e.message, "ERROR", "warranty");
  }
};`, "On Change of the Asset lookup"),
      ul(
        "Lookup ids come wrapped in braces from formContext. Strip them before calling the Web API.",
        "Without $select every column comes back, which is slow. Always list the columns.",
        "retrieveRecord fails if the row doesn't exist or the user can't read it, so always catch errors."
      )
    ),
    section(
      "list",
      "List child rows",
      code(`const result = await Xrm.WebApi.retrieveMultipleRecords(
  "contoso_equipmentrequest",
  "?$select=contoso_name,createdon" +
  "&$filter=_contoso_assetid_value eq " + assetId + " and statecode eq 0" +
  "&$orderby=createdon desc&$top=5"
);
const open = result.entities;        // array of rows
if (open.length > 0) {
  formContext.ui.setFormNotification(
    "This asset already has " + open.length + " open request(s).", "INFO", "openRequests");
}`, "Open requests for the same asset"),
      ul(
        "The default page size is 5,000 rows. If there are more, result.nextLink holds the next page.",
        "$expand brings back columns from a related row in the same call, such as the primary contact's full name with an account.",
        "Encode OData query strings that contain special characters. Don't encode FetchXML."
      )
    ),
    section(
      "write",
      "Create and update rows, and set lookups",
      code(`// Update a column on the asset
await Xrm.WebApi.updateRecord("contoso_asset", assetId, { contoso_status: 100000002 });

// Create a task about this request and point its lookup at the request
const requestId = formContext.data.entity.getId().replace(/[{}]/g, "");
const created = await Xrm.WebApi.createRecord("task", {
  subject: "Order replacement laptop",
  "regardingobjectid_contoso_equipmentrequest@odata.bind": "/contoso_equipmentrequests(" + requestId + ")"
});
console.log("Task id", created.id);`, "updateRecord, createRecord and @odata.bind"),
      ul(
        "In @odata.bind, the left side is the lookup's navigation property name, which is case-sensitive and is usually its schema name, such as contoso_AssetId. The right side is the table's entity set name, which is plural, such as /contoso_assets(id).",
        "Choices take their number value, Yes/No takes true or false, and dates take a Date or ISO string.",
        "Writes run with the user's own privileges, so a user without Write on the asset table gets an error."
      ),
      p("If you get \"An undeclared property\" or \"Could not find a property named\", the name or casing on the left of @odata.bind is wrong. See [the undeclared property error](/errors/undeclared-property-only-has-property-annotations-dataverse) and [could not find a property](/errors/could-not-find-a-property-named-dataverse).")
    ),
    section(
      "offline",
      "If the app runs offline",
      ul(
        "Before relying on a table, check it with isAvailableOffline on Xrm.WebApi.offline. It returns true only if the table is in the user's offline profile.",
        "Offline, retrieveMultipleRecords with OData options doesn't support multi-select choice, file, image, party list and virtual columns. Use FetchXML for those.",
        "Grouping and aggregation queries don't work offline.",
        "Creating related rows in one call (deep insert) and setting primary images on create don't work offline.",
        "Add every table and column your script reads to the offline profile, or the call finds nothing."
      ),
      p("See [model-driven apps on mobile and offline](/guides/model-driven-app-mobile-offline) for setting up the profile.")
    ),
    section(
      "tips",
      "Keep it fast and safe",
      ul(
        "Make handlers async and await each call. Never use synchronous requests in form scripts.",
        "Call the Web API only when needed, such as in the lookup's On Change, not on every load.",
        "Show failures with setFormNotification so users and support can see them.",
        "For logic that must run whatever app or flow changes the data, use a plug-in or a cloud flow instead of a form script."
      )
    )
  ],
  faqs: [
    {
      question: "How do I get a related record's values in model-driven JavaScript?",
      answer: "Read the lookup with formContext, strip the braces from its id, and call Xrm.WebApi.retrieveRecord with the table's logical name, the id and a $select of the columns you need."
    },
    {
      question: "How do I set a lookup with Xrm.WebApi?",
      answer: "Add a property named after the lookup's navigation property followed by @odata.bind, with the plural entity set name and the row id in brackets as the value, such as /contoso_assets(id)."
    },
    {
      question: "How many rows does retrieveMultipleRecords return?",
      answer: "Up to 5,000 rows per page for standard tables by default. When there are more, the result includes a nextLink for the next page."
    },
    {
      question: "Does Xrm.WebApi work offline?",
      answer: "Yes, for tables in the user's offline profile. Some column types need FetchXML offline, and aggregation and deep insert aren't supported."
    }
  ],
  relatedTools: [],
  relatedPatterns: ["dataverse-set-lookup-odata-bind-power-automate"],
  relatedLinks: [
    { href: "/guides/model-driven-form-javascript-onload-onchange", label: "Model-driven form JavaScript" },
    { href: "/guides/dataverse-table-relationships-lookups-cascade", label: "Dataverse table relationships" },
    { href: "/errors/undeclared-property-only-has-property-annotations-dataverse", label: "Undeclared property error" }
  ],
  sources: [
    learnDoc("power-apps/developer/model-driven-apps/clientapi/reference/xrm-webapi/retrieverecord", "retrieveRecord (Client API reference)"),
    learnDoc("power-apps/developer/model-driven-apps/clientapi/reference/xrm-webapi/retrievemultiplerecords", "retrieveMultipleRecords (Client API reference)"),
    learnDoc("power-apps/developer/model-driven-apps/clientapi/reference/xrm-webapi/updaterecord", "updateRecord (Client API reference)"),
    learnDoc("power-apps/developer/model-driven-apps/clientapi/reference/xrm-webapi/createrecord", "createRecord (Client API reference)")
  ]
};

export const copilotAnalyticsGuide: Guide = {
  slug: "copilot-studio-analytics-measure-agent",
  title: "Copilot Studio analytics: measure whether your agent helps",
  shortTitle: "Copilot Studio analytics",
  description: "Read the Monitor page in Copilot Studio: how sessions become resolved, escalated, abandoned or unengaged, satisfaction scores, answer quality, tool and knowledge use, transcripts, how long data takes and how long it's kept, and how to turn the numbers into fixes.",
  eyebrow: "Copilot Studio how-to",
  keywords: [
    "Copilot Studio analytics",
    "Copilot Studio Monitor page",
    "Copilot Studio resolved escalated abandoned",
    "Copilot Studio CSAT",
    "Copilot Studio conversation transcripts",
    "Copilot Studio answer quality"
  ],
  published,
  updated: published,
  quickAnswer: "Open the agent and select Monitor on the top menu bar. It shows sessions split into Resolved, Escalated, Abandoned and Unengaged, plus satisfaction scores, answer rate and quality, tool use and themes. Data appears up to an hour after a session ends and is kept for 360 days, while session details and transcripts cover the last 28 days. Test pane chats aren't counted, so judge the agent on real users.",
  sections: [
    section(
      "outcomes",
      "How a session is scored",
      p("A session starts Unengaged and becomes Engaged when the user really interacts, such as triggering one of your topics, Escalate or Fallback, or, under generative orchestration, a knowledge source or tool. Engaged sessions end in one of three outcomes."),
      table(
        ["Outcome", "When"],
        ["Resolved (confirmed)", "End of Conversation ran and the user confirmed it helped"],
        ["Resolved (implied)", "Classic: End of Conversation ran and the user left without answering. Generative: the session timed out with no plan waiting for input"],
        ["Escalated", "The Escalate topic or a transfer node ran, whether or not a person picked it up"],
        ["Abandoned", "An engaged session timed out after 30 minutes without being resolved or escalated"]
      ),
      p("A conversation times out after 30 minutes of inactivity. Escalations are split into System intended, System unintended and User requested, which shows whether people escalate because they want a person or because the agent failed them.")
    ),
    section(
      "read",
      "Where to look",
      table(
        ["Section", "Tells you"],
        ["Conversation outcomes", "Sessions per outcome over time. See details gives top topics for each outcome. Download CSV exports it"],
        ["Satisfaction score", "Average of the 1 to 5 survey scores users gave at the end of sessions. 4 and 5 are satisfied, 3 neutral, 1 and 2 dissatisfied"],
        ["Reactions", "Thumbs up and down on agent messages, with comments"],
        ["Answer rate and quality", "How many questions got an answer, and an AI-sampled Good or Poor rating for completeness, relevance and groundedness, with reasons"],
        ["Tool use", "Top tools and how often they succeeded"],
        ["Knowledge source use", "How often each source is used and how often it errors"],
        ["Themes", "User questions clustered into topics, which shows what people actually ask"],
        ["Active users", "Daily and monthly active users. Needs authentication turned on"]
      ),
      p("For agents using classic orchestration, each topic also has its own Monitor panel: open the topic's **More** (...) menu and select **Monitor** to see its outcomes and satisfaction.")
    ),
    section(
      "act",
      "Turn numbers into fixes",
      table(
        ["You see", "Try"],
        ["Many Abandoned sessions on one topic", "Read its transcripts. Usually a question users can't answer, or a dead end with no End of Conversation"],
        ["Many User requested escalations", "Find the themes behind them and add knowledge or a topic for each"],
        ["Poor answer quality", "Read the reasons, then fix or add [knowledge sources](/guides/copilot-studio-knowledge-sources) and tighten instructions"],
        ["Tool failures", "Check the flow's run history. See [agent flows](/guides/copilot-studio-agent-call-power-automate-flow)"],
        ["Low engagement", "Make the Conversation Start message say clearly what the agent can do"]
      ),
      ul(
        "Make every topic end with Topic management to End of Conversation where it fits, so users can confirm success and you get Resolved (confirmed) and satisfaction scores.",
        "Tools can set the outcome themselves with the conversationOutcome parameter, such as ResolvedConfirmed after a ticket is raised.",
        "Turn on Sentiment Analysis (preview) under Settings > Advanced to see the share of sessions with negative sentiment."
      )
    ),
    section(
      "data",
      "Data, transcripts and access",
      table(
        ["Item", "Detail"],
        ["Delay", "Up to an hour after a session ends"],
        ["Monitor data", "Kept for 360 days"],
        ["Session details and transcripts in Copilot Studio", "Last 28 days, downloadable"],
        ["Times", "Shown in UTC"],
        ["Test pane", "Not counted"]
      ),
      ul(
        "Transcripts are also stored in the Dataverse conversation transcript table, with its own retention, which is useful for longer-term reporting.",
        "Share the agent with the **Analytics Viewer** role to let someone see only the Monitor page. Reading transcripts also needs the **Bot Transcript Viewer** security role.",
        "Transcripts can contain personal data. Limit who has Bot Transcript Viewer and check your retention policy."
      )
    )
  ],
  faqs: [
    {
      question: "Where are analytics in Copilot Studio?",
      answer: "Open the agent and select Monitor on the top menu bar. It shows conversation outcomes, satisfaction, answer quality, tool and knowledge use, themes and active users."
    },
    {
      question: "What counts as an abandoned session in Copilot Studio?",
      answer: "An engaged session that times out after 30 minutes of inactivity without reaching a resolved or escalated outcome."
    },
    {
      question: "How long does Copilot Studio keep analytics?",
      answer: "Monitor data is kept for 360 days. Session details and transcripts in Copilot Studio cover the last 28 days, and data can take up to an hour to appear."
    },
    {
      question: "Do test pane conversations count in Copilot Studio analytics?",
      answer: "No. Conversations in the test panel aren't included on the Monitor page."
    }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/copilot-studio-first-agent-topics-teams", label: "Your first Copilot Studio agent" },
    { href: "/guides/copilot-studio-hand-off-to-person", label: "Copilot Studio handoff to a person" },
    { href: "/guides/copilot-studio-knowledge-sources", label: "Copilot Studio knowledge sources" }
  ],
  sources: [
    learnDoc("microsoft-copilot-studio/analytics-overview", "Monitor agent performance in Copilot Studio"),
    learnDoc("microsoft-copilot-studio/analytics-improve-agent-effectiveness", "Monitor conversational agent effectiveness")
  ]
};
