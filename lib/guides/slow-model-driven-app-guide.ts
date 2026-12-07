import { code, learnDoc, note, ol, p, section, table, ul, type Guide } from "./types";

// Checked on 2026-12-07 against "Design forms for performance in model-driven apps" (powerapps-docs
// maker/model-driven-apps/design-performant-forms.md), "Use Monitor to get insights and recommendations for your app"
// (maker/common/monitor-app-performance.md), "Interact with HTTP and HTTPS resources asynchronously" (developer
// best practices) and "Troubleshoot form issues in model-driven apps". Canvas app performance is left to its own guides.

const published = "2026-12-07";
const formsPerfDoc = learnDoc("power-apps/maker/model-driven-apps/design-performant-forms", "Design forms for performance in model-driven apps");

export const slowModelDrivenAppGuide: Guide = {
  slug: "why-is-my-model-driven-app-slow",
  title: "Why is my model-driven app slow? Speed up forms, scripts and loading",
  shortTitle: "Why is my model-driven app slow?",
  description: "Find out why a model-driven Power App loads or saves slowly and fix it: too much on the default tab, subgrids and quick views, synchronous or heavy JavaScript, console logging and memory leaks, plug-ins on save, old browsers, and the tools Microsoft provides to measure it.",
  eyebrow: "Power Apps how-to",
  keywords: ["model-driven app slow", "model-driven form loads slowly", "Dynamics 365 form slow to load", "speed up model-driven app", "model-driven app performance", "form OnLoad slow", "synchronous XMLHttpRequest model-driven"],
  published,
  updated: published,
  quickAnswer: "Most slow model-driven apps are slow forms. Everything on a form's default tab loads when the record opens, so move subgrids, quick views, timelines, iframes and web resources to other tabs. Then check your JavaScript: make network requests asynchronous, request less data, load scripts only on the forms and events that need them, and remove console logging. Use Live monitor and the troubleshooting URL flags to find what's slow, solution checker to catch problems before release, and a current Chromium-based browser.",
  sections: [
    section(
      "find",
      "Step 1: find out what is slow",
      table(
        ["Symptom", "Look first at"],
        ["One form is slow to open", "The default tab's controls and the form's OnLoad scripts"],
        ["Saving is slow", "OnSave scripts, then plug-ins and real-time workflows on the table"],
        ["Every page is slow, for every form", "The browser, the device and the network"],
        ["It gets slower the longer the app is open", "Memory leaks and console logging in scripts or code components"],
        ["The command bar is slow to appear", "Ribbon enable rules that make synchronous requests"]
      ),
      p("Open the record with the form troubleshooting URL flags, one at a time, to see which part is responsible. These only affect your own session:"),
      code(`&flags=DisableFormHandlers=true
&flags=DisableFormLibraries=true
&flags=DisableWebResourceControls=true
&flags=DisableFormCommandbar=true`, "Add to the record's address"),
      p("If the form gets fast with one of them, that component is the cause. **Live monitor** (open the solution, select the app, then **Live monitor** and **Play model-driven app**) shows each form event, the handlers and libraries that ran, and the network requests they made.")
    ),
    section(
      "default-tab",
      "Fix: lighten the default tab",
      p("Microsoft explains that every control on the **default tab**, the first expanded tab, is initialized when the record opens, including fetching its data. Controls on other tabs aren't set up until the user opens that tab."),
      ul(
        "Keep only the most-used **subgrids, quick view forms and the timeline** on the default tab. These fetch extra data over the network and slow loading the most.",
        "Move **lookups, iframes and web resources** that aren't needed straight away to other tabs too.",
        "Put the fields people use most at the top of the default tab, which helps them work faster as well."
      ),
      note("Moving a control to another tab also means its data isn't fetched at all if nobody opens that tab.")
    ),
    section(
      "scripts",
      "Fix: make form scripts lighter",
      ul(
        "**Make requests asynchronous.** Synchronous requests block the page. For OnLoad and OnSave, return a promise so the form waits properly. For OnChange, which doesn't wait, show a progress indicator while the request runs.",
        "**Request less data.** Select only the columns you need, and cache values that rarely change, for example in session storage, so they're fetched once per session.",
        "**Use what the client API already has.** For example, read the user's security roles from the global context instead of querying for them.",
        "**Load code only where it's used.** Keep code for one form in its own library, and don't load OnChange or OnSave libraries in OnLoad.",
        "**Remove console logging.** Microsoft warns that console calls in production can raise memory use and make the app slower over time, eventually crashing it.",
        "**Clean up after yourself.** Remove event listeners and timers such as setInterval, and release references to global objects. In code components, do it in destroy.",
        "**Don't open new windows.** Opening a form in a new window reloads everything. Leave openInNewWindow off when calling openForm."
      ),
      code(`// OnLoad: return a promise so the form waits for it
function onLoad(executionContext) {
  return Xrm.WebApi.retrieveRecord("account", id, "?$select=name")
    .then((account) => { /* use account.name */ });
}`, "JavaScript")
    ),
    section(
      "save",
      "Fix: slow saves",
      p("If the form is fast to open but slow to save, the time is often spent on the server. Synchronous plug-ins and real-time workflows on the table run before the save completes. Check what is registered on Create and Update for the table, move work that doesn't need to finish before the save to an asynchronous step or a flow, and add filtering attributes so update steps only run when the columns they care about change.")
    ),
    section(
      "browser",
      "Fix: browser and device",
      p("Microsoft says many of the app's performance improvements only work in modern browsers, and switching to Microsoft Edge or another current Chromium-based browser often improves page load. Make sure users meet the supported browser and device requirements.")
    ),
    section(
      "tools",
      "Tools that help",
      ul(
        "**Solution checker** analyses JavaScript, form XML and plug-ins for performance problems, such as selecting all columns, synchronous requests, and calling refreshRibbon in OnLoad or enable rules. Microsoft recommends running it each time you publish changes in development.",
        "**Live monitor** shows form events, scripts and network requests as the app runs.",
        "**Monitor** in Power Apps (**Apps** > **Monitor**) shows app open success rate and session counts for model-driven apps. Recommendations need a Managed Environment, and your admin must turn on the monitoring settings.",
        "**Object checker** runs diagnostics on individual solution components."
      )
    )
  ],
  faqs: [
    { question: "Why does my model-driven form take so long to open?", answer: "Usually too many data-driven controls on the default tab, such as subgrids, quick views and the timeline, or OnLoad scripts that make synchronous or large requests. Move controls to other tabs and make requests asynchronous." },
    { question: "Do controls on other tabs slow down the form?", answer: "Not at first. Microsoft says controls on secondary tabs are only initialized when the tab is opened, so moving controls there speeds up the initial load." },
    { question: "Why does the app get slower the longer it's open?", answer: "Often memory leaks or console logging in scripts or code components. Remove console calls and clean up event listeners and timers." },
    { question: "Does the browser really matter?", answer: "Yes. Microsoft says many performance improvements only work in modern browsers, and moving to a current Chromium-based browser such as Edge often improves load times." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/model-driven-form-javascript-onload-onchange", label: "Form JavaScript: OnLoad and OnChange" },
    { href: "/guides/model-driven-main-forms-tabs-sections", label: "Main forms, tabs and sections" },
    { href: "/guides/model-driven-grid-view-troubleshooting", label: "Fix model-driven grids and views" },
    { href: "/errors/web-resource-method-does-not-exist-model-driven", label: "Web resource method does not exist" }
  ],
  sources: [
    formsPerfDoc,
    learnDoc("power-apps/developer/model-driven-apps/best-practices/business-logic/interact-http-https-resources-asynchronously", "Interact with HTTP and HTTPS resources asynchronously"),
    learnDoc("power-apps/developer/model-driven-apps/troubleshoot-forms", "Troubleshoot form issues in model-driven apps"),
    learnDoc("power-apps/maker/common/monitor-app-performance", "Use Monitor to get insights and recommendations for your app")
  ]
};
