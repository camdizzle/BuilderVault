import { automateDoc, canvasDoc, code, learnDoc, note, ol, p, table, ul } from "../guides/types";
import type { ErrorPage } from "./types";

// Checked on 2026-12-01 against the expression functions reference for Azure Logic Apps and Power Automate
// (int, isInt, float, first, coalesce, length, empty), Power Automate limits and configuration (message size
// 100 MB, 1 GB with chunking), handling large messages with chunking, the Power Fx formula reference and the
// canvas app formula docs.

const dates = { published: "2026-12-01", updated: "2026-12-01" };
const flow = { ...dates, product: "Power Automate" as const };
const app = { ...dates, product: "Power Apps" as const };

const expressionsDoc = learnDoc("azure/logic-apps/expression-functions-reference", "Reference for functions in workflow expressions");
const limitsDoc = automateDoc("limits-and-config", "Limits and configuration in Power Automate");
const chunkingDoc = learnDoc("azure/logic-apps/logic-apps-handle-large-messages", "Handle large messages using chunking");
const dataOperationsDoc = automateDoc("data-operations", "Use data operations in Power Automate");
const sharePointConnectorDoc = learnDoc("connectors/sharepointonline", "SharePoint connector reference");
const formulasDoc = canvasDoc("working-with-formulas", "Get started with formulas in canvas apps");
const operatorsDoc = learnDoc("power-platform/power-fx/reference/operators", "Power Fx operators and identifiers");

const requiresPropertyNull: ErrorPage = {
  ...flow,
  slug: "api-operation-requires-property-of-type-string-but-is-of-type-null",
  message: "The 'inputs.parameters' of workflow operation 'Create_item' of type 'OpenApiConnection' is not valid. Error details: The API operation 'PostItem' requires the property 'item/Title' to be of type 'String' but is of type 'Null'.",
  title: "Fix \"requires the property to be of type 'String' but is of type 'Null'\" in Power Automate",
  shortTitle: "Requires the property ... but is of type 'Null'",
  description: "Why a SharePoint, Dataverse or other connector action fails because a required field was empty for this run, and how to send a default value or skip the action.",
  keywords: [
    "requires the property to be of type String but is of type Null",
    "inputs.parameters of workflow operation is not valid",
    "OpenApiConnection is not valid",
    "Create item required field empty Power Automate",
    "is of type 'Null' Power Automate",
    "PostItem requires the property"
  ],
  quickAnswer: "A required field in the action received an empty value on this run. The property after requires the property is the field, and item/Title means the Title field of the item. Open the failed run, find the dynamic content you mapped to that field, and either make sure it always has a value or wrap it in coalesce() with a default, such as coalesce(triggerBody()?['Title'], 'No title'). If an empty value means the row shouldn't be created, add a condition before the action instead.",
  variants: [
    "The API operation 'PatchItem' requires the property 'item/Title' to be of type 'String' but is of type 'Null'.",
    "The API operation 'CreateRecord' requires the property 'item/subject' to be of type 'String' but is of type 'Null'.",
    "requires the property 'body/Subject' to be of type 'String' but is of type 'Null'",
    "requires the property 'item/Amount' to be of type 'Number' but is of type 'String'",
    "The 'inputs.parameters' of workflow operation 'Update_item' of type 'OpenApiConnection' is not valid."
  ],
  meaning: [
    p("Connector actions describe each field they accept, including its type and whether it is required. Before the call is sent, the flow checks the values you mapped against that description. The error says one field failed the check."),
    table(
      ["Part of the message", "What it tells you"],
      ["`workflow operation 'Create_item'`", "The action in your flow, as named in the run history"],
      ["`API operation 'PostItem'`", "The connector's own name for the operation"],
      ["`property 'item/Title'`", "The field: Title, inside the item being sent"],
      ["`of type 'String' but is of type 'Null'`", "The field needs text and got nothing"]
    ),
    p("The same check fails when a field gets the wrong type, such as text in a Number column. Then the message ends with `but is of type 'String'` instead of `'Null'`.")
  ],
  causes: [
    ol(
      "The dynamic content mapped to the field was empty for this run, for example a Forms question that wasn't answered or a SharePoint column left blank.",
      "The value comes from an expression that returned null, such as a property that doesn't exist in this item.",
      "The field was filled from an earlier action that found nothing, such as a Get items that returned no rows.",
      "A number or date field was given text, for example a value read from Excel, which the Excel connector returns as text."
    )
  ],
  fixes: [
    p("**Find the empty value.** Open the failed run, select the failing action and look at its inputs. The field named in the message is missing or blank. Then look at the action that produced the value to see why."),
    p("**Send a default when the value can be empty.** Replace the dynamic content with an expression:"),
    code(`coalesce(triggerBody()?['Title'], 'No title')

// For a number field, convert and default in one step
int(coalesce(body('Get_response_details')?['r1a2b3'], '0'))`, "Expressions"),
    p("**Skip the action when there is nothing to send.** Add a **Condition** before it that checks the value isn't empty, using `empty()`, and put the action in the **True** branch."),
    p("**Fix a type mismatch.** If the message ends with `but is of type 'String'`, convert the value: `int()` or `float()` for numbers, and a date in ISO 8601 format for date fields. See [numbers in Power Automate](/guides/power-automate-numbers-int-float-decimal).")
  ],
  prevention: [
    ul(
      "Make the source field required where you can, for example the Forms question or the SharePoint column.",
      "Use `coalesce()` for any optional value that feeds a required field.",
      "Test the flow with a record that leaves every optional field empty before you share it."
    )
  ],
  faqs: [
    { question: "What does item/Title mean in a Power Automate error?", answer: "It names the field. item is the record being sent to SharePoint, and Title is the column. For other connectors the first part may be body or the table's name." },
    { question: "Why did the flow work yesterday and fail today?", answer: "The field had a value in earlier runs. Today's trigger or earlier action produced an empty value for it. Add a default with coalesce or a condition that skips the action." },
    { question: "Can I make a SharePoint required column accept an empty value from a flow?", answer: "No. A required column needs a value whatever sends it. Send a default, or change the column so it isn't required." }
  ],
  relatedTools: ["power-automate-expression-builder"],
  relatedPatterns: ["coalesce-empty-null-handling-power-automate"],
  relatedLinks: [
    { href: "/guides/troubleshoot-failed-flow-run", label: "Troubleshoot a failed flow run" },
    { href: "/guides/power-automate-numbers-int-float-decimal", label: "Numbers in Power Automate" }
  ],
  relatedErrors: ["template-function-expects-string-provided-value-null", "parse-json-schema-validation-failed-expected-string-got-null", "field-title-is-required-power-apps"],
  sources: [expressionsDoc, sharePointConnectorDoc]
};

const arrayIndexOutOfBounds: ErrorPage = {
  ...flow,
  slug: "array-index-0-is-outside-bounds-0-1-of-array-power-automate",
  message: "InvalidTemplate. Unable to process template language expressions in action 'Compose' inputs at line '0' and column '0': 'The template language expression 'body('Get_items')?['value'][0]' cannot be evaluated because array index '0' is outside bounds (0, -1) of array.",
  title: "Fix \"array index '0' is outside bounds (0, -1) of array\" in Power Automate",
  shortTitle: "Array index '0' is outside bounds (0, -1)",
  description: "Why a flow fails when it reads the first item of an empty array, such as a Get items or List rows that found nothing, and how to handle no results safely.",
  keywords: [
    "array index 0 is outside bounds (0, -1) of array",
    "outside bounds of array Power Automate",
    "Get items returned no results",
    "first item of empty array Power Automate",
    "value[0] error flow",
    "cannot be evaluated because array index"
  ],
  quickAnswer: "The expression reads item 0, the first item, of an array that is empty. Bounds (0, -1) means the array has no items. This usually happens after a Get items, List rows or Filter array that found nothing. Use first() instead of [0], which returns null for an empty array, and check whether anything was found with empty() or length() before you use the result.",
  variants: [
    "cannot be evaluated because array index '0' is outside bounds (0, -1) of array.",
    "cannot be evaluated because array index '1' is outside bounds (0, 0) of array.",
    "The template language expression 'outputs('List_rows')?['body/value'][0]?['accountid']' cannot be evaluated because array index '0' is outside bounds (0, -1) of array."
  ],
  meaning: [
    p("`[0]` asks for the first item in an array. The two numbers in brackets are the lowest and highest positions the array actually has. `(0, -1)` means there are none, because the highest position is below the lowest. `(0, 0)` means there is one item, so asking for `[1]` fails."),
    p("Square-bracket indexes don't forgive a missing item, even with the question mark operator. The question mark only protects property names, not positions.")
  ],
  causes: [
    ol(
      "A **Get items**, **List rows** or **Filter array** returned no rows for this run, often because a filter query matched nothing.",
      "The flow expects one match per run, such as a lookup by email, and this time there was none.",
      "`split()` produced fewer parts than the expression expects, such as `split(x, '-')[1]` on text without a dash."
    )
  ],
  fixes: [
    p("**Use first() for the first item.** It returns null instead of failing when the array is empty, and the question mark then keeps the property read safe:"),
    code(`first(body('Get_items')?['value'])?['Title']

// Dataverse List rows
first(outputs('List_rows')?['body/value'])?['accountid']`, "Expressions"),
    p("**Decide what an empty result should do.** Add a **Condition** after the lookup that checks whether anything was found, and handle both branches:"),
    code(`empty(body('Get_items')?['value'])        // true when nothing was found
length(body('Get_items')?['value'])       // number of rows`, "Condition left side"),
    p("**For split, check the count first.** `length(split(variables('Code'), '-'))` tells you how many parts there are before you read `[1]`.")
  ],
  prevention: [
    ul(
      "Prefer `first()` and `last()` over `[0]` whenever an array can be empty.",
      "Set **Top Count** to 1 on a lookup that should return one row, and still handle zero rows.",
      "Test the flow with a value that matches nothing."
    )
  ],
  faqs: [
    { question: "What does outside bounds (0, -1) mean?", answer: "The array is empty. The numbers are the lowest and highest positions available, and -1 as the highest means there are no items at all." },
    { question: "Why doesn't the question mark stop this error?", answer: "The question mark operator returns null for a missing property name. It doesn't apply to a numeric index. Use first() instead of [0]." },
    { question: "Does first() fail on an empty array?", answer: "No. It returns null, so a following ?['Column'] also returns null instead of failing." }
  ],
  relatedTools: ["power-automate-expression-builder", "odata-filter-query-builder"],
  relatedPatterns: ["coalesce-empty-null-handling-power-automate", "filter-array-instead-of-apply-to-each"],
  relatedLinks: [
    { href: "/guides/power-automate-expressions-explained", label: "Read and write flow expressions" },
    { href: "/guides/power-automate-data-operations-select-filter-join", label: "Data operations in a flow" }
  ],
  relatedErrors: ["invalidtemplate-unable-to-process-template-language-expressions", "foreach-expression-result-must-be-valid-array", "property-cannot-be-selected-power-automate"],
  sources: [expressionsDoc]
};

const bufferSize: ErrorPage = {
  ...flow,
  slug: "cannot-write-more-bytes-to-buffer-maximum-buffer-size-104857600",
  message: "Cannot write more bytes to the buffer than the configured maximum buffer size: 104857600.",
  title: "Fix \"Cannot write more bytes to the buffer than the configured maximum buffer size: 104857600\"",
  shortTitle: "Maximum buffer size: 104857600",
  description: "Why a flow fails when an action's content passes 100 MB, such as a large file or a huge Get items response, and the ways around it: chunking, smaller requests or another tool.",
  keywords: [
    "Cannot write more bytes to the buffer",
    "maximum buffer size 104857600",
    "Power Automate 100 MB limit",
    "Power Automate large file",
    "chunking Power Automate",
    "flow file too large"
  ],
  quickAnswer: "The action's content went over 100 MB, the Power Automate message size limit. 104857600 bytes is exactly 100 MB. Usually this is a large file read with Get file content, or a response that returns too many rows or columns. Copy large files with SharePoint or OneDrive copy actions instead of reading the content, turn on chunking where the action supports it, or request less data with filters, Select columns and Top Count.",
  variants: [
    "BadRequest. Http request failed as there is an error: 'Cannot write more bytes to the buffer than the configured maximum buffer size: 104857600.'.",
    "Cannot write more bytes to the buffer than the configured maximum buffer size"
  ],
  meaning: [
    p("Power Automate holds an action's inputs and outputs in memory while the flow runs. Microsoft documents the message size limit as 100 MB, and 1 GB for actions that support chunking. The error appears when content passes the 100 MB limit."),
    note("Microsoft notes that the whole payload counts, not only the file, so a file a little under 100 MB can still fail once it is encoded and wrapped in a request.")
  ],
  causes: [
    ol(
      "**Get file content** on a file larger than about 100 MB, for example a video or a large export.",
      "Sending a large file on as an email attachment or into another connector.",
      "A **Get items**, **List rows** or HTTP request that returns thousands of rows with many columns, especially with pagination turned on.",
      "An HTTP action downloading a large response without chunking."
    )
  ],
  fixes: [
    p("**Don't read a large file's content if you only need to move it.** **Copy file** and **Move file** in SharePoint and OneDrive move the file on the server, so its content never passes through the flow. See [copy or move SharePoint files](/guides/power-automate-copy-move-sharepoint-files)."),
    p("**Turn on chunking where it is offered.** Select the action, open **Settings**, and turn on **Allow chunking** under content transfer, if the action has it. Chunked content can be up to 1 GB, but only actions that support chunking can use it, and triggers never chunk."),
    p("**Ask for less data.** Use a Filter Query and **Top Count** in Get items and List rows, plus **Select columns** in Dataverse or **Limit Columns by View** in SharePoint, so each response holds only what you need. Process large lists in pages rather than one huge response."),
    p("**Send a link instead of a file.** Share a link to the file in the email instead of attaching it."),
    p("**Use another tool for very large files.** Azure Logic Apps, an Azure Function or Azure Data Factory handle large content better than a cloud flow.")
  ],
  prevention: [
    table(
      ["Limit", "Value"],
      ["Message size", "100 MB"],
      ["Message size with chunking", "1 GB, only on actions that support it"],
      ["Chunking on triggers", "Not supported"]
    ),
    ul("Check file sizes in a condition before reading content, using the file's Size property, and handle large files another way.")
  ],
  faqs: [
    { question: "What is 104857600 in a Power Automate error?", answer: "It is 100 MB in bytes, the message size limit for a cloud flow action." },
    { question: "How do I move a file larger than 100 MB with Power Automate?", answer: "Use Copy file or Move file in SharePoint or OneDrive, which copy on the server without reading the content into the flow." },
    { question: "Does chunking work on every action?", answer: "No. Only actions that support chunking can use it, and triggers don't support it. Other actions still fail above 100 MB." }
  ],
  relatedTools: [],
  relatedPatterns: ["excel-list-rows-large-table-filter-power-automate"],
  relatedLinks: [
    { href: "/guides/power-automate-limits", label: "Power Automate limits" },
    { href: "/guides/power-automate-copy-move-sharepoint-files", label: "Copy or move SharePoint files" }
  ],
  relatedErrors: ["office-scripts-response-payload-size-exceeded-limit", "exceeds-list-view-threshold-power-automate"],
  sources: [limitsDoc, chunkingDoc]
};

const intConversion: ErrorPage = {
  ...flow,
  slug: "template-function-int-invoked-with-parameter-not-valid-cannot-be-converted",
  message: "Unable to process template language expressions in action 'Compose' inputs at line '0' and column '0': 'The template language function 'int' was invoked with a parameter that is not valid. The value cannot be converted to the target type.'.",
  title: "Fix \"The template language function 'int' was invoked with a parameter that is not valid\"",
  shortTitle: "int() was invoked with a parameter that is not valid",
  description: "Why int() and float() fail in a flow when the text has decimals, spaces, currency symbols or nothing at all, and the conversion to use for each case.",
  keywords: [
    "The template language function 'int' was invoked with a parameter that is not valid",
    "The value cannot be converted to the target type",
    "int() error Power Automate",
    "float() error Power Automate",
    "convert string to number Power Automate",
    "int decimal string Power Automate"
  ],
  quickAnswer: "int() only accepts text that is a whole number, such as '42'. It fails on '42.5', '£42', '42 items', '1,200' and on an empty value. Use float() for numbers with decimals or thousands separators, remove symbols and words first, and check the value with isInt() or isFloat() before converting it.",
  variants: [
    "The template language function 'float' was invoked with a parameter that is not valid. The value cannot be converted to the target type.",
    "The template language function 'int' expects its parameter to be a string or an integer. The provided value is of type 'Null'.",
    "The template language function 'int' was invoked with a parameter that is not valid."
  ],
  meaning: [
    p("`int()` turns the text version of a whole number into a number. `float()` does the same for numbers with decimals. When the text isn't a number in the format the function expects, the conversion fails with this message."),
    p("It is common with values read from Excel, Forms or an API, because those often arrive as text, sometimes with currency symbols, units or decimals.")
  ],
  causes: [
    table(
      ["Value", "int()", "Use instead"],
      ["`'42'`", "42", "Nothing to change"],
      ["`'42.5'`", "Fails", "`float('42.5')`"],
      ["`'42 items'`", "Fails", "`int(replace(x, ' items', ''))`"],
      ["`'£42'`", "Fails", "`float(replace(x, '£', ''))`"],
      ["`''` or null", "Fails", "`int(coalesce(x, '0'))`, or check with `empty()` first"],
      ["`'1,200'`", "Fails", "`float('1,200')`, which accepts thousands separators"]
    )
  ],
  fixes: [
    p("**Look at the exact value.** Open the failed run and check the input to the action. A value that looks like a number may have a symbol, a word or a decimal."),
    p("**Clean and convert:**"),
    code(`// Whole number from text that may be empty
int(coalesce(outputs('Get_row')?['body/Quantity'], '0'))

// Decimal or thousands separator
float(replace(outputs('Get_row')?['body/Price'], '£', ''))

// Text in a European format, such as 1.234,50
float(outputs('Get_row')?['body/Price'], 'de-DE')`, "Expressions"),
    p("**Check before converting** when bad data is possible. `isInt()` and `isFloat()` return true or false, so a condition can route bad values to a notification instead of failing the run.")
  ],
  prevention: [
    ul(
      "Use `float()` for anything that might have decimals. Use `int()` only for counts and IDs.",
      "Set the data type at the source where you can, for example a Number column instead of a text column.",
      "Read [numbers in Power Automate](/guides/power-automate-numbers-int-float-decimal) for int, float, decimal and rounding."
    )
  ],
  faqs: [
    { question: "Why does int('12.5') fail in Power Automate?", answer: "int() only converts whole numbers. Use float('12.5') for a number with decimals." },
    { question: "How do I convert an empty value to 0 in a flow?", answer: "Wrap it in coalesce with a default: int(coalesce(value, '0')). An empty string isn't null, so for text columns check with empty() as well." },
    { question: "Can float() read numbers with a comma as the decimal separator?", answer: "Yes. Pass a locale as the second argument, for example float('1.234,5', 'de-DE')." }
  ],
  relatedTools: ["power-automate-expression-builder"],
  relatedPatterns: ["coalesce-empty-null-handling-power-automate", "excel-date-serial-number-power-automate"],
  relatedLinks: [
    { href: "/guides/power-automate-numbers-int-float-decimal", label: "Numbers in Power Automate" },
    { href: "/guides/power-automate-excel-quick-start", label: "Excel connector quick start" }
  ],
  relatedErrors: ["variable-cannot-be-initialized-or-updated-with-value-of-type", "template-function-expects-string-provided-value-null", "invalidtemplate-unable-to-process-template-language-expressions"],
  sources: [expressionsDoc]
};

const notDefinedInTemplate: ErrorPage = {
  ...flow,
  slug: "actions-referenced-by-inputs-are-not-defined-in-the-template",
  message: "Flow save failed with code 'InvalidTemplate' and message 'The template validation failed: 'The action(s) 'Get_items' referenced by 'inputs' in action 'Compose' are not defined in the template.'.'.",
  title: "Fix \"The action(s) referenced by 'inputs' are not defined in the template\" when saving a flow",
  shortTitle: "Action referenced by 'inputs' is not defined in the template",
  description: "Why a flow won't save because an action uses output from an action that was deleted, renamed, or isn't guaranteed to run first, and how to fix the reference.",
  keywords: [
    "referenced by inputs in action are not defined in the template",
    "Flow save failed with code InvalidTemplate",
    "The template validation failed",
    "repetition action referenced by inputs",
    "action not defined in the template Power Automate",
    "Power Automate flow won't save"
  ],
  quickAnswer: "An action uses output from another action that the flow can't be sure has run. The action may have been deleted or renamed, or it sits in another branch of a condition, in a parallel branch, or inside a loop the action isn't in. Find the expression or dynamic content that names the action in the message, and either point it at an action that always runs earlier, or move the action so it runs after the one it uses.",
  variants: [
    "The template validation failed: 'The repetition action(s) 'Apply_to_each' referenced by 'inputs' in action 'Compose' are not defined in the template.'",
    "The action(s) 'Get_item' referenced by 'inputs' in action 'Send_an_email' are not defined in the template.",
    "referenced by 'runAfter' in action are not defined in the template",
    "Flow save failed with code 'InvalidTemplate' and message 'The template validation failed"
  ],
  meaning: [
    p("When you save, Power Automate checks that every action reference points at an action that runs before it on every path. If it can't prove that, it refuses to save."),
    p("The first name in the message is the action being referred to. The second is the action holding the reference. The repetition variant means `items('Apply_to_each')` is used outside that loop.")
  ],
  causes: [
    ol(
      "The referenced action was deleted, or renamed after the expression was written by hand. Expressions keep the old name.",
      "The action is in one branch of a **Condition** or **Switch**, and the reference is in the other branch or after the condition.",
      "The action is in a **parallel branch**, so the flow can't be sure it finished first.",
      "`items('Apply_to_each')` or loop dynamic content is used in an action outside that loop.",
      "Pasted or copied actions still refer to actions in the flow they came from."
    )
  ],
  fixes: [
    ol(
      "Note the two action names in the message.",
      "Open the action holding the reference and find the expression or dynamic content that names the first action. Use **Peek code** if you can't find it.",
      "If the action was renamed, update the expression to the new name. In expressions spaces become underscores, so Get items is `Get_items`.",
      "If it is in another branch, move the referencing action so it runs after the condition, and read the value in a way that works on both paths, such as a variable set in each branch.",
      "If it is inside a loop, move the action into the loop, or collect the values with **Append to array variable** inside the loop and use the variable after it.",
      "Save again."
    ),
    note("Run after settings count too. If an action is set to run after a failed or skipped action, references to anything that might not have run are rejected.")
  ],
  prevention: [
    ul(
      "Rename actions before you write expressions that refer to them.",
      "Pick values from dynamic content where possible. It follows renames, and hand-written expressions don't.",
      "Set a variable in each branch when a value can come from either branch."
    )
  ],
  faqs: [
    { question: "Why won't my flow save after I renamed an action?", answer: "Expressions you typed still use the old name. Find them, usually with Peek code, and update them to the new name with underscores for spaces." },
    { question: "How do I use a value from inside an Apply to each after the loop?", answer: "Use Append to array variable inside the loop, then use the variable after the loop. Outputs of actions inside a loop can't be referenced from outside it." }
  ],
  relatedTools: ["power-automate-expression-builder"],
  relatedPatterns: ["apply-to-each-concurrency-variables-power-automate"],
  relatedLinks: [
    { href: "/guides/power-automate-expressions-explained", label: "Read and write flow expressions" },
    { href: "/guides/power-automate-try-catch-finally-scope", label: "Try, catch and finally with Scope" }
  ],
  relatedErrors: ["invalidtemplate-unable-to-process-template-language-expressions", "the-expression-is-invalid-power-automate"],
  sources: [expressionsDoc]
};

const fromMustBeArray: ErrorPage = {
  ...flow,
  slug: "from-property-value-in-select-or-query-action-must-be-an-array",
  message: "The 'from' property value in the 'select' action inputs is of type 'Object'. The value must be an array.",
  title: "Fix \"The 'from' property value in the 'select' action inputs ... must be an array\"",
  shortTitle: "Select or Filter array: the 'from' value must be an array",
  description: "Why Select and Filter array fail when From gets a whole response object or an empty value instead of the array inside it, and the expression to use for SharePoint, Dataverse and HTTP results.",
  keywords: [
    "The from property value in the select action inputs",
    "The value must be an array",
    "Filter array from must be an array",
    "query action inputs is of type Object",
    "Select action error Power Automate",
    "is of type 'Null'. The value must be an array"
  ],
  quickAnswer: "The From box of a Select or Filter array action received a single object, or nothing, instead of a list. Filter array is called query in the error. Most often From holds the whole response from Get items, List rows or HTTP, and the list is inside it under value. Point From at the array itself, such as body('Get_items')?['value'], and use coalesce() if it can be empty.",
  variants: [
    "The 'from' property value in the 'query' action inputs is of type 'Object'. The value must be an array.",
    "The 'from' property value in the 'select' action inputs is of type 'Null'. The value must be an array.",
    "The 'from' property value in the 'query' action inputs is of type 'String'. The value must be an array.",
    "The 'from' property value in the 'select' action inputs is of type 'Null'. The value must be of type 'Array'."
  ],
  meaning: [
    p("**Select** and **Filter array** work on an array, a list of items. In the run's code, Select is a `select` action and Filter array is a `query` action, so the message names one of those. The type after `is of type` is what From actually received."),
    table(
      ["Type in the message", "What From got"],
      ["`'Object'`", "A whole response or a single record, not the list inside it"],
      ["`'Null'`", "Nothing, because the property doesn't exist or an earlier action returned nothing"],
      ["`'String'`", "Text, such as a JSON string that hasn't been parsed"]
    )
  ],
  causes: [
    ol(
      "From uses the body of Get items, List rows or an HTTP action, which is an object holding the list under `value`.",
      "From uses one record, such as the output of Get item.",
      "From reads a property that doesn't exist for this run, so it is null.",
      "From holds JSON text, for example from a Compose or a variable of type string."
    )
  ],
  fixes: [
    p("**Point From at the array.** Use the expression for your source:"),
    code(`// SharePoint Get items
body('Get_items')?['value']

// Dataverse List rows
outputs('List_rows')?['body/value']

// HTTP returning { "results": [ ... ] }
body('HTTP')?['results']

// Allow for an empty result
coalesce(body('Get_items')?['value'], json('[]'))

// JSON held as text
json(variables('ItemsJson'))`, "From expressions"),
    p("In the dynamic content list, pick the item labelled **value** or **body/value** rather than **Body**.")
  ],
  prevention: [
    ul(
      "Check the raw output in a run to see where the array sits before you write From.",
      "Use `coalesce(..., json('[]'))` when the source can return nothing, so the action gets an empty array instead of null."
    )
  ],
  faqs: [
    { question: "What is the 'query' action in a Power Automate error?", answer: "It is Filter array. The run's code calls it a query action, and Select is called a select action." },
    { question: "Why does Select say my Get items output is an object?", answer: "The Get items body is an object that holds the list under value. Use body('Get_items')?['value'] in From." }
  ],
  relatedTools: ["power-automate-expression-builder", "parse-json-schema-generator"],
  relatedPatterns: ["filter-array-instead-of-apply-to-each", "chunk-array-into-batches-power-automate"],
  relatedLinks: [
    { href: "/guides/power-automate-data-operations-select-filter-join", label: "Data operations in a flow" },
    { href: "/guides/filter-query-vs-filter-array-vs-condition", label: "Filter Query, Filter array or Condition" }
  ],
  relatedErrors: ["foreach-expression-result-must-be-valid-array", "create-csv-table-columns-must-be-specified-power-automate", "array-index-0-is-outside-bounds-0-1-of-array-power-automate"],
  sources: [dataOperationsDoc, expressionsDoc]
};

const unexpectedCharacters: ErrorPage = {
  ...app,
  slug: "unexpected-characters-formula-contains-eof-where-parenclose-is-expected",
  message: "Unexpected characters. The formula contains 'Eof' where 'ParenClose' is expected.",
  title: "Fix \"The formula contains 'Eof' where 'ParenClose' is expected\" in Power Apps",
  shortTitle: "Formula contains 'Eof' where 'ParenClose' is expected",
  description: "What Eof, ParenClose, CurlyClose and the other tokens in a Power Fx syntax error mean, and how to find the missing bracket, quote or separator in a long formula.",
  keywords: [
    "The formula contains Eof where ParenClose is expected",
    "Unexpected characters Power Apps",
    "Eof ParenClose Power Apps",
    "Expected operator Power Apps",
    "Characters are used in the formula in an unexpected way",
    "Power Fx syntax error missing bracket"
  ],
  quickAnswer: "Eof means end of formula, and ParenClose means a closing bracket. The formula ended while a bracket was still open, so a ) is missing somewhere. Format the formula so each function call is on its own lines, then count brackets inside each one. The same error with CurlyClose means a } is missing from a record, and BracketClose means a ] is missing from a table.",
  variants: [
    "Unexpected characters. Characters are used in the formula in an unexpected way.",
    "Unexpected characters. The formula contains 'Eof' where 'CurlyClose' is expected.",
    "Unexpected characters. The formula contains 'ParenClose' where 'Eof' is expected.",
    "Unexpected characters. The formula contains 'Comma' where 'ParenClose' is expected.",
    "Expected operator. We expect an operator such as +, *, or & at this point in the formula."
  ],
  meaning: [
    p("Power Apps reads a formula as a series of tokens. The message names the token it found and the one it expected at that point."),
    table(
      ["Token", "Means"],
      ["`Eof`", "End of formula"],
      ["`ParenClose`", "A closing round bracket `)`"],
      ["`CurlyClose`", "A closing curly bracket `}`, ending a record"],
      ["`BracketClose`", "A closing square bracket `]`, ending a table"],
      ["`Comma`", "An argument separator, `,` or `;` in some regions"]
    ),
    p("`Eof where ParenClose is expected` means a bracket was never closed. `ParenClose where Eof is expected` is the reverse: there is one `)` too many.")
  ],
  causes: [
    ol(
      "A closing bracket is missing, usually at the end of a nested `If`, `Patch` or `Filter`.",
      "A quote is missing, so the rest of the formula is read as text and the brackets inside it don't count.",
      "A comma is missing between arguments, or a semicolon is used where a comma belongs, which gives Expected operator.",
      "A formula copied from a site that uses another region's separators, `;` and `;;`.",
      "Curly quotes from Word or email instead of straight quotes."
    )
  ],
  fixes: [
    ol(
      "Select **Format text** in the formula bar. If formatting fails, the problem is in the syntax and not in a name or type.",
      "Work from the inside out: check that each function's brackets close before the next argument starts.",
      "Check text: every `\"` needs a partner, and text with a quote inside it needs the quote doubled, as `\"\"`.",
      "Replace curly quotes with straight quotes.",
      "If the formula came from elsewhere, check the separators for your region."
    ),
    code(`// Error: Patch is never closed
If(IsBlank(txtTitle.Text),
    Notify("Enter a title", NotificationType.Error),
    Patch(Requests, Defaults(Requests), { Title: txtTitle.Text }
)

// Fixed
If(IsBlank(txtTitle.Text),
    Notify("Enter a title", NotificationType.Error),
    Patch(Requests, Defaults(Requests), { Title: txtTitle.Text })
)`, "Power Fx"),
    p("The [Power Fx formatter](/tools/power-fx-formatter) shows where brackets open and close, which makes the missing one easy to see in a long formula.")
  ],
  prevention: [
    ul(
      "Type the closing bracket when you type the opening one, then fill in the middle.",
      "Keep long formulas formatted, one argument per line.",
      "Split a very long formula with `With()` or named formulas so each part is short."
    )
  ],
  faqs: [
    { question: "What does Eof mean in a Power Apps error?", answer: "End of formula. The formula ended before something it needed, usually a closing bracket." },
    { question: "What is ParenClose in Power Apps?", answer: "A closing round bracket. The message says Power Apps expected one at that point." },
    { question: "Why does Power Apps say Expected operator?", answer: "Two values sit next to each other with nothing joining them, often because a comma, & or closing bracket is missing, or the formula uses another region's separators." }
  ],
  relatedTools: ["power-fx-formatter"],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/find-missing-bracket-power-fx-formula", label: "Find a missing bracket or quote" },
    { href: "/guides/fix-common-power-fx-formula-errors", label: "Fix the most common Power Fx errors" }
  ],
  relatedErrors: ["name-isnt-valid-isnt-recognized-power-apps", "invalid-number-of-arguments-power-apps", "invalid-argument-type-expecting-text-value-power-apps"],
  sources: [formulasDoc, operatorsDoc]
};

export const flowFormulaErrors: ErrorPage[] = [
  requiresPropertyNull,
  arrayIndexOutOfBounds,
  bufferSize,
  intConversion,
  notDefinedInTemplate,
  fromMustBeArray,
  unexpectedCharacters
];
