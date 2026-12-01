import { canvasDoc, code, learnDoc, note, ol, p, section, table, tool, ul, type Guide } from "./types";

// Checked on 2026-12-01 against the Combo box control and Combo box modern control docs (Items, DefaultSelectedItems,
// SelectedItems, Selected, SelectMultiple, IsSearchable, SearchFields, ItemDisplayText, AllowExternalSelectedItems,
// SearchText, the gallery limitation), the Office 365 Users connector reference, and the expression functions
// reference for Azure Logic Apps and Power Automate (int, float, decimal, div, mod, formatNumber, max, min, isInt,
// isFloat), plus Power Automate limits and configuration.

const published = "2026-12-01";

export const comboBoxGuide: Guide = {
  slug: "power-apps-combo-box-items-default-selected-items-save",
  title: "Combo boxes in Power Apps: items, search, default selections and saving",
  shortTitle: "Combo boxes in Power Apps",
  description: "Set up a combo box in a canvas app: what to put in Items, how to set DefaultSelectedItems, how search and delegation work, the differences in the modern control, and how to save the selection to SharePoint and Dataverse.",
  eyebrow: "Power Apps how-to",
  keywords: [
    "Power Apps combo box",
    "Power Apps combo box DefaultSelectedItems",
    "Power Apps combo box SelectedItems",
    "Power Apps combo box search",
    "Power Apps modern combo box",
    "Power Apps combo box save to SharePoint",
    "Power Apps people picker combo box"
  ],
  published,
  updated: published,
  quickAnswer: "Items is the list to choose from, DefaultSelectedItems is what starts selected and must be a table, Selected is one record and SelectedItems is a table of everything chosen. Turn off SelectMultiple for a single choice. Search runs on the columns in SearchFields on the classic control, and only text columns can be searched. To save, send Selected for a single choice or SelectedItems for several, shaped to match the column you are saving to.",
  sections: [
    section(
      "properties",
      "The five properties that matter",
      table(
        ["Property", "What it holds", "Example"],
        ["Items", "The list of options: a table, a column of choices or a formula", "`Choices(Requests.Status)`"],
        ["DefaultSelectedItems", "What is selected when the screen opens or the control is reset. Always a table", "`Table(galRequests.Selected.Status)`"],
        ["Selected", "The last selected record", "`cmbStatus.Selected.Value`"],
        ["SelectedItems", "A table of every selected record", "`Concat(cmbTags.SelectedItems, Value, \", \")`"],
        ["SelectMultiple", "Whether several items can be chosen", "`false` for a single choice"]
      ),
      p("**DefaultSelectedItems** replaced the old Default property, which is deprecated. Because it expects a table, a single record needs `Table()` around it. Without that you get a type error, or nothing is selected."),
      p("Setting **IsSearchable** and **SelectMultiple** to false makes a combo box behave like a simple drop-down.")
    ),
    section(
      "items",
      "What to put in Items",
      table(
        ["Source", "Items", "Show"],
        ["SharePoint choice column", "`Choices(Requests.Status)`", "Value"],
        ["SharePoint lookup column", "`Choices(Requests.Department)`", "Value"],
        ["Dataverse table", "`Filter(Accounts, Status = 'Status (Accounts)'.Active)`", "Account Name"],
        ["Dataverse choice column", "`Choices(Accounts.Category)`", "Value"],
        ["Distinct values of a column", "`Distinct(Requests, Department)`", "Value"],
        ["A fixed list", "`[\"Low\", \"Medium\", \"High\"]`", "Value"],
        ["People in the organisation", "Office 365 Users search, below", "DisplayName"]
      ),
      p("On the classic control, pick the columns to show in the **Data** pane (Primary text and Secondary text), which sets **DisplayFields**. The modern control uses **ItemDisplayText** instead, for example `ThisItem.Value` or `ThisItem.'Account Name'`."),
      note("A combo box inside a scrolling gallery loses its selections when the user scrolls. Microsoft lists this as a limitation without a workaround. Use the combo box on an edit screen instead of inside each gallery row.")
    ),
    section(
      "search",
      "Search and delegation",
      p("On the classic control, typed search runs on the server against the columns in **SearchFields**, so it works on large tables. Two rules apply:"),
      ul(
        "Only text columns can be searched.",
        "The Items formula must be delegable for the search to be delegated. An `If` inside Items isn't supported for delegated search."
      ),
      code(`// Search several columns
SearchFields: ["Title", "RequestNumber"]`, "Classic combo box"),
      p("The modern combo box has a **SearchText** output with what the user has typed, and a **DelayOutput** property that waits for a pause in typing before updating it. Use SearchText to run your own search when the built-in one isn't enough."),
      tool("power-apps-delegation-checker", "Paste the Items formula into the delegation checker to see whether it will be delegated to your data source.")
    ),
    section(
      "people",
      "Use a combo box as a people picker",
      p("On the classic control, choose the **Person** layout in the Data pane to show a picture, name and job title. For Items, either use `Choices()` on a SharePoint person column, or search the directory with the Office 365 Users connector:"),
      code(`Office365Users.SearchUserV2(
    {
        searchTerm: cmbPeople.SearchText,
        top: 20,
        isSearchTermRequired: true
    }
).value`, "Items"),
      p("Each result has columns such as DisplayName, Mail, JobTitle and Department. To save one of these people to a SharePoint person column, build the person record shown in [Patch a SharePoint people picker field](/patterns/patch-sharepoint-people-picker-power-apps).")
    ),
    section(
      "defaults",
      "Set DefaultSelectedItems",
      table(
        ["Case", "DefaultSelectedItems"],
        ["Show the current value of a single-choice column", "`Table(galRequests.Selected.Status)`"],
        ["Show the current values of a multi-choice column", "`galRequests.Selected.Tags`"],
        ["Start with one fixed option", "`Table({ Value: \"Medium\" })`"],
        ["Start with the first item in Items", "`First(Accounts)`"],
        ["Start empty", "Leave it blank"]
      ),
      p("The default must match the shape of Items. For a SharePoint choice that means a record with a Value column. For a Dataverse table, it must be a record from that table."),
      p("Inside an edit form, the card already sets DefaultSelectedItems from the record. Leave it alone unless you need a different default for new records."),
      p("On the modern control, a default that isn't in Items is only kept when **AllowExternalSelectedItems** is true. New modern combo boxes default to true, while controls upgraded from the earlier version are set to false, so set it on purpose if your app depends on either."),
      p("`Reset(cmbStatus)` puts the control back to its DefaultSelectedItems, for example after a save.")
    ),
    section(
      "save",
      "Save the selection",
      p("With an edit form, the card's **Update** property already sends the combo box value. With `Patch`, send a value shaped like the column:"),
      code(`Patch(Requests, galRequests.Selected,
    {
        // SharePoint single choice: a record with Value
        Status: cmbStatus.Selected,

        // SharePoint multi-choice: a table of records with Value
        Tags: cmbTags.SelectedItems,

        // SharePoint lookup: Id and Value of the chosen item
        Department: { Id: cmbDept.Selected.ID, Value: cmbDept.Selected.Title }
    }
)`, "SharePoint"),
      code(`Patch(Cases, galCases.Selected,
    {
        // Dataverse lookup: the related record itself
        Customer: cmbAccount.Selected,

        // Dataverse choice: the choice value
        Priority: cmbPriority.Selected.Value
    }
)`, "Dataverse"),
      tool("patch-formula-builder", "Build the Patch with the right shape for each column type in the Patch formula builder."),
      p("See [choice, lookup and person columns in Power Apps](/guides/power-apps-choice-lookup-person-columns) for every column type in detail.")
    ),
    section(
      "filter",
      "Filter a gallery by a combo box",
      code(`Filter(Requests,
    IsEmpty(cmbStatus.SelectedItems) ||
    Status.Value in cmbStatus.SelectedItems.Value
)`, "Gallery Items"),
      p("Checking `IsEmpty` first shows every row when nothing is selected. The `in` test against a table may not be delegated to SharePoint, so check this formula with the delegation checker if the list is large. On large lists, a single-select combo box with `Status.Value = cmbStatus.Selected.Value` is safer.")
    ),
    section(
      "mistakes",
      "Common mistakes",
      table(
        ["Symptom", "Cause", "Fix"],
        ["Nothing shows as selected", "DefaultSelectedItems is a record, not a table", "Wrap it in `Table()`"],
        ["Selected value is blank in a label", "Showing the record, not a column", "Use `.Value` or the column name"],
        ["Search box doesn't appear", "IsSearchable is off, or no text column to search", "Turn it on and set SearchFields to text columns"],
        ["Search only finds the first rows", "Items isn't delegable", "Remove `If` and non-delegable functions from Items"],
        ["Selections vanish when scrolling", "The combo box is inside a scrolling gallery", "Move the editing out of the gallery"]
      )
    )
  ],
  faqs: [
    { question: "Why doesn't DefaultSelectedItems work in my combo box?", answer: "It needs a table with the same columns as Items. Wrap a single record in Table(), and make sure the record matches the Items schema, such as a record with Value for a SharePoint choice." },
    { question: "What is the difference between Selected and SelectedItems?", answer: "Selected is one record, the last one chosen. SelectedItems is a table of every record chosen. Use SelectedItems when SelectMultiple is on." },
    { question: "How do I clear a combo box in Power Apps?", answer: "Call Reset on the control. It goes back to its DefaultSelectedItems, which is empty if you left that property blank." },
    { question: "Can a combo box search a number column?", answer: "Not directly. Only text columns can be searched, so search a text version of the number instead." }
  ],
  relatedTools: ["power-apps-delegation-checker", "patch-formula-builder", "gallery-search-filter-builder"],
  relatedPatterns: ["default-selected-items-modern-combo-boxes", "dataverse-choices-combo-box-canvas-app", "patch-sharepoint-people-picker-power-apps", "patch-sharepoint-multi-choice-field"],
  relatedLinks: [
    { href: "/guides/power-apps-choice-lookup-person-columns", label: "Choice, lookup and person columns" },
    { href: "/guides/power-apps-searchable-filterable-gallery-sharepoint", label: "Searchable, filterable gallery" },
    { href: "/guides/power-apps-delegation-sharepoint", label: "Delegation with SharePoint" }
  ],
  sources: [
    canvasDoc("controls/control-combo-box", "Combo box control in Power Apps"),
    canvasDoc("controls/modern-controls/modern-control-combobox", "Combo box modern control in canvas apps"),
    learnDoc("connectors/office365users", "Office 365 Users connector reference")
  ]
};

export const flowNumbersGuide: Guide = {
  slug: "power-automate-numbers-int-float-decimal",
  title: "Numbers in Power Automate: convert, calculate, round and format",
  shortTitle: "Numbers in Power Automate",
  description: "Turn text into numbers with int, float and decimal, avoid the whole-number trap in div, round and format values with formatNumber, and add up a column when there is no sum function.",
  eyebrow: "Power Automate how-to",
  keywords: [
    "Power Automate convert string to number",
    "Power Automate int float decimal",
    "Power Automate round number",
    "Power Automate formatNumber",
    "Power Automate div decimal result",
    "Power Automate sum array",
    "Power Automate add numbers"
  ],
  published,
  updated: published,
  quickAnswer: "Values from Excel, Forms and many APIs arrive as text, so convert them first: int() for whole numbers, float() for decimals, and decimal() when you need exact precision such as money. div() returns a whole number when both inputs are whole numbers, so div(7, 2) is 3; make one input a float to get 3.5. There is no round function, so use formatNumber with a format such as F2, and wrap it in float() if you need a number again. There is also no sum function, so total an array with a loop and Increment variable.",
  sections: [
    section(
      "convert",
      "Convert text to a number",
      table(
        ["Function", "Use for", "Example", "Result"],
        ["`int()`", "Whole numbers only", "`int('42')`", "42"],
        ["`float()`", "Decimals and thousands separators", "`float('10,000.333')`", "10000.333"],
        ["`float(text, locale)`", "Numbers written in another region's style", "`float('10.000,333', 'de-DE')`", "10000.333"],
        ["`decimal()`", "Exact decimal maths, such as money", "`decimal('1.25')`", "1.25"]
      ),
      p("`int('42.5')` fails, because int only takes whole numbers. Text with symbols or words, such as £42 or 42 items, fails in both functions until you remove them with `replace()`."),
      p("Check before converting when the data can be messy. `isInt()` and `isFloat()` return true or false, so a condition can catch a bad value instead of failing the run."),
      code(`if(isFloat(coalesce(outputs('Get_row')?['body/Amount'], '')),
   float(outputs('Get_row')?['body/Amount']),
   0)`, "Safe conversion with a fallback of 0"),
      note("The Excel connector returns cell values as text, even when the cell holds a number. Convert them before maths or comparisons.")
    ),
    section(
      "maths",
      "Do the maths",
      p("Flows have no + or * operators in expressions. Use the functions instead:"),
      table(
        ["Function", "Example", "Result"],
        ["`add()`", "`add(10, 5)`", "15"],
        ["`sub()`", "`sub(10, 5)`", "5"],
        ["`mul()`", "`mul(10, 5)`", "50"],
        ["`div()`", "`div(11, 5)`", "2"],
        ["`div()` with a float", "`div(11, 5.0)`", "2.2"],
        ["`mod()`", "`mod(11, 5)`", "1"],
        ["`max()` and `min()`", "`max(createArray(3, 9, 4))`", "9"]
      ),
      p("**The div trap.** When both numbers are whole, `div()` returns a whole number and drops the remainder. `div(7, 2)` is 3, not 3.5. If either number is a float, the result is a float. To be safe, convert one side: `div(float(variables('Total')), 2)`."),
      p("`mod()` keeps the sign of the first number, so `mod(-5, 2)` is -1.")
    ),
    section(
      "precision",
      "Precision and money",
      p("Floats can't hold every decimal exactly, so long chains of maths on money can end in values such as 0.30000000000000004. `decimal()` uses .NET decimal precision, which keeps decimal values exact."),
      code(`string(add(decimal('0.10'), decimal('0.20')))`, "Returns \"0.30\" kept as exact text"),
      p("Microsoft recommends wrapping a decimal result in `string()` to keep its full precision when you pass it on, because using it as a plain number can drop digits.")
    ),
    section(
      "round",
      "Round and format",
      p("There is no `round()` in flow expressions. `formatNumber()` formats a number as text using .NET format strings, which also rounds it to the places you ask for:"),
      table(
        ["Format", "Example", "Result"],
        ["`F2`, fixed 2 places", "`formatNumber(3.14159, 'F2')`", "3.14"],
        ["`F0`, whole number", "`formatNumber(2.6, 'F0')`", "3"],
        ["`N2`, thousands separators", "`formatNumber(1234567.891, 'N2')`", "1,234,567.89"],
        ["`C2`, currency", "`formatNumber(17.35, 'C2')`", "$17.35"],
        ["`C2` with a locale", "`formatNumber(17.35, 'C2', 'en-GB')`", "£17.35"],
        ["Custom pattern", "`formatNumber(1234567890, '#,##0.00')`", "1,234,567,890.00"]
      ),
      p("The result is text. To keep calculating with the rounded value, convert it back: `float(formatNumber(variables('Price'), 'F2'))`."),
      p("Without a locale, formatNumber uses en-US. Pass the locale your readers expect, such as `'en-GB'` or `'de-DE'`, so currency symbols and separators are right.")
    ),
    section(
      "sum",
      "Add up a column",
      p("There is no sum function in flow expressions. To total a column from Get items or List rows:"),
      ol(
        "Add **Initialize variable** at the top level, type **Float**, value `0`.",
        "Add **Apply to each** over the rows.",
        "Inside it, add **Increment variable** with the column, converted if it is text: `float(items('Apply_to_each')?['Amount'])`.",
        "Use the variable after the loop."
      ),
      note("Leave the loop's concurrency off when it updates a variable. With parallel runs, increments can be lost. On large lists a loop is slow, so consider an Office Script or a Dataverse rollup column if totals are needed often."),
      p("For the highest or lowest value, `max()` and `min()` take an array, so a **Select** that returns just the numbers gives the answer without a loop.")
    ),
    section(
      "compare",
      "Compare numbers in conditions",
      p("A condition whose values are text may compare them as text rather than as numbers, which gives the wrong answer for values such as 10 and 9. Convert both sides with `int()` or `float()` in the condition's expression boxes before using is greater than or is less than."),
      tool("power-automate-expression-builder", "Build and check conversion and maths expressions in the expression builder before pasting them into a flow.")
    )
  ],
  faqs: [
    { question: "How do I convert a string to a number in Power Automate?", answer: "Use int() for whole numbers and float() for numbers with decimals or thousands separators. Use decimal() when you need exact decimal precision, such as for money." },
    { question: "How do I round a number in Power Automate?", answer: "There is no round function. Use formatNumber with a format such as F2 for two decimal places. It returns text, so wrap it in float() if you need a number again." },
    { question: "Why does div() return a whole number in my flow?", answer: "When both inputs are whole numbers, div returns a whole number and drops the remainder. Make one input a float, for example div(float(x), 2)." },
    { question: "Is there a sum function in Power Automate?", answer: "No. Total a column with a Float variable and Increment variable inside an Apply to each, or use max and min on an array for the highest and lowest values." }
  ],
  relatedTools: ["power-automate-expression-builder"],
  relatedPatterns: ["coalesce-empty-null-handling-power-automate", "excel-date-serial-number-power-automate", "apply-to-each-concurrency-variables-power-automate"],
  relatedLinks: [
    { href: "/guides/power-automate-expressions-explained", label: "Read and write flow expressions" },
    { href: "/guides/power-automate-variables-vs-compose", label: "Variables vs Compose" },
    { href: "/errors/template-function-int-invoked-with-parameter-not-valid-cannot-be-converted", label: "Fix the int() conversion error" }
  ],
  sources: [
    learnDoc("azure/logic-apps/expression-functions-reference", "Reference for functions in workflow expressions"),
    learnDoc("dotnet/standard/base-types/standard-numeric-format-strings", "Standard numeric format strings"),
    learnDoc("power-automate/limits-and-config", "Limits and configuration in Power Automate")
  ]
};
