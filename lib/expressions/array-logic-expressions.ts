import { automateDoc, code, note, p, section, table, ul } from "../guides/types";
import { wdlRef, type ExpressionPage } from "./types";

// Checked on 2026-12-02 against Microsoft's workflow expression reference (contains, length, empty, first, last,
// take, skip, join, union, intersection, createArray, range, sort, reverse, if, equals, and, or, not, greater,
// greaterOrEquals, less, lessOrEquals and coalesce), including its note that logical functions treat null as "".

const published = "2026-12-02";
const conditionsDoc = automateDoc("use-expressions-in-conditions", "Use expressions in conditions in Power Automate");

export const containsExpression: ExpressionPage = {
  slug: "contains",
  name: "contains",
  category: "Arrays and collections",
  title: "contains in Power Automate: check text, arrays and objects",
  description: "How the Power Automate contains expression checks whether a string has a substring, an array has a value, or an object has a key, and why it is case-sensitive.",
  keywords: ["Power Automate contains", "contains expression", "Power Automate array contains", "check if string contains Power Automate", "contains case sensitive"],
  published,
  updated: published,
  quickAnswer: "contains(collection, value) returns true when the value is in the collection. On a string it looks for a substring, on an array it looks for an item that matches exactly, and on an object it looks for a property name. It's case-sensitive, so lower-case both sides when case shouldn't matter.",
  syntax: `contains('<text>', '<searchText>')
contains(<array>, <value>)
contains(<object>, '<key>')`,
  parameters: [
    ["`collection`", "Required", "A string, an array or an object."],
    ["`value`", "Required", "The substring, array item or property name to look for."]
  ],
  returns: "true or false.",
  watchOut: "contains is case-sensitive, unlike [indexOf](/expressions/indexof) and [startsWith](/expressions/startswith-endswith), which ignore case.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`contains('hello world', 'world')           // true
contains('hello world', 'World')           // false (case)
contains(createArray('a', 'b'), 'b')       // true
contains(triggerBody(), 'Priority')        // true when the property exists`)
    ),
    section(
      "case",
      "Ignore case",
      code(`contains(toLower(triggerOutputs()?['body/subject']), 'invoice')`),
      p("For arrays, there's no direct way to lower-case every item inside contains. Use a Select action to lower-case the array first, or a Filter array action with toLower on both sides.")
    ),
    section(
      "arrays",
      "Arrays of objects",
      p("contains on an array compares whole items. An array of records won't contain the text `'jo@contoso.com'` even when one record has that email, because the items are objects, not strings. Pull out the column you want with a Select action first, then check that array:"),
      code(`contains(body('Select_emails'), 'jo@contoso.com')`),
      note("In a Select action, switch the Map to text mode and map to one value, such as `item()?['Email']`, to get a plain array of strings.")
    ),
    section(
      "keys",
      "Check a property exists",
      p("On an object, contains checks the property names. That's handy before reading a property that some responses leave out:"),
      code(`if(contains(body('HTTP'), 'nextLink'), body('HTTP')?['nextLink'], '')`)
    )
  ],
  faqs: [
    { question: "Is contains case-sensitive in Power Automate?", answer: "Yes. Microsoft's reference says contains is case-sensitive. Wrap both sides in toLower to ignore case." },
    { question: "Why does contains return false on my array of records?", answer: "Because it compares whole items. Use a Select action to make an array of the one column you want to search, then use contains on that." },
    { question: "What's the difference between contains in an expression and in a condition?", answer: "The condition action's contains operator uses the same function, so the same case rules apply." }
  ],
  relatedExpressions: ["indexof", "startswith-endswith", "tolower-toupper", "empty", "if"],
  relatedGuides: ["power-automate-data-operations-select-filter-join", "power-automate-expressions-explained"],
  relatedErrors: [],
  relatedPatterns: [],
  relatedTools: ["power-automate-expression-builder"],
  sources: [wdlRef("contains", "contains() in the workflow expression reference"), conditionsDoc]
};

export const lengthExpression: ExpressionPage = {
  slug: "length",
  name: "length",
  category: "Arrays and collections",
  title: "length in Power Automate: count items or characters",
  description: "How the Power Automate length expression counts the items in an array or the characters in a string, how to count rows returned by Get items, and how to avoid null errors.",
  keywords: ["Power Automate length", "length expression", "count items Power Automate", "Power Automate count rows", "Power Automate array length"],
  published,
  updated: published,
  quickAnswer: "length(collection) returns how many items an array has, or how many characters a string has. To count the rows from a Get items or List rows action, pass its value array: length(outputs('Get_items')?['body/value']). Test with greater(length(...), 0) to check whether anything came back.",
  syntax: "length(<collection>)",
  parameters: [["`collection`", "Required", "An array or a string."]],
  returns: "An integer.",
  watchOut: "Pass the array, not the whole action body. `length(body('Get_items'))` counts the body's properties, not the rows.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`length('abcd')                                  // 4
length(createArray(0, 1, 2, 3))                 // 4
length(outputs('Get_items')?['body/value'])     // number of rows
length(body('Filter_array'))                    // matches after a filter`)
    ),
    section(
      "check",
      "Did anything come back?",
      p("A condition after a query decides what to do when there are no rows:"),
      code(`greater(length(outputs('List_rows')?['body/value']), 0)`),
      p("[empty](/expressions/empty) reads more plainly for the same test, and it copes with null.")
    ),
    section(
      "null",
      "When the value might be null",
      p("A missing property gives null, and length needs an array or a string. Fall back to an empty array with [coalesce](/expressions/coalesce):"),
      code(`length(coalesce(triggerBody()?['Attachments'], createArray()))`)
    ),
    section(
      "limits",
      "Counting large lists",
      p("length only counts what the action returned. Get items returns 100 rows by default, so a list of 5,000 items can still give 100. Turn on pagination in the action's settings and set a threshold, or use the [get more than 5,000 items pattern](/patterns/get-more-than-5000-items-power-automate).")
    )
  ],
  faqs: [
    { question: "How do I count the rows from Get items in Power Automate?", answer: "Use length(outputs('Get_items')?['body/value']). Rename Get_items to match your action's name with spaces turned into underscores." },
    { question: "Why does length give 100 when my list has more items?", answer: "Get items returns 100 rows unless you set Top Count or turn on pagination. length counts only the rows the action returned." }
  ],
  relatedExpressions: ["empty", "first-last", "coalesce", "greater-less", "split"],
  relatedGuides: ["power-automate-data-operations-select-filter-join", "power-automate-limits"],
  relatedErrors: ["template-function-expects-string-provided-value-null"],
  relatedPatterns: ["get-more-than-5000-items-power-automate"],
  relatedTools: ["power-automate-expression-builder"],
  sources: [wdlRef("length", "length() in the workflow expression reference")]
};

export const emptyExpression: ExpressionPage = {
  slug: "empty",
  name: "empty",
  category: "Arrays and collections",
  title: "empty in Power Automate: check for blank text, arrays and nulls",
  description: "How the Power Automate empty expression tests whether a string, array or object has nothing in it, and how to use it in conditions and trigger conditions to skip blank values.",
  keywords: ["Power Automate empty", "empty expression", "Power Automate is blank", "check if array is empty Power Automate", "Power Automate null check"],
  published,
  updated: published,
  quickAnswer: "empty(value) returns true when a string is '', an array has no items or an object has no properties. It's the usual way to check whether a field was left blank or a query returned nothing. Use not(empty(...)) for the opposite. It also returns true for null, which makes it safer than comparing with an empty string.",
  syntax: "empty(<collection>)",
  parameters: [["`collection`", "Required", "A string, an array or an object."]],
  returns: "true or false.",
  watchOut: "A string of spaces isn't empty. Wrap text in [trim](/expressions/trim) first when a single space should count as blank.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`empty('')                                        // true
empty('abc')                                     // false
empty(createArray())                             // true
empty(outputs('List_rows')?['body/value'])       // true when no rows
not(empty(triggerBody()?['Comments']))           // true when filled in`)
    ),
    section(
      "condition",
      "In a condition action",
      p("The condition action has an **is equal to** operator but no is-blank operator. Put the empty test in the left box as an expression, choose **is equal to**, and type `true` as an expression on the right:"),
      code(`empty(triggerOutputs()?['body/DueDate'])   is equal to   true`),
      note("Type `true` through the expression box, not as plain text. Typed text is the string 'true', which doesn't equal the boolean true.")
    ),
    section(
      "trigger",
      "Skip runs for blank values",
      p("A trigger condition stops the flow from starting when a column is blank:"),
      code(`@not(empty(triggerOutputs()?['body/AssignedTo']))`)
    ),
    section(
      "compare",
      "empty compared with other checks",
      table(
        ["Check", "Use it when"],
        ["`empty(x)`", "Blank text, no rows, or null"],
        ["`equals(x, null)`", "You need to tell null apart from ''"],
        ["`coalesce(x, 'default')`", "You want a fallback value, not a test"],
        ["`length(x)`", "You need the count, not just yes or no"]
      )
    )
  ],
  faqs: [
    { question: "How do I check if a field is blank in Power Automate?", answer: "Use empty(field) in an expression. In a condition action, put the expression on the left, choose is equal to, and put the expression true on the right." },
    { question: "Does empty work on null values?", answer: "Yes. empty returns true for null, so it's a safe way to test a property that might be missing." }
  ],
  relatedExpressions: ["length", "coalesce", "equals", "if", "trim"],
  relatedGuides: ["power-automate-trigger-conditions-guide", "power-automate-expressions-explained"],
  relatedErrors: ["template-function-expects-string-provided-value-null"],
  relatedPatterns: ["coalesce-empty-null-handling-power-automate"],
  relatedTools: ["power-automate-expression-builder"],
  sources: [wdlRef("empty", "empty() in the workflow expression reference"), conditionsDoc]
};

export const firstLastExpression: ExpressionPage = {
  slug: "first-last",
  name: "first and last",
  category: "Arrays and collections",
  title: "first and last in Power Automate: avoid Apply to each",
  description: "How the first and last expressions return the first or last item of an array or character of a string in Power Automate, and how to use first to read a single row without an Apply to each loop.",
  keywords: ["Power Automate first", "Power Automate last", "first expression", "avoid apply to each Power Automate", "get first item from array Power Automate"],
  published,
  updated: published,
  quickAnswer: "first(collection) returns the first item of an array or the first character of a string, and last(collection) returns the last one. Use first on the value array from Get items or List rows when you expect one match, then read a column from it. That avoids the Apply to each loop the designer adds when you pick dynamic content from a list.",
  syntax: `first(<collection>)
last(<collection>)`,
  parameters: [["`collection`", "Required", "An array or a string."]],
  returns: "The first or last item, of whatever type the array holds, or a one-character string.",
  watchOut: "first on an empty array returns null, and reading a property from it can fail. Check with [empty](/expressions/empty) when no match is possible.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`first('hello')                       // "h"
first(createArray(0, 1, 2))          // 0
last('abcd')                         // "d"
last(split('a/b/report.pdf', '/'))   // "report.pdf"`)
    ),
    section(
      "no-loop",
      "Read one row without a loop",
      p("When you filter Get items down to one record and pick a column from dynamic content, the designer wraps the next step in Apply to each, because the result is a list. Read the first row instead:"),
      code(`first(outputs('Get_items')?['body/value'])?['Title']`),
      p("The `?` before `['Title']` returns null instead of failing when no row came back. Set **Top Count** to 1 on the query so the action doesn't fetch more than it needs.")
    ),
    section(
      "guard",
      "When there might be no match",
      code(`if(
  empty(outputs('List_rows')?['body/value']),
  'Not found',
  first(outputs('List_rows')?['body/value'])?['name']
)`)
    )
  ],
  faqs: [
    { question: "How do I avoid Apply to each in Power Automate?", answer: "When you only need one item, read it with first() on the action's value array, such as first(outputs('Get_items')?['body/value'])?['Title']. The designer only adds a loop when you pick dynamic content that belongs to a list." },
    { question: "What does first return on an empty array?", answer: "Null. Adding ?['Column'] after it returns null instead of failing; test with empty() if you need a different value." }
  ],
  relatedExpressions: ["take-skip", "length", "empty", "split", "item-items"],
  relatedGuides: ["power-automate-data-operations-select-filter-join", "power-automate-expressions-explained"],
  relatedErrors: ["array-index-0-is-outside-bounds-0-1-of-array-power-automate", "property-cannot-be-selected-power-automate"],
  relatedPatterns: [],
  relatedTools: ["power-automate-expression-builder"],
  sources: [wdlRef("first", "first() in the workflow expression reference"), wdlRef("last", "last() in the workflow expression reference")]
};

export const takeSkipExpression: ExpressionPage = {
  slug: "take-skip",
  name: "take and skip",
  category: "Arrays and collections",
  title: "take and skip in Power Automate: top N and paging",
  description: "How the take and skip expressions return the first N items of an array or drop the first N in Power Automate, and how to combine them to page through results.",
  keywords: ["Power Automate take", "Power Automate skip", "top N items Power Automate", "Power Automate first 10 items", "skip first item array"],
  published,
  updated: published,
  quickAnswer: "take(collection, n) returns the first n items of an array, or the first n characters of a string. skip(array, n) drops the first n items and returns the rest. Together they cut a page out of an array: take(skip(rows, 20), 10) gives items 21 to 30.",
  syntax: `take(<collection>, <count>)
skip(<array>, <count>)`,
  parameters: [
    ["`collection`", "Required", "An array, or a string for take."],
    ["`count`", "Required", "How many items to take or drop. A positive integer."]
  ],
  returns: "An array, or a string when you take from a string.",
  watchOut: "Microsoft documents skip for arrays only. For strings, use [slice](/expressions/substring-slice).",
  sections: [
    section(
      "examples",
      "Examples",
      code(`take('abcde', 3)                      // "abc"
take(createArray(0, 1, 2, 3, 4), 3)   // [0, 1, 2]
skip(createArray(0, 1, 2, 3), 1)      // [1, 2, 3]`)
    ),
    section(
      "top",
      "Top 5 after sorting",
      p("Sort first, then take. With [sort and reverse](/expressions/sort-reverse) you can get the five largest orders without a loop:"),
      code(`take(reverse(sort(body('Select_orders'), 'Amount')), 5)`)
    ),
    section(
      "header",
      "Drop a header row",
      p("A CSV file split into lines has its headings first. Skip them:"),
      code(`skip(split(body('Get_file_content'), decodeUriComponent('%0A')), 1)`)
    ),
    section(
      "paging",
      "Process in pages",
      p("In a loop over page numbers, take and skip pick each page. [chunk](/expressions/chunk) does the same in one call when every page is the same size."),
      code(`take(skip(variables('Rows'), mul(item(), 50)), 50)`)
    )
  ],
  faqs: [
    { question: "How do I get the first 10 items of an array in Power Automate?", answer: "Use take(yourArray, 10). If the array has fewer than 10 items, you get them all." },
    { question: "How do I remove the first item from an array?", answer: "Use skip(yourArray, 1)." }
  ],
  relatedExpressions: ["first-last", "chunk", "sort-reverse", "createarray-range", "length"],
  relatedGuides: ["power-automate-data-operations-select-filter-join"],
  relatedErrors: [],
  relatedPatterns: ["chunk-array-into-batches-power-automate"],
  relatedTools: ["power-automate-expression-builder"],
  sources: [wdlRef("take", "take() in the workflow expression reference"), wdlRef("skip", "skip() in the workflow expression reference")]
};

export const joinExpression: ExpressionPage = {
  slug: "join",
  name: "join",
  category: "Arrays and collections",
  title: "join in Power Automate: turn an array into text",
  description: "How the Power Automate join expression turns an array of strings into one string with a separator, such as a semicolon-separated email list, and why you need Select first for arrays of records.",
  keywords: ["Power Automate join", "join expression", "array to string Power Automate", "semicolon separated email list Power Automate", "Power Automate comma separated"],
  published,
  updated: published,
  quickAnswer: "join(array, 'separator') puts every item of an array into one string with the separator between them. join(createArray('a', 'b', 'c'), ', ') gives 'a, b, c'. To build a list of email addresses from records, use a Select action to get an array of just the emails, then join it with ';'.",
  syntax: "join(<array>, '<delimiter>')",
  parameters: [
    ["`array`", "Required", "The array to join. Items should be simple values such as strings or numbers."],
    ["`delimiter`", "Required", "The text to put between items, such as `', '` or `';'`."]
  ],
  returns: "A string. Microsoft caps it at 104,857,600 characters.",
  watchOut: "Joining an array of records puts whole JSON objects into the text. Select the one column first.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`join(createArray('a', 'b', 'c'), '.')    // "a.b.c"
join(body('Select_emails'), ';')         // "a@x.com;b@x.com"`)
    ),
    section(
      "emails",
      "Email everyone in a list",
      ul(
        "Add a **Select** action. From: the value of your Get items or List rows.",
        "Switch the Map to text mode with the icon on the right, and enter the email column, such as `item()?['Email']`.",
        "In the **To** box of Send an email, add the expression `join(body('Select'), ';')`."
      ),
      p("The [Join data operation](/guides/power-automate-data-operations-select-filter-join) does the same thing as an action. The expression saves a step.")
    ),
    section(
      "lines",
      "One item per line",
      code(`join(body('Select_titles'), decodeUriComponent('%0A'))
join(body('Select_titles'), '<br>')   // HTML email`)
    )
  ],
  faqs: [
    { question: "How do I convert an array to a comma-separated string in Power Automate?", answer: "Use join(yourArray, ', '). If the array holds records, use a Select action in text mode to make an array of one column first." },
    { question: "What separator does Outlook need for several recipients?", answer: "A semicolon. Join the addresses with ';'." }
  ],
  relatedExpressions: ["split", "concat", "union-intersection", "length"],
  relatedGuides: ["power-automate-data-operations-select-filter-join"],
  relatedErrors: [],
  relatedPatterns: ["power-automate-email-html-table"],
  relatedTools: ["power-automate-expression-builder"],
  sources: [wdlRef("join", "join() in the workflow expression reference")]
};

export const unionExpression: ExpressionPage = {
  slug: "union-intersection",
  name: "union and intersection",
  category: "Arrays and collections",
  title: "union and intersection in Power Automate: remove duplicates and compare arrays",
  description: "How union combines arrays without duplicates and intersection keeps only the items in every array in Power Automate, including the trick of using union to remove duplicates from one array.",
  keywords: ["Power Automate union", "remove duplicates Power Automate", "Power Automate distinct", "Power Automate intersection", "compare two arrays Power Automate"],
  published,
  updated: published,
  quickAnswer: "union(a, b) returns every item that's in any of the arrays, with duplicates removed. intersection(a, b) returns only the items that are in all of them. To remove duplicates from one array, union it with itself: union(variables('Emails'), variables('Emails')). Both also work on objects, where they merge or match properties.",
  syntax: `union(<collection1>, <collection2>, ...)
intersection(<collection1>, <collection2>, ...)`,
  parameters: [["`collection1`, `collection2`, ...", "Required", "Two or more arrays, or two or more objects. Don't mix arrays and objects."]],
  returns: "An array, or an object when you pass objects.",
  watchOut: "Duplicates are found by exact match, including case. 'Jo@x.com' and 'jo@x.com' are kept as two items.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`union(createArray(1, 2, 3), createArray(1, 2, 10, 101))
// [1, 2, 3, 10, 101]

intersection(createArray(1, 2, 3), createArray(101, 2, 1, 10), createArray(6, 8, 1, 2))
// [1, 2]`)
    ),
    section(
      "distinct",
      "Remove duplicates from one array",
      p("There's no distinct function. Union an array with itself and the duplicates drop out:"),
      code(`union(body('Select_departments'), body('Select_departments'))`),
      p("Lower-case the values in the Select first when the same text can arrive in different cases. The [remove duplicates pattern](/patterns/select-union-remove-duplicates-power-automate) shows the whole flow.")
    ),
    section(
      "compare",
      "Compare two lists",
      table(
        ["You want", "How"],
        ["Items in either list", "`union(a, b)`"],
        ["Items in both lists", "`intersection(a, b)`"],
        ["Items in a but not b", "Filter array on a, where `contains(b, item())` is false"]
      ),
      p("There's no except function, so the last row needs a Filter array action.")
    ),
    section(
      "objects",
      "Objects",
      p("Passed two objects, union returns one object with the properties of both. When both have the same property, the last one wins. That's a quick way to set several properties at once; see [addProperty and setProperty](/expressions/addproperty-setproperty-removeproperty).")
    )
  ],
  faqs: [
    { question: "How do I remove duplicates from an array in Power Automate?", answer: "Union the array with itself: union(yourArray, yourArray). Matching is exact, so lower-case text first if case varies." },
    { question: "Does union keep the original order?", answer: "Items appear in the order they're first met, starting with the first array, in Microsoft's examples. Sort the result if the order matters." }
  ],
  relatedExpressions: ["join", "contains", "sort-reverse", "addproperty-setproperty-removeproperty"],
  relatedGuides: ["power-automate-data-operations-select-filter-join"],
  relatedErrors: [],
  relatedPatterns: ["select-union-remove-duplicates-power-automate"],
  relatedTools: ["power-automate-expression-builder"],
  sources: [wdlRef("union", "union() in the workflow expression reference"), wdlRef("intersection", "intersection() in the workflow expression reference")]
};

export const createArrayExpression: ExpressionPage = {
  slug: "createarray-range",
  name: "createArray and range",
  category: "Arrays and collections",
  title: "createArray and range in Power Automate: build an array",
  description: "How createArray builds an array from values and range builds a list of numbers in Power Automate, with uses for loops, batches, empty arrays and repeating a step a set number of times.",
  keywords: ["Power Automate createArray", "Power Automate range", "create array expression", "loop N times Power Automate", "empty array Power Automate"],
  published,
  updated: published,
  quickAnswer: "createArray(a, b, ...) returns an array of the values you pass. range(start, count) returns count whole numbers starting at start, so range(1, 4) gives [1, 2, 3, 4]. Use range as the input of Apply to each to repeat steps a set number of times. createArray() with nothing inside gives an empty array, which is handy as a fallback.",
  syntax: `createArray(<value1>, <value2>, ...)
range(<startIndex>, <count>)`,
  parameters: [
    ["`value1`, `value2`, ...", "Required (createArray)", "The items for the array."],
    ["`startIndex`", "Required (range)", "The first number."],
    ["`count`", "Required (range)", "How many numbers. A positive integer up to 100,000."]
  ],
  returns: "An array.",
  watchOut: "range's second value is a count, not an end number. `range(5, 3)` is [5, 6, 7], not 5 to 3.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`createArray('h', 'e', 'l', 'l', 'o')   // ["h","e","l","l","o"]
createArray()                          // []
range(1, 4)                            // [1, 2, 3, 4]
range(0, 3)                            // [0, 1, 2]`)
    ),
    section(
      "repeat",
      "Repeat steps N times",
      p("Apply to each needs an array. To create one task per week for the next 6 weeks, loop over a range and use the number inside:"),
      code(`// Apply to each, input:
range(1, 6)

// Due date inside the loop:
addDays(utcNow(), mul(item(), 7), 'yyyy-MM-dd')`)
    ),
    section(
      "fallback",
      "An empty array as a fallback",
      code(`coalesce(triggerBody()?['Tags'], createArray())`),
      p("This stops loops and [length](/expressions/length) from failing when the property is missing.")
    ),
    section(
      "array-vs",
      "createArray compared with array()",
      p("createArray builds an array from separate values. [array()](/expressions/array) turns one value into an array with that value as its only item, which is useful when a step sometimes returns one object and sometimes a list.")
    )
  ],
  faqs: [
    { question: "How do I loop a set number of times in Power Automate?", answer: "Use range(1, N) as the input of an Apply to each. Inside the loop, item() is the current number." },
    { question: "How do I make an empty array in an expression?", answer: "Use createArray() with nothing between the brackets." }
  ],
  relatedExpressions: ["array", "chunk", "take-skip", "item-items", "length"],
  relatedGuides: ["power-automate-do-until-loop"],
  relatedErrors: ["foreach-expression-result-must-be-valid-array"],
  relatedPatterns: ["chunk-array-into-batches-power-automate"],
  relatedTools: ["power-automate-expression-builder"],
  sources: [wdlRef("createArray", "createArray() in the workflow expression reference"), wdlRef("range", "range() in the workflow expression reference")]
};

export const sortReverseExpression: ExpressionPage = {
  slug: "sort-reverse",
  name: "sort and reverse",
  category: "Arrays and collections",
  title: "sort and reverse in Power Automate: order an array",
  description: "How the sort expression orders an array of values or records by a property in Power Automate, and how reverse gives descending order.",
  keywords: ["Power Automate sort", "sort array Power Automate", "sort by property Power Automate", "Power Automate reverse", "sort descending Power Automate"],
  published,
  updated: published,
  quickAnswer: "sort(array) returns the array in ascending order. For records, pass the property to sort by: sort(body('Select'), 'Amount'). There's no descending option, so wrap it in reverse: reverse(sort(array, 'Amount')). Sort keys must be simple values such as numbers, text, dates stored as text, or true and false.",
  syntax: `sort(<array>, '<sortBy>'?)
reverse(<array>)`,
  parameters: [
    ["`array`", "Required", "The array to sort or reverse."],
    ["`sortBy`", "Optional (sort)", "For an array of records, the property to sort on."]
  ],
  returns: "An array.",
  watchOut: "Sort the data source when you can. An OData Order By on Get items or List rows sorts before the rows come back, and saves an expression.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`sort(createArray(2, 1, 0, 3))              // [0, 1, 2, 3]
reverse(createArray(0, 1, 2, 3))           // [3, 2, 1, 0]
sort(body('Select_people'), 'last')        // by the "last" property
reverse(sort(body('Select_orders'), 'Amount'))   // largest first`)
    ),
    section(
      "dates",
      "Sorting by date",
      p("Dates from SharePoint and Dataverse arrive as ISO 8601 text, such as `2026-12-02T09:30:00Z`. That format sorts correctly as text, so you can sort on the date column directly. Dates in other layouts, such as `02/12/2026`, sort wrongly; convert them in a Select first with [formatDateTime](/expressions/formatdatetime).")
    ),
    section(
      "source",
      "Sort at the source first",
      p("Get items has an **Order By** box and List rows has **Sort By**. Use them when the data comes straight from a list or table. sort is for arrays you've built or changed in the flow, such as the output of Select, Filter array or union.")
    )
  ],
  faqs: [
    { question: "How do I sort descending in Power Automate?", answer: "Wrap sort in reverse: reverse(sort(yourArray, 'Column'))." },
    { question: "Is sort case-sensitive for text?", answer: "Microsoft's reference doesn't say. To be safe, lower-case the sort column in a Select action before sorting." }
  ],
  relatedExpressions: ["take-skip", "first-last", "union-intersection", "formatdatetime"],
  relatedGuides: ["power-automate-data-operations-select-filter-join"],
  relatedErrors: [],
  relatedPatterns: [],
  relatedTools: ["power-automate-expression-builder"],
  sources: [wdlRef("sort", "sort() in the workflow expression reference"), wdlRef("reverse", "reverse() in the workflow expression reference")]
};

export const ifExpression: ExpressionPage = {
  slug: "if",
  name: "if",
  category: "Logic and comparison",
  title: "if in Power Automate: pick a value in an expression",
  description: "How the Power Automate if expression returns one value or another based on a test, how to nest it, and when a Condition or Switch action is the better choice.",
  keywords: ["Power Automate if expression", "if statement Power Automate", "nested if Power Automate", "inline if Power Automate", "if else expression"],
  published,
  updated: published,
  quickAnswer: "if(test, valueIfTrue, valueIfFalse) returns the second value when the test is true and the third when it's false. The test must give true or false, so use equals, greater, empty or contains inside it: if(equals(triggerBody()?['Priority'], 'High'), 'Urgent', 'Normal'). Nest ifs for more than two outcomes.",
  syntax: "if(<expression>, <valueIfTrue>, <valueIfFalse>)",
  parameters: [
    ["`expression`", "Required", "A test that gives true or false."],
    ["`valueIfTrue`", "Required", "What to return when the test is true."],
    ["`valueIfFalse`", "Required", "What to return when the test is false."]
  ],
  returns: "Whichever value the test picks. It can be any type.",
  watchOut: "There's no `=` or `==` in expressions. Write `equals(a, b)`, not `a = b`.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`if(equals(1, 1), 'yes', 'no')    // "yes"

if(empty(triggerBody()?['Manager']), 'No manager', triggerBody()?['Manager'])

if(greater(triggerBody()?['Amount'], 1000), 'Needs approval', 'Auto-approved')`)
    ),
    section(
      "nested",
      "More than two outcomes",
      code(`if(greater(variables('Score'), 89), 'A',
  if(greater(variables('Score'), 79), 'B',
    if(greater(variables('Score'), 69), 'C', 'D')))`),
      p("Past three or four levels, a Switch action or a lookup in a JSON object is easier to read:"),
      code(`json('{"High":"Urgent","Medium":"Normal","Low":"Whenever"}')?[triggerBody()?['Priority']]`)
    ),
    section(
      "vs-condition",
      "if compared with a Condition action",
      table(
        ["Use", "When"],
        ["if()", "You need a value, such as an email subject, a field to update or a filter query"],
        ["Condition action", "Different steps should run on each side"],
        ["Switch action", "One value picks between several sets of steps"]
      ),
      p("An if inside one action keeps the flow short. A Condition that runs the same action on both sides with one field different is a sign it should be an if.")
    )
  ],
  faqs: [
    { question: "How do I write an if statement in a Power Automate expression?", answer: "Use if(test, valueIfTrue, valueIfFalse), with a function such as equals or greater as the test. For example, if(equals(variables('Status'), 'Done'), 'Closed', 'Open')." },
    { question: "Can I use else if?", answer: "There's no else if keyword. Nest another if in the false argument for each extra outcome." }
  ],
  relatedExpressions: ["equals", "and-or-not", "greater-less", "empty", "coalesce"],
  relatedGuides: ["power-automate-expressions-explained", "filter-query-vs-filter-array-vs-condition"],
  relatedErrors: ["invalidtemplate-unable-to-process-template-language-expressions", "the-expression-is-invalid-power-automate"],
  relatedPatterns: [],
  relatedTools: ["power-automate-expression-builder"],
  sources: [wdlRef("if", "if() in the workflow expression reference"), conditionsDoc]
};

export const equalsExpression: ExpressionPage = {
  slug: "equals",
  name: "equals",
  category: "Logic and comparison",
  title: "equals in Power Automate: compare two values",
  description: "How the Power Automate equals expression compares two values, how to compare text without case, how to test for null, and what to do when types don't match.",
  keywords: ["Power Automate equals", "equals expression", "not equals Power Automate", "Power Automate compare strings", "equals null Power Automate"],
  published,
  updated: published,
  quickAnswer: "equals(a, b) returns true when the two values are the same and false otherwise. Use it inside if, conditions and trigger conditions. For not equal, wrap it in not: not(equals(a, b)). Text is compared exactly, so lower-case both sides when case shouldn't matter.",
  syntax: "equals(<object1>, <object2>)",
  parameters: [["`object1`, `object2`", "Required", "The two values to compare. They can be text, numbers, booleans, arrays or objects."]],
  returns: "true or false.",
  watchOut: "The text '5' and the number 5 aren't always treated as equal. Convert with [int or float](/expressions/int-float-decimal) so both sides are the same type.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`equals('abc', 'abcd')                             // false
equals(true, 1)                                   // true (Microsoft's example)
equals(triggerBody()?['Status'], 'Approved')
not(equals(triggerBody()?['Status'], 'Closed'))   // not equal`)
    ),
    section(
      "null",
      "Testing for null",
      p("equals(x, null) is true when x is null. Microsoft notes that logical functions and conditions treat null as an empty string, so a null value and '' can compare the same in a condition. When you only need to know whether a value is blank, [empty](/expressions/empty) is clearer."),
      code(`equals(triggerBody()?['Manager'], null)`)
    ),
    section(
      "choice",
      "Choice and person columns",
      p("A SharePoint choice column arrives as an object, not text. Compare its Value property:"),
      code(`equals(triggerOutputs()?['body/Status/Value'], 'Approved')`),
      p("See [choice, person and lookup values in flows](/guides/power-automate-choice-person-lookup-values) for the other column types.")
    )
  ],
  faqs: [
    { question: "How do I write not equal in Power Automate?", answer: "Wrap equals in not: not(equals(a, b)). In a condition action, choose the is not equal to operator." },
    { question: "Why is my equals comparison false when the values look the same?", answer: "Usually because of case, a hidden space, or a type difference such as text against a number. Use toLower, trim, and int or float to line them up." }
  ],
  relatedExpressions: ["if", "and-or-not", "greater-less", "tolower-toupper", "empty"],
  relatedGuides: ["power-automate-choice-person-lookup-values", "power-automate-trigger-conditions-guide"],
  relatedErrors: [],
  relatedPatterns: ["power-automate-trigger-condition-status-changed"],
  relatedTools: ["power-automate-expression-builder"],
  sources: [wdlRef("equals", "equals() in the workflow expression reference"), conditionsDoc]
};

export const andOrNotExpression: ExpressionPage = {
  slug: "and-or-not",
  name: "and, or and not",
  category: "Logic and comparison",
  title: "and, or and not in Power Automate: combine tests",
  description: "How the and, or and not expressions combine true and false tests in Power Automate, with trigger condition examples and how to mix them without mistakes.",
  keywords: ["Power Automate and expression", "Power Automate or expression", "Power Automate not", "multiple conditions trigger condition", "Power Automate and or"],
  published,
  updated: published,
  quickAnswer: "and(a, b, ...) is true when every test is true, or(a, b, ...) is true when at least one is, and not(a) flips true and false. Each takes tests that give true or false, such as equals or greater. They take more than two arguments, so and(a, b, c) works without nesting.",
  syntax: `and(<expression1>, <expression2>, ...)
or(<expression1>, <expression2>, ...)
not(<expression>)`,
  parameters: [
    ["`expression1`, `expression2`, ...", "Required", "Tests that give true or false."],
    ["`expression`", "Required (not)", "The test to flip."]
  ],
  returns: "true or false.",
  watchOut: "There are no `&&`, `||` or `!` operators in flow expressions. Use the functions.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`and(equals(1, 1), equals(2, 2))     // true
or(equals(1, 2), equals(2, 2))      // true
not(equals(1, 2))                   // true`)
    ),
    section(
      "trigger",
      "Several tests in one trigger condition",
      code(`@and(
  equals(triggerOutputs()?['body/Status/Value'], 'Submitted'),
  not(empty(triggerOutputs()?['body/Approver/Email'])),
  greater(triggerOutputs()?['body/Amount'], 500)
)`),
      p("If you add several separate trigger conditions in the trigger's settings, all of them must be true, which works like and. For or, you need one condition with or() inside.")
    ),
    section(
      "mix",
      "Mixing and with or",
      p("Nest the functions to say exactly which tests belong together. High priority from anyone, or any priority from the CEO:"),
      code(`or(
  equals(triggerBody()?['Priority'], 'High'),
  and(
    equals(triggerBody()?['From'], 'ceo@contoso.com'),
    not(empty(triggerBody()?['Priority']))
  )
)`)
    )
  ],
  faqs: [
    { question: "How do I add multiple conditions to a trigger condition?", answer: "Either add each one as a separate trigger condition, which all must be true, or write one with and() or or() around the tests, such as @and(test1, test2)." },
    { question: "Can and() take more than two tests?", answer: "Yes. and(a, b, c) and or(a, b, c) both accept as many tests as you need." }
  ],
  relatedExpressions: ["if", "equals", "greater-less", "empty", "contains"],
  relatedGuides: ["power-automate-trigger-conditions-guide"],
  relatedErrors: [],
  relatedPatterns: ["power-automate-trigger-condition-status-changed"],
  relatedTools: ["power-automate-expression-builder"],
  sources: [wdlRef("and", "and() in the workflow expression reference"), wdlRef("or", "or() in the workflow expression reference"), wdlRef("not", "not() in the workflow expression reference")]
};

export const greaterLessExpression: ExpressionPage = {
  slug: "greater-less",
  name: "greater, greaterOrEquals, less and lessOrEquals",
  category: "Logic and comparison",
  title: "greater and less in Power Automate: compare numbers and dates",
  description: "How greater, greaterOrEquals, less and lessOrEquals compare numbers, text and dates in Power Automate expressions, and why dates must be in the same format to compare correctly.",
  keywords: ["Power Automate greater", "Power Automate less than", "greaterOrEquals", "compare dates Power Automate", "Power Automate greater than expression"],
  published,
  updated: published,
  quickAnswer: "greater(a, b) is true when a is bigger than b, and less(a, b) when it's smaller. greaterOrEquals and lessOrEquals also return true when they're equal. They compare numbers and text. To compare dates, make sure both sides are in the same format, such as ISO 8601 from formatDateTime or utcNow, or compare their ticks.",
  syntax: `greater(<value>, <compareTo>)
greaterOrEquals(<value>, <compareTo>)
less(<value>, <compareTo>)
lessOrEquals(<value>, <compareTo>)`,
  parameters: [
    ["`value`", "Required", "An integer, a decimal number or a string."],
    ["`compareTo`", "Required", "The value to compare with, of the same type."]
  ],
  returns: "true or false.",
  watchOut: "A number that arrives as text compares as text, so '9' is greater than '10'. Convert with [int or float](/expressions/int-float-decimal) first.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`greater(10, 5)                    // true
greater('apple', 'banana')        // false
less(5, 10)                       // true
greaterOrEquals(int('10'), 10)    // true`)
    ),
    section(
      "dates",
      "Comparing dates",
      p("Dates are text in a flow. Text in the same ISO 8601 layout compares in date order, so this works:"),
      code(`less(triggerOutputs()?['body/DueDate'], utcNow('yyyy-MM-dd'))`),
      p("When the formats differ, or you need to compare to the second, compare [ticks](/expressions/ticks), which turn both dates into numbers:"),
      code(`less(ticks(triggerOutputs()?['body/DueDate']), ticks(utcNow()))`),
      note("A date-only column such as `2026-12-02` compared with a full timestamp such as `2026-12-02T08:00:00Z` compares as text, which can give the wrong answer on the same day. Format both to `yyyy-MM-dd` when you only care about the day.")
    )
  ],
  faqs: [
    { question: "How do I compare two dates in Power Automate?", answer: "Format both the same way, such as formatDateTime(date, 'yyyy-MM-dd'), and use less or greater, or compare ticks(date1) with ticks(date2)." },
    { question: "Why does greater say 9 is bigger than 10?", answer: "Because both values are text, and text compares character by character. Convert them with int() or float() first." }
  ],
  relatedExpressions: ["equals", "if", "ticks", "int-float-decimal", "datedifference"],
  relatedGuides: ["power-automate-time-zones-convert-format-dates", "power-automate-filter-query-by-date"],
  relatedErrors: [],
  relatedPatterns: ["power-automate-reminder-before-due-date"],
  relatedTools: ["power-automate-expression-builder"],
  sources: [
    wdlRef("greater", "greater() in the workflow expression reference"),
    wdlRef("greaterOrEquals", "greaterOrEquals() in the workflow expression reference"),
    wdlRef("less", "less() in the workflow expression reference"),
    wdlRef("lessOrEquals", "lessOrEquals() in the workflow expression reference")
  ]
};

export const coalesceExpression: ExpressionPage = {
  slug: "coalesce",
  name: "coalesce",
  category: "Logic and comparison",
  title: "coalesce in Power Automate: a default when a value is null",
  description: "How the Power Automate coalesce expression returns the first value that isn't null, how to use it for defaults and to stop null errors, and why it doesn't replace empty strings.",
  keywords: ["Power Automate coalesce", "coalesce expression", "Power Automate default value", "handle null Power Automate", "Power Automate null to empty string"],
  published,
  updated: published,
  quickAnswer: "coalesce(a, b, ...) returns the first value that isn't null. coalesce(triggerBody()?['Manager'], 'Not set') returns the manager when there is one and 'Not set' when it's null. It's the quickest way to stop 'expects a string but got null' errors. Empty strings, empty arrays and empty objects aren't null, so coalesce keeps them.",
  syntax: "coalesce(<object1>, <object2>, ...)",
  parameters: [["`object1`, `object2`, ...", "Required", "The values to check, in order. They can be different types."]],
  returns: "The first value that isn't null, or null when they all are.",
  watchOut: "coalesce doesn't skip empty strings. For '' use `if(empty(x), 'default', x)`.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`coalesce(null, true, false)          // true
coalesce(null, 'hello', 'world')     // "hello"
coalesce(null, null, null)           // null
coalesce('', 'fallback')             // "" (empty isn't null)`)
    ),
    section(
      "defaults",
      "Defaults for missing values",
      table(
        ["Problem", "Expression"],
        ["Text that might be null", "`coalesce(x, '')`"],
        ["A number that might be null", "`coalesce(x, 0)`"],
        ["An array that might be missing", "`coalesce(x, createArray())`"],
        ["First of several columns", "`coalesce(x, y, 'None')`"]
      ),
      p("Use the `?` operator when you read the property, such as `triggerBody()?['Manager']`. Without it, a missing property fails before coalesce gets a chance.")
    ),
    section(
      "errors",
      "Stopping null errors",
      p("Many actions and functions fail when they get null instead of text, with errors such as [expects its parameter to be a string, provided value is null](/errors/template-function-expects-string-provided-value-null). Wrap the value:"),
      code(`toLower(coalesce(triggerBody()?['Email'], ''))`),
      p("The [coalesce and empty handling pattern](/patterns/coalesce-empty-null-handling-power-automate) covers the whole approach.")
    )
  ],
  faqs: [
    { question: "What does coalesce do in Power Automate?", answer: "It returns the first argument that isn't null. It's used to give a default value when a field or property might be missing." },
    { question: "Does coalesce treat an empty string as null?", answer: "No. Microsoft's reference says empty strings, empty arrays and empty objects aren't null, so coalesce returns them. Use if(empty(x), 'default', x) to replace empty strings." }
  ],
  relatedExpressions: ["empty", "if", "equals", "string"],
  relatedGuides: ["power-automate-expressions-explained", "power-automate-parse-json-guide"],
  relatedErrors: ["template-function-expects-string-provided-value-null", "api-operation-requires-property-of-type-string-but-is-of-type-null", "parse-json-schema-validation-failed-expected-string-got-null"],
  relatedPatterns: ["coalesce-empty-null-handling-power-automate"],
  relatedTools: ["power-automate-expression-builder"],
  sources: [wdlRef("coalesce", "coalesce() in the workflow expression reference")]
};

export const arrayLogicExpressions: ExpressionPage[] = [
  containsExpression,
  lengthExpression,
  emptyExpression,
  firstLastExpression,
  takeSkipExpression,
  joinExpression,
  unionExpression,
  createArrayExpression,
  sortReverseExpression,
  ifExpression,
  equalsExpression,
  andOrNotExpression,
  greaterLessExpression,
  coalesceExpression
];
