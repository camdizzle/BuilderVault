import { code, learnDoc, note, ol, p, table, ul } from "../guides/types";
import type { ErrorPage } from "./types";

// Checked on 2026-12-01 against "Troubleshoot Dataverse Web API client errors" (No HTTP resource was found),
// the Dataverse web service error codes list (PicklistValueOutOfRange 0x8004431A, the maximum allowed length
// validation message), Web API functions and actions, Web API properties, and the Power Automate Dataverse connector.

const base = { product: "Dataverse" as const, published: "2026-12-01", updated: "2026-12-01" };

const webApiErrorsDoc = learnDoc("troubleshoot/power-platform/dataverse/dataverse-web-api-and-sdk/web-api-client-errors", "Troubleshoot Dataverse Web API client errors");
const errorCodesDoc = learnDoc("power-apps/developer/data-platform/reference/web-service-error-codes", "Dataverse web service error codes");
const functionsDoc = learnDoc("power-apps/developer/data-platform/webapi/use-web-api-functions", "Use Web API functions");
const actionsDoc = learnDoc("power-apps/developer/data-platform/webapi/use-web-api-actions", "Use Web API actions");
const choicesDoc = learnDoc("power-apps/maker/data-platform/custom-picklists", "Create and edit global choices");
const columnsDoc = learnDoc("power-apps/maker/data-platform/types-of-fields", "Types of columns");
const queryDoc = learnDoc("power-apps/developer/data-platform/webapi/query/overview", "Query data using the Web API");

const noHttpResource: ErrorPage = {
  ...base,
  slug: "no-http-resource-was-found-that-matches-the-request-uri-dataverse",
  message: "No HTTP resource was found that matches the request URI 'https://contoso.crm.dynamics.com/api/data/v9.2/WhoAmI'.",
  title: "Fix \"No HTTP resource was found that matches the request URI\" in the Dataverse Web API",
  shortTitle: "No HTTP resource was found that matches the request URI",
  description: "Why a Dataverse Web API call returns 404 with No HTTP resource was found, usually because a function was called with POST or an action with GET, and how to tell which method to use.",
  keywords: ["No HTTP resource was found that matches the request URI", "Dataverse Web API 404", "WhoAmI 404", "Dataverse function GET POST", "Dataverse action wrong method"],
  quickAnswer: "The URL names a real function or action, but the HTTP method is wrong. In the Dataverse Web API, functions such as WhoAmI use GET, and actions use POST. Change the method. If the method is right, check the spelling and the API version in the URL.",
  variants: ["HTTP/1.1 404 Not Found No HTTP resource was found that matches the request URI"],
  meaning: [
    p("The Web API matched the URL to nothing it can run with that method, so it returns 404 Not Found. Microsoft's example is calling the WhoAmI function with POST, when functions must be called with GET."),
    table(
      ["Kind of operation", "Method", "Examples"],
      ["Function: reads data, no side effects", "GET", "`WhoAmI`, `RetrieveTotalRecordCount`"],
      ["Action: changes data or has side effects", "POST", "`Merge`, `SendEmail`, a custom API that isn't a function"],
      ["Table rows", "GET, POST, PATCH, DELETE", "`accounts`, `accounts(id)`"]
    )
  ],
  causes: [
    ol(
      "A function called with POST, or an action called with GET.",
      "A custom API used with the wrong method. Its Is Function setting decides which one.",
      "A bound function or action called on the wrong table, or without the namespace `Microsoft.Dynamics.CRM.`.",
      "A typo or wrong version in the URL."
    )
  ],
  fixes: [
    code(`// Function: GET
GET [Organization URI]/api/data/v9.2/WhoAmI

// Action: POST with a JSON body
POST [Organization URI]/api/data/v9.2/SendEmail`, "HTTP"),
    p("In Power Automate, use the Dataverse connector's **Perform an unbound action** or **Perform a bound action**, which choose the method for you. In an HTTP action, match the method to the operation.")
  ],
  prevention: [ul("Check whether an operation is a function or an action in the Web API reference before calling it.", "For your own custom APIs, note whether Is Function is set.")],
  faqs: [{ question: "Why does WhoAmI return 404 in Dataverse?", answer: "It is a function, so it needs GET. Calling it with POST returns No HTTP resource was found." }],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [{ href: "/guides/dataverse-custom-api-create-call", label: "Dataverse custom APIs" }],
  relatedErrors: ["resource-not-found-for-the-segment-dataverse", "could-not-find-a-property-named-dataverse"],
  sources: [webApiErrorsDoc, functionsDoc, actionsDoc]
};

const maxLength: ErrorPage = {
  ...base,
  slug: "length-of-attribute-exceeded-maximum-allowed-length-dataverse",
  message: "A validation error occurred. The length of the 'name' attribute of the 'account' entity exceeded the maximum allowed length of '160'.",
  title: "Fix \"exceeded the maximum allowed length\" when saving to Dataverse",
  shortTitle: "Attribute exceeded the maximum allowed length",
  description: "Why Dataverse rejects text longer than a column's maximum length from a flow, app, import or API call, and whether to trim the value or raise the column's limit.",
  keywords: ["exceeded the maximum allowed length", "A validation error occurred. The length of the attribute", "Dataverse text too long", "Dataverse maximum length column", "Power Automate Dataverse text length error"],
  quickAnswer: "The text is longer than the column allows. The message names the column, the table and the limit. Either raise the column's maximum character count in the table designer, or cut the text to fit before saving, for example substring() in a flow or Left() in Power Apps.",
  variants: ["The length of the 'description' attribute of the 'cr123_request' entity exceeded the maximum allowed length of '100'.", "A validation error occurred. The length of the Name attribute of the mobileofflineprofile entity exceeded the maximum allowed length of 200."],
  meaning: [p("Every text column in Dataverse has a maximum length. A single line of text column defaults to 100 characters, and a table's primary name column has its own limit, such as 160 for account name. Dataverse checks the length on every save and rejects the whole row if a value is too long.")],
  causes: [
    ol(
      "A value from a form, email body or another system is longer than the column allows.",
      "HTML or JSON stored in a single line of text column.",
      "Several values joined together, such as a title built from many fields.",
      "Data imported from Excel or CSV with long cells."
    )
  ],
  fixes: [
    p("**Raise the limit** when the longer text is legitimate: open the table, select the column, and increase **Maximum character count** under advanced options. For long text, use a **Multiple lines of text** column instead."),
    p("**Trim the value** when only part of it is needed:"),
    code(`// Power Automate: first 100 characters, safe for short values
substring(variables('Title'), 0, min(length(variables('Title')), 100))

// Power Apps
Left(txtTitle.Text, 100)`, "Trim to fit")
  ],
  prevention: [ul("Set MaxLength on text inputs in apps to the column's limit.", "Choose Multiple lines of text for anything that comes from email bodies or free text.")],
  faqs: [{ question: "What is the default length of a Dataverse text column?", answer: "A single line of text column defaults to 100 characters. You can raise it in the column's advanced options." }],
  relatedTools: ["dataverse-table-naming-helper"],
  relatedPatterns: [],
  relatedLinks: [{ href: "/guides/dataverse-column-data-types", label: "Dataverse column types" }],
  relatedErrors: ["picklist-value-out-of-range-outside-the-valid-range-dataverse", "undeclared-property-only-has-property-annotations-dataverse"],
  sources: [errorCodesDoc, columnsDoc]
};

const choiceOutOfRange: ErrorPage = {
  ...base,
  slug: "picklist-value-out-of-range-outside-the-valid-range-dataverse",
  message: "A validation error occurred. The value 5 of 'cr123_priority' on record of type 'cr123_request' is outside the valid range.",
  title: "Fix \"is outside the valid range\" or \"The picklist value is out of the range\" in Dataverse",
  shortTitle: "Choice value is outside the valid range",
  description: "Why Dataverse rejects a choice, status or status reason value that doesn't exist on the column, and how to find the right number for each option.",
  keywords: ["is outside the valid range", "The picklist value is out of the range", "PicklistValueOutOfRange", "0x8004431A", "Dataverse choice value error", "statuscode outside the valid range"],
  quickAnswer: "A choice column was sent a number that isn't one of its options. Dataverse stores choices as numbers, such as 100000001, not as the labels people see. Look up the option's value in the column's settings and send that. For Status reason, the value must also belong to the row's current Status.",
  variants: ["The picklist value is out of the range.", "PicklistValueOutOfRange", "0x8004431A", "The value 3 of 'statuscode' on record of type 'account' is outside the valid range."],
  meaning: [
    p("Choice columns, Yes/No columns, Status and Status reason all store numbers. Dataverse checks each saved number against the column's options. The error names the value, the column and the table."),
    table(
      ["Column", "Typical values"],
      ["Custom choice", "Start at a prefix-based number, such as 100000000, 100000001"],
      ["Status (statecode)", "0 Active, 1 Inactive for most tables"],
      ["Status reason (statuscode)", "Each value belongs to one Status, such as 1 Active and 2 Inactive"]
    )
  ],
  causes: [
    ol(
      "The label was sent instead of the number, or 1, 2, 3 were assumed instead of the real values.",
      "The option exists in one environment but not another, because the option was added after the solution was moved.",
      "A Status reason was set that belongs to a different Status.",
      "An option was deleted while flows or integrations still send it."
    )
  ],
  fixes: [
    ol(
      "Open the table, select the column, and read the **Value** of each option.",
      "Send that number. In Power Automate's Dataverse actions, pick the option from the list rather than typing a number.",
      "For Status reason, set Status and Status reason together, using a pair that belongs together.",
      "If the option is missing in this environment, deploy the updated solution."
    ),
    code(`// Web API body
{ "cr123_priority": 100000001 }

// Close a row: Status and Status reason together
{ "statecode": 1, "statuscode": 2 }`, "JSON")
  ],
  prevention: [ul("Use global choices when several tables share options, so the values match.", "Never hard-code choice numbers that differ between publishers or environments without checking them.")],
  faqs: [{ question: "Why does Dataverse want 100000001 instead of my choice label?", answer: "Choices are stored as numbers. The label is only what people see. Send the option's Value." }],
  relatedTools: [],
  relatedPatterns: ["patch-dataverse-lookup-and-choice-columns"],
  relatedLinks: [{ href: "/guides/power-automate-dataverse-quick-start", label: "Dataverse in Power Automate" }],
  relatedErrors: ["solution-import-failed-attribute-is-a-boolean-but-a-picklist-type-was-specified", "length-of-attribute-exceeded-maximum-allowed-length-dataverse"],
  sources: [errorCodesDoc, choicesDoc]
};

const edmGuid: ErrorPage = {
  ...base,
  slug: "cannot-convert-the-literal-to-the-expected-type-edm-guid-dataverse",
  message: "Cannot convert the literal 'Contoso Ltd' to the expected type 'Edm.Guid'.",
  title: "Fix \"Cannot convert the literal to the expected type 'Edm.Guid'\" in Dataverse",
  shortTitle: "Cannot convert the literal to 'Edm.Guid'",
  description: "Why a Dataverse filter or row ID fails when it gets a name, an empty value or a quoted GUID instead of a plain row ID, and how to fix the filter in a flow or Web API call.",
  keywords: ["Cannot convert the literal to the expected type Edm.Guid", "Edm.Guid Dataverse filter", "Dataverse filter lookup column", "_value eq guid", "Power Automate List rows filter lookup"],
  quickAnswer: "A place that needs a row ID, a GUID, got something else: a name, an empty value, or a GUID in quotes. In a filter on a lookup column, use the _columnname_value form followed by the GUID with no quotes. If the value comes from dynamic content, check the run to see what it actually was.",
  variants: ["Cannot convert the literal '' to the expected type 'Edm.Guid'.", "Cannot convert the literal 'null' to the expected type 'Edm.Guid'.", "Cannot convert the literal to the expected type 'Edm.Int32'."],
  meaning: [p("Dataverse row IDs and lookup values are GUIDs. OData filters type-check each value, so text in quotes, a name or an empty string can't be used where a GUID is expected. The same message with Edm.Int32 or Edm.Decimal means a number column got text.")],
  causes: [
    ol(
      "Filtering a lookup by the related row's name instead of its ID.",
      "Putting quotes around a GUID in a filter. In OData, quotes make it text.",
      "Dynamic content that was empty for this run, giving `''`.",
      "Using the lookup's name, such as parentcustomerid, instead of `_parentcustomerid_value`."
    )
  ],
  fixes: [
    code(`// Wrong: name, or quoted GUID
_parentcustomerid_value eq 'Contoso Ltd'
_parentcustomerid_value eq '6f1c...'

// Right: GUID without quotes
_parentcustomerid_value eq 6f1c2b2e-1d3a-4c5b-9e8f-0a1b2c3d4e5f

// Filter by the related row's name instead
parentcustomerid_account/name eq 'Contoso Ltd'`, "Filter rows"),
    p("If you only have a name, either filter through the relationship as in the last line, or look up the related row first with **List rows** and use its ID."),
    p("When the ID comes from dynamic content, add a condition that skips the action when it is empty.")
  ],
  prevention: [ul("Store and pass IDs, not names, between steps.", "Build filters with the OData filter builder and test them on a run with real data.")],
  faqs: [{ question: "How do I filter Dataverse rows by a lookup column?", answer: "Use _columnname_value eq followed by the related row's GUID with no quotes, or filter through the relationship by the related row's name." }],
  relatedTools: ["odata-filter-query-builder"],
  relatedPatterns: ["dataverse-set-lookup-odata-bind-power-automate"],
  relatedLinks: [{ href: "/guides/dataverse-list-rows-filter-rows", label: "Filter Dataverse rows with List rows" }],
  relatedErrors: ["could-not-find-a-property-named-dataverse", "entity-with-id-does-not-exist-dataverse"],
  sources: [queryDoc, learnDoc("power-automate/dataverse/list-rows", "List rows from Dataverse")]
};

export const dataverseWebApiErrors: ErrorPage[] = [noHttpResource, maxLength, choiceOutOfRange, edmGuid];
