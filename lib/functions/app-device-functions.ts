import { canvasDoc, code, learnDoc, note, p, section, table, ul } from "../guides/types";
import { fxRef, type FunctionPage } from "./types";

// Checked on 2026-12-02 against Microsoft's Power Fx reference pages for Launch/Param, Exit, User, Language,
// the App object, the Host object, signals, Enable/Disable, ReadNFC, Copy, Download, Print, PDF, SetFocus, Select,
// Confirm, RequestHide, Color/ColorValue/RGBA/ColorFade, SetProperty and the AI functions (including their
// "applies to" tables).

const published = "2026-12-02";
const device = "App, device and user" as const;
const screens = "Variables, screens and messages" as const;

export const launchParamFunction: FunctionPage = {
  slug: "launch-param",
  name: "Launch and Param",
  category: device,
  title: "Launch and Param in Power Apps: open links and pass values into an app",
  description: "How the Power Fx Launch function opens a web page, an email, a phone number or another canvas app with parameters, and how Param reads values from the app's URL to open it on the right screen and record.",
  keywords: ["Power Apps Launch", "Power Apps Param", "Power Apps deep link", "open another app from Power Apps", "Power Apps open URL new tab", "LaunchTarget Replace"],
  published,
  updated: published,
  quickAnswer: "Launch(\"https://contoso.com\") opens a web page, and Launch(\"mailto:\" & Email) or Launch(\"tel:\" & Phone) start an email or a call. Pass values as a record: Launch(AppLink, { RequestId: 42 }). In the app that opens, Param(\"RequestId\") reads the value back, always as text, so wrap it in Value or GUID. Param names are case-sensitive, and Param returns blank when the value wasn't passed. Launch only works in behaviour formulas.",
  syntax: `Launch( Address [, Name1, Value1, ... ] )
Launch( Address, { Name1: Value1, ... } [, LaunchTarget ] )
Param( Name )`,
  arguments: [
    ["`Address`", "Required", "A web address, a `mailto:` or `tel:` link, an app's web link, or `/providers/Microsoft.PowerApps/apps/` followed by an app ID."],
    ["`Name1`, `Value1`, ...", "Optional", "Values to add to the address. They're URL encoded for you."],
    ["`LaunchTarget`", "Optional", "`LaunchTarget.New` (a new tab, the default in a browser), `LaunchTarget.Replace` (this tab) or a window name of your own. Only with the record form."],
    ["`Name` (Param)", "Required", "The parameter to read. Case-sensitive."]
  ],
  returns: "Launch returns nothing you use. Param returns the value as text, or blank.",
  usableIn: "Any formula",
  delegation: "Not relevant. Launch is a behaviour function; Param can be used anywhere, including StartScreen and named formulas.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`// A web page in a new tab, with a query string added for you
Launch("https://www.bing.com/search", { q: "Power Apps" })

// The same tab
Launch("https://contoso.sharepoint.com/sites/hr", {}, LaunchTarget.Replace)

// Email, phone and maps
Launch("mailto:" & ThisItem.Email)
Launch("tel:" & ThisItem.Phone)
Launch("https://www.google.com/maps/search/", { api: 1, query: ThisItem.Address })

// Another canvas app, on a record
Launch("/providers/Microsoft.PowerApps/apps/YOUR-APP-ID", { RequestId: ThisItem.ID })`)
    ),
    section(
      "param",
      "Reading parameters",
      code(`// App.StartScreen: open on the detail screen when a request ID is passed
If(IsBlank(Param("RequestId")), HomeScreen, DetailScreen)

// App.Formulas: the record, ready to use anywhere
nfRequest = LookUp(Requests, ID = Value(Param("RequestId")));`),
      p("From a web page or an email, add parameters to the app's web link after the tenant ID: `&RequestId=1042`. Spaces and special characters must be URL encoded. The [deep link pattern](/patterns/power-apps-deep-link-open-record-param) builds the whole thing."),
      note("Parameter values don't change while the app is open. On a phone, launching an app that's already running doesn't pass new values until it reloads.")
    ),
    section(
      "reserved",
      "Names you can't use",
      p("Power Apps uses some parameter names itself, regardless of case, including `source`, `screencolor`, `tenantId`, `hidenavbar`, `locale`, `debug`, `theme`, `teamid` and `groupid`. Pick your own names, such as `RequestId`, to avoid clashes.")
    ),
    section(
      "mistakes",
      "Common mistakes",
      ul(
        "**Comparing Param with a number.** Param always returns text. Use `Value(Param(\"id\"))`, or `GUID(...)` for a Dataverse ID.",
        "**Getting the case wrong.** `Param(\"requestid\")` doesn't find `RequestId`.",
        "**Trusting the URL.** Anyone can edit it. Check that the user may see the record, don't rely on the link.",
        "**Opening other targets in embedded apps.** In Power BI or SharePoint, only `LaunchTarget.New` is supported.",
        "**Nothing happens on click.** A pop-up blocker or a browser prompt may be holding the new tab."
      )
    )
  ],
  faqs: [
    { question: "How do I open a URL from Power Apps?", answer: "Put Launch(\"https://...\") in a button's OnSelect. Use LaunchTarget.Replace in the record form to open it in the same tab." },
    { question: "How do I pass a value to another Power App?", answer: "Launch the app's web link or app ID with a record of values, for example Launch(AppLink, { RequestId: 42 }), and read it in the other app with Param(\"RequestId\")." },
    { question: "Why does Param return text when I passed a number?", answer: "Values travel in the URL, so Param always returns text. Convert it with Value, DateValue or GUID." },
    { question: "Are Param names case-sensitive?", answer: "Yes. Param(\"RequestId\") and Param(\"requestid\") are different parameters." }
  ],
  relatedFunctions: ["navigate", "app-object", "guid", "encodeurl-encodehtml-plaintext", "exit"],
  relatedGuides: ["power-fx-named-formulas-explained"],
  relatedErrors: [],
  relatedPatterns: ["power-apps-deep-link-open-record-param", "power-apps-launch-email-phone-maps-links", "teams-channel-notification-deep-link-to-app"],
  relatedTools: [],
  sources: [fxRef("function-param", "Launch and Param functions"), fxRef("object-app", "App object")]
};

export const exitFunction: FunctionPage = {
  slug: "exit",
  name: "Exit",
  category: device,
  title: "Exit function in Power Apps: close the app and sign out",
  description: "How the Power Fx Exit function closes the running app, signs the user out on shared devices, and why nothing after it in a formula runs.",
  keywords: ["Power Apps Exit", "Power Apps close app button", "Power Apps sign out", "Exit(true)", "Power Apps shared device sign out"],
  published,
  updated: published,
  quickAnswer: "Exit() closes the app and returns the user to their list of apps. Exit(true) also signs them out of Power Apps, which is useful on shared devices such as a kiosk. Anything chained after Exit with ; doesn't run, so save first. In Power Apps Studio, Exit doesn't close anything, but it still stops the formula.",
  syntax: `Exit( [ Signout ] )`,
  arguments: [["`Signout`", "Optional", "true to sign the user out of Power Apps as well. false by default."]],
  returns: "Nothing. The formula stops.",
  usableIn: "Behaviour formulas only",
  delegation: "Not relevant.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`// A Close button
Exit()

// Save, then sign out on a shared tablet
IfError(
    SubmitForm(frmVisit),
    Notify("Not saved: " & FirstError.Message, NotificationType.Error),
    Exit(true)
)`)
    ),
    section(
      "confirm",
      "Warning about unsaved changes",
      p("Exit triggers the App object's ConfirmExit check, so if `App.ConfirmExit` is true, for example `frmVisit.Unsaved`, the user is asked before the app closes. See the [App object](/functions/app-object)."),
      p("Embedded apps, such as an app in Teams, SharePoint or Power BI, are shown inside another page, so there's no list of apps to return to.")
    ),
    section(
      "mistakes",
      "Common mistakes",
      ul(
        "**Putting steps after Exit.** They never run. Save, log and notify first.",
        "**Testing in Studio.** Exit doesn't close Studio. Test it in the published app."
      )
    )
  ],
  faqs: [
    { question: "How do I add a close button to a Power App?", answer: "Set the button's OnSelect to Exit(). Use Exit(true) to sign the user out too." },
    { question: "Why doesn't my formula run after Exit?", answer: "Exit stops all further evaluation, including anything chained after it with a semicolon." }
  ],
  relatedFunctions: ["launch-param", "app-object", "submitform", "navigate"],
  relatedGuides: [],
  relatedErrors: [],
  relatedPatterns: [],
  relatedTools: [],
  sources: [fxRef("function-exit", "Exit function"), fxRef("object-app", "App object")]
};

export const userFunction: FunctionPage = {
  slug: "user",
  name: "User",
  category: device,
  title: "User function in Power Apps: the current user's email, name and photo",
  description: "What the Power Fx User function returns (Email, FullName, Image and EntraObjectId), why User().Email is the UPN rather than the mailbox address, and when to use Office 365 Users or Dataverse instead.",
  keywords: ["Power Apps User()", "User().Email", "User().FullName", "Power Apps current user", "User().EntraObjectId", "Power Apps current user photo"],
  published,
  updated: published,
  quickAnswer: "User() gives the signed-in Power Apps user: User().FullName, User().Email, User().Image (a photo for an image control) and User().EntraObjectId (their Microsoft Entra ID). User().Email is the user's sign-in name (UPN), which is usually but not always their email address. For job title, department or manager, use the Office 365 Users connector or the Dataverse Users table.",
  syntax: `User()
User().Email
User().FullName
User().Image
User().EntraObjectId`,
  arguments: [],
  returns: "A record with `Email`, `FullName`, `Image` and `EntraObjectId`.",
  usableIn: "Any formula",
  delegation: "`Filter(Requests, 'Created By'.Email = User().Email)` delegates, because User() is worked out once before the query is sent. Store it in a named formula to make that clear.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`// A greeting
"Hello " & User().FullName

// Image control: Image property
User().Image

// My items (delegable)
Filter(Requests, 'Created By'.Email = User().Email)

// App.Formulas: work it out once
nfMyEmail = Lower(User().Email);
nfIsAdmin = !IsEmpty(Filter(Admins, Lower(Email) = nfMyEmail));`)
    ),
    section(
      "upn",
      "Email is the sign-in name",
      p("User().Email returns the user principal name, the name they sign in with. In most organisations that matches their email address, but if a user's mailbox address differs, comparisons with email columns fail. Compare in lower case, and use `Office365Users.MyProfileV2().mail` when you need the real mailbox address."),
      p("For a comparison that never changes when someone's name or email does, use `User().EntraObjectId`, a GUID unique to each user.")
    ),
    section(
      "more",
      "More about the user",
      table(
        ["You want", "Use"],
        ["Name, sign-in email, photo", "User()"],
        ["Job title, department, manager", "Office 365 Users: `MyProfileV2()`, `ManagerV2()`"],
        ["Dataverse business unit or security roles", "The Dataverse Users table"],
        ["Their language", "[Language](/functions/language)"]
      ),
      p("The [current user guide](/guides/power-apps-current-user-user-office365users-dataverse) compares these, and the [user profile cache pattern](/patterns/power-apps-current-user-profile-cache) loads them once.")
    ),
    section(
      "mistakes",
      "Common mistakes",
      ul(
        "**Comparing email in different cases.** Wrap both sides in Lower.",
        "**Using it as security.** Hiding a screen from some users helps them find their way, but data permissions still need to be set on the data source.",
        "**Calling Office 365 Users in every label.** Load the profile once in a named formula or variable."
      )
    )
  ],
  faqs: [
    { question: "How do I get the current user's email in Power Apps?", answer: "Use User().Email. It returns the sign-in name (UPN), which usually matches the email address. For the mailbox address, use Office365Users.MyProfileV2().mail." },
    { question: "How do I show the current user's photo?", answer: "Set an image control's Image property to User().Image." },
    { question: "How do I get the user's department or manager?", answer: "User() doesn't include them. Use the Office 365 Users connector's MyProfileV2 and ManagerV2, or the Dataverse Users table." }
  ],
  relatedFunctions: ["language", "filter", "lookup", "host-object"],
  relatedGuides: ["power-apps-current-user-user-office365users-dataverse", "office-365-users-search-people-power-apps-power-automate"],
  relatedErrors: [],
  relatedPatterns: ["power-apps-current-user-profile-cache"],
  relatedTools: [],
  sources: [fxRef("function-user", "User function")]
};

export const languageFunction: FunctionPage = {
  slug: "language",
  name: "Language",
  category: device,
  title: "Language function in Power Apps: build a multi-language app",
  description: "How the Power Fx Language function returns the user's language tag such as en-GB or fr-FR, and how to use it to show translated labels, format numbers and dates, and call a translator.",
  keywords: ["Power Apps Language function", "Power Apps multi language app", "Power Apps translate labels", "Power Apps localisation", "Language() en-US"],
  published,
  updated: published,
  quickAnswer: "Language() returns the user's language tag, such as \"en-GB\", \"fr-FR\" or just \"en\", from their browser or device settings. Left(Language(), 2) gives the language alone. Use it to look up translated labels from a table, with a fallback for languages you don't cover, and pass it to Text and Value when you need a specific format.",
  syntax: `Language()`,
  arguments: [],
  returns: "A language tag as text: `\"lg-RE\"` such as `\"en-US\"`, `\"lg\"` such as `\"en\"`, or `\"lg-scrp-RE\"` such as `\"sr-cyrl-RS\"`.",
  usableIn: "Any formula",
  delegation: "Not relevant.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`Language()                  // "en-GB" in the UK, "fr-FR" in France
Left(Language(), 2)         // "en"

// A label from a translations table, falling back to the row with no language
LookUp(
    Translations,
    TextID = "Hello" && (LanguageTag = Left(Language(), 2) || IsBlank(LanguageTag))
).LocalizedText

// Machine translation
MicrosoftTranslator.Translate("Hello", Language())`)
    ),
    section(
      "table",
      "A translations table",
      p("Keep a table with TextID, LanguageTag and LocalizedText columns, in Excel, SharePoint, Dataverse or a named formula. Put the row with a blank language last for each TextID: LookUp returns the first match, so the specific language wins and the blank row is the fallback."),
      p("Translated text is often longer than English, so leave room in labels and buttons. The [localisation pattern](/patterns/power-apps-multi-language-labels-localisation) builds this with a language switcher.")
    ),
    section(
      "mistakes",
      "Common mistakes",
      ul(
        "**Expecting a region every time.** Language can return just `\"en\"`. Compare on `Left(Language(), 2)` unless the region matters.",
        "**Translating on every screen load.** A translator call takes time and gives mechanical results. Translate fixed text in advance."
      )
    )
  ],
  faqs: [
    { question: "How do I make a Power App in more than one language?", answer: "Keep translated labels in a table keyed by text ID and language, and look them up with Language(), falling back to a default row when the user's language isn't in the table." },
    { question: "What does Language() return?", answer: "A language tag such as \"en-US\", \"fr-FR\" or \"en\", based on the user's browser or device settings." }
  ],
  relatedFunctions: ["text", "value", "lookup", "user"],
  relatedGuides: [],
  relatedErrors: [],
  relatedPatterns: ["power-apps-multi-language-labels-localisation"],
  relatedTools: [],
  sources: [fxRef("function-language", "Language function"), canvasDoc("global-apps", "Build global support into canvas apps")]
};

export const appObjectPage: FunctionPage = {
  slug: "app-object",
  name: "App object: OnStart, StartScreen, Formulas, OnError and ConfirmExit",
  category: device,
  title: "The App object in Power Apps: OnStart, StartScreen, Formulas and OnError",
  description: "What each property of the Power Apps App object does: Formulas for named formulas, functions and types, StartScreen, OnStart and why to keep it small, OnError for global error handling, ConfirmExit, ActiveScreen and BackEnabled.",
  keywords: ["Power Apps App object", "App.OnStart", "App.StartScreen", "App.Formulas", "App.OnError", "ConfirmExit Power Apps", "App.ActiveScreen"],
  published,
  updated: published,
  quickAnswer: "Select App at the top of the Tree view to set app-wide formulas. Formulas holds named formulas, user-defined functions and types. StartScreen picks the first screen, for example from Param. OnStart runs when the app opens, but slows loading, so prefer Formulas and StartScreen. OnError runs for any error nothing else handles, ConfirmExit warns before closing with unsaved changes, and ActiveScreen tells you which screen is showing.",
  syntax: `App.Formulas        // Name = formula;  Fn(x: Type): Type = formula;  T := Type(...);
App.StartScreen     // a screen
App.OnStart         // behaviour formula
App.OnError         // behaviour formula, with FirstError and AllErrors
App.ConfirmExit     // true or false
App.ConfirmExitMessage
App.ActiveScreen    // the screen showing
App.BackEnabled     // device back gesture in Power Apps mobile
App.StudioVersion`,
  arguments: [],
  returns: "Depends on the property. ActiveScreen returns a screen, ConfirmExit true or false, StudioVersion text.",
  usableIn: "Any formula",
  delegation: "Not relevant.",
  sections: [
    section(
      "formulas",
      "Formulas",
      code(`// Named formulas: worked out when first needed, always up to date
nfMyEmail = Lower(User().Email);
nfSettings = LookUp(Settings, Key = "app");

// A user-defined function
FormatMoney(amount: Number): Text = Text(amount, "£#,##0.00");

// A user-defined type
OrderType := Type({ Id: Number, Customer: Text });`),
      p("Named formulas can't use behaviour functions such as Set or Patch. The [named formulas guide](/guides/power-fx-named-formulas-explained) explains when to use them instead of OnStart, and [Type](/functions/type-recordof) covers types.")
    ),
    section(
      "start",
      "StartScreen and OnStart",
      code(`// StartScreen: a deep link opens the detail screen
If(IsBlank(Param("RequestId")), HomeScreen, DetailScreen)

// StartScreen: fall back to an error screen if a lookup fails
IfError(If(LookUp(Staff, Email = User().Email).IsManager, ManagerScreen, HomeScreen), ErrorScreen)`),
      p("StartScreen can't use behaviour functions, variables or collections, including those set in OnStart, but it can use named formulas, Param, User and data lookups."),
      note("In new apps OnStart doesn't block: screens can show before it finishes, so a variable set there may still be blank on the first screen. Navigate in OnStart is retired; use StartScreen.")
    ),
    section(
      "onerror",
      "OnError",
      code(`// Log every unhandled error, then show the usual banner
Trace($"Error {FirstError.Message} in {FirstError.Source}", TraceSeverity.Error);
Error(FirstError)`),
      p("OnError can't change a result, only how the error is reported. Leave out `Error(FirstError)` to hide the banner. The [IfError and App.OnError guide](/guides/power-fx-iferror-and-app-onerror) covers both.")
    ),
    section(
      "exit",
      "ConfirmExit and other properties",
      table(
        ["Property", "Use"],
        ["`ConfirmExit`", "`frmOrder.Unsaved` warns before the app or tab closes. Not in Studio, embedded apps or custom pages."],
        ["`ConfirmExitMessage`", "Your own warning text. Browsers may show their own instead."],
        ["`ActiveScreen`", "`App.ActiveScreen = HomeScreen` or `App.ActiveScreen.Name`."],
        ["`BackEnabled`", "Whether the device back gesture goes back a screen in Power Apps mobile."],
        ["`StudioVersion`", "The Studio version that published the app, for troubleshooting."],
        ["Connection string", "Sends app logs to Application Insights."]
      )
    ),
    section(
      "mistakes",
      "Common mistakes",
      ul(
        "**Loading everything in OnStart.** The app waits. Use named formulas, Concurrent, and load per screen with OnVisible.",
        "**Reading OnStart variables in StartScreen.** They aren't available there. Use a named formula.",
        "**Using Set in Formulas.** Named formulas can't have side effects. Put actions in OnStart, OnVisible or a behaviour user-defined function."
      )
    )
  ],
  faqs: [
    { question: "Should I use App.OnStart or named formulas?", answer: "Prefer named formulas in App.Formulas for values and data you reuse: they load when needed and stay up to date. Keep OnStart for actions that must run once, such as loading saved data with LoadData." },
    { question: "How do I set which screen the app opens on?", answer: "Set App.StartScreen to the screen, or to a formula such as If(IsBlank(Param(\"id\")), HomeScreen, DetailScreen)." },
    { question: "How do I warn users about unsaved changes?", answer: "Set App.ConfirmExit to a test such as Form1.Unsaved, and optionally App.ConfirmExitMessage to your own text." }
  ],
  relatedFunctions: ["launch-param", "iferror", "error", "trace-assert", "concurrent", "type-recordof"],
  relatedGuides: ["power-fx-named-formulas-explained", "power-apps-faster-app-start-concurrent-onstart", "power-fx-iferror-and-app-onerror"],
  relatedErrors: [],
  relatedPatterns: ["power-apps-user-defined-functions-reuse-logic", "power-apps-deep-link-open-record-param"],
  relatedTools: ["power-fx-formatter"],
  sources: [fxRef("object-app", "App object")]
};

export const hostObjectPage: FunctionPage = {
  slug: "host-object",
  name: "Host object",
  category: device,
  title: "The Host object in Power Apps: OS, browser, session ID and tenant ID",
  description: "What the Power Apps Host object tells you about the device, browser and player running the app (OSType, BrowserUserAgent, Version, SessionID, TenantID and OfflineEnabled) and how to use it for support and logging.",
  keywords: ["Power Apps Host object", "Host.OSType", "Host.SessionID", "Host.TenantID", "Power Apps detect device", "Host.OfflineEnabled"],
  published,
  updated: published,
  quickAnswer: "Host.OSType gives the operating system (Windows, iOS, Android...), Host.BrowserUserAgent the browser's user agent, Host.Version the Power Apps player version (blank in Studio), Host.SessionID the session to quote to support, Host.TenantID the Entra tenant and Host.OfflineEnabled whether the app is running in offline mode. Use them for support and logging, not to change how the app works.",
  syntax: `Host.OSType
Host.BrowserUserAgent
Host.Version
Host.SessionID
Host.TenantID
Host.OfflineEnabled`,
  arguments: [],
  returns: "Text, except OfflineEnabled (true or false).",
  usableIn: "Any formula",
  delegation: "Not relevant.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`// An "About" label for support calls
$"Session {Host.SessionID} · {Host.OSType} · {Host.Version}"

// Add device details to an error log in App.OnError
Patch(ErrorLog, Defaults(ErrorLog), {
    Message: FirstError.Message,
    OS: Host.OSType,
    Session: Text(Host.SessionID)
})`)
    ),
    section(
      "advice",
      "Don't tailor the app to the device",
      p("Logic such as `If(Host.OSType = \"iOS\", ...)` is fragile: new devices, browsers and players appear, and the values can change. Use screen size, through `App.Width` or the screen's `Size`, for layout, and test the feature itself where possible."),
      p("Host is only available in canvas apps and custom pages. In an app embedded in Power BI, SessionID and TenantID are Power Apps' own.")
    ),
    section(
      "mistakes",
      "Common mistakes",
      ul(
        "**Expecting Version in Studio.** It's always empty while you edit.",
        "**Treating OfflineEnabled as connectivity.** It says the app runs in offline mode, not whether there's a network. Use `Connection.Connected` for that."
      )
    )
  ],
  faqs: [
    { question: "How do I find the session ID of a Power App?", answer: "Show Host.SessionID in a label, for example on an About screen, and ask users to quote it when they report a problem." },
    { question: "How can I tell if the app is running on a phone?", answer: "Host.OSType gives the operating system, but for layout it's better to use the screen size, such as App.Width, which works for every device." }
  ],
  relatedFunctions: ["signals", "app-object", "user", "trace-assert"],
  relatedGuides: ["power-apps-live-monitor-app-checker"],
  relatedErrors: [],
  relatedPatterns: [],
  relatedTools: [],
  sources: [fxRef("object-host", "Host object")]
};

export const signalsPage: FunctionPage = {
  slug: "signals",
  name: "Signals: Location, Connection, Compass and Acceleration, with Enable and Disable",
  category: device,
  title: "Location, Connection and other signals in Power Apps",
  description: "How the Power Apps Location, Connection, Compass and Acceleration signals give the device's GPS position, network state, heading and movement, and how Enable and Disable save battery.",
  keywords: ["Power Apps Location", "Power Apps GPS", "Connection.Connected", "Power Apps check internet", "Power Apps Compass", "Enable Disable Location"],
  published,
  updated: published,
  quickAnswer: "Signals are values that change by themselves. Location.Latitude and Location.Longitude give the device's position, Connection.Connected says whether it has a network (true doesn't guarantee the internet works) and Connection.Metered whether data costs money. Compass.Heading and Acceleration give direction and movement on phones. Formulas that use a signal recalculate as it changes, so use Disable(Location) to stop location updates and save battery.",
  syntax: `Location.Latitude   Location.Longitude   Location.Altitude
Connection.Connected   Connection.Metered   Connection.Sync
Compass.Heading
Acceleration.X   Acceleration.Y   Acceleration.Z
Enable( Location )   Disable( Location )`,
  arguments: [["`Signal`", "Required (Enable, Disable)", "The signal to turn on or off. Only `Location` is supported."]],
  returns: "Numbers, true/false or a record, depending on the signal. Enable and Disable return nothing.",
  usableIn: "Any formula",
  delegation: "Not relevant. Enable and Disable are behaviour functions.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`// Save where a photo was taken
Patch(Inspections, Defaults(Inspections), {
    Title: txtTitle.Text,
    Latitude: Location.Latitude,
    Longitude: Location.Longitude
})

// Offline-aware save
If(
    Connection.Connected,
    Patch(Orders, Defaults(Orders), varOrder),
    Collect(colPending, varOrder); SaveData(colPending, "pending")
)

// A banner that shows when offline: Visible
!Connection.Connected`)
    ),
    section(
      "details",
      "What each signal gives",
      table(
        ["Signal", "Values"],
        ["Location", "Latitude (-90 to 90), Longitude (-180 to 180), Altitude in metres. The user may be asked for permission the first time."],
        ["Connection", "Connected and Metered (true/false), and Sync for apps enabled for offline, such as `ConnectionSync.ConnectedPendingUpsync`."],
        ["Compass", "Heading in degrees, 0 to 360, where 0 is magnetic north."],
        ["Acceleration", "X, Y and Z in g. Zero in a browser while you build."],
        ["App", "`App.ActiveScreen`, the screen showing."]
      ),
      p("Location stops automatically when nothing on the screen uses it. The [map and address guide](/guides/power-apps-map-location-address-input) uses Location with the Map control.")
    ),
    section(
      "mistakes",
      "Common mistakes",
      ul(
        "**Taking Connected as internet access.** It means Wi-Fi or mobile data is on. Catch errors on saves anyway.",
        "**Reading Location in a label that never changes.** Every move recalculates it. Save the value once, in OnSelect, when you need it.",
        "**Testing Compass in a browser.** Compass and Acceleration return zero there. Test on a phone."
      )
    )
  ],
  faqs: [
    { question: "How do I get the user's GPS location in Power Apps?", answer: "Read Location.Latitude and Location.Longitude. The device may ask the user for permission the first time." },
    { question: "How do I check if the device is online?", answer: "Use Connection.Connected. It's true when Wi-Fi or mobile data is connected, though that doesn't guarantee the internet is reachable." },
    { question: "What do Enable and Disable do?", answer: "They turn the Location signal on or off, so you can stop location updates and save battery. They don't work with other signals." }
  ],
  relatedFunctions: ["savedata-loaddata", "patch", "host-object", "app-object"],
  relatedGuides: ["power-apps-map-location-address-input", "power-apps-offline-savedata-loaddata"],
  relatedErrors: [],
  relatedPatterns: ["power-apps-offline-savedata-loaddata"],
  relatedTools: [],
  sources: [fxRef("signals", "Acceleration, App, Compass, Connection, and Location signals"), fxRef("function-enable-disable", "Enable and Disable functions")]
};

export const readNfcFunction: FunctionPage = {
  slug: "readnfc",
  name: "ReadNFC",
  category: device,
  title: "ReadNFC in Power Apps: scan NFC tags on a phone",
  description: "How the Power Fx ReadNFC function scans an NFC tag in the Power Apps mobile app and returns its identifier and text or URL records, with an example for asset check-ins.",
  keywords: ["Power Apps ReadNFC", "Power Apps NFC tag", "Power Apps scan NFC", "NDEFRecords Power Apps", "Power Apps asset tag check in"],
  published,
  updated: published,
  quickAnswer: "ReadNFC() shows a prompt to hold a tag near the phone and returns a record with Identifier (the tag's ID, if it has one) and NDEFRecords, a table whose Text or URI column holds the tag's content. It only works in the Power Apps mobile app on iOS and Android, on phones with NFC switched on, and only in behaviour formulas. Check the values for blank before you use them.",
  syntax: `ReadNFC()`,
  arguments: [],
  returns: "A record with `Identifier` (text) and `NDEFRecords` (a table with `RTD`, `TNF`, `Text` and `URI`). Only Text and URI records are supported today.",
  usableIn: "Behaviour formulas only",
  delegation: "Not relevant.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`// Check in at an asset by its tag
With(
    ReadNFC(),
    If(
        IsBlank(Identifier),
        Notify("No tag read", NotificationType.Warning),
        Patch(CheckIns, Defaults(CheckIns), { TagId: Identifier, Time: Now() })
    )
)

// Collect every text or URL record on the tag
With(
    ReadNFC(),
    ForAll(NDEFRecords, Collect(colTagRecords, { Value: Coalesce(Text, URI) }))
)`)
    ),
    section(
      "limits",
      "Where it works",
      ul(
        "Only in the Power Apps mobile app on iOS and Android, not in a browser or Studio.",
        "The phone must support NFC and have it switched on.",
        "With formula-level error management on, unsupported devices return an error you can catch with IfError.",
        "A tag with no NDEF records still gives its Identifier, if it has one."
      ),
      p("For printed labels instead of tags, the barcode reader control is the alternative. The [barcode guide](/guides/power-apps-barcode-reader-scan-lookup) shows a scan-and-look-up screen.")
    ),
    section(
      "mistakes",
      "Common mistakes",
      ul(
        "**Using it in a property.** ReadNFC waits for a tag, so it only works in OnSelect and other behaviour formulas.",
        "**Not checking for blank.** Identifier, Text and URI can each be blank. Test before you save."
      )
    )
  ],
  faqs: [
    { question: "Can Power Apps read NFC tags?", answer: "Yes, with ReadNFC in the Power Apps mobile app on iOS or Android, on a phone with NFC switched on." },
    { question: "Does ReadNFC work in a browser?", answer: "No. It only works in the native Power Apps mobile app." }
  ],
  relatedFunctions: ["with", "patch", "isblank", "signals"],
  relatedGuides: ["power-apps-barcode-reader-scan-lookup"],
  relatedErrors: [],
  relatedPatterns: [],
  relatedTools: [],
  sources: [fxRef("function-readnfc", "ReadNFC function")]
};

export const copyFunction: FunctionPage = {
  slug: "copy",
  name: "Copy",
  category: device,
  title: "Copy function in Power Apps: copy text to the clipboard",
  description: "How the Power Fx Copy function puts text on the user's clipboard from a button, where it doesn't work (Teams, SharePoint, Power BI) and how to tell the user when it fails.",
  keywords: ["Power Apps Copy function", "Power Apps copy to clipboard", "Power Apps copy button", "Copy not working Teams"],
  published,
  updated: published,
  quickAnswer: "Copy(txtCode.Text) puts the text on the clipboard as plain text, so a button next to a field can copy it. It only works in behaviour formulas and depends on the host allowing clipboard access: apps embedded in Teams, SharePoint or Power BI don't support it. Wrap it in IfError to tell the user when the copy didn't work.",
  syntax: `Copy( Text )`,
  arguments: [["`Text`", "Required", "The text to copy. Any formula that gives text."]],
  returns: "Nothing you use. An error if the host doesn't allow it.",
  usableIn: "Behaviour formulas only",
  delegation: "Not relevant.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`// A copy button next to a reference number
IfError(
    Copy(lblReference.Text),
    Notify("Copy isn't available here. Select the text and copy it instead.", NotificationType.Warning),
    Notify("Copied", NotificationType.Success)
)

// Several fields as one piece of text
Copy($"{ThisItem.Name} ({ThisItem.Title}), {ThisItem.Email}")`)
    ),
    section(
      "mistakes",
      "Common mistakes",
      ul(
        "**Expecting it to work in Teams or SharePoint.** The host blocks the clipboard. Catch the error and give the user another way.",
        "**Copying a table.** Copy takes text. Use Concat to turn rows into text first."
      )
    )
  ],
  faqs: [
    { question: "How do I copy text to the clipboard in Power Apps?", answer: "Put Copy(YourText) in a button's OnSelect. It depends on the host allowing clipboard access, and apps embedded in Teams, SharePoint or Power BI don't." },
    { question: "Why doesn't Copy work in Teams?", answer: "The host controls clipboard access, and embedded hosts such as Teams don't allow it. Wrap Copy in IfError so you can tell the user." }
  ],
  relatedFunctions: ["iferror", "notify", "concat"],
  relatedGuides: ["power-apps-add-canvas-app-to-teams"],
  relatedErrors: [],
  relatedPatterns: [],
  relatedTools: [],
  sources: [fxRef("function-copy", "Copy function")]
};

export const downloadFunction: FunctionPage = {
  slug: "download",
  name: "Download",
  category: device,
  title: "Download function in Power Apps: download a file from a link",
  description: "How the Power Fx Download function downloads a file from a web address, what happens in a browser versus the mobile app, and why files that need a sign-in, such as SharePoint documents, may fail.",
  keywords: ["Power Apps Download", "Power Apps download file", "Power Apps download SharePoint file", "Download not working mobile"],
  published,
  updated: published,
  quickAnswer: "Download(\"https://...\") downloads the file at that address. In the mobile and Windows players the user chooses where to save it; in a browser, the browser decides, and PDFs and images usually open in a new tab. Power Apps can't sign in for the download, so a SharePoint file may work in a browser that's already signed in but fail in the mobile app.",
  syntax: `Download( Address )`,
  arguments: [["`Address`", "Required", "The web address of the file."]],
  returns: "On Windows only, the place the file was saved, as text. Otherwise nothing you use.",
  usableIn: "Behaviour formulas only",
  delegation: "Not relevant.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`// A public file
Download("https://go.microsoft.com/fwlink/?linkid=827480")

// A document link stored in a list
Download(ThisItem.'Link to item')`)
    ),
    section(
      "signin",
      "Files that need a sign-in",
      p("Download sends a plain request with no sign-in. In a browser that already has a SharePoint session it may work, but in Power Apps mobile it fails. For protected files, open them with [Launch](/functions/launch-param) so the browser or app handles sign-in, or use a flow that reads the file with its connector and returns it.")
    ),
    section(
      "mistakes",
      "Common mistakes",
      ul(
        "**Expecting a save prompt in the browser.** The browser's settings decide, and many file types simply open.",
        "**Nothing happens.** A pop-up blocker or a browser permission prompt may be stopping it."
      )
    )
  ],
  faqs: [
    { question: "How do I download a file in Power Apps?", answer: "Put Download(\"file address\") in a button's OnSelect. Browsers may open the file in a new tab instead of saving it." },
    { question: "Why does Download fail for SharePoint files on mobile?", answer: "Download can't sign in. Use Launch to open the file, or a flow that fetches it with the SharePoint connector." }
  ],
  relatedFunctions: ["launch-param", "copy", "pdf"],
  relatedGuides: [],
  relatedErrors: [],
  relatedPatterns: [],
  relatedTools: [],
  sources: [fxRef("function-download", "Download function")]
};

export const printFunction: FunctionPage = {
  slug: "print",
  name: "Print",
  category: device,
  title: "Print function in Power Apps: print the current screen",
  description: "How the Power Fx Print function opens the browser's print dialog for the current screen, how Screen.Printing hides buttons, which screen sizes fit A4 and Letter, and its limits.",
  keywords: ["Power Apps Print", "Power Apps print screen", "Screen.Printing", "Power Apps print A4", "Power Apps save as PDF"],
  published,
  updated: published,
  quickAnswer: "Print() opens the browser's print dialog for the screen the formula is on, where users print or save as PDF. While it prints, that screen's Printing property is true, so set a button's Visible to Not scrForm.Printing to hide it. For a page-sized layout, use a Portrait print screen or size the screen 794 by 1123 for A4 or 816 by 1056 for Letter. It prints one page and doesn't work on mobile or in SharePoint forms.",
  syntax: `Print()`,
  arguments: [],
  returns: "Nothing you use.",
  usableIn: "Behaviour formulas only",
  delegation: "Not relevant.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`// Print button: OnSelect
Print()

// The same button: Visible
Not scrRequest.Printing

// A form shows read-only while printing: DisplayMode
If(scrRequest.Printing, DisplayMode.View, DisplayMode.Edit)`)
    ),
    section(
      "sizes",
      "Screen sizes for a page",
      table(
        ["Paper", "Width", "Height"],
        ["A4 portrait", "794", "1123"],
        ["A4 landscape", "1123", "794"],
        ["Letter portrait", "816", "1056"],
        ["Letter landscape", "1056", "816"]
      ),
      p("Users may need to turn on Background graphics in the print dialog to see colours and images. The [Print guide](/guides/power-apps-print-function-print-screen) has a full print screen, and [PDF](/functions/pdf) makes a file instead of printing.")
    ),
    section(
      "mistakes",
      "Common mistakes",
      ul(
        "**Expecting several pages.** Print prints one page. For long content, make a PDF or a document with a flow.",
        "**Printing another screen.** Print only prints the screen the formula is on.",
        "**Using it on a phone or in a SharePoint form.** It isn't supported there."
      )
    )
  ],
  faqs: [
    { question: "How do I print a screen in Power Apps?", answer: "Add a button on the screen with OnSelect set to Print(). It opens the browser's print dialog for that screen." },
    { question: "How do I hide the print button when printing?", answer: "Set the button's Visible property to Not ScreenName.Printing." },
    { question: "Can Power Apps print several pages?", answer: "No, Print prints one page. Use the PDF function with ExpandContainers or a flow that builds a document for longer content." }
  ],
  relatedFunctions: ["pdf", "download"],
  relatedGuides: ["power-apps-print-function-print-screen"],
  relatedErrors: [],
  relatedPatterns: ["power-apps-pdf-function-generate-pdf-screen"],
  relatedTools: [],
  sources: [fxRef("function-print", "Print function")]
};

export const pdfFunction: FunctionPage = {
  slug: "pdf",
  name: "PDF",
  category: device,
  title: "PDF function in Power Apps: make a PDF of a screen or container",
  description: "How the experimental Power Fx PDF function turns a screen, container or gallery into a PDF file in the app, its Size, DPI, Margin, Orientation and ExpandContainers options, and its limits.",
  keywords: ["Power Apps PDF function", "Power Apps generate PDF", "Power Apps screen to PDF", "PDF ExpandContainers", "Power Apps PDF experimental"],
  published,
  updated: published,
  quickAnswer: "PDF(conReport) turns a screen, container or vertical gallery into a PDF file inside the app, which you can keep in a variable, show in a PDF viewer or send to a flow to email or save. Options include Size, DPI, Margin, Orientation and ExpandContainers, which shows all of a scrolling container or gallery. It's an experimental feature you switch on under Settings > Upcoming features > Experimental, so Microsoft doesn't recommend it for production.",
  syntax: `PDF( ScreenOrControl [, { Size, DPI, Margin, Orientation, ExpandContainers } ] )`,
  arguments: [
    ["`ScreenOrControl`", "Required", "A screen, container, horizontal or vertical container, or vertical gallery on the same screen as the formula."],
    ["`Size`", "Optional", "Paper size, such as `\"A3\"`. Letter in the US and Canada and A4 elsewhere by default."],
    ["`DPI`", "Optional", "Resolution. 96 by default."],
    ["`Margin`", "Optional", "Text such as `\"25mm\"`, in in, cm, mm, pt or px. Half an inch by default."],
    ["`Orientation`", "Optional", "Portrait (default) or landscape."],
    ["`ExpandContainers`", "Optional", "true to show all the content of scrolling containers, forms and galleries."]
  ],
  returns: "A PDF file (a blob) you can store in a variable.",
  usableIn: "Behaviour formulas only",
  delegation: "Not relevant.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`// Default settings
Set(varPdf, PDF(scrSummary))

// A3 container
Set(varPdf, PDF(conReport, { Size: "A3" }))

// Landscape, wider margins, everything in the gallery
Set(varPdf, PDF(scrSummary, { DPI: 72, Margin: "25mm", Orientation: "Landscape", ExpandContainers: true }))

// Send it to a flow that emails or saves it
SaveReport.Run({ file: { name: "report.pdf", contentBytes: varPdf } })`)
    ),
    section(
      "limits",
      "Limits",
      ul(
        "The PDF is made on the device, so very large PDFs can make the app crash, especially on phones.",
        "Only content on the screen where the formula runs can go in.",
        "Charts, Power BI tiles, maps and some code components aren't drawn. Nested galleries aren't supported.",
        "Some fonts lose bold, italic or non-Latin characters. Fillable PDFs aren't supported."
      ),
      p("The [PDF pattern](/patterns/power-apps-pdf-function-generate-pdf-screen) designs a print layout and sends the file to a flow, and the [form to PDF worked example](/guides/worked-example-power-apps-form-to-pdf) goes step by step.")
    ),
    section(
      "mistakes",
      "Common mistakes",
      ul(
        "**Forgetting the experimental switch.** The function isn't recognised until it's turned on in Settings.",
        "**Including buttons.** Put the content in a container and make the PDF from that.",
        "**Cut-off galleries.** Add `ExpandContainers: true` so scrolling content is shown in full."
      )
    )
  ],
  faqs: [
    { question: "How do I make a PDF in Power Apps?", answer: "Turn on the experimental PDF function, then call PDF(ScreenOrContainer) in a button's OnSelect and keep the result in a variable. Send it to a flow to email or save it." },
    { question: "Is the PDF function ready for production?", answer: "Microsoft marks it experimental, which means it can change and isn't recommended for production. For important documents, a flow that fills a Word template is more dependable." }
  ],
  relatedFunctions: ["print", "set", "download"],
  relatedGuides: ["worked-example-power-apps-form-to-pdf", "power-apps-print-function-print-screen"],
  relatedErrors: [],
  relatedPatterns: ["power-apps-pdf-function-generate-pdf-screen", "populate-word-template-convert-pdf-power-automate"],
  relatedTools: [],
  sources: [fxRef("function-pdf", "PDF function (experimental)")]
};

export const setFocusFunction: FunctionPage = {
  slug: "setfocus",
  name: "SetFocus",
  category: screens,
  title: "SetFocus in Power Apps: move the cursor to a control",
  description: "How the Power Fx SetFocus function puts the cursor in a text input or on a button, for faster data entry and clear validation, and which controls it can't reach.",
  keywords: ["Power Apps SetFocus", "Power Apps focus text input", "Power Apps set cursor", "SetFocus OnVisible", "SetFocus gallery form"],
  published,
  updated: published,
  quickAnswer: "SetFocus(txtName) moves the keyboard focus to a control, so the user can start typing straight away. Use it in a screen's OnVisible for the first field, after a validation check to jump to the field with the problem, or when a checkbox reveals new fields. It works with buttons, icons, images, labels and text inputs on the same screen, but not inside galleries, edit forms, containers or components.",
  syntax: `SetFocus( Control )`,
  arguments: [["`Control`", "Required", "The control to focus: a button, icon, image, label or text input on this screen."]],
  returns: "Nothing you use.",
  usableIn: "Behaviour formulas only",
  delegation: "Not relevant.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`// Screen OnVisible: start in the first field
SetFocus(txtName)

// Save button: jump to the first problem
If(
    IsBlank(txtName.Text), Notify("Name is required", NotificationType.Error); SetFocus(txtName),
    IsBlank(txtEmail.Text), Notify("Email is required", NotificationType.Error); SetFocus(txtEmail),
    Patch(Contacts, Defaults(Contacts), { Name: txtName.Text, Email: txtEmail.Text })
)

// Checkbox OnUncheck: go to the billing fields it just enabled
SetFocus(txtBillingName)`)
    ),
    section(
      "limits",
      "Where it works",
      ul(
        "Only buttons, icons, images, labels and text inputs.",
        "Not inside a gallery, edit form, container or component. Use a scrollable screen for long forms that need it.",
        "Only on the same screen as the formula.",
        "A disabled control can't take focus.",
        "On iOS the keyboard only opens if SetFocus followed a tap, such as OnSelect, not OnVisible."
      ),
      p("Good focus order also helps keyboard and screen reader users. The [accessible apps guide](/guides/power-apps-accessible-canvas-apps) covers TabIndex and focus borders.")
    )
  ],
  faqs: [
    { question: "How do I set focus on a text input when a screen opens?", answer: "Put SetFocus(TextInputName) in the screen's OnVisible property." },
    { question: "Can I use SetFocus in an edit form?", answer: "No. SetFocus doesn't reach controls inside edit forms, galleries, containers or components." }
  ],
  relatedFunctions: ["select", "reset", "notify", "navigate"],
  relatedGuides: ["power-apps-accessible-canvas-apps", "power-apps-form-validation"],
  relatedErrors: [],
  relatedPatterns: [],
  relatedTools: [],
  sources: [fxRef("function-setfocus", "SetFocus function")]
};

export const selectFunction: FunctionPage = {
  slug: "select",
  name: "Select",
  category: screens,
  title: "Select function in Power Apps: run another control's OnSelect",
  description: "How the Power Fx Select function runs another control's OnSelect as if the user tapped it, how galleries use Select(Parent), and how to select a gallery row from a formula.",
  keywords: ["Power Apps Select function", "Select(Parent)", "Power Apps run button from another button", "Power Apps select gallery item formula", "Select gallery row"],
  published,
  updated: published,
  quickAnswer: "Select(btnSave) runs btnSave's OnSelect as if the user had tapped it, so several controls can share one action. Inside a gallery, controls default to Select(Parent), which runs the gallery's OnSelect. Select(galItems, 2) selects row 2 of a gallery, and Select(galItems, 2, imgPhoto) taps a control in that row. Select queues the action: it runs after the current formula, not straight away.",
  syntax: `Select( Control )
Select( Gallery, Row [, ChildControl ] )`,
  arguments: [
    ["`Control`", "Required", "A control with an OnSelect property, on the same screen."],
    ["`Row`", "Optional", "For a gallery, the row (or column) number to select, from 1."],
    ["`ChildControl`", "Optional", "A control inside that row whose OnSelect should run."]
  ],
  returns: "Nothing you use.",
  usableIn: "Behaviour formulas only",
  delegation: "Not relevant.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`// An icon and a button that do the same thing
icoSave.OnSelect: Select(btnSave)

// Default for controls inside a gallery
Select(Parent)

// Select the first row when the screen opens
Select(galRequests, 1)`)
    ),
    section(
      "timing",
      "Select runs later",
      p("Select doesn't run the other OnSelect immediately or wait for it. It's queued and runs after the current formula finishes. Don't rely on a variable the other control sets being ready on the next line."),
      p("For logic you call from several places, a behaviour [user-defined function](/patterns/power-apps-user-defined-functions-reuse-logic) is clearer than Select.")
    ),
    section(
      "mistakes",
      "Common mistakes",
      ul(
        "**Selecting a control on another screen.** Select only works on the current screen.",
        "**Selecting itself.** A control can't select itself, directly or through other controls.",
        "**Using the result straight away.** The other OnSelect hasn't run yet."
      )
    )
  ],
  faqs: [
    { question: "How do I trigger a button from another button?", answer: "Use Select(ButtonName) in the other button's OnSelect. The target's OnSelect runs after the current formula." },
    { question: "What does Select(Parent) do in a gallery?", answer: "It passes a tap on a control inside the gallery to the gallery itself, so the gallery's OnSelect runs." }
  ],
  relatedFunctions: ["setfocus", "navigate", "set"],
  relatedGuides: [],
  relatedErrors: [],
  relatedPatterns: ["power-apps-user-defined-functions-reuse-logic"],
  relatedTools: [],
  sources: [fxRef("function-select", "Select function")]
};

export const confirmFunction: FunctionPage = {
  slug: "confirm",
  name: "Confirm",
  category: screens,
  title: "Confirm function in Power Apps: ask before deleting or saving",
  description: "How the Power Fx Confirm function shows a confirm and cancel dialog in canvas and model-driven apps, how to set the title, subtitle and button text, and what it returns when the user dismisses it.",
  keywords: ["Power Apps Confirm", "Power Apps confirmation dialog", "Power Apps are you sure delete", "Confirm function canvas app", "Power Apps popup yes no"],
  published,
  updated: published,
  quickAnswer: "If(Confirm(\"Delete this request?\"), Remove(Requests, ThisItem)) asks the user first and only deletes if they confirm. Confirm returns true for the confirm button and false for cancel; in a canvas app, closing the dialog another way, such as with Esc, returns blank. Set Title, Subtitle, ConfirmButton and CancelButton in a second argument. In canvas apps it's in preview and needs modern controls turned on to use the Fluent dialog.",
  syntax: `Confirm( Message [, { Title, Subtitle, ConfirmButton, CancelButton } ] )`,
  arguments: [
    ["`Message`", "Required", "The question to ask."],
    ["`Title`", "Optional", "A heading in larger text."],
    ["`Subtitle`", "Optional", "A line between the title and the message."],
    ["`ConfirmButton`", "Optional", "Text for the confirm button. \"Confirm\" in canvas apps and \"OK\" in model-driven apps by default."],
    ["`CancelButton`", "Optional", "Text for the cancel button. \"Cancel\" by default."]
  ],
  returns: "true if the user confirms, false if they cancel. Blank in a canvas app if they close the dialog without choosing.",
  usableIn: "Behaviour formulas only",
  delegation: "Not relevant.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`// Delete with a clear warning
If(
    Confirm(
        "Are you sure you want to delete this request?",
        { Title: "Delete request", Subtitle: "This can't be undone.", ConfirmButton: "Delete", CancelButton: "Keep" }
    ),
    Remove(Requests, galRequests.Selected);
    Notify("Request deleted", NotificationType.Success)
)

// Ask before submitting
If(Confirm("Submit for approval?"), SubmitForm(frmRequest))`)
    ),
    section(
      "notes",
      "Good to know",
      ul(
        "The dialog is modal: the user must answer before using the app again.",
        "There are always exactly two buttons. For more choices, build your own dialog with a container.",
        "Without modern controls switched on, a canvas app shows the browser's plain dialog instead of the Fluent one.",
        "Because dismissing gives blank, `If(Confirm(...), ...)` treats it like cancel, which is usually what you want."
      )
    )
  ],
  faqs: [
    { question: "How do I show an are-you-sure message before deleting in Power Apps?", answer: "Wrap the delete in If(Confirm(\"Delete this item?\"), Remove(Source, Item)). It only deletes if the user selects the confirm button." },
    { question: "Can I change the Confirm button text?", answer: "Yes. Pass a record with ConfirmButton and CancelButton, and optionally Title and Subtitle." },
    { question: "Can Confirm have three buttons?", answer: "No. It has a confirm and a cancel button only. Build a custom dialog for more options." }
  ],
  relatedFunctions: ["notify", "remove", "if", "submitform"],
  relatedGuides: ["power-apps-modern-controls-themes"],
  relatedErrors: [],
  relatedPatterns: [],
  relatedTools: [],
  sources: [fxRef("function-confirm", "Confirm function")]
};

export const requestHideFunction: FunctionPage = {
  slug: "requesthide",
  name: "RequestHide",
  category: screens,
  title: "RequestHide in Power Apps: close a customised SharePoint form",
  description: "How the Power Fx RequestHide function closes a SharePoint list form customised with Power Apps after a save, and why you don't need it for Cancel.",
  keywords: ["Power Apps RequestHide", "SharePoint form close after save", "SharePointIntegration OnSave", "customised SharePoint form Power Apps"],
  published,
  updated: published,
  quickAnswer: "RequestHide() closes a SharePoint list form that you've customised with Power Apps. It's already in the form's OnSuccess, so the form closes after a successful save. You don't need it for Cancel, because SharePoint closes the form itself. It does nothing outside a SharePoint form.",
  syntax: `RequestHide()`,
  arguments: [],
  returns: "Nothing you use.",
  usableIn: "Behaviour formulas only",
  delegation: "Not relevant.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`// SharePointForm1.OnSuccess (the default)
ResetForm(Self); RequestHide()

// SharePointIntegration.OnSave: save, and let OnSuccess close the form
SubmitForm(SharePointForm1)`)
    ),
    section(
      "notes",
      "Good to know",
      p("If the form doesn't close after saving, check that RequestHide is still in the form's OnSuccess and that the save succeeded: OnFailure runs instead when it doesn't. The [SharePoint form guide](/guides/power-apps-customize-sharepoint-list-form) covers the SharePointIntegration control.")
    )
  ],
  faqs: [
    { question: "How do I close a SharePoint Power Apps form after saving?", answer: "Keep RequestHide() in the form's OnSuccess property. It runs after a successful SubmitForm." },
    { question: "Do I need RequestHide for Cancel?", answer: "No. SharePoint closes the form when the user selects Cancel." }
  ],
  relatedFunctions: ["submitform", "reset"],
  relatedGuides: ["power-apps-customize-sharepoint-list-form"],
  relatedErrors: [],
  relatedPatterns: [],
  relatedTools: [],
  sources: [fxRef("function-requesthide", "RequestHide function"), canvasDoc("sharepoint-form-integration", "Understand SharePoint forms integration")]
};

export const colorsPage: FunctionPage = {
  slug: "colors",
  name: "Color, ColorValue, RGBA and ColorFade",
  category: screens,
  title: "Colours in Power Apps: Color, ColorValue, RGBA and ColorFade",
  description: "How to set colours in Power Apps with the Color enumeration, hex codes through ColorValue, RGBA with transparency, and ColorFade for hover and pressed shades.",
  keywords: ["Power Apps ColorValue", "Power Apps RGBA", "Power Apps hex colour", "Power Apps ColorFade", "Power Apps transparent colour", "Color.Red"],
  published,
  updated: published,
  quickAnswer: "Color.Red and the other CSS colour names give built-in colours. ColorValue(\"#0f766e\") turns a hex code or a CSS name into a colour; add two more hex digits for transparency, as in \"#0f766e80\". RGBA(15, 118, 110, 1) builds a colour from red, green and blue (0 to 255) and alpha (0 transparent to 1 solid). ColorFade(colour, -0.2) darkens by 20% and ColorFade(colour, 0.2) lightens.",
  syntax: `Color.ColorName
ColorValue( CSSColor )
RGBA( Red, Green, Blue, Alpha )
ColorFade( Color, FadeAmount )`,
  arguments: [
    ["`CSSColor`", "Required", "A CSS colour name such as `\"OliveDrab\"`, or a hex code `\"#rrggbb\"` or `\"#rrggbbaa\"`."],
    ["`Red`, `Green`, `Blue`", "Required", "0 to 255."],
    ["`Alpha`", "Required", "0 (transparent) to 1 (solid), or 0% to 100%."],
    ["`FadeAmount`", "Required", "-1 (black) to 1 (white). 0 leaves the colour as it is."]
  ],
  returns: "A colour.",
  usableIn: "Any formula",
  delegation: "Not relevant.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`Color.CornflowerBlue
ColorValue("#6495ed")          // the same colour
RGBA(100, 149, 237, 1)         // the same again
ColorValue("#6495ed80")        // 50% transparent
RGBA(0, 0, 0, 0.4)             // a dark overlay

// Hover and pressed shades of a brand colour
Button.HoverFill: ColorFade(Self.Fill, -0.15)
Button.PressedFill: ColorFade(Self.Fill, -0.3)

// Status colours
Switch(ThisItem.Status, "Late", Color.Red, "Done", Color.Green, Color.Gray)`)
    ),
    section(
      "theme",
      "Keep colours in one place",
      code(`// App.Formulas
BrandPrimary = ColorValue("#0f766e");
BrandText = ColorValue("#1f2937");
BrandHover = ColorFade(BrandPrimary, -0.15);`),
      p("Then set Fill to `BrandPrimary` everywhere. Modern controls also take a theme; see the [modern controls and themes guide](/guides/power-apps-modern-controls-themes). Check text contrast with the [accessible apps guide](/guides/power-apps-accessible-canvas-apps).")
    ),
    section(
      "mistakes",
      "Common mistakes",
      ul(
        "**Using a hex code without ColorValue.** `Fill: \"#0f766e\"` is text, not a colour.",
        "**Alpha over 1.** RGBA's alpha runs 0 to 1, not 0 to 255.",
        "**Expecting JPEGs to blend.** Transparency blends with PNGs but not with JPEG images."
      )
    )
  ],
  faqs: [
    { question: "How do I use a hex colour in Power Apps?", answer: "Wrap it in ColorValue: ColorValue(\"#0f766e\"). Add two digits for transparency, for example \"#0f766e80\" for 50%." },
    { question: "How do I make a transparent colour?", answer: "Use RGBA with an alpha below 1, such as RGBA(0, 0, 0, 0.4), or an 8-digit hex code with ColorValue." },
    { question: "How do I make a button darker on hover?", answer: "Set HoverFill to ColorFade(Self.Fill, -0.15), which darkens the button's fill by 15%." }
  ],
  relatedFunctions: ["switch", "if", "operators"],
  relatedGuides: ["power-apps-modern-controls-themes", "power-apps-accessible-canvas-apps"],
  relatedErrors: [],
  relatedPatterns: [],
  relatedTools: [],
  sources: [fxRef("function-colors", "Color enumeration and ColorFade, ColorValue, and RGBA functions")]
};

export const setPropertyFunction: FunctionPage = {
  slug: "setproperty",
  name: "SetProperty",
  category: "Performance and testing",
  title: "SetProperty in Power Apps Test Studio: fill in controls in a test",
  description: "How the Power Fx SetProperty function sets text inputs, dropdowns, toggles, date pickers and other controls in a Test Studio test, with the right property and value for each control.",
  keywords: ["Power Apps SetProperty", "Test Studio SetProperty", "Power Apps automated test", "SetProperty dropdown Selected", "Power Apps Test Studio"],
  published,
  updated: published,
  quickAnswer: "SetProperty(txtName.Text, \"Contoso\") fills in a control in a Test Studio test step as if the user had typed or chosen the value. Each control has its own property: Text for text inputs, Value for toggles, checkboxes, sliders and ratings, SelectedDate for date pickers, and Selected or SelectedItems for dropdowns, combo boxes and list boxes. It only works in Test Studio.",
  syntax: `SetProperty( Control.Property, Value )`,
  arguments: [
    ["`Control.Property`", "Required", "The control and property to set, listed below."],
    ["`Value`", "Required", "The value, of the property's type."]
  ],
  returns: "Nothing you use.",
  usableIn: "Only in some places",
  usableInDetail: "Test Studio test steps only",
  delegation: "Not relevant.",
  sections: [
    section(
      "table",
      "Control by control",
      table(
        ["Control", "Example"],
        ["Text input", "`SetProperty(TextInput1.Text, \"Sample\")`"],
        ["Rich text editor", "`SetProperty(RichTextEditor1.HtmlText, \"<p>Sample</p>\")`"],
        ["Toggle, checkbox", "`SetProperty(Toggle1.Value, false)`"],
        ["Slider, rating", "`SetProperty(Slider1.Value, 10)`"],
        ["Date picker", "`SetProperty(DatePicker1.SelectedDate, Date(2026, 3, 10))`"],
        ["Radio", "`SetProperty(Radio1.Selected, \"Yes\")`"],
        ["Dropdown", "`SetProperty(Dropdown1.Selected, { Value: \"High\" })`"],
        ["Combo box, list box", "`SetProperty(ComboBox1.SelectedItems, Table({ Value: \"A\" }, { Value: \"B\" }))`"]
      )
    ),
    section(
      "test",
      "A test case",
      code(`// Steps in Test Studio
SetProperty(txtTitle.Text, "Test request");
SetProperty(ddPriority.Selected, { Value: "High" });
Select(btnSubmit);
Assert(lblStatus.Text = "Submitted", "Status should be Submitted")`),
      p("[Trace and Assert](/functions/trace-assert) record and check the results, and the [Test Studio pattern](/patterns/canvas-app-automated-tests-test-studio) builds a full suite.")
    )
  ],
  faqs: [
    { question: "How do I fill in a text box in a Test Studio test?", answer: "Use SetProperty(TextInputName.Text, \"value\") as a test step." },
    { question: "Can I use SetProperty in my app?", answer: "No. It only works in Test Studio. In an app, change a control's value through its Default property and Reset." }
  ],
  relatedFunctions: ["trace-assert", "select", "reset"],
  relatedGuides: [],
  relatedErrors: [],
  relatedPatterns: ["canvas-app-automated-tests-test-studio"],
  relatedTools: [],
  sources: [fxRef("function-setproperty", "SetProperty function"), canvasDoc("test-studio", "Working with Test Studio")]
};

export const aiFunctions: FunctionPage = {
  slug: "ai-functions",
  name: "AI functions: AIClassify, AISentiment, AISummarize, AITranslate and more",
  category: "Text",
  title: "AI functions in Power Apps: summarise, classify, translate and reply",
  description: "How the Power Fx AI functions (AIClassify, AIExtract, AIReply, AISentiment, AISummarize, AISummarizeRecord and AITranslate) work, and the different way you call them in canvas apps through the Environment data source.",
  keywords: ["Power Apps AISummarize", "Power Apps AIClassify", "Power Apps AISentiment", "Power Apps AITranslate", "Environment.AISummarize", "Power Fx AI functions"],
  published,
  updated: published,
  quickAnswer: "The AI functions use prebuilt AI Builder prompts: AIClassify sorts text into your categories, AISentiment says Positive, Neutral or Negative, AISummarize shortens text, AITranslate translates, AIReply drafts a reply, AIExtract pulls out things like names, and AISummarizeRecord summarises a Dataverse row. In canvas apps, add the Environment data source and call them with a record: Set(varSum, Environment.AISummarize({ Text: txtNotes.Text }).SummarizedText). They need AI Builder capacity.",
  syntax: `// Canvas apps
Environment.AIClassify( { Text, Categories } ).Classification
Environment.AIExtract( { Text, Entity } ).ExtractedData
Environment.AIReply( { Text } ).PreparedResponse
Environment.AISentiment( { Text } ).AnalyzedSentiment
Environment.AISummarize( { Text } ).SummarizedText
Environment.AISummarizeRecord( Record ).SummarizedText
Environment.AITranslate( { Text, TargetLanguage } ).TranslatedText

// Other Power Fx hosts
AIClassify( Text, Categories )   AISummarize( Text )   AITranslate( Text, Language )`,
  arguments: [
    ["`Text`", "Required", "The text to work on."],
    ["`Categories`", "Required (AIClassify)", "A one-column table of category names, such as `[\"Billing\", \"How to\"]`."],
    ["`Entity`", "Required (AIExtract)", "What to extract, such as `\"Phone number\"`."],
    ["`TargetLanguage`", "Required (AITranslate)", "A language tag such as `\"fr\"`. The source language is detected."]
  ],
  returns: "In canvas apps, a record with one column, named in the syntax. Elsewhere, the value itself.",
  usableIn: "Behaviour formulas only",
  delegation: "Not relevant. Each call sends text to the AI service.",
  sections: [
    section(
      "examples",
      "Examples (canvas apps)",
      code(`// Summarise notes
Set(varSummary, Environment.AISummarize({ Text: txtNotes.Text }).SummarizedText)

// Route a request
Set(
    varCategory,
    Environment.AIClassify({ Text: txtIssue.Text, Categories: ["Problem", "Billing", "How to", "Licensing"] }).Classification
)

// Translate into the user's language
Set(varFr, Environment.AITranslate({ Text: txtReply.Text, TargetLanguage: Left(Language(), 2) }).TranslatedText)

// Sentiment of a review
Set(varMood, Environment.AISentiment({ Text: ThisItem.Review }).AnalyzedSentiment)`)
    ),
    section(
      "canvas",
      "Using them in canvas apps",
      p("Add the Environment data source from the Data pane. Call each function as `Environment.` plus its name, pass one record whose column names match the arguments, and read the single column of the result, such as `.SummarizedText`. Because they're behaviour functions in canvas apps, keep the result in a variable with Set. Microsoft plans to add the shorter signatures other hosts use, without breaking this form."),
      note("Microsoft says AIExtract is still in development and might not work properly yet.")
    ),
    section(
      "mistakes",
      "Common mistakes",
      ul(
        "**Calling them in a label's Text.** They're behaviour functions in canvas apps. Set a variable in OnSelect.",
        "**Passing plain arguments in a canvas app.** Canvas apps need one record with named columns, such as `{ Text: ... }`.",
        "**Forgetting the cost.** Each call uses AI Builder capacity. Don't call them on every keystroke or for every row of a gallery.",
        "**Trusting the output blindly.** AI text can be wrong. Let users review summaries and replies before they're saved or sent."
      )
    )
  ],
  faqs: [
    { question: "How do I use AISummarize in a canvas app?", answer: "Add the Environment data source, then in a behaviour formula call Set(varSummary, Environment.AISummarize({ Text: YourText }).SummarizedText)." },
    { question: "Do the Power Apps AI functions cost extra?", answer: "They use AI Builder prebuilt prompts, which consume AI Builder capacity. Check your environment's licensing and capacity." },
    { question: "Which languages can AITranslate translate?", answer: "It detects the source language and translates into the language tag you give, using the languages Azure AI Translator supports." }
  ],
  relatedFunctions: ["language", "set", "lower-upper-proper"],
  relatedGuides: ["copilot-studio-ai-builder-prompts-reusable", "power-automate-ai-builder-invoices-receipts-text"],
  relatedErrors: [],
  relatedPatterns: [],
  relatedTools: [],
  sources: [fxRef("function-ai", "AI functions"), learnDoc("ai-builder/prebuilt-prompts", "Prebuilt prompts in AI Builder")]
};

export const appDeviceFunctions: FunctionPage[] = [
  launchParamFunction,
  exitFunction,
  userFunction,
  languageFunction,
  appObjectPage,
  hostObjectPage,
  signalsPage,
  readNfcFunction,
  copyFunction,
  downloadFunction,
  printFunction,
  pdfFunction,
  setFocusFunction,
  selectFunction,
  confirmFunction,
  requestHideFunction,
  colorsPage,
  setPropertyFunction,
  aiFunctions
];
