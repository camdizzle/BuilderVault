import { code, learnDoc, note, ol, p, table, ul } from "../guides/types";
import type { ErrorPage } from "./types";

// Checked on 2026-12-25. Error text and Microsoft's fixes come from two support articles in SupportArticles-docs:
// - "Troubleshooting startup or sign-in issues for Power Apps" (support/power-platform/power-apps/sign-in/
//   troubleshooting-startup-issues.md, ms.date 03/12/2026): thirdPartyCookiesBlocked, "Sign in required" with
//   AADSTS50058, the resolution steps, browser cookie settings, iOS Allow Cross-Website Tracking, Firefox exceptions and
//   the Third-party Storage Partitioning flag.
// - "Common issues and resolutions for Power Apps" (support/power-platform/power-apps/create-and-use-apps/
//   common-issues-and-resolutions.md, ms.date 02/26/2026): "You don't have the correct permissions to use a connection"
//   and the Power Apps for Windows Conditional Access message.
// Also checked: "Overview of connectors for canvas apps" (connections-list, section "Shared connections and secure
// implicit connections": January 2024 change, connection proxy, Settings > search "Secure", consent dialog wording),
// "Share canvas app resources" (implicit sharing of SQL Server with SQL or Windows authentication) and "Share a canvas app". None of these four messages had a page on this site yet (grep of lib/errors on 2026-12-25).

const app = { product: "Power Apps" as const, published: "2026-12-25", updated: "2026-12-25" };

const startupDoc = learnDoc("troubleshoot/power-platform/power-apps/sign-in/troubleshooting-startup-issues", "Troubleshooting startup or sign-in issues for Power Apps");
const commonDoc = learnDoc("troubleshoot/power-platform/power-apps/create-and-use-apps/common-issues-and-resolutions", "Common issues and resolutions for Power Apps");
const connectorsDoc = learnDoc("power-apps/maker/canvas-apps/connections-list", "Overview of connectors for canvas apps");
const resourcesDoc = learnDoc("power-apps/maker/canvas-apps/share-app-resources", "Share canvas app resources");
const shareDoc = learnDoc("power-apps/maker/canvas-apps/share-app", "Share a canvas app with your organization");
const browsersDoc = learnDoc("power-apps/limits-and-config#supported-browsers-for-running-power-apps", "Supported browsers for running Power Apps");
const windowsDoc = learnDoc("power-apps/mobile/windows-app-install", "Power Apps for Windows");

const cantOpenGuide = { href: "/guides/power-apps-users-cant-open-app", label: "Why can't users open my Power App?" };
const webPartGuide = { href: "/guides/power-apps-embed-canvas-app-sharepoint-page", label: "Embed a canvas app on a SharePoint page" };
const shareGuide = { href: "/guides/share-power-apps-canvas-app", label: "Share a canvas app" };

const cookieSites = `https://create.powerapps.com
https://*.create.powerapps.com
https://make.*.powerapps.com
https://make.powerapps.com
https://login.microsoftonline.com
https://apps.*.powerapps.com
https://apps.powerapps.com`;

const browserFixSteps = [
  "Allow third-party cookies and site data for Power Apps (browser steps below).",
  "Clear the browser's cache and cookies, then try again.",
  "Try another supported browser.",
  "Check that the network connection is stable.",
  "If the page shows a Microsoft Entra error code, ask your IT team: those errors are about sign-in and authorisation, and the page usually has details that help them.",
  "If you use several Microsoft Entra accounts on one device, or the app is embedded in another site or in a model-driven form, check that the browser's **Third-party Storage Partitioning** flag is disabled."
];

const thirdPartyCookiesBlocked: ErrorPage = {
  ...app,
  slug: "thirdpartycookiesblocked-power-apps-something-went-wrong",
  message: "Hmmm... Something went wrong. thirdPartyCookiesBlocked Please enable third party-cookies and site data in your browser settings. If you are using Chrome's Incognito mode, you can uncheck the 'Block third-party cookies' option on the Incognito landing page.",
  title: "Fix \"thirdPartyCookiesBlocked\" when opening a Power App",
  shortTitle: "thirdPartyCookiesBlocked",
  description: "Why Power Apps shows \"Hmmm... Something went wrong. thirdPartyCookiesBlocked\", or keeps asking you to sign in to an app embedded in SharePoint or Teams, and how to allow the cookies and site data it needs in Edge, Chrome, Safari, Firefox and on iOS.",
  keywords: [
    "thirdPartyCookiesBlocked Power Apps",
    "Hmmm... Something went wrong Power Apps",
    "Please enable third party-cookies and site data",
    "Power Apps keeps asking me to sign in SharePoint",
    "Power Apps web part sign in every time",
    "UserInterventionNeeded_StorageBlocked"
  ],
  quickAnswer: "Your browser is blocking the third-party cookies or local storage that Power Apps uses to remember who you are. Allow cookies for [*.]powerapps.com in the browser's cookie settings, or turn off Block third-party cookies, then close and reopen the browser. On iOS, turn on Allow Cross-Website Tracking for the Power Apps app or for Edge. In Firefox, add the SharePoint site that embeds the app to the Enhanced Tracking Protection exceptions.",
  variants: ["Please enable third party-cookies and site data in your browser settings."],
  meaning: [
    p("Power Apps keeps some data in the browser, such as your identity and preferences. When an app runs inside another site, such as a SharePoint page or Teams, those cookies belong to a different site from the page you're on, so the browser treats them as third-party. If it blocks them, Power Apps can't keep you signed in."),
    p("Microsoft lists two ways this shows up: this error page, and being asked to sign in every time an app embedded in SharePoint or Teams opens, with the app stopping until you do. The same article lists these related codes, which the same fixes cover:"),
    code(`UserInterventionNeeded_CookiesBlocked
UserInterventionNeeded_StorageBlocked
UserInterventionNeeded_StorageLost`, "Related codes")
  ],
  causes: [
    ol(
      "**Block third-party cookies** is turned on in the browser.",
      "**A site rule blocks or clears cookies** for one of the Power Apps or sign-in addresses, under the browser's Block or Clear on exit lists.",
      "**Private browsing**, such as Chrome Incognito, which blocks third-party cookies by default.",
      "**Firefox Enhanced Tracking Protection** blocks cookies for an app embedded in SharePoint.",
      "**On iOS**, Allow Cross-Website Tracking is off for the Power Apps app or the browser.",
      "**Stale cached data** in the browser."
    )
  ],
  fixes: [
    p("Microsoft's resolution, in order:"),
    ol(...browserFixSteps),
    p("**Microsoft Edge.** Open **Settings** > **Cookies and site permissions** > **Cookies and data stored**. Either turn off **Block third-party cookies**, or keep it on and select **Add** under **Allow** to add `[*.]powerapps.com`. Remove any of these sites from the **Block** and **Clear on exit** lists:"),
    code(cookieSites, "Sites to remove from Block and Clear on exit"),
    p("**Google Chrome.** Open **Settings** > **Privacy and security**. Make sure third-party cookies aren't blocked, or under **Sites that can always use cookies** add `[*.]powerapps.com` and select **Including third-party cookies on this site**. Remove the sites above from any always-clear list."),
    p("**Safari on a Mac.** In **Safari** > **Preferences** > **Privacy**, clear **Block all cookies** and **Prevent cross-site tracking**."),
    p("**iPhone and iPad.** Open the iOS **Settings** app, scroll to **Power Apps** (or **Edge** if you use it) and turn on **Allow Cross-Website Tracking**. The Power Apps mobile app follows these iOS settings, not the browser's."),
    p("**Firefox.** Open **Settings** > **Privacy & security**, find **Enhanced Tracking Protection** and select **Manage Exceptions**. Add the address of the site where the app is embedded, such as your SharePoint site."),
    note("Most browsers apply the change straight away, but you may need to close every browser window and reopen it.")
  ],
  prevention: [
    ul(
      "Ask your IT team to allow cookies for `[*.]powerapps.com` in the managed browser policy, so users don't have to change settings.",
      "When you embed an app in SharePoint or a website, test it in each browser your users have, including Firefox and Safari.",
      "Tell users of embedded apps not to open them in private windows."
    )
  ],
  faqs: [
    { question: "What does thirdPartyCookiesBlocked mean in Power Apps?", answer: "The browser blocked the third-party cookies or site data that Power Apps uses to keep you signed in. Allow cookies for [*.]powerapps.com or turn off Block third-party cookies, then reopen the browser." },
    { question: "Why does my Power App in SharePoint keep asking me to sign in?", answer: "The browser is blocking Power Apps cookies inside the SharePoint page. Allow third-party cookies for Power Apps, or in Firefox add the SharePoint site to the Enhanced Tracking Protection exceptions." },
    { question: "How do I fix it on an iPhone?", answer: "In the iOS Settings app, open Power Apps, or Edge if you use it, and turn on Allow Cross-Website Tracking." },
    { question: "Does it happen in Incognito or InPrivate windows?", answer: "Often, because private windows block third-party cookies by default. The error text says you can uncheck Block third-party cookies on Chrome's Incognito landing page." }
  ],
  relatedTools: ["error-message-finder"],
  relatedPatterns: [],
  relatedLinks: [webPartGuide, cantOpenGuide],
  relatedErrors: ["power-apps-requires-cookies-to-be-enabled", "aadsts50058-sign-in-required-power-apps", "blocked-a-frame-with-origin-power-apps"],
  sources: [startupDoc, browsersDoc]
};

const aadsts50058: ErrorPage = {
  ...app,
  slug: "aadsts50058-sign-in-required-power-apps",
  message: "AADSTS50058: A silent sign-in request was sent but no user is signed in. The cookies used to represent the user's session were not sent in the request to Microsoft Entra ID.",
  title: "Fix \"Sign in required\" and AADSTS50058 in Power Apps",
  shortTitle: "AADSTS50058: Sign in required",
  description: "Why Power Apps shows \"Sign in required. Please select sign in to continue\" with AADSTS50058, often in InPrivate or Incognito windows, and how to fix it by allowing cookies for Power Apps and Microsoft sign-in.",
  keywords: [
    "AADSTS50058 Power Apps",
    "Sign in required Please select sign in to continue",
    "A silent sign-in request was sent but no user is signed in",
    "Power Apps sign in required InPrivate",
    "Power Apps sign in loop",
    "Power Apps keeps asking to sign in"
  ],
  quickAnswer: "Power Apps tried to sign you in silently, but the browser didn't send your Microsoft Entra session cookies, so it couldn't tell who you are. It happens most in InPrivate and Incognito windows, which block third-party cookies. Select Sign in to continue. To stop it coming back, allow cookies for Power Apps and login.microsoftonline.com, clear the browser cache, or use a normal window or another supported browser.",
  variants: [
    "Sign in required. Please select sign in to continue.",
    "A silent sign-in request was sent but no user is signed in."
  ],
  meaning: [
    p("Microsoft lists this full message among Power Apps startup and sign-in errors:"),
    code(`Sign in required
Please select sign in to continue.

AADSTS50058: A silent sign-in request was sent but no user is signed in. The cookies used to represent the user's session were not sent in the request to Microsoft Entra ID. This can happen if the user is using Internet Explorer or Edge, and the web app sending the silent sign-in request is in different IE security zone than the Microsoft Entra endpoint (login.microsoftonline.com).`, "Full message"),
    p("Power Apps signs you in in the background using your existing Microsoft Entra session. That session lives in cookies for the sign-in site. If the browser doesn't send them, the silent sign-in fails and you're asked to sign in by hand. Microsoft notes it's especially common in InPrivate or Incognito mode.")
  ],
  causes: [
    ol(
      "**A private window** (InPrivate or Incognito), where third-party cookies are blocked.",
      "**Cookies blocked or cleared** for `login.microsoftonline.com` or the Power Apps sites, by a browser setting or a site rule.",
      "**Stale cache or cookies** from an earlier session.",
      "**Several Microsoft Entra accounts** in one browser, or an app embedded in another site, where storage partitioning separates the cookies.",
      "**Older Internet Explorer zone settings**, as the message says, where Power Apps and the sign-in site were in different security zones."
    )
  ],
  fixes: [
    p("Select **Sign in** first: it usually lets you in for this session. Then fix the cause with Microsoft's steps:"),
    ol(...browserFixSteps),
    table(
      ["Browser", "Where to allow cookies"],
      ["Microsoft Edge", "**Settings** > **Cookies and site permissions** > **Cookies and data stored**. Add `[*.]powerapps.com` under **Allow**, and remove `login.microsoftonline.com` and the Power Apps sites from **Block** and **Clear on exit**"],
      ["Google Chrome", "**Settings** > **Privacy and security**. Add `[*.]powerapps.com` to **Sites that can always use cookies**, including third-party cookies"],
      ["Safari", "**Safari** > **Preferences** > **Privacy**. Clear **Block all cookies** and **Prevent cross-site tracking**"],
      ["iOS apps", "iOS **Settings** > **Power Apps** or **Edge** > turn on **Allow Cross-Website Tracking**"]
    ),
    p("To check the storage partitioning flag, type one of these into the address bar:"),
    code(`edge://flags/#third-party-storage-partitioning
chrome://flags/#third-party-storage-partitioning`, "Edge, then Chrome")
  ],
  prevention: [
    ul(
      "Run apps in a normal browser window rather than InPrivate or Incognito.",
      "Use separate browser profiles for different work accounts, instead of signing in to several in one window.",
      "Ask IT to allow cookies for Power Apps and Microsoft sign-in in the managed browser policy."
    )
  ],
  faqs: [
    { question: "What does AADSTS50058 mean in Power Apps?", answer: "A silent sign-in was attempted, but the browser didn't send the cookies that hold your Microsoft Entra session, so no signed-in user was found. Select Sign in, and allow cookies for Power Apps and login.microsoftonline.com." },
    { question: "Why do I get Sign in required in InPrivate mode?", answer: "Private windows block third-party cookies, so Power Apps can't sign you in silently. Sign in manually, use a normal window, or allow cookies for Power Apps." },
    { question: "Is AADSTS50058 a problem with my account?", answer: "Usually not. It's about cookies not reaching Microsoft Entra ID. If other Entra error codes appear, your IT team may need to look at them." }
  ],
  relatedTools: ["error-message-finder"],
  relatedPatterns: [],
  relatedLinks: [cantOpenGuide, webPartGuide],
  relatedErrors: ["thirdpartycookiesblocked-power-apps-something-went-wrong", "power-apps-requires-cookies-to-be-enabled", "aadsts50076-multi-factor-authentication-power-automate"],
  sources: [startupDoc, browsersDoc]
};

const connectionPermissions: ErrorPage = {
  ...app,
  slug: "you-dont-have-correct-permissions-to-use-a-connection-power-apps",
  message: "You don't have the correct permissions to use a connection.",
  title: "Fix \"You don't have the correct permissions to use a connection\" in Power Apps",
  shortTitle: "Correct permissions to use a connection",
  description: "Why users of a shared canvas app see \"You don't have the correct permissions to use a connection\", how implicitly shared connections cause it, and how converting them to secure implicit connections and republishing fixes it.",
  keywords: [
    "You don't have the correct permissions to use a connection",
    "Power Apps connection permission error",
    "secure implicit connection Power Apps",
    "implicitly shared connection SQL Server Power Apps",
    "Power Apps shared connection error users"
  ],
  quickAnswer: "The app uses a connection that's shared with users implicitly, such as SQL Server with SQL or Windows authentication, and the user can't use it. If the app already uses secure implicit connections, republishing it usually resolves it. If it's an older app, open Settings in Power Apps Studio, search for Secure, turn on secure implicit connections, then save and publish. Microsoft doesn't recommend sharing the connection itself.",
  variants: ["You do not have correct permissions to use this connection"],
  meaning: [
    p("Many connections need each user to create their own, such as Dataverse, OneDrive for Business and SQL Server with Microsoft Entra authentication. Others, such as SQL Server with SQL or Windows authentication, are implicitly shared: when you share the app and confirm the warning, the connection is shared along with it, and users run the app on your connection."),
    p("Microsoft changed how these connections work. After January 2024, newly created shared connections are **secure implicit connections**: the connection is no longer shared with users, and the published app talks to a connection proxy that only works for that app and only allows the actions the app uses on each data source (get, put or patch, delete). To secure an existing app, Microsoft says to republish it, turning on the feature switch first if it is off."),
    p("When a user can't use the connection, they see this message, or the Learn wording **You do not have correct permissions to use this connection** in the consent dialog.")
  ],
  causes: [
    table(
      ["Situation", "Why it fails", "Microsoft's fix"],
      ["The app shares an implicit connection that isn't a secure implicit connection", "The user hasn't been given permission to that connection", "Convert the connection to a secure implicit connection. Sharing the connection with the user also works but isn't recommended"],
      ["The app already uses a secure implicit connection", "The published app and its connection are out of step", "Republish the app"]
    )
  ],
  fixes: [
    p("**If the app is already published with secure implicit connections**, open it in Power Apps Studio, save and **Publish** again, then ask the user to close and reopen the app."),
    p("**If it's an older app that still shares the connection**, turn on secure implicit connections:"),
    ol(
      "Open the app in Power Apps Studio.",
      "On the command bar, select **Settings** and search for **Secure**.",
      "Turn on the feature switch for secure implicit connections.",
      "Save and publish the app, then ask users to open it again."
    ),
    p("To see which connections are implicitly shared, open **Data** > **Connections** in Power Apps and select a connection. If **Share** appears on the command bar or under **...**, it's one that is shared along with the app."),
    p("Sharing the connection itself with each user makes the message go away, but Microsoft says this approach isn't recommended and that makers should convert all connections to secure implicit connections."),
    note("Microsoft also notes that whoever shares or publishes the app needs sharing permission on every connection it uses. If a co-owner republishes, make sure they have it.")
  ],
  prevention: [
    ul(
      "Prefer connectors that sign each user in with their own account, such as SQL Server with Microsoft Entra authentication, when the database supports it.",
      "Republish older apps after converting connections, and test with a user account that isn't the maker's.",
      "Don't share connections with users directly."
    )
  ],
  faqs: [
    { question: "What causes You don't have the correct permissions to use a connection?", answer: "The app uses a connection shared with users implicitly, such as SQL Server with SQL authentication, and the user isn't allowed to use it. Convert it to a secure implicit connection, or republish if it already is one." },
    { question: "Should I share the connection with the user?", answer: "It works, but Microsoft doesn't recommend it. Convert the connection to a secure implicit connection instead." },
    { question: "Why does the app work for me but not for others?", answer: "You own the connection, so you always have permission to it. Test with a separate user account after republishing." }
  ],
  relatedTools: ["error-message-finder"],
  relatedPatterns: [],
  relatedLinks: [cantOpenGuide, shareGuide, { href: "/guides/power-apps-sql-server-stored-procedures-power-fx", label: "SQL stored procedures in Power Fx" }],
  relatedErrors: ["you-dont-have-permission-to-view-this-data", "permission-denied-due-to-missing-connection-acl", "app-not-compliant-data-loss-prevention-policies"],
  sources: [commonDoc, connectorsDoc, resourcesDoc, shareDoc]
};

const windowsCompliance: ErrorPage = {
  ...app,
  slug: "application-contains-sensitive-information-power-apps-windows-compliant-device",
  message: "The application contains sensitive information and can only be accessed from devices or client applications that meet your enterprise management compliance policy.",
  title: "Fix \"The application contains sensitive information\" in Power Apps for Windows",
  shortTitle: "Sensitive information, compliant device (Windows)",
  description: "Why Power Apps for Windows won't sign in when a Microsoft Entra Conditional Access policy requires a compliant device, and the workaround Microsoft gives: run the apps in a browser.",
  keywords: [
    "The application contains sensitive information and can only be accessed from devices",
    "Power Apps for Windows Conditional Access",
    "Require device to be marked as compliant Power Apps",
    "Power Apps Windows app sign-in error",
    "enterprise management compliance policy Power Apps"
  ],
  quickAnswer: "A Microsoft Entra Conditional Access policy set to Require device to be marked as compliant applies to Power Apps, and Microsoft says that policy doesn't work in Power Apps for Windows. Users get this sign-in error and can't reach their apps, even on a compliant PC. The workaround Microsoft gives is to open the apps in a browser, for example at apps.powerapps.com.",
  variants: [],
  meaning: [
    p("Conditional Access lets an organisation decide which devices can sign in to which apps. One common rule is **Require device to be marked as compliant**, which only lets in devices that Intune or another management tool reports as meeting company policy."),
    p("Microsoft documents that this rule doesn't work in Power Apps for Windows, the Microsoft Store app. Users see this message at sign-in and can't access their apps.")
  ],
  causes: [
    ul(
      "A Conditional Access policy that covers Power Apps uses the grant control **Require device to be marked as compliant**.",
      "The user signs in through **Power Apps for Windows** rather than a browser."
    )
  ],
  fixes: [
    ol(
      "Open the app in a supported browser instead: go to `apps.powerapps.com`, or use the app's web link from its **Details** page in Power Apps.",
      "Pin the browser tab or add it to favourites so users can find their apps quickly."
    ),
    note("Don't weaken the Conditional Access policy to make the Windows app work. The browser workaround keeps the compliance check in place.")
  ],
  prevention: [
    ul(
      "If your tenant requires compliant devices, tell users to run Power Apps in the browser on Windows.",
      "Share the app's web link rather than suggesting the Windows app."
    )
  ],
  faqs: [
    { question: "Why can't I sign in to Power Apps for Windows?", answer: "If your organisation's Conditional Access policy requires a device marked as compliant, Microsoft says it doesn't work in Power Apps for Windows, and you get this message. Open the app in a browser instead." },
    { question: "My PC is compliant. Why do I still get the error?", answer: "The problem is the Windows app, not the device. Microsoft lists it as a known issue and recommends using a browser." },
    { question: "Does this affect Power Apps in a browser?", answer: "No. Microsoft's workaround for this issue is to use a browser, where the compliance check works." }
  ],
  relatedTools: ["error-message-finder"],
  relatedPatterns: [],
  relatedLinks: [cantOpenGuide],
  relatedErrors: ["access-blocked-by-conditional-access-policies-power-automate", "aadsts50058-sign-in-required-power-apps"],
  sources: [commonDoc, windowsDoc]
};

export const canvasErrorsTwo: ErrorPage[] = [thirdPartyCookiesBlocked, aadsts50058, connectionPermissions, windowsCompliance];
