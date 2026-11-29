import { canvasDoc, code, note, p, powerFxDoc, table, tool, ul } from "../guides/types";
import type { ErrorPage } from "./types";

// Messages are the Power Fx engine's own wording (microsoft/Power-Fx, PowerFxResources.en-US.resx),
// read 2026-11-29. Behaviour is checked against the Microsoft pages listed in each page's sources.

const base = { product: "Power Apps" as const, published: "2026-11-29", updated: "2026-11-29" };

const formulaErrorsGuide = { href: "/guides/fix-common-power-fx-formula-errors", label: "Fix common Power Fx formula errors" };
const operatorsDoc = powerFxDoc("reference/operators", "Operators and identifiers");
const dataTypesDoc = powerFxDoc("data-types", "Data types");
const globalAppsDoc = canvasDoc("global-apps", "Build global support into canvas apps");

const nameIsntValid: ErrorPage = {
  ...base,
  slug: "name-isnt-valid-isnt-recognized-power-apps",
  message: "Name isn't valid. 'txtTitel' isn't recognized.",
  title: "Fix \"Name isn't valid. This identifier isn't recognized\" in Power Apps",
  shortTitle: "Name isn't valid, isn't recognized",
  description: "Why Power Apps doesn't recognize a control, variable, column or data source in a formula, and how to find which of the usual causes it is, including scope, components and columns with spaces.",
  keywords: [
    "Name isn't valid",
    "This identifier isn't recognized",
    "Power Apps name isn't valid",
    "isn't recognized Power Apps",
    "Power Apps variable not recognized",
    "ThisItem isn't recognized"
  ],
  quickAnswer: "Power Apps found a word in the formula that isn't a control, variable, column, data source or function it can see from where the formula is. Check the spelling against the Tree view first, then check scope: ThisItem only exists inside a gallery or form, a context variable only on its own screen, a column only inside a function that works on that table, and a component can't see the app's controls unless Access app scope is on.",
  variants: [
    "Name isn't valid. This identifier isn't recognized.",
    "Name isn't valid. 'ThisItem' isn't recognized.",
    "Name isn't valid. 'Due Date' isn't recognized."
  ],
  meaning: [
    p("Every word in a formula that isn't text in quotes, a number or an operator has to be a name Power Apps knows: a function, a control, a variable, a collection, a data source, a named formula, or a column of a record or table the formula is working on. The quoted word in the message is the one it couldn't place."),
    p("The name may exist somewhere in the app and still not be visible from this formula. That is the cause people miss most often.")
  ],
  causes: [
    table(
      ["Cause", "Example", "Fix"],
      ["Spelling, or a control renamed after the formula was written", "`txtTitel.Text`", "Copy the name from the Tree view. Renaming in the Tree view updates formulas, but renaming by deleting and re-adding a control doesn't"],
      ["A variable that nothing sets", "`varTotal` used, but no `Set(varTotal, ...)` anywhere", "Add the Set, or a named formula, so the variable exists"],
      ["A context variable used on another screen", "`UpdateContext({locMode: \"Edit\"})` on one screen, `locMode` on another", "Use a global variable with Set, or pass it with Navigate's third argument"],
      ["ThisItem outside a gallery or form", "`ThisItem.Title` in a button on the screen", "Use `galRequests.Selected.Title`"],
      ["A column used outside a function on its table", "`Status.Value` in a label", "Read it from a record: `galRequests.Selected.Status.Value`, or inside `Filter(Requests, Status.Value = ...)`"],
      ["A name with a space, without single quotes", "`Due Date`", "`'Due Date'`"],
      ["A data source that was removed, or a column renamed in it", "`Requests` after the list was disconnected", "Add the data source again, or refresh it in the Data pane, and use the current column name"],
      ["A control used inside a component", "`txtSearch.Text` in a component's formula", "Pass the value in through an input property, or turn on the component's **Access app scope** property"]
    )
  ],
  fixes: [
    p("Click the underlined word and check the suggestions Studio offers as you retype it. If the name doesn't appear in the list, it isn't visible from this formula, and the table above says why."),
    code(`// Error in a button outside the gallery: ThisItem only exists inside it
Navigate(scrDetails, ScreenTransition.None, {locItem: ThisItem})

// Fixed
Navigate(scrDetails, ScreenTransition.None, {locItem: galRequests.Selected})`, "ThisItem outside its gallery"),
    p("For a column name, check the name the data source uses. A SharePoint column shows its display name in formulas, so a column renamed from `DueDate` to `Due date` changes what you type. Dataverse uses display names in formulas too."),
    tool("power-fx-formatter", "Paste the formula to see each argument on its own line. A bracket in the wrong place can move a name outside the function that gives it meaning, such as a column outside its Filter.")
  ],
  prevention: [
    ul(
      "Name controls with a prefix and a meaning, such as `txtTitle` and `galRequests`, before you write formulas that use them.",
      "Use named formulas in App.Formulas for values the whole app reads, so they always exist.",
      "Create SharePoint columns without spaces, then change the display name, so the names stay simple."
    ),
    tool("power-apps-naming-linter", "Check the names in an app against a prefix convention, so a misspelt name stands out.")
  ],
  faqs: [
    {
      question: "Why does Power Apps say ThisItem isn't recognized?",
      answer: "ThisItem only exists in formulas inside a gallery or a form, where it means the current record. In a control outside the gallery, use the gallery's Selected property, such as galRequests.Selected.Title."
    },
    {
      question: "Why isn't my variable recognized on another screen?",
      answer: "A context variable made with UpdateContext only exists on the screen that sets it. Use Set to make a global variable, or pass the value to the next screen in the third argument of Navigate."
    },
    {
      question: "Why can't my component see a control on the screen?",
      answer: "Components can't use the app's controls, variables or data sources unless their Access app scope property is turned on. Passing values in through input properties is usually the cleaner fix."
    }
  ],
  relatedTools: ["power-fx-formatter", "power-apps-naming-linter"],
  relatedPatterns: [],
  relatedLinks: [formulaErrorsGuide, { href: "/guides/power-fx-set-vs-updatecontext-vs-with", label: "Set, UpdateContext or With" }],
  relatedErrors: ["invalid-argument-type-expecting-text-value-power-apps", "invalid-number-of-arguments-power-apps"],
  sources: [
    operatorsDoc,
    powerFxDoc("working-with-variables", "Understand variables"),
    canvasDoc("create-component", "Create a canvas component")
  ]
};

const invalidArgumentType: ErrorPage = {
  ...base,
  slug: "invalid-argument-type-expecting-text-value-power-apps",
  message: "Invalid argument type (Record). Expecting a Text value instead.",
  title: "Fix \"Invalid argument type. Expecting a Text value\" in Power Apps",
  shortTitle: "Invalid argument type, expecting a Text value",
  description: "Why Power Apps says a function received a record, a table or a dynamic value where it expected text, a number or a date, and the conversion that fixes each case.",
  keywords: [
    "Invalid argument type Expecting a Text value",
    "Expecting a Text value instead",
    "Invalid argument type Power Apps",
    "Expecting a Number value",
    "Expecting a Record value",
    "Power Apps choice column text"
  ],
  quickAnswer: "A function got a value of the wrong type. The word in brackets is what it got, and the end of the message is what it wanted. The most common case is a choice, person or lookup column, or a dropdown's Selected, which are records: add .Value, .DisplayName or the column you want. A table, such as a combo box's SelectedItems or the result of Split, needs Concat or First. A value from ParseJSON needs Text(), Value() or DateValue().",
  variants: [
    "Invalid argument type. Expecting a Text value.",
    "Invalid argument type (Table). Expecting a Text value instead.",
    "Invalid argument type (Text). Expecting a Number value instead.",
    "Invalid argument type (Record). Expecting a Table value instead.",
    "The type of this argument 'Status' does not match the expected type 'Text'. Found type 'Record'."
  ],
  meaning: [
    p("Each function argument expects a type, such as text, a number, a date, a record or a table. The message names both sides: `Invalid argument type (Record). Expecting a Text value instead.` means a record was given where text was needed."),
    p("Power Apps converts some types on its own, such as a number where text is expected. It won't turn a record or a table into text, because it can't know which column you meant.")
  ],
  causes: [
    table(
      ["What you passed", "Why it isn't text", "Write"],
      ["A SharePoint choice column, `ThisItem.Status`", "A choice is a record with a Value column", "`ThisItem.Status.Value`"],
      ["A person column, `ThisItem.'Assigned To'`", "A person is a record", "`ThisItem.'Assigned To'.DisplayName` or `.Email`"],
      ["A lookup column, `ThisItem.Department`", "A lookup is a record", "`ThisItem.Department.Value`"],
      ["A dropdown, `drpStatus.Selected`", "Selected is the whole record", "`drpStatus.Selected.Value`"],
      ["A combo box, `cmbTags.SelectedItems`", "SelectedItems is a table", "`Concat(cmbTags.SelectedItems, Value, \", \")`"],
      ["`Split(...)` or `Filter(...)`", "Both return tables", "`First(Split(t, \",\")).Value`, or `LookUp` for one record"],
      ["A field from `ParseJSON`", "It is a dynamic value with no type yet", "`Text(varJson.name)`, `Value(varJson.total)`, `DateValue(varJson.due)`"]
    ),
    p("The same causes give `Expecting a Number value` when the column holds a number, and `Expecting a Date value` for dates.")
  ],
  fixes: [
    p("Click the underlined argument and look at its type in the formula bar's result preview. Then reach into the record for the column you mean, join the table into text, or convert the dynamic value."),
    code(`// Error: Status is a choice column, so this is a record
Notify("Request is " & ThisItem.Status)

// Fixed
Notify("Request is " & ThisItem.Status.Value)`, "A choice column used as text"),
    code(`// Error: a dynamic value from ParseJSON
Set(varName, ParseJSON(txtJson.Text).name)
Label1.Text: varName

// Fixed: give it a type when you read it
Set(varName, Text(ParseJSON(txtJson.Text).name))`, "A value from ParseJSON"),
    tool("patch-formula-builder", "If the error is in a Patch, pick each column's type and the builder writes the record each one needs, such as {Value: \"Approved\"} for a choice.")
  ],
  prevention: [
    ul(
      "When you add a SharePoint or Dataverse column to a formula, check its type in the data source first. Choice, person and lookup columns are records.",
      "Give ParseJSON results a type as soon as you read them, or use ParseJSON's second argument with a type.",
      "Keep the Patch cheat sheet open when you write saves to choice, person and lookup columns."
    )
  ],
  faqs: [
    {
      question: "How do I show a SharePoint choice column as text?",
      answer: "Read its Value: ThisItem.Status.Value. A choice column is a record, so using ThisItem.Status where text is expected gives \"Invalid argument type (Record). Expecting a Text value instead\"."
    },
    {
      question: "How do I turn a combo box selection into text?",
      answer: "Join the selected items with Concat: Concat(cmbTags.SelectedItems, Value, \", \"). SelectedItems is a table, so it can't be used as text directly."
    },
    {
      question: "Why does a value from ParseJSON give Invalid argument type?",
      answer: "ParseJSON returns dynamic values that have no type until you give them one. Wrap each value in Text, Value, DateValue or Boolean when you read it."
    }
  ],
  relatedTools: ["patch-formula-builder", "power-fx-formatter"],
  relatedPatterns: [],
  relatedLinks: [formulaErrorsGuide, { href: "/cheat-sheets/patch-sharepoint-columns-cheat-sheet", label: "Patch SharePoint Columns Cheat Sheet" }],
  relatedErrors: ["function-patch-has-some-invalid-arguments", "incompatible-types-for-comparison-power-apps", "name-isnt-valid-isnt-recognized-power-apps"],
  sources: [dataTypesDoc, powerFxDoc("reference/function-parsejson", "ParseJSON function"), canvasDoc("connections/connection-sharepoint-online", "Connect to SharePoint from a canvas app")]
};

const invalidNumberOfArguments: ErrorPage = {
  ...base,
  slug: "invalid-number-of-arguments-power-apps",
  message: "Invalid number of arguments: received 2, expected 1.",
  title: "Fix \"Invalid number of arguments: received, expected\" in Power Apps",
  shortTitle: "Invalid number of arguments",
  description: "Why a Power Apps function says it got the wrong number of arguments, how a bracket in the wrong place causes it, and why a formula copied from another country can use ; instead of ,.",
  keywords: [
    "Invalid number of arguments",
    "Invalid number of arguments received expected",
    "Power Apps invalid number of arguments",
    "Power Apps semicolon instead of comma",
    "Power Apps ;; chaining"
  ],
  quickAnswer: "A function was given more or fewer arguments than it accepts. Usually a bracket closes in the wrong place, so an argument meant for an inner function lands in the outer one. If a copied formula uses ; between arguments and ;; between statements, it was written in a language that uses a comma as the decimal separator, and the separators need changing to match yours.",
  variants: [
    "Invalid number of arguments: received 1, expected 2.",
    "Invalid number of arguments: received 4, expected 2-3.",
    "Invalid number of arguments: received 1, expected 2 or more."
  ],
  meaning: [
    p("Each function takes a set number of arguments, or a range. The message says how many it found and how many it accepts. `expected 2-3` means the third is optional, and `expected 2 or more` means you can keep adding them."),
    p("Power Apps counts the commas at the function's own level. A comma inside a nested function's brackets belongs to that function, so a misplaced bracket changes the count for both.")
  ],
  causes: [
    table(
      ["Cause", "Example", "Fix"],
      ["A bracket closes too late", "`Left(Upper(txtName.Text, 3))`", "`Left(Upper(txtName.Text), 3)`"],
      ["A bracket closes too early", "`If(IsBlank(txtName.Text), Notify(\"Required\")), Submit())`", "`If(IsBlank(txtName.Text), Notify(\"Required\"), Submit())`"],
      ["Separators from another language", "`If(x > 1; \"a\"; \"b\")` pasted into an English app", "`If(x > 1, \"a\", \"b\")`"],
      ["A missing argument", "`DateAdd(Today(), 7)` is fine, but `Mid(t)` isn't", "Check the function's syntax for the required arguments"]
    ),
    note("In languages that write decimals with a comma, such as French or German, Power Apps uses `;` between arguments and `;;` between statements, the same way Excel does. A formula copied from a blog in one of those languages needs its separators swapped. Studio shows formulas in your own language's form.")
  ],
  fixes: [
    p("Paste the formula into a formatter, so each argument sits on its own line under its function. A misplaced bracket then shows as an argument indented under the wrong function."),
    code(`// The formatter shows Upper receiving two arguments and Left only one
Left(
    Upper(
        txtName.Text,
        3
    )
)`, "What a misplaced bracket looks like formatted"),
    tool("power-fx-formatter", "Paste the formula to see each function's arguments on their own lines, with unbalanced brackets and quotes flagged.")
  ],
  prevention: [
    ul(
      "Format long formulas before you edit them, so each bracket has its own line.",
      "When you copy a formula from a site in another language, swap `;` for `,` and `;;` for `;` before pasting it."
    )
  ],
  faqs: [
    {
      question: "Why does a formula I copied use semicolons?",
      answer: "It was written in a language that uses a comma as the decimal separator. There, Power Apps uses ; between arguments and ;; between statements. Change them to , and ; to use it in an app in English."
    },
    {
      question: "What does expected 2-3 mean?",
      answer: "The function takes two or three arguments: the third is optional. Received 4 means one argument too many, often because a bracket closed in the wrong place."
    }
  ],
  relatedTools: ["power-fx-formatter"],
  relatedPatterns: [],
  relatedLinks: [formulaErrorsGuide],
  relatedErrors: ["name-isnt-valid-isnt-recognized-power-apps", "invalid-argument-type-expecting-text-value-power-apps"],
  sources: [operatorsDoc, globalAppsDoc]
};

export const formulaErrors: ErrorPage[] = [nameIsntValid, invalidArgumentType, invalidNumberOfArguments];
