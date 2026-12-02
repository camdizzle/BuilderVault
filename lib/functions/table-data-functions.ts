import { canvasDoc, code, learnDoc, note, p, section, table, ul } from "../guides/types";
import { fxRef, type FunctionPage } from "./types";

// Checked on 2026-12-02 against Microsoft's Power Fx reference pages for Table, Sequence, Summarize, Choices,
// Update/UpdateIf, Defaults, Relate/Unrelate, SaveData/LoadData/ClearData, Revert, Validate, Errors, DataSourceInfo,
// RecordInfo, Concurrent, Trace and Assert (including their "applies to" tables), and the canvas app delegation overview.

const published = "2026-12-02";
const delegationDoc = canvasDoc("delegation-overview", "Understand delegation in a canvas app");
const shape = "Shape and summarise tables" as const;
const save = "Save and remove data" as const;
const perf = "Performance and testing" as const;

export const tableFunction: FunctionPage = {
  slug: "table",
  name: "Table",
  category: shape,
  title: "Table function in Power Apps: build a table in a formula",
  description: "How the Power Fx Table function builds a temporary table from records, how the [ ] shorthand makes a one-column Value table, and how to use both for dropdown items, test data and combining tables.",
  keywords: ["Power Apps Table function", "Power Apps create table in formula", "Power Apps dropdown items list", "Power Apps square brackets table", "Power Fx Value column"],
  published,
  updated: published,
  quickAnswer: "Table({ Name: \"Red\" }, { Name: \"Green\" }) builds a temporary table from records. Its columns are all the columns of all the records, with blanks where a record has no value. [\"Red\", \"Green\", \"Blue\"] is shorthand for a one-column table whose column is called Value. Table can also join tables and records into one. Nothing is saved: to keep the table, put it in a collection with ClearCollect or a named formula.",
  syntax: `Table( RecordOrTable1 [, RecordOrTable2, ... ] )
[ Value1, Value2, ... ]
Table( DynamicValue )`,
  arguments: [
    ["`RecordOrTable1`, ...", "Required", "Records, or tables whose records are added as if listed one by one."],
    ["`DynamicValue`", "Required", "A JSON array from ParseJSON. The result is a one-column table of Dynamic values."]
  ],
  returns: "A table.",
  usableIn: "Any formula",
  delegation: "Not relevant: the table lives in the app. Don't build very large tables this way.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`// Dropdown Items with a label and a value
Table(
    { Label: "High", Value: 1 },
    { Label: "Medium", Value: 2 },
    { Label: "Low", Value: 3 }
)

// A one-column table: the column is Value
["Open", "In progress", "Closed"]

// Records don't need the same columns
Table({ Item: "Violin", Owner: "Fabrikam" }, { Item: "Cello" })   // Owner is blank for Cello

// Join records and tables
Table({ Value: "XS" }, ["S", "M", "L"], { Value: "XL" })`)
    ),
    section(
      "named",
      "Keep a fixed list in a named formula",
      p("A list used on several screens belongs in App.Formulas, where it's worked out once and never goes stale:"),
      code(`// App.Formulas
Priorities = Table(
    { Label: "High", Colour: Color.Red },
    { Label: "Medium", Colour: Color.Orange },
    { Label: "Low", Colour: Color.Green }
);

// Anywhere
LookUp(Priorities, Label = ThisItem.Priority).Colour`),
      p("The [named formulas guide](/guides/power-fx-named-formulas-explained) explains when that beats a collection set in OnStart.")
    ),
    section(
      "mistakes",
      "Common mistakes",
      ul(
        "**Expecting Table to save data.** It returns a value. Use ClearCollect to keep it in a collection, or Patch to write to a data source.",
        "**Reading the wrong column.** In `[\"A\", \"B\"]` the column is `Value`, so a dropdown shows `ThisItem.Value`.",
        "**Mixing types in a column.** Every record's value in one column must be the same type, or the formula gives an error."
      )
    )
  ],
  faqs: [
    { question: "How do I make a list of values for a dropdown?", answer: "Use [\"One\", \"Two\", \"Three\"] for a one-column table, or Table({ Label: ..., Value: ... }, ...) when you need more than one column." },
    { question: "What is the Value column?", answer: "When you make a table with square brackets, or from a function such as Sequence or Split, its only column is named Value." },
    { question: "Is Table the same as a collection?", answer: "No. Table returns a temporary table that is worked out from the formula. A collection is stored in the app and can be changed with Collect, Patch and Remove." }
  ],
  relatedFunctions: ["collect", "sequence", "addcolumns", "showcolumns", "split"],
  relatedGuides: ["power-fx-named-formulas-explained"],
  relatedErrors: [],
  relatedPatterns: [],
  relatedTools: ["power-fx-formatter"],
  sources: [fxRef("function-table", "Table function"), canvasDoc("working-with-tables", "Understand tables and records in canvas apps")]
};

export const sequenceFunction: FunctionPage = {
  slug: "sequence",
  name: "Sequence",
  category: shape,
  title: "Sequence function in Power Apps: loop a set number of times",
  description: "How the Power Fx Sequence function makes a table of numbers such as 1 to 10, and how to use it with ForAll to repeat an action, list dates, build a calendar grid or make test data.",
  keywords: ["Power Apps Sequence", "Power Apps loop n times", "Power Apps for loop", "Power Apps list of dates", "Sequence ForAll Power Apps"],
  published,
  updated: published,
  quickAnswer: "Sequence(10) gives a one-column table of 1 to 10 in a column called Value. Sequence(5, 0) starts at 0, and Sequence(4, 10, -2) counts down 10, 8, 6, 4. With ForAll it's the Power Apps way to loop a set number of times: ForAll(Sequence(7), DateAdd(Today(), Value - 1, TimeUnit.Days)) lists the next seven days. The count can be 0 to 50,000.",
  syntax: `Sequence( Records [, Start [, Step ] ] )`,
  arguments: [
    ["`Records`", "Required", "How many numbers, from 0 to 50,000. Decimals are rounded down."],
    ["`Start`", "Optional", "The first number. 1 if you leave it out."],
    ["`Step`", "Optional", "How much to add each time. Can be negative or a decimal. 1 if you leave it out."]
  ],
  returns: "A one-column table of numbers in a column called `Value`.",
  usableIn: "Any formula",
  delegation: "Not relevant: the table is made in the app.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`Sequence(4)              // 1, 2, 3, 4
Sequence(4, 24)          // 24, 25, 26, 27
Sequence(4, 4, -1)       // 4, 3, 2, 1
Sequence(4, 0, 0.5)      // 0, 0.5, 1, 1.5
Sequence(0)              // an empty table

// The next 14 days
ForAll(Sequence(14, 0), DateAdd(Today(), Value, TimeUnit.Days))

// "1 2 3 4 5"
Concat(Sequence(5), Text(Value), " ")`)
    ),
    section(
      "loops",
      "Repeating an action",
      code(`// Add 10 blank order lines to a collection
ForAll(Sequence(10), Collect(colLines, { LineNo: Value, Qty: 0 }))

// Make 5 new IDs
ClearCollect(colIds, ForAll(Sequence(5), GUID()))

// Hours for a time picker
ForAll(Sequence(24, 0), Text(Value, "00") & ":00")`),
      p("The [Sequence pattern](/patterns/sequence-function-generate-rows-power-apps) has more ready-made uses.")
    ),
    section(
      "calendar",
      "A month grid",
      p("A calendar gallery needs 42 cells (six weeks) starting on the Sunday before the 1st:"),
      code(`// gallery Items, with varMonth set to any date in the month
With(
    { first: Date(Year(varMonth), Month(varMonth), 1) },
    ForAll(
        Sequence(42, 0),
        DateAdd(first, Value - (Weekday(first) - 1), TimeUnit.Days)
    )
)`),
      p("Set the gallery's WrapCount to 7. Dim cells whose `Month(ThisItem.Value)` isn't the current month.")
    ),
    section(
      "mistakes",
      "Common mistakes",
      ul(
        "**Asking for more than 50,000.** The count must be 0 to 50,000.",
        "**Forgetting the column is Value.** Inside ForAll over Sequence, the current number is `Value` (or `ThisRecord.Value`).",
        "**Nesting without names.** For two loops, name each with As: `ForAll(Sequence(8) As Row, ForAll(Sequence(8) As Col, ...))`."
      )
    )
  ],
  faqs: [
    { question: "How do I loop a number of times in Power Apps?", answer: "Use ForAll over Sequence: ForAll(Sequence(5), Collect(col, { n: Value })) runs five times, with Value from 1 to 5." },
    { question: "What is the maximum for Sequence?", answer: "50,000 records. Sequence(0) gives an empty table." },
    { question: "Can Sequence count down?", answer: "Yes. Give a negative step: Sequence(5, 10, -1) gives 10, 9, 8, 7, 6." }
  ],
  relatedFunctions: ["forall", "table", "dateadd-datediff", "concat", "operators"],
  relatedGuides: [],
  relatedErrors: [],
  relatedPatterns: ["sequence-function-generate-rows-power-apps"],
  relatedTools: ["power-fx-formatter"],
  sources: [fxRef("function-sequence", "Sequence function")]
};

export const summarizeFunction: FunctionPage = {
  slug: "summarize",
  name: "Summarize",
  category: shape,
  title: "Summarize in Power Apps: group and total in one step",
  description: "How the Power Fx Summarize function groups a table by one or more columns and adds totals, averages, counts and lists for each group with ThisGroup, and how it compares with GroupBy and AddColumns.",
  keywords: ["Power Apps Summarize", "Power Apps group by sum", "ThisGroup Power Fx", "Power Apps total by category", "Summarize vs GroupBy"],
  published,
  updated: published,
  quickAnswer: "Summarize(Sales, Region, Sum(ThisGroup, Amount) As Total) gives one row per region with its total. List one or more columns to group by, then any number of summary formulas, each using ThisGroup (the rows in that group) and each named with As. It does in one step what used to take GroupBy then AddColumns, and simple aggregates such as Sum, Average, Min, Max, CountRows and Concat have a good chance of being delegated.",
  syntax: `Summarize( Table, GroupColumn1 [, GroupColumn2, ... ] [, Formula1 As Name1, ... ] )`,
  arguments: [
    ["`Table`", "Required", "The table to summarise."],
    ["`GroupColumn1`, ...", "At least one", "Columns to group by. They become columns of the result."],
    ["`Formula As Name`", "Optional", "A formula over `ThisGroup`, the rows in the current group, and the name of the column it makes."]
  ],
  returns: "A new table with one row per group.",
  usableIn: "Any formula",
  delegation: "Depends on the data source and the formulas. Simple Sum, Average, Max, Min, CountRows and Concat have a good chance of being delegated, and Power Apps shows a warning for any part that isn't.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`// Population and city list by country
Summarize(
    CityPopulations,
    Country,
    Sum(ThisGroup, Population) As 'Total Population',
    Concat(ThisGroup, City, ", ") As Cities
)

// Average price by supplier and fruit
Summarize(Inventory, Supplier, Fruit, Average(ThisGroup, Price) As 'Average Price')

// Count of tasks by status, for a chart
Summarize(Tasks, Status, CountRows(ThisGroup) As Count)`)
    ),
    section(
      "groupby",
      "Summarize or GroupBy?",
      table(
        ["", "Summarize", "GroupBy"],
        ["Result", "One row per group with your summary columns", "One row per group with a nested table of its rows"],
        ["Totals", "In the same call", "Add them after with AddColumns"],
        ["Keeps the rows", "Only through your formulas", "Yes, in the nested table"]
      ),
      p("Use Summarize for totals and counts. Use [GroupBy](/functions/groupby) when you need each group's rows, for example for a nested gallery.")
    ),
    section(
      "mistakes",
      "Common mistakes",
      ul(
        "**Leaving out As.** Every summary formula needs a name.",
        "**Using ThisRecord.** Inside a summary formula, the group's rows are `ThisGroup`.",
        "**Expecting the original columns.** Only the group columns and your named formulas are in the result."
      )
    )
  ],
  faqs: [
    { question: "How do I sum by group in Power Apps?", answer: "Use Summarize(Table, GroupColumn, Sum(ThisGroup, AmountColumn) As Total). It returns one row per group with a Total column." },
    { question: "What is ThisGroup?", answer: "Inside Summarize, ThisGroup is a table of the rows in the current group, with all the original columns. Use it in Sum, CountRows, Concat and other aggregates." },
    { question: "Can Summarize group by more than one column?", answer: "Yes. List each group column after the table, then the summary formulas." }
  ],
  relatedFunctions: ["groupby", "sum", "countrows", "addcolumns", "concat"],
  relatedGuides: ["power-apps-delegation-warning-explained"],
  relatedErrors: ["delegation-warning-might-not-work-correctly-on-large-data-sets"],
  relatedPatterns: [],
  relatedTools: ["power-fx-formatter"],
  sources: [fxRef("function-summarize", "Summarize function"), delegationDoc]
};

export const choicesFunction: FunctionPage = {
  slug: "choices",
  name: "Choices",
  category: shape,
  title: "Choices function in Power Apps: fill a combo box from a lookup or choice column",
  description: "How the Power Fx Choices function lists the possible values of a SharePoint or Dataverse lookup or choice column for a combo box or dropdown, how to filter and sort the list, and when to use the table itself instead.",
  keywords: ["Power Apps Choices", "Choices lookup column", "Power Apps combo box choices", "Choices SharePoint choice column", "Choices not delegable"],
  published,
  updated: published,
  quickAnswer: "Choices(Orders.Customer) lists every record the lookup column can point at, with all its columns, so a combo box can offer them without adding the other table. It also lists the options of a choice column, such as Choices(Issues.Status). Refer to the column through the data source, not through a gallery, variable or control. Choices isn't delegated: for a lookup to a big table, use the table itself.",
  syntax: `Choices( DataSource.Column [, TextFilter ] )`,
  arguments: [
    ["`DataSource.Column`", "Required", "A lookup or choice column, referenced through its data source, without quotes."],
    ["`TextFilter`", "Optional", "Only returns choices that start with this text. Empty text returns them all."]
  ],
  returns: "A table of the possible values. For a lookup, the records of the related table with all their columns.",
  usableIn: "Any formula",
  delegation: "Not delegated. A lookup to a table with more rows than the data row limit gives only the first ones. Add the related table and use `Filter` or `Search` on it instead.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`// Combo box Items in a form card: a Dataverse lookup
Choices(Accounts.'Primary Contact')

// A SharePoint choice column
Choices([@Issues].Status)

// Sorted, and filtered by what the user types
Sort(Choices(Accounts.'Primary Contact', cmbContact.SearchText), 'Full Name')`)
    ),
    section(
      "forms",
      "In form cards",
      p("When you add a lookup or choice field to an edit form, Power Apps sets the card's combo box Items to a Choices formula for you. The `[@Issues]` with @ makes sure it means the data source and not a field of the same name inside the form."),
      p("The [choice, lookup and person columns guide](/guides/power-apps-choice-lookup-person-columns) shows how to save the selection back with Patch, and the [Dataverse choices pattern](/patterns/dataverse-choices-combo-box-canvas-app) shows a full combo box.")
    ),
    section(
      "large",
      "Large lookup tables",
      p("Because Choices isn't delegated, a lookup to thousands of contacts shows only the first rows. Add the related table to the app and search it directly:"),
      code(`// combo box Items: delegated on Dataverse
Search(Contacts, cmbContact.SearchText, 'Full Name')`)
    ),
    section(
      "mistakes",
      "Common mistakes",
      ul(
        "**Going through a gallery or variable.** A column reached through `galOrders.Selected` doesn't work. Always write `DataSource.Column`, such as `Orders.Customer`.",
        "**Putting the column name in quotes.** Write the column as you would in a formula: `Choices(Accounts.'Primary Contact')`.",
        "**Expecting all rows from a big table.** Choices isn't delegated. Use the table itself."
      )
    )
  ],
  faqs: [
    { question: "What does Choices do in Power Apps?", answer: "It returns the possible values of a lookup or choice column, so a combo box or dropdown can offer them. For a lookup, you get the related table's records without adding that table to the app." },
    { question: "Is Choices delegable?", answer: "No. For a lookup to a large table, add the related table as a data source and use Filter or Search on it." },
    { question: "Which data sources does Choices work with?", answer: "Lookup columns work with SharePoint and Dataverse. Choice columns in both also work with Choices." }
  ],
  relatedFunctions: ["filter", "search", "sort", "patch", "astype-istype"],
  relatedGuides: ["power-apps-choice-lookup-person-columns", "power-apps-delegation-dataverse"],
  relatedErrors: ["delegation-warning-might-not-work-correctly-on-large-data-sets"],
  relatedPatterns: ["dataverse-choices-combo-box-canvas-app"],
  relatedTools: [],
  sources: [fxRef("function-choices", "Choices function"), delegationDoc]
};

export const updateFunction: FunctionPage = {
  slug: "update-updateif",
  name: "Update and UpdateIf",
  category: save,
  title: "Update and UpdateIf in Power Apps: change records in bulk",
  description: "How the Power Fx UpdateIf function changes every record that matches a condition, how Update replaces a whole record, the 500/2,000 record limit, and when Patch or ForAll is the better choice.",
  keywords: ["Power Apps UpdateIf", "Power Apps Update function", "Power Apps update multiple records", "UpdateIf delegation", "Update vs Patch"],
  published,
  updated: published,
  quickAnswer: "UpdateIf(Tasks, Status = \"Late\", { Flag: true }) changes the columns you name in every record that matches, and leaves the other columns alone. The change record can use the record's own values: { Qty: Qty + 10 }. Update(Source, OldRecord, NewRecord) replaces a whole record, and any column you leave out becomes blank. Neither is delegated: UpdateIf only sees up to 500 records by default, or 2,000 at most.",
  syntax: `UpdateIf( DataSource, Condition1, ChangeRecord1 [, Condition2, ChangeRecord2, ... ] )
Update( DataSource, OldRecord, NewRecord [, RemoveFlags.All ] )`,
  arguments: [
    ["`DataSource`", "Required", "The data source or collection to change."],
    ["`Condition1`, ...", "Required (UpdateIf)", "Tests that can use the data source's columns. A record gets the change record of the first condition it matches."],
    ["`ChangeRecord1`, ...", "Required (UpdateIf)", "The columns to set. Written inline, it can read the record's current values."],
    ["`OldRecord`", "Required (Update)", "The record to replace."],
    ["`NewRecord`", "Required (Update)", "The whole new record. Columns you leave out become blank."],
    ["`RemoveFlags.All`", "Optional (Update)", "In a collection with duplicate records, replace every copy, not just one."]
  ],
  returns: "The changed data source as a table.",
  usableIn: "Behaviour formulas only",
  delegation: "Not delegated. UpdateIf works through the records it can bring into the app, up to the data row limit (500 by default, 2,000 at most), so on a large list it may miss matching records. Power Apps shows a warning.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`// Add 10 to every quantity over 175
UpdateIf(IceCream, Quantity > 175, { Quantity: Quantity + 10 })

// Set every row
UpdateIf(colLines, true, { Selected: false })

// Different changes for different rows: first match wins
UpdateIf(
    colTasks,
    DueDate < Today(), { State: "Late" },
    DueDate = Today(), { State: "Due today" }
)

// Replace a whole record (Quantity becomes blank, as it isn't listed)
Update(IceCream, LookUp(IceCream, Flavor = "Strawberry"), { ID: 3, Flavor: "Strawberry Swirl" })`)
    ),
    section(
      "which",
      "UpdateIf, Patch or ForAll?",
      table(
        ["You want to", "Use"],
        ["Change some columns of one record", "[Patch](/functions/patch)"],
        ["Change many records in a collection", "UpdateIf"],
        ["Change many records in a small data source", "UpdateIf"],
        ["Change many records in a large data source", "Patch with a table of changed records, or a flow"],
        ["Replace a whole record", "Update"]
      ),
      p("The [bulk changes pattern](/patterns/updateif-removeif-bulk-changes-power-apps) shows UpdateIf and RemoveIf with their limits.")
    ),
    section(
      "mistakes",
      "Common mistakes",
      ul(
        "**Using Update to change one column.** Update blanks every column you don't list. Use Patch or UpdateIf.",
        "**Trusting UpdateIf on a large list.** It only sees the first 500 to 2,000 records. Filter on a delegable condition and Patch, or use a flow.",
        "**Leaving out a generated column in Update.** If the data source generates a column, such as an ID, you must still give its value in the new record."
      )
    )
  ],
  faqs: [
    { question: "How do I update multiple records in Power Apps?", answer: "Use UpdateIf(DataSource, Condition, { Column: NewValue }). It changes every matching record it can see. For large data sources, use Patch with a table of records or a flow." },
    { question: "What is the difference between Update and Patch?", answer: "Update replaces the whole record and blanks columns you don't give. Patch changes only the columns you give and leaves the rest alone." },
    { question: "Is UpdateIf delegable?", answer: "No. It works through up to 500 records by default, or 2,000 if you raise the data row limit, and may miss records beyond that." }
  ],
  relatedFunctions: ["patch", "remove", "forall", "collect"],
  relatedGuides: ["power-apps-patch-vs-submitform-vs-collect", "power-apps-delegation-warning-explained"],
  relatedErrors: ["delegation-warning-might-not-work-correctly-on-large-data-sets"],
  relatedPatterns: ["updateif-removeif-bulk-changes-power-apps"],
  relatedTools: ["patch-formula-builder"],
  sources: [fxRef("function-update-updateif", "Update and UpdateIf functions"), delegationDoc]
};

export const defaultsFunction: FunctionPage = {
  slug: "defaults",
  name: "Defaults",
  category: save,
  title: "Defaults function in Power Apps: create a new record with Patch",
  description: "How the Power Fx Defaults function gives the default values of a data source, why Patch(Source, Defaults(Source), {...}) creates a new record, and what it returns for collections.",
  keywords: ["Power Apps Defaults", "Patch Defaults new record", "Power Apps create record", "Defaults collection empty", "Power Fx default values"],
  published,
  updated: published,
  quickAnswer: "Defaults(Orders) returns a record holding the default values of the Orders data source. Its main use is creating a record: Patch(Orders, Defaults(Orders), { Title: txtTitle.Text }) adds a new row, with any column defaults the data source defines. For a collection, or a data source with no defaults, Defaults returns an empty record.",
  syntax: `Defaults( DataSource )`,
  arguments: [["`DataSource`", "Required", "The data source whose default values you want."]],
  returns: "A record of the default values. Columns with no default aren't in it.",
  usableIn: "Any formula",
  delegation: "Not relevant: Defaults doesn't query rows.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`// Create a record
Patch(Orders, Defaults(Orders), { Title: txtTitle.Text, Qty: Value(txtQty.Text) })

// Create one and keep it, to get its new ID
Set(varNewOrder, Patch(Orders, Defaults(Orders), { Title: txtTitle.Text }));
Navigate(OrderScreen)

// Show a default in a text input
Defaults(Orders).Status`)
    ),
    section(
      "why",
      "Why Patch needs Defaults",
      p("Patch changes a record. Giving it `Defaults(Orders)` instead of an existing record tells it there's no record yet, so it creates one. The result of Patch is the new record, including columns the data source filled in, such as the ID."),
      p("The [Patch function page](/functions/patch) and the [Patch formula builder](/tools/patch-formula-builder) cover the rest.")
    ),
    section(
      "mistakes",
      "Common mistakes",
      ul(
        "**Patching a record you looked up to make a copy.** That changes the original. Start from `Defaults(Source)` and copy the columns you need.",
        "**Expecting defaults from a collection.** Collections have none, so you get an empty record. Collect is simpler for collections.",
        "**Reading the new ID from Defaults.** Defaults has no ID. Read it from the record that Patch returns."
      )
    )
  ],
  faqs: [
    { question: "How do I create a new record with Patch?", answer: "Pass Defaults of the data source as the record: Patch(Orders, Defaults(Orders), { Title: \"New\" })." },
    { question: "What does Defaults return for a collection?", answer: "An empty record, because collections have no default values." },
    { question: "How do I get the ID of the record I just created?", answer: "Keep the result of Patch: Set(varNew, Patch(Orders, Defaults(Orders), {...})), then read varNew.ID or the Dataverse ID column." }
  ],
  relatedFunctions: ["patch", "collect", "submitform"],
  relatedGuides: ["power-apps-patch-vs-submitform-vs-collect"],
  relatedErrors: ["function-patch-has-some-invalid-arguments"],
  relatedPatterns: ["power-apps-error-handling-iferror-patch"],
  relatedTools: ["patch-formula-builder"],
  sources: [fxRef("function-defaults", "Defaults function"), fxRef("function-patch", "Patch function")]
};

export const relateFunction: FunctionPage = {
  slug: "relate-unrelate",
  name: "Relate and Unrelate",
  category: save,
  title: "Relate and Unrelate in Power Apps: link Dataverse records",
  description: "How the Power Fx Relate and Unrelate functions link and unlink Dataverse records through one-to-many and many-to-many relationships, and why you need Refresh afterwards.",
  keywords: ["Power Apps Relate", "Power Apps Unrelate", "many-to-many Power Apps", "Dataverse many to many canvas app", "Relate function Dataverse"],
  published,
  updated: published,
  quickAnswer: "Relate(First(Products).Contacts, cmbContact.Selected) links a contact to a product through their relationship, and Unrelate does the reverse. For many-to-many relationships this is the only way to set the link from a canvas app, because the join table is hidden. For one-to-many you can also just Patch the lookup. Neither creates or deletes a record. Only the first argument's table is refreshed, so Refresh the other one.",
  syntax: `Relate( Table1Record.RelatedTable, Table2Record )
Unrelate( Table1Record.RelatedTable, Table2Record )`,
  arguments: [
    ["`Table1Record.RelatedTable`", "Required", "A record's table of related records through a one-to-many or many-to-many relationship, such as `galProducts.Selected.Contacts`."],
    ["`Table2Record`", "Required", "The record to link or unlink."]
  ],
  returns: "Nothing you use. Check for errors with IfError.",
  usableIn: "Behaviour formulas only",
  delegation: "Not relevant: these change one link at a time.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`// Many-to-many: add a contact to the selected product
Relate(galProducts.Selected.Contacts, cmbContact.Selected)

// ... and remove one (a cancel icon inside the contacts gallery)
Unrelate(galProducts.Selected.Contacts, ThisItem)

// Many-to-many works from either side
Relate(galContacts.Selected.Products, cmbProduct.Selected)

// One-to-many: move a reservation to another product, or clear it
If(
    IsBlank(cmbProduct.Selected),
    Unrelate(galProducts.Selected.Reservations, ThisItem),
    Relate(cmbProduct.Selected.Reservations, ThisItem)
);
Refresh(Reservations)`)
    ),
    section(
      "refresh",
      "Refreshing after a change",
      p("Only the table in the first argument is refreshed. If another screen or gallery reads the relationship from the other side, call [Refresh](/functions/refresh) on that table, for example in the screen's OnVisible."),
      p("The [many-to-many pattern](/patterns/relate-unrelate-dataverse-many-to-many) builds the full screen, and the [relationships guide](/guides/dataverse-table-relationships-lookups-cascade) explains the relationship types.")
    ),
    section(
      "mistakes",
      "Common mistakes",
      ul(
        "**Expecting Relate to create a record.** Both records must already exist. Create them with Patch first.",
        "**Trying to Patch a many-to-many.** There's no lookup column to patch. Use Relate.",
        "**Not refreshing the other side.** The second table keeps its old data until you Refresh it.",
        "**Using it with SharePoint.** Relate and Unrelate are for Dataverse relationships."
      )
    )
  ],
  faqs: [
    { question: "How do I save a many-to-many relationship in Power Apps?", answer: "Use Relate(Record.RelatedTable, OtherRecord), for example Relate(galProducts.Selected.Contacts, cmbContact.Selected). Use Unrelate to remove the link." },
    { question: "Do I need Relate for one-to-many relationships?", answer: "No. You can Patch the lookup column on the many side instead. Relate is an alternative that reads well when you start from the one side." },
    { question: "Why doesn't my other gallery update after Relate?", answer: "Relate refreshes only the table in its first argument. Call Refresh on the other table." }
  ],
  relatedFunctions: ["patch", "refresh", "lookup", "choices"],
  relatedGuides: ["dataverse-table-relationships-lookups-cascade"],
  relatedErrors: [],
  relatedPatterns: ["relate-unrelate-dataverse-many-to-many"],
  relatedTools: [],
  sources: [fxRef("function-relate-unrelate", "Relate and Unrelate functions")]
};

export const saveDataFunction: FunctionPage = {
  slug: "savedata-loaddata",
  name: "SaveData, LoadData and ClearData",
  category: save,
  title: "SaveData and LoadData in Power Apps: keep data on the device",
  description: "How the Power Fx SaveData, LoadData and ClearData functions store a collection on the device for offline use and faster starts, the 1 MB browser limit, security, and why LoadData adds rather than replaces.",
  keywords: ["Power Apps SaveData", "Power Apps LoadData", "Power Apps offline", "SaveData 1MB limit", "ClearData Power Apps", "LoadData IgnoreNonexistentFile"],
  published,
  updated: published,
  quickAnswer: "SaveData(colOrders, \"orders\") stores a collection on the device under a name, and LoadData(colOrders, \"orders\", true) reads it back, with true meaning don't fail if nothing was saved yet. LoadData adds to the collection, so Clear it first. ClearData(\"orders\") removes one saved item and ClearData() removes everything the app saved. In a browser or Teams the limit is 1 MB and the data isn't encrypted. They don't work while you edit in Studio.",
  syntax: `SaveData( Collection, Name )
LoadData( Collection, Name [, IgnoreNonexistentFile ] )
ClearData( [ Name ] )`,
  arguments: [
    ["`Collection`", "Required", "The collection to save or load into."],
    ["`Name`", "Required", "A key, unique to this app. It can't contain `* \" . ? : \\ < > | /`."],
    ["`IgnoreNonexistentFile`", "Optional", "true to do nothing when nothing was saved under the name. false (the default) gives an error."]
  ],
  returns: "Nothing you use.",
  usableIn: "Behaviour formulas only",
  delegation: "Not relevant: these work on collections in the app.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`// App.OnStart: load the cache if there is one, then refresh from the server when online
Clear(colOrders);
LoadData(colOrders, "orders", true);
If(
    Connection.Connected,
    ClearCollect(colOrders, Filter(Orders, Owner.Email = User().Email));
    SaveData(colOrders, "orders")
)

// Queue a change while offline
Collect(colPending, { Title: txtTitle.Text, Created: Now() });
SaveData(colPending, "pending")

// Remove one saved item, or all of them
ClearData("pending")
ClearData()`)
    ),
    section(
      "limits",
      "Limits and where it works",
      table(
        ["Where the app runs", "Limit"],
        ["Web browser", "1 MB"],
        ["Teams", "1 MB"],
        ["Power Apps mobile", "No fixed limit, but the app's memory, usually 30 to 70 MB"],
        ["Power Apps Studio while editing", "Doesn't work"]
      ),
      p("Images from the camera fill 1 MB quickly. Save only the columns you need, with ShowColumns, and test on the devices your users have.")
    ),
    section(
      "security",
      "Security",
      p("Data is kept apart from other apps by the app's ID, but in a browser it's stored as plain text, and on a shared device a second Power Apps user may be able to read what the first saved. Don't save sensitive data, and use device management such as Intune if devices are shared."),
      p("The [offline SaveData pattern](/patterns/power-apps-offline-savedata-loaddata) builds a full queue and sync, and the [offline guide](/guides/power-apps-offline-savedata-loaddata) compares it with Dataverse offline.")
    ),
    section(
      "mistakes",
      "Common mistakes",
      ul(
        "**Not clearing before LoadData.** LoadData adds to the collection, so loading twice doubles the rows.",
        "**Testing in Studio.** These functions don't work while editing. Play the published app.",
        "**Forgetting the third argument.** On the first run nothing is saved yet, so LoadData without `true` gives an error.",
        "**Saving everything.** In a browser the 1 MB limit comes fast. Save only what you need offline."
      )
    )
  ],
  faqs: [
    { question: "Does SaveData work in a web browser?", answer: "Yes, when the published app is played, with a 1 MB limit and no encryption. It doesn't work while you're editing in Power Apps Studio." },
    { question: "Why do I get duplicate rows after LoadData?", answer: "LoadData appends to the collection. Call Clear on the collection before LoadData." },
    { question: "Do I need Collect before LoadData?", answer: "No. The collection just needs to be defined somewhere in the app with Collect or ClearCollect, even in a formula that hasn't run." }
  ],
  relatedFunctions: ["collect", "patch", "showcolumns", "concurrent"],
  relatedGuides: ["power-apps-offline-savedata-loaddata"],
  relatedErrors: [],
  relatedPatterns: ["power-apps-offline-savedata-loaddata"],
  relatedTools: [],
  sources: [fxRef("function-savedata-loaddata", "SaveData, LoadData, and ClearData functions"), canvasDoc("offline-apps", "Develop offline-capable canvas apps")]
};

export const revertFunction: FunctionPage = {
  slug: "revert",
  name: "Revert",
  category: save,
  title: "Revert function in Power Apps: reload a record after a conflict",
  description: "How the Power Fx Revert function reloads a data source or one record and clears its errors, and how to use it with Errors to recover when someone else changed the record first.",
  keywords: ["Power Apps Revert", "Power Apps conflict another user modified", "Revert record Power Apps", "Errors ErrorKind.Conflict", "reload record Power Apps"],
  published,
  updated: published,
  quickAnswer: "Revert(IceCream, varRecord) reloads one record from the data source and clears its errors, so you see the latest version, for example after a save failed because someone else changed the record first. Revert(IceCream) reloads the whole data source. Then apply your change again. It's a behaviour function and returns nothing.",
  syntax: `Revert( DataSource [, Record ] )`,
  arguments: [
    ["`DataSource`", "Required", "The data source to reload."],
    ["`Record`", "Optional", "One record to reload. Leave it out to reload the whole data source."]
  ],
  returns: "Nothing.",
  usableIn: "Behaviour formulas only",
  delegation: "Not relevant.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`// A Reload button that appears only after a conflict
// Visible
!IsEmpty(Filter(Errors(IceCream, varRecord), Error = ErrorKind.Conflict))

// OnSelect
Revert(IceCream, varRecord);
Set(varRecord, LookUp(IceCream, ID = varRecord.ID))`)
    ),
    section(
      "revert-refresh",
      "Revert or Refresh?",
      p("Both reload data. Revert can reload a single record and it also clears the entries that [Errors](/functions/errors) reports for what it reloads. Use [Refresh](/functions/refresh) to reload a whole data source when there's nothing to clear."),
      note("Power Apps doesn't check for conflicts on Dataverse tables, so the conflict example applies to data sources such as SharePoint.")
    ),
    section(
      "mistakes",
      "Common mistakes",
      ul(
        "**Not reapplying the change.** Revert throws away the failed change. Save again after it.",
        "**Keeping a stale variable.** If you hold the record in a variable, set it again from the data source after Revert."
      )
    )
  ],
  faqs: [
    { question: "What does Revert do in Power Apps?", answer: "It reloads a data source, or one record of it, and clears that record's errors so you can try your change again." },
    { question: "How do I fix the record was modified by another user error?", answer: "Reload the record with Revert(DataSource, Record), then apply your change again on top of the latest version." }
  ],
  relatedFunctions: ["errors", "refresh", "patch"],
  relatedGuides: [],
  relatedErrors: ["patch-conflicts-exist-with-changes-on-the-server"],
  relatedPatterns: [],
  relatedTools: [],
  sources: [fxRef("function-revert", "Revert function"), fxRef("function-errors", "Errors function")]
};

export const validateFunction: FunctionPage = {
  slug: "validate",
  name: "Validate",
  category: save,
  title: "Validate function in Power Apps: check a value before saving",
  description: "How the Power Fx Validate function checks a value or a whole record against the rules a data source knows, such as required columns, lengths and number ranges, and shows the message before you save.",
  keywords: ["Power Apps Validate", "Power Apps check required column", "Power Apps validation before Patch", "Validate data source rules", "Power Apps max length check"],
  published,
  updated: published,
  quickAnswer: "Validate(Scores, Percentage, 120) checks the value against the rules the data source knows, such as required, maximum length and minimum and maximum, and returns the message, such as \"Values must be between 0 and 100\", or blank if it's fine. Validate(Scores, varRecord, { Percentage: 120 }) checks a set of changes to a record. A save can still fail for other reasons, so keep IfError around Patch.",
  syntax: `Validate( DataSource, Column, Value )
Validate( DataSource, OriginalRecord, Updates )`,
  arguments: [
    ["`DataSource`", "Required", "The data source whose rules to check against."],
    ["`Column`", "Required (first form)", "The column to check."],
    ["`Value`", "Required (first form)", "The value to check."],
    ["`OriginalRecord`", "Required (second form)", "The record being changed."],
    ["`Updates`", "Required (second form)", "The changes to check."]
  ],
  returns: "Blank when the value is valid, or the error message as text.",
  usableIn: "Any formula",
  delegation: "Not relevant: Validate uses the data source's rules, not its rows.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`Validate(Scores, Percentage, 10)      // blank
Validate(Scores, Percentage, 120)     // "Values must be between 0 and 100."

// An error label under a text input
Validate(Products, Name, txtName.Text)

// Disable Save while anything is invalid
If(
    IsBlank(Validate(Products, Name, txtName.Text)) &&
    IsBlank(Validate(Products, Price, Value(txtPrice.Text))),
    DisplayMode.Edit,
    DisplayMode.Disabled
)`)
    ),
    section(
      "limits",
      "What it can and can't check",
      p("Validate only knows what the data source tells Power Apps: required columns, text lengths and number ranges. A collection has no rules, so everything is valid. Business rules, plug-ins, unique keys and permissions are checked only when you save, which is why [IfError](/functions/iferror) and [Errors](/functions/errors) still matter."),
      p("For rules of your own, such as an email format, use [IsMatch](/functions/ismatch). The [form validation guide](/guides/power-apps-form-validation) puts them together.")
    ),
    section(
      "mistakes",
      "Common mistakes",
      ul(
        "**Treating blank as an error.** Blank means valid. Test with `IsBlank(Validate(...))`.",
        "**Relying on it alone.** A save can still fail. Keep IfError around Patch.",
        "**Checking a collection.** Collections have no rules, so Validate always returns blank."
      )
    )
  ],
  faqs: [
    { question: "What does Validate return in Power Apps?", answer: "Blank if the value is valid, or the error message as text if it breaks a rule the data source knows." },
    { question: "Can Validate check my own rules?", answer: "No. It only checks rules the data source provides. Use IsMatch, If and Error for your own rules." }
  ],
  relatedFunctions: ["datasourceinfo", "errors", "ismatch", "patch", "iferror"],
  relatedGuides: ["power-apps-form-validation"],
  relatedErrors: ["entry-is-required-or-has-an-invalid-value", "field-title-is-required-power-apps"],
  relatedPatterns: ["validate-power-apps-form-with-ismatch"],
  relatedTools: [],
  sources: [fxRef("function-validate", "Validate function"), fxRef("function-datasourceinfo", "DataSourceInfo function")]
};

export const errorsFunction: FunctionPage = {
  slug: "errors",
  name: "Errors",
  category: save,
  title: "Errors function in Power Apps: see why a save failed",
  description: "How the Power Fx Errors function lists the errors from the last change to a data source, what the Record, Column, Message and Error columns hold, and how it compares with IfError and FirstError.",
  keywords: ["Power Apps Errors function", "Power Apps why Patch failed", "Errors ErrorKind", "First(Errors()).Message", "Power Apps show save error"],
  published,
  updated: published,
  quickAnswer: "Errors(Orders) returns a table of errors from the last changes to the Orders data source, and Errors(Orders, varRecord) only those for one record. Each row has Record, Column, Message and Error (an ErrorKind such as ErrorKind.Conflict or ErrorKind.MissingRequired). First(Errors(Orders, varRecord)).Message shows the reason in a label. The next change to the same data source clears it. For new apps, IfError around Patch is usually simpler.",
  syntax: `Errors( DataSource [, Record ] )`,
  arguments: [
    ["`DataSource`", "Required", "The data source to check."],
    ["`Record`", "Optional", "One record to check. Blank works too, for a record that failed to be created."]
  ],
  returns: "A table with columns `Record`, `Column`, `Message` and `Error`. Empty when there are no errors.",
  usableIn: "Any formula",
  delegation: "Not relevant: the errors are held in the app.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`// Did the last change to this record fail?
!IsEmpty(Errors(Orders, varRecord))

// Show the message
First(Errors(Orders, varRecord)).Message

// A Reload button only for conflicts
// Visible
!IsEmpty(Filter(Errors(Orders, varRecord), Error = ErrorKind.Conflict))
// OnSelect
Revert(Orders, varRecord)`)
    ),
    section(
      "kinds",
      "Error kinds",
      table(
        ["ErrorKind", "Means"],
        ["`Conflict`", "Someone else changed the record. Reload it with Revert and try again."],
        ["`ConstraintViolation`", "A rule of the data source was broken."],
        ["`CreatePermission`, `EditPermission`, `DeletePermission`", "The user isn't allowed to do that."],
        ["`MissingRequired`", "A required column has no value."],
        ["`NotFound`", "The record no longer exists."],
        ["`ReadOnlyValue`, `GeneratedValue`", "A column that can't be changed was changed."],
        ["`Validation`", "A general validation problem."],
        ["`Sync`", "The data source reported a problem. Read the Message."]
      )
    ),
    section(
      "iferror",
      "Errors or IfError?",
      p("Patch, Collect, Remove, Update and SubmitForm also return an error value straight away, which [IfError](/functions/iferror) can catch and FirstError.Message can describe. That's usually simpler. Errors is handy when another control, such as a label on the form, needs to show the last failure without you storing it in a variable."),
      note("Power Apps doesn't check for edit conflicts on Dataverse tables, so you won't see ErrorKind.Conflict from Dataverse.")
    ),
    section(
      "mistakes",
      "Common mistakes",
      ul(
        "**Reading Errors after another change.** The next change to the same data source clears it. Read it straight after the failed save.",
        "**Checking IsBlank.** Errors returns a table. Test it with IsEmpty.",
        "**Showing raw messages.** Messages can be long and contain internal column names. Show your own text for common kinds."
      )
    )
  ],
  faqs: [
    { question: "How do I see why Patch failed in Power Apps?", answer: "Wrap Patch in IfError and read FirstError.Message, or read First(Errors(DataSource, Record)).Message after the save." },
    { question: "When are errors cleared?", answer: "The next change to the same data source clears them, as does Revert for the records it reloads." }
  ],
  relatedFunctions: ["iferror", "revert", "patch", "validate", "error"],
  relatedGuides: ["power-fx-iferror-and-app-onerror"],
  relatedErrors: ["patch-conflicts-exist-with-changes-on-the-server", "network-error-patch-requested-operation-is-invalid"],
  relatedPatterns: ["power-apps-error-handling-iferror-patch"],
  relatedTools: ["patch-formula-builder"],
  sources: [fxRef("function-errors", "Errors function"), fxRef("function-iferror", "Error, IfError, IsError, IsBlankOrError functions")]
};

export const dataSourceInfoFunction: FunctionPage = {
  slug: "datasourceinfo",
  name: "DataSourceInfo",
  category: save,
  title: "DataSourceInfo in Power Apps: permissions, required columns and lengths",
  description: "How the Power Fx DataSourceInfo function tells you whether the user can create, edit or delete records, whether a column is required, and its maximum length and value, so the app can hide buttons and guide input.",
  keywords: ["Power Apps DataSourceInfo", "Power Apps check user permission", "DataSourceInfo CreatePermission", "DataSourceInfo MaxLength", "hide button if no permission Power Apps"],
  published,
  updated: published,
  quickAnswer: "DataSourceInfo(Orders, DataSourceInfo.CreatePermission) is true if the user may create records, so you can hide a New button. The same works for EditPermission, DeletePermission and ReadPermission. With a column, DataSourceInfo(Orders, DataSourceInfo.MaxLength, Title) gives the column's limit, and Required, MinValue, MaxValue and DisplayName work the same way. Permission checks only really work with Dataverse: elsewhere they return true.",
  syntax: `DataSourceInfo( DataSource, Information [, Column ] )`,
  arguments: [
    ["`DataSource`", "Required", "The data source to ask about."],
    ["`Information`", "Required", "A `DataSourceInfo` value, listed below."],
    ["`Column`", "Optional", "The column, written as a name without quotes, for column-level information. Leave it out for permissions."]
  ],
  returns: "Text, a number or true/false, depending on what you ask. Blank if the data source doesn't say.",
  usableIn: "Any formula",
  delegation: "Not relevant: it reads information about the data source, not rows.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`// Hide New and Delete for users who can't use them
DataSourceInfo(Orders, DataSourceInfo.CreatePermission)
DataSourceInfo(Orders, DataSourceInfo.DeletePermission)

// A text input that stops at the column's limit: MaxLength property
DataSourceInfo(Orders, DataSourceInfo.MaxLength, Title)

// Mark required fields
If(DataSourceInfo(Orders, DataSourceInfo.Required, Title), "Title *", "Title")`)
    ),
    section(
      "values",
      "What you can ask",
      table(
        ["Information", "Returns"],
        ["`DisplayName`", "The column's display name"],
        ["`MaxLength`", "The longest text the column takes, or blank"],
        ["`MinValue`, `MaxValue`", "The number range, or blank"],
        ["`Required`", "true if the column needs a value"],
        ["`CreatePermission`, `EditPermission`, `DeletePermission`, `ReadPermission`", "true if the user may do that"]
      ),
      note("DataSourceInfo returns true for a permission it can't check. Only Dataverse reports permissions today, and Microsoft Lists isn't supported. The server checks permissions again when you save anyway.")
    ),
    section(
      "record",
      "Per-record permissions",
      p("DataSourceInfo answers for the table as a whole. To ask whether the user can edit one particular Dataverse row, for example one they don't own, use [RecordInfo](/functions/recordinfo). The [security roles guide](/guides/power-apps-dataverse-security-roles-canvas-app) shows both in an app.")
    ),
    section(
      "mistakes",
      "Common mistakes",
      ul(
        "**Trusting permissions on SharePoint.** They come back true. Use SharePoint groups or a flow to check access there.",
        "**Writing the column in quotes.** Since 2024 the column is written as a name, such as `Title`, not `\"Title\"`.",
        "**Treating it as security.** Hiding a button only helps the user. The data source still enforces the real permissions."
      )
    )
  ],
  faqs: [
    { question: "How do I hide a button if the user can't create records?", answer: "Set the button's Visible to DataSourceInfo(DataSource, DataSourceInfo.CreatePermission). This works with Dataverse; other data sources return true." },
    { question: "How do I get a column's maximum length in Power Apps?", answer: "Use DataSourceInfo(DataSource, DataSourceInfo.MaxLength, Column), for example as the MaxLength of a text input." }
  ],
  relatedFunctions: ["recordinfo", "validate", "patch"],
  relatedGuides: ["power-apps-dataverse-security-roles-canvas-app", "power-apps-form-validation"],
  relatedErrors: ["principal-user-is-missing-privilege-dataverse"],
  relatedPatterns: [],
  relatedTools: [],
  sources: [fxRef("function-datasourceinfo", "DataSourceInfo function")]
};

export const recordInfoFunction: FunctionPage = {
  slug: "recordinfo",
  name: "RecordInfo",
  category: save,
  title: "RecordInfo in Power Apps: can the user edit this Dataverse row?",
  description: "How the Power Fx RecordInfo function checks whether the user may read, edit or delete one particular Dataverse record, so galleries and forms can lock rows the user can't change.",
  keywords: ["Power Apps RecordInfo", "RecordInfo EditPermission", "Power Apps row level permission", "Dataverse record permission canvas app", "disable edit if no access Power Apps"],
  published,
  updated: published,
  quickAnswer: "RecordInfo(ThisItem, RecordInfo.EditPermission) is true if the user may edit that particular Dataverse record, taking both their access to the row and to the table into account. DeletePermission and ReadPermission work the same way. Use it to hide a gallery's edit icon or lock a form. It only works with Dataverse records, and a blank record gives false.",
  syntax: `RecordInfo( Record, Information )`,
  arguments: [
    ["`Record`", "Required", "A Dataverse record, or a record copied from one into a collection."],
    ["`Information`", "Required", "`RecordInfo.EditPermission`, `RecordInfo.DeletePermission` or `RecordInfo.ReadPermission`."]
  ],
  returns: "true or false. false for a blank record.",
  usableIn: "Any formula",
  delegation: "Not relevant: it asks about one record.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`// Edit icon in a gallery: Visible
RecordInfo(ThisItem, RecordInfo.EditPermission)

// Lock a form the user can't change: DisplayMode
If(RecordInfo(galAccounts.Selected, RecordInfo.EditPermission), DisplayMode.Edit, DisplayMode.View)

// Records copied into a collection still work
ClearCollect(colAccounts, FirstN(Accounts, 10));
RecordInfo(First(colAccounts), RecordInfo.DeletePermission)`)
    ),
    section(
      "notes",
      "What it takes into account",
      p("Dataverse access comes from security roles, ownership, teams and sharing. RecordInfo asks Dataverse for the answer for this row, so a user who can edit their own accounts but not other people's sees the icon only on their own. For the table as a whole, use [DataSourceInfo](/functions/datasourceinfo)."),
      p("Records you create yourself in a collection, such as `Collect(col, [1, 2, 3])`, aren't from a data source and give an error.")
    ),
    section(
      "mistakes",
      "Common mistakes",
      ul(
        "**Using it with SharePoint.** Only Dataverse is supported. Other data sources give a formula error.",
        "**Treating it as security.** It only changes what the app shows. Dataverse still enforces access when you save."
      )
    )
  ],
  faqs: [
    { question: "How do I check if a user can edit a record in Power Apps?", answer: "With Dataverse, use RecordInfo(Record, RecordInfo.EditPermission). It returns true if the user may edit that record." },
    { question: "Does RecordInfo work with SharePoint?", answer: "No. Only Dataverse records are supported today." }
  ],
  relatedFunctions: ["datasourceinfo", "patch", "lookup"],
  relatedGuides: ["power-apps-dataverse-security-roles-canvas-app"],
  relatedErrors: ["principal-user-is-missing-privilege-dataverse"],
  relatedPatterns: [],
  relatedTools: [],
  sources: [fxRef("function-recordinfo", "RecordInfo function"), fxRef("function-datasourceinfo", "DataSourceInfo function")]
};

export const concurrentFunction: FunctionPage = {
  slug: "concurrent",
  name: "Concurrent",
  category: perf,
  title: "Concurrent in Power Apps: load data in parallel for a faster start",
  description: "How the Power Fx Concurrent function runs several data calls at the same time, typically in App.OnStart or OnVisible, what can and can't go inside it, and how it reports errors.",
  keywords: ["Power Apps Concurrent", "Power Apps faster OnStart", "Power Apps load data in parallel", "Concurrent ClearCollect", "Power Apps performance"],
  published,
  updated: published,
  quickAnswer: "Concurrent(ClearCollect(colA, A), ClearCollect(colB, B), Set(varUser, User())) starts all its formulas at the same time, so the app waits for the slowest call rather than the sum of them all. Formulas inside must not depend on each other, but each one can be a chain joined with ;. Formulas after Concurrent can use everything it loaded. It returns true when all succeed and only works in behaviour formulas.",
  syntax: `Concurrent( Formula1, Formula2 [, ... ] )`,
  arguments: [["`Formula1`, `Formula2`, ...", "Required", "At least two behaviour formulas. Each can be a chain such as `Set(a, 1); Set(b, a + 1)`."]],
  returns: "true if every formula succeeded. With formula-level error management, the first error in argument order; otherwise blank.",
  usableIn: "Behaviour formulas only",
  delegation: "Not relevant: Concurrent runs your formulas, which keep their own delegation.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`// App.OnStart
Concurrent(
    ClearCollect(colProducts, Products),
    ClearCollect(colCustomers, Filter(Customers, Active)),
    Set(varSettings, LookUp(Settings, Key = "app")),
    Set(varUser, Office365Users.MyProfileV2())
);
Navigate(HomeScreen)

// A chain inside one argument is fine: a is set before b
Concurrent(
    Set(a, 1); Set(b, a + 1),
    Set(x, 2); Set(y, x + 2)
)`)
    ),
    section(
      "rules",
      "What can go inside",
      ul(
        "Each argument must stand alone. Power Apps shows an error if one uses a variable another sets.",
        "Anything set before Concurrent can be used inside it, and anything after it can use what it set.",
        "If one formula fails, the rest of that chain stops but the other arguments carry on.",
        "The device decides how many calls really run at once, so the speed-up varies."
      ),
      p("Named formulas in App.Formulas are often better still, because they load on demand. The [faster app start guide](/guides/power-apps-faster-app-start-concurrent-onstart) compares the options, and the [Concurrent pattern](/patterns/power-apps-concurrent-load-data-faster) is ready to copy.")
    ),
    section(
      "mistakes",
      "Common mistakes",
      ul(
        "**Making one call depend on another.** If B needs A's result, chain them with `;` inside the same argument.",
        "**Wrapping one formula.** Concurrent needs at least two, and it only speeds up data and connector calls.",
        "**Loading whole tables.** Concurrent makes calls start together but doesn't make them smaller. Filter what you collect."
      )
    )
  ],
  faqs: [
    { question: "How do I make Power Apps OnStart faster?", answer: "Wrap independent data loads in Concurrent so they run at the same time, load only the rows you need, and consider named formulas so data loads when a screen needs it." },
    { question: "Can I use a variable set inside Concurrent in the next argument?", answer: "No. Arguments run in no fixed order. Chain dependent steps with ; inside one argument, or use the variable after Concurrent finishes." }
  ],
  relatedFunctions: ["collect", "set", "trace-assert", "savedata-loaddata"],
  relatedGuides: ["power-apps-faster-app-start-concurrent-onstart", "speed-up-slow-power-fx-formulas"],
  relatedErrors: [],
  relatedPatterns: ["power-apps-concurrent-load-data-faster"],
  relatedTools: [],
  sources: [fxRef("function-concurrent", "Concurrent function")]
};

export const traceFunction: FunctionPage = {
  slug: "trace-assert",
  name: "Trace and Assert",
  category: perf,
  title: "Trace and Assert in Power Apps: debug with Monitor and test with Test Studio",
  description: "How the Power Fx Trace function writes your own messages to Live Monitor and Application Insights, with severity and custom data, and how Assert checks results in Test Studio.",
  keywords: ["Power Apps Trace", "Power Apps debug", "Power Apps Monitor Trace", "Application Insights Power Apps Trace", "Power Apps Assert Test Studio", "TraceSeverity"],
  published,
  updated: published,
  quickAnswer: "Trace(\"Saving order\", TraceSeverity.Information, { OrderId: varOrder.ID }) writes a message to Live Monitor while you test, and to Application Insights if the app is connected to it. It only works in behaviour formulas. Assert(lblTotal.Text = \"42\", \"Total should be 42\") is for Test Studio: the test fails if the condition is false.",
  syntax: `Trace( Message [, TraceSeverity [, CustomRecord [, TraceOptions ] ] ] )
Assert( Condition [, Message ] )`,
  arguments: [
    ["`Message`", "Required", "Text to record. Numbers, dates and true/false are converted to text."],
    ["`TraceSeverity`", "Optional", "`TraceSeverity.Information` (the default), `Warning`, `Error` or `Critical`."],
    ["`CustomRecord`", "Optional", "A record of extra data to log with the message."],
    ["`TraceOptions`", "Optional", "`TraceOptions.IgnoreUnsupportedTypes` skips fields that can't be logged instead of failing."],
    ["`Condition`", "Required (Assert)", "A test that should be true."],
    ["`Message`", "Optional (Assert)", "What to record if it isn't."]
  ],
  returns: "Nothing you use.",
  usableIn: "Behaviour formulas only",
  delegation: "Not relevant.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`// Follow a save in Monitor
Trace("Save started", TraceSeverity.Information, { Items: CountRows(colCart) });
IfError(
    Patch(Orders, Defaults(Orders), { Title: txtTitle.Text }),
    Trace("Save failed", TraceSeverity.Error, { Message: FirstError.Message }),
    Trace("Save finished")
)

// App.OnError: log every unhandled error
Trace(FirstError.Message, TraceSeverity.Error, { Source: FirstError.Source, Observed: FirstError.Observed })

// Test Studio step
Assert(lblStatus.Text = "Saved", "Status expected: Saved, actual: " & lblStatus.Text)`)
    ),
    section(
      "where",
      "Where traces go",
      table(
        ["Destination", "When"],
        ["Live Monitor", "While you play the app with Monitor open, from Advanced tools in Studio"],
        ["Application Insights", "When the app has an Application Insights connection string, for real users"],
        ["Test Studio results", "Traces and assertions from a test are in the Traces table of the test result"]
      ),
      p("Trace only works in behaviour formulas. To see the value of a property such as a label's Text, put a debug button that calls Trace. The [Monitor guide](/guides/power-apps-live-monitor-app-checker) and the [Monitor and Trace pattern](/patterns/power-apps-monitor-debug-performance-trace) show both, and the [Test Studio pattern](/patterns/canvas-app-automated-tests-test-studio) uses Assert.")
    ),
    section(
      "mistakes",
      "Common mistakes",
      ul(
        "**Using Trace in a property.** It's a behaviour function. Call it from OnSelect, OnVisible or OnError.",
        "**Logging personal data.** Application Insights keeps what you send. Don't trace emails, names or record contents you don't need.",
        "**Using Assert outside Test Studio.** It's only available in Test Studio."
      )
    )
  ],
  faqs: [
    { question: "How do I debug a Power Apps formula?", answer: "Open Live Monitor from Advanced tools, then add Trace calls to your behaviour formulas. Each call appears in Monitor with its message and any custom record." },
    { question: "Where does Trace output go for published apps?", answer: "To Application Insights, if you set the app's connection string. Live Monitor only shows sessions you are monitoring." },
    { question: "Where can I use Assert?", answer: "Only in Test Studio test steps. A false condition fails the test case." }
  ],
  relatedFunctions: ["iferror", "error", "concurrent", "notify"],
  relatedGuides: ["power-apps-live-monitor-app-checker", "power-fx-iferror-and-app-onerror"],
  relatedErrors: [],
  relatedPatterns: ["power-apps-monitor-debug-performance-trace", "canvas-app-automated-tests-test-studio"],
  relatedTools: [],
  sources: [fxRef("function-trace", "Trace function"), fxRef("function-assert", "Assert function"), learnDoc("power-apps/maker/monitor-overview", "Monitor overview")]
};

export const tableDataFunctions: FunctionPage[] = [
  tableFunction,
  sequenceFunction,
  summarizeFunction,
  choicesFunction,
  updateFunction,
  defaultsFunction,
  relateFunction,
  saveDataFunction,
  revertFunction,
  validateFunction,
  errorsFunction,
  dataSourceInfoFunction,
  recordInfoFunction,
  concurrentFunction,
  traceFunction
];
