import { code, note, p, section, table, ul } from "../guides/types";
import { wdlRef, type ExpressionPage } from "./types";

// Checked on 2026-12-02 against Microsoft's workflow expression reference (int, float, decimal, string, bool,
// json, array, base64, base64ToString, base64ToBinary, binary, dataUri, dataUriToString, dataUriToBinary,
// uriComponent, encodeUriComponent, decodeUriComponent, uriComponentToString, isInt, isFloat, add, sub, mul,
// div, pow, mod, min, max and rand), including its note on implicit base64 handling.

const published = "2026-12-02";

export const intFloatDecimalExpression: ExpressionPage = {
  slug: "int-float-decimal",
  name: "int, float and decimal",
  category: "Conversion",
  title: "int, float and decimal in Power Automate: text to numbers",
  description: "How int, float and decimal turn text into numbers in Power Automate expressions, which one to pick, how locales change float, and how to round when there's no round function.",
  keywords: ["Power Automate int", "Power Automate float", "Power Automate decimal", "convert string to number Power Automate", "round number Power Automate"],
  published,
  updated: published,
  quickAnswer: "int('10') turns text into a whole number, float('10.5') into a number with decimals, and decimal('1.2345678912312131') into a high-precision decimal. Use int only when the text has no decimal point, or the flow fails. float accepts an optional locale, such as float('10.000,333', 'de-DE'). Convert before doing maths or comparisons on values that arrive as text.",
  syntax: `int('<value>')
float('<value>', '<locale>'?)
decimal('<value>')`,
  parameters: [
    ["`value`", "Required", "Text that holds a number."],
    ["`locale`", "Optional (float)", "A culture code such as `de-DE`, for numbers written with a comma as the decimal point."]
  ],
  returns: "An integer, a floating-point number or a decimal number.",
  watchOut: "`int('10.5')` fails with [cannot be converted to the target type](/errors/template-function-int-invoked-with-parameter-not-valid-cannot-be-converted). Use float for anything that might have decimals.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`int('10')                         // 10
float('10,000.333')               // 10000.333
float('10.000,333', 'de-DE')      // 10000.333
decimal('1.2345678912312131')     // 1.234567891231213 as a number
string(decimal('1.2345678912312131'))   // "1.2345678912312131"`)
    ),
    section(
      "which",
      "Which one to use",
      table(
        ["Function", "Use it for"],
        ["int", "Whole numbers only: IDs, counts, years"],
        ["float", "Prices, quantities and anything with decimals"],
        ["decimal", "Money or measurements where the last digits must not drift"]
      ),
      p("Microsoft notes that decimal keeps its precision only while it stays text. Wrap the result, or the result of maths on it, in [string](/expressions/string) when you store or show it.")
    ),
    section(
      "round",
      "Rounding",
      p("There's no round function. To round to two places, format the number and turn it back into a number:"),
      code(`float(formatNumber(variables('Total'), 'F2'))`),
      p("To drop the decimals completely, take the part before the decimal point:"),
      code(`int(first(split(string(variables('Total')), '.')))`),
      note("That second expression truncates rather than rounds, and it assumes a full stop as the decimal point. The [numbers guide](/guides/power-automate-numbers-int-float-decimal) has more options.")
    ),
    section(
      "safe",
      "Convert safely",
      p("Check the text first with [isInt or isFloat](/expressions/isint-isfloat), or give a default for blanks:"),
      code(`if(isFloat(coalesce(triggerBody()?['Amount'], '')), float(triggerBody()?['Amount']), 0)`)
    )
  ],
  faqs: [
    { question: "How do I convert text to a number in Power Automate?", answer: "Use int() for whole numbers and float() for numbers with decimals. For example, float(triggerBody()?['Price'])." },
    { question: "Is there a round function in Power Automate?", answer: "No. Use float(formatNumber(value, 'F2')) to round to two decimal places, changing the 2 for other precisions." },
    { question: "Why does int fail on my number?", answer: "Because the text has a decimal point, a thousands separator or a space. Use float, or clean the text with replace first." }
  ],
  relatedExpressions: ["isint-isfloat", "formatnumber", "add-sub-mul-div", "string", "greater-less"],
  relatedGuides: ["power-automate-numbers-int-float-decimal"],
  relatedErrors: ["template-function-int-invoked-with-parameter-not-valid-cannot-be-converted", "variable-cannot-be-initialized-or-updated-with-value-of-type"],
  relatedPatterns: ["excel-date-serial-number-power-automate"],
  relatedTools: ["power-automate-expression-builder"],
  sources: [wdlRef("int", "int() in the workflow expression reference"), wdlRef("float", "float() in the workflow expression reference"), wdlRef("decimal", "decimal() in the workflow expression reference")]
};

export const stringExpression: ExpressionPage = {
  slug: "string",
  name: "string",
  category: "Conversion",
  title: "string in Power Automate: turn any value into text",
  description: "How the Power Automate string expression turns numbers, booleans, objects and null into text, and when you need it for variables, comparisons and JSON.",
  keywords: ["Power Automate string", "string expression", "convert number to string Power Automate", "object to string Power Automate", "null to empty string"],
  published,
  updated: published,
  quickAnswer: "string(value) returns the text version of any value. Numbers become their digits, true becomes 'true', objects and arrays become JSON text, and null becomes an empty string. Use it when an action or a string variable needs text, or to see the raw JSON of an object.",
  syntax: "string(<value>)",
  parameters: [["`value`", "Required", "Any value. Null gives an empty string."]],
  returns: "A string.",
  watchOut: "Microsoft notes that comparing null isn't the same as comparing an empty string. Converting with string() first changes what a condition sees.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`string(10)                          // "10"
string(json('{"name":"Sophie"}'))   // "{\\"name\\":\\"Sophie\\"}"
string(null)                        // ""`)
    ),
    section(
      "uses",
      "When you need it",
      ul(
        "**Set a string variable** from a number or a yes/no column, which otherwise fails with [variable cannot be updated with a value of type](/errors/variable-cannot-be-initialized-or-updated-with-value-of-type).",
        "**Keep decimal precision** from [decimal()](/expressions/int-float-decimal).",
        "**Write JSON into a text field**, such as a SharePoint multi-line column or a log row.",
        "**Look inside an object** in a Compose while you debug."
      )
    ),
    section(
      "booleans",
      "Booleans as text",
      p("Don't turn a boolean into text just to compare it. Compare the boolean itself, and if the text form might vary in case, lower-case it first:"),
      code(`equals(toLower(string(triggerBody()?['IsActive'])), 'true')`)
    )
  ],
  faqs: [
    { question: "How do I convert a number to text in Power Automate?", answer: "Use string(number). For a particular layout, such as two decimals or a currency symbol, use formatNumber instead." },
    { question: "What does string return for null?", answer: "An empty string. Microsoft's reference says null, or anything that evaluates to null, becomes \"\"." }
  ],
  relatedExpressions: ["int-float-decimal", "json", "formatnumber", "bool", "coalesce"],
  relatedGuides: ["power-automate-variables-vs-compose"],
  relatedErrors: ["variable-cannot-be-initialized-or-updated-with-value-of-type"],
  relatedPatterns: [],
  relatedTools: ["power-automate-expression-builder"],
  sources: [wdlRef("string", "string() in the workflow expression reference")]
};

export const boolExpression: ExpressionPage = {
  slug: "bool",
  name: "bool",
  category: "Conversion",
  title: "bool in Power Automate: turn text or numbers into true or false",
  description: "How the bool expression converts 'true', 'false', 1 and 0 into booleans in Power Automate, and how to fix conditions that compare a boolean with the text 'true'.",
  keywords: ["Power Automate bool", "bool expression", "convert string to boolean Power Automate", "Power Automate true false", "condition true not working"],
  published,
  updated: published,
  quickAnswer: "bool(value) returns true or false. bool('true') and bool(1) give true, and bool('false') and bool(0) give false. Any number other than 0 is true. Use it when a value that means yes or no arrives as text, such as from an HTTP request, Excel or a Forms answer.",
  syntax: "bool(<value>)",
  parameters: [["`value`", "Required", "Text such as `'true'` or `'false'`, or a number."]],
  returns: "true or false.",
  watchOut: "Typing `true` into a condition's value box as plain text makes it the string 'true'. Type it as an expression instead.",
  sections: [
    section(
      "examples",
      "Examples",
      table(
        ["Expression", "Result"],
        ["`bool(1)`", "true"],
        ["`bool(0)`", "false"],
        ["`bool(-1)`", "true"],
        ["`bool('true')`", "true"],
        ["`bool('false')`", "false"]
      )
    ),
    section(
      "condition",
      "Conditions that never match",
      p("A Condition comparing a yes/no value with `true` fails silently when one side is text and the other a boolean. Make both sides booleans:"),
      code(`bool(triggerBody()?['Approved'])   is equal to   true (typed as an expression)`)
    ),
    section(
      "other",
      "Values like Yes and No",
      p("bool only understands true, false and numbers. Map other words with equals:"),
      code(`equals(toLower(triggerBody()?['Answer']), 'yes')`)
    )
  ],
  faqs: [
    { question: "How do I convert a string to a boolean in Power Automate?", answer: "Use bool('true') or bool('false'). For words like Yes and No, use equals(toLower(value), 'yes') instead." },
    { question: "Why doesn't my condition match true?", answer: "One side is probably the text 'true' and the other a boolean. Type true on the right through the expression box, and wrap the left in bool() if it's text." }
  ],
  relatedExpressions: ["equals", "if", "string", "empty"],
  relatedGuides: ["power-automate-expressions-explained"],
  relatedErrors: [],
  relatedPatterns: [],
  relatedTools: ["power-automate-expression-builder"],
  sources: [wdlRef("bool", "bool() in the workflow expression reference")]
};

export const jsonExpression: ExpressionPage = {
  slug: "json",
  name: "json",
  category: "Conversion",
  title: "json in Power Automate: turn text into an object or array",
  description: "How the Power Automate json expression turns a JSON string or XML into an object or array you can read with property names, and when to use Parse JSON instead.",
  keywords: ["Power Automate json", "json expression", "string to json Power Automate", "convert text to object Power Automate", "json vs parse json"],
  published,
  updated: published,
  quickAnswer: "json('text') parses a JSON string into a real object or array, so you can read it with ?['property'] or loop over it. json(xml(...)) turns XML into JSON. Use it on text that holds JSON, such as a string from Power Apps, a file or an HTTP response sent as text. Parse JSON does the same and also gives you dynamic content, at the cost of a schema.",
  syntax: `json('<value>')
json(xml('<value>'))`,
  parameters: [["`value`", "Required", "A string holding valid JSON, or XML."]],
  returns: "An object, an array or a simple value.",
  watchOut: "Invalid JSON, such as single quotes around names or a trailing comma, fails the expression. Check the text in a Compose first.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`json('[1, 2, 3]')                                  // [1, 2, 3]
json('{"fullName": "Sophia Owen"}')?['fullName']   // "Sophia Owen"
json(triggerBody()?['text'])?['items']             // an array inside text from Power Apps`)
    ),
    section(
      "vs-parse",
      "json() compared with the Parse JSON action",
      table(
        ["", "json()", "Parse JSON action"],
        ["Needs a schema", "No", "Yes"],
        ["Dynamic content for later steps", "No, you type paths", "Yes"],
        ["Fails on null where the schema says string", "No", "Yes"],
        ["Extra action in the flow", "No", "Yes"]
      ),
      p("Use json() for one or two values. Use Parse JSON when you'll pick many fields from dynamic content. See the [Parse JSON guide](/guides/power-automate-parse-json-guide).")
    ),
    section(
      "lookup",
      "A lookup table in one expression",
      p("json() also builds a small object you can index into, which replaces a long nested if:"),
      code(`json('{"UK":"en-GB","US":"en-US","DE":"de-DE"}')?[triggerBody()?['Country']]`)
    ),
    section(
      "xml",
      "From XML",
      p("json(xml(text)) converts XML into JSON. Attributes become properties starting with `@`. Microsoft warns that the shape changes with the input: one child element gives an object, several give an array. Wrap the result in [array()](/expressions/array) where you need a list either way, or use [xpath](/expressions/xml-xpath) to pick values instead.")
    )
  ],
  faqs: [
    { question: "How do I convert a string to JSON in Power Automate?", answer: "Use json(yourString). Then read properties with ?['name'], for example json(variables('Payload'))?['id']." },
    { question: "Should I use json() or Parse JSON?", answer: "json() is quicker for one or two values and doesn't fail on unexpected nulls. Parse JSON is better when you need dynamic content for many fields." }
  ],
  relatedExpressions: ["string", "xml-xpath", "array", "addproperty-setproperty-removeproperty", "coalesce"],
  relatedGuides: ["power-automate-parse-json-guide", "power-automate-expressions-explained"],
  relatedErrors: ["parse-json-schema-validation-failed-expected-string-got-null", "invalidtemplate-unable-to-process-template-language-expressions"],
  relatedPatterns: ["power-automate-parse-json-from-power-apps", "xml-xpath-parse-power-automate"],
  relatedTools: ["power-automate-expression-builder"],
  sources: [wdlRef("json", "json() in the workflow expression reference")]
};

export const arrayExpression: ExpressionPage = {
  slug: "array",
  name: "array",
  category: "Conversion",
  title: "array in Power Automate: wrap a value in an array",
  description: "How the array expression wraps a single value in an array in Power Automate, and how to use it when an API sometimes returns one object and sometimes a list.",
  keywords: ["Power Automate array function", "convert to array Power Automate", "single object to array", "foreach expression must be array fix", "array expression"],
  published,
  updated: published,
  quickAnswer: "array(value) returns an array with value as its only item: array('hello') gives [\"hello\"]. Use it when a loop needs an array but you have a single value, or when XML or an API gives one object for one result and an array for several. For several separate values, use createArray instead.",
  syntax: "array('<value>')",
  parameters: [["`value`", "Required", "The value to put in the array."]],
  returns: "An array with one item.",
  watchOut: "array() doesn't parse text. `array('[1,2]')` gives an array holding that text. Use [json](/expressions/json) to read JSON text.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`array('hello')                    // ["hello"]
createArray('a', 'b')             // ["a", "b"] (several values)
json('[1, 2]')                    // [1, 2] (JSON text)`)
    ),
    section(
      "one-or-many",
      "When the result is sometimes one object",
      p("XML converted with json(xml(...)) gives an object for one child element and an array for several. Apply to each fails on the object with [the foreach expression must be a valid array](/errors/foreach-expression-result-must-be-valid-array). Test the shape and wrap it:"),
      code(`if(
  startsWith(string(outputs('Compose_items')), '['),
  outputs('Compose_items'),
  array(outputs('Compose_items'))
)`),
      note("This checks whether the JSON text starts with a square bracket, which is how arrays are written.")
    )
  ],
  faqs: [
    { question: "What's the difference between array() and createArray()?", answer: "array() takes one value and wraps it. createArray() takes several values and puts them all in one array." },
    { question: "How do I turn JSON text into an array?", answer: "Use json('[...]'), not array(). array() would give an array holding the text as one item." }
  ],
  relatedExpressions: ["createarray-range", "json", "xml-xpath", "length"],
  relatedGuides: ["power-automate-parse-json-guide"],
  relatedErrors: ["foreach-expression-result-must-be-valid-array"],
  relatedPatterns: ["xml-xpath-parse-power-automate"],
  relatedTools: ["power-automate-expression-builder"],
  sources: [wdlRef("array", "array() in the workflow expression reference")]
};

export const base64Expression: ExpressionPage = {
  slug: "base64",
  name: "base64, base64ToString and base64ToBinary",
  category: "Conversion",
  title: "base64 in Power Automate: encode and decode files and text",
  description: "How base64, base64ToString and base64ToBinary encode and decode content in Power Automate, how file content is stored, and when you don't need them because flows decode for you.",
  keywords: ["Power Automate base64", "base64ToString", "base64ToBinary", "decode base64 Power Automate", "Power Automate file content base64"],
  published,
  updated: published,
  quickAnswer: "base64('text') encodes text as base64, base64ToString('aGVsbG8=') decodes it back to text, and base64ToBinary turns base64 into file content you can send or save. Most connectors pass files as an object with $content-type and $content, where $content is already base64. Flows decode that for you when a file goes into a Create file or attachment box, so you often don't need these functions.",
  syntax: `base64('<value>')
base64ToString('<value>')
base64ToBinary('<value>')`,
  parameters: [["`value`", "Required", "The text to encode, or the base64 string to decode."]],
  returns: "A string, or binary content for base64ToBinary.",
  watchOut: "Microsoft notes these functions can vanish from the designer view after you save, leaving only their input. The flow still runs them; check in Peek code.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`base64('hello')                 // "aGVsbG8="
base64ToString('aGVsbG8=')      // "hello"
base64ToBinary('aGVsbG8=')      // binary content`)
    ),
    section(
      "file-content",
      "Reading text from a file",
      p("Get file content returns an object like this:"),
      code(`{
  "$content-type": "text/csv",
  "$content": "SWQsTmFtZQ0KMSxKbw=="
}`),
      p("To get the text of a CSV or text file, decode $content:"),
      code(`base64ToString(body('Get_file_content')?['$content'])`),
      p("Some connectors return text files as plain text already. Look at the output in the run history first: if you can read it, you don't need to decode it.")
    ),
    section(
      "attachments",
      "Email attachments and HTTP uploads",
      ul(
        "**Attachments from the email trigger** come as base64 in `contentBytes`. Pass them straight into Create file's content box; the flow converts them.",
        "**An HTTP call that expects raw bytes** with the `application/octet-stream` content type can take `base64ToBinary(...)` as the body.",
        "**A Power Apps image or file** sent to a flow arrives as a data URI; see [dataUri and binary](/expressions/binary-datauri)."
      )
    )
  ],
  faqs: [
    { question: "How do I decode base64 in Power Automate?", answer: "Use base64ToString(value). For file content from Get file content, decode the $content property: base64ToString(body('Get_file_content')?['$content'])." },
    { question: "Why did my base64 function disappear from the action?", answer: "Microsoft notes the designer hides some encoding functions after you leave and come back, showing only their input. They still run. Editing the value in the designer can remove them, so check in Peek code." }
  ],
  relatedExpressions: ["binary-datauri", "uricomponent", "string", "json"],
  relatedGuides: ["power-automate-copy-move-sharepoint-files", "power-automate-send-http-request-to-sharepoint"],
  relatedErrors: ["contentconversionfailed-power-automate"],
  relatedPatterns: [],
  relatedTools: ["power-automate-expression-builder"],
  sources: [
    wdlRef("base64", "base64() in the workflow expression reference"),
    wdlRef("base64ToString", "base64ToString() in the workflow expression reference"),
    wdlRef("base64ToBinary", "base64ToBinary() in the workflow expression reference"),
    wdlRef("base64-encoding-decoding", "Base64 encoding and decoding in workflows")
  ]
};

export const binaryDataUriExpression: ExpressionPage = {
  slug: "binary-datauri",
  name: "binary, dataUri, dataUriToBinary and dataUriToString",
  category: "Conversion",
  title: "dataUri and dataUriToBinary in Power Automate: images and files from Power Apps",
  description: "How dataUri, dataUriToBinary, dataUriToString and binary convert between text, data URIs and file content in Power Automate, including saving a Power Apps image to SharePoint.",
  keywords: ["Power Automate dataUriToBinary", "Power Automate dataUri", "save Power Apps image to SharePoint", "Power Automate binary", "data uri to file"],
  published,
  updated: published,
  quickAnswer: "dataUri('hello') turns text into a data URI such as data:text/plain;charset=utf-8;base64,aGVsbG8=. dataUriToBinary(uri) turns a data URI back into file content, and dataUriToString(uri) back into text. binary('text') turns text into file content. The common use is saving a camera photo, pen input or file sent from Power Apps: pass dataUriToBinary(...) to the File Content box of Create file.",
  syntax: `dataUri('<value>')
dataUriToBinary('<value>')
dataUriToString('<value>')
binary('<value>')`,
  parameters: [["`value`", "Required", "The text to convert, or the data URI to decode."]],
  returns: "A string for dataUri and dataUriToString; binary content for dataUriToBinary and binary.",
  watchOut: "A data URI starts with `data:`. If the text you received has no prefix, it's plain base64; use [base64ToBinary](/expressions/base64) instead.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`dataUri('hello')
// "data:text/plain;charset=utf-8;base64,aGVsbG8="

dataUriToString('data:text/plain;charset=utf-8;base64,aGVsbG8=')
// "hello"`)
    ),
    section(
      "power-apps",
      "Save a Power Apps photo to SharePoint",
      p("In Power Apps, send the image as JSON text so it arrives as a data URI:"),
      code(`SavePhoto.Run(JSON(Camera1.Photo, JSONFormat.IncludeBinaryData))`),
      p("JSON wraps the value in double quotes. In the flow, remove them and decode:"),
      code(`dataUriToBinary(replace(triggerBody()['text'], '"', ''))`),
      p("Put that in the **File Content** box of SharePoint's Create file action, with a name ending in `.png` or `.jpg`.")
    ),
    section(
      "text-file",
      "Make a text file from text",
      p("Create file usually accepts plain text in its content box. When an action insists on binary content, wrap the text in binary():"),
      code(`binary(outputs('Compose_csv'))`)
    )
  ],
  faqs: [
    { question: "How do I save an image from Power Apps with Power Automate?", answer: "Send JSON(image, JSONFormat.IncludeBinaryData) from Power Apps, then use dataUriToBinary on the value in the flow, after removing the surrounding quotes, as the File Content of Create file." },
    { question: "What's the difference between dataUriToBinary and base64ToBinary?", answer: "dataUriToBinary expects the full data URI, starting with data: and the content type. base64ToBinary expects only the base64 part." }
  ],
  relatedExpressions: ["base64", "replace", "uricomponent", "json"],
  relatedGuides: ["power-automate-copy-move-sharepoint-files"],
  relatedErrors: ["contentconversionfailed-power-automate"],
  relatedPatterns: ["power-automate-parse-json-from-power-apps"],
  relatedTools: ["power-automate-expression-builder"],
  sources: [
    wdlRef("dataUri", "dataUri() in the workflow expression reference"),
    wdlRef("dataUriToBinary", "dataUriToBinary() in the workflow expression reference"),
    wdlRef("dataUriToString", "dataUriToString() in the workflow expression reference"),
    wdlRef("binary", "binary() in the workflow expression reference")
  ]
};

export const uriComponentExpression: ExpressionPage = {
  slug: "uricomponent",
  name: "uriComponent, encodeUriComponent, decodeUriComponent and uriComponentToString",
  category: "Conversion",
  title: "URL encoding and special characters in Power Automate expressions",
  description: "How uriComponent encodes text for a URL, how decodeUriComponent and uriComponentToString decode it, and how decodeUriComponent gives you new lines, tabs and other special characters in expressions.",
  keywords: ["Power Automate uriComponent", "encodeUriComponent", "decodeUriComponent new line", "url encode Power Automate", "Power Automate line break expression"],
  published,
  updated: published,
  quickAnswer: "uriComponent('a b&c') encodes text so it's safe in a URL, giving a%20b%26c. encodeUriComponent does the same; Microsoft prefers uriComponent. decodeUriComponent and uriComponentToString decode it back. decodeUriComponent is also the usual way to type a special character: decodeUriComponent('%0A') is a new line.",
  syntax: `uriComponent('<value>')
encodeUriComponent('<value>')
decodeUriComponent('<value>')
uriComponentToString('<value>')`,
  parameters: [["`value`", "Required", "The text to encode, or the encoded text to decode."]],
  returns: "A string.",
  watchOut: "Encode only the value part of a URL, such as a search term, never the whole address. Encoding `https://` turns it into `https%3A%2F%2F`.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`uriComponent('https://contoso.com')                    // "https%3A%2F%2Fcontoso.com"
uriComponentToString('https%3A%2F%2Fcontoso.com')      // "https://contoso.com"
decodeUriComponent('%0A')                              // a new line`)
    ),
    section(
      "url",
      "Build a URL with a value",
      code(`concat('https://contoso.sharepoint.com/sites/hr/_api/web/lists/getbytitle(''',
  uriComponent(variables('ListName')),
  ''')/items')`),
      p("Spaces, ampersands and other characters in the list name would otherwise break the request.")
    ),
    section(
      "special",
      "Special characters",
      table(
        ["Character", "Expression"],
        ["New line (line feed)", "`decodeUriComponent('%0A')`"],
        ["Carriage return", "`decodeUriComponent('%0D')`"],
        ["Windows line ending", "`decodeUriComponent('%0D%0A')`"],
        ["Tab", "`decodeUriComponent('%09')`"],
        ["Non-breaking space", "`decodeUriComponent('%C2%A0')`"]
      ),
      p("Use these with [split](/expressions/split), [replace](/expressions/replace) and [concat](/expressions/concat).")
    )
  ],
  faqs: [
    { question: "How do I add a line break in a Power Automate expression?", answer: "Use decodeUriComponent('%0A'). For example, concat('Line one', decodeUriComponent('%0A'), 'Line two')." },
    { question: "What's the difference between uriComponent and encodeUriComponent?", answer: "None in what they return. Microsoft's reference says they work the same way and recommends uriComponent." }
  ],
  relatedExpressions: ["concat", "replace", "split", "uri-parts", "base64"],
  relatedGuides: ["power-automate-send-http-request-to-sharepoint", "power-automate-http-quick-start"],
  relatedErrors: [],
  relatedPatterns: [],
  relatedTools: ["power-automate-expression-builder"],
  sources: [
    wdlRef("uriComponent", "uriComponent() in the workflow expression reference"),
    wdlRef("encodeUriComponent", "encodeUriComponent() in the workflow expression reference"),
    wdlRef("decodeUriComponent", "decodeUriComponent() in the workflow expression reference"),
    wdlRef("uriComponentToString", "uriComponentToString() in the workflow expression reference")
  ]
};

export const isIntFloatExpression: ExpressionPage = {
  slug: "isint-isfloat",
  name: "isInt and isFloat",
  category: "Conversion",
  title: "isInt and isFloat in Power Automate: check text is a number",
  description: "How isInt and isFloat test whether text holds a whole number or a decimal number in Power Automate, so you can convert safely and validate form input.",
  keywords: ["Power Automate isInt", "Power Automate isFloat", "check if string is number Power Automate", "validate number Power Automate", "isnumeric Power Automate"],
  published,
  updated: published,
  quickAnswer: "isInt('10') returns true when the text is a whole number, and isFloat('10.5') when it's any number, with or without decimals. isFloat takes an optional locale for numbers written with a comma as the decimal point. Use them before int() or float() so bad input takes a different path instead of failing the flow.",
  syntax: `isInt('<string>')
isFloat('<string>', '<locale>'?)`,
  parameters: [
    ["`string`", "Required", "The text to test."],
    ["`locale`", "Optional (isFloat)", "A culture code such as `de-DE`."]
  ],
  returns: "true or false.",
  watchOut: "isFloat accepts thousands separators, such as '10,000.00'. float() accepts them too, but make sure the separator matches the locale you pass.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`isInt('10')                        // true
isFloat('10,000.00')               // true
isFloat('10.000,00', 'de-DE')      // true`)
    ),
    section(
      "validate",
      "Convert only when it's a number",
      code(`if(isFloat(coalesce(triggerBody()?['Quantity'], '')),
   float(triggerBody()?['Quantity']),
   0)`),
      p("For form input, a condition with isInt or isFloat can send the submitter a message asking them to fix the value instead.")
    )
  ],
  faqs: [
    { question: "Is there an isNumeric function in Power Automate?", answer: "Use isFloat for any number and isInt for whole numbers." },
    { question: "Does isInt accept '10.0'?", answer: "Microsoft's reference only shows plain digits. Treat anything with a decimal point as a float and test with isFloat." }
  ],
  relatedExpressions: ["int-float-decimal", "if", "coalesce", "empty"],
  relatedGuides: ["power-automate-numbers-int-float-decimal"],
  relatedErrors: ["template-function-int-invoked-with-parameter-not-valid-cannot-be-converted"],
  relatedPatterns: [],
  relatedTools: ["power-automate-expression-builder"],
  sources: [wdlRef("isInt", "isInt() in the workflow expression reference"), wdlRef("isFloat", "isFloat() in the workflow expression reference")]
};

export const addSubMulDivExpression: ExpressionPage = {
  slug: "add-sub-mul-div",
  name: "add, sub, mul, div and pow",
  category: "Maths",
  title: "add, sub, mul and div in Power Automate: maths in expressions",
  description: "How add, sub, mul, div and pow do arithmetic in Power Automate expressions, why div drops the decimals with whole numbers, and how to nest them for longer sums.",
  keywords: ["Power Automate add", "Power Automate divide", "Power Automate multiply", "div whole number Power Automate", "Power Automate maths expression"],
  published,
  updated: published,
  quickAnswer: "add(a, b) adds, sub(a, b) subtracts b from a, mul(a, b) multiplies, div(a, b) divides and pow(a, b) raises a to the power b. There are no + - * / operators in flow expressions, so nest the functions for longer sums. div(11, 5) gives 2, not 2.2, because both are whole numbers; make one a decimal to keep the fraction: div(11, 5.0).",
  syntax: `add(<number1>, <number2>)
sub(<number1>, <number2>)
mul(<number1>, <number2>)
div(<dividend>, <divisor>)
pow(<base>, <exponent>)`,
  parameters: [
    ["`number1`, `number2`", "Required", "Integers or decimals. Each function takes exactly two."],
    ["`divisor`", "Required (div)", "Can't be zero."]
  ],
  returns: "A number. Integer when both inputs are integers, otherwise a decimal. pow always returns a decimal.",
  watchOut: "Integer division drops the remainder: `div(7, 2)` is 3. Use `div(7, 2.0)` or `div(float(x), y)` for 3.5.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`add(1, 1.5)        // 2.5
sub(10.3, .3)      // 10
mul(1.5, 2)        // 3
div(10, 5)         // 2
div(11, 5)         // 2 (whole numbers)
div(11, 5.0)       // 2.2
pow(2, 10)         // 1024.0`)
    ),
    section(
      "nested",
      "Longer calculations",
      p("Each function takes two numbers, so a longer sum is a nest. (Price × Quantity) + Shipping, less 10%:"),
      code(`mul(
  add(mul(variables('Price'), variables('Quantity')), variables('Shipping')),
  0.9
)`),
      p("Read nests from the inside out. Splitting a long calculation over two Compose actions makes it easier to check in the run history.")
    ),
    section(
      "text",
      "Numbers that arrive as text",
      p("Values from forms, Excel and HTTP responses are often text. Convert them first with [float or int](/expressions/int-float-decimal):"),
      code(`add(float(triggerBody()?['Subtotal']), float(triggerBody()?['Tax']))`)
    ),
    section(
      "dates",
      "Adding to dates",
      p("add works on numbers, not dates. To move a date, use [addDays and its family](/expressions/adddays-addhours).")
    )
  ],
  faqs: [
    { question: "Why does div return a whole number in Power Automate?", answer: "Because both numbers are integers, so the result is an integer and the remainder is dropped. Make one of them a decimal, for example div(float(a), b) or div(a, 2.0)." },
    { question: "How do I add more than two numbers?", answer: "Nest add: add(add(a, b), c). For a whole array of numbers, loop and increment a variable, or use the approach in the numbers guide." },
    { question: "Can I use + and - in expressions?", answer: "No. Flow expressions have no arithmetic operators. Use add, sub, mul and div." }
  ],
  relatedExpressions: ["mod", "min-max", "int-float-decimal", "formatnumber", "rand"],
  relatedGuides: ["power-automate-numbers-int-float-decimal"],
  relatedErrors: ["invalidtemplate-unable-to-process-template-language-expressions"],
  relatedPatterns: [],
  relatedTools: ["power-automate-expression-builder"],
  sources: [
    wdlRef("add", "add() in the workflow expression reference"),
    wdlRef("sub", "sub() in the workflow expression reference"),
    wdlRef("mul", "mul() in the workflow expression reference"),
    wdlRef("div", "div() in the workflow expression reference"),
    wdlRef("pow", "pow() in the workflow expression reference")
  ]
};

export const modExpression: ExpressionPage = {
  slug: "mod",
  name: "mod",
  category: "Maths",
  title: "mod in Power Automate: the remainder after division",
  description: "How the mod expression returns the remainder of a division in Power Automate, with uses for odd and even tests, every-Nth-item logic and alternating rows.",
  keywords: ["Power Automate mod", "modulo Power Automate", "remainder Power Automate", "odd even Power Automate", "every nth item Power Automate"],
  published,
  updated: published,
  quickAnswer: "mod(a, b) returns what's left after dividing a by b: mod(7, 3) is 1. It's the usual way to test for even numbers, mod(x, 2) = 0, or to do something on every Nth loop pass. When a number is negative, the result has the same sign as the first number.",
  syntax: "mod(<dividend>, <divisor>)",
  parameters: [
    ["`dividend`", "Required", "The number to divide."],
    ["`divisor`", "Required", "The number to divide by. Can't be zero."]
  ],
  returns: "A number.",
  watchOut: "`mod(-5, 2)` is -1, not 1. Test for odd numbers with `not(equals(mod(x, 2), 0))`, not `equals(mod(x, 2), 1)`.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`mod(3, 2)      // 1
mod(-5, 2)     // -1
mod(4, -3)     // 1
mod(10, 5)     // 0`)
    ),
    section(
      "nth",
      "Every Nth pass of a loop",
      p("Inside Apply to each there's no built-in counter, but a variable you increment works. Pause every 50 items to stay under a connector's limits:"),
      code(`equals(mod(variables('Counter'), 50), 0)`)
    ),
    section(
      "rows",
      "Alternating row colours in an HTML table",
      code(`if(equals(mod(variables('Row'), 2), 0), '#f4f6f5', '#ffffff')`)
    )
  ],
  faqs: [
    { question: "How do I check if a number is even in Power Automate?", answer: "Use equals(mod(number, 2), 0). It's true for even numbers." },
    { question: "What does mod return for negative numbers?", answer: "A result with the same sign as the first number. mod(-5, 2) returns -1." }
  ],
  relatedExpressions: ["add-sub-mul-div", "if", "equals", "createarray-range"],
  relatedGuides: ["power-automate-numbers-int-float-decimal"],
  relatedErrors: [],
  relatedPatterns: ["power-automate-email-html-table"],
  relatedTools: ["power-automate-expression-builder"],
  sources: [wdlRef("mod", "mod() in the workflow expression reference")]
};

export const minMaxExpression: ExpressionPage = {
  slug: "min-max",
  name: "min and max",
  category: "Maths",
  title: "min and max in Power Automate: lowest and highest values",
  description: "How the min and max expressions return the lowest or highest number from a list of values or an array in Power Automate, and how to use them on a column from Get items.",
  keywords: ["Power Automate max", "Power Automate min", "highest value Power Automate", "max of array Power Automate", "Power Automate largest number"],
  published,
  updated: published,
  quickAnswer: "max(1, 2, 3) returns 3 and min(1, 2, 3) returns 1. Both also take an array: max(createArray(1, 2, 3)). To get the highest value in a column, use a Select action to make an array of just that column, then pass it to max. They also make a value stay within limits, such as min(x, 100).",
  syntax: `max(<number1>, <number2>, ...)
max(<array>)
min(<number1>, <number2>, ...)
min(<array>)`,
  parameters: [["`numbers` or `array`", "Required", "Several numbers, or one array of numbers."]],
  returns: "A number.",
  watchOut: "The array must hold numbers. An array of records, or numbers stored as text, fails. Select the column and convert it with float in the Select.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`max(1, 2, 3)                   // 3
min(createArray(1, 2, 3))      // 1
max(body('Select_amounts'))    // highest amount`)
    ),
    section(
      "column",
      "Highest value in a list column",
      ul(
        "Add a **Select** action. From: the value array of Get items.",
        "Switch the Map to text mode and enter `float(item()?['Amount'])`.",
        "Use `max(body('Select'))` wherever you need the highest amount."
      )
    ),
    section(
      "clamp",
      "Keep a number within limits",
      code(`min(max(variables('Discount'), 0), 50)   // between 0 and 50`)
    )
  ],
  faqs: [
    { question: "How do I find the maximum value in an array in Power Automate?", answer: "Use max(yourArray). If the array holds records, make an array of the one number column with a Select action first." },
    { question: "Can max compare dates?", answer: "No, it takes numbers. Compare dates with ticks(), or sort the dates and take the last one." }
  ],
  relatedExpressions: ["sort-reverse", "add-sub-mul-div", "ticks", "length"],
  relatedGuides: ["power-automate-data-operations-select-filter-join", "power-automate-numbers-int-float-decimal"],
  relatedErrors: [],
  relatedPatterns: [],
  relatedTools: ["power-automate-expression-builder"],
  sources: [wdlRef("max", "max() in the workflow expression reference"), wdlRef("min", "min() in the workflow expression reference")]
};

export const randExpression: ExpressionPage = {
  slug: "rand",
  name: "rand",
  category: "Maths",
  title: "rand in Power Automate: a random number",
  description: "How the rand expression returns a random whole number in a range in Power Automate, why the top number is never returned, and how to pick a random item from an array.",
  keywords: ["Power Automate rand", "random number Power Automate", "random item from array Power Automate", "rand expression", "pick random Power Automate"],
  published,
  updated: published,
  quickAnswer: "rand(min, max) returns a random whole number from min up to, but not including, max. rand(1, 5) gives 1, 2, 3 or 4. To pick a random item from an array, use the array's length as the top: variables('Names')[rand(0, length(variables('Names')))].",
  syntax: "rand(<minValue>, <maxValue>)",
  parameters: [
    ["`minValue`", "Required", "The lowest number it can return."],
    ["`maxValue`", "Required", "One more than the highest number it can return."]
  ],
  returns: "An integer.",
  watchOut: "The top number is never returned. For a dice roll from 1 to 6, use `rand(1, 7)`.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`rand(1, 5)    // 1, 2, 3 or 4
rand(1, 7)    // a dice roll
rand(0, 100)  // 0 to 99`)
    ),
    section(
      "pick",
      "Pick a random item",
      code(`variables('Reviewers')[rand(0, length(variables('Reviewers')))]`),
      p("Store the result in a Compose or variable if more than one step needs it. Each call to rand gives a new number.")
    ),
    section(
      "delay",
      "Spread out retries",
      p("A Delay with a random count of seconds stops many runs from hitting an API at the same moment:"),
      code(`rand(5, 30)`)
    )
  ],
  faqs: [
    { question: "Does rand include the maximum value?", answer: "No. rand(1, 5) can return 1 to 4. Add one to the top number to include it." },
    { question: "How do I pick a random item from a list in Power Automate?", answer: "Index into the array with rand(0, length(array)), for example variables('Names')[rand(0, length(variables('Names')))]." }
  ],
  relatedExpressions: ["length", "guid", "add-sub-mul-div", "createarray-range"],
  relatedGuides: [],
  relatedErrors: [],
  relatedPatterns: [],
  relatedTools: ["power-automate-expression-builder"],
  sources: [wdlRef("rand", "rand() in the workflow expression reference")]
};

export const conversionMathExpressions: ExpressionPage[] = [
  intFloatDecimalExpression,
  stringExpression,
  boolExpression,
  jsonExpression,
  arrayExpression,
  base64Expression,
  binaryDataUriExpression,
  uriComponentExpression,
  isIntFloatExpression,
  addSubMulDivExpression,
  modExpression,
  minMaxExpression,
  randExpression
];
