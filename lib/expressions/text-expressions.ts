import { automateDoc, code, note, p, section, table, ul } from "../guides/types";
import { wdlRef, type ExpressionPage } from "./types";

// Checked on 2026-12-02 against Microsoft's "Reference guide to functions in expressions for workflows in
// Azure Logic Apps and Power Automate" (concat, substring, slice, replace, split, indexOf, lastIndexOf,
// nthIndexOf, startsWith, endsWith, toLower, toUpper, trim, formatNumber, guid and chunk).

const published = "2026-12-02";
const expressionsDoc = automateDoc("use-expressions-in-conditions", "Use expressions in conditions in Power Automate");

export const concatExpression: ExpressionPage = {
  slug: "concat",
  name: "concat",
  category: "Text",
  title: "concat in Power Automate: join text in an expression",
  description: "How the Power Automate concat expression joins two or more strings, how to add spaces, line breaks and quotes, and when string interpolation in a Compose action is simpler.",
  keywords: ["Power Automate concat", "concat expression", "Power Automate join strings", "Power Automate combine text", "concat new line Power Automate"],
  published,
  updated: published,
  quickAnswer: "concat('a', 'b', ...) joins two or more strings into one and returns it. Put text in single quotes, and pass dynamic content as more arguments: concat('Hello ', triggerBody()?['Name']). To put a single quote inside a string, type it twice. For a line break, use decodeUriComponent('%0A') as one of the arguments.",
  syntax: "concat('<text1>', '<text2>', ...)",
  parameters: [
    ["`text1`, `text2`, ...", "Required", "Two or more strings to join, in order. They can be literals in single quotes, dynamic content or other expressions."]
  ],
  returns: "A string. Microsoft caps the result at 104,857,600 characters.",
  watchOut: "Strings in expressions use single quotes, not double quotes. `concat(\"a\", \"b\")` is an invalid expression.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`concat('Hello', 'World')
// "HelloWorld"

concat('Hello', ' ', 'World')
// "Hello World"

concat('INV-', formatDateTime(utcNow(), 'yyyyMMdd'), '-', triggerBody()?['ID'])
// "INV-20261202-42" when the item ID is 42`)
    ),
    section(
      "quotes",
      "Quotes, spaces and line breaks",
      ul(
        "**A space** is just a string with a space in it: `' '`.",
        "**A single quote** inside a string is written as two single quotes. `concat('It''s ', 'done')` gives `It's done`.",
        "**A line break** has no literal in the expression box. Use `decodeUriComponent('%0A')` for a new line, or `decodeUriComponent('%0D%0A')` for a Windows line ending.",
        "**HTML email bodies** ignore line breaks. Join with `'<br>'` instead."
      ),
      code(`concat('Line one', decodeUriComponent('%0A'), 'Line two')`)
    ),
    section(
      "interpolation",
      "When you don't need concat at all",
      p("In a Compose action, a variable value or most action inputs, you can type text and drop dynamic content or expressions straight into the box. The designer joins them for you. That's easier to read than one long concat, and it's the same result."),
      p("Reach for concat when the joined text has to go inside another expression, such as a condition, a filter query built with `if`, or the input to `replace` or `toLower`.")
    ),
    section(
      "numbers",
      "Joining numbers and dates",
      p("To control how a number or date looks in the joined text, format it first. Use [formatNumber](/expressions/formatnumber) for numbers and [formatDateTime](/expressions/formatdatetime) for dates, then pass the result to concat.")
    )
  ],
  faqs: [
    { question: "How do I add a new line with concat in Power Automate?", answer: "Pass decodeUriComponent('%0A') as one of the arguments, for example concat('Line one', decodeUriComponent('%0A'), 'Line two'). In an HTML email body, use '<br>' instead, because HTML ignores line breaks." },
    { question: "How do I put an apostrophe inside a concat string?", answer: "Type two single quotes. concat('It''s ', 'done') returns It's done." },
    { question: "Is there a limit on how long the result can be?", answer: "Yes. Microsoft's reference says the result must not exceed 104,857,600 characters." }
  ],
  relatedExpressions: ["replace", "split", "formatnumber", "formatdatetime", "join"],
  relatedGuides: ["power-automate-expressions-explained", "power-automate-variables-vs-compose"],
  relatedErrors: ["invalidtemplate-unable-to-process-template-language-expressions", "the-expression-is-invalid-power-automate"],
  relatedPatterns: ["power-automate-email-html-table"],
  relatedTools: ["power-automate-expression-builder"],
  sources: [wdlRef("concat", "concat() in the workflow expression reference"), expressionsDoc]
};

export const substringExpression: ExpressionPage = {
  slug: "substring-slice",
  name: "substring and slice",
  category: "Text",
  title: "substring and slice in Power Automate: cut part of a string",
  description: "How substring and slice return part of a string in a Power Automate expression, why substring fails when the length runs past the end, and how to take the first or last characters safely.",
  keywords: ["Power Automate substring", "substring expression", "Power Automate slice", "Power Automate left characters", "Power Automate last characters", "substring length error"],
  published,
  updated: published,
  quickAnswer: "substring('text', start, length) returns length characters starting at position start, counting from 0. If start plus length runs past the end of the string, the flow fails. slice('text', start, end) returns the characters from start up to, but not including, end. It never fails for being too long, and a negative number counts back from the end, so slice(text, -4) gives the last four characters.",
  syntax: `substring('<text>', <startIndex>, <length>?)
slice('<text>', <startIndex>, <endIndex>?)`,
  parameters: [
    ["`text`", "Required", "The string to cut from."],
    ["`startIndex`", "Required", "Where to start, counting from 0. In slice, a negative number counts back from the end."],
    ["`length`", "Optional (substring)", "How many characters to take. Leave it out to take everything to the end."],
    ["`endIndex`", "Optional (slice)", "Where to stop. The character at this position isn't included. Negative counts back from the end."]
  ],
  returns: "A string.",
  watchOut: "substring fails when `startIndex + length` is longer than the text. Use slice, or check with [length](/expressions/length) first.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`substring('hello world', 6, 5)    // "world"
substring('hello world', 6)       // "world" (to the end)

slice('Hello World', 2)           // "llo World"
slice('Hello World', 2, 5)        // "llo"
slice('Hello World', -2)          // "ld"
slice('Hello World', 3, -1)       // "lo Worl"
slice('Hello World', 30)          // "" (no error)`)
    ),
    section(
      "first-last",
      "First and last characters",
      table(
        ["You want", "Expression"],
        ["First 3 characters", "`slice(text, 0, 3)`"],
        ["Last 4 characters", "`slice(text, -4)`"],
        ["Everything after the first 2", "`slice(text, 2)`"],
        ["Drop the last character", "`slice(text, 0, -1)`"]
      ),
      p("You can write the same with substring, but you have to work out the length yourself, and a short string makes the flow fail:"),
      code(`// Last 4 characters with substring
substring(variables('Code'), sub(length(variables('Code')), 4), 4)`)
    ),
    section(
      "between",
      "Text between two markers",
      p("Combine slice with [indexOf](/expressions/indexof) to pull out the part between two known pieces of text. This gets the ticket number from a subject such as `Re: [TKT-1042] Printer down`:"),
      code(`slice(
  triggerOutputs()?['body/subject'],
  add(indexOf(triggerOutputs()?['body/subject'], '['), 1),
  indexOf(triggerOutputs()?['body/subject'], ']')
)`),
      note("If either marker is missing, indexOf returns -1 and the result is wrong. Check with [contains](/expressions/contains) in a condition first.")
    )
  ],
  faqs: [
    { question: "Why does substring fail in Power Automate?", answer: "Because the start index plus the length is longer than the string. Unlike many languages, substring doesn't stop at the end of the text, it raises an error. Use slice instead, or leave out the length to take everything to the end." },
    { question: "Does substring start counting at 0 or 1?", answer: "At 0. substring('hello', 0, 1) returns h." },
    { question: "How do I get the last characters of a string?", answer: "Use slice with a negative start. slice('INV-2026-0042', -4) returns 0042." }
  ],
  relatedExpressions: ["indexof", "length", "split", "replace", "startswith-endswith"],
  relatedGuides: ["power-automate-expressions-explained"],
  relatedErrors: ["invalidtemplate-unable-to-process-template-language-expressions"],
  relatedPatterns: [],
  relatedTools: ["power-automate-expression-builder"],
  sources: [wdlRef("substring", "substring() in the workflow expression reference"), wdlRef("slice", "slice() in the workflow expression reference")]
};

export const replaceExpression: ExpressionPage = {
  slug: "replace",
  name: "replace",
  category: "Text",
  title: "replace in Power Automate: swap text in a string",
  description: "How the Power Automate replace expression swaps every match of a substring, why it is case-sensitive, and how to remove characters, line breaks and quotes from text.",
  keywords: ["Power Automate replace", "replace expression", "Power Automate remove characters", "Power Automate replace new line", "replace case insensitive Power Automate"],
  published,
  updated: published,
  quickAnswer: "replace('text', 'old', 'new') swaps every match of old for new and returns the result. It's case-sensitive, so 'Old' won't match 'old'. To remove text, replace it with an empty string: replace(text, '-', ''). If old isn't found, you get the original string back.",
  syntax: "replace('<text>', '<oldText>', '<newText>')",
  parameters: [
    ["`text`", "Required", "The string to search."],
    ["`oldText`", "Required", "The text to find. Case-sensitive."],
    ["`newText`", "Required", "What to put in its place. Use `''` to remove it."]
  ],
  returns: "A string with every match replaced. If there's no match, the original string.",
  watchOut: "replace is case-sensitive and has no wildcards or regular expressions. To match any case, lower-case the text first with [toLower](/expressions/tolower-toupper).",
  sections: [
    section(
      "examples",
      "Examples",
      code(`replace('the old string', 'old', 'new')   // "the new string"
replace('555-123-4567', '-', '')           // "5551234567"
replace('a, b, c', ', ', ';')              // "a;b;c"`)
    ),
    section(
      "chain",
      "Replacing several things",
      p("replace takes one search string at a time. Nest the calls to swap more than one:"),
      code(`replace(replace(replace(variables('FileName'), '/', '-'), ':', '-'), '?', '')`),
      p("Each call works on the result of the one inside it, so the order can matter when one replacement creates text another would match.")
    ),
    section(
      "special",
      "Line breaks, quotes and other special characters",
      table(
        ["Remove or swap", "Search text"],
        ["New line", "`decodeUriComponent('%0A')`"],
        ["Carriage return", "`decodeUriComponent('%0D')`"],
        ["Tab", "`decodeUriComponent('%09')`"],
        ["Single quote", "`''''` (two quotes, escaped)"],
        ["Double quote", "`'\"'`"]
      ),
      code(`// Turn new lines into <br> for an HTML email
replace(variables('Notes'), decodeUriComponent('%0A'), '<br>')`),
      note("Text from Windows apps and some forms uses `%0D%0A` for each line break. Replace `%0D` with nothing first, then `%0A`.")
    ),
    section(
      "case",
      "Case-insensitive replace",
      p("There's no option to ignore case. Lower-case the input and the search text, and accept that the whole result comes back in lower case:"),
      code(`replace(toLower(variables('Subject')), 'urgent', '')`)
    )
  ],
  faqs: [
    { question: "Is replace case-sensitive in Power Automate?", answer: "Yes. replace('Hello', 'hello', 'Hi') returns Hello unchanged. Lower-case both sides with toLower when case shouldn't matter." },
    { question: "Does replace change every match or only the first?", answer: "Every match. There's no option to replace only the first one; combine indexOf and slice for that." },
    { question: "Can I use a regular expression with replace?", answer: "No. Cloud flow expressions have no regular expression functions. Nest several replace calls, or run an Office Script or Azure Function when you need real pattern matching." }
  ],
  relatedExpressions: ["tolower-toupper", "substring-slice", "split", "trim", "concat"],
  relatedGuides: ["power-automate-expressions-explained"],
  relatedErrors: [],
  relatedPatterns: [],
  relatedTools: ["power-automate-expression-builder"],
  sources: [wdlRef("replace", "replace() in the workflow expression reference")]
};

export const splitExpression: ExpressionPage = {
  slug: "split",
  name: "split",
  category: "Text",
  title: "split in Power Automate: turn text into an array",
  description: "How the Power Automate split expression breaks a string into an array on a delimiter, how to get one part with an index, and how to split on new lines.",
  keywords: ["Power Automate split", "split expression", "Power Automate split string", "split by new line Power Automate", "Power Automate get first part of string"],
  published,
  updated: published,
  quickAnswer: "split('text', 'delimiter') breaks a string wherever the delimiter appears and returns an array of the pieces. Read one piece with an index in square brackets, starting at 0: split('a_b_c', '_')[1] gives b. Use first() and last() for the ends. If the delimiter isn't in the text, you get an array with the whole string as its only item.",
  syntax: "split('<text>', '<delimiter>')",
  parameters: [
    ["`text`", "Required", "The string to break up."],
    ["`delimiter`", "Required", "The text to split on. It can be more than one character, and it's removed from the pieces."]
  ],
  returns: "An array of strings.",
  watchOut: "Reading an index that isn't there, such as `[2]` on a two-item array, fails the run. Check with [length](/expressions/length) or use [last](/expressions/first-last).",
  sections: [
    section(
      "examples",
      "Examples",
      code(`split('a_b_c', '_')                 // ["a","b","c"]
split('a_b_c', ' ')                 // ["a_b_c"]
split('a_b_c', '_')[0]              // "a"
first(split('jo@contoso.com', '@')) // "jo"
last(split('report.final.pdf', '.'))  // "pdf"`)
    ),
    section(
      "lines",
      "Split on new lines",
      p("Text from a multi-line field, a file or an email splits on a line feed. Use decodeUriComponent to type one:"),
      code(`split(variables('Body'), decodeUriComponent('%0A'))`),
      p("Windows line endings leave a carriage return at the end of each piece. Remove it first, or split on both characters together:"),
      code(`split(variables('Body'), decodeUriComponent('%0D%0A'))`)
    ),
    section(
      "loop",
      "Looping over the pieces",
      p("The result is a normal array, so you can use it as the input of an **Apply to each**, **Filter array** or **Select** action. Inside the loop, [item()](/expressions/item-items) is the current piece."),
      code(`// Apply to each, input:
split(triggerBody()?['Recipients'], ';')

// Inside the loop, the trimmed address:
trim(item())`),
      note("A trailing delimiter, such as `a;b;`, gives an empty last item. Remove empty strings with a Filter array action where `item()` is not equal to an empty value.")
    )
  ],
  faqs: [
    { question: "How do I get the second part of a split string?", answer: "Add an index in square brackets after the split, starting at 0. split('North-East', '-')[1] returns East." },
    { question: "Can split use more than one character as the delimiter?", answer: "Yes. split('a, b, c', ', ') splits on the comma and the space together." },
    { question: "How do I split on several different delimiters?", answer: "Replace each delimiter with one common character first, then split on that. For example, split(replace(text, ';', ','), ',')." }
  ],
  relatedExpressions: ["join", "first-last", "length", "replace", "trim"],
  relatedGuides: ["power-automate-data-operations-select-filter-join", "power-automate-expressions-explained"],
  relatedErrors: ["array-index-0-is-outside-bounds-0-1-of-array-power-automate", "foreach-expression-result-must-be-valid-array"],
  relatedPatterns: [],
  relatedTools: ["power-automate-expression-builder"],
  sources: [wdlRef("split", "split() in the workflow expression reference")]
};

export const indexOfExpression: ExpressionPage = {
  slug: "indexof",
  name: "indexOf, lastIndexOf and nthIndexOf",
  category: "Text",
  title: "indexOf, lastIndexOf and nthIndexOf in Power Automate",
  description: "How indexOf, lastIndexOf and nthIndexOf find where text appears in a string in a Power Automate expression, what -1 means, and how to use the result with slice and substring.",
  keywords: ["Power Automate indexOf", "lastIndexOf Power Automate", "nthIndexOf", "Power Automate find position of character", "Power Automate text after character"],
  published,
  updated: published,
  quickAnswer: "indexOf('text', 'find') returns the position of the first match, counting from 0, or -1 when there's no match. lastIndexOf returns the position of the last match, and nthIndexOf('text', 'find', n) the nth. indexOf and lastIndexOf ignore case. Pass the position to slice or substring to cut the text before or after it.",
  syntax: `indexOf('<text>', '<searchText>')
lastIndexOf('<text>', '<searchText>')
nthIndexOf('<text>', '<searchText>', <occurrence>)`,
  parameters: [
    ["`text`", "Required", "The string to search."],
    ["`searchText`", "Required", "The text to find."],
    ["`occurrence`", "Required (nthIndexOf)", "Which match to find: 1 for the first, 2 for the second. A negative number counts from the end."]
  ],
  returns: "An integer: the position where the match starts, counting from 0, or -1 when it isn't found.",
  watchOut: "-1 means not found. Passing -1 on to slice or substring gives the wrong text or a failed run, so test for it first.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`indexOf('hello world', 'world')                    // 6
indexOf('hello world', 'WORLD')                    // 6 (ignores case)
indexOf('hello world', 'xyz')                      // -1
lastIndexOf('hello world hello world', 'world')    // 18
nthIndexOf('123456789123465789', '1', 2)           // 9`)
    ),
    section(
      "before-after",
      "Text before or after a character",
      table(
        ["You want", "Expression"],
        ["Before the first @", "`slice(t, 0, indexOf(t, '@'))`"],
        ["After the first @", "`slice(t, add(indexOf(t, '@'), 1))`"],
        ["After the last /", "`slice(t, add(lastIndexOf(t, '/'), 1))`"],
        ["Before the last .", "`slice(t, 0, lastIndexOf(t, '.'))`"]
      ),
      p("Here `t` stands for your text, such as `variables('Email')` or a dynamic content value. For a single delimiter, [split](/expressions/split) with first() or last() is often shorter.")
    ),
    section(
      "contains",
      "Use it as a contains test",
      p("To ask whether text appears at all, [contains](/expressions/contains) reads better. indexOf is useful when the position matters, or when you want the test to ignore case, because contains is case-sensitive:"),
      code(`greaterOrEquals(indexOf(triggerBody()?['Subject'], 'urgent'), 0)`)
    )
  ],
  faqs: [
    { question: "What does indexOf return when the text isn't found?", answer: "-1. Check for it before you use the result to cut a string." },
    { question: "Is indexOf case-sensitive in Power Automate?", answer: "No. Microsoft's reference says indexOf and lastIndexOf aren't case-sensitive, so indexOf('Hello', 'HELLO') returns 0." },
    { question: "How do I find the second occurrence of a character?", answer: "Use nthIndexOf with 2 as the occurrence: nthIndexOf('a-b-c', '-', 2) returns 3." }
  ],
  relatedExpressions: ["substring-slice", "contains", "split", "startswith-endswith", "replace"],
  relatedGuides: ["power-automate-expressions-explained"],
  relatedErrors: [],
  relatedPatterns: [],
  relatedTools: ["power-automate-expression-builder"],
  sources: [
    wdlRef("indexOf", "indexOf() in the workflow expression reference"),
    wdlRef("lastIndexOf", "lastIndexOf() in the workflow expression reference"),
    wdlRef("nthIndexOf", "nthIndexOf() in the workflow expression reference")
  ]
};

export const startsWithExpression: ExpressionPage = {
  slug: "startswith-endswith",
  name: "startsWith and endsWith",
  category: "Text",
  title: "startsWith and endsWith in Power Automate",
  description: "How the startsWith and endsWith expressions test the start or end of a string in Power Automate, use them in conditions and trigger conditions, and check file extensions.",
  keywords: ["Power Automate startsWith", "Power Automate endsWith", "check file extension Power Automate", "trigger condition starts with", "Power Automate string starts with"],
  published,
  updated: published,
  quickAnswer: "startsWith('text', 'start') returns true when the string begins with start, and endsWith('text', 'end') returns true when it ends with end. Both ignore case. They're the usual way to check a file extension, a prefix such as RE: on an email subject, or a code pattern in a condition or trigger condition.",
  syntax: `startsWith('<text>', '<searchText>')
endsWith('<text>', '<searchText>')`,
  parameters: [
    ["`text`", "Required", "The string to check."],
    ["`searchText`", "Required", "The text it should start or end with."]
  ],
  returns: "true or false.",
  watchOut: "If the text value is null, the expression can fail. Wrap dynamic content in [coalesce](/expressions/coalesce) when it might be empty.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`startsWith('hello world', 'hello')    // true
startsWith('hello world', 'HELLO')    // true (ignores case)
endsWith('report.PDF', '.pdf')        // true
endsWith('hello world', 'universe')   // false`)
    ),
    section(
      "files",
      "Only run for some file types",
      p("A trigger condition stops the flow from running at all for files you don't care about. In the trigger's **Settings**, add:"),
      code(`@endsWith(triggerOutputs()?['body/{FilenameWithExtension}'], '.pdf')`),
      p("To accept more than one type, wrap the tests in or:"),
      code(`@or(
  endsWith(triggerOutputs()?['body/{FilenameWithExtension}'], '.pdf'),
  endsWith(triggerOutputs()?['body/{FilenameWithExtension}'], '.docx')
)`),
      p("See the [trigger conditions guide](/guides/power-automate-trigger-conditions-guide) for where to type these and how to test them.")
    ),
    section(
      "replies",
      "Skip replies and forwards",
      code(`@not(or(
  startsWith(triggerOutputs()?['body/subject'], 'RE:'),
  startsWith(triggerOutputs()?['body/subject'], 'FW:')
))`)
    )
  ],
  faqs: [
    { question: "Are startsWith and endsWith case-sensitive?", answer: "No. Microsoft's reference says both aren't case-sensitive, so endsWith('file.PDF', '.pdf') is true." },
    { question: "How do I check a file extension in Power Automate?", answer: "Use endsWith on the file name with extension, for example endsWith(triggerOutputs()?['body/{FilenameWithExtension}'], '.pdf'). Put it in a trigger condition to skip other files entirely." }
  ],
  relatedExpressions: ["contains", "indexof", "and-or-not", "if"],
  relatedGuides: ["power-automate-trigger-conditions-guide", "power-automate-expressions-explained"],
  relatedErrors: ["template-function-expects-string-provided-value-null"],
  relatedPatterns: ["power-automate-trigger-condition-status-changed"],
  relatedTools: ["power-automate-expression-builder"],
  sources: [wdlRef("startsWith", "startsWith() in the workflow expression reference"), wdlRef("endsWith", "endsWith() in the workflow expression reference")]
};

export const toLowerExpression: ExpressionPage = {
  slug: "tolower-toupper",
  name: "toLower and toUpper",
  category: "Text",
  title: "toLower and toUpper in Power Automate: change case",
  description: "How toLower and toUpper change the case of text in a Power Automate expression, and how to use them to compare strings and emails without worrying about case.",
  keywords: ["Power Automate toLower", "Power Automate toUpper", "Power Automate lowercase", "Power Automate uppercase", "case insensitive compare Power Automate"],
  published,
  updated: published,
  quickAnswer: "toLower('text') returns the string in lower case and toUpper('text') in upper case. Characters without a case, such as numbers, stay as they are. The most common use is comparing two values when case shouldn't matter: equals(toLower(a), toLower(b)).",
  syntax: `toLower('<text>')
toUpper('<text>')`,
  parameters: [["`text`", "Required", "The string to change."]],
  returns: "A string.",
  watchOut: "There's no title case or proper case function. Upper-case the first letter with `toUpper(slice(t, 0, 1))` and join it to the rest.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`toLower('Hello World')    // "hello world"
toUpper('inv-0042')       // "INV-0042"`)
    ),
    section(
      "compare",
      "Compare without caring about case",
      p("equals and the condition action's **is equal to** compare text exactly, so `Approved` and `approved` don't match. Lower-case both sides:"),
      code(`equals(toLower(triggerBody()?['Status']), 'approved')`),
      p("The same applies to email addresses, which people type in mixed case:"),
      code(`equals(toLower(triggerOutputs()?['body/from']), toLower(variables('ManagerEmail')))`)
    ),
    section(
      "capital",
      "Capitalise the first letter",
      code(`concat(
  toUpper(slice(variables('Name'), 0, 1)),
  toLower(slice(variables('Name'), 1))
)`),
      p("This turns `jOHN` into `John`. It works on one word. For a full name, [split](/expressions/split) on spaces, use the same expression in a Select action, and join the result.")
    )
  ],
  faqs: [
    { question: "Is there a proper case function in Power Automate?", answer: "No. Use toUpper on the first character and toLower on the rest, joined with concat." },
    { question: "Is the condition action case-sensitive?", answer: "Yes, is equal to compares text exactly. Wrap both sides in toLower when case shouldn't matter." }
  ],
  relatedExpressions: ["equals", "replace", "concat", "substring-slice", "trim"],
  relatedGuides: ["power-automate-expressions-explained"],
  relatedErrors: [],
  relatedPatterns: [],
  relatedTools: ["power-automate-expression-builder"],
  sources: [wdlRef("toLower", "toLower() in the workflow expression reference"), wdlRef("toUpper", "toUpper() in the workflow expression reference")]
};

export const trimExpression: ExpressionPage = {
  slug: "trim",
  name: "trim",
  category: "Text",
  title: "trim in Power Automate: remove spaces from the ends",
  description: "How the trim expression removes leading and trailing whitespace in Power Automate, why it doesn't touch spaces in the middle, and how to clean values from forms, files and split results.",
  keywords: ["Power Automate trim", "trim expression", "remove spaces Power Automate", "Power Automate trailing space", "remove whitespace Power Automate"],
  published,
  updated: published,
  quickAnswer: "trim('text') removes whitespace from the start and end of a string and returns the rest. Spaces in the middle stay. Use it on values from forms, files and split results before you compare them, so ' Approved ' matches 'Approved'.",
  syntax: "trim('<text>')",
  parameters: [["`text`", "Required", "The string to clean."]],
  returns: "A string without leading or trailing whitespace.",
  watchOut: "trim leaves spaces between words alone. To remove every space, use `replace(text, ' ', '')`.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`trim(' Hello World  ')     // "Hello World"
trim('a  b')                // "a  b" (middle spaces stay)
replace('a b c', ' ', '')  // "abc"`)
    ),
    section(
      "split",
      "Clean each item after a split",
      p("A list typed as `a; b; c` splits into items with spaces at the front. Trim them in a Select action so every later step gets clean values:"),
      code(`// Select, From:
split(triggerBody()?['Emails'], ';')

// Select, Map (switch to text mode):
trim(item())`)
    )
  ],
  faqs: [
    { question: "Does trim remove spaces in the middle of text?", answer: "No, only at the start and end. Use replace(text, ' ', '') to remove every space." },
    { question: "Why don't two values match even though they look the same?", answer: "There is usually a hidden space at one end, or a difference in case. Trim both sides, and lower-case them with toLower, before you compare." }
  ],
  relatedExpressions: ["replace", "split", "tolower-toupper", "equals"],
  relatedGuides: ["power-automate-data-operations-select-filter-join"],
  relatedErrors: [],
  relatedPatterns: [],
  relatedTools: ["power-automate-expression-builder"],
  sources: [wdlRef("trim", "trim() in the workflow expression reference")]
};

export const formatNumberExpression: ExpressionPage = {
  slug: "formatnumber",
  name: "formatNumber",
  category: "Text",
  title: "formatNumber in Power Automate: currency, decimals and separators",
  description: "How the Power Automate formatNumber expression turns a number into text with thousands separators, fixed decimals, currency symbols or percentages, and how the locale changes the result.",
  keywords: ["Power Automate formatNumber", "format currency Power Automate", "Power Automate two decimal places", "thousand separator Power Automate", "formatNumber locale"],
  published,
  updated: published,
  quickAnswer: "formatNumber(number, 'format', 'locale') returns a number as text in the format you choose. Use 'C2' for currency with two decimals, 'N2' for thousands separators and two decimals, 'P0' for a whole-number percentage, or a custom pattern such as '#,##0.00'. The locale is optional and defaults to en-us; set it to get another country's separators and currency symbol.",
  syntax: "formatNumber(<number>, '<format>', '<locale>'?)",
  parameters: [
    ["`number`", "Required", "An integer or decimal number. Text that holds a number must be converted with [float or int](/expressions/int-float-decimal) first."],
    ["`format`", "Required", "A .NET numeric format string, such as `C2`, `N0`, `P1` or `#,##0.00`."],
    ["`locale`", "Optional", "A culture code such as `en-GB` or `de-DE`. Defaults to `en-us`. An invalid code fails the expression."]
  ],
  returns: "A string.",
  watchOut: "The result is text. Format at the end, for display, and keep doing maths on the original number.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`formatNumber(1234567890, '#,##0.00', 'en-US')   // "1,234,567,890.00"
formatNumber(1234567890, '#,##0.00', 'is-IS')   // "1.234.567.890,00"
formatNumber(17.35, 'C2')                        // "$17.35"
formatNumber(17.35, 'C2', 'is-IS')               // "17,35 kr"`)
    ),
    section(
      "formats",
      "Format strings you'll use most",
      table(
        ["Format", "1234.5 becomes (en-US)", "Use it for"],
        ["`C2`", "$1,234.50", "Money with the locale's symbol"],
        ["`N2`", "1,234.50", "Separators and two decimals"],
        ["`N0`", "1,235", "Rounded whole numbers"],
        ["`F2`", "1234.50", "Two decimals, no separators"],
        ["`P0`", "0.25 becomes 25%", "Percentages (multiplies by 100)"],
        ["`D6`", "42 becomes 000042", "Zero-padded integers only"],
        ["`#,##0.00`", "1,234.50", "A custom layout"]
      ),
      note("D only works with whole numbers. To pad a decimal, use a custom pattern such as `000000.00`.")
    ),
    section(
      "currency",
      "Another country's currency",
      p("The currency symbol and separators come from the locale, not the format string. For euros in German format:"),
      code(`formatNumber(triggerBody()?['Amount'], 'C2', 'de-DE')   // "1.234,50 €"`),
      p("For a symbol that doesn't match the locale, use a custom pattern with the symbol in quotes, such as `'£#,##0.00'`.")
    ),
    section(
      "text-input",
      "When the number arrives as text",
      p("Values from forms, Excel and HTTP responses often arrive as strings. formatNumber needs a number, so convert first:"),
      code(`formatNumber(float(triggerBody()?['Total']), 'N2')`),
      p("See the [numbers in Power Automate guide](/guides/power-automate-numbers-int-float-decimal) for the differences between int, float and decimal.")
    )
  ],
  faqs: [
    { question: "How do I format a number with two decimal places in Power Automate?", answer: "Use formatNumber(value, 'N2') for separators and two decimals, or formatNumber(value, 'F2') for two decimals without separators." },
    { question: "How do I format currency in Power Automate?", answer: "Use formatNumber(value, 'C2', 'en-GB') or another locale. The locale sets the currency symbol and separators." },
    { question: "Does formatNumber round the number?", answer: "Yes. A format with fewer decimals than the value rounds it for display, so formatNumber(2.345, 'N2') shows two decimals. The original value doesn't change." }
  ],
  relatedExpressions: ["int-float-decimal", "concat", "formatdatetime", "add-sub-mul-div"],
  relatedGuides: ["power-automate-numbers-int-float-decimal"],
  relatedErrors: ["template-function-int-invoked-with-parameter-not-valid-cannot-be-converted"],
  relatedPatterns: ["power-automate-email-html-table"],
  relatedTools: ["power-automate-expression-builder"],
  sources: [
    wdlRef("formatNumber", "formatNumber() in the workflow expression reference"),
    { href: "https://learn.microsoft.com/en-us/dotnet/standard/base-types/standard-numeric-format-strings", label: "Standard numeric format strings (.NET)" }
  ]
};

export const guidExpression: ExpressionPage = {
  slug: "guid",
  name: "guid",
  category: "Text",
  title: "guid in Power Automate: make a unique ID",
  description: "How the guid expression creates a new unique identifier in a Power Automate flow, the N, D, B and P formats, and when to use it for reference numbers and file names.",
  keywords: ["Power Automate guid", "guid expression", "generate unique id Power Automate", "Power Automate random id", "guid format N"],
  published,
  updated: published,
  quickAnswer: "guid() returns a new random GUID as a string, such as c2ecc88d-88c8-4096-912c-d6f2e2b138ce. Pass a format letter to change the layout: 'N' for 32 digits with no hyphens, 'B' for braces, 'P' for brackets. Each call gives a different value, so store it in a variable or Compose if you need the same one twice.",
  syntax: `guid()
guid('<format>')`,
  parameters: [["`format`", "Optional", "One of `N`, `D`, `B`, `P` or `X`. The default is `D`."]],
  returns: "A string.",
  watchOut: "Calling guid() in two places gives two different values. Put it in a Compose once and reference the Compose output.",
  sections: [
    section(
      "examples",
      "Formats",
      table(
        ["Expression", "Result"],
        ["`guid()`", "c2ecc88d-88c8-4096-912c-d6f2e2b138ce"],
        ["`guid('N')`", "c2ecc88d88c84096912cd6f2e2b138ce"],
        ["`guid('B')`", "{c2ecc88d-88c8-4096-912c-d6f2e2b138ce}"],
        ["`guid('P')`", "(c2ecc88d-88c8-4096-912c-d6f2e2b138ce)"]
      )
    ),
    section(
      "uses",
      "Where it helps",
      ul(
        "**File names** that must never clash: `concat('export-', guid('N'), '.csv')`.",
        "**A short reference** for people to quote: `toUpper(slice(guid('N'), 0, 8))`. Shorter values are more likely to repeat, so don't use them as a key.",
        "**A record ID** when you create a Dataverse row and need to know its ID before the create action runs."
      )
    ),
    section(
      "dataverse",
      "Dataverse row IDs",
      p("Dataverse fills the ID column for you, so you rarely need guid() there. The Add a new row action returns the new ID in its outputs; use that rather than making your own unless a later step needs the ID before the row exists.")
    )
  ],
  faqs: [
    { question: "How do I generate a GUID without hyphens?", answer: "Use guid('N'). It returns 32 hexadecimal digits with no hyphens." },
    { question: "Is a GUID from Power Automate unique?", answer: "It's random and the chance of two being the same is tiny, which is why it's used for IDs. A short slice of one is much more likely to repeat." }
  ],
  relatedExpressions: ["concat", "substring-slice", "tolower-toupper", "rand"],
  relatedGuides: ["power-automate-variables-vs-compose"],
  relatedErrors: [],
  relatedPatterns: [],
  relatedTools: ["power-automate-expression-builder"],
  sources: [wdlRef("guid", "guid() in the workflow expression reference")]
};

export const chunkExpression: ExpressionPage = {
  slug: "chunk",
  name: "chunk",
  category: "Text",
  title: "chunk in Power Automate: split text or an array into batches",
  description: "How the chunk expression splits a string or array into equal-size pieces in Power Automate, and how to use it to send records in batches.",
  keywords: ["Power Automate chunk", "chunk expression", "split array into batches Power Automate", "batch items Power Automate", "split string every n characters"],
  published,
  updated: published,
  quickAnswer: "chunk(collection, size) splits a string or an array into pieces of size items each and returns them as an array. The last piece holds whatever is left over. Loop over the result with Apply to each to process records in batches, such as 100 rows per HTTP call.",
  syntax: "chunk(<collection>, <length>)",
  parameters: [
    ["`collection`", "Required", "A string or an array."],
    ["`length`", "Required", "How many characters or items go in each piece."]
  ],
  returns: "An array. For a string, an array of shorter strings. For an array, an array of arrays.",
  watchOut: "Inside a loop over chunk's result, `item()` is a whole batch, not one record. Loop again or pass the batch as a body.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`chunk('abcdefghijklmnopqrstuvwxyz', 10)
// ["abcdefghij", "klmnopqrst", "uvwxyz"]

chunk(createArray(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12), 5)
// [[1,2,3,4,5], [6,7,8,9,10], [11,12]]`)
    ),
    section(
      "batches",
      "Send records in batches",
      p("APIs often accept a limited number of records per call. Chunk the array, then loop over the batches:"),
      code(`// Apply to each, input:
chunk(body('Select_rows'), 100)

// HTTP action body inside the loop:
{ "records": @{item()} }`),
      p("Each pass sends up to 100 records, so 1,050 rows become 11 calls instead of 1,050. The [chunk an array into batches pattern](/patterns/chunk-array-into-batches-power-automate) shows a whole flow.")
    ),
    section(
      "older",
      "If chunk isn't available",
      p("Before chunk was added, flows built batches with [range](/expressions/createarray-range), [skip and take](/expressions/take-skip). That still works and is useful when the batch size has to change during the run:"),
      code(`// Apply to each over the batch numbers:
range(0, div(add(length(variables('Rows')), 99), 100))

// The batch:
take(skip(variables('Rows'), mul(item(), 100)), 100)`)
    )
  ],
  faqs: [
    { question: "What does chunk return for a string?", answer: "An array of strings of the length you set, with the remainder in the last one. chunk('abcde', 2) returns [\"ab\", \"cd\", \"e\"]." },
    { question: "How do I process an array in batches of 100?", answer: "Use chunk(yourArray, 100) as the input to an Apply to each. Each item in the loop is one batch of up to 100 records." }
  ],
  relatedExpressions: ["take-skip", "createarray-range", "length", "split"],
  relatedGuides: ["power-automate-limits"],
  relatedErrors: [],
  relatedPatterns: ["chunk-array-into-batches-power-automate", "sharepoint-batch-create-update-items-power-automate"],
  relatedTools: ["power-automate-expression-builder"],
  sources: [wdlRef("chunk", "chunk() in the workflow expression reference")]
};

export const textExpressions: ExpressionPage[] = [
  concatExpression,
  substringExpression,
  replaceExpression,
  splitExpression,
  indexOfExpression,
  startsWithExpression,
  toLowerExpression,
  trimExpression,
  formatNumberExpression,
  guidExpression,
  chunkExpression
];
