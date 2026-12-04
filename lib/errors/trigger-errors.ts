import { code, learnDoc, note, ol, p, ul } from "../guides/types";
import type { ErrorPage } from "./types";

// Checked on 2026-12-04. Power Automate's limits page says turning on concurrency control "can't be undone without
// deleting and re-adding the trigger". The concurrency behaviour ("You can't disable concurrency after you enable the concurrency
// control") is from the Azure Logic Apps workflow definition reference, which Power Automate cloud flows run on. The
// quoted error messages are as reported by makers in the Power Automate community.

const flow = { product: "Power Automate" as const, published: "2026-12-04", updated: "2026-12-04" };
const logicAppsTriggers = learnDoc("azure/logic-apps/logic-apps-workflow-actions-triggers#change-trigger-concurrency", "Change trigger concurrency (Azure Logic Apps)");
const requestTrigger = learnDoc("azure/logic-apps/logic-apps-http-endpoint", "Request trigger and its JSON schema (Azure Logic Apps)");

const cannotDisableConcurrency: ErrorPage = {
  ...flow,
  slug: "cannotdisabletriggerconcurrency-power-automate",
  message: "Trigger concurrency runtime configuration cannot be removed once specified.",
  title: "Fix CannotDisableTriggerConcurrency: turning off trigger concurrency in Power Automate",
  shortTitle: "CannotDisableTriggerConcurrency",
  description: "Why Power Automate won't save a flow after you switch off the trigger's concurrency control, what CannotDisableTriggerConcurrency means, and the ways around it.",
  keywords: ["CannotDisableTriggerConcurrency", "Trigger concurrency runtime configuration cannot be removed", "turn off concurrency control Power Automate", "disable trigger concurrency", "Flow save failed concurrency"],
  quickAnswer: "Once concurrency control is turned on for a flow's trigger, it can't simply be switched off, so the save fails. Microsoft's fix is to delete the trigger and add it again, which removes the setting. Or keep it on and set the degree of parallelism you want.",
  variants: ["Flow save failed with code 'CannotDisableTriggerConcurrency'", "Trigger concurrency runtime configuration cannot be removed"],
  meaning: [
    p("Concurrency control on a trigger limits how many runs of the flow can happen at the same time. Turning it on adds a concurrency setting to the trigger's definition. Microsoft's Logic Apps reference, which cloud flows are built on, says plainly that you can't disable concurrency after you enable it."),
    p("So when you switch the toggle back off and save, Power Automate refuses with this error. Changing the number is fine; removing the setting is not.")
  ],
  causes: [
    ol(
      "**Concurrency control was switched on** in the trigger's settings at some point, often with the degree of parallelism set to 1 so runs queue one at a time.",
      "**Someone has now switched it off** and tried to save.",
      "**The setting came in with a copied or imported flow** that already had it."
    )
  ],
  fixes: [
    p("**Option 1: delete the trigger and add it again.** Microsoft's limits page says this is the way to undo concurrency control. Note the trigger's settings and any trigger conditions first. Delete the trigger, add the same trigger back, fill in its fields, then check that the actions using its outputs still show them. Save and test."),
    p("**Option 2: keep it on and change the number.** Open the trigger's **Settings**, leave **Concurrency control** on, and set **Degree of parallelism** to what you need. Raising it lets more runs happen at once, close to how the flow behaved before, but the setting stays."),
    p("**Option 3: make a new flow without it.** Create a new flow with the same trigger and actions, and don't turn on concurrency control. Turn the old flow off once the new one works. The new flow starts with an empty run history."),
    p("**Option 4: remove it from an exported copy.** Makers in the Power Automate community report this works, though Microsoft doesn't document it. Try it on a copy first."),
    ol(
      "Export the flow as a **Package (.zip)** and extract it.",
      "Open the flow's `definition.json` under the **Microsoft.Flow** folder.",
      "Find the trigger's `runtimeConfiguration` section and delete it, along with the comma before it.",
      "Save, zip the extracted folders again, and import the new package.",
      "Fix the connections during import, test the imported flow, then turn the old one off."
    ),
    code(`"runtimeConfiguration": {
  "concurrency": {
    "runs": 1
  }
}`, "The section to remove (your number may differ)")
  ],
  prevention: [
    ul(
      "Decide before you turn on trigger concurrency, because undoing it means deleting and re-adding the trigger.",
      "If you only need a loop's items handled one at a time, set concurrency on that **Apply to each** loop instead of on the trigger.",
      "Keep flows in a solution under source control, so you can rebuild one without the setting."
    ),
    note("Microsoft also warns that with trigger concurrency on, a long-running run can leave new runs waiting, even below the limit. Cancelling the oldest runs that are still going clears it.")
  ],
  faqs: [
    { question: "Can I turn off trigger concurrency in Power Automate?", answer: "Not with the toggle. Microsoft says to delete the trigger and add it again, which removes the setting. Then check that the actions using the trigger's outputs still work." },
    { question: "Does Save As remove the setting?", answer: "No. Save As copies the flow's definition, so the copy has the same trigger settings. Build a new flow instead." },
    { question: "What happens if I set the degree of parallelism to the maximum?", answer: "More runs can happen at the same time, which is close to having concurrency off. The setting is still there, so the waiting and split-on limits Microsoft describes for concurrency still apply." }
  ],
  relatedTools: [],
  relatedPatterns: ["apply-to-each-concurrency-variables-power-automate"],
  relatedLinks: [{ href: "/guides/power-automate-trigger-conditions-guide", label: "Trigger conditions guide" }],
  relatedErrors: ["triggerinputschemamismatch-power-automate"],
  sources: [logicAppsTriggers, learnDoc("power-automate/limits-and-config#concurrency-looping-and-debatching-limits", "Concurrency, looping and debatching limits (Power Automate)")]
};

const triggerInputSchemaMismatch: ErrorPage = {
  ...flow,
  slug: "triggerinputschemamismatch-power-automate",
  message: "The input body for trigger 'manual' of type 'Request' did not match its schema definition.",
  title: "Fix TriggerInputSchemaMismatch: \"did not match its schema definition\"",
  shortTitle: "TriggerInputSchemaMismatch",
  description: "Why a flow called from Power Apps, a parent flow or an HTTP request fails with TriggerInputSchemaMismatch, how to read the error details, and how to fix dates, missing inputs and wrong types.",
  keywords: ["TriggerInputSchemaMismatch", "did not match its schema definition", "input body for trigger manual of type Request", "does not validate against format date", "Required properties are missing from object", "Invalid type. Expected String but got Object"],
  quickAnswer: "The flow's trigger expects inputs of certain names and types, and the caller sent something else. Read the Error details at the end of the message: it says which input and what was wrong. The usual fixes are to send dates as yyyy-MM-dd, pass every required input, send text where the flow expects text, and refresh the flow in the app after you change its inputs.",
  variants: [
    "Error details: 'String does not validate against format 'date'.'",
    "Error details: 'Required properties are missing from object'",
    "Error details: 'Invalid type. Expected String but got Object.'"
  ],
  meaning: [
    p("Flows started by Power Apps (V2), by **Run a child flow**, or by **When an HTTP request is received** all have a trigger named `manual` of type `Request`. Each has a schema listing its inputs, their types and which are required."),
    p("When a call arrives, the inputs are checked against that schema. If any don't match, the flow doesn't start, and the caller gets this error with the details of what failed.")
  ],
  causes: [
    ol(
      "**A date in the wrong format.** A Date input expects a date like 2026-12-04. A value such as 12/4/2026 fails with \"does not validate against format 'date'\".",
      "**A required input is missing.** The app or parent flow didn't pass a value, often because an input was added to the flow after the app was built. The details say which property is missing.",
      "**The wrong type.** A record, table or file object was passed where the flow expects text or a number, so the details say Expected String but got Object.",
      "**The app is using an old copy of the flow's inputs.** The flow's inputs changed, but the app still calls it the old way.",
      "**An HTTP caller sent a different body** from the one the trigger's schema describes."
    )
  ],
  fixes: [
    p("Start with the **Error details** at the end of the message. It names the property and the problem."),
    p("**Dates:** format the value before you send it. In Power Apps, use:"),
    code(`Text(DatePicker1.SelectedDate, "yyyy-mm-dd")`, "Power Fx"),
    p("**Missing inputs:** pass a value for every required input, in the order the app shows them. If an input really is optional, mark it optional in the trigger (open the input's menu and choose **Make the field optional**)."),
    p("**Wrong type:** send the field, not the whole record, for example `ThisItem.Title` rather than `ThisItem`. To pass a file, use a File input in the Power Apps (V2) trigger."),
    p("**Old copy in the app:** in Power Apps, open **Power Automate** in the left pane, remove the flow, add it again, and update the call so it passes the new inputs."),
    p("**HTTP callers:** compare the body they send with the trigger's **Request Body JSON Schema**. Regenerate it with **Use sample payload to generate schema** from a real request, and make properties that can be empty optional or allow null.")
  ],
  prevention: [
    ul(
      "Add new flow inputs as optional, so existing callers keep working.",
      "Send dates as yyyy-MM-dd text from every caller.",
      "After changing a flow's inputs, refresh it in every app that calls it.",
      "For HTTP triggers, build the schema from a real sample and list only the properties you truly require under required."
    )
  ],
  faqs: [
    { question: "Why is the trigger called 'manual' when Power Apps starts it?", answer: "Instant triggers such as Power Apps (V2), Manually trigger a flow and When an HTTP request is received are all Request triggers, and their default name in the flow's definition is manual." },
    { question: "Does the flow run at all when this happens?", answer: "No. The inputs are rejected before the run starts, so there is no failed run in the history. The error appears in the app or the calling flow." },
    { question: "Why does it say Expected String but got Object?", answer: "The caller passed a record or other object where the flow expects text. Pass a single field, or change the input type." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/call-power-automate-flow-from-power-apps", label: "Call a flow from Power Apps" },
    { href: "/guides/power-automate-child-flows-run-a-child-flow", label: "Child flows guide" },
    { href: "/guides/power-automate-http-quick-start", label: "HTTP quick start" }
  ],
  relatedErrors: ["missingconnectionreference-connection-reference-was-not-given-by-invoker", "cannotdisabletriggerconcurrency-power-automate"],
  sources: [requestTrigger]
};

export const triggerErrors: ErrorPage[] = [cannotDisableConcurrency, triggerInputSchemaMismatch];
