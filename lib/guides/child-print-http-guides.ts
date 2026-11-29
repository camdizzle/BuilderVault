import { automateDoc, code, learnDoc, note, ol, p, powerFxDoc, section, table, tool, ul, type Guide } from "./types";

// Checked on 2026-11-29 against Microsoft's "Create child flows" (Power Automate), the Print function
// reference (Power Fx), and "Working with the SharePoint Send HTTP Request flow action" plus "Working with
// lists and list items with REST" (SharePoint developer docs).

const published = "2026-11-29";

export const childFlowsGuide: Guide = {
  slug: "power-automate-child-flows-run-a-child-flow",
  title: "Child flows in Power Automate: split and reuse flows with Run a Child Flow",
  shortTitle: "Child flows with Run a Child Flow",
  description: "How to build a child flow that a parent flow calls with Run a Child Flow: the solution and trigger it needs, inputs and outputs, the embedded connections setting that trips most people up, how long the parent waits, and how the pair moves between environments.",
  eyebrow: "Power Automate how-to",
  keywords: [
    "Power Automate child flow",
    "Run a Child Flow",
    "Power Automate call another flow",
    "child flow embedded connections",
    "Power Automate reusable flow",
    "child flow run only users"
  ],
  published,
  updated: published,
  quickAnswer: "Create both flows in the same solution. Give the child flow the Manually trigger a flow trigger with the inputs it needs, and end it with Respond to a Power App or flow to send outputs back. In the child flow's Run only users settings, set every connection to Use this connection, because a parent can't pass its connections down. Then add Run a Child Flow from the built-in Flows connector in the parent and pick the child.",
  sections: [
    section(
      "why",
      "When a child flow helps",
      ul(
        "The same steps appear in several flows, such as creating or updating a contact, or writing to a log.",
        "A flow is getting hard to read and edit. A flow can have 500 actions nested 8 levels deep, and the designer slows down long before that.",
        "One part needs different connections from the rest, such as a service account."
      )
    ),
    section(
      "child",
      "Step 1: build the child flow",
      ol(
        "Open **Solutions**, pick the solution, and select **New**, **Automation**, **Cloud flow**, **Instant**.",
        "Choose the **Manually trigger a flow** trigger. A child flow must use it.",
        "Select **Add an input** for each value the parent will send, such as ContactName and ContactEmail.",
        "Build the steps.",
        "End with **Respond to a Power App or flow**, with an output for each value the parent needs back, such as the new record's ID. The premium **Response** action also works."
      ),
      p("Test the child flow on its own first. It's an instant flow, so you can run it from the designer with sample inputs.")
    ),
    section(
      "connections",
      "Step 2: give the child flow its own connections",
      p("A parent flow can't pass its connections to a child flow. If the child uses anything other than built-in actions or the Dataverse connector, open the child flow's details page, select **Edit** on **Run only users**, and for each connection choose **Use this connection** instead of **Provided by run-only user**. Then save."),
      note("If you skip this, the parent fails with an error that the flow can't be used as a child workflow because child workflows only support embedded connections. See [the error page](/errors/child-workflows-only-support-embedded-connections)."),
      p("This also means the child acts as the owner of those connections, not as whoever started the parent. Emails it sends come from that account, and it can reach whatever that account can.")
    ),
    section(
      "parent",
      "Step 3: call it from the parent",
      ol(
        "Build or open the parent flow in the same solution. It can have any trigger.",
        "Add **Run a Child Flow** from the **Flows** connector on the **Built-in** tab.",
        "Pick the child. Only flows you can access, that are in a solution and that use the Manually trigger a flow trigger are listed.",
        "Fill in the child's inputs. After the action, the child's outputs appear in dynamic content."
      ),
      code(`Run a Child Flow: Create or update contact
    ContactName:  @{triggerOutputs()?['body/Title']}
    ContactEmail: @{triggerOutputs()?['body/Email']}

// Later steps
@{body('Run_a_Child_Flow')?['contactid']}`, "Inputs and outputs"),
      p("The parent waits for the child to finish, for as long as a flow can run: one year for flows that only use built-in connectors and Dataverse, and 30 days for all other flows.")
    ),
    section(
      "errors",
      "Handle failures",
      ul(
        "If the child fails, Run a Child Flow fails in the parent. Add a step after it with **Run after** set to **has failed** to log or notify.",
        "Return a status output from the child, such as `ok` or a short message, so the parent can tell a business problem from a technical failure.",
        "Each run of the child is its own flow run, with its own run history. Look there for the details of a failure."
      )
    ),
    section(
      "alm",
      "Moving to another environment",
      ul(
        "Export the solution with both flows. After import, the parent and child are linked automatically, with no URLs to update.",
        "Create the parent and its child flows in the solution itself. Microsoft notes that importing an existing flow into a solution can give unexpected results.",
        "Turn the child flow on before the parent runs.",
        "A child flow doesn't take the Process licence capacity of the parent's flow group. Add both to the same flow group if they should share it."
      ),
      tool("deployment-settings-generator", "Write the deployment settings file for the solution's connection references and environment variables before you import it.")
    )
  ],
  faqs: [
    {
      question: "How do I call one flow from another in Power Automate?",
      answer: "Put both flows in the same solution. Give the child the Manually trigger a flow trigger, end it with Respond to a Power App or flow, and set its connections to Use this connection under Run only users. Then add Run a Child Flow to the parent."
    },
    {
      question: "Why can't I see my flow in Run a Child Flow?",
      answer: "It must be in a solution, use the Manually trigger a flow trigger, and be a flow you have access to. Flows outside solutions aren't listed."
    },
    {
      question: "Can a child flow use the parent's connections?",
      answer: "No. Child flows only support embedded connections, so set each connection in the child's Run only users settings to Use this connection."
    }
  ],
  relatedTools: ["deployment-settings-generator", "power-automate-expression-builder"],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/power-automate-limits", label: "Power Automate limits" },
    { href: "/guides/power-platform-connection-references-environment-variables", label: "Connection references and environment variables" }
  ],
  sources: [automateDoc("create-child-flows", "Create child flows")]
};

export const printFunctionGuide: Guide = {
  slug: "power-apps-print-function-print-screen",
  title: "Print a screen from Power Apps with the Print function",
  shortTitle: "Print a screen with Print()",
  description: "How the Print function opens the browser's print dialog for the current screen, how to hide buttons while printing with Screen.Printing, the screen sizes for A4 and Letter, and the limits: one page, no mobile, no SharePoint forms.",
  eyebrow: "Power Fx how-to",
  keywords: [
    "Power Apps Print function",
    "Power Apps print screen",
    "Power Apps print to PDF",
    "Power Apps Printing property",
    "Power Apps A4 screen size",
    "Power Apps print form"
  ],
  published,
  updated: published,
  quickAnswer: "Put Print() in a button's OnSelect. It opens the browser's print dialog for the screen the button is on, where users can print or save as PDF. Hide the button itself while printing by setting its Visible to Not scrPrint.Printing. For a page-sized layout, add a Portrait print screen or size the screen for A4 (794 by 1123) or Letter (816 by 1056). Print only prints one page and doesn't work on mobile or in SharePoint forms.",
  sections: [
    section(
      "basic",
      "Print the current screen",
      code(`// btnPrint.OnSelect
Print()

// btnPrint.Visible: don't print the button itself
Not scrRequest.Printing`, "Print and Printing"),
      ul(
        "Print takes no arguments. It prints the screen that holds the control that called it.",
        "The browser's own print dialog opens, with the printers the browser knows about. Users can also save as PDF there.",
        "A screen's **Printing** property is true while it's being printed. Use it to hide buttons and navigation, or to show a form in View mode."
      )
    ),
    section(
      "layout",
      "Make it fit the page",
      p("The quickest start is **New screen**, **Portrait print**. It's already sized for a printed page and has a print button. To build your own, use these screen sizes:"),
      table(
        ["Print size", "Screen height", "Screen width"],
        ["A4 portrait", "1123", "794"],
        ["A4 landscape", "794", "1123"],
        ["Letter portrait", "1056", "816"],
        ["Letter landscape", "816", "1056"]
      ),
      p("A common setup is a separate print screen that shows the record the user picked, laid out for paper, with a Back button that hides while printing:"),
      code(`// On the details screen
Navigate(scrPrint)

// scrPrint: labels bound to galRequests.Selected
// btnPrintNow.OnSelect
Print()

// btnPrintNow.Visible and btnBack.Visible
Not scrPrint.Printing`, "A print screen for one record")
    ),
    section(
      "limits",
      "Limits",
      ul(
        "It prints one page. Content beyond the page isn't printed on a second page.",
        "It doesn't work on mobile devices or in SharePoint forms.",
        "Only the browser's printers are available."
      ),
      p("For documents longer than a page, or files saved without the user printing, build the PDF in a flow instead. The [form to PDF worked example](/guides/worked-example-power-apps-form-to-pdf) does this with standard connectors, and compares it with the experimental PDF function.")
    )
  ],
  faqs: [
    {
      question: "How do I print from Power Apps?",
      answer: "Add a button with OnSelect set to Print(). It opens the browser's print dialog for the current screen, where users can print or save it as a PDF."
    },
    {
      question: "How do I hide the print button when printing?",
      answer: "Set the button's Visible property to Not ScreenName.Printing, using the name of the screen. Printing is true while the screen is being printed."
    },
    {
      question: "Why doesn't Print work on my phone?",
      answer: "The Print function doesn't work on mobile devices or in SharePoint forms. Use it in a browser, or create a PDF with a flow instead."
    }
  ],
  relatedTools: ["power-fx-formatter"],
  relatedPatterns: ["power-apps-pdf-function-generate-pdf-screen"],
  relatedLinks: [{ href: "/guides/worked-example-power-apps-form-to-pdf", label: "Worked example: form to PDF" }],
  sources: [powerFxDoc("reference/function-print", "Print function")]
};

export const sharePointHttpRequestGuide: Guide = {
  slug: "power-automate-send-http-request-to-sharepoint",
  title: "Send an HTTP request to SharePoint in Power Automate: a practical guide",
  shortTitle: "Send an HTTP request to SharePoint",
  description: "When to use the Send an HTTP request to SharePoint action, how its Uri, headers and body work, the difference between nometadata and verbose JSON, how to update with MERGE, and how to read the result in later steps.",
  eyebrow: "Power Automate how-to",
  keywords: [
    "Send an HTTP request to SharePoint",
    "SharePoint REST API Power Automate",
    "Power Automate SharePoint REST update item",
    "odata=nometadata",
    "ListItemEntityTypeFullName",
    "SharePoint REST MERGE IF-MATCH"
  ],
  published,
  updated: published,
  quickAnswer: "Use it when the normal SharePoint actions can't do the job. Pick the site and the method, and give a Uri relative to the site that starts with _api, such as the items of a list. Set the Accept header to nometadata JSON to get plain results back, and read the items from the value property of the action's body. To update an item, POST with the X-HTTP-Method header set to MERGE and IF-MATCH set to *, and use internal column names in the body.",
  sections: [
    section(
      "when",
      "When to use it",
      p("Microsoft describes it as a developer-focused action for when the standard SharePoint actions don't cover what you need. It calls the SharePoint REST API with the flow's SharePoint connection, so there's no sign-in to set up. It only works with SharePoint's REST APIs. For other Microsoft services, use the HTTP with Microsoft Entra ID connector."),
      table(
        ["Job", "Standard action", "HTTP request"],
        ["Create, update or read ordinary items", "Yes, use Create item, Update item and Get items", "Not needed"],
        ["Break permissions on an item and grant access", "No", "Yes"],
        ["Read a list's columns and their internal names", "No", "Yes"],
        ["Update a few columns without touching the others", "Update item sends the required columns", "Yes, with MERGE"],
        ["Read extra fields of a lookup or person column", "Partly", "Yes, with $select and $expand"]
      ),
      tool("sharepoint-http-request-builder", "Pick the operation and the builder writes the method, Uri, headers, body and the expression that reads the result.")
    ),
    section(
      "parts",
      "The parts of a request",
      table(
        ["Field", "What goes in it"],
        ["**Site Address**", "The site, picked from the list or an environment variable"],
        ["**Method**", "GET to read, POST to create, update or delete"],
        ["**Uri**", "The REST path after the site address"],
        ["**Headers**", "Accept and Content-Type, plus IF-MATCH and X-HTTP-Method for updates and deletes"],
        ["**Body**", "JSON for POST requests"]
      ),
      code(`Site Address: https://contoso.sharepoint.com/sites/Requests
Method:       GET
Uri:          _api/web/lists/getbytitle('Requests')/items
              ?$select=Id,Title&$top=100
Headers:
  Accept: application/json;odata=nometadata`, "Read 100 items"),
      p("Use internal column names everywhere in the Uri and the body. A column called Request Number is often `Request_x0020_Number` underneath."),
      tool("sharepoint-internal-name-helper", "Work out a column's internal name from its display name.")
    ),
    section(
      "json",
      "nometadata or verbose",
      table(
        ["Accept and Content-Type end in", "Response", "Body for create and update"],
        ["`odata=nometadata`", "Plain JSON. Lists of items are in `value`", "Just the columns, no type"],
        ["`odata=verbose`", "JSON wrapped in `d`, with metadata. Lists of items are in `d.results`", "Must include `__metadata` with the list's item type"]
      ),
      p("Microsoft recommends nometadata when you don't need the metadata, because the result is simpler to read. Send the same value in Accept and Content-Type so the body and the response use one style.")
    ),
    section(
      "read",
      "Read the result",
      code(`// One item
body('Send_an_HTTP_request_to_SharePoint')?['Id']

// Many items, with nometadata: loop over value
body('Send_an_HTTP_request_to_SharePoint')?['value']

// Inside Apply to each
items('Apply_to_each')?['Title']`, "Expressions for the response"),
      p("The action name in the expression is the step's name with spaces replaced by underscores. Rename the step first, such as Get open requests, and use `body('Get_open_requests')`."),
      tool("parse-json-schema-generator", "Paste a sample response to get a Parse JSON schema, so later steps can pick fields from dynamic content.")
    ),
    section(
      "update",
      "Update and delete",
      code(`Method:  POST
Uri:     _api/web/lists/getbytitle('Requests')/items(@{triggerOutputs()?['body/ID']})
Headers:
  Accept: application/json;odata=nometadata
  Content-Type: application/json;odata=nometadata
  IF-MATCH: *
  X-HTTP-Method: MERGE
Body:
  { "Status": "Approved", "Amount": 250 }`, "Update two columns"),
      ul(
        "MERGE changes only the columns in the body. Every other column keeps its value.",
        "`IF-MATCH: *` updates whatever version is current. Put an item's ETag there instead to fail if someone changed it since you read it.",
        "To delete, send POST to the item's Uri with `IF-MATCH: *` and `X-HTTP-Method: DELETE`, and no body.",
        "With verbose JSON, the body also needs a `__metadata` block with the list's item type. Read the exact type from the list, because a renamed list keeps its original type name."
      ),
      code(`// Get the item type
GET _api/web/lists/getbytitle('Requests')
    ?$select=ListItemEntityTypeFullName

// Verbose body
{
  "__metadata": { "type": "SP.Data.RequestsListItem" },
  "Status": "Approved"
}`, "Verbose JSON")
    ),
    section(
      "errors",
      "Common errors",
      table(
        ["Message starts with", "Usual cause", "See"],
        ["The property 'X' does not exist on type 'SP.Data...'", "A display name, a typo, or `_metadata` with one underscore", "[The error page](/errors/sharepoint-rest-property-does-not-exist-on-type)"],
        ["Column 'X' does not exist", "A display name in $select or $filter", "[The error page](/errors/column-does-not-exist-deleted-by-another-user)"],
        ["The attempted operation is prohibited because it exceeds the list view threshold", "A $filter on a column that isn't indexed, on a big list", "[The error page](/errors/exceeds-list-view-threshold-power-automate)"],
        ["Item does not exist", "A wrong ID, or no permission on the item", "Check the ID and the connection's access"]
      )
    )
  ],
  faqs: [
    {
      question: "When should I use Send an HTTP request to SharePoint?",
      answer: "When the standard SharePoint actions can't do the job, such as breaking permissions on an item, reading a list's columns, or updating only some columns with MERGE. For ordinary create, read and update, the standard actions are simpler."
    },
    {
      question: "Do I need an access token for Send an HTTP request to SharePoint?",
      answer: "No. The action uses the flow's SharePoint connection. You only add the Accept and Content-Type headers, plus IF-MATCH and X-HTTP-Method for updates and deletes."
    },
    {
      question: "How do I read the items a GET request returns?",
      answer: "With Accept: application/json;odata=nometadata, the items are in body('Send_an_HTTP_request_to_SharePoint')?['value']. Loop over that with Apply to each. With odata=verbose they are in d.results instead."
    }
  ],
  relatedTools: ["sharepoint-http-request-builder", "sharepoint-internal-name-helper", "parse-json-schema-generator"],
  relatedPatterns: ["send-http-request-to-sharepoint-power-automate", "sharepoint-item-level-permissions-break-inheritance-flow", "sharepoint-batch-create-update-items-power-automate"],
  relatedLinks: [
    { href: "/guides/sharepoint-get-items-filter-query", label: "Get items and Filter Query" },
    { href: "/guides/power-automate-parse-json-guide", label: "Parse JSON in Power Automate" }
  ],
  sources: [
    learnDoc("sharepoint/dev/business-apps/power-automate/guidance/working-with-send-sp-http-request", "Working with the SharePoint Send HTTP Request flow action"),
    learnDoc("sharepoint/dev/sp-add-ins/working-with-lists-and-list-items-with-rest", "Working with lists and list items with REST")
  ]
};
