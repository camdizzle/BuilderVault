import { code, learnDoc, note, ol, p, powerFxDoc, section, table, ul, type Guide } from "./types";

// Checked on 2026-12-24 against Microsoft Learn:
// - "Important changes (deprecations) coming in Power Platform" (power-platform/important-changes-coming)
// - "Important changes (deprecations) coming in canvas apps" (power-apps/maker/canvas-apps/important-changes-deprecations)
// - "Important changes (deprecations) coming in Power Pages" (power-pages/important-changes-deprecations)
// - The Power Fx Type function reference (power-platform/power-fx/reference/function-type) and Microsoft's
//   "Power Fx user-defined types generally available" announcement (May 2026, Power Apps Studio 3.26044).
// The retirements tracker MUST be updated in each monthly content review: add new items, and move items whose final
// date has passed into the "already gone" section.

const published = "2026-12-24";

const changesDoc = learnDoc("power-platform/important-changes-coming", "Important changes (deprecations) coming in Power Platform");
const canvasChangesDoc = learnDoc("power-apps/maker/canvas-apps/important-changes-deprecations", "Important changes coming in canvas apps");
const pagesChangesDoc = learnDoc("power-pages/important-changes-deprecations", "Important changes coming in Power Pages");
const typeDoc = powerFxDoc("reference/function-type", "Type and RecordOf functions");
const udfDoc = { href: "https://www.microsoft.com/en-us/power-platform/blog/power-apps/power-apps-user-defined-functions-ga/", label: "Power Apps user-defined functions GA (Microsoft blog)" };
const parseJsonDoc = powerFxDoc("reference/function-parsejson", "ParseJSON function");
const udtBlog = { href: "https://www.microsoft.com/en-us/power-platform/blog/power-apps/power-fx-user-defined-types-generally-available/", label: "Power Fx user-defined types generally available (Microsoft blog)" };

const g = (slug: string, label: string) => `[${label}](/guides/${slug})`;

export const retirementsTrackerGuide: Guide = {
  slug: "power-platform-retirements-deprecations-tracker",
  title: "Power Platform retirements tracker: what's going away, when, and what to use instead",
  shortTitle: "Power Platform retirements tracker",
  description: "Every current Power Apps, Power Automate, Dataverse, Power Pages and admin retirement in one place, with the key dates, Microsoft's replacement and the BuilderVault guide that shows you what to do.",
  eyebrow: "Power Platform how-to",
  keywords: [
    "Power Platform deprecations",
    "Power Platform retirements 2026",
    "Power Apps deprecated features",
    "Power Automate retired features",
    "Developer Plan environment suspended",
    "Dataverse for Teams retirement",
    "Copilot in Power Automate designer retired"
  ],
  published,
  updated: "2026-12-25",
  quickAnswer: "The changes most likely to affect you right now: unmanaged developer environments were suspended on December 15, 2026 and are deleted from January 15, 2027; Power Apps Vibe is gone after December 31, 2026; Copilot in the cloud flow designer retired on November 30, 2026; Power Apps Ideas and Create a formula retired on December 11, 2026; and Dataverse for Teams environments are suspended from September 15, 2027. Each row below gives the date, the replacement and a guide.",
  sections: [
    section(
      "use",
      "How to use this page",
      p("Microsoft publishes its retirements across several pages. This page brings the ones that matter to makers and admins together, newest first within each product, and links each one to a guide on this site that shows the replacement. It was last checked against Microsoft's pages on the date at the top."),
      note("Dates are Microsoft's. Some features retire region by region, so check Microsoft's page, linked at the bottom, before you plan around an exact day.")
    ),
    section(
      "now",
      "Act now: the next few weeks",
      table(
        ["What", "Key dates", "What to do"],
        ["Unmanaged developer environments and the Power Apps Developer Plan environment", "Creation ended Nov 15, 2026. Suspended Dec 15, 2026. Deletion starts Jan 15, 2027, with 28 days to recover", "Turn on Managed Environments for the environment, or move your solutions to a sandbox. See " + g("power-platform-environment-types", "environment types") + " and " + g("power-platform-managed-environments", "Managed Environments")],
        ["Power Apps Vibe", "Editing ended Nov 30, 2026. Apps gone after Dec 31, 2026", "Migrate or convert your app. See " + g("power-apps-vibe-retirement-migrate-app", "migrate a vibe app")],
        ["Cross-environment comment import and export in component designers", "Jan 11, 2027", "No replacement. Keep design notes in source control, a wiki or release notes"]
      )
    ),
    section(
      "power-apps",
      "Power Apps",
      table(
        ["What", "Key dates", "What to do"],
        ["Power Apps Ideas, Create a formula, and formulas from code comments", "Dec 11, 2026", "Write Power Fx in the formula bar. Explain this formula stays. See " + g("fix-common-power-fx-formula-errors", "fix common formula errors")],
        ["Rename controls with Copilot", "Dec 11, 2026", "Rename controls in the Tree view"],
        ["AI-generated descriptions for canvas and model-driven apps", "Nov 30, 2026", "Type app descriptions yourself"],
        ["Copresence in Power Apps plans", "Nov 30, 2026", "Agree that one person edits a plan at a time. See " + g("power-apps-plans-create-a-plan", "create a plan")],
        ["Record-level copresence in model-driven apps", "Nov 30, 2026", "Use record sharing and the usual collaboration options"],
        ["Power Apps mobile deep links without an environment ID", "May 1, 2026", "Add the environment ID to deep links and recreate shortcuts"],
        ["Test Engine", "April 2026", "Use the Power Platform Playwright samples. See " + g("power-apps-playwright-testing-test-engine-replacement", "test with Playwright")],
        ["Classic look in model-driven apps", "April 2026", "Use the modern look, which is the default"],
        ["Editable grid and read-only grid controls in model-driven apps", "March 2026", "Use the Power Apps grid control. See " + g("model-driven-grid-view-troubleshooting", "grid and view troubleshooting")],
        ["Copilot control, answer control and custom Copilot in canvas apps", "Can't be added to new apps since Feb 2, 2026", "Use Microsoft Copilot in canvas apps. See " + g("power-apps-microsoft-copilot-canvas-apps", "Microsoft Copilot in canvas apps")],
        ["Copilot chat in model-driven apps outside Dynamics 365", "From January 2026", "Use Microsoft 365 Copilot. See " + g("power-apps-model-driven-app-in-microsoft-365-copilot", "model-driven apps in Microsoft 365 Copilot")],
        ["Legacy advanced find", "No date given", "Use modern advanced find. See " + g("model-driven-advanced-find-personal-views-sharing", "modern advanced find and personal views")]
      )
    ),
    section(
      "power-automate",
      "Power Automate",
      table(
        ["What", "Key dates", "What to do"],
        ["Copilot in the designer for cloud flows and agent flows", "Nov 30, 2026", "Use the Power Automate plugin in an approved AI assistant such as GitHub Copilot, or templates. See " + g("power-automate-create-flow-with-copilot", "create flows after Copilot")],
        ["Describe it to design it", "Nov 30, 2026", "Start from a template or build the flow yourself. See " + g("create-first-power-automate-cloud-flow", "your first cloud flow")],
        ["Power Automate mobile app for iOS and Android", "Aug 31, 2026", "Approve in Teams, Outlook or a mobile browser, and send alerts with Teams or email. See " + g("power-automate-approvals-quick-start", "where approvers respond now") + " and " + g("power-automate-notifications-without-mobile-app", "notifications without the mobile app")],
        ["Visio BPMN export to Power Automate", "July 14, 2026", "Build the flow in Power Automate"],
        ["Office 365 Connectors (incoming webhooks) in Teams", "Retired in May 2026", "Post with a Workflows webhook flow instead. See " + g("teams-workflows-replace-office-365-connectors-webhooks", "replace Office 365 Connectors with Workflows")],
        ["Power Automate for Excel add-in", "No date given", "Use the Automate tab in Excel. See " + g("power-automate-office-scripts-run-script", "run Office Scripts from a flow")],
        ["Old HTTP and Teams webhook trigger URLs on the Logic Apps domain", "Stopped working Nov 30, 2025", "Copy the trigger's current URL into every caller. See " + g("power-automate-secure-http-request-trigger", "secure the HTTP request trigger")],
        ["SQL Server connector V1 actions", "June 30, 2025", "Use the V2 actions. See " + g("power-automate-sql-server-quick-start", "SQL Server quick start")]
      )
    ),
    section(
      "dataverse",
      "Dataverse and Dataverse for Teams",
      table(
        ["What", "Key dates", "What to do"],
        ["Dataverse for Teams environments", "Creation ended Nov 15, 2026. Suspended Sept 15, 2027. Deletion starts Oct 30, 2027", "Upgrade to Dataverse. See " + g("dataverse-for-teams-vs-dataverse-upgrade", "Dataverse for Teams vs Dataverse")],
        ["Before and after field values in audit events sent to Purview", "May 2026", "Read changes through the Dataverse audit APIs and tables. See the [auditing pattern](/patterns/dataverse-auditing-enable-read-history)"],
        ["Bring your own key (BYOK)", "Support ended Jan 6, 2026", "Use customer-managed keys"]
      )
    ),
    section(
      "power-pages",
      "Power Pages",
      table(
        ["What", "Key dates", "What to do"],
        ["AI form fill assistance on forms (preview)", "November 2026", "No replacement. Update any user help that mentions it"],
        ["Wildcard (`*`) in Web API fields site settings", "New sites lost it in August 2026. Removed for all sites Sept 14, 2026", "List the columns explicitly. See " + g("power-pages-web-api-wildcard-fields-migration", "Web API wildcard migration")],
        ["Table permissions on forms and lists", "Enforced on all new sites from June 2026", "Set up table permissions and web roles, including for anonymous users. See " + g("power-pages-security-model", "Power Pages security model")],
        ["Add AI-generated code using Copilot", "No date given", "Use the Power Pages plugin for GitHub Copilot CLI"]
      )
    ),
    section(
      "admin",
      "Admin and governance",
      table(
        ["What", "Key dates", "What to do"],
        ["Inventory data in Data export (preview)", "Stopped after Dec 1, 2026", "Use the Power Platform inventory API. See " + g("power-platform-admin-powershell-cli-api", "admin PowerShell, CLI and API")],
        ["Unlicensed users in Managed Environments", "Blocked from opening apps from February 2027", "This is a licensing change rather than a retirement. See " + g("power-apps-managed-environment-license-requirement-2027", "the 2027 licence requirement")]
      )
    ),
    section(
      "gone",
      "Already gone: things old posts still mention",
      ul(
        "Creating an app from an image or a Figma file ended Oct 21, 2025. Use plans and generative pages.",
        "Cards for Power Apps ended Aug 29, 2025. Use Adaptive Cards in Copilot Studio or Teams.",
        "The Dataverse (legacy) connector in Power Automate. Use the Microsoft Dataverse connector.",
        "The classic app, form and view designers. Use the modern designers.",
        "Power Apps portals Studio retired Feb 26, 2024. Use the Power Pages design studio."
      ),
      p("If a tutorial tells you to use one of these, look for a newer guide. The " + g("power-apps-guides-by-task", "Power Apps guides by task") + " and " + g("power-automate-guides-by-task", "Power Automate guides by task") + " pages list current ones.")
    )
  ],
  faqs: [
    { question: "What happens to my Developer Plan environment?", answer: "Unmanaged developer environments were suspended on December 15, 2026, and deletion starts on January 15, 2027, with a 28-day recovery window. Turn on Managed Environments for it, or move your solutions to a sandbox environment." },
    { question: "Is Copilot still available in the Power Automate designer?", answer: "No. Copilot in the designer for cloud flows and agent flows, and Describe it to design it, retired on November 30, 2026. Microsoft points to the Power Automate plugin in an approved AI assistant, such as GitHub Copilot, and to templates." },
    { question: "When does Dataverse for Teams go away?", answer: "New Dataverse for Teams environments can't be created after November 15, 2026. Existing ones are suspended from September 15, 2027, and deletion starts on October 30, 2027. Upgrade them to Dataverse before then." },
    { question: "Where does Microsoft list Power Platform deprecations?", answer: "On the Important changes coming pages for Power Platform, canvas apps and Power Pages on Microsoft Learn. Release plans stopped being published in September 2026." }
  ],
  relatedTools: [],
  relatedPatterns: ["dataverse-auditing-enable-read-history"],
  relatedLinks: [
    { href: "/guides/power-apps-guides-by-task", label: "Power Apps guides by task" },
    { href: "/guides/power-automate-guides-by-task", label: "Power Automate guides by task" },
    { href: "/guides/dataverse-guides-by-task", label: "Dataverse guides by task" },
    { href: "/guides/power-platform-whats-new-december-2026", label: "What's new in Power Platform: December 2026" }
  ],
  sources: [changesDoc, canvasChangesDoc, pagesChangesDoc]
};

export const userDefinedTypesGuide: Guide = {
  slug: "power-fx-user-defined-types",
  title: "Power Fx user-defined types: Type, RecordOf, typed ParseJSON and typed functions",
  shortTitle: "Power Fx user-defined types",
  description: "How to define your own record and table types in a canvas app with Type and RecordOf, turn JSON into typed records with ParseJSON, check values with IsType, and use types in user-defined functions.",
  eyebrow: "Power Fx how-to",
  keywords: [
    "Power Fx user-defined types",
    "Power Apps Type function",
    "RecordOf Power Fx",
    "ParseJSON typed record",
    "Power Fx user-defined functions types",
    "Power Apps App.Formulas Type"
  ],
  published,
  updated: published,
  quickAnswer: "In App.Formulas, write BookType := Type({ Title: Text, Author: Text, Pages: Number }) to define a record type and LibraryType := Type([BookType]) for a table of them. Then ParseJSON(json, BookType) gives a typed record instead of a dynamic value, and user-defined functions can take and return your types. User-defined types went GA in May 2026 and are on by default in new apps. In older apps, turn them on under Settings > Updates > New.",
  sections: [
    section(
      "what",
      "What a user-defined type is",
      p("Power Fx always knew the shape of your data when it came from a data source. It didn't know the shape of data you built yourself or parsed from JSON, so you had to convert every field by hand. A user-defined type is a name for a shape, such as *a book has a title, an author and a page count*, that you declare once and reuse."),
      table(
        ["You want to", "Use"],
        ["Name the shape of a record", "`Type({ ... })`"],
        ["Name a table of those records", "`Type([ RecordType ])`"],
        ["Get the record type from a table type", "`Type(RecordOf(TableType))`"],
        ["Turn JSON into typed data", "`ParseJSON(text, Type)`"],
        ["Check whether a dynamic value fits a type", "`IsType(value, Type)`"],
        ["Take or return typed data in a function", "A user-defined function with typed parameters"]
      )
    ),
    section(
      "turn-on",
      "Turn them on",
      p("Microsoft made user-defined types generally available in May 2026, on by default for new apps from Power Apps Studio version 3.26044. For an existing app, go to **Settings** > **Updates** > **New** and turn on **User-defined types**. Types live in the app's `Formulas` property, next to your named formulas.")
    ),
    section(
      "define",
      "Define record and table types",
      code(`// App.Formulas
BookType := Type( { Title: Text, Author: Text, Pages: Number, Published: Date } );
LibraryType := Type( [ BookType ] );`),
      ul(
        "Inside `Type`, a record lists each field with a type name instead of a value.",
        "A table type uses square brackets around exactly one record type. You don't use the `Table` function here.",
        "Field types are the usual Power Fx types, such as `Text`, `Number`, `Boolean`, `Date` and `DateTime`."
      ),
      p("If you already have a table type, `RecordOf` gives you the type of one row. Microsoft says it only takes the name of a table type you've defined, and only works inside `Type`:"),
      code(`Book := Type( RecordOf( LibraryType ) );`)
    ),
    section(
      "parsejson",
      "Parse JSON into typed records",
      p("Without a type, `ParseJSON` returns a dynamic value, and you convert every field yourself with `Text()`, `Value()` and so on. Pass a type as the second argument and you get a typed record or table back."),
      code(`// Without a type: convert each field
With({b: ParseJSON(txtJson.Value)}, Text(b.Title) & " by " & Text(b.Author))

// With a type: fields are already typed
With({b: ParseJSON(txtJson.Value, BookType)}, b.Title & " by " & b.Author)

// A JSON array into a table you can show in a gallery
ParseJSON(varBooksJson, LibraryType)`),
      note("If a value can't be converted to its field's type, ParseJSON returns an error. Microsoft's example is the text 03/25/1902 for a Date field. Wrap the call in IfError when the JSON comes from users or outside systems.")
    ),
    section(
      "functions",
      "Use types in user-defined functions",
      p("User-defined functions can take and return your types, so the formula bar checks every call."),
      code(`// App.Formulas
LongBooks( books: LibraryType ): LibraryType = Filter( books, Pages > 300 );
IsClassic( book: BookType ): Boolean = Year( book.Published ) < 1950;

// A gallery's Items
LongBooks( ParseJSON( varBooksJson, LibraryType ) )`),
      p("See the [user-defined functions pattern](/patterns/power-apps-user-defined-functions-reuse-logic) for reusable logic with simpler types, and the [Type and RecordOf reference](/functions/type-recordof) for every rule.")
    ),
    section(
      "check",
      "Check a dynamic value before you trust it",
      code(`If(
    IsType( ParseJSON( txtJson.Value ), BookType ),
    Notify( "Looks like a book", NotificationType.Success ),
    Notify( "That JSON isn't a book", NotificationType.Error )
)`),
      p("`IsType` and `AsType` take a type as their second argument too. Use them when the JSON comes from somewhere you don't control.")
    ),
    section(
      "limits",
      "Where types can and can't go",
      ol(
        "Declare types in App.Formulas, not in screen or control properties.",
        "Microsoft says a type value can only be used in specific places, such as the second argument to ParseJSON, IsType and AsType, and the parameters and results of user-defined functions.",
        "Types are a canvas app feature. Microsoft's announcement doesn't cover model-driven apps or other Power Fx hosts."
      )
    )
  ],
  faqs: [
    { question: "Are Power Fx user-defined types generally available?", answer: "Yes. Microsoft announced general availability in May 2026. They're on by default for new apps from Power Apps Studio 3.26044, and existing apps can turn them on under Settings > Updates > New." },
    { question: "How do I make ParseJSON return a typed record?", answer: "Define a type in App.Formulas, such as BookType := Type({ Title: Text, Pages: Number }), then call ParseJSON(json, BookType). The result's fields are already Text and Number, so you don't need Text() or Value()." },
    { question: "What does RecordOf do?", answer: "It gives the record type of a table type you've already defined, for example Type(RecordOf(LibraryType)). It only works inside Type and only takes a table type's name." },
    { question: "Can I define a table type with the Table function?", answer: "No. A table type is written with square brackets around one record type, such as Type([BookType])." }
  ],
  relatedTools: [],
  relatedPatterns: ["power-apps-user-defined-functions-reuse-logic"],
  relatedLinks: [
    { href: "/functions/type-recordof", label: "Type and RecordOf function reference" },
    { href: "/functions/parsejson", label: "ParseJSON function reference" },
    { href: "/guides/power-apps-parsejson-dynamic-values", label: "ParseJSON and dynamic values" },
    { href: "/guides/power-fx-named-formulas-explained", label: "Named formulas explained" }
  ],
  sources: [typeDoc, udfDoc, parseJsonDoc, udtBlog]
};

export const retirementsUdtGuides: Guide[] = [retirementsTrackerGuide, userDefinedTypesGuide];
