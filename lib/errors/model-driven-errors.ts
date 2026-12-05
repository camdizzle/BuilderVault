import { code, learnDoc, note, ol, p, ul } from "../guides/types";
import type { ErrorPage } from "./types";

// Checked on 2026-12-05. Form messages and fixes are from Microsoft's "Troubleshoot form issues in model-driven apps"
// (powerapps-docs, developer/model-driven-apps/troubleshoot-forms.md, dated 2025-10-10). The command bar error is from
// the support article "A button on the command bar isn't working correctly". The browser errors are from the support
// articles "Blocked a frame with origin error using Unified Interface apps" and "Third-party cookies or pop-up blocker
// errors when accessing Unified Interface apps". The Portal Management app cause is from "Troubleshoot common Portal
// Management app issues".

const app = { product: "Power Apps" as const, published: "2026-12-05", updated: "2026-12-05" };

const formsDoc = learnDoc("power-apps/developer/model-driven-apps/troubleshoot-forms", "Troubleshoot form issues in model-driven apps");
const monitorDoc = learnDoc("power-apps/maker/model-driven-apps/monitor-form-checker", "Use Monitor to troubleshoot model-driven app form behavior");
const ribbonButtonDoc = learnDoc("troubleshoot/power-platform/power-apps/create-and-use-apps/ribbon-issues-button-not-working-correctly", "A button on the command bar isn't working correctly");
const frameDoc = learnDoc("troubleshoot/power-platform/power-apps/create-and-use-apps/blocked-frame-with-origin-uci", "\"Blocked a frame with origin\" error using Unified Interface apps");
const cookiesDoc = learnDoc("troubleshoot/power-platform/power-apps/create-and-use-apps/cookies-pop-up-blocker-error", "Third-party cookies or pop-up blocker errors in Unified Interface apps");
const startupDoc = learnDoc("troubleshoot/power-platform/power-apps/sign-in/troubleshooting-startup-issues", "Troubleshoot startup issues for Power Apps");
const portalAppDoc = learnDoc("troubleshoot/power-platform/power-pages/troubleshoot-portal-management-app", "Troubleshoot common Portal Management app issues");

const formScriptsGuide = { href: "/guides/model-driven-form-javascript-onload-onchange", label: "Form JavaScript: OnLoad and OnChange" };
const onSaveGuide = { href: "/guides/model-driven-client-api-onsave-validation", label: "OnSave validation with the Client API" };
const commandBarGuide = { href: "/guides/model-driven-command-bar-power-fx", label: "Command bar buttons with Power Fx" };

const flagsExample = `&flags=DisableFormHandlers=true
&flags=DisableFormLibraries=true
&flags=DisableWebResourceControls=true
&flags=DisableFormCommandbar=true`;

const savingInProgress: ErrorPage = {
  ...app,
  slug: "saving-in-progress-model-driven-form",
  message: "Saving in Progress",
  title: "Fix the \"Saving in Progress\" error on a model-driven form",
  shortTitle: "Saving in Progress",
  description: "Why a model-driven app form shows \"Saving in Progress\" when you save, which script causes it, and how to find and fix it with Monitor.",
  keywords: ["Saving in Progress error model-driven", "Saving in progress Dynamics 365", "formContext.data.save in OnSave", "recursive save model-driven form", "OnSave save loop"],
  quickAnswer: "A save started before the previous save finished. Microsoft says this error is by design: it stops recursive save loops. The usual cause is a script that calls save() inside an OnSave handler, or several save() calls inside setTimeout. Use Monitor's FormEvents.onsave operation to find the script and line, then remove the extra save.",
  variants: [],
  meaning: [
    p("When a form saves, its **OnSave** event runs. If something triggers another save while that one is still running, the form refuses with this message. Microsoft documents it as by design, because a save inside a save can loop and cause unintended changes."),
    p("It is almost always custom JavaScript, not the platform.")
  ],
  causes: [
    ol(
      "**A script calls `formContext.data.save()` or `formContext.data.entity.save()` inside an OnSave handler.** The save triggers OnSave again.",
      "**Several `save()` calls run inside `setTimeout()`.** The error then appears only some of the time, depending on whether the first save finished first.",
      "**A script saves from OnChange while the user is saving**, for example after a column changes during the save."
    )
  ],
  fixes: [
    ol(
      "Open the form, then open **Monitor** for the app and reproduce the save.",
      "Find the **FormEvents.onsave** operation. Its call stack names the web resource, the function and the line that started the second save.",
      "Remove the `save()` call from the OnSave handler. OnSave already runs as part of a save, so it doesn't need to save again.",
      "If you need to save after an async step, wait for the first save's promise to finish before calling save again, instead of using a timer."
    ),
    code(`// Instead of saving again inside OnSave,
// chain work after one save finishes:
formContext.data.save().then(
  () => { /* runs after the save completes */ },
  (error) => console.log(error.message)
);`, "JavaScript")
  ],
  prevention: [
    ul(
      "Never call save from an OnSave handler.",
      "Use the promise that `save()` returns rather than `setTimeout()` to run code after a save.",
      "Test scripts with Monitor open before you deploy them."
    )
  ],
  faqs: [
    { question: "Is Saving in Progress a bug in Power Apps?", answer: "No. Microsoft says it appears by design when a save starts before the previous one finishes, to stop recursive save loops." },
    { question: "Why does it only happen sometimes?", answer: "Usually because saves are started from a timer. Whether the error appears depends on whether the first save finished in time." },
    { question: "How do I find the script?", answer: "Open Monitor, reproduce the save, and look at the FormEvents.onsave operation. Its call stack shows the web resource, function and line." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [onSaveGuide, formScriptsGuide],
  relatedErrors: ["unable-to-save-form-data-onsave-preventdefault-business-process-flow", "web-resource-method-does-not-exist-model-driven"],
  sources: [formsDoc, monitorDoc]
};

const methodDoesNotExist: ErrorPage = {
  ...app,
  slug: "web-resource-method-does-not-exist-model-driven",
  message: "An error has occurred in one of the scripts for this record. Download the log file for more information.",
  title: "Fix \"Web resource method does not exist\" in a model-driven app",
  shortTitle: "Web resource method does not exist",
  description: "Why a model-driven form or the Portal Management app shows a script error with \"ReferenceError: Web resource method does not exist\", and how to find the broken handler with URL flags and Monitor.",
  keywords: ["Web resource method does not exist", "ReferenceError Web resource method does not exist", "An error has occurred in one of the scripts for this record", "model-driven form script error", "Portal Management app script error"],
  quickAnswer: "A form event is registered to call a function that the browser couldn't find in its JavaScript web resource. Either the function name or library on the event is wrong, the library didn't load, or a browser extension such as an ad blocker blocked it. Try another browser without extensions first. If it still fails, open the form with the DisableFormHandlers URL flag to confirm a handler is the cause, then fix the function name in the form's event handler.",
  variants: ["ReferenceError: Web resource method does not exist."],
  meaning: [
    p("Forms run JavaScript by name. Each event handler says which library (a web resource) to load and which function to call. When the event fires and that function isn't there, the form shows a script error, and the downloadable log contains **Web resource method does not exist** followed by the name it looked for."),
    p("Microsoft also lists this message among the errors you get when a form freezes or loads slowly because of bad OnLoad scripts, web resource controls, command bar rules, plug-ins or business process flows.")
  ],
  causes: [
    ol(
      "**The function name on the event handler doesn't match the code**, often after a rename, a typo, or a missing namespace such as `Contoso.Account.onLoad`.",
      "**The library isn't added to the form**, or a different version of the web resource without that function was published.",
      "**A browser extension blocked the script.** Microsoft names ad blockers as a common cause in the Portal Management and Power Pages Management apps.",
      "**The user lacks privileges** in the environment, so app scripts fail to load. Microsoft lists this for the Portal Management app.",
      "**A command bar button or web resource control** calls the missing function, not a form event."
    )
  ],
  fixes: [
    p("**Step 1: rule out the browser.** Turn off extensions such as ad blockers, or open the app in another browser or an InPrivate window. If the error goes away, allow the site in the extension."),
    p("**Step 2: find the component.** Add one URL flag at a time to the record's address and reload. If the error stops, that kind of component is the cause:"),
    code(flagsExample, "URL flags (add one at a time)"),
    p("Microsoft notes these flags only affect your own browser session. You can also add several at once, separated by commas, after a single `&flags=`."),
    p("**Step 3: fix the handler.** In the form designer, open **Events** for the form or column, check the library and the function name exactly, including the namespace and capital letters, and that the library is added to the form. Publish, then reload with a hard refresh."),
    p("**Step 4: if the command bar is the cause**, use Command Checker on the button to see which function it calls and from which solution layer."),
    note("Monitor's **FormEvents** operation lists every registered handler and library with its index. Use the index with `DisableFormHandlers=onload_2` or `DisableFormLibraries=1` to switch off just one.")
  ],
  prevention: [
    ul(
      "Use a namespace for form functions and copy the full name into the event handler.",
      "Rename functions and update handlers in the same solution change.",
      "Test new scripts with Monitor open and with flags, before releasing to users."
    )
  ],
  faqs: [
    { question: "Does adding the flags change the form for other users?", answer: "No. Microsoft says the troubleshooting flags affect only your current session and stop when you close it." },
    { question: "What is the difference between DisableFormHandlers and DisableFormLibraries?", answer: "DisableFormHandlers stops the registered event handlers from running but still loads the files. DisableFormLibraries stops the JavaScript files loading at all, so code that runs as the file loads is also stopped." },
    { question: "Why does it only fail for some users?", answer: "Browser extensions and missing privileges are per user. Microsoft lists both as causes, especially in the Portal Management app." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [formScriptsGuide, { href: "/guides/power-apps-live-monitor-app-checker", label: "Live Monitor and App Checker" }],
  relatedErrors: ["saving-in-progress-model-driven-form", "invalid-javascript-action-library-command-bar"],
  sources: [formsDoc, portalAppDoc, monitorDoc]
};

const securedField: ErrorPage = {
  ...app,
  slug: "user-does-not-have-create-permissions-to-a-secured-field",
  message: "The user does not have create permissions to a secured field",
  title: "Fix \"The user does not have create permissions to a secured field\"",
  shortTitle: "No create permission to a secured field",
  description: "Why saving a new record in a model-driven app fails with \"The user does not have create permissions to a secured field\", even when the field isn't on the form, and the workarounds.",
  keywords: ["The user does not have create permissions to a secured field", "secured field create permission", "column security create record error", "field level security lookup prefilled", "model-driven secured column error"],
  quickAnswer: "The new record has a value in a column protected by column security, and the user's column security profile doesn't allow Create on it. It often happens when the record is created from another record's form, because the lookup back to that record is filled in automatically, even if it isn't on the form. Create the record from its own table instead, or give the user Create on that column in a column security profile.",
  variants: [],
  meaning: [
    p("Columns with column security (field-level security) can only be read, updated or set on create by users whose column security profile allows it. If a new record arrives with a value in such a column, and the user can't create it, the save fails."),
    p("Microsoft's example: on a contact form, a user creates a new account from a lookup. The new account opens with its primary contact already set to that contact. If the primary contact column is secured and the user can't create it, the save fails, even though the user never touched that column.")
  ],
  causes: [
    ol(
      "**The record was started from a related record**, so lookups back to it were filled in automatically.",
      "**A default value, a script or a business rule set the secured column** on the new record.",
      "**The column is on the form**, and the user typed into it without the Create permission."
    )
  ],
  fixes: [
    ol(
      "**Clear the value before saving**, if the column is on the form.",
      "**Create the record from its own table**, for example from the Accounts list, so no lookup is filled in for you. Microsoft gives this as the workaround when the column isn't on the form.",
      "**Give the right users Create on the column**: in the Power Platform admin center, open the environment, select **Settings** > **Users + permissions** > **Column security profiles**, open or create a profile, add the users or teams, and on **Column Permission** set **Create** to **Allowed** for the column."
    ),
    note("Column security is enforced on the server for every app and API, so a form change alone can't get around it. Change the profile if those users should set the column.")
  ],
  prevention: [
    ul(
      "When you secure a column that is a lookup, check which forms create records with that lookup filled in.",
      "Include Create, not only Read and Update, when you plan column security profiles."
    )
  ],
  faqs: [
    { question: "Why do I get this error when the field isn't on the form?", answer: "Creating a record from a related record fills in the lookup back to it automatically. If that lookup is secured, the save fails even though you can't see it." },
    { question: "Can a system administrator get this error?", answer: "No. Microsoft says column security doesn't apply to users with the system administrator role, so test with an ordinary user account." }
  ],
  relatedTools: [],
  relatedPatterns: ["dataverse-column-security-profiles"],
  relatedLinks: [{ href: "/guides/share-model-driven-app-security-roles", label: "Share a model-driven app and security roles" }],
  relatedErrors: ["web-resource-method-does-not-exist-model-driven"],
  sources: [formsDoc, learnDoc("power-platform/admin/field-level-security", "Column-level security to control access")]
};

const invalidActionLibrary: ErrorPage = {
  ...app,
  slug: "invalid-javascript-action-library-command-bar",
  message: "Invalid JavaScript Action Library: [script name] is not a web resource and is not supported.",
  title: "Fix \"Invalid JavaScript Action Library\" on a command bar button",
  shortTitle: "Invalid JavaScript Action Library",
  description: "Why selecting a model-driven app command bar button shows \"Invalid JavaScript Action Library ... is not a web resource and is not supported\", and how to fix the command with Command Checker and solution layers.",
  keywords: ["Invalid JavaScript Action Library", "is not a web resource and is not supported", "command bar button script error", "ribbon JavaScriptFunction Library", "Command Checker"],
  quickAnswer: "The button's command calls a JavaScript function from a library path that isn't a web resource, often an old built-in path copied from the legacy web client. Use Command Checker on the button to see the command and which solution layer set the bad Library. If an unmanaged customization caused it, remove that layer; otherwise fix the Library to a web resource prefixed with $webresource: and import the fix.",
  variants: ["Invalid JavaScript Action Library"],
  meaning: [
    p("Classic command bar buttons (ribbon commands) run a **JavaScriptFunction** action, which names a **Library** and a function. In a model-driven app, the Library must be a JavaScript web resource written as `$webresource:` followed by its name. Anything else, such as a path under `/_static/`, is refused with this error when someone selects the button."),
    p("Microsoft says this is caused by an invalid ribbon command customization, not by the user.")
  ],
  causes: [
    ol(
      "**A customization copied a built-in command and changed its Library** to a path that isn't a web resource.",
      "**An old customization from the legacy web client** still points at a script path that the Unified Interface doesn't support.",
      "**A managed solution from a vendor** installed a command with the wrong Library."
    )
  ],
  fixes: [
    ol(
      "Open the app, add `&ribbondebug=true` to the address, and reload. A **Command checker** button appears on the command bar.",
      "Select Command checker, then the broken button, then the **Command Properties** tab. Expand **JavaScriptFunction** to see the Library.",
      "Select **View command definition solution layers** to see which solutions define the command. Compare the top two layers.",
      "If the top layer is the unmanaged **Active** layer and the change wasn't intended, remove that customization so the earlier, working definition applies again.",
      "If the change is wanted, or it's in your own managed solution, fix the Library to a `$webresource:` name in that solution's ribbon definition, then import the new version."
    ),
    note("Don't remove the Mscrm.HideOnModern display rule to bring back a legacy button. Microsoft warns those commands aren't supported in the Unified Interface.")
  ],
  prevention: [
    ul(
      "Build new buttons with the modern command designer, which uses Power Fx or a web resource picker.",
      "Keep ribbon changes in a solution from development, not edited directly in production."
    )
  ],
  faqs: [
    { question: "How do I open Command Checker?", answer: "Add &ribbondebug=true to the app's address and reload. A Command checker button appears on the command bar." },
    { question: "What should the Library value look like?", answer: "A JavaScript web resource, written as $webresource: followed by the web resource name." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [commandBarGuide, { href: "/guides/dataverse-solution-layers", label: "Dataverse solution layers" }],
  relatedErrors: ["web-resource-method-does-not-exist-model-driven"],
  sources: [ribbonButtonDoc]
};

const cookiesBlocked: ErrorPage = {
  ...app,
  slug: "power-apps-requires-cookies-to-be-enabled",
  message: "Power Apps requires cookies to be enabled. Please enable them in your browser.",
  title: "Fix \"Power Apps requires cookies to be enabled\" and pop-up blocker errors",
  shortTitle: "Power Apps requires cookies to be enabled",
  description: "Why a model-driven app shows \"Something has gone wrong\" with the code UserInterventionNeeded_CookiesBlocked, or says a window may have been blocked by a pop-up blocker, and how to allow third-party cookies.",
  keywords: ["Power Apps requires cookies to be enabled", "UserInterventionNeeded_CookiesBlocked", "may have been blocked by a pop-up blocker Power Apps", "third-party cookies Power Apps", "Something has gone wrong model-driven app"],
  quickAnswer: "The browser is blocking third-party cookies, which Power Apps needs to sign you in. Microsoft gives the same cause for the pop-up blocker message. Allow third-party cookies for the Power Apps and Dynamics 365 sites in your browser, or turn the block off, then reload the app.",
  variants: [
    "Something has gone wrong. Check technical details for more details.",
    "UserInterventionNeeded_CookiesBlocked",
    "A <Server Name> window was unable to open, and may have been blocked by a pop-up blocker."
  ],
  meaning: [
    p("Model-driven apps sign you in across several Microsoft sites at once. That needs cookies from sites other than the one in the address bar. When the browser blocks them, the app stops with **Something has gone wrong**, and the technical details include this code:"),
    code(`"code":"UserInterventionNeeded_CookiesBlocked"`, "In the technical details"),
    p("The other message, about a window that may have been blocked by a pop-up blocker, has the same cause according to Microsoft.")
  ],
  causes: [
    ol(
      "**The browser blocks third-party cookies**, by default or through a privacy setting.",
      "**The app's sites are on a block list** for cookies.",
      "**A company policy** sets the browser to block third-party cookies."
    )
  ],
  fixes: [
    ol(
      "In the browser's privacy or cookie settings, allow third-party cookies, or add exceptions for the Power Apps and Dynamics 365 sites you use.",
      "Make sure those sites aren't on the browser's blocked list for cookies.",
      "In Safari, make sure **Prevent cross-site tracking** is off. For the Power Apps mobile app on iOS, change it in the iPhone or iPad Settings app instead, as Microsoft's startup troubleshooting article describes.",
      "Reload the app. If a company policy controls the browser, ask IT to allow the sites."
    )
  ],
  prevention: [ul("Ask IT to add the Power Apps sites to the managed browser's cookie allow list, so updates to privacy defaults don't break the app.")],
  faqs: [
    { question: "Why does Power Apps need third-party cookies?", answer: "Model-driven apps sign in across several Microsoft sites. Blocking cookies from those other sites stops the sign-in." },
    { question: "Is the pop-up blocker message a different problem?", answer: "Microsoft gives the same cause and fix for both: third-party cookies are blocked in the browser." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [],
  relatedErrors: ["blocked-a-frame-with-origin-power-apps"],
  sources: [cookiesDoc, startupDoc]
};

const blockedFrame: ErrorPage = {
  ...app,
  slug: "blocked-a-frame-with-origin-power-apps",
  message: "Blocked a frame with origin \"https://<Site Name>.dynamics.com\" from accessing a cross-origin frame.",
  title: "Fix \"Blocked a frame with origin\" in a model-driven app",
  shortTitle: "Blocked a frame with origin",
  description: "Why a model-driven (Unified Interface) app in Chrome or on Android shows \"Blocked a frame with origin ... from accessing a cross-origin frame\", and the fix Microsoft gives.",
  keywords: ["Blocked a frame with origin", "from accessing a cross-origin frame dynamics.com", "Unified Interface Chrome error", "model-driven app Android WebView error"],
  quickAnswer: "Microsoft says this is a known issue in older versions of Chrome and Chrome WebView on Android. Update Chrome, or on Android update Chrome from the Play Store, then reopen the app.",
  variants: ["Blocked a frame with origin from accessing a cross-origin frame"],
  meaning: [
    p("The app loads parts of the page in frames from different addresses. Older versions of Chrome and Android's WebView wrongly block those frames from talking to each other, so the app fails with this message. Microsoft lists it as a known issue fixed by updating."),
    p("In your own code, the same browser message can also appear when a web resource tries to reach a frame from another site. If you see it only on a page with your custom web resource, check that code.")
  ],
  causes: [ol("**An old version of Chrome** on the computer.", "**An old Chrome or Android System WebView** on an Android phone or tablet.")],
  fixes: [
    ol(
      "In Chrome on a computer, open **More** > **Help** > **About Google Chrome**, let it update, and select **Relaunch**.",
      "On Android, open the Play Store, tap your profile icon, then **Manage apps & device**, and update **Chrome** if it's listed under updates.",
      "Reopen the app."
    )
  ],
  prevention: [ul("Keep browsers and Android WebView updated automatically on devices that run model-driven apps.")],
  faqs: [{ question: "Does this happen in other browsers?", answer: "Microsoft's article describes it for older Chrome and Chrome WebView. Updating fixes it." }],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [{ href: "/guides/model-driven-app-mobile-offline", label: "Model-driven apps on mobile and offline" }],
  relatedErrors: ["power-apps-requires-cookies-to-be-enabled"],
  sources: [frameDoc]
};

export const modelDrivenErrors: ErrorPage[] = [savingInProgress, methodDoesNotExist, securedField, invalidActionLibrary, cookiesBlocked, blockedFrame];

