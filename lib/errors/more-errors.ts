import { canvasDoc, code, learnDoc, note, ol, p, table, tool, ul } from "../guides/types";
import type { ErrorPage } from "./types";

// Delegation warning wording is the Power Fx engine's own (microsoft/Power-Fx, PowerFxResources.en-US.resx),
// read 2026-11-29, with behaviour from Microsoft's delegation overview. The SharePoint file page is
// checked against the SharePoint connector reference.

const published = "2026-11-29";

const delegationWarning: ErrorPage = {
  product: "Power Apps",
  published,
  updated: published,
  slug: "delegation-warning-might-not-work-correctly-on-large-data-sets",
  message: "Delegation warning. The \"Filter\" part of this formula might not work correctly on large data sets.",
  title: "Fix \"Delegation warning. This formula might not work correctly on large data sets\"",
  shortTitle: "Delegation warning",
  description: "What the blue underline and delegation warning in Power Apps mean, why the formula still works in testing, how to find the part that can't be delegated, and how to rewrite it for SharePoint, Dataverse and SQL Server.",
  keywords: [
    "Delegation warning Power Apps",
    "might not work correctly on large data sets",
    "Power Apps blue underline",
    "delegation warning Filter SharePoint",
    "delegation warning Search",
    "delegation warning CountRows"
  ],
  quickAnswer: "Part of the formula can't be run by the data source, so Power Apps downloads only the first 500 rows, or up to the data row limit you set (at most 10,000), and works on those. The formula looks fine while the list is small and silently misses rows once it grows. The quoted or highlighted part is the one to change: swap it for a function and operator your data source can run, such as StartsWith instead of Search or in on SharePoint, or a date range instead of Year().",
  variants: [
    "Delegation warning. The highlighted part of this formula might not work correctly on large data sets.",
    "Delegation warning. The highlighted part of this formula might not work correctly with column \"Status\" on large data sets.",
    "Delegation warning. The highlighted part of this formula might not work correctly on large data sets. The \"Search\" operation is not supported by this connector.",
    "Delegation warning. The named formula ActiveRequests is not delegable so its usage in this formula might not work correctly on large data sets."
  ],
  meaning: [
    p("When a formula is delegated, the data source does the filtering or sorting and sends back only the rows that match. When part of it can't be delegated, Power Apps fetches the first rows up to the data row limit, 500 by default, and runs the formula on those in the app. Rows past the limit are never looked at, and nothing tells the user."),
    p("It is a warning, not an error: the app still runs. That is what makes it risky. A test list with 50 items gives the right answer every time."),
    note("A formula over a collection doesn't warn, because a collection is already in the app, but the collection itself was filled under the same limit.")
  ],
  causes: [
    table(
      ["Common cause", "Data source", "Delegable alternative"],
      ["`Search(Requests, txtSearch.Text, Title)` or `txtSearch.Text in Title`", "SharePoint", "`StartsWith(Title, txtSearch.Text)`"],
      ["`Year(Created) = 2026`", "SharePoint, Dataverse", "`Created >= Date(2026, 1, 1) && Created < Date(2027, 1, 1)`"],
      ["`IsBlank(DueDate)`", "SharePoint", "`DueDate = Blank()`"],
      ["`CountRows(Filter(...))` or `Sum(Filter(...), Cost)`", "SharePoint", "A count or total kept by a flow, or a filter known to stay under the limit"],
      ["`Sort` on a choice, person or lookup column", "SharePoint", "Sort on a text, number or date column"],
      ["A condition on a column inside `ForAll` or `AddColumns`", "Any", "Filter first with a delegable condition, then shape the smaller result"],
      ["Anything on an Excel table", "Excel", "Move the data to SharePoint or Dataverse"]
    )
  ],
  fixes: [
    ol(
      "Hover over the blue underline and read which part the warning names.",
      "Look that function or operator up for your data source. The per-source guides list what each one can run.",
      "Rewrite that part with something the source can delegate, or split the formula: a delegable Filter first, then the rest on its smaller result.",
      "Test it properly: set **Settings**, **General**, **Data row limit** to 1, run the screen, and set it back. Anything that still only uses the first row isn't delegated."
    ),
    code(`// Warning: Search isn't delegated to SharePoint
Search(Requests, txtSearch.Text, Title)

// Delegated: StartsWith is
Filter(Requests, StartsWith(Title, txtSearch.Text))`, "The most common fix"),
    tool("power-apps-delegation-checker", "Paste the formula and pick SharePoint, Dataverse or SQL Server to see which parts are delegated and a fix for each one that isn't.")
  ],
  prevention: [
    ul(
      "Pick the data source with delegation in mind. Dataverse and SQL Server delegate far more than SharePoint, and Excel delegates nothing.",
      "Write search boxes with StartsWith from the start.",
      "Don't hide the warning by raising the data row limit. It moves the edge, and costs load time on every screen.",
      "Run new screens with the data row limit set to 1 before you publish them."
    )
  ],
  faqs: [
    {
      question: "Does a delegation warning mean my app is broken?",
      answer: "Not yet. The formula works on the first 500 rows, or up to your data row limit. Once the data source has more rows than that, results are silently incomplete. Fix it before the list grows."
    },
    {
      question: "Can I just raise the data row limit?",
      answer: "You can raise it to at most 10,000, but that only moves the point where results go wrong, and every non-delegated query downloads more rows. Rewriting the formula is the real fix."
    },
    {
      question: "Why is Search not delegable on SharePoint?",
      answer: "SharePoint can't run a contains search for Power Apps. Use StartsWith(Title, txtSearch.Text), which it can, or move the data to Dataverse, where Search is delegated."
    }
  ],
  relatedTools: ["power-apps-delegation-checker", "power-fx-formatter"],
  relatedPatterns: ["avoid-delegation-warnings-sharepoint-filters", "delegation-safe-date-range-filter", "power-apps-search-with-multiple-fields"],
  relatedLinks: [
    { href: "/guides/power-apps-delegation-warning-explained", label: "Delegation warnings explained" },
    { href: "/guides/power-apps-delegation-sharepoint", label: "Delegation with SharePoint" },
    { href: "/guides/power-apps-delegation-dataverse", label: "Delegation with Dataverse" }
  ],
  relatedErrors: ["incompatible-types-for-comparison-power-apps"],
  sources: [
    canvasDoc("delegation-overview", "Understand delegation in a canvas app"),
    canvasDoc("connections/connection-sharepoint-online", "Connect to SharePoint from a canvas app")
  ]
};

const sharePointFileNotFound: ErrorPage = {
  product: "Power Automate",
  published,
  updated: published,
  slug: "sharepoint-file-not-found-404-power-automate",
  message: "File Not Found.",
  title: "Fix \"File Not Found\" (404) in a SharePoint flow action",
  shortTitle: "SharePoint: File Not Found (404)",
  description: "Why Get file content, Get file properties and the other SharePoint file actions return 404 File Not Found, and how to fix identifiers, paths, library names and files that moved.",
  keywords: [
    "File Not Found Power Automate",
    "SharePoint 404 File Not Found flow",
    "Get file content File Not Found",
    "Get file content using path not found",
    "Power Automate file identifier"
  ],
  quickAnswer: "The SharePoint action couldn't find a file at the identifier or path it was given. The usual causes are giving Get file content the item's ID number instead of its Identifier, a path that uses the library's display name such as Documents instead of its address name such as Shared Documents, a Site Address that points at another site, or a file that was renamed or moved after the trigger fired.",
  variants: [
    "NotFound. File Not Found.",
    "{\"status\": 404, \"message\": \"File Not Found.\\r\\nclientRequestId: ...\"}",
    "Action 'Get_file_content' failed: File Not Found."
  ],
  meaning: [
    p("SharePoint answered the request with status 404: nothing exists at the location the action described. The action itself is set up correctly, but the value in **File Identifier** or **File Path** doesn't point at a file, or not at one on the site in **Site Address**.")
  ],
  causes: [
    table(
      ["Cause", "What you see in the inputs", "Fix"],
      ["The item's ID used as the file identifier", "**File Identifier** is a number such as `42`", "Use the **Identifier** dynamic content from the trigger or from Get files, not **ID**"],
      ["The library's display name in a path", "`/Documents/Invoices/INV-1001.pdf`", "Use the library's address name: `/Shared Documents/Invoices/INV-1001.pdf`"],
      ["A full address in a path field", "`https://contoso.sharepoint.com/sites/Finance/Shared Documents/...`", "Put the site in **Site Address** and only the part after it in **File Path**"],
      ["The wrong site", "**Site Address** is development's site in production", "Use an environment variable for the site, and check its value in each environment"],
      ["The file moved, was renamed or was deleted", "The trigger ran minutes or hours before the failing action", "Read the file in the step after the trigger, or look it up again by name with Get files"]
    ),
    note("A site's default library is shown as Documents, but its address name is Shared Documents. Any library keeps the address name it was created with, even after it is renamed. Open the library in the browser and copy the part of the address after the site.")
  ],
  fixes: [
    ol(
      "Open the failed run and expand the failing action. Copy the exact **File Identifier** or **File Path** it received.",
      "Compare it with the file's address in the browser, from the site name onwards.",
      "If you used an ID, switch to the action's matching dynamic content, **Identifier**. If you used a path, check the library's address name and the folder names.",
      "If the input looks right, check whether the file still exists at that place. If it moves, read it earlier in the flow."
    ),
    code(`// Get file content using path: File Path, relative to the site
/Shared Documents/Invoices/INV-1001.pdf

// Get file content: File Identifier, from the trigger's dynamic content
@{triggerOutputs()?['body/{Identifier}']}`, "The two ways to point at a file"),
    tool("sharepoint-internal-name-helper", "Library and folder names with spaces and symbols are encoded in their addresses. Check how a name will appear before you build paths from it.")
  ],
  prevention: [
    ul(
      "Use Identifier from the trigger whenever the flow already has the file, instead of rebuilding its path.",
      "Keep site addresses in an environment variable so a flow moved to production points at production.",
      "Create libraries and folders with short names without spaces, then change the display name."
    )
  ],
  faqs: [
    {
      question: "What is the difference between ID and Identifier in a SharePoint flow?",
      answer: "ID is the item's number in the library, such as 42. Identifier is the file's encoded path, which Get file content and Get file properties need. Passing the ID gives File Not Found."
    },
    {
      question: "Why does my path work in the browser but not in the flow?",
      answer: "The flow's File Path is relative to the Site Address and uses the library's address name, such as /Shared Documents/folder/file.pdf, not its display name, and not the full https address."
    }
  ],
  relatedTools: ["sharepoint-internal-name-helper"],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/power-platform-connection-references-environment-variables", label: "Connection references and environment variables" },
    { href: "/guides/troubleshoot-failed-flow-run", label: "Troubleshoot a failed flow run" }
  ],
  relatedErrors: ["specified-object-was-not-found-in-the-store", "actionfailed-no-dependent-actions-succeeded"],
  sources: [learnDoc("connectors/sharepointonline", "SharePoint connector reference")]
};

// Missing column wording is the Power Fx engine's own (ErrorResource_ErrColumnMissing and ErrBadSchema_ExpectedType
// in PowerFxResources.en-US.resx), read 2026-11-29. The older wording is quoted in a Microsoft Q&A thread about
// a multi-person column. The person record shape matches the SharePoint connection page's Complex type and the
// site's people picker patterns.

const personMissingColumn: ErrorPage = {
  product: "Power Apps",
  published,
  updated: published,
  slug: "missing-column-claims-patch-person-column-power-apps",
  message: "Missing column. Your formula is missing a column 'Claims' with a type of 'Text'.",
  title: "Fix \"Missing column. Your formula is missing a column 'Claims'\" when you Patch a person column",
  shortTitle: "Patch person column: missing column 'Claims'",
  description: "Why Power Apps refuses a Patch to a SharePoint person or group column until the record has every field, how to build the record for one person or several, and the quickest fix when the people come from a combo box.",
  keywords: [
    "Your formula is missing a column Claims",
    "Missing column Claims Power Apps",
    "Patch person column SharePoint error",
    "Patch people picker Power Apps error",
    "Expecting a Table value, but of a different schema",
    "Patch multi person column Power Apps"
  ],
  quickAnswer: "A SharePoint person column holds a record with six fields: Claims, DisplayName, Email, Department, JobTitle and Picture. Patch needs a record with all of them, so a record with only an email or a name is refused while you write the formula. Add the missing fields, using empty text for the ones you don't have, and build Claims as \"i:0#.f|membership|\" & the person's email in lower case. For a column that allows several people, give a table of those records. If the combo box's Items is Choices on the same column, pass its Selected or SelectedItems as they are.",
  variants: [
    "Missing column. Your formula is missing a column 'Department' with a type of 'Text'.",
    "Missing column. Your formula is missing a column 'Picture' with a type of 'Text'.",
    "Missing column. Your formula is missing a column Claims of type Text.",
    "Invalid argument type. Expecting a Record value, but of a different schema.",
    "Invalid argument type. Expecting a Table value, but of a different schema."
  ],
  meaning: [
    p("Power Apps knows the type of every column in the list, and a person or group column's type is a record with fixed fields. When Patch is given a value for that column, Studio checks that the value has the same fields. Any field that's missing is named in the message, one at a time, so after you add Claims it may ask for Department next."),
    p("The schema messages are the same check failing in another way: a record was given where the column holds a table of people, a table where it holds one person, or a field had the wrong type.")
  ],
  causes: [
    table(
      ["What the formula gives", "Why it fails", "Give it instead"],
      ["`'Assigned To': cmbPeople.Selected.Mail`", "Text, not a person record", "A record with all six fields"],
      ["`'Assigned To': {Email: User().Email, DisplayName: User().FullName}`", "Claims, Department, JobTitle and Picture are missing", "The same record with the other four added"],
      ["`Reviewers: {Claims: ..., ...}` for a column that allows several people", "One record where the column holds a table", "`Table({...})`, or a `ForAll` that returns one record per person"],
      ["`'Assigned To': cmbPeople.SelectedItems` for a single-person column", "A table where the column holds one record", "`cmbPeople.Selected`, or a record built from it"],
      ["`cmbPeople.Selected` from `Office365Users.SearchUserV2`", "An Office 365 user has Mail and UserPrincipalName, not Claims and Email", "A record built from its Mail and DisplayName"]
    )
  ],
  fixes: [
    p("**One person.** Give the column the whole record. Empty text is fine for the fields you don't use:"),
    code(`Patch(
    Requests,
    LookUp(Requests, ID = varRequestId),
    {
        'Assigned To': {
            '@odata.type': "#Microsoft.Azure.Connectors.SharePoint.SPListExpandedUser",
            Claims: "i:0#.f|membership|" & Lower(cmbPeople.Selected.Mail),
            DisplayName: cmbPeople.Selected.DisplayName,
            Email: cmbPeople.Selected.Mail,
            Department: "",
            JobTitle: "",
            Picture: ""
        }
    }
)`, "A person from an Office 365 Users combo box"),
    p("**Several people.** Build one record for each selected person with ForAll, which returns them as a table:"),
    code(`Patch(
    Requests,
    LookUp(Requests, ID = varRequestId),
    {
        Reviewers: ForAll(
            cmbReviewers.SelectedItems As U,
            {
                '@odata.type': "#Microsoft.Azure.Connectors.SharePoint.SPListExpandedUser",
                Claims: "i:0#.f|membership|" & Lower(U.Mail),
                DisplayName: U.DisplayName,
                Email: U.Mail,
                Department: "",
                JobTitle: "",
                Picture: ""
            }
        )
    }
)`, "Several people"),
    p("**No conversion at all.** If the combo box's **Items** is `Choices(Requests.'Assigned To')`, its choices already have the column's shape, so `'Assigned To': cmbPeople.Selected`, or `Reviewers: cmbReviewers.SelectedItems`, saves without building anything. The trade-off is that it only lists people SharePoint already knows about."),
    tool("patch-formula-builder", "Pick Person as the column type and the builder writes the full record, including Claims and the empty fields.")
  ],
  prevention: [
    ul(
      "Keep one named formula that turns an email into a person record, and use it everywhere you save a person.",
      "Check whether the column allows multiple selections before you write the Patch. It decides between a record and a table.",
      "Lower-case the email in Claims, so it matches the account whatever case the directory returns."
    )
  ],
  faqs: [
    {
      question: "What is the Claims value for a SharePoint person column?",
      answer: "For a member of your organisation, \"i:0#.f|membership|\" followed by their email or user principal name in lower case, such as i:0#.f|membership|sam@contoso.com. SharePoint uses it to find the account."
    },
    {
      question: "Do I need Department, JobTitle and Picture to Patch a person?",
      answer: "The fields must be in the record, but they can be empty text. Leaving them out gives the Missing column message."
    },
    {
      question: "Why does Expecting a Table value, but of a different schema appear?",
      answer: "The person column allows multiple selections, so it holds a table of people. Wrap a single person record in Table(), or use ForAll over the combo box's SelectedItems."
    }
  ],
  relatedTools: ["patch-formula-builder"],
  relatedPatterns: ["patch-sharepoint-people-picker-power-apps", "patch-sharepoint-multi-person-field"],
  relatedLinks: [
    { href: "/guides/power-apps-choice-lookup-person-columns", label: "Choice, lookup and person columns in Power Apps" },
    { href: "/cheat-sheets/patch-sharepoint-columns-cheat-sheet", label: "Patch SharePoint Columns Cheat Sheet" }
  ],
  relatedErrors: ["network-error-patch-requested-operation-is-invalid", "function-patch-has-some-invalid-arguments", "invalid-argument-type-expecting-text-value-power-apps"],
  sources: [
    canvasDoc("connections/connection-sharepoint-online", "Connect to SharePoint from a canvas app"),
    { href: "https://learn.microsoft.com/en-us/power-platform/power-fx/reference/function-patch", label: "Patch function" },
    { href: "https://learn.microsoft.com/en-us/power-platform/power-fx/reference/function-forall", label: "ForAll function" }
  ]
};

export const moreErrors: ErrorPage[] = [delegationWarning, sharePointFileNotFound, personMissingColumn];
