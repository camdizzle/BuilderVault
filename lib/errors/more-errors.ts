import { automateDoc, canvasDoc, code, learnDoc, note, ol, p, powerFxDoc, table, tool, ul } from "../guides/types";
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

// Attachments control limits are from Microsoft's Attachments control reference, read 2026-11-29. This
// page is a symptom page: the control shows no error text of its own.

const attachmentsDisabled: ErrorPage = {
  product: "Power Apps",
  published,
  updated: published,
  slug: "attachments-control-disabled-power-apps",
  message: "The Attachments control is greyed out, and files can't be added or removed.",
  title: "Fix the Attachments control greyed out or not saving files in Power Apps",
  shortTitle: "Attachments control disabled",
  description: "Why the Attachments control in a canvas app is disabled, why added files disappear, and the form setup Microsoft requires for attachments to SharePoint lists and Dataverse tables.",
  keywords: [
    "Power Apps attachment control disabled",
    "Power Apps attachments greyed out",
    "Power Apps attachments not saving",
    "Power Apps attachment control outside form",
    "Power Apps attachments Teams mobile"
  ],
  quickAnswer: "The classic Attachments control only adds and deletes files inside an Edit form, so outside a form, or in a form in View mode, it is disabled. Its Items must be the Attachments column of the list or Dataverse table, not a collection or a ForAll result. Files the user adds are only saved when the form is submitted, so save with SubmitForm. In Teams on Android or iOS, attachments aren't supported at all.",
  variants: [
    "Attachments added in Power Apps don't appear on the SharePoint item.",
    "The Attach file link doesn't respond."
  ],
  meaning: [
    p("The control has no error message of its own. When the app can't save files through it, it shows as disabled instead. Microsoft documents this as a limitation of the classic control: uploading and deleting only work inside a form, and the form saves the files with the rest of the record.")
  ],
  causes: [
    table(
      ["Cause", "What you see", "Fix"],
      ["The control isn't in a form", "Disabled while the app runs", "Add the Attachments field to an Edit form instead of copying the control onto the screen"],
      ["The form is in View mode", "Disabled, with files still listed", "Set the form's **DefaultMode** to `FormMode.Edit` or `FormMode.New`, or use `EditForm(frmRequest)`"],
      ["**Items** isn't the Attachments column", "Empty or disabled", "Set Items back to `Parent.Default`, the card's value from the list"],
      ["The form isn't submitted", "Files appear in the control, then vanish", "Save with `SubmitForm(frmRequest)`. A Patch of the other fields doesn't save the files"],
      ["Teams on Android or iOS", "Nothing can be uploaded or opened", "Use the app in Power Apps Mobile or a browser"],
      ["The file is in OneDrive or other cloud storage", "The file can't be picked", "Download it to the device first"],
      ["**MaxAttachments** reached", "The Attach file link is replaced by MaxAttachmentsText", "Raise MaxAttachments, or remove a file"]
    )
  ],
  fixes: [
    ol(
      "Check the control is inside an Edit form whose data source is the list or table.",
      "Check the form's mode while the app runs, for example with a label set to `frmRequest.Mode = FormMode.View`. If it shows true, the form is only displaying the item.",
      "Select the card's Attachments control and check **Items** is the card's own value, not a collection.",
      "Save with SubmitForm, and confirm the count in **OnSuccess**, as below."
    ),
    code(`// Save button
SubmitForm(frmRequest)

// frmRequest.OnSuccess
Notify(CountRows(frmRequest.LastSubmit.Attachments) & " files saved.")

// frmRequest.OnFailure
Notify("Not saved: " & frmRequest.Error, NotificationType.Error)`, "Save the attachments with the form")
  ],
  prevention: [
    ul(
      "Keep attachments in the form, and save the whole form with SubmitForm.",
      "For photos that people browse or share, save them to a document library with a flow instead of as attachments.",
      "Test in the places people will use the app, including Teams and the mobile app."
    )
  ],
  faqs: [
    {
      question: "Why is the Attachments control disabled in Power Apps?",
      answer: "The classic Attachments control only uploads and deletes files inside an Edit form. Outside a form, or in a form in View mode, it appears disabled."
    },
    {
      question: "Why don't my attachments save to SharePoint?",
      answer: "Files added to the control are only saved when the form is submitted. Save with SubmitForm. A Patch of the other columns doesn't send the files."
    },
    {
      question: "Do attachments work in Power Apps in Teams?",
      answer: "Not on phones. Microsoft says uploading and viewing attachments isn't supported when canvas apps run in Teams on Android or iOS."
    }
  ],
  relatedTools: [],
  relatedPatterns: ["power-apps-attachment-control-guidance", "save-camera-photo-to-sharepoint-library-power-apps"],
  relatedLinks: [
    { href: "/guides/power-apps-save-photos-attachments-sharepoint", label: "Save photos and attachments to SharePoint" },
    { href: "/guides/power-apps-patch-vs-submitform-vs-collect", label: "Patch, SubmitForm or Collect" }
  ],
  relatedErrors: ["network-error-patch-requested-operation-is-invalid"],
  sources: [canvasDoc("controls/control-attachments", "Attachments control")]
};

// The message is the one users report from Power Apps (Power Apps community). Every cause and fix is from
// the SaveData, LoadData and ClearData reference and "Develop offline-capable canvas apps", read 2026-11-29.

const loadDataProblem: ErrorPage = {
  product: "Power Apps",
  published,
  updated: published,
  slug: "there-was-a-problem-loading-your-data-loaddata-power-apps",
  message: "There was a problem loading your data",
  title: "Fix \"There was a problem loading your data\" with LoadData and SaveData in Power Apps",
  shortTitle: "LoadData: problem loading your data",
  description: "Why LoadData or SaveData fails in a canvas app: nothing saved yet, testing in Studio, the 1 MB limit in a browser and Teams, names with characters that aren't allowed, and running out of memory on the device.",
  keywords: [
    "There was a problem loading your data",
    "There was a problem saving your data",
    "LoadData error Power Apps",
    "SaveData error Power Apps",
    "SaveData 1 MB limit",
    "LoadData not working"
  ],
  quickAnswer: "LoadData fails when nothing has been saved under that name yet, so pass true as the third argument. Both functions fail in Power Apps Studio, where they aren't supported, so test in Power Apps Mobile. In a browser or Teams, SaveData is limited to 1 MB. Names can't contain * \" . ? : \\ < > | /. On a phone, very large collections can run out of memory.",
  variants: [
    "There was a problem saving your data",
    "There was a problem saving your data. Name could be too long"
  ],
  meaning: [
    p("SaveData writes a collection to the app host's storage on the device, and LoadData reads it back. These messages mean the read or write didn't happen. The formula itself may be fine: most causes are about where the app is running and how much is being saved.")
  ],
  causes: [
    table(
      ["Cause", "When it happens", "Fix"],
      ["Nothing saved under that name yet", "The first time the app runs, or after ClearData", "`LoadData(colQueue, \"queue\", true)`. The third argument suppresses the error"],
      ["Running in Studio", "While you author the app in a browser", "Publish and test in Power Apps Mobile"],
      ["The 1 MB limit", "SaveData in a browser or in Teams, often with photos", "Save less, leave photos out, or use Power Apps Mobile"],
      ["Characters that aren't allowed in the name", "A name such as `\"queue.v2\"` or `\"sites/all\"`", "Use letters and numbers only"],
      ["Not enough memory on the device", "Large collections on phones. Expect 30 MB to 70 MB to be available", "Save only the columns and rows you need"]
    ),
    note("Some users saw \"There was a problem saving your data. Name could be too long\" after an app was saved with a particular authoring version, even with short names. If none of the causes above fit, try another authoring version in **Settings**, **Support**, then save and publish again.")
  ],
  fixes: [
    code(`// App.OnStart
If(
    Connection.Connected,
    ClearCollect(colSites, ShowColumns(Filter(Sites, Active), Title, Region));
    SaveData(colSites, "sites"),
    Clear(colSites);
    LoadData(colSites, "sites", true)
)`, "Load safely, and save only what you need"),
    ul(
      "Pass true to LoadData so a missing name isn't an error.",
      "Use `ShowColumns` to save only the columns the app needs offline.",
      "Clear the collection before LoadData. LoadData adds to what is already there.",
      "Wrap SaveData in IfError and tell the user, so a failed save isn't silent: `IfError(SaveData(colQueue, \"queue\"), Notify(\"Couldn't save on this device.\", NotificationType.Error))`."
    )
  ],
  prevention: [
    ul(
      "Test offline features in Power Apps Mobile on the kind of device your users have.",
      "Keep photos out of saved collections, or keep only a few.",
      "Don't save sensitive data in a browser, where it is stored as plain text."
    )
  ],
  faqs: [
    {
      question: "Why does LoadData show an error the first time?",
      answer: "Nothing has been saved under that name yet. Pass true as the third argument, LoadData(colQueue, \"queue\", true), and LoadData skips the error."
    },
    {
      question: "Why doesn't SaveData work in Power Apps Studio?",
      answer: "SaveData and LoadData aren't supported while you author the app in a browser. Publish the app and test it in Power Apps Mobile."
    },
    {
      question: "What is the SaveData size limit?",
      answer: "1 MB in a browser and in Teams. In Power Apps Mobile there's no fixed limit, but the data is held in memory, so test with realistic amounts."
    }
  ],
  relatedTools: ["power-fx-formatter"],
  relatedPatterns: ["power-apps-offline-savedata-loaddata"],
  relatedLinks: [{ href: "/guides/power-apps-offline-savedata-loaddata", label: "Offline apps with SaveData and LoadData" }],
  relatedErrors: [],
  sources: [
    powerFxDoc("reference/function-savedata-loaddata", "SaveData, LoadData and ClearData functions"),
    canvasDoc("offline-apps", "Develop offline-capable canvas apps")
  ]
};

// The message is the flow engine's wording, as reported by Power Automate users. Create CSV table and
// Select behaviour is from Microsoft's "Use data operations" page, read 2026-11-29.

const csvColumnsRequired: ErrorPage = {
  product: "Power Automate",
  published,
  updated: published,
  slug: "create-csv-table-columns-must-be-specified-power-automate",
  message: "The property 'columns' must be specified unless the 'from' property value is an array of objects.",
  title: "Fix \"The property 'columns' must be specified unless the 'from' property value is an array of objects\"",
  shortTitle: "Create CSV table: columns must be specified",
  description: "Why Create CSV table and Create HTML table refuse their input, how to tell whether From got text, an object or an array of plain values, and how to fix it with the value array, json() or Select.",
  keywords: [
    "The property 'columns' must be specified",
    "Create CSV table error",
    "Create HTML table error",
    "from property value is an array of objects",
    "Create CSV table from Get items",
    "Power Automate CSV error"
  ],
  quickAnswer: "With Columns set to Automatic, Create CSV table and Create HTML table need an array of objects, because they take the headers from the objects' keys. Their From got something else: nothing, the whole body of an action instead of its value array, text that looks like JSON, or an array of plain values such as names. Pass the value array, wrap text in json(), or shape the data with Select first. Setting Columns to Custom also works when you can name the columns yourself.",
  variants: [
    "The 'from' property value in the 'table' action inputs is of type 'Null'. The value must be of type 'Array'.",
    "The 'from' property value in the 'table' action inputs is of type 'String'. The value must be of type 'Array'.",
    "The 'from' property value in the 'table' action inputs is of type 'Object'. The value must be of type 'Array'."
  ],
  meaning: [
    p("Both table actions build a header row and one row per item. In Automatic mode they read the headers from the keys of the first objects, so the input has to be a list of objects. When it isn't, they can't work out the columns, and say so.")
  ],
  causes: [
    table(
      ["What From got", "Example", "Fix"],
      ["The whole response of Get items", "`body('Get_items')`, an object with a `value` inside", "Use `body('Get_items')?['value']`, the **value** dynamic content"],
      ["Text that looks like JSON", "A Compose, variable or trigger input holding `[{\"Title\": ...}]` as text", "`json(outputs('Compose'))`"],
      ["An array of plain values", "A Select in text mode, or `split()`, giving `[\"Sam\", \"Ana\"]`", "Use Select with key and value pairs, or set Columns to Custom"],
      ["Nothing at all (Null)", "A trigger input or property that was empty when the flow ran, such as a test run with no data", "Run it with real data, or default it: `coalesce(triggerBody()?['rows'], json('[]'))`"],
      ["Something empty or broken", "A string edited with replace() that no longer forms a list", "Build the array with actions such as Select and Union instead of editing text"]
    )
  ],
  fixes: [
    ol(
      "Open the failed run and look at the table action's **From** input.",
      "If it starts with `{`, it's an object: pick the array inside it, usually `value`.",
      "If it is shown in quotes, it's text: wrap the expression in `json()`.",
      "If it's a list of values rather than of `{...}` objects, add a Select that maps each value to a named key."
    ),
    code(`// Get items: give the table its value array
@{body('Get_items')?['value']}

// Text that holds JSON
@{json(triggerBody()?['text'])}

// Select map, from an array of names
From: @{variables('names')}
Map:  Name -> @{item()}`, "The usual fixes"),
    tool("parse-json-schema-generator", "Paste a sample of the data to see its shape, and whether it's an object or an array, before you wire it up.")
  ],
  prevention: [
    ul(
      "Put a Select in front of Create CSV table or Create HTML table. It fixes the shape and the column names at the same time.",
      "Pick dynamic content called value, or the action's array output, rather than its whole body."
    )
  ],
  faqs: [
    {
      question: "How do I use Get items with Create CSV table?",
      answer: "Give it the value array, body('Get_items')?['value'], or better, the output of a Select that picks and flattens the columns you want."
    },
    {
      question: "What does Custom columns do in Create CSV table?",
      answer: "You name each header and the value for it, written with item(). The action then doesn't need to read headers from the objects, so it accepts more kinds of arrays."
    }
  ],
  relatedTools: ["parse-json-schema-generator", "power-automate-expression-builder"],
  relatedPatterns: ["export-collection-to-csv-power-apps"],
  relatedLinks: [
    { href: "/guides/power-automate-export-sharepoint-list-csv", label: "Export a SharePoint list to CSV" },
    { href: "/guides/power-automate-parse-json-guide", label: "Parse JSON in Power Automate" }
  ],
  relatedErrors: [],
  sources: [automateDoc("data-operations", "Use data operations")]
};

// Send-as wording is the message reported by Power Automate and Power Apps users (Microsoft Tech Community).
// Shared mailbox limits are from the Office 365 Outlook connector reference, read 2026-11-29.

const sendAsDenied: ErrorPage = {
  product: "Power Automate",
  published,
  updated: published,
  slug: "not-authorized-to-send-mail-on-behalf-of-sending-account",
  message: "You are not authorized to send mail on behalf of the specified sending account.",
  title: "Fix \"You are not authorized to send mail on behalf of the specified sending account\"",
  shortTitle: "Not authorized to send mail on behalf of the account",
  description: "Why Send an email (V2), SendEmailV2 in Power Apps and the shared mailbox action refuse to send from another address, and the mailbox permissions, connection and flow setup that fix it.",
  keywords: [
    "You are not authorized to send mail on behalf of the specified sending account",
    "Send an email V2 From not working",
    "Power Automate send as shared mailbox",
    "Send email from shared mailbox error",
    "Power Apps send email from another address"
  ],
  quickAnswer: "The email was set to come from an address that the connection's account isn't allowed to send as. Leave From (Send as) empty to send as the connection's own account. To send as a shared mailbox, give that account Send As permission on the mailbox, use Send an email from a shared mailbox (V2), and allow about two hours for new permissions to apply. You can't send as another person's own mailbox unless an admin gives the account that right.",
  variants: [
    "You are not authorized to send mail on behalf of the specified sending account"
  ],
  meaning: [
    p("Exchange checks every email against the mailbox it claims to come from. The Office 365 Outlook connection signs in as one account, the flow owner's or the app user's. If **From (Send as)**, or the shared mailbox address, is a mailbox that account has no right to send from, Exchange refuses the email.")
  ],
  causes: [
    table(
      ["Cause", "Typical setup", "Fix"],
      ["From set to the person who submitted something", "A flow sends as the form responder or the item's creator", "Send from the flow owner or a shared mailbox, and put that person in Reply To or the body"],
      ["Missing Send As permission on a shared mailbox", "Send an email from a shared mailbox (V2) with a new mailbox", "An admin grants Send As, and Full Access to read it. Wait about two hours"],
      ["The mailbox was converted from a personal one", "An old user mailbox turned into a shared mailbox", "Microsoft says the shared mailbox action doesn't work for these. Use a mailbox created as shared"],
      ["A Microsoft 365 group address", "The team's group email in the shared mailbox field", "A group address can't be used as a shared mailbox address. Use a real shared mailbox"],
      ["Every app user sends as a shared mailbox", "SharedMailboxSendEmailV2 in Power Apps", "Each user needs the permission, because the app uses their own connection. Or send from a flow"]
    )
  ],
  fixes: [
    code(`// Power Automate: Send an email from a shared mailbox (V2)
Original Mailbox Address: helpdesk@contoso.com
To: @{triggerOutputs()?['body/Author/Email']}

// Power Apps
Office365Outlook.SharedMailboxSendEmailV2(
    "helpdesk@contoso.com",
    txtTo.Text,
    "Your ticket",
    "<p>We've received your request.</p>"
)`, "Send from a shared mailbox"),
    p("If the permission was only just granted and it still fails, remove and add the Office 365 Outlook connection again. Microsoft suggests this for newly created users who get connection errors with a shared mailbox.")
  ],
  prevention: [
    ul(
      "Send automated emails from a shared mailbox made for the purpose, with permission granted to the account the flow uses.",
      "Don't put a customer's or a requester's address in From. Use Reply To, so replies still reach them.",
      "Record which mailbox each flow sends from and who granted the permission, so a staff change doesn't break it."
    )
  ],
  faqs: [
    {
      question: "Can Power Automate send an email as another user?",
      answer: "Only if the connection's account has Send As or Send on Behalf permission on that user's mailbox, which an Exchange admin has to grant. Otherwise you get \"You are not authorized to send mail on behalf of the specified sending account\"."
    },
    {
      question: "How long does a shared mailbox permission take to work?",
      answer: "Microsoft says new shared mailbox permissions can take about two hours to replicate. Try again after that, and reconnect the Office 365 Outlook connection if it still fails."
    }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/power-apps-send-email-office-365-outlook", label: "Send email from Power Apps" },
    { href: "/guides/power-automate-outlook-quick-start", label: "Office 365 Outlook in Power Automate" }
  ],
  relatedErrors: ["specified-object-was-not-found-in-the-store"],
  sources: [
    learnDoc("connectors/office365", "Office 365 Outlook connector reference"),
    canvasDoc("connections/connection-office365-outlook", "Connect to Office 365 Outlook from Power Apps")
  ]
};

// The message is the SharePoint wording reported by Power Automate users. The actions and their conflict
// setting are from the SharePoint connector reference, read 2026-11-29.

const sharePointFileExists: ErrorPage = {
  product: "Power Automate",
  published,
  updated: published,
  slug: "sharepoint-file-already-exists-copy-move-power-automate",
  message: "A file with the name Shared Documents/Archive/Contract.pdf already exists.",
  title: "Fix \"A file with the name ... already exists\" in a SharePoint copy, move or rename",
  shortTitle: "SharePoint: a file with the name already exists",
  description: "Why Move file, Copy file, Create file and a rename fail when the destination already has a file of that name, and how to choose Replace, a new name or your own handling instead.",
  keywords: [
    "A file with the name already exists Power Automate",
    "Move file already exists SharePoint",
    "Copy file already exists Power Automate",
    "If another file is already there",
    "SharePoint rename file already exists flow"
  ],
  quickAnswer: "The destination folder already has a file with that name. In Move file and Copy file, If another file is already there is set to Fail this action, so the action stops. Pick Replace to overwrite, or the option that moves or copies it with a new name to keep both. When you rename a file, check the new name isn't taken, or add something unique such as a date or ID.",
  variants: [
    "A file with the name /sites/Finance/Shared Documents/Archive/Contract.pdf already exists. It was last modified by ..."
  ],
  meaning: [
    p("A folder can't hold two files with the same name. When an action would create a second one, SharePoint refuses and names the path that is already taken. The message is about the destination, not about the file you are moving.")
  ],
  causes: [
    table(
      ["Cause", "Where", "Fix"],
      ["If another file is already there is Fail this action", "Move file, Copy file, Move folder, Copy folder", "Choose Replace or the new name option, or handle the failure on purpose"],
      ["The flow ran twice for the same file", "A trigger that fires again after the move or copy", "Add a trigger condition, or move to a different library"],
      ["A rename to a name that's taken", "Send an HTTP request to SharePoint, or Update file properties on the file name", "Add a date or the item ID to the new name"],
      ["Create file with a fixed name", "A file name such as `report.csv` on every run", "Put a timestamp in the name, or update the existing file instead"]
    ),
    note("If the name is clearly free, check the folder for a hidden or recently deleted file, and whether another flow run created the file a moment earlier.")
  ],
  fixes: [
    code(`// A name that can't clash
@{formatDateTime(utcNow(), 'yyyyMMdd-HHmmss')}-@{triggerOutputs()?['body/{FilenameWithExtension}']}`, "File Name with a timestamp"),
    p("To handle the clash yourself, keep **Fail this action**, add a step after it, and set that step's **Run after** to **has failed**. It can rename the file, notify someone, or log it."),
    tool("power-automate-expression-builder", "Build the expression for a unique file name from the date and the original name.")
  ],
  prevention: [
    ul(
      "Decide what should happen to duplicates and set If another file is already there to match.",
      "Include a date or an ID in names the flow creates.",
      "Make sure a move can't start the same flow again."
    )
  ],
  faqs: [
    {
      question: "How do I overwrite a file when moving it in Power Automate?",
      answer: "In Move file, set If another file is already there to Replace. The file at the destination is overwritten."
    },
    {
      question: "How do I keep both files?",
      answer: "Choose the option to move or copy with a new name. SharePoint adds a number to the new file's name."
    }
  ],
  relatedTools: ["power-automate-expression-builder", "trigger-condition-builder"],
  relatedPatterns: ["move-copy-sharepoint-files-rename-conflict-power-automate"],
  relatedLinks: [{ href: "/guides/power-automate-copy-move-sharepoint-files", label: "Copy or move SharePoint files" }],
  relatedErrors: ["sharepoint-file-not-found-404-power-automate"],
  sources: [learnDoc("connectors/sharepointonline", "SharePoint connector reference")]
};

const childEmbeddedConnections: ErrorPage = {
  product: "Power Automate",
  published,
  updated: published,
  slug: "child-workflows-only-support-embedded-connections",
  message: "Workflow cannot be used as a child workflow because child workflows only support embedded connections.",
  title: "Fix \"child workflows only support embedded connections\" in Run a Child Flow",
  shortTitle: "Child workflows only support embedded connections",
  description: "Why a parent flow can't save or run Run a Child Flow when the child uses run-only user connections, and how to set the child's connections to Use this connection.",
  keywords: [
    "child workflows only support embedded connections",
    "Workflow cannot be used as a child workflow",
    "Run a Child Flow error",
    "Update the child flow for action to not use run-only user connections",
    "Power Automate child flow connections"
  ],
  quickAnswer: "The child flow is set to use connections provided by the run-only user, and a parent can't pass its connections down. Open the child flow's details page, select Edit on Run only users, change each connection to Use this connection, and save. Then save or run the parent again.",
  variants: ["Update the child flow for action to not use run-only user connections."],
  meaning: [
    p("A child flow runs with connections stored in the child itself, which Microsoft calls embedded connections. When a connection in the child is set to **Provided by run-only user**, there's nothing for the parent to use, so the flow can't be called as a child. The second message is how the Flow Checker in the parent reports the same problem.")
  ],
  causes: [
    table(
      ["Cause", "Fix"],
      ["A connection under Run only users is Provided by run-only user", "Change it to Use this connection"],
      ["The child was first built for a Power Apps button, where run-only connections are common", "Keep a separate copy for the app, or switch it to embedded connections"],
      ["A new connector was added to the child after it was set up", "Check Run only users again, since each connection has its own setting"]
    )
  ],
  fixes: [
    ol(
      "Open the child flow's details page.",
      "In the **Run only users** card, select **Edit**.",
      "For every connection listed, choose **Use this connection** and pick a connection.",
      "Select **Save**, then save or rerun the parent flow."
    ),
    note("Built-in actions and the Dataverse connector don't need this change. Everything else does."),
    p("The child now acts as the owner of those connections. Use a service account's connection if the steps shouldn't depend on one person.")
  ],
  prevention: [
    ul(
      "Set up Run only users when you first build a child flow, before adding it to a parent.",
      "Use connection references in the solution so each environment can map them to the right connection on import."
    ),
    tool("deployment-settings-generator", "Write the deployment settings file that maps the child's connection references in each environment.")
  ],
  faqs: [
    {
      question: "What is an embedded connection in Power Automate?",
      answer: "A connection saved in the flow itself, set to Use this connection under Run only users. Child flows can only use these, because the parent can't hand them its own connections."
    },
    {
      question: "Can a child flow run as the user who started the parent?",
      answer: "No. The child uses its embedded connections, so it acts as the owner of those connections."
    }
  ],
  relatedTools: ["deployment-settings-generator"],
  relatedPatterns: [],
  relatedLinks: [{ href: "/guides/power-automate-child-flows-run-a-child-flow", label: "Child flows with Run a Child Flow" }],
  relatedErrors: ["missingconnectionreference-connection-reference-was-not-given-by-invoker", "invokerconnectionoverridefailed-power-apps-flow"],
  sources: [automateDoc("create-child-flows", "Create child flows")]
};

const spRestPropertyMissing: ErrorPage = {
  product: "Power Automate",
  published,
  updated: published,
  slug: "sharepoint-rest-property-does-not-exist-on-type",
  message: "The property 'Status' does not exist on type 'SP.Data.RequestsListItem'. Make sure to only use property names that are defined by the type.",
  title: "Fix \"The property does not exist on type\" in Send an HTTP request to SharePoint",
  shortTitle: "SharePoint REST: the property does not exist on type",
  description: "Why a SharePoint REST create or update fails with \"The property ... does not exist on type\", and how to fix the column name, the __metadata block or the JSON style.",
  keywords: [
    "The property does not exist on type SP.Data",
    "Make sure to only use property names that are defined by the type",
    "Send an HTTP request to SharePoint property does not exist",
    "SharePoint REST update item error",
    "__metadata type SharePoint REST"
  ],
  quickAnswer: "The body uses a name SharePoint doesn't know for that type. Usually it's a display name instead of the internal name, such as Request Number instead of Request_x0020_Number, or a lookup or person column without Id on the end. It also happens when __metadata is written with one underscore. Use the column's internal name, and make the body match the odata style in your headers.",
  variants: [
    "The property '_metadata' does not exist on type 'SP.Data.RequestsListItem'. Make sure to only use property names that are defined by the type.",
    "The property 'Title' does not exist on type 'SP.List'. Make sure to only use property names that are defined by the type."
  ],
  meaning: [
    p("SharePoint checks every name in the JSON body against the type it's creating or updating. For list items the type is named after the list, such as `SP.Data.RequestsListItem`. Any name that isn't a field of that type stops the request, and the message names the first one it found.")
  ],
  causes: [
    table(
      ["Cause", "Example", "Fix"],
      ["A display name", "`Request Number`", "Use the internal name, such as `Request_x0020_Number`"],
      ["A lookup or person column by its plain name", "`AssignedTo`", "Send the ID in `AssignedToId`"],
      ["One underscore in metadata", "`_metadata`", "Write `__metadata`, with two underscores"],
      ["`__metadata` with nometadata headers", "Content-Type `odata=nometadata` and a `__metadata` block", "Drop the block, or switch both headers to `odata=verbose`"],
      ["The wrong type in `__metadata`", "A type built from a list's new name", "Read `ListItemEntityTypeFullName` from the list"],
      ["A column from another list or a deleted column", "A name copied from a different flow", "Check the list's fields"]
    )
  ],
  fixes: [
    code(`// Find the internal names
GET _api/web/lists/getbytitle('Requests')/fields?$select=Title,InternalName&$filter=Hidden eq false

// Find the item type (for odata=verbose)
GET _api/web/lists/getbytitle('Requests')?$select=ListItemEntityTypeFullName`, "Two GET requests"),
    code(`{
  "Request_x0020_Number": "REQ-0042",
  "AssignedToId": 12
}`, "A nometadata body with internal names"),
    tool("sharepoint-internal-name-helper", "Turn a display name into the internal name SharePoint usually gives it.")
  ],
  prevention: [
    ul(
      "Use the same odata style in Accept and Content-Type.",
      "Copy internal names from the list's fields rather than typing them from the form.",
      "Build the request with a tool and test it on one item first."
    ),
    tool("sharepoint-http-request-builder", "Build the method, Uri, headers and body for a SharePoint REST call.")
  ],
  faqs: [
    {
      question: "How do I find a SharePoint column's internal name?",
      answer: "Open the column's settings in the list and look at the end of the page URL after Field=, or send a GET request to the list's fields and read InternalName."
    },
    {
      question: "Do I need __metadata in the body?",
      answer: "Only with odata=verbose. With Accept and Content-Type set to application/json;odata=nometadata, leave it out."
    }
  ],
  relatedTools: ["sharepoint-http-request-builder", "sharepoint-internal-name-helper"],
  relatedPatterns: ["send-http-request-to-sharepoint-power-automate"],
  relatedLinks: [{ href: "/guides/power-automate-send-http-request-to-sharepoint", label: "Send an HTTP request to SharePoint" }],
  relatedErrors: ["column-does-not-exist-deleted-by-another-user"],
  sources: [
    learnDoc("sharepoint/dev/sp-add-ins/working-with-lists-and-list-items-with-rest", "Working with lists and list items with REST"),
    learnDoc("sharepoint/dev/business-apps/power-automate/guidance/working-with-send-sp-http-request", "Working with the SharePoint Send HTTP Request flow action")
  ]
};

const rdpConsentRequired: ErrorPage = {
  product: "Desktop flows",
  published: "2026-11-29",
  updated: "2026-11-29",
  slug: "msentraremotedesktopappconsentrequired-desktop-flow",
  message: "MSEntraRemoteDesktopAppConsentRequired",
  title: "Fix the remote desktop app consent error in an unattended desktop flow",
  shortTitle: "Desktop flow: remote desktop app consent required",
  description: "Why an unattended desktop flow fails with a remote desktop app consent error when it signs in with Microsoft Entra ID, and the two admin settings that fix it.",
  keywords: [
    "MSEntraRemoteDesktopAppConsentRequired",
    "unattended desktop flow Entra ID consent",
    "desktop flow certificate based authentication",
    "desktop flow NLA Microsoft Entra",
    "Power Automate unattended RDP consent"
  ],
  quickAnswer: "Unattended runs sign in to the machine through a remote desktop session. When that sign-in uses Microsoft Entra ID, with certificate-based authentication or a username and password with Network Level Authentication, Windows asks for consent to the remote desktop app, and nobody is there to give it. An admin needs to enable Microsoft Entra authentication for RDP and hide the consent prompt, both only for the app ID a4a365df-50f1-4397-bc59-1a1564b8bb9c.",
  variants: [],
  meaning: [
    p("Power Automate creates a remote desktop session to run an unattended desktop flow. With Microsoft Entra sign-in, the remote desktop app needs consent for each target device. In an unattended run there's no one to accept the prompt, so the run fails with this code.")
  ],
  causes: [
    table(
      ["Cause", "Fix"],
      ["Microsoft Entra authentication for RDP isn't enabled for the app", "Enable it for app ID a4a365df-50f1-4397-bc59-1a1564b8bb9c"],
      ["The consent prompt is still shown for the device", "Hide the consent prompt for the device group that holds the machine, for the same app ID"],
      ["An old Power Automate for desktop version with a password and NLA", "Use version 2.50 or later"]
    )
  ],
  fixes: [
    ol(
      "In Microsoft Entra ID, enable Microsoft Entra authentication for RDP, only for the app ID a4a365df-50f1-4397-bc59-1a1564b8bb9c (MSRDspId).",
      "Hide the consent prompt dialog for a device group that contains the machine, again only for that app ID.",
      "For a username and password with NLA, make sure the machine runs Power Automate for desktop 2.50 or later and can reach the Power Automate endpoints, including config.edge.skype.com.",
      "Run the cloud flow again."
    ),
    note("These are tenant settings that need an admin with rights in Microsoft Entra ID. Microsoft's Azure Virtual Desktop single sign-on article has the steps for both.")
  ],
  prevention: [
    ul(
      "Set up both settings before moving a machine to Entra sign-in for unattended runs.",
      "Put RPA machines in their own device group, so the consent setting only covers them."
    )
  ],
  faqs: [
    {
      question: "What does the remote desktop app consent error mean in a desktop flow?",
      answer: "The unattended run tried to sign in to the machine with Microsoft Entra ID through remote desktop, and the remote desktop app hasn't been given consent for that device. An admin must enable Entra authentication for RDP and hide the consent prompt for that app."
    }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [{ href: "/guides/power-automate-desktop-flows-getting-started", label: "Desktop flows: getting started" }],
  relatedErrors: ["sessioncreationtimeout-desktop-flow", "windowsidentityincorrect-credentials-invalid-desktop-flow"],
  sources: [automateDoc("desktop-flows/run-unattended-desktop-flows", "Run unattended desktop flows")]
};

const officeScriptPayload: ErrorPage = {
  product: "Power Automate",
  published: "2026-11-29",
  updated: "2026-11-29",
  slug: "office-scripts-response-payload-size-exceeded-limit",
  message: "The response payload size has exceeded the limit.",
  title: "Fix \"The response payload size has exceeded the limit\" in an Office Script",
  shortTitle: "Office Scripts: response payload size exceeded",
  description: "Why an Office Script fails with \"The response payload size has exceeded the limit\" when it reads or writes a lot of Excel data, and how to work in smaller blocks.",
  keywords: [
    "The response payload size has exceeded the limit",
    "Office Scripts payload size limit",
    "Run script payload exceeded Power Automate",
    "Office Scripts 5MB limit",
    "getValues too large Office Scripts"
  ],
  quickAnswer: "A single call between the script and the workbook moved more than 5 MB, or touched a range of more than five million cells. It usually comes from reading a whole sheet or table with getValues, or writing it back with setValues, in one go. Read and write in blocks of rows instead, and only the columns you need.",
  variants: [],
  meaning: [
    p("Excel on the web limits each request and response between a script and the workbook to 5 MB, and a range to five million cells. The limit is per call, not for the whole script, so the same data split into smaller calls works.")
  ],
  causes: [
    table(
      ["Cause", "Fix"],
      ["`getUsedRange().getValues()` on a large sheet", "Read the rows in blocks, such as 5,000 at a time"],
      ["`setValues` with the whole result at once", "Write it back in blocks"],
      ["Reading every column when you need a few", "Get only the columns you use, for example with getColumnByName"],
      ["Long text or many formulas in the cells", "Use smaller blocks, since each cell carries more data"]
    )
  ],
  fixes: [
    code(`function main(workbook: ExcelScript.Workbook) {
  const sheet = workbook.getWorksheet("Data");
  const used = sheet.getUsedRange();
  const rowCount = used.getRowCount();
  const colCount = used.getColumnCount();
  const blockSize = 5000;
  for (let start = 0; start < rowCount; start += blockSize) {
    const rows = Math.min(blockSize, rowCount - start);
    const block = used.getCell(start, 0).getResizedRange(rows - 1, colCount - 1);
    const values = block.getValues();
    // ... work with this block ...
  }
}`, "Read in blocks"),
    note("Lower the block size if it still fails. Wide rows or long text need smaller blocks.")
  ],
  prevention: [
    ul(
      "Never read or write a whole large sheet in one call.",
      "Move only the columns the script needs.",
      "For very large data, consider keeping it in a table or list the flow can page through instead of one workbook."
    )
  ],
  faqs: [
    {
      question: "What is the Office Scripts payload limit?",
      answer: "Each request and response between a script and the workbook can be at most 5 MB, and a range at most five million cells."
    }
  ],
  relatedTools: [],
  relatedPatterns: ["office-scripts-run-script-excel-power-automate"],
  relatedLinks: [{ href: "/guides/power-automate-office-scripts-run-script", label: "Office Scripts with Run script" }],
  relatedErrors: [],
  sources: [learnDoc("office/dev/scripts/testing/platform-limits", "Platform limits and requirements with Office Scripts")]
};

const aiBuilderQuota: ErrorPage = {
  product: "Power Automate",
  published: "2026-11-30",
  updated: "2026-11-30",
  slug: "ai-builder-credits-consumed-quota-exceeded",
  message: "All AI Builder credits in this environment have been consumed",
  title: "Fix \"All AI Builder credits in this environment have been consumed\"",
  shortTitle: "AI Builder credits consumed",
  description: "Why AI Builder actions in a flow or app fail with QuotaExceeded, EntitlementNotAvailable or \"All AI Builder credits in this environment have been consumed\", and how to get capacity back, including the November 2026 move to Copilot Credits.",
  keywords: [
    "All AI Builder credits in this environment have been consumed",
    "AI Builder QuotaExceeded",
    "AI Builder EntitlementNotAvailable",
    "AI Builder NoCapacity",
    "Credit usage exceeds allocation AI Builder"
  ],
  quickAnswer: "The environment has used more AI Builder credits this month than it has, and there are no Copilot Credits to fall back on, so AI Builder actions are blocked. Allocate AI Builder credits or Copilot Credits to the environment in the Power Platform admin center, or turn on Copilot Credit pay-as-you-go for it. Usage resets on the first of the month.",
  variants: ["QuotaExceeded", "EntitlementNotAvailable", "NoCapacity", "No capacity was found", "Credit usage exceeds allocation"],
  meaning: [
    p("AI Builder actions in Power Apps and Power Automate use AI Builder credits first, then Copilot Credits. When the computed monthly usage is above the AI Builder credits available to the environment and there are no Copilot Credits either, runs are blocked and the flow editor shows this message."),
    p("Usage is computed about once a day and can lag by several days, so an environment can run over for a while and then be blocked all at once.")
  ],
  causes: [
    table(
      ["Cause", "Fix"],
      ["No credits are allocated to the environment, and none are left unallocated at tenant level", "Allocate AI Builder credits or Copilot Credits to the environment"],
      ["The environment's allocation is smaller than this month's usage", "Allocate enough to cover the whole gap, or move credits from another environment"],
      ["Seeded credits from premium licenses ended with the contract term", "Since 1 November 2026 new and renewed licenses don't include them. Buy Copilot Credits"],
      ["A flow processes far more pages than expected", "Use the Pages input to read only the pages you need, and add trigger conditions so the flow runs on the right files only"]
    )
  ],
  fixes: [
    ol(
      "In the Power Platform admin center, check the environment's AI Builder and Copilot Credit allocation, and compare it with the AI Builder consumption report.",
      "Allocate more AI Builder credits from the tenant or from another environment, if you still have them.",
      "Otherwise, allocate Copilot Credits to the environment, or allow Copilot Credit pay-as-you-go for it.",
      "Resubmit the failed runs once the environment has capacity."
    ),
    note("New customers can't buy AI Builder capacity add-ons since 1 November 2025. Existing add-on customers can keep using and renewing theirs until their contract ends.")
  ],
  prevention: [
    ul(
      "Size the allocation for your busiest month. Unused credits don't roll over.",
      "Check the consumption report monthly for flows that use more than expected.",
      "Set the Pages input on invoice and receipt actions, since they're charged per page."
    )
  ],
  faqs: [
    {
      question: "What does QuotaExceeded mean in AI Builder?",
      answer: "The environment used more AI Builder credits this month than it has, and there are no Copilot Credits to fall back on, so AI Builder runs are blocked."
    },
    {
      question: "When do AI Builder credits reset?",
      answer: "Usage resets on the first day of each month. Unused credits don't carry over."
    }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [{ href: "/guides/power-automate-ai-builder-invoices-receipts-text", label: "AI Builder in Power Automate" }],
  relatedErrors: [],
  sources: [
    learnDoc("ai-builder/credit-management", "Licensing and AI Builder credits"),
    learnDoc("ai-builder/administer-licensing", "AI Builder licensing overview"),
    learnDoc("ai-builder/endofaibcredits", "End of AI Builder credits")
  ]
};

const cannotDeleteAssociation: ErrorPage = {
  product: "Dataverse",
  published: "2026-11-30",
  updated: "2026-11-30",
  slug: "object-you-tried-to-delete-is-associated-with-another-object-dataverse",
  message: "The object you tried to delete is associated with another object and cannot be deleted.",
  title: "Fix \"The object you tried to delete is associated with another object\" in Dataverse",
  shortTitle: "Dataverse: object is associated, cannot be deleted",
  description: "Why deleting a Dataverse row fails with CannotDeleteDueToAssociation, \"The object you tried to delete is associated with another object and cannot be deleted\", and how to find the related rows and delete safely.",
  keywords: [
    "The object you tried to delete is associated with another object and cannot be deleted",
    "CannotDeleteDueToAssociation",
    "0x80040227",
    "Dataverse restrict delete",
    "Dataverse cannot delete row related records"
  ],
  quickAnswer: "Another row still points at the one you're deleting through a relationship set to Restrict Delete, so Dataverse refuses. Find the child rows through the relationship named in the message, then delete them, move them to another parent, or clear their lookup, and delete the parent again. Change the relationship behaviour only if orphaned or cascaded children are really what you want.",
  variants: ["CannotDeleteDueToAssociation", "0x80040227", "-2147220953"],
  meaning: [
    p("Every one-to-many relationship has a delete behaviour. With Restrict, Dataverse won't delete a parent row while child rows still have it in their lookup, so children don't end up pointing at nothing. The message is the CannotDeleteDueToAssociation error, code 0x80040227, and the text after it usually names the relationship.")
  ],
  causes: [
    table(
      ["Where you see it", "Typical cause"],
      ["Deleting a row in a model-driven app", "The row still has related rows, such as a category used by products"],
      ["Remove or Patch in a canvas app", "Same rule. The app shows the Dataverse error"],
      ["Delete a row in Power Automate", "The flow deletes parents before their children"],
      ["Removing a lookup value or reference data in bulk", "Several tables point at the rows being removed"]
    )
  ],
  fixes: [
    ol(
      "Read the relationship name in the message, or open the table's **Relationships** area and look for a relationship whose delete behaviour is Restrict.",
      "Open the parent row's **Related** tab, or a view of the child table filtered on the lookup, to list the child rows.",
      "Delete those rows, move them to another parent, or clear their lookup, whichever fits the data.",
      "Delete the parent row again."
    ),
    p("In a flow, delete in order: list and delete the children first, then the parent. In a canvas app, check for children before offering a delete button."),
    code(`If(
    IsEmpty(Filter(Products, Category.Category = galCategories.Selected.Category)),
    Remove(Categories, galCategories.Selected),
    Notify("This category is still used by products. Move them first.", NotificationType.Warning)
)`, "Check for children before Remove in Power Fx"),
    note("Changing the relationship to Parental deletes every child row along with the parent, and Remove Link leaves the children with an empty lookup. Both work, but only change it when that's what the business wants.")
  ],
  prevention: [
    ul(
      "Choose each relationship's delete behaviour on purpose when you create it.",
      "For reference data such as categories, deactivate rows instead of deleting them.",
      "Hide or disable delete buttons for rows that still have children."
    )
  ],
  faqs: [
    {
      question: "What does CannotDeleteDueToAssociation mean in Dataverse?",
      answer: "The row you're deleting still has related rows through a relationship whose delete behaviour is Restrict, so Dataverse blocks the delete."
    },
    {
      question: "How do I delete a Dataverse row that has related records?",
      answer: "Delete or reassign the related rows first, or clear their lookup, and then delete the parent. Or change the relationship to Parental if the children should be deleted with it."
    }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [{ href: "/guides/dataverse-table-relationships-lookups-cascade", label: "Dataverse table relationships" }],
  relatedErrors: ["entity-with-id-does-not-exist-dataverse"],
  sources: [
    learnDoc("power-apps/maker/data-platform/create-edit-entity-relationships", "Dataverse table relationships"),
    learnDoc("power-apps/developer/data-platform/reference/web-service-error-codes", "Dataverse web service error codes")
  ]
};

const chartRecordLimit: ErrorPage = {
  product: "Power Apps",
  published: "2026-11-30",
  updated: "2026-11-30",
  slug: "maximum-record-limit-exceeded-model-driven-chart",
  message: "The maximum record limit is exceeded. Reduce the number of records.",
  title: "Fix \"The maximum record limit is exceeded\" on a model-driven chart or dashboard",
  shortTitle: "Model-driven chart: maximum record limit exceeded",
  description: "Why a model-driven app chart or dashboard shows \"The maximum record limit is exceeded. Reduce the number of records.\", the 50,000-row limit behind it, and how to filter views or move the report to Power BI.",
  keywords: [
    "The maximum record limit is exceeded. Reduce the number of records",
    "The maximum row limit is exceeded",
    "model-driven chart 50000 limit",
    "dashboard maximum record limit exceeded",
    "Dataverse chart too many records"
  ],
  quickAnswer: "Charts and dashboard components in model-driven apps only run over views that return fewer than 50,000 rows. Your chart's view returns more, so the chart shows this message instead. Filter the view down, for example to this quarter or to the user's own rows, or build the report in Power BI if people really need totals over every row.",
  variants: ["The maximum row limit is exceeded. Reduce the number of rows"],
  meaning: [
    p("A model-driven chart has no data of its own. It aggregates whatever view is selected under it. To keep apps fast, charts and dashboard lists only work when that view returns fewer than 50,000 rows. Once the table grows past that, a chart that used to work starts showing this message.")
  ],
  causes: [
    table(
      ["Where you see it", "Typical cause"],
      ["A chart beside a view", "The user picked a broad view, such as All Requests, on a big table"],
      ["A system dashboard", "A chart or list uses a view with no date or owner filter"],
      ["After months of use", "The table grew past 50,000 rows and the view never had a filter"]
    )
  ],
  fixes: [
    ol(
      "Find the view the chart runs over. On a dashboard, open the component's properties to see its **View**.",
      "Add a filter that keeps it under 50,000 rows, such as Created On in the last 90 days, Status equals Active, or Owner equals current user.",
      "Select **Save and publish**, and point dashboard components at the filtered view.",
      "Make the filtered view the default for the table if users usually open the chart from there."
    ),
    p("If people need totals across every row, such as all requests ever, build that report in Power BI on Dataverse and embed it in the app instead of using a chart.")
  ],
  prevention: [
    ul(
      "Give every view used by a chart or dashboard a time-based or owner filter from the start.",
      "Name views after their filter, such as \"Requests created this quarter\", so users know what they're charting.",
      "Archive or deactivate old rows you no longer report on."
    )
  ],
  faqs: [
    {
      question: "What is the record limit for model-driven charts?",
      answer: "Charts and dashboard components work over views that return fewer than 50,000 rows. Larger views show the maximum record limit message."
    },
    {
      question: "How do I fix the maximum record limit exceeded error on a dashboard?",
      answer: "Add filters to the view each dashboard component uses, such as a date range or active rows only, so it returns fewer than 50,000 rows. For totals over everything, use Power BI."
    }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/model-driven-views-charts-dashboards", label: "Model-driven views, charts and dashboards" },
    { href: "/guides/power-bi-power-apps-power-automate-integration", label: "Power BI with Power Apps and Power Automate" }
  ],
  relatedErrors: [],
  sources: [
    learnDoc("power-apps/maker/model-driven-apps/create-edit-system-chart", "Create or edit a model-driven app system chart"),
    learnDoc("power-apps/maker/model-driven-apps/reporting-considerations", "Reporting considerations")
  ]
};

const onSavePreventDefaultBpf: ErrorPage = {
  product: "Power Apps",
  published: "2026-12-01",
  updated: "2026-12-01",
  slug: "unable-to-save-form-data-onsave-preventdefault-business-process-flow",
  message: "Unable to save form data due to web resource registered onSave invoking preventDefault",
  title: "Fix \"Unable to save form data due to web resource registered onSave invoking preventDefault\"",
  shortTitle: "Form script preventDefault blocks stage change",
  description: "Why moving a business process flow stage on a model-driven form fails with \"Unable to save form data due to web resource registered onSave invoking preventDefault\", and how to move stage validation into an OnPreStageChange handler.",
  keywords: [
    "Unable to save form data due to web resource registered onSave invoking preventDefault",
    "preventDefault business process flow next stage",
    "OnPreStageChange preventDefault",
    "onSave preventDefault stage navigation error"
  ],
  quickAnswer: "Moving to the next stage of a business process flow saves the form first. A form script on On Save called preventDefault, so the save was cancelled and the stage move fails with this message. Put stage validation in an OnPreStageChange handler, which can cancel the stage move cleanly, and keep On Save checks for real saves.",
  variants: [],
  meaning: [
    p("When a user selects **Next Stage**, the form saves before the business process flow moves on. preventDefault in an On Save handler cancels that save, and the stage change can't continue without it, so the model-driven app shows this error instead of moving.")
  ],
  causes: [
    table(
      ["Where you see it", "Typical cause"],
      ["Selecting Next Stage or Set Active Stage", "An On Save validation script calls preventDefault"],
      ["Only on some records", "The On Save check only fails for certain values, such as a missing date"],
      ["After adding a business process flow to an old form", "An existing On Save script was written before the flow existed"]
    )
  ],
  fixes: [
    ol(
      "Open the form's **Form Libraries** and **Events** to find which On Save handler calls preventDefault.",
      "Move the checks that should stop a stage change into a function registered with addOnPreStageChange, as in the code below.",
      "In that handler, call preventDefault on the event arguments to stop the stage move, and show the reason with setFormNotification.",
      "Keep On Save checks only for rules that must block every save, and test Next Stage again."
    ),
    code(`window.Contoso ??= {};
window.Contoso.formOnLoad = (executionContext) => {
  const formContext = executionContext.getFormContext();
  formContext.data.process.addOnPreStageChange(Contoso.beforeStageChange);
};

window.Contoso.beforeStageChange = (executionContext) => {
  const formContext = executionContext.getFormContext();
  const args = executionContext.getEventArgs();
  if (args.getDirection() === "Next" && !formContext.getAttribute("contoso_approverid").getValue()) {
    formContext.ui.setFormNotification("Pick an approver before moving on.", "ERROR", "stageCheck");
    args.preventDefault();   // stays on the current stage
  } else {
    formContext.ui.clearFormNotification("stageCheck");
  }
};`, "Validate in OnPreStageChange instead"),
    note("When OnPreStageChange cancels a move, the stage stays put, the form isn't saved and stays dirty, and OnStageChange handlers don't run.")
  ],
  prevention: [
    ul(
      "Use OnPreStageChange for anything that should block moving stage.",
      "Use Required steps in the business process flow itself where a column just has to be filled.",
      "Test Next Stage whenever you add or change an On Save script on a form with a business process flow."
    )
  ],
  faqs: [
    {
      question: "Why can't I move to the next stage of my business process flow?",
      answer: "If you see the onSave preventDefault message, a form script cancelled the save that happens before a stage change. Move that validation into an OnPreStageChange handler."
    },
    {
      question: "How do I stop a business process flow stage change with JavaScript?",
      answer: "Register a handler with addOnPreStageChange on the form's process, and call preventDefault on its event arguments when the stage shouldn't change."
    }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/model-driven-form-javascript-onload-onchange", label: "Model-driven form JavaScript" },
    { href: "/guides/dataverse-business-process-flows", label: "Business process flows" }
  ],
  relatedErrors: [],
  sources: [
    learnDoc("power-apps/developer/model-driven-apps/clientapi/reference/save-event-arguments/preventdefault", "preventDefault (Client API reference)"),
    learnDoc("power-apps/developer/model-driven-apps/clientapi/reference/events/onprestagechange", "OnPreStageChange event (Client API reference)")
  ]
};

const bpfVirtualTable: ErrorPage = {
  product: "Power Apps",
  published: "2026-12-01",
  updated: "2026-12-01",
  slug: "business-process-flow-cannot-be-enabled-for-virtual-entity",
  message: "Business process flow cannot be enabled for Virtual Entity",
  title: "Fix \"Business process flow cannot be enabled for Virtual Entity\"",
  shortTitle: "Business process flow on a virtual table",
  description: "Why activating a business process flow fails with an unexpected error and the log says \"Business process flow cannot be enabled for Virtual Entity\", and what to use instead when your table is a Dataverse virtual table.",
  keywords: [
    "Business process flow cannot be enabled for Virtual Entity",
    "business process flow virtual table",
    "unexpected error activating business process flow",
    "0x80040216 business process flow"
  ],
  quickAnswer: "Dataverse virtual tables don't support business process flows. When you activate a flow that includes a virtual table, the maker sees an unexpected error, and the log shows this message with error code 0x80040216. Remove the virtual table from the flow's stages, or base the flow on a regular Dataverse table that holds the process data.",
  variants: [
    "Microsoft.Crm.CrmException: Business process flow cannot be enabled for Virtual Entity"
  ],
  meaning: [
    p("A business process flow stores its progress in Dataverse rows linked to the record it runs on. A virtual table's rows live in another system, such as SharePoint or SQL Server, so Dataverse can't attach a process to them. Activation stops with an \"unexpected error\", and the log file holds this message.")
  ],
  causes: [
    table(
      ["Where you see it", "Typical cause"],
      ["Activating a new business process flow", "The flow's primary table is a virtual table"],
      ["Activating after adding a stage", "A later stage uses a virtual table"],
      ["Importing a solution", "A flow in the solution points at a table that is virtual in this environment"]
    )
  ],
  fixes: [
    ol(
      "Open the business process flow and check the table on each stage.",
      "Remove any stage that uses a virtual table, then activate again.",
      "If the process really is about the external data, create a regular Dataverse table for the process, such as a request table, with a lookup or key that points at the external row.",
      "Run the business process flow on that regular table, and show the external data on its form."
    ),
    note("Other features that need Dataverse rows, such as auditing, charts and mobile offline, don't work on virtual tables either. See [Dataverse virtual tables](/guides/dataverse-virtual-tables-sharepoint-sql) for the full list.")
  ],
  prevention: [
    ul(
      "Check the limits of virtual tables before you plan processes on external data.",
      "Use virtual tables for reading and editing external rows, and regular tables for anything that tracks a process."
    )
  ],
  faqs: [
    {
      question: "Can I use a business process flow on a virtual table?",
      answer: "No. Virtual tables don't support business process flows. Run the flow on a regular Dataverse table that refers to the external row instead."
    },
    {
      question: "Why does activating my business process flow give an unexpected error?",
      answer: "One cause is a virtual table in the flow. Check the log for the message that business process flow cannot be enabled for Virtual Entity, and remove the virtual table from the flow's stages."
    }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/dataverse-virtual-tables-sharepoint-sql", label: "Dataverse virtual tables" },
    { href: "/guides/dataverse-business-process-flows", label: "Business process flows" }
  ],
  relatedErrors: [],
  sources: [
    learnDoc("power-apps/maker/data-platform/create-edit-virtual-entities", "Create and edit virtual tables")
  ]
};

const elasticDeepInsert: ErrorPage = {
  product: "Dataverse",
  published: "2026-12-01",
  updated: "2026-12-01",
  slug: "cannot-create-related-entities-elastic-table-deep-insert",
  message: "Cannot create related entities. Create has to be called individually for each entity.",
  title: "Fix \"Cannot create related entities. Create has to be called individually for each entity\"",
  shortTitle: "Deep insert on an elastic table",
  description: "Why creating a Dataverse row with its related rows in one request fails with \"Cannot create related entities\" on an elastic table, and how to create each row separately instead.",
  keywords: [
    "Cannot create related entities. Create has to be called individually for each entity",
    "elastic table deep insert",
    "Dataverse elastic table create related rows",
    "deep insert not supported elastic table"
  ],
  quickAnswer: "Elastic tables don't support deep insert, which is creating a row and its related rows in one request. Create the parent row first, then create each related row in its own request, setting its lookup to the parent. For large loads, use CreateMultiple per table instead of one nested request.",
  variants: [],
  meaning: [
    p("A deep insert sends a row together with related rows nested inside it, and Dataverse creates them all at once. Standard tables allow it. Elastic tables run on Azure Cosmos DB and don't support multi-row operations like this, so Dataverse rejects the request.")
  ],
  causes: [
    table(
      ["Where you see it", "Typical cause"],
      ["Web API POST", "The body nests related rows, or a collection of child rows, under the new row"],
      ["SDK for .NET", "The Entity passed to Create has RelatedEntities filled in"],
      ["Code reused from a standard table", "The table was later created as, or moved to, an elastic table"]
    )
  ],
  fixes: [
    ol(
      "Create the parent row on its own and keep the id it returns.",
      "Create each related row in a separate request, with its lookup set to the parent.",
      "For many related rows, send one CreateMultiple request per table.",
      "Handle failures yourself. Elastic tables have no multi-row transactions, so a failed child doesn't undo the parent."
    ),
    code(`POST [org]/api/data/v9.2/contoso_orders
{ "contoso_name": "Order 1001" }

POST [org]/api/data/v9.2/contoso_orderlines
{
  "contoso_name": "Line 1",
  "contoso_Order@odata.bind": "/contoso_orders(<order id>)"
}`, "Create rows one at a time (Web API)")
  ],
  prevention: [
    ul(
      "Check whether a table is elastic before reusing code written for standard tables.",
      "Don't rely on change sets or ExecuteTransaction for elastic tables. They run, but aren't all-or-nothing."
    )
  ],
  faqs: [
    {
      question: "Do Dataverse elastic tables support deep insert?",
      answer: "No. Create the parent row first, then create each related row in its own request."
    },
    {
      question: "Can I use a batch change set to create related rows in an elastic table?",
      answer: "The requests run, but elastic tables don't support transactions, so the change set isn't all-or-nothing. Handle partial failures in your code."
    }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/dataverse-elastic-tables-vs-standard-tables", label: "Elastic vs standard tables" },
    { href: "/guides/dataverse-table-relationships-lookups-cascade", label: "Dataverse table relationships" }
  ],
  relatedErrors: [],
  sources: [
    learnDoc("power-apps/developer/data-platform/elastic-tables", "Elastic tables for developers")
  ]
};

export const moreErrors: ErrorPage[] = [delegationWarning, sharePointFileNotFound, personMissingColumn, attachmentsDisabled, loadDataProblem, csvColumnsRequired, sendAsDenied, sharePointFileExists, childEmbeddedConnections, spRestPropertyMissing, rdpConsentRequired, officeScriptPayload, aiBuilderQuota, cannotDeleteAssociation, chartRecordLimit, onSavePreventDefaultBpf, bpfVirtualTable, elasticDeepInsert];
