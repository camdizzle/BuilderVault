import { automateDoc, code, note, p, section, table, ul } from "../guides/types";
import { wdlRef, type ExpressionPage } from "./types";

// Checked on 2026-12-02 against Microsoft's workflow expression reference (trigger, triggerBody, triggerOutputs,
// body, outputs, actions, action, item, items, iterationIndexes, variables, parameters, workflow, result,
// addProperty, setProperty, removeProperty, the uri* functions, xml and xpath).

const published = "2026-12-02";
const errorHandlingDoc = { href: "https://learn.microsoft.com/en-us/azure/logic-apps/logic-apps-exception-handling", label: "Handle errors and exceptions in workflows" };

export const triggerBodyExpression: ExpressionPage = {
  slug: "triggerbody-triggeroutputs",
  name: "triggerBody, triggerOutputs and trigger",
  category: "Flow data: triggers, actions and variables",
  title: "triggerBody and triggerOutputs in Power Automate",
  description: "How triggerBody, triggerOutputs and trigger read the data that started a Power Automate flow, how to read SharePoint columns and manual trigger inputs, and how to use them in trigger conditions.",
  keywords: ["Power Automate triggerBody", "triggerOutputs", "trigger expression", "triggerOutputs body", "Power Automate trigger condition expression"],
  published,
  updated: published,
  quickAnswer: "triggerBody() returns the body of whatever started the flow, such as the SharePoint item or the inputs of a manual trigger. triggerOutputs() returns the whole output, including headers, with the body under body. So triggerBody()?['Title'] and triggerOutputs()?['body/Title'] read the same column. trigger() returns everything about the trigger, including its name and time.",
  syntax: `triggerBody()
triggerOutputs()
trigger()`,
  parameters: [["(none)", "", "These functions take no arguments. Add `?['property']` after them to read a value."]],
  returns: "An object.",
  watchOut: "Use `?['Name']`, with the question mark, so a missing property returns null instead of failing the run.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`triggerBody()?['Title']                     // a SharePoint column
triggerOutputs()?['body/Title']             // the same value
triggerOutputs()?['body/Status/Value']      // a choice column's text
triggerOutputs()?['headers']                // HTTP trigger headers
trigger()?['startTime']                     // when the trigger fired`)
    ),
    section(
      "names",
      "Finding the right property name",
      ul(
        "Hover over dynamic content in the designer to see the expression behind it.",
        "Open a past run, select the trigger and choose **Show raw outputs** to see every property.",
        "Columns use their internal name, which can differ from the display name. A column renamed after it was made keeps its first name, and spaces become `_x0020_`."
      )
    ),
    section(
      "manual",
      "Inputs from a manual or Power Apps trigger",
      p("The manual trigger and the Power Apps (V2) trigger name inputs by their type and position, such as `text`, `text_1` and `number`. Read them with triggerBody:"),
      code(`triggerBody()?['text']
triggerBody()?['text_1']`),
      p("Check the names in the raw outputs of a run. Changing the order of inputs can change the names.")
    ),
    section(
      "conditions",
      "In trigger conditions",
      p("Trigger conditions use the same functions, starting with `@`:"),
      code(`@equals(triggerOutputs()?['body/Status/Value'], 'Submitted')`),
      p("See the [trigger conditions guide](/guides/power-automate-trigger-conditions-guide) for more.")
    )
  ],
  faqs: [
    { question: "What's the difference between triggerBody and triggerOutputs?", answer: "triggerOutputs() is the whole output, including headers. triggerBody() is just the body part, the same as triggerOutputs()?['body']." },
    { question: "Why does my trigger expression fail when a field is blank?", answer: "Reading a property that isn't there fails without the question mark. Write triggerBody()?['Field'] so it returns null instead." }
  ],
  relatedExpressions: ["body", "outputs", "coalesce", "equals", "workflow"],
  relatedGuides: ["power-automate-trigger-conditions-guide", "power-automate-choice-person-lookup-values"],
  relatedErrors: ["problem-with-the-flows-trigger", "property-cannot-be-selected-power-automate"],
  relatedPatterns: ["power-automate-trigger-condition-status-changed"],
  relatedTools: ["power-automate-expression-builder"],
  sources: [
    wdlRef("triggerBody", "triggerBody() in the workflow expression reference"),
    wdlRef("triggerOutputs", "triggerOutputs() in the workflow expression reference"),
    wdlRef("trigger", "trigger() in the workflow expression reference")
  ]
};

export const bodyExpression: ExpressionPage = {
  slug: "body",
  name: "body",
  category: "Flow data: triggers, actions and variables",
  title: "body in Power Automate: read an earlier action's result",
  description: "How the body expression reads the result of an earlier action in Power Automate, how action names turn into expression names, and how to read nested values safely.",
  keywords: ["Power Automate body expression", "body('action')", "reference previous action Power Automate", "Power Automate action name underscore", "get value from previous step"],
  published,
  updated: published,
  quickAnswer: "body('Action_name') returns the body of an earlier action's output, such as the row from Get a row or the JSON from an HTTP call. Use the action's name with spaces turned into underscores: Get item becomes body('Get_item'). Read a value inside it with ?['property'], for example body('Get_item')?['Title'].",
  syntax: "body('<actionName>')",
  parameters: [["`actionName`", "Required", "The action's name with spaces replaced by underscores, in single quotes."]],
  returns: "The action's body: usually an object, an array or text.",
  watchOut: "Renaming an action after you use it in expressions breaks them. The new designer updates most references, but check expressions you typed by hand.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`body('Get_item')?['Title']
body('HTTP')?['value']
body('Parse_JSON')?['customer']?['email']
body('Filter_array')                       // the filtered array
body('Select')                             // the mapped array`)
    ),
    section(
      "names",
      "Action names in expressions",
      table(
        ["Name in the designer", "In an expression"],
        ["Get item", "`body('Get_item')`"],
        ["Get items 2", "`body('Get_items_2')`"],
        ["Send an HTTP request", "`body('Send_an_HTTP_request')`"]
      ),
      p("Give actions clear names before you write expressions, such as **Get request row**. It makes the expressions readable, and you won't have to change them later.")
    ),
    section(
      "vs-outputs",
      "body or outputs?",
      p("body('X') is shorthand for the body inside [outputs('X')](/expressions/outputs). The new designer often writes `outputs('Get_items')?['body/value']`, which reads the same data. Use outputs when you need the status code or headers too.")
    )
  ],
  faqs: [
    { question: "How do I reference a previous action in a Power Automate expression?", answer: "Use body('Action_Name'), with spaces in the name replaced by underscores, then ?['property'] for a value inside it." },
    { question: "Why does body() say the action isn't defined?", answer: "The name doesn't match an action, or the action isn't before this one in the flow. Check spelling and underscores, and see the error page for actions referenced by inputs not defined in the template." }
  ],
  relatedExpressions: ["outputs", "actions-action", "triggerbody-triggeroutputs", "first-last"],
  relatedGuides: ["power-automate-expressions-explained", "power-automate-parse-json-guide"],
  relatedErrors: ["actions-referenced-by-inputs-are-not-defined-in-the-template", "property-cannot-be-selected-power-automate"],
  relatedPatterns: [],
  relatedTools: ["power-automate-expression-builder"],
  sources: [wdlRef("body", "body() in the workflow expression reference")]
};

export const outputsExpression: ExpressionPage = {
  slug: "outputs",
  name: "outputs",
  category: "Flow data: triggers, actions and variables",
  title: "outputs in Power Automate: status codes, headers and Compose values",
  description: "How the outputs expression reads everything an earlier action returned in Power Automate, including Compose results, HTTP status codes, headers and the body.",
  keywords: ["Power Automate outputs", "outputs('Compose')", "outputs expression", "Power Automate status code", "outputs vs body"],
  published,
  updated: published,
  quickAnswer: "outputs('Action_name') returns everything an earlier action produced: the body, and for connector and HTTP actions the status code and headers too. For a Compose action, outputs('Compose') is the value you composed. Read parts with paths: outputs('HTTP')?['statusCode'] or outputs('Get_items')?['body/value'].",
  syntax: "outputs('<actionName>')",
  parameters: [["`actionName`", "Required", "The action's name with spaces replaced by underscores."]],
  returns: "The action's outputs: an object for most actions, or whatever a Compose holds.",
  watchOut: "For a Compose, use `outputs('Compose')`, not `body('Compose')`. A Compose has no body.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`outputs('Compose')                        // the Compose result
outputs('HTTP')?['statusCode']            // 200, 404 ...
outputs('HTTP')?['headers']?['ETag']
outputs('Get_items')?['body/value']       // the rows`)
    ),
    section(
      "shape",
      "What's inside",
      code(`{
  "statusCode": 200,
  "headers": { "Content-Type": "application/json" },
  "body": { ... }
}`),
      p("Open a run, select the action and choose **Show raw outputs** to see the real shape for that action.")
    ),
    section(
      "status",
      "Act on the HTTP status",
      p("Set the next step to run even when the HTTP action fails, then branch on the code:"),
      code(`equals(outputs('HTTP')?['statusCode'], 404)`),
      p("See [try, catch and finally with scopes](/guides/power-automate-try-catch-finally-scope) for handling failures.")
    )
  ],
  faqs: [
    { question: "What's the difference between outputs and body in Power Automate?", answer: "outputs() is everything the action returned, including the status code and headers. body() is just the body part, the same as outputs('X')?['body']." },
    { question: "How do I use the result of a Compose action?", answer: "outputs('Compose'), with the Compose's name in place of Compose." }
  ],
  relatedExpressions: ["body", "actions-action", "result", "triggerbody-triggeroutputs"],
  relatedGuides: ["power-automate-variables-vs-compose", "power-automate-try-catch-finally-scope"],
  relatedErrors: ["actions-referenced-by-inputs-are-not-defined-in-the-template"],
  relatedPatterns: ["power-automate-try-catch-scope-error-handling"],
  relatedTools: ["power-automate-expression-builder"],
  sources: [wdlRef("outputs", "outputs() in the workflow expression reference")]
};

export const actionsExpression: ExpressionPage = {
  slug: "actions-action",
  name: "actions and action",
  category: "Flow data: triggers, actions and variables",
  title: "actions in Power Automate: an action's status, inputs and timing",
  description: "How the actions expression returns everything about an earlier action in Power Automate, including its status, inputs, outputs, start and end time, and where action() works.",
  keywords: ["Power Automate actions expression", "action status Power Automate", "actions('name')", "Power Automate action failed status", "action() expression"],
  published,
  updated: published,
  quickAnswer: "actions('Action_name') returns the full record of an earlier action: its name, status, inputs, outputs, start time and end time. actions('Get_user')?['status'] gives Succeeded, Failed or Skipped. action() returns the same for the current action, but only works in a few places, such as a Do until loop's condition.",
  syntax: `actions('<actionName>')
action()`,
  parameters: [["`actionName`", "Required (actions)", "The action's name with spaces replaced by underscores."]],
  returns: "An object.",
  watchOut: "To run a step only after another fails, use the step's **Configure run after** setting. Don't build that from actions(...)['status'] checks.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`actions('Get_user')?['status']                  // "Succeeded"
actions('Send_an_email')?['startTime']
actions('HTTP')?['inputs']?['uri']
actions('HTTP')?['outputs']?['body']`)
    ),
    section(
      "properties",
      "Properties you can read",
      table(
        ["Property", "Holds"],
        ["`status`", "Succeeded, Failed, Skipped or TimedOut"],
        ["`code`", "A short code, such as OK or BadRequest"],
        ["`inputs`", "What the action was sent"],
        ["`outputs`", "What it returned"],
        ["`startTime`, `endTime`", "When it ran"]
      )
    ),
    section(
      "error",
      "Write a failure into an email",
      p("In a step set to run after a failure, report which action failed and why:"),
      code(`concat('Get item failed: ', actions('Get_item')?['outputs']?['body']?['error']?['message'])`),
      p("For a whole block of actions, [result()](/expressions/result) is simpler.")
    )
  ],
  faqs: [
    { question: "How do I check whether an action succeeded in Power Automate?", answer: "actions('Action_name')?['status'] returns Succeeded, Failed, Skipped or TimedOut. To run a step only on failure, set its Configure run after option instead." },
    { question: "Where can I use action()?", answer: "Microsoft lists three places: a webhook action's unsubscribe property, an action's tracked properties, and a Do until loop's condition." }
  ],
  relatedExpressions: ["outputs", "body", "result", "workflow"],
  relatedGuides: ["power-automate-try-catch-finally-scope", "power-automate-do-until-loop"],
  relatedErrors: ["actionfailed-no-dependent-actions-succeeded"],
  relatedPatterns: ["power-automate-try-catch-scope-error-handling"],
  relatedTools: ["power-automate-expression-builder"],
  sources: [wdlRef("actions", "actions() in the workflow expression reference"), wdlRef("action", "action() in the workflow expression reference")]
};

export const itemExpression: ExpressionPage = {
  slug: "item-items",
  name: "item and items",
  category: "Flow data: triggers, actions and variables",
  title: "item and items in Power Automate: the current loop item",
  description: "How item() and items('Loop_name') return the current item inside Apply to each, Select and Filter array in Power Automate, and which one to use in nested loops.",
  keywords: ["Power Automate item()", "items('Apply_to_each')", "current item Power Automate", "nested apply to each item", "Power Automate Select item"],
  published,
  updated: published,
  quickAnswer: "item() returns the current item in the loop or data operation you're in: Apply to each, Select or Filter array. items('Apply_to_each') returns the current item of the loop you name, which you need in nested loops to reach the outer one. Read a column with ?['name'], for example item()?['Email'].",
  syntax: `item()
items('<loopName>')`,
  parameters: [["`loopName`", "Required (items)", "The Apply to each loop's name with spaces replaced by underscores."]],
  returns: "The current item, of whatever type the array holds.",
  watchOut: "In a nested loop, item() is the inner loop's item. Use items('Outer_loop_name') to read the outer one.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`item()?['Title']                       // inside Apply to each
items('Apply_to_each')?['Title']       // the same, by loop name
items('For_each_order')?['OrderId']    // the outer loop, from an inner one`)
    ),
    section(
      "data-ops",
      "In Select and Filter array",
      p("These actions loop over their From array for you, and item() is each item in turn:"),
      code(`// Select, map Email to:
toLower(item()?['Email'])

// Filter array, advanced mode:
@greater(item()?['Amount'], 1000)`),
      p("They don't need an Apply to each and run much faster. See [Select, Filter array and Join](/guides/power-automate-data-operations-select-filter-join).")
    ),
    section(
      "strings",
      "Loops over simple values",
      p("When the array holds text or numbers, such as the result of [split](/expressions/split), item() is the value itself, with no property to read:"),
      code(`trim(item())`)
    )
  ],
  faqs: [
    { question: "What's the difference between item() and items() in Power Automate?", answer: "item() is the current item of the loop you're in. items('Loop_name') is the current item of a loop you name, which matters inside nested loops." },
    { question: "Can I use item() outside a loop?", answer: "No. Outside Apply to each, Select and Filter array there's no current item, and the expression fails." }
  ],
  relatedExpressions: ["iterationindexes", "first-last", "variables", "split"],
  relatedGuides: ["power-automate-data-operations-select-filter-join", "power-automate-do-until-loop"],
  relatedErrors: ["foreach-expression-result-must-be-valid-array", "from-property-value-in-select-or-query-action-must-be-an-array"],
  relatedPatterns: ["apply-to-each-concurrency-variables-power-automate"],
  relatedTools: ["power-automate-expression-builder"],
  sources: [wdlRef("item", "item() in the workflow expression reference"), wdlRef("items", "items() in the workflow expression reference")]
};

export const iterationIndexesExpression: ExpressionPage = {
  slug: "iterationindexes",
  name: "iterationIndexes",
  category: "Flow data: triggers, actions and variables",
  title: "iterationIndexes in Power Automate: the Do until loop counter",
  description: "How the iterationIndexes expression returns which pass of a Do until loop is running in Power Automate, and how to count Apply to each passes when there's no built-in index.",
  keywords: ["Power Automate iterationIndexes", "do until loop index", "loop counter Power Automate", "apply to each index Power Automate", "current iteration Power Automate"],
  published,
  updated: published,
  quickAnswer: "iterationIndexes('Do_until') returns the number of the current pass of a Do until loop, starting at 0. It works inside nested Until loops too. Use it for paging, such as skipping 100 rows times the pass number, instead of keeping your own counter variable.",
  syntax: "iterationIndexes('<loopName>')",
  parameters: [["`loopName`", "Required", "The Do until loop's name with spaces replaced by underscores."]],
  returns: "An integer, starting at 0.",
  watchOut: "Microsoft documents iterationIndexes for Until loops. In Apply to each, use a counter variable or loop over [range](/expressions/createarray-range) instead.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`iterationIndexes('Do_until')                 // 0, 1, 2 ...
add(iterationIndexes('Do_until'), 1)         // 1, 2, 3 ... for display`)
    ),
    section(
      "paging",
      "Page through an API",
      code(`// HTTP action URI inside Do until:
concat('https://api.contoso.com/orders?$top=100&$skip=',
  mul(iterationIndexes('Do_until'), 100))`),
      p("End the loop when a page comes back with fewer than 100 rows. The [Do until guide](/guides/power-automate-do-until-loop) covers limits and timeouts.")
    ),
    section(
      "foreach",
      "A counter for Apply to each",
      ul(
        "Loop over `range(0, length(yourArray))` and read each item with `yourArray[item()]`. The index is item().",
        "Or initialise an integer variable before the loop and increment it inside. Turn concurrency off, or the count can be wrong."
      )
    )
  ],
  faqs: [
    { question: "How do I get the loop index in Power Automate?", answer: "In a Do until loop, iterationIndexes('Loop_name'). In Apply to each there's no index function; loop over range(0, length(array)) or increment a variable." },
    { question: "Does iterationIndexes start at 0 or 1?", answer: "At 0. Add 1 when you show it to people." }
  ],
  relatedExpressions: ["item-items", "variables", "createarray-range", "take-skip"],
  relatedGuides: ["power-automate-do-until-loop"],
  relatedErrors: [],
  relatedPatterns: ["apply-to-each-concurrency-variables-power-automate"],
  relatedTools: ["power-automate-expression-builder"],
  sources: [wdlRef("iterationIndexes", "iterationIndexes() in the workflow expression reference")]
};

export const variablesExpression: ExpressionPage = {
  slug: "variables",
  name: "variables",
  category: "Flow data: triggers, actions and variables",
  title: "variables in Power Automate: read a variable in an expression",
  description: "How the variables expression reads a flow variable's value in Power Automate, where variables must be initialised, and when a Compose is the better choice.",
  keywords: ["Power Automate variables expression", "variables('name')", "read variable expression Power Automate", "initialize variable Power Automate", "variables vs compose"],
  published,
  updated: published,
  quickAnswer: "variables('Name') returns the current value of a variable you created with Initialize variable. The name is the one you typed, spaces and all, inside single quotes. Variables must be initialised at the top level of the flow, not inside a loop, condition or scope. If a value never changes after it's set, a Compose is usually simpler.",
  syntax: "variables('<variableName>')",
  parameters: [["`variableName`", "Required", "The variable's name exactly as you typed it in Initialize variable."]],
  returns: "The variable's value: string, integer, float, boolean, array or object.",
  watchOut: "Changing a variable inside Apply to each with concurrency on gives unpredictable values. Turn concurrency off, or use Compose and Select instead.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`variables('Total')
variables('Approvers')[0]
variables('Settings')?['threshold']
length(variables('Errors'))`)
    ),
    section(
      "vs-compose",
      "Variable or Compose?",
      table(
        ["Use", "When"],
        ["Variable", "The value changes during the run, such as a running total or a list you append to"],
        ["Compose", "You calculate a value once and use it later"]
      ),
      p("Compose actions are faster and don't have the loop problems. See [variables vs Compose](/guides/power-automate-variables-vs-compose).")
    ),
    section(
      "types",
      "Type matters",
      p("A variable keeps the type you gave it. Setting a string variable to a number, or an integer to a decimal, fails with [variable cannot be initialized or updated with value of type](/errors/variable-cannot-be-initialized-or-updated-with-value-of-type). Convert with [string](/expressions/string) or [int and float](/expressions/int-float-decimal).")
    )
  ],
  faqs: [
    { question: "Why can't I initialize a variable inside a loop?", answer: "Power Automate only allows Initialize variable at the top level of the flow. Initialise it before the loop and use Set variable inside." },
    { question: "Are variable names case-sensitive?", answer: "Type the name exactly as you created it. Picking it from dynamic content avoids typos." }
  ],
  relatedExpressions: ["item-items", "string", "int-float-decimal", "parameters"],
  relatedGuides: ["power-automate-variables-vs-compose"],
  relatedErrors: ["variable-cannot-be-initialized-or-updated-with-value-of-type"],
  relatedPatterns: ["apply-to-each-concurrency-variables-power-automate"],
  relatedTools: ["power-automate-expression-builder"],
  sources: [wdlRef("variables", "variables() in the workflow expression reference"), automateDoc("create-variable-store-values", "Store and manage values in variables in Power Automate")]
};

export const parametersExpression: ExpressionPage = {
  slug: "parameters",
  name: "parameters",
  category: "Flow data: triggers, actions and variables",
  title: "parameters in Power Automate: environment variables in flows",
  description: "How the parameters expression reads workflow parameters in Power Automate, including environment variables in solution-aware flows, and why they beat hard-coded URLs and emails.",
  keywords: ["Power Automate parameters", "environment variable in flow expression", "parameters() Power Automate", "solution environment variable flow", "Power Automate site address environment variable"],
  published,
  updated: published,
  quickAnswer: "parameters('Name') returns the value of a parameter defined for the flow. In Power Automate the main use is environment variables in a solution-aware flow: pick the environment variable from dynamic content and the designer writes the parameters() expression for you. The value then changes per environment, so the same flow points at the test site in test and the live site in production.",
  syntax: "parameters('<parameterName>')",
  parameters: [["`parameterName`", "Required", "The parameter's name. For environment variables, let the designer insert it."]],
  returns: "The parameter's value.",
  watchOut: "Environment variable values are read when the flow starts a run. A changed value may not be picked up straight away; turning the flow off and on refreshes it.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`parameters('fullName')
concat(parameters('Site URL (cr123_SiteURL)'), '/Lists/Requests')`),
      note("The second line shows the kind of name the designer uses for an environment variable. Insert it from dynamic content rather than typing it.")
    ),
    section(
      "why",
      "Why use environment variables",
      ul(
        "**One flow, several environments.** Site addresses, list names, email addresses and thresholds change on import without editing the flow.",
        "**No hard-coded values to forget.** A deployment settings file sets them for each environment.",
        "**Shared with apps.** The same environment variable can feed a canvas app."
      ),
      p("See [environment variables in canvas apps and flows](/patterns/dataverse-environment-variables-canvas-apps-flows) and the [deployment settings generator](/tools/deployment-settings-generator).")
    )
  ],
  faqs: [
    { question: "How do I use an environment variable in a Power Automate expression?", answer: "Add the flow to a solution, create the environment variable in that solution, then pick it from dynamic content. The designer writes the parameters() expression." },
    { question: "Can I use parameters() in a flow outside a solution?", answer: "Environment variables need a solution-aware flow. Flows outside solutions have no parameters to read." }
  ],
  relatedExpressions: ["variables", "workflow", "concat"],
  relatedGuides: ["power-automate-solution-aware-cloud-flows"],
  relatedErrors: [],
  relatedPatterns: ["dataverse-environment-variables-canvas-apps-flows"],
  relatedTools: ["deployment-settings-generator", "power-automate-expression-builder"],
  sources: [wdlRef("parameters", "parameters() in the workflow expression reference"), { href: "https://learn.microsoft.com/en-us/power-apps/maker/data-platform/environmentvariables", label: "Environment variables overview" }]
};

export const workflowExpression: ExpressionPage = {
  slug: "workflow",
  name: "workflow",
  category: "Flow data: triggers, actions and variables",
  title: "workflow in Power Automate: flow name, run ID and a link to the run",
  description: "How the workflow expression returns details about the running flow in Power Automate, including its display name, environment and run ID, and how to build a link to the run for error emails.",
  keywords: ["Power Automate workflow()", "link to flow run Power Automate", "flow run URL expression", "flowDisplayName", "workflow run name"],
  published,
  updated: published,
  quickAnswer: "workflow() returns details about the flow that's running. workflow()?['tags']?['flowDisplayName'] is the flow's name, workflow()?['tags']?['environmentName'] its environment, workflow()?['name'] its ID and workflow()?['run']?['name'] this run's ID. Join them into a link so an error email takes you straight to the failed run.",
  syntax: "workflow()",
  parameters: [["(none)", "", "Read properties with `?['name']`, `?['run']` and `?['tags']`."]],
  returns: "An object.",
  watchOut: "The flow's ID in `name` isn't its display name. Use `tags/flowDisplayName` for the name people see.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`workflow()?['tags']?['flowDisplayName']    // "Expense approval"
workflow()?['tags']?['environmentName']    // the environment ID
workflow()?['name']                        // the flow ID
workflow()?['run']?['name']                // this run's ID`)
    ),
    section(
      "link",
      "Link to the run",
      code(`concat(
  'https://make.powerautomate.com/environments/',
  workflow()?['tags']?['environmentName'],
  '/flows/', workflow()?['name'],
  '/runs/', workflow()?['run']?['name']
)`),
      p("Put this in the catch block of a [try, catch and finally](/guides/power-automate-try-catch-finally-scope) so the alert email has a one-click link to the run history.")
    )
  ],
  faqs: [
    { question: "How do I get the flow name in a Power Automate expression?", answer: "workflow()?['tags']?['flowDisplayName']." },
    { question: "How do I link to the current flow run?", answer: "Join make.powerautomate.com/environments/, the environmentName tag, /flows/, workflow()?['name'], /runs/ and workflow()?['run']?['name'] with concat." }
  ],
  relatedExpressions: ["result", "actions-action", "concat", "parameters"],
  relatedGuides: ["power-automate-try-catch-finally-scope", "power-automate-flow-run-history-dataverse"],
  relatedErrors: [],
  relatedPatterns: ["power-automate-try-catch-scope-error-handling"],
  relatedTools: ["power-automate-expression-builder"],
  sources: [wdlRef("workflow", "workflow() in the workflow expression reference")]
};

export const resultExpression: ExpressionPage = {
  slug: "result",
  name: "result",
  category: "Flow data: triggers, actions and variables",
  title: "result in Power Automate: find what failed inside a scope",
  description: "How the result expression returns the status and outputs of every action inside a Scope, Apply to each or Do until in Power Automate, and how to pull out the failed ones for an error message.",
  keywords: ["Power Automate result()", "result scope Power Automate", "get error message from scope", "try catch Power Automate error details", "failed action details"],
  published,
  updated: published,
  quickAnswer: "result('Scope_name') returns an array with one entry for each top-level action inside a Scope, Apply to each or Do until, including its name, status, inputs and outputs. In a catch block, filter it for status Failed to find what broke and read its error message.",
  syntax: "result('<scopedActionName>')",
  parameters: [["`scopedActionName`", "Required", "The name of a Scope, Apply to each or Do until, with spaces replaced by underscores."]],
  returns: "An array of action records.",
  watchOut: "Only first-level actions appear. An action inside a Condition or Switch within the scope isn't listed on its own; its parent Condition is.",
  sections: [
    section(
      "catch",
      "Get the failed actions",
      p("Add a **Filter array** after the Try scope, set to run only when the scope fails:"),
      code(`// From:
result('Try')

// Condition (advanced mode):
@equals(item()?['status'], 'Failed')`),
      p("Then read the first failure's message:"),
      code(`first(body('Filter_array'))?['outputs']?['body']?['error']?['message']`)
    ),
    section(
      "fields",
      "What each record holds",
      table(
        ["Field", "Holds"],
        ["`name`", "The action's name"],
        ["`status`", "Succeeded, Failed, Skipped or TimedOut"],
        ["`inputs`, `outputs`", "What it was sent and returned"],
        ["`startTime`, `endTime`", "When it ran"]
      ),
      note("Error details vary by connector. Some put the message in `outputs.body.error.message`, others in `outputs.body.message`. Look at a failed run's raw output and adjust the path.")
    )
  ],
  faqs: [
    { question: "How do I get the error message from a failed scope in Power Automate?", answer: "Filter result('Scope_name') for items whose status is Failed, then read the outputs body's error message from the first match." },
    { question: "Why doesn't result() list an action inside my condition?", answer: "result() only returns the scope's first-level actions. Move the action out of the condition, or put the condition's branch in its own scope." }
  ],
  relatedExpressions: ["actions-action", "workflow", "first-last", "outputs"],
  relatedGuides: ["power-automate-try-catch-finally-scope"],
  relatedErrors: ["actionfailed-no-dependent-actions-succeeded"],
  relatedPatterns: ["power-automate-try-catch-scope-error-handling"],
  relatedTools: ["power-automate-expression-builder"],
  sources: [wdlRef("result", "result() in the workflow expression reference"), errorHandlingDoc]
};

export const addPropertyExpression: ExpressionPage = {
  slug: "addproperty-setproperty-removeproperty",
  name: "addProperty, setProperty and removeProperty",
  category: "Objects, URIs and XML",
  title: "addProperty and setProperty in Power Automate: change JSON objects",
  description: "How addProperty, setProperty and removeProperty add, change and remove properties on a JSON object in Power Automate expressions, including nested properties.",
  keywords: ["Power Automate setProperty", "addProperty Power Automate", "removeProperty", "update json object Power Automate", "add field to json Power Automate"],
  published,
  updated: published,
  quickAnswer: "addProperty(object, 'name', value) adds a property and fails if it already exists. setProperty(object, 'name', value) sets a property, adding it when it's missing. removeProperty(object, 'name') takes one away and returns the object unchanged if it isn't there. Each returns a new object, so save it in a Compose or variable.",
  syntax: `addProperty(<object>, '<property>', <value>)
setProperty(<object>, '<property>', <value>)
removeProperty(<object>, '<property>')`,
  parameters: [
    ["`object`", "Required", "The JSON object to change."],
    ["`property`", "Required", "The property name."],
    ["`value`", "Required (add, set)", "The new value."]
  ],
  returns: "The updated object.",
  watchOut: "For a nested property, wrap the inner call in setProperty on the parent. Otherwise you get back only the child object.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`addProperty(json('{"firstName":"Sophia","lastName":"Owen"}'), 'middleName', 'Anne')
// {"firstName":"Sophia","lastName":"Owen","middleName":"Anne"}

setProperty(variables('Order'), 'status', 'Shipped')
removeProperty(body('Get_row'), '@odata.etag')`)
    ),
    section(
      "nested",
      "Nested properties",
      code(`setProperty(
  variables('Order'),
  'customer',
  setProperty(variables('Order')?['customer'], 'email', 'jo@contoso.com')
)`),
      p("The inner call changes the customer object, and the outer call puts it back on the order.")
    ),
    section(
      "select",
      "Add a column to every row",
      p("A Select action in text mode can add a property to each record without a loop:"),
      code(`// Select, From: body('Get_items')?['value']
// Map (text mode):
setProperty(item(), 'Region', 'EMEA')`)
    ),
    section(
      "which",
      "Which one to use",
      table(
        ["You want", "Use"],
        ["Add a property that must be new", "addProperty"],
        ["Add or overwrite", "setProperty"],
        ["Drop a property", "removeProperty"],
        ["Set several at once", "[union](/expressions/union-intersection) with a small object"]
      )
    )
  ],
  faqs: [
    { question: "How do I update a value in a JSON object in Power Automate?", answer: "setProperty(object, 'name', newValue). Save the result in a Compose or Set variable, because the original isn't changed." },
    { question: "Why does addProperty fail?", answer: "The property already exists. Use setProperty, which adds or overwrites." }
  ],
  relatedExpressions: ["json", "union-intersection", "variables", "item-items"],
  relatedGuides: ["power-automate-parse-json-guide", "power-automate-data-operations-select-filter-join"],
  relatedErrors: [],
  relatedPatterns: [],
  relatedTools: ["power-automate-expression-builder"],
  sources: [
    wdlRef("addProperty", "addProperty() in the workflow expression reference"),
    wdlRef("setProperty", "setProperty() in the workflow expression reference"),
    wdlRef("removeProperty", "removeProperty() in the workflow expression reference")
  ]
};

export const uriPartsExpression: ExpressionPage = {
  slug: "uri-parts",
  name: "uriHost, uriPath, uriQuery, uriPathAndQuery, uriPort and uriScheme",
  category: "Objects, URIs and XML",
  title: "uriHost and uriPath in Power Automate: read parts of a URL",
  description: "How uriHost, uriPath, uriQuery, uriPathAndQuery, uriPort and uriScheme pull the parts out of a web address in Power Automate, such as a SharePoint site URL from a file link.",
  keywords: ["Power Automate uriHost", "uriPath Power Automate", "get site url from link Power Automate", "uriQuery", "parse url Power Automate"],
  published,
  updated: published,
  quickAnswer: "Each function returns one part of a URL. For https://contoso.com/docs/a.htm?id=7, uriHost gives contoso.com, uriPath gives /docs/a.htm, uriQuery gives ?id=7 and uriPathAndQuery gives the last two together. uriPort and uriScheme return the port number and protocol. Use them to split a link someone pasted into a form.",
  syntax: `uriHost('<uri>')
uriPath('<uri>')
uriQuery('<uri>')
uriPathAndQuery('<uri>')
uriPort('<uri>')
uriScheme('<uri>')`,
  parameters: [["`uri`", "Required", "A full web address."]],
  returns: "A string, or an integer for uriPort.",
  watchOut: "uriQuery keeps the leading `?`. Remove it with `slice(uriQuery(url), 1)` before you split the query into pairs.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`uriHost('https://www.localhost.com:8080')                            // "www.localhost.com"
uriPath('https://www.contoso.com/catalog/shownew.htm?date=today')    // "/catalog/shownew.htm"
uriQuery('https://www.contoso.com/catalog/shownew.htm?date=today')   // "?date=today"
uriPort('https://www.localhost:8080')                                // 8080`)
    ),
    section(
      "sharepoint",
      "Site address from a SharePoint link",
      p("A link to a file holds the site address. Build it from the host and the first two path segments:"),
      code(`// Link: https://contoso.sharepoint.com/sites/HR/Shared Documents/Policy.docx
concat(
  'https://', uriHost(variables('Link')), '/',
  split(uriPath(variables('Link')), '/')[1], '/',
  split(uriPath(variables('Link')), '/')[2]
)`),
      p("uriPath starts with `/`, so item 0 of the split is empty and the site segments are items 1 and 2.")
    ),
    section(
      "query",
      "Read one value from a query string",
      p("There's no function to read a query value by name. Split after the name, then cut at the next `&`:"),
      code(`// The value of id in ?id=42&mode=edit
first(split(last(split(uriQuery(variables('Url')), 'id=')), '&'))`)
    )
  ],
  faqs: [
    { question: "How do I get the domain from a URL in Power Automate?", answer: "Use uriHost(url). It returns the host name without the protocol or path." },
    { question: "What does uriPath return when there's no path?", answer: "A single / character." }
  ],
  relatedExpressions: ["uricomponent", "split", "substring-slice", "concat"],
  relatedGuides: ["power-automate-send-http-request-to-sharepoint"],
  relatedErrors: [],
  relatedPatterns: [],
  relatedTools: ["power-automate-expression-builder"],
  sources: [
    wdlRef("uriHost", "uriHost() in the workflow expression reference"),
    wdlRef("uriPath", "uriPath() in the workflow expression reference"),
    wdlRef("uriQuery", "uriQuery() in the workflow expression reference"),
    wdlRef("uriPathAndQuery", "uriPathAndQuery() in the workflow expression reference"),
    wdlRef("uriPort", "uriPort() in the workflow expression reference"),
    wdlRef("uriScheme", "uriScheme() in the workflow expression reference")
  ]
};

export const xmlXpathExpression: ExpressionPage = {
  slug: "xml-xpath",
  name: "xml and xpath",
  category: "Objects, URIs and XML",
  title: "xml and xpath in Power Automate: read values from XML",
  description: "How xml turns text into XML and xpath picks nodes and values out of it in Power Automate, with examples for text values, attributes, counts and namespaces.",
  keywords: ["Power Automate xpath", "Power Automate xml", "parse xml Power Automate", "xpath text()", "xpath namespace Power Automate"],
  published,
  updated: published,
  quickAnswer: "xml('text') turns XML text, or a JSON object with one root property, into XML. xpath(xml(text), '/root/item/name/text()') returns the values that match the path, as an array. Use [1] or last() in the path for one match, and count() or sum() for totals. Microsoft notes xpath supports what the .NET XPath library supports.",
  syntax: `xml('<value>')
xpath(<xml>, '<xpath>')`,
  parameters: [
    ["`value`", "Required (xml)", "XML text, or a JSON object with exactly one root property that isn't an array."],
    ["`xml`", "Required (xpath)", "The XML to search, usually `xml(...)`."],
    ["`xpath`", "Required (xpath)", "The XPath expression."]
  ],
  returns: "xml returns XML. xpath returns an array of matches, one node or value when only one matches, or a number for functions such as count().",
  watchOut: "XML with a default namespace, common in SOAP and Office files, matches nothing with a plain path. Use `local-name()` in the path.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`// <produce><item><name>Gala</name>...</item><item><name>Honeycrisp</name>...</item></produce>
xpath(xml(outputs('Compose_xml')), '/produce/item/name/text()')     // ["Gala", "Honeycrisp"]
xpath(xml(outputs('Compose_xml')), '/produce/item/name[1]')         // the first name node
xpath(xml(outputs('Compose_xml')), 'count(/produce/item)')          // 2`)
    ),
    section(
      "text",
      "Values, not nodes",
      p("A path ending in an element name returns XML nodes, which look like base64 objects in the run history. End the path with `/text()` to get the text inside, or wrap a single match in `string(...)` within the XPath:"),
      code(`xpath(xml(outputs('Compose_xml')), 'string(/order/customer/email)')`)
    ),
    section(
      "namespace",
      "XML with namespaces",
      code(`xpath(xml(body('HTTP')), '//*[local-name()="OrderId"]/text()')`),
      p("`local-name()` matches the element whatever namespace it's in. The [XML and XPath pattern](/patterns/xml-xpath-parse-power-automate) has a full flow.")
    ),
    section(
      "json",
      "When to convert to JSON instead",
      p("For small, predictable XML, [json(xml(...))](/expressions/json) gives an object you can read with ?['name']. Microsoft warns the JSON shape changes with the input, such as one child against several, so xpath is safer when the XML varies.")
    )
  ],
  faqs: [
    { question: "How do I get a value from XML in Power Automate?", answer: "Use xpath(xml(yourText), '/path/to/element/text()'). Take the first result with first() or use string(...) inside the XPath for a single value." },
    { question: "Why does my xpath return nothing?", answer: "The XML probably has a namespace. Use //*[local-name()=\"ElementName\"] in the path." }
  ],
  relatedExpressions: ["json", "array", "first-last", "string"],
  relatedGuides: ["power-automate-http-quick-start"],
  relatedErrors: [],
  relatedPatterns: ["xml-xpath-parse-power-automate"],
  relatedTools: ["power-automate-expression-builder"],
  sources: [wdlRef("xml", "xml() in the workflow expression reference"), wdlRef("xpath", "xpath() in the workflow expression reference")]
};

export const flowDataExpressions: ExpressionPage[] = [
  triggerBodyExpression,
  bodyExpression,
  outputsExpression,
  actionsExpression,
  itemExpression,
  iterationIndexesExpression,
  variablesExpression,
  parametersExpression,
  workflowExpression,
  resultExpression,
  addPropertyExpression,
  uriPartsExpression,
  xmlXpathExpression
];
