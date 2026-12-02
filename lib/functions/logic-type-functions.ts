import { canvasDoc, code, note, p, powerFxDoc, section, table, ul } from "../guides/types";
import { fxRef, type FunctionPage } from "./types";

// Checked on 2026-12-02 against Microsoft's Power Fx reference pages for And/Or/Not, operators and identifiers,
// Error/IfError/IsError/IsBlankOrError, Boolean, AsType/IsType, Type/RecordOf, ParseJSON, JSON, Column/ColumnNames
// and GUID (including their "applies to" tables), and the canvas app delegation overview.

const published = "2026-12-02";
const delegationDoc = canvasDoc("delegation-overview", "Understand delegation in a canvas app");

export const andOrNotFunction: FunctionPage = {
  slug: "and-or-not",
  name: "And, Or and Not",
  category: "Logic, blanks and errors",
  title: "And, Or and Not in Power Apps: combine conditions",
  description: "How the Power Fx And, Or and Not functions and the &&, || and ! operators combine true and false tests, how to mix them without surprises, and which of them delegate to SharePoint and Dataverse.",
  keywords: ["Power Apps And", "Power Apps Or", "Power Apps Not", "Power Fx && operator", "Power Apps multiple conditions", "Power Apps not equal"],
  published,
  updated: published,
  quickAnswer: "And(a, b) is true when every argument is true, Or(a, b) is true when any argument is true, and Not(a) flips true and false. Each has two operator spellings that do the same thing: a && b or a And b, a || b or a Or b, and !a or Not a. They take true or false values, so compare first: Price > 100 && Status = \"Open\". Use brackets when you mix && and || so the formula reads the way it runs.",
  syntax: `And( Logical1, Logical2 [, Logical3, ... ] )
Or( Logical1, Logical2 [, Logical3, ... ] )
Not( Logical )

a && b     a And b
a || b     a Or b
!a         Not a`,
  arguments: [
    ["`Logical1`, `Logical2`, ...", "Required", "Tests that give true or false, such as `x > 1` or `IsBlank(txtName.Text)`. And and Or need at least two."],
    ["`Logical`", "Required (Not)", "The test to flip."]
  ],
  returns: "true or false.",
  usableIn: "Any formula",
  delegation: "And and Or delegate to Dataverse, SharePoint and SQL Server when every condition inside them delegates. Not doesn't delegate to SharePoint, so write `Status <> \"Closed\"` rather than `Not(Status = \"Closed\")`. See [delegation in SharePoint](/guides/power-apps-delegation-sharepoint).",
  sections: [
    section(
      "examples",
      "Examples",
      code(`// All three must be true
And(Len(txtName.Text) > 0, IsMatch(txtEmail.Text, Match.Email), chkTerms.Value)

// The same with operators
Len(txtName.Text) > 0 && IsMatch(txtEmail.Text, Match.Email) && chkTerms.Value

// Any one is enough
Or(User().Email = "admin@contoso.com", "Manager" in varRoles)

// Flip a test
!IsBlank(txtComment.Text)
Not IsEmpty(colCart)`)
    ),
    section(
      "forms",
      "Turning a button on only when a form is ready",
      p("The most common use is a DisplayMode or Visible formula that checks several fields at once."),
      code(`// btnSubmit.DisplayMode
If(
    !IsBlank(txtTitle.Text) &&
    !IsBlank(ddPriority.Selected) &&
    (dpDue.SelectedDate >= Today() || chkNoDueDate.Value),
    DisplayMode.Edit,
    DisplayMode.Disabled
)`),
      p("The brackets around the last two tests matter. Without them the || would join only the date test and the checkbox, and the rest of the formula would read differently from what you meant.")
    ),
    section(
      "filters",
      "In Filter formulas",
      p("You can pass several conditions to Filter separated by commas, and they're joined with And. Use || when any one condition should match."),
      code(`// Commas: open AND assigned to me
Filter(Tasks, Status = "Open", AssignedTo.Email = User().Email)

// ||: high OR urgent
Filter(Tasks, Priority = "High" || Priority = "Urgent")`),
      note("Each condition must delegate on its own for the whole filter to delegate. One non-delegable test inside an Or brings the warning back.")
    ),
    section(
      "mistakes",
      "Common mistakes",
      ul(
        "**Passing text or numbers.** `And(\"yes\", 1)` isn't a test. Compare first: `ddAnswer.Selected.Value = \"Yes\"`.",
        "**Writing `x = 1 Or 2`.** That compares x with 1, then Ors the result with 2. Write `x = 1 || x = 2`, or `x in [1, 2]`.",
        "**Mixing && and || without brackets.** Add brackets so you, and the next maker, can see which tests belong together.",
        "**Using Not on SharePoint filters.** It isn't delegated. Turn the test round instead, for example `<>` instead of `Not(... = ...)`."
      )
    )
  ],
  faqs: [
    { question: "Is && the same as And in Power Apps?", answer: "Yes. And(a, b), a And b and a && b all give the same result. The same goes for Or, Or and ||, and for Not, Not and !." },
    { question: "How do I write not equal in Power Apps?", answer: "Use the <> operator, for example Status <> \"Closed\". It reads more clearly than Not(Status = \"Closed\") and, unlike Not, it delegates to SharePoint." },
    { question: "How many conditions can And and Or take?", answer: "And and Or take two or more conditions as arguments. With operators you can chain as many as you like, for example a && b && c." }
  ],
  relatedFunctions: ["if", "switch", "filter", "isblank", "operators"],
  relatedGuides: ["power-apps-delegation-sharepoint", "power-apps-form-validation"],
  relatedErrors: ["incompatible-types-for-comparison-power-apps", "delegation-warning-might-not-work-correctly-on-large-data-sets"],
  relatedPatterns: [],
  relatedTools: ["power-fx-formatter"],
  sources: [fxRef("function-logicals", "And, Or, and Not functions"), fxRef("operators", "Operators and identifiers"), delegationDoc]
};

export const operatorsPage: FunctionPage = {
  slug: "operators",
  name: "Operators: in, exactin, As, ThisItem, ThisRecord, Self, Parent and @",
  category: "Logic, blanks and errors",
  title: "Power Fx operators: in, As, ThisItem, ThisRecord, Self and Parent",
  description: "What every Power Fx operator does, from & and % to in and exactin, how ThisItem, ThisRecord and As name the current record, what Self and Parent point at, and how to write column names with spaces and quotes.",
  keywords: ["Power Apps in operator", "Power Apps ThisRecord", "Power Apps As operator", "Power Apps Self Parent", "Power Fx operators", "Power Apps disambiguation operator @"],
  published,
  updated: published,
  quickAnswer: "Power Fx operators include & (join text), the maths and comparison operators, && || ! for logic, and in and exactin for membership: \"the\" in Title tests for a substring ignoring case, and exactin matches case. ThisItem is the current record in a gallery or form, ThisRecord is the current record in ForAll, Filter, With and other record functions, and As gives that record your own name, which you need when you nest two of them. Self is the current control and Parent is the control that contains it.",
  syntax: `Text1 & Text2                 // join text
Value in Table                // is it in the table? (any case)
"abc" in Text                 // is it a substring? (any case)
"abc" exactin Text            // the same, matching case
Table As Name                 // name the current record
ThisItem.Field                // current record in a gallery or form
ThisRecord.Field              // current record in ForAll, Filter, With...
Self.Property                 // this control
Parent.Property               // the control that contains this one
Table[@Field]   [@Name]       // reach past a record scope`,
  arguments: [
    ["`in` / `exactin`", "Operator", "Left: a value or text. Right: a table or text. `in` ignores case and `exactin` matches it."],
    ["`As`", "Operator", "Follows a table in a gallery's Items or in a record function. The name replaces ThisItem or ThisRecord."],
    ["`@`", "Operator", "`Table[@Field]` reads a field of an outer scope's table and `[@Name]` reads a global name such as a data source or variable."]
  ],
  returns: "`in` and `exactin` return true or false. The others give you the value or record they point at.",
  usableIn: "Any formula",
  delegation: "The `in` operator delegates to Dataverse and SQL Server on columns of the base table. SharePoint doesn't delegate it. See [the delegation overview](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/delegation-overview).",
  sections: [
    section(
      "table",
      "All the operators",
      table(
        ["Operator", "Example", "What it does"],
        ["`+ - * /`", "`Price * 1.2`", "Maths. See also [Mod](/functions/mod)."],
        ["`^`", "`2 ^ 3`", "Power, the same as Power(2, 3)."],
        ["`%`", "`20%`", "Percent, the same as times 1/100."],
        ["`= <> < <= > >=`", "`Price >= 100`", "Comparison. `<>` is not equal."],
        ["`&`", "`First & \" \" & Last`", "Joins text."],
        ["`&& || !`", "`a && !b`", "And, Or and Not. See [And, Or and Not](/functions/and-or-not)."],
        ["`in`, `exactin`", "`\"E\" in Name`", "Substring or table membership."],
        ["`;`", "`Set(a, 1); Navigate(Home)`", "Runs one behaviour formula after another."],
        ["`$\"...\"`", "`$\"Hello {User().FullName}\"`", "String interpolation: formulas inside `{ }` are evaluated."],
        ["`'...'`", "`'Due Date'`", "A name with spaces or special characters."],
        ["`.`", "`Slider1.Value`", "Reads a property, field or enum value."]
      ),
      note("In languages that use a comma as the decimal point, such as German or French, the list separator becomes `;` and formula chaining becomes `;;`.")
    ),
    section(
      "in",
      "in and exactin",
      code(`// Substring, ignoring case: true
"world" in "Hello World"

// Substring, matching case: false
"world" exactin "Hello World"

// Is the selected record already in the collection?
galProducts.Selected in colFavourites

// Is a value in a list?
ddStatus.Selected.Value in ["Open", "In progress"]

// Filter by substring
Filter(Products, txtSearch.Text in Name)`),
      p("For text search across columns, [Search](/functions/search) is often simpler, and on Dataverse both delegate.")
    ),
    section(
      "records",
      "ThisItem, ThisRecord and As",
      p("Inside a gallery or form, ThisItem is the record the control is showing. Inside ForAll, Filter, Sum, With and other record functions, ThisRecord is the record being processed. You can leave ThisRecord out and write the field name on its own, but ThisItem must be written."),
      p("When you nest two of them, ThisItem and ThisRecord always mean the innermost one. Use As to name each level so you can reach both:"),
      code(`// A times table: two loops, each with its own name
Concat(
    ForAll(Sequence(3) As Row,
        Concat(ForAll(Sequence(3) As Col, Text(Row.Value * Col.Value)), Value, " ")
    ),
    Value,
    Char(10)
)

// A clearer ForAll with Patch
ForAll(
    Filter(Tasks, Status = "Late") As LateTask,
    Patch(Tasks, LateTask, { Flag: true })
)

// A gallery's Items property
Employees As Employee      // then use Employee.Name inside the gallery`)
    ),
    section(
      "self-parent",
      "Self and Parent",
      p("Self points at the control the formula belongs to and Parent points at the control that contains it, such as a gallery, form card or screen. They make formulas you can copy from one control to another."),
      code(`// A label that turns red when it says "Overdue"
If(Self.Text = "Overdue", Color.Red, Color.Black)

// A card's data value: the card's Default
Parent.Default

// Fill the gallery template's width
Parent.TemplateWidth - 32`),
      note("Self and Parent are operators, not properties, so `Parent.Parent`, `Self.Parent` and `Parent.Self` don't work. Name the control instead.")
    ),
    section(
      "names",
      "Names with spaces, quotes and the @ operator",
      table(
        ["Column name", "Write it as"],
        ["SimpleName", "`SimpleName`"],
        ["Name with spaces", "`'Name with spaces'`"],
        ["Name with 'single' quotes", "`'Name with ''single'' quotes'`"],
        ["Name with an @ sign", "`'Name with an @ sign'`"]
      ),
      p("Dataverse and SharePoint columns have a display name and a logical name, such as `'Custom Field'` and `cr5e3_customfield`. Power Apps suggests display names and both work. Prefer the display name: custom logical names carry a prefix that can differ between environments."),
      p("When a field inside a record scope has the same name as something outside it, use @. `Products[@Price]` reads Price from the Products table being processed, and `[@Price]` reads a global Price such as a variable or data source.")
    ),
    section(
      "mistakes",
      "Common mistakes",
      ul(
        "**Expecting `in` to match whole words.** `\"cat\" in \"concatenate\"` is true. Compare with `=` when you need an exact match.",
        "**Using ThisItem inside ForAll.** Inside ForAll, ThisItem still means the gallery's record. Use ThisRecord or a name from As.",
        "**Nesting without As.** In nested loops the inner ThisRecord hides the outer one. Name both levels.",
        "**Writing `Parent.Parent`.** It isn't supported. Refer to the outer control by its name."
      )
    )
  ],
  faqs: [
    { question: "What is the difference between in and exactin in Power Apps?", answer: "Both test whether text contains other text, or a value is in a table. in ignores upper and lower case and exactin matches the case exactly." },
    { question: "When do I need ThisRecord?", answer: "ThisRecord is optional for reading a field inside ForAll, Filter and similar functions, but you need it to refer to the whole record, for example to Patch or Collect it, or to make the formula clearer." },
    { question: "What does the As operator do?", answer: "As gives the current record a name of your own in place of ThisItem or ThisRecord. It makes formulas easier to read and it's the only way to reach an outer record from inside a nested gallery or loop." },
    { question: "How do I refer to a column whose name has a space?", answer: "Put the name in single quotes, for example 'Due Date'. If the name itself contains a single quote, write it twice." }
  ],
  relatedFunctions: ["and-or-not", "forall", "with", "filter", "search", "sequence"],
  relatedGuides: ["power-apps-delegation-dataverse", "format-power-fx-formulas"],
  relatedErrors: ["name-isnt-valid-isnt-recognized-power-apps", "incompatible-types-for-comparison-power-apps"],
  relatedPatterns: [],
  relatedTools: ["power-fx-formatter"],
  sources: [fxRef("operators", "Operators and identifiers"), canvasDoc("working-with-tables", "Understand tables and records in canvas apps"), delegationDoc]
};

export const errorFunction: FunctionPage = {
  slug: "error",
  name: "Error",
  category: "Logic, blanks and errors",
  title: "Error function in Power Apps: raise your own errors",
  description: "How the Power Fx Error function creates a custom error with a Kind and Message, passes on an error from IfError or App.OnError, filters AllErrors, and when to use it instead of Notify.",
  keywords: ["Power Apps Error function", "Power Fx custom error", "Error FirstError", "ErrorKind Validation", "rethrow error Power Apps", "AllErrors"],
  published,
  updated: published,
  quickAnswer: "Error({ Kind: ErrorKind.Validation, Message: \"End date must be after start date\" }) makes an error of your own, which then behaves like any built-in error: IfError can catch it and App.OnError sees it if nothing else does. Inside IfError or App.OnError, Error(FirstError) passes the error on and Error(AllErrors) passes all of them on. A blank record or empty table makes no error.",
  syntax: `Error( ErrorRecord )
Error( ErrorTable )`,
  arguments: [
    ["`ErrorRecord`", "Required", "A record with at least `Kind`, such as `{ Kind: ErrorKind.Validation, Message: \"...\" }`. `FirstError` can be passed as it is."],
    ["`ErrorTable`", "Required", "A table of such records. `AllErrors`, or a filtered copy of it, can be passed as it is."]
  ],
  returns: "An error value, or nothing at all if the record is blank or the table is empty.",
  usableIn: "Any formula",
  delegation: "Not relevant: Error makes a value and doesn't query data.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`// Your own validation error
If(
    dpEnd.SelectedDate < dpStart.SelectedDate,
    Error({ Kind: ErrorKind.Validation, Message: "End date must be after start date" })
)

// Ignore divide-by-zero but pass on anything else
IfError(
    a / b,
    If(FirstError.Kind = ErrorKind.Div0, -1, Error(FirstError))
)

// Pass on every error except divide-by-zero
IfError(
    Sum(colLines, Qty * Price) / CountRows(colLines),
    Error(Filter(AllErrors, Kind <> ErrorKind.Div0))
)`)
    ),
    section(
      "when",
      "Error, Notify or IfError?",
      table(
        ["You want to", "Use"],
        ["Tell the user something and carry on", "[Notify](/functions/notify)"],
        ["Catch an error and do something else", "[IfError](/functions/iferror)"],
        ["Turn a rule of your own into an error the rest of the app treats as one", "Error"],
        ["Handle a caught error only in some cases and let the rest through", "Error(FirstError) inside IfError"]
      ),
      p("An error raised with Error goes on to App.OnError if nothing catches it, so one App.OnError formula can log your own errors and built-in ones the same way. The [IfError and App.OnError guide](/guides/power-fx-iferror-and-app-onerror) covers that set-up.")
    ),
    section(
      "record",
      "What goes in the error record",
      table(
        ["Field", "What it holds"],
        ["`Kind`", "Required. An `ErrorKind` value such as `ErrorKind.Validation`, `ErrorKind.Custom`, `ErrorKind.Network` or `ErrorKind.Div0`."],
        ["`Message`", "Text for the user. Shown in the error banner if nothing handles the error."],
        ["`Source`", "Where the error happened. Filled in for built-in errors."],
        ["`Observed`", "Where the error was noticed. Filled in for built-in errors."]
      ),
      p("[IsBlankOrError](/functions/iferror) tests for a blank or an error in one go, the same as `Or(IsBlank(x), IsError(x))`.")
    ),
    section(
      "mistakes",
      "Common mistakes",
      ul(
        "**Leaving out Kind.** Kind is required. Use `ErrorKind.Validation` for rule checks and `ErrorKind.Custom` when nothing else fits.",
        "**Using Error to show a message.** An unhandled error shows a red banner and reaches App.OnError. For a plain message, use Notify.",
        "**Swallowing errors in IfError.** A replacement of `-1` or `false` hides every kind of error. Check `FirstError.Kind` and rethrow the ones you didn't expect."
      )
    )
  ],
  faqs: [
    { question: "How do I rethrow an error in Power Apps?", answer: "Inside IfError or App.OnError, call Error(FirstError) to pass the first error on, or Error(AllErrors) to pass them all on." },
    { question: "Does Error stop the rest of a formula?", answer: "An error value flows through the formula like any other error. In a chain of behaviour formulas joined with ;, the other formulas still run unless you use IfError to make later steps depend on earlier ones." },
    { question: "Which ErrorKind should I use for my own errors?", answer: "Use ErrorKind.Validation for a rule the user broke, such as a date order, and ErrorKind.Custom for anything that doesn't fit an existing kind." }
  ],
  relatedFunctions: ["iferror", "notify", "if", "isblank"],
  relatedGuides: ["power-fx-iferror-and-app-onerror", "power-apps-form-validation"],
  relatedErrors: [],
  relatedPatterns: ["power-apps-error-handling-iferror-patch"],
  relatedTools: ["power-fx-formatter"],
  sources: [fxRef("function-iferror", "Error, IfError, IsError, IsBlankOrError functions"), powerFxDoc("error-handling", "Error handling in Power Fx")]
};

const typesCategory = "Types, records and JSON" as const;

export const booleanFunction: FunctionPage = {
  slug: "boolean",
  name: "Boolean",
  category: typesCategory,
  title: "Boolean function in Power Apps: convert text and numbers to true or false",
  description: "How the Power Fx Boolean function turns \"true\" and \"false\" text, numbers and JSON values into true or false, which inputs give an error, and how to handle Yes/No text from SharePoint and forms.",
  keywords: ["Power Apps Boolean function", "Power Apps convert text to boolean", "Power Apps string to true false", "ParseJSON boolean", "Power Fx Boolean"],
  published,
  updated: published,
  quickAnswer: "Boolean(\"true\") gives true and Boolean(\"false\") gives false, in any mix of upper and lower case. Boolean(0) gives false and any other number gives true. Blank and empty text give blank. Any other text, including \"yes\" and \"1\", gives an error. With ParseJSON, only JSON true, false and null are accepted: a JSON string \"true\" gives an error.",
  syntax: `Boolean( Text )
Boolean( Number )
Boolean( DynamicValue )
Boolean( SingleColumnTable )`,
  arguments: [
    ["`Text`", "One of these", "\"true\" or \"false\" in any case. Not translated, so \"wahr\" isn't accepted."],
    ["`Number`", "One of these", "0 is false and anything else is true."],
    ["`DynamicValue`", "One of these", "A value from ParseJSON. JSON true, false and null are accepted."],
    ["`SingleColumnTable`", "One of these", "A one-column table of text or numbers. Each value is converted."]
  ],
  returns: "true, false or blank. A one-column table of them when you pass a table.",
  usableIn: "Any formula",
  delegation: "Converting a column with Boolean isn't delegated.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`Boolean("true")        // true
Boolean("FALSE")       // false
Boolean("yes")         // error
Boolean(0)             // false
Boolean(-5)            // true
Boolean(Blank())       // blank
Boolean(["true", "false", ""])    // [true, false, blank]

Boolean(ParseJSON("{""done"": true}").done)     // true
Boolean(ParseJSON("{""done"": null}").done)     // blank
Boolean(ParseJSON("{""done"": ""true""}").done) // error, a JSON string`)
    ),
    section(
      "yes-no",
      "Yes/No text and other words",
      p("Boolean only knows \"true\" and \"false\". For words such as Yes and No, compare instead:"),
      code(`// Text from a form, a CSV or an Excel column
Lower(ThisRecord.Approved) = "yes"

// Several words for true
Lower(Trim(ThisRecord.Approved)) in ["yes", "y", "true", "1"]`),
      p("A SharePoint Yes/No column and a Dataverse Yes/No column already give true or false, so they need no conversion.")
    ),
    section(
      "mistakes",
      "Common mistakes",
      ul(
        "**Converting \"Yes\".** It gives an error. Compare the text instead.",
        "**Expecting a JSON string to work.** `{\"active\": \"true\"}` has a string, not a Boolean. Use `Lower(Text(json.active)) = \"true\"`.",
        "**Converting when Power Apps would do it for you.** `If(\"true\", 1, 0)` already converts the text. Boolean is for when you want the conversion to be explicit."
      )
    )
  ],
  faqs: [
    { question: "How do I convert text to true or false in Power Apps?", answer: "Use Boolean(\"true\") or Boolean(\"false\"), in any case. For other words such as Yes or No, compare the text, for example Lower(x) = \"yes\"." },
    { question: "What does Boolean return for a number?", answer: "0 gives false and every other number, including negative numbers, gives true. Blank gives blank." },
    { question: "Why does Boolean give an error with ParseJSON?", answer: "With JSON, only true, false and null are accepted. If the JSON holds the string \"true\" in quotes, convert it with Text first and compare it." }
  ],
  relatedFunctions: ["value", "text", "parsejson", "if"],
  relatedGuides: ["power-apps-parsejson-dynamic-values"],
  relatedErrors: ["invalid-argument-type-expecting-text-value-power-apps"],
  relatedPatterns: [],
  relatedTools: ["power-fx-formatter"],
  sources: [fxRef("function-boolean", "Boolean function"), powerFxDoc("untyped-object", "Dynamic data type")]
};

export const asTypeIsTypeFunction: FunctionPage = {
  slug: "astype-istype",
  name: "AsType and IsType",
  category: typesCategory,
  title: "AsType and IsType in Power Apps: polymorphic lookups and typed JSON",
  description: "How the Power Fx AsType and IsType functions read Owner, Customer and Regarding lookups that can point at more than one Dataverse table, and how they turn ParseJSON results into typed records.",
  keywords: ["Power Apps AsType", "Power Apps IsType", "polymorphic lookup Power Apps", "Owner lookup Users Teams", "Customer lookup Accounts Contacts", "Regarding lookup Power Apps"],
  published,
  updated: published,
  quickAnswer: "A polymorphic lookup such as Owner (a user or a team) or Customer (an account or a contact) doesn't know which table it points at, so you can't read its fields directly. IsType(ThisItem.Owner, Users) tests which table it is, and AsType(ThisItem.Owner, Users).'Full Name' treats it as that table so you can read the field. Add each table you test for as a data source. The same functions also check and convert ParseJSON results against a type made with Type.",
  syntax: `IsType( RecordReference, TableType )
AsType( RecordReference, TableType )

IsType( DynamicValue, Type )
AsType( DynamicValue, Type )`,
  arguments: [
    ["`RecordReference`", "Required", "A lookup that can point at several tables, such as `Owner`, `Customer` or `Regarding`."],
    ["`TableType`", "Required", "The data source to test for or cast to, such as `Users`, `Teams`, `Accounts` or `Contacts`. It must be added to the app."],
    ["`DynamicValue`", "Required", "A value from ParseJSON or an API."],
    ["`Type`", "Required", "A type name or a type made with [Type](/functions/type-recordof)."]
  ],
  returns: "IsType returns true or false (false for a blank reference). AsType returns the record as that table, or blank for a blank reference, and an error if the record is a different table.",
  usableIn: "Any formula",
  delegation: "You don't need these to filter or save. `Filter(Accounts, Owner = First(Users))` and `Patch(Accounts, rec, { Owner: First(Teams) })` work with the record reference as it is.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`// Show the owner's name, whether a user or a team
If(
    IsType(ThisItem.Owner, Users),
    AsType(ThisItem.Owner, Users).'Full Name',
    AsType(ThisItem.Owner, Teams).'Team Name'
)

// Customer: an account or a contact
If(
    IsBlank(ThisItem.'Company Name'), "--",
    IsType(ThisItem.'Company Name', Accounts),
        "Account: " & AsType(ThisItem.'Company Name', Accounts).'Account Name',
    "Contact: " & AsType(ThisItem.'Company Name', Contacts).'Full Name'
)`)
    ),
    section(
      "json",
      "With ParseJSON",
      p("AsType and IsType also check and convert a Dynamic value against a type you define. This is an alternative to giving ParseJSON a type as its second argument."),
      code(`// In App.Formulas
OrderType := Type({ Id: Number, Customer: Text, Due: Date });

// Check, then convert
With(
    { raw: ParseJSON(txtJson.Text) },
    If(IsType(raw, OrderType), AsType(raw, OrderType).Customer, "Not an order")
)`)
    ),
    section(
      "data-sources",
      "Add the tables you cast to",
      p("The second argument is a data source name, so the table must be in the app. If you only show users as owners, add Users; you don't have to add every table a Regarding lookup could point at. Inside a gallery or form where a field has the same name as a table, use `[@Accounts]` to make clear you mean the data source."),
      p("The [polymorphic lookup Patch pattern](/patterns/dataverse-polymorphic-lookup-patch-power-apps) shows how to set these lookups from a canvas app.")
    ),
    section(
      "mistakes",
      "Common mistakes",
      ul(
        "**Reading `ThisItem.Owner.'Full Name'`.** It doesn't work because the formula can't know the table. Use AsType.",
        "**Casting without testing.** AsType to the wrong table gives an error. Test with IsType first unless the lookup can only be one table in your data.",
        "**Forgetting the data source.** If Teams isn't added to the app, `AsType(x, Teams)` won't be recognised."
      )
    )
  ],
  faqs: [
    { question: "How do I show the Owner name in a Power Apps gallery?", answer: "Owner can be a user or a team. Use If(IsType(ThisItem.Owner, Users), AsType(ThisItem.Owner, Users).'Full Name', AsType(ThisItem.Owner, Teams).'Team Name'), and add Users and Teams as data sources." },
    { question: "Do I need AsType to filter by owner?", answer: "No. You can compare a record reference directly, for example Filter(Accounts, Owner = LookUp(Users, 'Primary Email' = User().Email))." },
    { question: "What does AsType return for a blank lookup?", answer: "Blank, and every field of it is blank. IsType returns false for a blank lookup." }
  ],
  relatedFunctions: ["parsejson", "type-recordof", "lookup", "patch"],
  relatedGuides: ["dataverse-table-relationships-lookups-cascade", "power-apps-choice-lookup-person-columns", "power-apps-parsejson-dynamic-values"],
  relatedErrors: [],
  relatedPatterns: ["dataverse-polymorphic-lookup-patch-power-apps"],
  relatedTools: [],
  sources: [fxRef("function-astype-istype", "AsType and IsType functions"), canvasDoc("working-with-references", "Understand record references and polymorphic lookups")]
};

export const typeFunction: FunctionPage = {
  slug: "type-recordof",
  name: "Type and RecordOf",
  category: typesCategory,
  title: "Type and RecordOf in Power Apps: define your own types",
  description: "How the Power Fx Type and RecordOf functions define record and table types in App.Formulas, and how to use them with user-defined functions, ParseJSON and AsType.",
  keywords: ["Power Apps Type function", "Power Fx RecordOf", "user defined types Power Apps", "ParseJSON with type", "named type App.Formulas"],
  published,
  updated: published,
  quickAnswer: "Type defines a type you can reuse. In App.Formulas, BookType := Type({ Title: Text, Author: Text, Published: Number }) defines a record, and LibraryType := Type([BookType]) a table of them. Use these types for the parameters and results of user-defined functions and as the second argument to ParseJSON, AsType and IsType. RecordOf(LibraryType) gives the record type of a table type, and it only works inside Type.",
  syntax: `Name := Type( TypeSpecification );
Type( RecordOf( TableTypeName ) )`,
  arguments: [
    ["`TypeSpecification`", "Required", "A type name such as `Text`, a record such as `{ Name: Text, Age: Number }`, or a table in square brackets with one record, such as `[{ Name: Text }]`."],
    ["`TableTypeName`", "Required (RecordOf)", "The name of a table type you defined earlier. RecordOf doesn't take a specification."]
  ],
  returns: "A type. It isn't a value you can show in a label: you use it where a type is expected.",
  usableIn: "Only in some places",
  usableInDetail: "Named type definitions in App.Formulas, user-defined function parameters and results, and the type argument of ParseJSON, AsType and IsType",
  delegation: "Not relevant: types describe data and don't query it.",
  sections: [
    section(
      "examples",
      "Examples (App.Formulas)",
      code(`// A record type and a table type
BookType := Type({ Title: Text, Author: Text, Published: Number });
LibraryType := Type([BookType]);

// The same, the other way round
LibraryType2 := Type([{ Title: Text, Author: Text, Published: Number }]);
BookType2 := Type(RecordOf(LibraryType2));

// A user-defined function that takes and returns typed values
PublishedInLeapYear(book: BookType): Boolean =
    Mod(book.Published, 4) = 0 &&
    (Mod(book.Published, 100) <> 0 || Mod(book.Published, 400) = 0);`)
    ),
    section(
      "json",
      "Typed JSON in one step",
      p("Pass the type to ParseJSON and you get an ordinary record or table back, with no Text() or Value() on every field."),
      code(`// Button OnSelect
Set(
    varBook,
    ParseJSON(
        "{""Title"": ""Gulliver's Travels"", ""Author"": ""Jonathan Swift"", ""Published"": 1726}",
        BookType
    )
);

// Then simply
varBook.Author`),
      p("Fields in the type but missing from the JSON come back blank, and fields in the JSON but not in the type are ignored. See [ParseJSON](/functions/parsejson) for the rules.")
    ),
    section(
      "specs",
      "Writing a type specification",
      table(
        ["Value", "Its type"],
        ["`\"Jane\"`", "`Text`"],
        ["`42`", "`Number`"],
        ["`{ Name: \"Jane\", Age: 42 }`", "`{ Name: Text, Age: Number }`"],
        ["`[1, 2, 3]`", "`[Number]`"],
        ["`[{ Id: 1 }, { Id: 2 }]`", "`[{ Id: Number }]`"]
      ),
      p("Tables use square brackets with a single record, not the Table function. The [user-defined functions pattern](/patterns/power-apps-user-defined-functions-reuse-logic) shows types in a working app, and the [named formulas guide](/guides/power-fx-named-formulas-explained) covers App.Formulas.")
    ),
    section(
      "mistakes",
      "Common mistakes",
      ul(
        "**Using Type in a control property.** Type only works in App.Formulas definitions and as a type argument.",
        "**Passing a specification to RecordOf.** RecordOf needs the name of a table type you already defined.",
        "**Using Table() in a type.** Write `[{ Id: Number }]`, not `Table({ Id: Number })`."
      )
    )
  ],
  faqs: [
    { question: "Where do I define a type in Power Apps?", answer: "In the App object's Formulas property, as a named type: MyType := Type({ Name: Text });. You can then use MyType in user-defined functions and in ParseJSON, AsType and IsType." },
    { question: "What does RecordOf do?", answer: "RecordOf takes a table type you defined and gives the type of one of its records. It can only be used inside Type, for example Type(RecordOf(LibraryType))." },
    { question: "Why use a type with ParseJSON?", answer: "Without a type, ParseJSON gives a Dynamic value and you convert each field with Text, Value and so on. With a type, you get a normal typed record or table in one step." }
  ],
  relatedFunctions: ["parsejson", "astype-istype", "json", "with"],
  relatedGuides: ["power-fx-named-formulas-explained", "power-apps-parsejson-dynamic-values"],
  relatedErrors: [],
  relatedPatterns: ["power-apps-user-defined-functions-reuse-logic"],
  relatedTools: ["power-fx-formatter"],
  sources: [fxRef("function-type", "RecordOf and Type functions"), fxRef("function-parsejson", "ParseJSON function")]
};

export const parseJsonFunction: FunctionPage = {
  slug: "parsejson",
  name: "ParseJSON",
  category: typesCategory,
  title: "ParseJSON in Power Apps: read JSON from flows, APIs and text",
  description: "How the Power Fx ParseJSON function reads a JSON string into a Dynamic value or a typed record, how to convert fields, arrays and dates, and how to turn a JSON array into a collection.",
  keywords: ["Power Apps ParseJSON", "Power Apps JSON to collection", "ParseJSON array", "ParseJSON Table ForAll", "Power Apps read JSON from flow", "Dynamic value Power Fx"],
  published,
  updated: published,
  quickAnswer: "ParseJSON(JsonText) reads JSON into a Dynamic value. Convert each field when you use it: Text(ParseJSON(x).name), Value(ParseJSON(x).total). Turn an array into a table with ForAll(ParseJSON(x).items, { id: Value(ThisRecord.id), name: Text(ThisRecord.name) }). To skip the conversions, pass a type as the second argument: ParseJSON(x, Type([{ id: Number, name: Text }])). Missing fields and JSON null give blank.",
  syntax: `ParseJSON( JSONString [, Type ] )`,
  arguments: [
    ["`JSONString`", "Required", "Valid JSON as text."],
    ["`Type`", "Optional", "A type made with [Type](/functions/type-recordof). With it you get a typed value, without it a Dynamic value."]
  ],
  returns: "A Dynamic value, or a typed record, table or value when you pass a type. An error if the text isn't valid JSON.",
  usableIn: "Any formula",
  delegation: "Not relevant: ParseJSON works on text already in the app.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`// varJson = {"customer": {"name": "Contoso"}, "total": 125.5, "paid": true, "due": "2026-12-31"}
Text(ParseJSON(varJson).customer.name)     // "Contoso"
Value(ParseJSON(varJson).total)            // 125.5
Boolean(ParseJSON(varJson).paid)           // true
DateValue(ParseJSON(varJson).due)          // 31 December 2026

// A field name that isn't a valid identifier
Text(ParseJSON(varJson).'line-items')

// Missing fields and null are blank
IsBlank(Text(ParseJSON(varJson).nothingHere))   // true`)
    ),
    section(
      "arrays",
      "Arrays to collections",
      code(`// varJson = {"items": [{"id": 1, "name": "One"}, {"id": 2, "name": "Two"}]}
ClearCollect(
    colItems,
    ForAll(
        ParseJSON(varJson).items,
        { id: Value(ThisRecord.id), name: Text(ThisRecord.name) }
    )
);

// An array of plain values: [1, 2, 3]
ForAll(ParseJSON("[1, 2, 3]"), Value(ThisRecord))

// Or with a type, in one step
// App.Formulas: OrderType := Type({ items: [{ id: Number, name: Text }] });
ClearCollect(colItems, ParseJSON(varJson, OrderType).items)`),
      p("Table(ParseJSON(x).items) also works but gives a one-column table whose `Value` holds each Dynamic record, so you read `ThisRecord.Value.name`. ForAll directly on the array is shorter.")
    ),
    section(
      "flows",
      "JSON from a flow",
      p("A flow that returns a JSON string through Respond to a Power App gives Power Apps text. Parse it once into a variable or collection, not in every label."),
      code(`Set(varResult, ParseJSON(GetOrders.Run(txtCustomer.Text).result));
ClearCollect(
    colOrders,
    ForAll(varResult.orders, { Number: Text(ThisRecord.number), Total: Value(ThisRecord.total) })
)`),
      p("The [ParseJSON guide](/guides/power-apps-parsejson-dynamic-values) and the [JSON from a flow pattern](/patterns/parse-json-sharepoint-power-apps-collection) go further.")
    ),
    section(
      "conversion",
      "Converting each type",
      table(
        ["JSON holds", "Convert with"],
        ["Text", "`Text(x)`"],
        ["Number", "`Value(x)`, `Decimal(x)` or `Float(x)`"],
        ["true / false", "`Boolean(x)`"],
        ["ISO date such as \"2026-05-10\"", "`DateValue(x)` or `DateTimeValue(x)`"],
        ["Other date text such as \"May 5, 2026\"", "`DateValue(Text(x))`"],
        ["GUID", "`GUID(x)`"],
        ["Colour such as \"#102030\"", "`ColorValue(x)`"],
        ["A choice value", "Switch on the text or number, as there's no direct conversion"]
      )
    ),
    section(
      "mistakes",
      "Common mistakes",
      ul(
        "**Using a field without converting it.** A Dynamic value has no type, so comparisons and labels can behave oddly. Wrap it in Text, Value, Boolean or DateValue.",
        "**Parsing in every control.** Parse once into a variable or collection and read from that.",
        "**Writing JSON quotes in a formula.** Inside a Power Fx string, a double quote is written twice: `\"{\"\"a\"\": 1}\"`.",
        "**Converting a JSON string \"true\" with Boolean.** It gives an error. Only JSON true and false are accepted."
      )
    )
  ],
  faqs: [
    { question: "How do I convert JSON to a collection in Power Apps?", answer: "Use ClearCollect with ForAll over the array: ClearCollect(col, ForAll(ParseJSON(json).items, { id: Value(ThisRecord.id), name: Text(ThisRecord.name) }))." },
    { question: "Why does ParseJSON give a Dynamic value?", answer: "JSON has no fixed shape, so Power Apps doesn't know the types. Convert each field when you use it, or pass a type as the second argument to get typed values." },
    { question: "What happens to missing fields in ParseJSON?", answer: "Reading a field that isn't there, or that is null, gives blank. With a type, fields in the type but not in the JSON are blank and extra JSON fields are ignored." }
  ],
  relatedFunctions: ["json", "type-recordof", "astype-istype", "columnnames-column", "forall", "boolean"],
  relatedGuides: ["power-apps-parsejson-dynamic-values", "power-automate-parse-json-guide"],
  relatedErrors: [],
  relatedPatterns: ["parse-json-sharepoint-power-apps-collection", "power-automate-parse-json-from-power-apps", "save-gallery-rows-json-multiline-text"],
  relatedTools: [],
  sources: [fxRef("function-parsejson", "ParseJSON function"), powerFxDoc("untyped-object", "Dynamic data type")]
};

export const jsonFunction: FunctionPage = {
  slug: "json",
  name: "JSON",
  category: typesCategory,
  title: "JSON function in Power Apps: turn a collection into JSON text",
  description: "How the Power Fx JSON function turns a record, table or collection into JSON text for a flow, API or text column, which JSONFormat options to use, and how dates, choices and images are written.",
  keywords: ["Power Apps JSON function", "Power Apps collection to JSON", "send collection to Power Automate", "JSONFormat IndentFour", "JSONFormat IncludeBinaryData", "FlattenValueTables"],
  published,
  updated: published,
  quickAnswer: "JSON(colOrders) turns a collection, table, record or value into JSON text, ready to send to a flow or save in a text column. It only works in behaviour formulas, so put it in a variable: Set(varJson, JSON(colOrders)). Add JSONFormat.IndentFour to make it readable, JSONFormat.IgnoreBinaryData to skip images, JSONFormat.IgnoreUnsupportedTypes to skip lookups, and JSONFormat.FlattenValueTables to write [1,2,3] as a plain array.",
  syntax: `JSON( DataStructure [, Format ] )`,
  arguments: [
    ["`DataStructure`", "Required", "A table, record or value, nested as deep as you like."],
    ["`Format`", "Optional", "One or more `JSONFormat` values joined with `&`. The default is `JSONFormat.Compact`."]
  ],
  returns: "Text holding the JSON.",
  usableIn: "Behaviour formulas only",
  delegation: "Not relevant: JSON works on data already in the app. Collect the rows first if they come from a data source.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`// Send a collection to a flow
Set(varJson, JSON(colCart, JSONFormat.IgnoreBinaryData));
SubmitOrder.Run(varJson)

// Readable output to check in a label
Set(varDebug, JSON(colCart, JSONFormat.IndentFour))

// Only the columns you need
Set(varJson, JSON(ShowColumns(colCart, ProductId, Qty)))

// Value tables
JSON([1, 2, 3])                                   // [{"Value":1},{"Value":2},{"Value":3}]
JSON([1, 2, 3], JSONFormat.FlattenValueTables)    // [1,2,3]`)
    ),
    section(
      "formats",
      "JSONFormat options",
      table(
        ["Option", "What it does"],
        ["`Compact`", "The default. No spaces or new lines."],
        ["`IndentFour`", "A new line for each field and four spaces per level."],
        ["`FlattenValueTables`", "Writes a one-column table whose column is Value as a plain array."],
        ["`IncludeBinaryData`", "Includes images and media as base64 data URIs. Can make the result very large."],
        ["`IgnoreBinaryData`", "Leaves image and media columns out."],
        ["`IgnoreUnsupportedTypes`", "Leaves out columns JSON can't write instead of giving an error."]
      ),
      p("Without IncludeBinaryData or IgnoreBinaryData, JSON gives an error if it meets an image. Combine options with &: `JSON(col, JSONFormat.IndentFour & JSONFormat.IgnoreBinaryData)`.")
    ),
    section(
      "types",
      "How values are written",
      table(
        ["Power Apps type", "JSON"],
        ["Date", "`\"2026-03-31\"`"],
        ["Date and time", "`\"2026-03-31T22:32:06.822Z\"`, in UTC"],
        ["Time", "`\"23:12:49.000\"`"],
        ["Choice (option set)", "The number behind it, such as `1001`, not the label"],
        ["Yes/No (two options)", "`true` or `false`"],
        ["GUID", "Lower-case text with hyphens"],
        ["Colour", "`\"#102030ff\"`, with the alpha channel"]
      ),
      p("Columns with both a display name and a logical name are written with the logical name. Lookups and related tables aren't supported: drop them or add IgnoreUnsupportedTypes.")
    ),
    section(
      "mistakes",
      "Common mistakes",
      ul(
        "**Using JSON in a label's Text.** It's a behaviour function. Set a variable in OnSelect and show the variable.",
        "**Sending choice labels.** Choices are written as their number. Add a text column with AddColumns first if the receiver needs the label.",
        "**Sending a whole Dataverse table.** Lookups give an error. Use ShowColumns to pick the columns, or IgnoreUnsupportedTypes.",
        "**Forgetting the time zone.** Date and time values are written in UTC. Convert them in the flow if it needs local time."
      )
    )
  ],
  faqs: [
    { question: "How do I send a collection to Power Automate?", answer: "Turn it into text with JSON in a behaviour formula, Set(varJson, JSON(colItems)), pass varJson to the flow as a text input, and use Parse JSON in the flow to read it." },
    { question: "Why can't I use JSON in a label?", answer: "JSON can use a lot of memory, so it only works in behaviour formulas such as OnSelect. Save the result in a variable and show the variable." },
    { question: "How do I include images in JSON?", answer: "Add JSONFormat.IncludeBinaryData. Images are written as base64 data URIs, which can be very large, so only include them when you need them." }
  ],
  relatedFunctions: ["parsejson", "showcolumns", "set", "collect"],
  relatedGuides: ["power-automate-parse-json-guide", "power-apps-parsejson-dynamic-values"],
  relatedErrors: ["behavior-function-in-a-non-behavior-property"],
  relatedPatterns: ["power-automate-parse-json-from-power-apps", "save-gallery-rows-json-multiline-text"],
  relatedTools: [],
  sources: [fxRef("function-json", "JSON function")]
};

export const columnNamesFunction: FunctionPage = {
  slug: "columnnames-column",
  name: "ColumnNames and Column",
  category: typesCategory,
  title: "ColumnNames and Column in Power Apps: read JSON with unknown fields",
  description: "How the Power Fx ColumnNames and Column functions list the field names of a ParseJSON record and read a field by a name held in text, for JSON whose shape you don't know in advance.",
  keywords: ["Power Apps ColumnNames", "Power Apps Column function", "ParseJSON dynamic field name", "loop JSON keys Power Apps", "Power Fx read field by name"],
  published,
  updated: published,
  quickAnswer: "ColumnNames(ParseJSON(x)) gives a one-column table of the field names in a JSON object, and Column(ParseJSON(x), \"population\") reads a field whose name is in text. Together they let you loop over JSON whose fields you don't know in advance. Both only work on a Dynamic record: an array, number or text gives an error. A missing field or JSON null gives blank.",
  syntax: `ColumnNames( DynamicRecord )
Column( DynamicRecord, ColumnName )`,
  arguments: [
    ["`DynamicRecord`", "Required", "A Dynamic value that is a JSON object, usually from ParseJSON."],
    ["`ColumnName`", "Required (Column)", "The field name, as text."]
  ],
  returns: "ColumnNames returns a one-column table with a `Value` column. Column returns a Dynamic value to convert with Text, Value and so on.",
  usableIn: "Any formula",
  delegation: "Not relevant: these read JSON already in the app.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`// varJson = {"name": "Seattle", "population": 737000}
ColumnNames(ParseJSON(varJson))                     // ["name", "population"]
Value(Column(ParseJSON(varJson), "population"))     // 737000

// Every field as "key: value"
With(
    { obj: ParseJSON(varJson) },
    Concat(ColumnNames(obj), $"{Value}: {Column(obj, Value)}", ", ")
)                                                   // "name: Seattle, population: 737000"`)
    ),
    section(
      "key-value",
      "Turning an object into rows",
      p("APIs sometimes return an object whose keys are data, such as dates or IDs. Turn it into a table you can show in a gallery:"),
      code(`// varRates = {"USD": 1, "EUR": 0.92, "GBP": 0.79}
ClearCollect(
    colRates,
    With(
        { obj: ParseJSON(varRates) },
        ForAll(ColumnNames(obj), { Currency: Value, Rate: Value(Column(obj, Value)) })
    )
)`),
      note("Inside ForAll over ColumnNames, `Value` is the field name. The `Value(...)` function call converts the Dynamic value to a number. Power Fx tells them apart because one is called with brackets.")
    ),
    section(
      "mistakes",
      "Common mistakes",
      ul(
        "**Passing an array.** `ColumnNames(ParseJSON(\"[1,2]\"))` gives an error. Loop over the array with ForAll first.",
        "**Forgetting to convert.** Column gives a Dynamic value. Wrap it in Text, Value or Boolean before showing or comparing it.",
        "**Using them on normal records.** ColumnNames and Column only work on Dynamic values, not on records from a data source or collection."
      )
    )
  ],
  faqs: [
    { question: "How do I get the keys of a JSON object in Power Apps?", answer: "Use ColumnNames(ParseJSON(json)). It returns a one-column table, with each field name in the Value column." },
    { question: "How do I read a JSON field whose name is in a variable?", answer: "Use Column(ParseJSON(json), varFieldName), then convert the result with Text, Value or another function." },
    { question: "Do ColumnNames and Column work on collections?", answer: "No. They only work on Dynamic values, such as the result of ParseJSON." }
  ],
  relatedFunctions: ["parsejson", "forall", "with", "concat"],
  relatedGuides: ["power-apps-parsejson-dynamic-values"],
  relatedErrors: [],
  relatedPatterns: [],
  relatedTools: [],
  sources: [fxRef("function-columnnames-column", "ColumnNames and Column functions"), powerFxDoc("untyped-object", "Dynamic data type")]
};

export const guidFunction: FunctionPage = {
  slug: "guid",
  name: "GUID",
  category: typesCategory,
  title: "GUID function in Power Apps: make IDs and look up Dataverse rows",
  description: "How the Power Fx GUID function creates a new unique ID, converts text to a GUID for Dataverse and SQL Server lookups, and why a GUID in a label doesn't change until the app reopens.",
  keywords: ["Power Apps GUID", "Power Apps generate unique ID", "Power Apps GUID to text", "Dataverse lookup by GUID", "LookUp GUID Power Apps"],
  published,
  updated: published,
  quickAnswer: "GUID() makes a new random ID such as 0f8fad5b-d9cb-469f-a165-70867728950e. GUID(\"0f8fad5b-...\") turns text into a GUID value so you can compare it with a Dataverse or SQL Server ID column, for example LookUp(Accounts, Account = GUID(Param(\"id\"))). The text needs 32 hex digits, with or without hyphens. A GUID turns back into lower-case text with hyphens wherever text is expected.",
  syntax: `GUID()
GUID( GUIDString )
GUID( DynamicValue )`,
  arguments: [
    ["`GUIDString`", "Optional", "32 hexadecimal digits, with hyphens in the usual places or none. Upper or lower case. Leave it out to make a new GUID."],
    ["`DynamicValue`", "Optional", "A JSON string from ParseJSON holding a GUID."]
  ],
  returns: "A GUID value.",
  usableIn: "Any formula",
  delegation: "Comparing a Dataverse unique identifier column with `GUID(...)` in Filter or LookUp is delegated. Build the GUID outside the column, not by converting the column to text.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`// A new ID
Set(varNewId, GUID())

// A deep link: open the app at a record
LookUp(Accounts, Account = GUID(Param("accountid")))

// Text to GUID, without hyphens
GUID("0f8fad5bd9cb469fa16570867728950e")

// GUID to text
Text(ThisItem.Account)          // "0f8fad5b-d9cb-469f-a165-70867728950e"

// Five new IDs
ClearCollect(colIds, ForAll(Sequence(5), GUID()))`)
    ),
    section(
      "volatile",
      "Why the GUID doesn't change",
      p("GUID() with no argument gives a different value each time it is worked out, but a property formula is only worked out again when something it uses changes. A label with `GUID()` as its Text keeps the same value until the app reopens. In a behaviour formula such as OnSelect, a new GUID is made every time the button is pressed."),
      p("So make IDs in behaviour formulas: `Patch(Orders, Defaults(Orders), { OrderKey: GUID() })`.")
    ),
    section(
      "dataverse",
      "Dataverse and SharePoint",
      p("Every Dataverse row has a GUID primary key, which Power Apps shows as a column named after the table, such as `Account` on Accounts. You don't need to set it when you create a row: Dataverse does. SharePoint list items use a whole-number ID instead, so GUID is only useful there for your own text columns."),
      p("If a GUID from a flow or URL won't match, check that you compare GUID with GUID: `Account = GUID(varText)`, not `Text(Account) = varText`, which isn't delegated.")
    ),
    section(
      "mistakes",
      "Common mistakes",
      ul(
        "**Expecting GUID() in a label to change.** It only changes when the formula is worked out again. Make IDs in OnSelect.",
        "**Passing text with braces.** `{0f8fad5b-...}` isn't accepted. Remove the braces with Substitute first.",
        "**Comparing text with a GUID column.** Convert the text with GUID so the types match and the query delegates."
      )
    )
  ],
  faqs: [
    { question: "How do I generate a unique ID in Power Apps?", answer: "Call GUID() in a behaviour formula, for example Set(varId, GUID()) or inside Patch. It makes a random version 4 GUID." },
    { question: "How do I look up a Dataverse row by its ID?", answer: "Convert the text to a GUID and compare it with the table's ID column: LookUp(Accounts, Account = GUID(varAccountId))." },
    { question: "How do I convert a GUID to text?", answer: "Use it where text is expected, or wrap it in Text. It becomes lower-case hexadecimal with hyphens." }
  ],
  relatedFunctions: ["lookup", "patch", "sequence", "text"],
  relatedGuides: ["power-apps-delegation-dataverse"],
  relatedErrors: ["cannot-convert-the-literal-to-the-expected-type-edm-guid-dataverse"],
  relatedPatterns: [],
  relatedTools: [],
  sources: [fxRef("function-guid", "GUID function"), delegationDoc]
};

export const logicTypeFunctions: FunctionPage[] = [
  andOrNotFunction,
  operatorsPage,
  errorFunction,
  booleanFunction,
  asTypeIsTypeFunction,
  typeFunction,
  parseJsonFunction,
  jsonFunction,
  columnNamesFunction,
  guidFunction
];
