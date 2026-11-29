import { code, note, p, canvasDoc, section, table, tool, ul, type Guide } from "./types";

// Checked against Microsoft's "Connect to SharePoint from a canvas app", Choices function, and
// Dataverse choices and lookups in canvas apps pages on 2026-11-29. The Patch shapes match the
// site's Patch cheat sheets and the Patch formula builder.

const published = "2026-11-29";

export const choiceLookupPersonColumnsGuide: Guide = {
  slug: "power-apps-choice-lookup-person-columns",
  title: "Choice, lookup and person columns in Power Apps: show, filter and save them",
  shortTitle: "Choice, lookup and person columns",
  description: "Why SharePoint and Dataverse choice, lookup and person columns behave like records in Power Apps, and how to show them, fill a dropdown or combo box with their options, filter on them and save them with Patch.",
  eyebrow: "Power Fx how-to",
  keywords: [
    "Power Apps choice column",
    "Power Apps lookup column",
    "Power Apps person column",
    "Power Apps Choices function",
    "Patch choice column Power Apps",
    "Patch person column SharePoint",
    "filter choice column Power Apps",
    "Dataverse choice Power Apps"
  ],
  published,
  updated: published,
  quickAnswer: "Choice, lookup and person columns hold a record, not text, so read the part you want: Status.Value for a SharePoint choice, Department.Value for a SharePoint lookup, 'Assigned To'.DisplayName or .Email for a person. Fill a dropdown with Choices(Requests.Status). Filter with Status.Value = \"Approved\". Save with a record of the same shape, such as {Value: \"Approved\"} for a choice and {Id: 3, Value: \"IT\"} for a lookup. Dataverse is different: choices are compared with enum values and lookups take the related record itself.",
  sections: [
    section(
      "records",
      "Why they aren't text",
      p("A text column holds one value. These columns hold a small record, because the value comes with more than a label: a lookup knows which item it points at, and a person has a name, an email and an account. Power Apps shows them as records, so they need a column name after them wherever text is expected."),
      table(
        ["SharePoint column", "Holds", "Show it with"],
        ["Choice", "`{Value}`", "`ThisItem.Status.Value`"],
        ["Choice, multiple selections", "A table of `{Value}`", "`Concat(ThisItem.Tags, Value, \", \")`"],
        ["Lookup", "`{Id, Value}`", "`ThisItem.Department.Value`"],
        ["Person or group", "`{DisplayName, Email, Claims, Department, JobTitle, Picture}`", "`ThisItem.'Assigned To'.DisplayName`"],
        ["Person, multiple selections", "A table of person records", "`Concat(ThisItem.Reviewers, DisplayName, \", \")`"]
      ),
      p("Using the column as it is, such as `ThisItem.Status` in a label, gives `Invalid argument type (Record). Expecting a Text value instead`. See [that error page](/errors/invalid-argument-type-expecting-text-value-power-apps).")
    ),
    section(
      "controls",
      "Fill a dropdown or combo box",
      p("`Choices` returns the options a choice or lookup column allows, in the shape the column expects, so whatever the user picks can be saved without changing it:"),
      code(`// Items of a dropdown or combo box
Choices(Requests.Status)
Choices(Requests.Department)

// Default for an existing item
ThisItem.Status

// Read the pick
drpStatus.Selected.Value`, "Choices for options"),
      ul(
        "For a person column, `Choices(Requests.'Assigned To')` lists people SharePoint already knows about. To search the whole directory, use the Office 365 Users connector, as in the [people picker pattern](/patterns/patch-sharepoint-people-picker-power-apps).",
        "In a combo box that allows several picks, set **DefaultSelectedItems** to the item's value, such as `ThisItem.Tags`, so its current choices show as selected.",
        "Inside an edit form, the card for each column already does this. You only need these formulas in your own controls.",
        "`Choices` isn't delegable. For a lookup to a list with more than 500 items, add that list as a data source and use it as the Items instead."
      )
    ),
    section(
      "filter",
      "Filter on them",
      code(`// Choice
Filter(Requests, Status.Value = "Approved")

// Choice, from a dropdown
Filter(Requests, Status.Value = drpStatus.Selected.Value)

// Person: my items
Filter(Requests, 'Assigned To'.Email = User().Email)

// Lookup: by the related item's ID
Filter(Requests, Department.Id = drpDepartment.Selected.Id)`, "Filter on the part you want"),
      ul(
        "Compare the part inside the record, not the record itself. `Status = \"Approved\"` gives `Incompatible types for comparison`.",
        "Sorting on these columns isn't delegated to SharePoint. Sort on a text, number or date column instead.",
        "Check a filter you aren't sure of in the delegation checker, which knows which column types SharePoint can filter on."
      ),
      tool("power-apps-delegation-checker", "Paste a filter on a choice, person or lookup column and pick SharePoint to see whether it is delegated.")
    ),
    section(
      "patch",
      "Save them with Patch",
      p("Give each column a record of the shape it holds. A value picked from a `Choices` dropdown already has that shape:"),
      code(`Patch(
    Requests,
    Defaults(Requests),
    {
        Title: txtTitle.Text,
        // Choice
        Status: {Value: "Submitted"},
        // Choice, multiple selections
        Tags: cmbTags.SelectedItems,
        // Lookup: the related item's ID and its value
        Department: {Id: drpDepartment.Selected.Id, Value: drpDepartment.Selected.Value},
        // Person: the claims string is what SharePoint uses to find the account
        'Assigned To': {
            '@odata.type': "#Microsoft.Azure.Connectors.SharePoint.SPListExpandedUser",
            Claims: "i:0#.f|membership|" & Lower(User().Email),
            DisplayName: User().FullName,
            Email: User().Email,
            Department: "",
            JobTitle: "",
            Picture: ""
        }
    }
)`, "Patch a SharePoint item"),
      tool("patch-formula-builder", "Pick each column's type and the builder writes the record it needs, including the person record.")
    ),
    section(
      "dataverse",
      "Dataverse works differently",
      table(
        ["Column", "SharePoint", "Dataverse"],
        ["Choice", "`Status.Value = \"Approved\"`", "`Status = 'Status (Requests)'.Approved`"],
        ["Save a choice", "`{Value: \"Approved\"}`", "`'Status (Requests)'.Approved`"],
        ["Lookup", "`{Id, Value}`", "The related row itself: `LookUp(Departments, Name = \"IT\")`"],
        ["Show a lookup", "`ThisItem.Department.Value`", "`ThisItem.Department.Name`, or any column of the related row"],
        ["Person", "A person column", "A lookup to the Users table"]
      ),
      p("In Dataverse, a choice's options are an enum named after the column and table. Type the column name and a quote to let Studio suggest it. A lookup returns the whole related row, so you can read any of its columns without a second LookUp."),
      note("Dataverse choice labels are translated per user. Compare with the enum value, not the label text, or the filter breaks for users in another language.")
    )
  ],
  faqs: [
    {
      question: "How do I show a SharePoint choice column in a Power Apps label?",
      answer: "Read its Value: ThisItem.Status.Value. A choice column holds a record, so ThisItem.Status on its own isn't text."
    },
    {
      question: "How do I Patch a SharePoint choice column?",
      answer: "Give it a record with a Value: Status: {Value: \"Approved\"}. For a choice with multiple selections, give a table of those records, such as cmbTags.SelectedItems from a combo box that uses Choices(Requests.Tags)."
    },
    {
      question: "How do I Patch a SharePoint lookup column?",
      answer: "Give it the related item's ID and value: Department: {Id: 3, Value: \"IT\"}. A dropdown with Items set to Choices(Requests.Department) gives you both."
    },
    {
      question: "How do I filter by a person column in Power Apps?",
      answer: "Compare its Email: Filter(Requests, 'Assigned To'.Email = User().Email). Comparing the whole person record doesn't work."
    }
  ],
  relatedTools: ["patch-formula-builder", "power-apps-delegation-checker"],
  relatedPatterns: ["patch-sharepoint-choice-field", "patch-sharepoint-people-picker-power-apps", "patch-dataverse-lookup-and-choice-columns"],
  relatedLinks: [
    { href: "/cheat-sheets/patch-sharepoint-columns-cheat-sheet", label: "Patch SharePoint Columns Cheat Sheet" },
    { href: "/guides/power-automate-choice-person-lookup-values", label: "The same columns in a flow" },
    { href: "/errors/incompatible-types-for-comparison-power-apps", label: "Fix: Incompatible types for comparison" }
  ],
  sources: [
    canvasDoc("connections/connection-sharepoint-online", "Connect to SharePoint from a canvas app"),
    { href: "https://learn.microsoft.com/en-us/power-platform/power-fx/reference/function-choices", label: "Choices function" },
    canvasDoc("connections/connection-common-data-service", "Connect to Dataverse from a canvas app")
  ]
};
