import { code, note, p, section, table, ul } from "../guides/types";
import { wdlRef, type ExpressionPage } from "./types";

// Checked on 2026-12-25 against Microsoft's workflow expression reference for Azure Logic Apps and Power Automate
// (azure/logic-apps/expression-functions-reference, ms.date 07/21/2026): listCallbackUrl, formDataValue,
// formDataMultiValues, multipartBody, triggerFormDataValue, triggerFormDataMultiValues and triggerMultipartBody.
// Also checked: "Handle content types in workflows" (azure/logic-apps/logic-apps-content-type, ms.date 10/15/2025), for
// how form-encoded bodies arrive as $content-type and $content, and "Subscribe and wait for events with HTTP webhooks"
// (azure/connectors/connectors-native-webhook, ms.date 04/09/2026), for listCallbackUrl in the Subscribe body.

const published = "2026-12-25";
const contentTypeDoc = { href: "https://learn.microsoft.com/en-us/azure/logic-apps/logic-apps-content-type", label: "Handle content types in workflows" };
const webhookDoc = { href: "https://learn.microsoft.com/en-us/azure/connectors/connectors-native-webhook", label: "Subscribe and wait for events with HTTP webhooks" };

export const listCallbackUrlExpression: ExpressionPage = {
  slug: "listcallbackurl",
  name: "listCallbackUrl",
  category: "Flow data: triggers, actions and variables",
  title: "listCallbackUrl in Power Automate: pass a webhook callback URL",
  description: "What listCallbackUrl returns, why it only works in HTTP Webhook and other webhook-type steps, how to send it in a Subscribe body, and why it can't give you the URL of a manual or HTTP request trigger.",
  keywords: ["listCallbackUrl", "Power Automate callback URL", "HTTP Webhook callbackUrl", "listCallbackUrl not working", "webhook subscribe body Power Automate"],
  published,
  updated: published,
  quickAnswer: "listCallbackUrl() returns the callback URL that resumes a webhook trigger or action. You use it inside the Subscribe body of an HTTP Webhook step, so the outside service knows where to POST when its work is done. It only works in webhook-type steps (HttpWebhook and ApiConnectionWebhook), not in Manual, Recurrence, HTTP or ordinary connector steps.",
  syntax: "listCallbackUrl()",
  parameters: [["(none)", "", "The function takes no arguments."]],
  returns: "A string: the callback URL for the trigger or action it's used in.",
  watchOut: "It isn't a way to read your own flow's HTTP trigger address. Outside a webhook step the expression fails.",
  sections: [
    section(
      "how",
      "How a webhook step uses it",
      p("An **HTTP Webhook** step works in three parts. It calls the outside service's subscribe address, sending a URL the service should call back. The flow then waits. When the service POSTs to that URL, the step finishes and the flow carries on with whatever data the service sent."),
      p("listCallbackUrl() is how you get that URL into the subscribe call. Put it in the **Subscribe Body**:"),
      code(`{
  "callbackUrl": "@{listCallbackUrl()}",
  "event": "report-ready"
}`, "Subscribe Body"),
      p("Microsoft's examples also pass it as the whole body, written as `@listCallbackUrl()`, when the service expects only the URL."),
      ul(
        "The **Unsubscribe Body** can use listCallbackUrl() as well, so the service knows which subscription to remove.",
        "The step also sends the headers `x-ms-client-tracking-id` and `x-ms-workflow-operation-name`, which the service can use to identify the subscriber."
      )
    ),
    section(
      "where",
      "Where it works, and where it doesn't",
      table(
        ["Step type", "listCallbackUrl()"],
        ["HTTP Webhook trigger or action (HttpWebhook)", "Works"],
        ["Connector webhook triggers and actions (ApiConnectionWebhook)", "Works"],
        ["Manual and Power Apps triggers, Recurrence", "Doesn't work"],
        ["HTTP action, When an HTTP request is received", "Doesn't work"],
        ["Ordinary connector actions (APIConnection)", "Doesn't work"]
      ),
      note("A callback URL is a signed address, like an HTTP trigger URL. Anyone who has it can resume the step, so only send it to the service that needs it, and don't write it to logs or messages.")
    ),
    section(
      "example",
      "What it looks like",
      p("Microsoft's reference shows a sample value in this shape. The real one includes your workflow's ID and a signature after `sig=`:"),
      code("https://prod-01.westus.logic.azure.com:443/workflows/<workflow-ID>/triggers/manual/run?api-version=2016-10-01&sp=%2Ftriggers%2Fmanual%2Frun&sv=1.0&sig=<signature-ID>", "Sample return value")
    )
  ],
  faqs: [
    { question: "What does listCallbackUrl do in Power Automate?", answer: "It returns the URL that resumes a webhook trigger or action. You send it to an outside service in the Subscribe body of an HTTP Webhook step, and the service calls it when it's ready." },
    { question: "Why does listCallbackUrl fail in my flow?", answer: "It only works in webhook-type steps, HttpWebhook and ApiConnectionWebhook. It doesn't work in Manual, Recurrence, HTTP or ordinary connector steps." },
    { question: "Can I use listCallbackUrl to get my HTTP trigger's URL?", answer: "No. Copy the URL from the When an HTTP request is received trigger card instead." }
  ],
  relatedExpressions: ["workflow", "triggerbody-triggeroutputs", "triggerformdatavalue-form-data-multipart"],
  relatedGuides: ["power-automate-http-quick-start", "power-automate-secure-http-request-trigger"],
  relatedErrors: [],
  relatedPatterns: [],
  relatedTools: ["power-automate-expression-builder"],
  sources: [wdlRef("listCallbackUrl", "listCallbackUrl() in the workflow expression reference"), webhookDoc]
};

export const formDataExpression: ExpressionPage = {
  slug: "triggerformdatavalue-form-data-multipart",
  name: "triggerFormDataValue, triggerFormDataMultiValues, triggerMultipartBody, formDataValue, formDataMultiValues and multipartBody",
  category: "Flow data: triggers, actions and variables",
  title: "Form-data functions in Power Automate: read form fields and multipart parts",
  description: "Read fields from a form-encoded or multipart/form-data request in Power Automate: triggerFormDataValue and triggerFormDataMultiValues for the trigger, formDataValue and formDataMultiValues for an action, and triggerMultipartBody and multipartBody for one part of a multipart body.",
  keywords: [
    "triggerFormDataValue",
    "triggerFormDataMultiValues",
    "triggerMultipartBody",
    "formDataValue",
    "multipartBody",
    "Power Automate form-data",
    "x-www-form-urlencoded Power Automate",
    "$content-type $content form data"
  ],
  published,
  updated: published,
  quickAnswer: "When a request arrives as form data instead of JSON, the body shows up as $content-type and a base64 $content, so triggerBody()?['field'] finds nothing. Use triggerFormDataValue with the field name to get one field from the trigger as a string, or triggerFormDataMultiValues to get every value for that key as an array. formDataValue and formDataMultiValues do the same for an action's output, and triggerMultipartBody and multipartBody return one part of a multipart body by its index.",
  syntax: `triggerFormDataValue('<key>')
triggerFormDataMultiValues('<key>')
triggerMultipartBody(<index>)
formDataValue('<actionName>', '<key>')
formDataMultiValues('<actionName>', '<key>')
multipartBody('<actionName>', <index>)`,
  parameters: [
    ["`key`", "Required", "The name of the form field whose value you want"],
    ["`actionName`", "Required", "For the action versions: the action whose output has the form data or multipart body, with underscores for spaces"],
    ["`index`", "Required", "For the multipart versions: the number of the part you want"]
  ],
  returns: "The two FormDataValue functions return a **string**. The two FormDataMultiValues functions return an **array** of every matching value. The two MultipartBody functions return the part's body as a **string**.",
  watchOut: "The FormDataValue functions throw an error when the key appears more than once. Use the MultiValues version for repeated fields such as checkboxes.",
  sections: [
    section(
      "why",
      "Why triggerBody doesn't work for form data",
      p("JSON request bodies are read natively, so you can write `triggerBody()?['name']`. A form-encoded body isn't JSON. Microsoft's content-type guide shows how it's stored instead:"),
      code(`"body": {
  "$content-type": "application/x-www-url-formencoded",
  "$content": "AAB1241BACDFA=="
}`, "How a form-encoded body arrives"),
      p("The fields are inside `$content`, base64-encoded. The form-data functions decode it and pick out a field for you.")
    ),
    section(
      "trigger",
      "Read fields from the trigger",
      p("Suppose an outside form posts the fields below to a **When an HTTP request is received** trigger as form-encoded data."),
      code("CustomerName=Frank&Address=123+Avenue", "Form-encoded request body"),
      code(`triggerFormDataValue('CustomerName')          // "Frank"
triggerFormDataMultiValues('CustomerName')    // ["Frank"]`, "One value, or all values for a key"),
      ul(
        "Use triggerFormDataValue for fields that appear once, such as a name or an email address.",
        "Use triggerFormDataMultiValues when a key can repeat, such as a group of checkboxes that all send `topic`. It returns an array you can loop over or join.",
        "Microsoft's own examples read the `feedUrl` key from an RSS trigger's form-data output."
      )
    ),
    section(
      "action",
      "Read fields from an action's output",
      p("formDataValue and formDataMultiValues take the action's name first. Microsoft's example reads the Subject from an action's form-encoded output:"),
      code(`formDataValue('Send_an_email', 'Subject')         // "Hello world"
formDataMultiValues('Send_an_email', 'Subject')   // ["Hello world"]`, "Action versions")
    ),
    section(
      "multipart",
      "Multipart bodies",
      p("A multipart body has several parts, for example a text field and a file in one upload. triggerMultipartBody returns the body of one part of the trigger's output, and multipartBody does the same for an action's output."),
      code(`triggerMultipartBody(0)                  // the first part of the trigger body
multipartBody('HTTP', 1)                 // the second part of the HTTP action's output`, "Pick one part by index"),
      p("Check a run's raw trigger outputs to see how many parts arrived and in which order before you pick an index.")
    ),
    section(
      "sending",
      "Sending form data from a flow",
      p("To make a flow send form-encoded data to another service, set the `Content-Type` header to the form-encoded type and put the body in as it is. Microsoft notes that passing a form-encoded body into a request whose content type is `application/json` fails at run time, because the body is sent encoded.")
    )
  ],
  faqs: [
    { question: "How do I read form data in a Power Automate HTTP trigger?", answer: "Use triggerFormDataValue with the field name for a single value, or triggerFormDataMultiValues with the field name for every value of a key. Reading the field with triggerBody doesn't work, because form data arrives encoded in $content." },
    { question: "Why does triggerFormDataValue throw an error?", answer: "It fails when the key appears more than once in the form data. Use triggerFormDataMultiValues instead, which returns an array." },
    { question: "What's the difference between triggerFormDataValue and formDataValue?", answer: "triggerFormDataValue reads the trigger's form data and takes only the key. formDataValue reads an action's output and takes the action name and the key." },
    { question: "How do I get one part of a multipart request?", answer: "Use triggerMultipartBody with the part's index for the trigger, or multipartBody with the action name and the index for an action. Both return the body of that part." }
  ],
  relatedExpressions: ["triggerbody-triggeroutputs", "base64", "json", "listcallbackurl"],
  relatedGuides: ["power-automate-http-quick-start", "power-automate-secure-http-request-trigger"],
  relatedErrors: [],
  relatedPatterns: [],
  relatedTools: ["power-automate-expression-builder"],
  sources: [
    wdlRef("triggerFormDataValue", "triggerFormDataValue() in the workflow expression reference"),
    wdlRef("triggerFormDataMultiValues", "triggerFormDataMultiValues() in the workflow expression reference"),
    wdlRef("triggerMultipartBody", "triggerMultipartBody() in the workflow expression reference"),
    wdlRef("formDataValue", "formDataValue() in the workflow expression reference"),
    wdlRef("formDataMultiValues", "formDataMultiValues() in the workflow expression reference"),
    wdlRef("multipartBody", "multipartBody() in the workflow expression reference"),
    contentTypeDoc
  ]
};

export const round50Expressions: ExpressionPage[] = [listCallbackUrlExpression, formDataExpression];
