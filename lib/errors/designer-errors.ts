import { code, learnDoc, note, ol, p, table, ul } from "../guides/types";
import type { ErrorPage } from "./types";

// Checked on 2026-12-01 against "Dynamic content picker missing dynamic content from previous steps" (Split On,
// type filtering, search and Compose workarounds) and "Dropdown list doesn't load items in a trigger or an action"
// (the 35-second timeout and Enter custom value), both in the Power Automate support articles.

const base = { product: "Power Automate" as const, published: "2026-12-01", updated: "2026-12-01" };

const dynamicContentDoc = learnDoc("troubleshoot/power-platform/power-automate/flow-creation/dynamic-content-picker-missing-dynamic-content-from-previous-steps", "Dynamic content picker missing dynamic content from previous steps");
const dropdownDoc = learnDoc("troubleshoot/power-platform/power-automate/flow-creation/dropdown-does-not-list-items-in-trigger-or-action", "Dropdown list doesn't load items in a trigger or an action");

const noDynamicContent: ErrorPage = {
  ...base,
  slug: "no-dynamic-content-available-power-automate",
  message: "No dynamic content available",
  title: "Fix \"No dynamic content available\" and missing dynamic content in Power Automate",
  shortTitle: "No dynamic content available",
  description: "Why the dynamic content list is empty or doesn't show an output from an earlier step, and the fixes for each cause: the type filter, Split On, parallel branches and outputs without a schema.",
  keywords: ["No dynamic content available", "Power Automate dynamic content missing", "dynamic content not showing Power Automate", "can't see output of previous step Power Automate", "Split On dynamic content", "dynamic content picker empty"],
  quickAnswer: "The dynamic content list only shows outputs that fit the box you're typing in. First, type the output's name into the list's search box, which shows matches of every type. If it still isn't there, check the trigger's Split On setting, whether the action is really before this step and not in a parallel branch, and whether the earlier step has a schema. A Compose action or an expression gets any output into any box.",
  variants: [
    "Dynamic content from previous steps isn't showing.",
    "The dynamic content list doesn't show the output I need."
  ],
  meaning: [
    p("Dynamic content is the list of outputs from the trigger and earlier actions that you can drop into a box. It isn't a full list. The designer hides outputs whose type doesn't match the box, and outputs it can't see from this step. Nothing is broken in your flow: the output is there, the list just isn't offering it.")
  ],
  causes: [
    ol(
      "**The type filter.** The list shows only outputs of the box's type. A number box hides text outputs, and a text box hides objects and arrays.",
      "**Split On is turned on in the trigger.** Microsoft names this as a cause for triggers that support Split On, such as Microsoft Forms' When a new response is submitted.",
      "**The action isn't before this step.** Outputs from a parallel branch, from later actions, or from inside a loop you're not in aren't offered.",
      "**The earlier step has no schema.** An HTTP response, a Compose of JSON or a custom connector without a schema gives one Body output, not its properties."
    )
  ],
  fixes: [
    p("**Search the list.** Type part of the output's name into the dynamic content search box. Microsoft says searching overrides the type filter."),
    p("**Go through a Compose.** Add a **Compose** before the step, put the output into it, and use the Compose **Outputs**, which shows in every box."),
    p("**Turn off Split On** if the trigger supports it: open the trigger's settings, turn **Split on** off and save. Only do this if the flow doesn't rely on one run per item."),
    p("**Add Parse JSON for outputs without a schema.** Generate the schema from a sample output, and the properties appear as separate dynamic content. Or reference them with an expression:"),
    code(`body('HTTP')?['customer']?['email']`, "Expression"),
    p("**Reach a parallel branch with an expression.** Actions in another branch only run alongside this one, so the designer doesn't offer them. Move the step after the branches join, then use `outputs('Action_name')` or `body('Action_name')`.")
  ],
  prevention: [
    ul(
      "Give actions short, clear names before you use their outputs, so expressions like `body('Get_order')` are easy to read.",
      "Add **Parse JSON** right after any action that returns JSON without a schema.",
      "Put actions that later steps need on the main path, not in a parallel branch."
    )
  ],
  faqs: [
    { question: "Why doesn't Power Automate show dynamic content from a previous step?", answer: "Usually because of the type filter: the list only shows outputs that match the box. Search for the output by name, which ignores the filter, or pass it through a Compose action." },
    { question: "Does Split On hide dynamic content?", answer: "It can. Microsoft lists Split On being turned on in triggers such as When a new response is submitted as a cause. Turn it off in the trigger's settings." },
    { question: "How do I use an output that isn't listed in dynamic content?", answer: "Write an expression such as body('Action_name')?['property'], or put the output in a Compose and use the Compose's Outputs." }
  ],
  relatedTools: ["power-automate-expression-builder", "parse-json-schema-generator"],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/power-automate-variables-vs-compose", label: "Variables vs Compose" },
    { href: "/guides/troubleshoot-failed-flow-run", label: "Troubleshoot a failed flow run" }
  ],
  relatedErrors: ["dropdown-does-not-load-items-power-automate"],
  sources: [dynamicContentDoc]
};

const dropdownNotLoading: ErrorPage = {
  ...base,
  slug: "dropdown-does-not-load-items-power-automate",
  message: "The Site Address or List Name dropdown doesn't load any items.",
  title: "Fix a Site Address, List Name or folder dropdown that won't load in Power Automate",
  shortTitle: "Site Address or List Name dropdown won't load",
  description: "Why the SharePoint site, list, library, OneDrive folder or table dropdown in a trigger or action is empty or missing the item you need, and how to type the value in with Enter custom value.",
  keywords: ["Power Automate site address dropdown not loading", "Power Automate list name not showing", "SharePoint site not in dropdown Power Automate", "Enter custom value Power Automate", "Power Automate dropdown empty", "OneDrive folder dropdown not loading"],
  quickAnswer: "When a site, library or folder holds a lot of items, the dropdown can time out while it loads them. Microsoft says it gives up after 35 seconds and shows nothing. Pick Enter custom value at the bottom of the dropdown and type the value instead: for Site Address, paste the site's URL from your browser. The flow runs normally with a typed value.",
  variants: [
    "The List Name dropdown is empty.",
    "The SharePoint site I need isn't in the Site Address list.",
    "The folder or table I need isn't in the dropdown."
  ],
  meaning: [
    p("Dropdowns in triggers and actions load their choices live through your connection: sites you can reach, lists on a site, folders, tables. If the load takes too long, or your connection can't see the item, the list comes back empty or incomplete. The setting itself still works when you type the value.")
  ],
  causes: [
    table(
      ["Cause", "Sign"],
      ["Too many items to load in time. Microsoft says the dropdown times out after 35 seconds", "The list spins, then shows nothing"],
      ["The connection belongs to an account without access to that site or list", "Other sites load, this one never appears"],
      ["The connection needs signing in again", "Nothing loads in any dropdown for that connector"]
    )
  ],
  fixes: [
    ol(
      "Open the dropdown and select **Enter custom value** at the bottom.",
      "For **Site Address**, open the site in your browser and copy its address. Any page on the site works: Microsoft says the designer trims the URL back to the site.",
      "Paste it into the box. The **List Name** or **Library Name** dropdown can then load from that site.",
      "If the list dropdown also times out, select **Enter custom value** there and type the list's name."
    ),
    code(`https://contoso.sharepoint.com/sites/Finance`, "Site Address"),
    p("**Check the connection.** Look at which account the action's connection uses. If it isn't one that has access to the site, switch the connection or ask for access."),
    note("The same fix works for OneDrive paths, SQL Server tables and Dataverse tables. Microsoft lists them alongside SharePoint.")
  ],
  prevention: [
    ul(
      "Keep site addresses in an environment variable for flows that move between environments, so nobody has to pick from the dropdown again after import.",
      "Use a connection from an account that has access to every site the flow uses."
    )
  ],
  faqs: [
    { question: "Why is my SharePoint site not showing in Power Automate?", answer: "The dropdown can time out on large sites, or your connection's account may not have access. Select Enter custom value and paste the site's URL." },
    { question: "Will a flow work if I type the site address instead of picking it?", answer: "Yes. A typed site address or list name works the same as one picked from the dropdown." }
  ],
  relatedTools: ["sharepoint-internal-name-helper"],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/power-platform-connection-references-environment-variables", label: "Connection references and environment variables" }
  ],
  relatedErrors: ["no-dynamic-content-available-power-automate"],
  sources: [dropdownDoc]
};

export const designerErrors: ErrorPage[] = [noDynamicContent, dropdownNotLoading];
