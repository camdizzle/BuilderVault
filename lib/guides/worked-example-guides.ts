import { automateDoc, canvasDoc, code, learnDoc, note, ol, p, powerFxDoc, section, table, tool, ul, type Guide } from "./types";

// A walk-through that chains three tools. The formulas and the findings quoted below are what
// lib/tools/gallery-filter.ts and lib/tools/delegation-check.ts produce for these inputs, so keep
// them in step if either tool changes.

const published = "2026-11-28";

const builtFormula = `Sort(
    Filter(
        'Equipment Requests',
        StartsWith(Title, txtSearch.Text) &&
        (IsBlank(cmbStatus.Selected.Value) || Status.Value = cmbStatus.Selected.Value) &&
        (tglMine.Value = false || 'Requested By'.Email = User().Email) &&
        (IsBlank(dpFrom.SelectedDate) || Created >= dpFrom.SelectedDate) &&
        (IsBlank(dpTo.SelectedDate) || Created < DateAdd(dpTo.SelectedDate, 1, TimeUnit.Days))
    ),
    Created,
    SortOrder.Descending
)`;

const editedFormula = `Sort(
    Filter(
        'Equipment Requests',
        txtSearch.Text in Title &&
        (IsBlank(cmbStatus.Selected.Value) || Status.Value = cmbStatus.Selected.Value) &&
        (tglMine.Value = false || 'Requested By'.Email = User().Email) &&
        Year(Created) = Year(Today())
    ),
    Created,
    SortOrder.Descending
)`;

const fixedFormula = `Sort(
    Filter(
        'Equipment Requests',
        StartsWith(Title, txtSearch.Text) &&
        (IsBlank(cmbStatus.Selected.Value) || Status.Value = cmbStatus.Selected.Value) &&
        (tglMine.Value = false || 'Requested By'.Email = User().Email) &&
        Created >= Date(Year(Today()), 1, 1)
    ),
    Created,
    SortOrder.Descending
)`;

export const galleryToolsWorkedExample: Guide = {
  slug: "worked-example-gallery-formula-builder-formatter-delegation-checker",
  title: "Worked example: build a gallery formula, check it, and catch a delegation problem before release",
  shortTitle: "Worked example: build and check a gallery formula",
  description: "One SharePoint gallery from start to finish: write the Items formula with the gallery builder, read and check it in the Power Fx formatter, then use the delegation checker to catch and fix the two changes that would have quietly broken it on a large list.",
  eyebrow: "Worked examples",
  keywords: [
    "Power Apps gallery filter formula example",
    "check Power Apps formula delegation",
    "Power Apps SharePoint gallery search example",
    "Power Apps delegation warning gallery fix",
    "Power Fx formatter delegation check"
  ],
  published,
  updated: published,
  quickAnswer: "Generate the gallery's Items formula with the gallery search and filter builder, open it in the Power Fx formatter with the button under the result, and check the Delegation tab with SharePoint list picked. Do the same every time someone edits the formula. In this example a later edit added txtSearch.Text in Title and Year(Created) = Year(Today()). Both work on a small test list, and neither is delegated to SharePoint. The fix is StartsWith for the search and Created >= Date(Year(Today()), 1, 1) for the year.",
  sections: [
    section(
      "the-app",
      "The app",
      p("An IT team tracks equipment requests in a SharePoint list called **Equipment Requests**. It has a **Title** text column, a **Status** choice column, a **Requested By** person column and the built-in **Created** date. The list has a few thousand items, well past the 500-item data row limit, so anything SharePoint can't run would only look at the first 500."),
      p("The browse screen has these controls above a gallery named `galRequests`:"),
      table(
        ["Control", "Name", "What it does"],
        ["Text input", "`txtSearch`", "Search the title"],
        ["Combo box", "`cmbStatus`", "Show one status, or all when empty"],
        ["Toggle", "`tglMine`", "Show only my requests"],
        ["Two date pickers", "`dpFrom`, `dpTo`", "Show requests created in a date range"]
      )
    ),
    section(
      "build",
      "Step 1: write the formula with the gallery builder",
      tool("gallery-search-filter-builder", "Describe the search box and filters, pick the data source, and get a delegable Items formula plus the settings for each control."),
      p("In the builder, set these options:"),
      ul(
        "**Data source type:** SharePoint. **List name:** `Equipment Requests`. **Sort by column:** `Created`, newest first.",
        "**Search box:** `txtSearch`, searching the `Title` column.",
        "**Filter 1:** Choice column, from a dropdown. Column `Status`, control `cmbStatus`.",
        "**Filter 2:** Person, only my items. Column `Requested By`, toggle `tglMine`.",
        "**Filter 3:** Date column, between two date pickers. Column `Created`, from `dpFrom` to `dpTo`."
      ),
      p("The builder writes this for the gallery's **Items** property:"),
      code(builtFormula, "galRequests.Items"),
      p("It also gives the settings for the controls:"),
      code(`txtSearch.DelayOutput: true
cmbStatus.Items: Choices('Equipment Requests'.Status)`, "Control settings"),
      p("Each filter starts with a check on its control, such as `IsBlank(cmbStatus.Selected.Value) || ...`, so an empty control shows every item. Those checks don't depend on the row, so SharePoint still runs the whole formula. The builder's notes also explain why the search uses `StartsWith`: SharePoint can't run `Search` or the `in` operator, so the search matches the start of the title. Searching \"lap\" finds \"Laptop for new starter\" but not \"Replacement laptop\".")
    ),
    section(
      "check",
      "Step 2: read and check it in the formatter",
      p("Under the formula, choose **Check it in the Power Fx formatter**. The formatter opens with the formula already filled in. Nothing is sent to a server: the formula travels in the part of the link after the #, which browsers don't send."),
      tool("power-fx-formatter", "Format a formula, then read the Review, Delegation and Explain tabs underneath it."),
      ol(
        "Set **Data source** to SharePoint list, because delegation depends on the source.",
        "Open the **Delegation** tab. For this formula it reports no delegation problems for SharePoint list.",
        "Open the **Explain** tab and read the plain-English version. It is a quick check that the formula does what the screen promises, and it is handy to paste into the app's handover notes.",
        "Paste the formatted formula into the gallery's Items property in Power Apps Studio and confirm there is no yellow warning triangle."
      )
    ),
    section(
      "change",
      "Step 3: three months later, someone edits it",
      p("The team asks for two changes. Search should find a word anywhere in the title, and the date pickers should go, with the gallery showing only this year's requests. A maker makes the edit in Studio:"),
      code(editedFormula, "The edited Items formula"),
      p("It works when they test it, because the test copy of the list has 40 items. In production it would quietly search and filter only the first 500 items it downloads, so older matches and most of this year's requests would be missing with no error. Studio does show a delegation warning, but a yellow triangle on a formula that has just passed testing is easy to wave through.")
    ),
    section(
      "catch",
      "Step 4: catch it before it ships",
      p("Paste the edited formula into the formatter, with SharePoint list still picked, before publishing. The Delegation tab now lists two problems:"),
      table(
        ["Finding", "Suggested fix"],
        ["Year() inside Filter is not delegated to SharePoint list", "Compare the date column with a start and end date instead, such as `Created >= dStart && Created < dEnd`."],
        ["The \"in\" operator inside Filter is not delegated to SharePoint list", "Use `StartsWith`, or compare with `=` against each value joined with `||`."]
      ),
      p("To see the whole picture for the data source, paste the same formula into the delegation checker. It gives the same findings and lists what each source can run. The table answers the obvious next question: `in` and `Search` are delegated to Dataverse and SQL Server but not to SharePoint, while `Year` on a column isn't delegated to any of them."),
      tool("power-apps-delegation-checker", "Paste a formula, pick SharePoint, Dataverse, SQL Server or Excel, and see each part that won't run on the data source, with a fix.")
    ),
    section(
      "fix",
      "Step 5: fix it",
      p("The year filter has a delegable form. Move the date work off the column and compare `Created` with the first day of the year. `Year(Today())` is fine, because it doesn't involve a column:"),
      code(fixedFormula, "The fixed Items formula"),
      p("The contains search doesn't. On SharePoint there are two honest answers:"),
      ul(
        "Keep `StartsWith`, and set the search box's **HintText** to something like \"Search by the start of the title\" so users know how it works.",
        "If finding a word anywhere really matters, move the list to Dataverse. In the gallery builder, change **Data source type** to Dataverse and it writes a `Search` version instead, which Dataverse can run on the whole table."
      ),
      p("The team kept `StartsWith`. Pasting the fixed formula back into the formatter shows no delegation problems for SharePoint list again.")
    ),
    section(
      "test",
      "Step 6: prove it on the real list",
      p("The tools read the formula, not your data, so finish with Microsoft's own check. In Studio, open **Settings**, **General**, set **Data row limit** to 1 and use the screen. Anything delegated still returns the right items, and anything that isn't now returns at most one, which is hard to miss. Set the limit back to 500 when you are done."),
      note("Do this before each release, not just the first one. In this example the formula was correct on day one and broken by a reasonable change months later.")
    ),
    section(
      "which-tool",
      "What each tool is for",
      table(
        ["Tool", "Use it to", "It won't"],
        ["[Gallery search and filter builder](/tools/gallery-search-filter-builder)", "Write the first version of a search and filter formula, already delegable for your source", "Know about columns or rules you didn't describe to it"],
        ["[Power Fx formatter](/tools/power-fx-formatter)", "Make any formula readable, and get a quick delegation check while you edit", "See your column types, which also affect delegation"],
        ["[Delegation checker](/tools/power-apps-delegation-checker)", "See everything a data source can and can't run, with a fix for each problem", "Replace the warnings in Studio or the data row limit test"]
      )
    )
  ],
  faqs: [
    {
      question: "Why did the edited formula work in testing?",
      answer: "The test list had fewer items than the data row limit, so Power Apps downloaded every item and filtered them in the app. The same formula on a list past the limit only looks at the first 500 items, or up to 10,000 if the limit is raised, and leaves the rest out without an error."
    },
    {
      question: "How do I filter a SharePoint gallery to this year without a delegation warning?",
      answer: "Compare the date column with the first day of the year, for example Created >= Date(Year(Today()), 1, 1). Year(Today()) is fine because it doesn't involve a column. Year(Created) isn't delegated, because a function is applied to the column."
    },
    {
      question: "Can I search for a word anywhere in a SharePoint column without delegation problems?",
      answer: "Not on a large list. SharePoint can't run Search or the in operator, only StartsWith, which matches the start of the text. If you need a contains search over many items, Dataverse and SQL Server can run Search."
    },
    {
      question: "Does the formatter send my formula anywhere?",
      answer: "No. The formatter and the delegation check run in your browser. A link from another tool carries the formula after the # in the address, which browsers don't send to the server."
    }
  ],
  relatedTools: ["gallery-search-filter-builder", "power-fx-formatter", "power-apps-delegation-checker"],
  relatedPatterns: ["avoid-delegation-warnings-sharepoint-filters", "delegation-safe-date-range-filter", "power-apps-search-with-multiple-fields"],
  relatedLinks: [
    { href: "/guides/power-apps-searchable-filterable-gallery-sharepoint", label: "Build a searchable, filterable gallery on SharePoint" },
    { href: "/guides/power-apps-delegation-sharepoint", label: "Delegation with SharePoint lists" },
    { href: "/guides/power-apps-delegation-warning-explained", label: "What a delegation warning means" }
  ],
  sources: [
    canvasDoc("delegation-overview", "Understand delegation in a canvas app"),
    canvasDoc("connections/connection-sharepoint-online", "Connect to SharePoint from a canvas app (delegable functions)")
  ]
};

// Patch builder, formatter and error message finder. The formula is what lib/tools/patch-builder.ts
// writes for these inputs.

const builtPatch = `IfError(
    Patch(
        'Equipment Requests',
        Defaults('Equipment Requests'),
        {
            Title: txtTitle.Text,
            Status: { Value: "Submitted" },
            'Requested By': {
                Claims: "i:0#.f|membership|" & Lower(User().Email),
                DisplayName: User().FullName,
                Email: Lower(User().Email),
                Department: "",
                JobTitle: "",
                Picture: ""
            },
            Quantity: Value(txtQuantity.Text),
            'Needed By': dpNeededBy.SelectedDate,
            Department: { Id: cmbDepartment.Selected.ID, Value: cmbDepartment.Selected.Title }
        }
    ),
    Notify("The record could not be saved: " & FirstError.Message, NotificationType.Error),
    Notify("Saved.", NotificationType.Success);
    Reset(txtTitle);
    Reset(txtQuantity);
    Reset(dpNeededBy);
    Reset(cmbDepartment)
)`;

export const patchToolsWorkedExample: Guide = {
  slug: "worked-example-patch-formula-builder-error-finder",
  title: "Worked example: write a Patch formula, then find and fix the error when someone adds a column",
  shortTitle: "Worked example: write and fix a Patch formula",
  description: "One save button from start to finish: write the Patch formula with the Patch builder, check it in the Power Fx formatter, then use the error message finder to fix the invalid argument error a later edit causes.",
  eyebrow: "Worked examples",
  keywords: [
    "Power Apps Patch example SharePoint",
    "The function Patch has some invalid arguments",
    "Patch choice column Power Apps example",
    "expected type Record found type Text Patch",
    "Power Apps save button formula"
  ],
  published,
  updated: published,
  quickAnswer: "Generate the save formula with the Patch formula builder, which gives choice, person and lookup columns the record shape SharePoint needs. When a later edit adds Priority: drpPriority.Selected.Value, Studio reports that the function Patch has some invalid arguments, because a choice column needs a record, not text. Paste the inner message into the error message finder to get the fix, then add the column in the builder, which writes Priority: { Value: drpPriority.Selected.Value }.",
  sections: [
    section(
      "the-app",
      "The app",
      p("The same IT team now wants a screen for raising a request. It saves to the **Equipment Requests** list, which has these columns:"),
      table(
        ["Column", "Type", "Comes from"],
        ["Title", "Single line of text", "`txtTitle`"],
        ["Status", "Choice", "Always \"Submitted\" for a new request"],
        ["Requested By", "Person", "The signed-in user"],
        ["Quantity", "Number", "`txtQuantity`"],
        ["Needed By", "Date", "`dpNeededBy`"],
        ["Department", "Lookup to a Departments list", "`cmbDepartment`, with its Items set to `Departments`"]
      ),
      p("Choice, person and lookup columns each need a record with particular fields, which is where most hand-written Patch formulas go wrong.")
    ),
    section(
      "build",
      "Step 1: write the formula with the Patch builder",
      tool("patch-formula-builder", "Pick the list, the columns and the controls they come from, and get a Patch formula with the right shape for each column type."),
      ul(
        "**Data source type:** SharePoint. **List name:** `Equipment Requests`. **What the formula does:** Create a new record.",
        "Add a row per column with its type: Title as Text from `txtTitle`, Status as Choice with the value `\"Submitted\"`, Requested By as Person with the value `me`, Quantity as Number from `txtQuantity`, Needed By as Date from `dpNeededBy`, and Department as Lookup from `cmbDepartment`.",
        "Leave **Show the reason if the save fails** and **Clear the controls after saving** turned on."
      ),
      p("The builder writes this for the save button's **OnSelect**:"),
      code(builtPatch, "btnSave.OnSelect"),
      p("Note the shapes: the choice is `{ Value: \"Submitted\" }`, the person is a full record built from `User()`, and the lookup is `{ Id: ..., Value: ... }`. `IfError` shows SharePoint's own reason if the save fails, such as a required column, and the success branch only runs when it worked.")
    ),
    section(
      "check",
      "Step 2: check it in the formatter",
      p("Choose **Check it in the Power Fx formatter** under the formula. Read the **Explain** tab to confirm what the button does, then paste the formula into the button's OnSelect in Studio. Test it once with every control filled in and once with Needed By left empty, so you know what a blank date does to your list.")
    ),
    section(
      "change",
      "Step 3: someone adds a column",
      p("A month later the team adds a **Priority** choice column to the list and a dropdown, `drpPriority`, with its Items set to `Choices('Equipment Requests'.Priority)`. A maker adds one line to the record:"),
      code(`Priority: drpPriority.Selected.Value`, "The new line"),
      p("Studio underlines `Patch` and reports **The function 'Patch' has some invalid arguments**. That message never says which argument. Hovering over the smaller underline inside the brackets shows the specific one:"),
      code(`The type of this argument 'Priority' does not match the expected type 'Record'. Found type 'Text'.`, "The inner message")
    ),
    section(
      "find",
      "Step 4: look the message up",
      tool("error-message-finder", "Paste an error message exactly as Power Apps or Power Automate shows it, and get the page that explains the fix."),
      p("Paste the inner message into the error message finder. It matches the page for **The function 'Patch' has some invalid arguments**, which has a table of the inner messages and their causes. This one is the first row: a choice, lookup or person column given text when it needs a record. The page's fix is to give each column the shape it needs, and its **Fix it with** links go back to the Patch builder.")
    ),
    section(
      "fix",
      "Step 5: fix it",
      p("Either correct the line by hand or add a Priority row to the builder as a Choice column from `drpPriority`. The builder writes:"),
      code(`Priority: { Value: drpPriority.Selected.Value }`, "The corrected line"),
      p("Because `drpPriority` lists `Choices('Equipment Requests'.Priority)`, `drpPriority.Selected` is already a record of the right shape, so `Priority: drpPriority.Selected` also works. The underline goes away, and the save works again."),
      note("Rebuilding the whole formula in the builder, rather than editing one line, is often quicker once a save formula has more than a few columns. The builder remembers what you entered last time in this browser, so adding a column is one more row.")
    ),
    section(
      "which-tool",
      "What each tool is for",
      table(
        ["Tool", "Use it to", "It won't"],
        ["[Patch formula builder](/tools/patch-formula-builder)", "Write a save formula with the right record shape for each column type", "Know your column types unless you pick them"],
        ["[Power Fx formatter](/tools/power-fx-formatter)", "Lay the formula out one column per line and explain it in plain English", "Check it against your list's columns"],
        ["[Error message finder](/tools/error-message-finder)", "Turn an error message into the page with the cause and the fix", "Read the error from Studio for you. Paste the inner message, not just the one on Patch"]
      )
    )
  ],
  faqs: [
    {
      question: "How do I find which Patch argument is invalid?",
      answer: "Hover over the smaller red underline inside the Patch brackets, not the one on the word Patch. It names the column and the type it expected. If you can't find it, remove columns from the record one at a time until the error clears."
    },
    {
      question: "How do I Patch a SharePoint choice column from a dropdown?",
      answer: "Give it a record with a Value field, such as Priority: { Value: drpPriority.Selected.Value }. If the dropdown's Items are Choices('Equipment Requests'.Priority), drpPriority.Selected is already that record and works too."
    },
    {
      question: "Why use IfError around Patch?",
      answer: "Without it, a failed save can go unnoticed, or the success message runs anyway. IfError shows SharePoint's own reason, such as a required column, and only runs the success steps when the save worked."
    }
  ],
  relatedTools: ["patch-formula-builder", "power-fx-formatter", "error-message-finder"],
  relatedPatterns: ["patch-sharepoint-choice-field", "patch-sharepoint-people-picker-power-apps", "power-apps-error-handling-iferror-patch"],
  relatedLinks: [
    { href: "/errors/function-patch-has-some-invalid-arguments", label: "Error: The function 'Patch' has some invalid arguments" },
    { href: "/cheat-sheets/patch-sharepoint-columns-cheat-sheet", label: "Patch SharePoint columns cheat sheet" },
    { href: "/guides/worked-example-gallery-formula-builder-formatter-delegation-checker", label: "Worked example: build and check a gallery formula" }
  ],
  sources: [
    powerFxDoc("reference/function-patch", "Patch function"),
    canvasDoc("connections/connection-sharepoint-online", "Connect to SharePoint from a canvas app")
  ]
};

// Recurrence planner, filter query builder and date format tester. The trigger, filter and expression
// are what lib/tools/recurrence.ts, odata-filter.ts and date-format.ts produce for these inputs.

export const reminderFlowWorkedExample: Guide = {
  slug: "worked-example-overdue-reminder-flow-schedule-filter-dates",
  title: "Worked example: a weekday reminder flow for overdue items, with the schedule, filter and dates checked",
  shortTitle: "Worked example: an overdue reminder flow",
  description: "Build a flow that emails the requester of every overdue SharePoint item at 8 AM on weekdays. Plan the schedule with the recurrence planner, write the Get items filter with the filter query builder, and format the due date with the date format tester, catching the three mistakes that usually slip through.",
  eyebrow: "Worked examples",
  keywords: [
    "Power Automate overdue reminder flow",
    "Power Automate recurrence weekdays time zone",
    "Get items filter query date less than today",
    "formatDateTime due date email Power Automate",
    "Power Automate recurrence runs at wrong time"
  ],
  published,
  updated: published,
  quickAnswer: "Use a Recurrence trigger set to Week, Monday to Friday, at 8:00, with both a time zone and a start time, because the time zone is ignored without a start time and the flow runs at 8:00 UTC. In Get items, filter with DueDate lt '@{utcNow('yyyy-MM-dd')}' and Status ne 'Closed', and set Top Count or turn on Pagination, because Get items returns only 100 items by default. Format the date in the email with formatDateTime(items('Apply_to_each')?['DueDate'], 'dd MMM yyyy').",
  sections: [
    section(
      "the-flow",
      "The flow",
      p("The IT team wants a reminder email at 8:00 AM New York time every weekday, to the person who raised each equipment request that is past its due date and not closed. The list has a **DueDate** date column, a **Status** choice column and a **RequestedBy** person column. Those are the internal names, because the columns were created without spaces."),
      ol(
        "**Recurrence** trigger: weekdays at 8:00.",
        "**Get items** on Equipment Requests, with a Filter Query for overdue, open items.",
        "**Apply to each** over the items, with **Send an email (V2)** to the requester, showing the due date."
      )
    ),
    section(
      "schedule",
      "Step 1: plan the schedule",
      tool("recurrence-schedule-planner", "Set the frequency, days, hours and time zone, and see the next 10 runs in your time zone before you save the flow."),
      p("In the recurrence planner, set **Frequency** to Week, **Interval** to 1, the days to Monday to Friday, the hour to 8 and the minute to 0, and **Time zone** to Eastern Time. Leave the start time empty, as most people do in the flow designer."),
      p("The planner warns that a time zone only applies when you also set a start time, and its list of next runs shows 08:00 UTC, which is 3:00 AM in New York in winter. Microsoft's documentation for the Recurrence trigger says the same: the time zone applies only when you specify a start time."),
      p("Set **Start time** to a date that has already passed, such as `2026-11-23T08:00`. The runs now show 08:00 in New York, which is 13:00 UTC in winter. The trigger as it appears in Peek code:"),
      code(`{
  "type": "Recurrence",
  "recurrence": {
    "frequency": "Week",
    "interval": 1,
    "schedule": {
      "hours": [8],
      "minutes": [0],
      "weekDays": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"]
    },
    "startTime": "2026-11-23T08:00:00",
    "timeZone": "Eastern Standard Time"
  }
}`, "Recurrence trigger"),
      note("With a time zone set, the run time follows daylight saving time, so the email keeps arriving at 8:00 local time all year.")
    ),
    section(
      "filter",
      "Step 2: filter the items in SharePoint",
      tool("odata-filter-query-builder", "Pick SharePoint or Dataverse, add conditions with the column's internal name, and get Filter Query text with the quotes in the right place."),
      p("Filtering in Get items means SharePoint sends only the overdue items, instead of the flow loading every item and checking each one. In the filter query builder, set **Action** to SharePoint: Get items and add two conditions:"),
      ul(
        "`DueDate`, Date and time, less than, with the value `@{utcNow('yyyy-MM-dd')}`.",
        "`Status`, Choice, does not equal, `Closed`."
      ),
      code(`DueDate lt '@{utcNow('yyyy-MM-dd')}' and Status ne 'Closed'`, "Filter Query"),
      p("Add **Order By** `DueDate` ascending so the oldest come first. The builder then notes that with **Top Count** empty, Get items returns the first 100 items only. If more than 100 items could be overdue, set Top Count, or turn on **Pagination** in the action's settings with a threshold above the number you expect.")
    ),
    section(
      "dates",
      "Step 3: show the due date the way people read it",
      tool("date-format-tester", "Type a format string, see it on a sample date, and copy the matching Power Automate expression."),
      p("Put `dd MMM yyyy` in the date format tester and `items('Apply_to_each')?['DueDate']` in the Power Automate value box. A sample date of 20 November 2026 shows as `20 Nov 2026`, and the tester gives the expression to paste into the email body:"),
      code(`formatDateTime(items('Apply_to_each')?['DueDate'], 'dd MMM yyyy')`, "Expression for the email body"),
      p("For a date and time column, such as **Created**, pick the time zone in the tester as well. It then writes a `convertTimeZone` expression, because SharePoint returns times in UTC and a time formatted without converting it will be hours out for people outside UTC.")
    ),
    section(
      "email",
      "Step 4: send the email",
      p("Inside **Apply to each**, set the email's **To** to the requester's address and use the expression in the body:"),
      code(`To:      items('Apply_to_each')?['RequestedBy']?['Email']
Subject: Overdue: @{items('Apply_to_each')?['Title']}
Body:    Your request was due on @{formatDateTime(items('Apply_to_each')?['DueDate'], 'dd MMM yyyy')}.
         Update it or close it in the Equipment Requests list.`, "Send an email (V2)"),
      p("Test it with **Test**, **Manually**, then check the run history. The Get items output shows exactly which items matched, which is quicker than waiting for 8:00.")
    ),
    section(
      "mistakes",
      "The three mistakes this catches",
      table(
        ["Mistake", "What happens", "Which tool shows it"],
        ["Time zone without a start time", "The flow runs at 8:00 UTC, which is the middle of the night in the Americas", "[Recurrence schedule planner](/tools/recurrence-schedule-planner)"],
        ["Get items with no Top Count", "Only the first 100 items are checked, so later overdue items get no reminder", "[Filter query builder](/tools/odata-filter-query-builder)"],
        ["A date or time shown without formatting or conversion", "The email shows a raw ISO value, or a time in UTC", "[Date format tester](/tools/date-format-tester)"]
      )
    )
  ],
  faqs: [
    {
      question: "Why does my Power Automate recurrence run at the wrong time?",
      answer: "The time zone on a Recurrence trigger only applies when a start time is also set. Without one the schedule runs in UTC. Set a start time, such as a date that has already passed at the hour you want, and keep the time zone."
    },
    {
      question: "How do I filter SharePoint items that are overdue in Power Automate?",
      answer: "In Get items, use the Filter Query DueDate lt '@{utcNow('yyyy-MM-dd')}' with the column's internal name. Add and Status ne 'Closed' to leave out closed items."
    },
    {
      question: "Why does Get items only return 100 items?",
      answer: "With Top Count empty, Get items returns the first 100 items. Set Top Count, up to 5,000 per call, or turn on Pagination in the action's settings and set a threshold."
    }
  ],
  relatedTools: ["recurrence-schedule-planner", "odata-filter-query-builder", "date-format-tester"],
  relatedPatterns: ["power-automate-reminder-before-due-date", "power-automate-compose-date-formatting"],
  relatedLinks: [
    { href: "/guides/power-automate-schedule-flow-recurrence", label: "Schedule a flow with Recurrence" },
    { href: "/guides/sharepoint-get-items-filter-query", label: "Get items Filter Query guide" },
    { href: "/guides/power-automate-filter-query-by-date", label: "Filter by date in Power Automate" }
  ],
  sources: [
    learnDoc("azure/connectors/connectors-native-recurrence", "Schedule and run recurring workflows with the Recurrence trigger"),
    automateDoc("run-scheduled-tasks", "Run flows on a schedule")
  ]
};

// Trigger condition and Parse JSON example. The conditions, schema and expressions below are what
// lib/tools/trigger-condition.ts and lib/tools/json-schema.ts produce for these inputs.

const assetSample = `{
  "assetTag": "AT-10442",
  "model": "Latitude 7450",
  "serial": null,
  "assignedTo": { "email": "sam.lee@contoso.com", "name": "Sam Lee" },
  "issuedOn": "2026-11-28"
}`;

export const triggerParseJsonWorkedExample: Guide = {
  slug: "worked-example-trigger-condition-parse-json-asset-tag-flow",
  title: "Worked example: a flow that runs once per approval and reads an API reply safely",
  shortTitle: "Trigger conditions and Parse JSON, worked example",
  description: "Build an asset tag flow that only starts when a request is approved, doesn't trigger itself when it updates the item, and reads the asset system's JSON reply without failing on empty fields, using the trigger condition builder and the Parse JSON schema generator.",
  eyebrow: "Worked examples",
  keywords: [
    "Power Automate trigger condition example",
    "trigger condition SharePoint choice column",
    "Power Automate infinite loop trigger condition",
    "Parse JSON schema null",
    "Parse JSON Expected String but got Null",
    "Power Automate asset tag flow"
  ],
  published,
  updated: published,
  quickAnswer: "Put the rules in the trigger, not in a Condition action: Status equals Approved, AssetTagIssued is false, and the item wasn't last changed by the flow's own account. The trigger condition builder writes those as one expression. Then generate the Parse JSON schema from a real reply with null allowed on every property, so a reply with an empty field doesn't fail the run.",
  sections: [
    section(
      "scenario",
      "The flow",
      p("IT keeps equipment requests in a SharePoint list, Equipment Requests. When a request's **Status** becomes Approved, a flow asks the asset system for a new asset tag, writes the tag back to the item and ticks **AssetTagIssued**."),
      p("Built the obvious way, with **When an item is created or modified** and a Condition action, this flow has two problems. It runs on every edit to every request, and the **Update item** at the end changes the item, which starts the flow again. The Condition stops the second run from doing anything, but it still runs, and every run counts towards your Power Automate limits."),
      table(
        ["Column", "Type", "Internal name"],
        ["Status", "Choice", "Status"],
        ["Asset tag issued", "Yes/No", "AssetTagIssued"],
        ["Asset tag", "Single line of text", "AssetTag"]
      ),
      note("Trigger conditions use internal names. If a column was created with a space, its internal name has _x0020_ in it. Check it with the [SharePoint internal name helper](/tools/sharepoint-internal-name-helper).")
    ),
    section(
      "condition",
      "Step 1: Build the trigger condition",
      p("In the [trigger condition builder](/tools/trigger-condition-builder), choose **SharePoint**, keep **All rules match (and)**, and add two rules:"),
      table(
        ["Column", "Type", "Operator", "Value"],
        ["`Status`", "Choice", "equals", "Approved"],
        ["`AssetTagIssued`", "Yes/No", "is No", ""]
      ),
      p("Turn on **Ignore changes made by the flow's own account** and enter the flow's service account, `svc-flows@contoso.com`. That is the account behind the flow's SharePoint connection, so it is the one recorded as **Modified By** when the flow updates the item. The builder gives one condition for a single box:"),
      code(`@and(equals(triggerOutputs()?['body/Status/Value'], 'Approved'), not(equals(triggerOutputs()?['body/AssetTagIssued'], true)), not(equals(toLower(coalesce(triggerOutputs()?['body/Editor/Email'], '')), 'svc-flows@contoso.com')))`, "One trigger condition"),
      p("And the same rules split into three, one per box, which is easier to read later:"),
      code(`@equals(triggerOutputs()?['body/Status/Value'], 'Approved')
@not(equals(triggerOutputs()?['body/AssetTagIssued'], true))
@not(equals(toLower(coalesce(triggerOutputs()?['body/Editor/Email'], '')), 'svc-flows@contoso.com'))`, "Three trigger conditions"),
      ul(
        "**`Status/Value`**: a choice column arrives as a record, so the label is in `Value`. Comparing `body/Status` to 'Approved' is never true.",
        "**`not(equals(..., true))`** rather than `equals(..., false)`: an item created before the column existed has no value at all, and this form treats that as not issued.",
        "**The loop guard** stops the flow's own update from starting it again, whatever else the item looks like. With AssetTagIssued it is a second lock: either one on its own would stop the loop."
      ),
      p("Paste them into the trigger's **Settings**, **Trigger conditions**. Several boxes must all be true for the flow to run, so three boxes behave the same as the single combined condition."),
      tool("trigger-condition-builder", "Choose SharePoint or Dataverse, add rules by column type, and copy one condition or one per box, with an optional loop guard for the flow's own account.")
    ),
    section(
      "parse-json",
      "Step 2: Read the asset system's reply",
      p("The flow calls the asset system with the **HTTP** action, which needs a Premium licence, and gets this reply for a laptop that hasn't been serialised yet:"),
      code(assetSample, "Reply body"),
      p("**Generate from sample** in Parse JSON types each property from this one reply, so `model` and `assetTag` become plain strings. The next reply with an empty model then fails with `Invalid type. Expected String but got Null`. In the [Parse JSON schema generator](/tools/parse-json-schema-generator), paste the reply and turn on **Allow null on every property**:"),
      code(`{
  "type": "object",
  "properties": {
    "assetTag": { "type": ["string", "null"] },
    "model": { "type": ["string", "null"] },
    "serial": {},
    "assignedTo": {
      "type": ["object", "null"],
      "properties": {
        "email": { "type": ["string", "null"] },
        "name": { "type": ["string", "null"] }
      }
    },
    "issuedOn": { "type": ["string", "null"] }
  }
}`, "Parse JSON schema"),
      p("`serial` is `{}` because the sample only ever had null in it, so the generator can't tell its type and accepts anything. The tool says so in its notes. Paste a reply that has a serial number if you have one, to get a typed schema, or leave it as it is."),
      p("The generator also gives the expressions for reading each value. Use them in **Update item**:"),
      table(
        ["Update item field", "Expression"],
        ["Asset tag", "`body('Parse_JSON')?['assetTag']`"],
        ["Asset tag issued", "Yes"],
        ["Assigned to (email)", "`body('Parse_JSON')?['assignedTo']?['email']`"]
      ),
      p("The `?` before each `[` returns null instead of failing when a property is missing, which matches the schema that allows null."),
      tool("parse-json-schema-generator", "Paste a sample reply to get a schema that accepts null, the paths that were only ever null, and copy-ready expressions for each value.")
    ),
    section(
      "check",
      "Step 3: Check it",
      ol(
        "Edit a request that is Draft. The flow doesn't run, and there is no run in its history.",
        "Set a request to Approved. One run starts, writes the asset tag, and ticks AssetTagIssued.",
        "Check that no second run started after the Update item. If one did, the guard's email doesn't match the account on the flow's SharePoint connection.",
        "Approve a request for a device with no model in the asset system. The run should still succeed, with an empty model."
      ),
      note("A trigger condition with a mistake in it, such as a misspelt column, is simply never true, so the flow never runs and shows no error. If nothing happens after step 2, paste one rule at a time to find the one that is wrong.")
    )
  ],
  faqs: [
    {
      question: "How do I stop a Power Automate flow from triggering itself when it updates the item?",
      answer: "Add a trigger condition that ignores changes made by the flow's own account, such as @not(equals(toLower(coalesce(triggerOutputs()?['body/Editor/Email'], '')), 'svc-flows@contoso.com')). Use the account behind the flow's SharePoint connection. A column the flow sets, such as AssetTagIssued, gives a second check."
    },
    {
      question: "How do I write a trigger condition for a SharePoint choice column?",
      answer: "Compare the Value inside the choice: @equals(triggerOutputs()?['body/Status/Value'], 'Approved'). Use the column's internal name, not its display name."
    },
    {
      question: "How do I fix Expected String but got Null in Parse JSON?",
      answer: "Change the property's type in the schema to [\"string\", \"null\"] so it accepts an empty value. The Parse JSON schema generator can do this for every property at once."
    }
  ],
  relatedTools: ["trigger-condition-builder", "parse-json-schema-generator", "sharepoint-internal-name-helper"],
  relatedPatterns: ["power-automate-trigger-condition-status-changed", "power-automate-avoid-infinite-update-loop"],
  relatedLinks: [
    { href: "/guides/power-automate-trigger-conditions-guide", label: "Trigger conditions guide" },
    { href: "/guides/power-automate-parse-json-guide", label: "Parse JSON guide" },
    { href: "/errors/parse-json-schema-validation-failed-expected-string-got-null", label: "Fix: Expected String but got Null" }
  ],
  sources: [
    automateDoc("triggers-introduction", "Get started with triggers"),
    learnDoc("azure/logic-apps/workflow-definition-language-functions-reference", "Reference guide to workflow expression functions")
  ]
};

// Excel to Power Fx and named formulas example. The translations, delegation finding and
// App.Formulas output below are what lib/tools/excel-to-power-fx.ts, lib/tools/delegation-check.ts
// and lib/tools/named-formulas.ts produce for these inputs.

const onStartBefore = `Set(varTaxRate, 0.2);
Set(varCurrentUser, User());
ClearCollect(colDepartments, Departments);
Set(varIsAdmin, !IsBlank(LookUp(Admins, Email = User().Email)));
Navigate(If(varIsAdmin, scrAdmin, scrHome))`;

export const excelNamedFormulasWorkedExample: Guide = {
  slug: "worked-example-excel-to-power-fx-named-formulas",
  title: "Worked example: move a spreadsheet's formulas into a Power App, and its setup out of OnStart",
  shortTitle: "Excel to Power Fx and named formulas, worked example",
  description: "Take the formulas from an Excel request tracker, translate them to Power Fx with the Excel to Power Fx converter, catch the one that won't scale with the delegation checker, then move the app's setup from OnStart to named formulas and StartScreen.",
  eyebrow: "Worked examples",
  keywords: [
    "Excel formula to Power Apps",
    "convert Excel formula to Power Fx",
    "VLOOKUP in Power Apps",
    "SUMIF in Power Apps",
    "OnStart to named formulas",
    "Power Apps StartScreen instead of Navigate"
  ],
  published,
  updated: published,
  quickAnswer: "Translate each Excel formula with the converter and map cell references to columns, such as D2 to ThisItem.DueDate. Then replace the converter's placeholder table and column names with your own, and run anything that totals a whole column through the delegation checker. Finally, move settings and lookups from App.OnStart to App.Formulas, and replace Navigate in OnStart with App.StartScreen, which can read named formulas but not variables.",
  sections: [
    section(
      "scenario",
      "The spreadsheet",
      p("A team tracks purchase requests in Excel and is moving them to a SharePoint list, Requests, with a canvas app on top. The sheet has one row per request and a tax rate in cell H1:"),
      table(
        ["Column", "Holds", "SharePoint column"],
        ["B", "Category", "Category (text)"],
        ["C", "Status", "Status (choice)"],
        ["D", "Due date", "DueDate (date)"],
        ["E", "Cost", "Cost (number)"],
        ["H1", "Tax rate, 0.2", "None. It becomes a named formula"]
      ),
      p("A separate sheet, Categories, lists each category with its approver in column C. That becomes a second SharePoint list, Categories, with the columns Name and Approver.")
    ),
    section(
      "translate",
      "Step 1: Translate the formulas",
      p("Paste each formula into the [Excel to Power Fx converter](/tools/excel-to-power-fx). In the reference map, say what each cell becomes, one per line, such as `D2 = ThisItem.DueDate`. In a gallery or a form, the current row is `ThisItem`."),
      table(
        ["Excel", "Reference map", "Power Fx"],
        ["`=IF(D2<TODAY(),TODAY()-D2,0)`", "`D2 = ThisItem.DueDate`", "`If(ThisItem.DueDate < Today(), Today() - ThisItem.DueDate, 0)`"],
        ["`=IFERROR(E2*(1+$H$1),0)`", "`E2 = ThisItem.Cost`, `H1 = varTaxRate`", "`IfError(ThisItem.Cost * (1 + varTaxRate), 0)`"],
        ["`=VLOOKUP(B2,Categories!A:C,3,FALSE)`", "`B2 = ThisItem.Category`", "`LookUp(YourTable, KeyColumn = ThisItem.Category, ResultColumn)`"],
        ["`=SUMIF(C:C,\"Open\",E:E)`", "None", "`Sum(Filter(YourTable, CriteriaColumn = \"Open\"), ValueColumn)`"]
      ),
      p("The first two are ready to use. For the last two the converter can't know your table, so it uses placeholder names and says so in its notes. Replace them:"),
      code(`// Approver for this row's category
LookUp(Categories, Name = ThisItem.Category, Approver)

// Total cost of open requests. Status is a choice column, so compare its Value
Sum(Filter(Requests, Status.Value = "Open"), Cost)`, "With your own names"),
      p("LookUp always matches exactly, which is what `FALSE` meant in the VLOOKUP, and it returns the whole value from the column you name instead of a column number."),
      p("The days overdue formula works, but Microsoft recommends against subtracting dates directly, because time zones can give odd results. DateDiff says what it means and counts whole days:"),
      code(`If(
    ThisItem.DueDate < Today(),
    DateDiff(ThisItem.DueDate, Today(), TimeUnit.Days),
    0
)`, "Days overdue"),
      tool("excel-to-power-fx", "Paste an Excel formula and a map from cells to columns to get the Power Fx version, with notes on anything you still need to replace.")
    ),
    section(
      "delegation",
      "Step 2: Check the total",
      p("A spreadsheet adds up every row. An app only does that when the data source can do the work. Paste the total into the [delegation checker](/tools/power-apps-delegation-checker) with SharePoint selected:"),
      table(
        ["Part", "Result"],
        ["`Filter`", "Delegated"],
        ["`Sum`", "Problem: Sum is not delegated to SharePoint list. It only totals the rows the app loaded, 500 by default and at most 10,000, and ignores the rest without an error."]
      ),
      p("The checker's fix is to keep a running total in a column, or total a filtered set that is known to be small. Open requests are usually a short list, so this total is fine while it stays under the app's data row limit. A year-to-date total of every request isn't, and belongs in a flow that writes the total to a column or a summary list."),
      tool("power-apps-delegation-checker", "Paste a formula and pick SharePoint, Dataverse or SQL Server to see which parts are sent to the data source and which only see the first rows.")
    ),
    section(
      "named-formulas",
      "Step 3: Move the setup out of OnStart",
      p("The tax rate in H1 needs a home in the app. The app already has an OnStart that sets it along with a few other things:"),
      code(onStartBefore, "App.OnStart before"),
      p("Paste it into the [OnStart to named formulas converter](/tools/onstart-to-named-formulas) with **Also convert ClearCollect of data that never changes** on, since the departments list doesn't change while the app runs. Four statements move to **App.Formulas**:"),
      code(`varTaxRate = 0.2;
varCurrentUser = User();
colDepartments = Departments;
varIsAdmin = !IsBlank(LookUp(Admins, Email = User().Email));`, "App.Formulas"),
      p("The converter keeps `Navigate(If(varIsAdmin, scrAdmin, scrHome))` in OnStart, because Navigate is an action and actions stay there. Its notes say two more things to check before you switch:"),
      ul(
        "Search the app for `Set(varTaxRate` and the other names. If any of them is set, collected into or patched anywhere else, leave that one in OnStart.",
        "Collections that become named formulas are read-only. If a screen adds to `colDepartments` with Collect, keep it as a collection."
      ),
      p("The names keep their `var` and `col` prefixes, so every formula that uses them still works without changes.")
    ),
    section(
      "start-screen",
      "Step 4: Replace Navigate with StartScreen",
      p("Navigate in OnStart is retired, and it makes the app wait for all of OnStart before it shows anything. Set the first screen with **App.StartScreen** instead:"),
      code(`If(varIsAdmin, scrAdmin, scrHome)`, "App.StartScreen"),
      p("This only works because step 3 made `varIsAdmin` a named formula. StartScreen can't read global variables or collections, even ones set in OnStart, but it can read named formulas."),
      p("OnStart is now empty, and the app shows its first screen without waiting for it. Named formulas are worked out when they are first needed, so the Admins lookup runs when StartScreen asks for it, and `colDepartments` loads when a screen first shows it."),
      p("To test it in Studio, hover over **App** in the Tree view, select **...**, and choose **Navigate to StartScreen**.")
    )
  ],
  faqs: [
    {
      question: "How do I convert a VLOOKUP to Power Apps?",
      answer: "Use LookUp(Table, KeyColumn = Value, ResultColumn). For =VLOOKUP(B2,Categories!A:C,3,FALSE) in a gallery that is LookUp(Categories, Name = ThisItem.Category, Approver). LookUp always matches exactly."
    },
    {
      question: "How do I write SUMIF in Power Apps?",
      answer: "Use Sum(Filter(Table, Condition), Column), such as Sum(Filter(Requests, Status.Value = \"Open\"), Cost). On a SharePoint list Sum isn't delegated, so it only totals the rows the app loaded."
    },
    {
      question: "Why can't StartScreen see my variable?",
      answer: "StartScreen can't read global variables or collections, including ones set in OnStart. Make the value a named formula in App.Formulas, which StartScreen can read."
    },
    {
      question: "Should I use Navigate in OnStart?",
      answer: "No. Using Navigate in OnStart is retired and delays the first screen. Put the screen choice in App.StartScreen instead."
    }
  ],
  relatedTools: ["excel-to-power-fx", "power-apps-delegation-checker", "onstart-to-named-formulas"],
  relatedPatterns: ["power-apps-deep-link-open-record-param", "power-apps-user-defined-functions-reuse-logic"],
  relatedLinks: [
    { href: "/guides/power-fx-named-formulas-explained", label: "Named formulas explained" },
    { href: "/guides/power-apps-faster-app-start-concurrent-onstart", label: "Make an app start faster" },
    { href: "/guides/power-apps-delegation-warning-explained", label: "Delegation warnings explained" }
  ],
  sources: [
    powerFxDoc("reference/object-app", "App object: Formulas, OnStart and StartScreen"),
    powerFxDoc("reference/function-dateadd-datediff", "DateAdd, DateDiff and TimeZoneOffset functions"),
    powerFxDoc("reference/operators", "Operators and identifiers")
  ]
};

// Adaptive card approval example. The card JSON and response expressions below are what
// lib/tools/adaptive-card.ts produces for these inputs.

const approvalCard = `{
  "type": "AdaptiveCard",
  "$schema": "http://adaptivecards.io/schemas/adaptive-card.json",
  "version": "1.4",
  "body": [
    {
      "type": "TextBlock",
      "text": "Approval needed: @{triggerBody()?['Title']}",
      "weight": "Bolder",
      "size": "Medium",
      "wrap": true
    },
    {
      "type": "TextBlock",
      "text": "@{triggerBody()?['Author']?['DisplayName']} submitted a request that needs your decision.",
      "wrap": true
    },
    {
      "type": "FactSet",
      "facts": [
        { "title": "Request", "value": "@{triggerBody()?['Title']}" },
        { "title": "Requested by", "value": "@{triggerBody()?['Author']?['DisplayName']}" },
        { "title": "Cost", "value": "@{formatNumber(triggerBody()?['Cost'], 'C2', 'en-GB')}" },
        { "title": "Needed by", "value": "@{formatDateTime(triggerBody()?['DueDate'], 'MMM d, yyyy')}" }
      ]
    },
    {
      "type": "Input.Text",
      "id": "comment",
      "label": "Comment",
      "placeholder": "Add a comment",
      "isMultiline": true
    }
  ],
  "actions": [
    { "type": "Action.Submit", "title": "Approve", "data": { "decision": "Approve" } },
    { "type": "Action.Submit", "title": "Reject", "data": { "decision": "Reject" } },
    { "type": "Action.OpenUrl", "title": "View item", "url": "@{triggerBody()?['{Link}']}" }
  ]
}`;

export const adaptiveCardApprovalWorkedExample: Guide = {
  slug: "worked-example-adaptive-card-approval-teams",
  title: "Worked example: approve a request from a Teams card, with a comment and a timeout",
  shortTitle: "Adaptive card approval in Teams, worked example",
  description: "Build a Teams approval card for an equipment request with the adaptive card builder, send it to the requester's manager, read the button and comment from the reply, update the card after it is answered, and handle a manager who never responds.",
  eyebrow: "Worked examples",
  keywords: [
    "adaptive card approval Teams Power Automate",
    "Post adaptive card and wait for a response",
    "adaptive card approve reject buttons",
    "adaptive card comment Power Automate",
    "adaptive card timeout Power Automate",
    "adaptive card vs approvals"
  ],
  published: "2026-11-29",
  updated: "2026-11-29",
  quickAnswer: "Build the card in the adaptive card builder with Approve and Reject buttons, a comment box and a View item link, then paste its JSON into Post adaptive card and wait for a response, sent to the manager in a chat with the Flow bot. Read the button with body(...)?['data']?['decision'] and the comment with ?['data']?['comment']. Fill in Update message so the card changes once answered, and set a timeout on the action with a branch that runs after it times out.",
  sections: [
    section(
      "scenario",
      "The flow",
      p("Staff add equipment requests to the SharePoint list Equipment Requests, with a **Title**, a **Cost** number column and a **DueDate** column. Each request needs the requester's manager to approve it. The manager should be able to do that in Teams without opening another app, and add a reason when they reject it."),
      p("The flow is: **When an item is created**, then **Office 365 Users: Get manager (V2)** for the item's author, then the card, then update the item with the decision."),
      note("If you need several approvers, an audit trail in the Approvals app, or reminders handled for you, the Approvals connector is the better fit. See [Power Automate approvals](/guides/power-automate-approvals-quick-start). An adaptive card fits when you want your own layout and inputs, and one person's answer is enough.")
    ),
    section(
      "build",
      "Step 1: Build the card",
      p("In the [adaptive card builder](/tools/adaptive-card-preview-snippets), choose the **Approval request** layout. It fills the title, message and facts with SharePoint trigger values. Add two facts and the link:"),
      table(
        ["Field", "Value"],
        ["Facts (added)", "`Cost|@{formatNumber(triggerBody()?['Cost'], 'C2', 'en-GB')}` and the Needed by line the layout already has"],
        ["Buttons", "`Approve` and `Reject`, one per line"],
        ["Include a comment box", "On"],
        ["View item link", "`@{triggerBody()?['{Link}']}`, the item's address from the trigger"]
      ),
      p("The builder writes this card:"),
      code(approvalCard, "Adaptive Card JSON (version 1.4)"),
      ul(
        "Each button is an `Action.Submit` with `decision` in its data, so the flow can tell which one was pressed.",
        "The comment box has the id `comment`, which is the name the flow reads it by.",
        "`View item` is an `Action.OpenUrl`. It opens the item and doesn't submit the card."
      ),
      tool("adaptive-card-preview-snippets", "Start from an approval, notification or review layout, edit the text, facts and buttons, preview the card, and copy the JSON and the expressions that read the response.")
    ),
    section(
      "send",
      "Step 2: Send it and wait",
      p("Add **Microsoft Teams: Post adaptive card and wait for a response**. Post as **Flow bot**, post in **Chat with Flow bot**, and set **Recipient** to the manager's email from Get manager (V2). Paste the card JSON into **Message**."),
      p("Fill in **Update message** with something like `Answered by the approver. You can close this card.` and set **Should update card** to **Yes**. Without them, the card goes back to how it looked and invites a second click, which is ignored: a wait for a response card only takes the first answer."),
      p("The builder also gives the expressions for reading the answer:"),
      table(
        ["Value", "Expression"],
        ["Button chosen", "`body('Post_adaptive_card_and_wait_for_a_response')?['data']?['decision']`"],
        ["Comment", "`body('Post_adaptive_card_and_wait_for_a_response')?['data']?['comment']`"],
        ["Who responded", "`body('Post_adaptive_card_and_wait_for_a_response')?['responder']?['displayName']`"]
      ),
      p("If you rename the action, the name inside `body('...')` changes with it, with spaces as underscores. Type the new name into the builder's action name box to get matching expressions.")
    ),
    section(
      "decide",
      "Step 3: Act on the decision",
      p("Add a **Condition**: the button chosen expression **is equal to** `Approve`. In each branch, **Update item** on the same list:"),
      table(
        ["Column", "If yes", "If no"],
        ["Status", "Approved", "Rejected"],
        ["Approver comment", "The comment expression", "The comment expression"],
        ["Decided by", "The who responded expression", "The who responded expression"]
      ),
      p("Then email or message the requester with the outcome and the comment. If an approved request should start another flow, such as issuing an asset tag, let the Status change trigger it, as in [the trigger condition worked example](/guides/worked-example-trigger-condition-parse-json-asset-tag-flow).")
    ),
    section(
      "timeout",
      "Step 4: Handle no answer",
      p("A flow run can wait for up to 30 days, and a card that is never answered keeps it waiting until then. Set a shorter limit on the card action itself: open its **Settings** and set **Timeout** to an ISO 8601 duration such as `P3D` for three days."),
      p("Add a parallel step after the card, such as **Send an email** to the requester and the manager, and in its **Configure run after** tick only **has timed out**. That branch runs only when nobody answered in time. The normal branch keeps **is successful**."),
      note("If the action times out, its outputs are empty, so the Condition branch is skipped and the item stays as it was. The timeout email is the only signal, so say in it what the requester should do next.")
    ),
    section(
      "check",
      "Step 5: Check it",
      ul(
        "Add a request as yourself with a manager set in Microsoft Entra ID. The manager gets a chat from the Flow bot with the card.",
        "Reject it with a comment. The card changes to the update message, the item shows Rejected with the comment, and the requester hears back.",
        "Set the timeout to `PT5M` for a test, ignore the card, and check that the timeout email arrives. Then set it back."
      )
    )
  ],
  faqs: [
    {
      question: "How do I read which button was pressed on an adaptive card in Power Automate?",
      answer: "Give each Action.Submit button a data value, such as {\"decision\": \"Approve\"}. After Post adaptive card and wait for a response, read it from the action's body as ?['data']?['decision']. The adaptive card builder writes the full expression for you."
    },
    {
      question: "Can more than one person answer the same adaptive card?",
      answer: "No. A card from a wait for a response action takes the first answer, the flow continues, and later submissions are ignored. Use the Approvals connector when you need several approvers."
    },
    {
      question: "How do I stop an adaptive card waiting forever?",
      answer: "Set a Timeout on the action in its Settings, such as P3D, and add a step whose Configure run after is set to has timed out, to notify someone when nobody answers."
    }
  ],
  relatedTools: ["adaptive-card-preview-snippets"],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/cheat-sheets/adaptive-card-payload-cheat-sheet", label: "Adaptive card payload cheat sheet" },
    { href: "/guides/power-automate-approvals-quick-start", label: "Power Automate approvals" }
  ],
  sources: [
    automateDoc("overview-adaptive-cards", "Overview of adaptive cards for Microsoft Teams"),
    automateDoc("create-adaptive-cards", "Create your first adaptive card"),
    automateDoc("limits-and-config", "Limits and configuration in Power Automate")
  ]
};

// Form to PDF example. Checked against the OneDrive for Business connector reference (Convert file),
// Microsoft Graph's list of formats that convert to PDF (htm and html included), and the PDF function
// page (experimental) on 2026-11-29.

const pdfHtml = `<html>
<head>
<style>
  body { font-family: Segoe UI, Arial, sans-serif; font-size: 11pt; color: #222; }
  h1 { font-size: 18pt; margin-bottom: 4pt; }
  table { border-collapse: collapse; width: 100%; margin-top: 12pt; }
  td { border-bottom: 1px solid #ccc; padding: 6pt 4pt; vertical-align: top; }
  td.label { width: 35%; color: #555; }
</style>
</head>
<body>
  <h1>Equipment request @{outputs('Get_item')?['body/Title']}</h1>
  <p>Generated @{formatDateTime(convertFromUtc(utcNow(), 'GMT Standard Time'), 'd MMMM yyyy HH:mm')}</p>
  <table>
    <tr><td class="label">Requested by</td><td>@{outputs('Get_item')?['body/Author/DisplayName']}</td></tr>
    <tr><td class="label">Status</td><td>@{outputs('Get_item')?['body/Status/Value']}</td></tr>
    <tr><td class="label">Cost</td><td>@{formatNumber(outputs('Get_item')?['body/Cost'], 'C2', 'en-GB')}</td></tr>
    <tr><td class="label">Needed by</td><td>@{formatDateTime(outputs('Get_item')?['body/DueDate'], 'd MMMM yyyy')}</td></tr>
    <tr><td class="label">Reason</td><td>@{outputs('Get_item')?['body/Reason']}</td></tr>
  </table>
</body>
</html>`;

export const formToPdfWorkedExample: Guide = {
  slug: "worked-example-power-apps-form-to-pdf",
  title: "Worked example: turn a Power Apps request into a PDF with standard connectors",
  shortTitle: "Power Apps form to PDF, worked example",
  description: "Make a PDF of a SharePoint request from a button in Power Apps: a flow builds an HTML page from the item, OneDrive converts it to PDF, and the PDF is saved to a library and emailed, all with standard licences. With the experimental PDF function as the alternative.",
  eyebrow: "Worked examples",
  keywords: [
    "Power Apps create PDF",
    "Power Apps form to PDF",
    "Power Automate HTML to PDF",
    "OneDrive convert file PDF",
    "Power Automate create PDF without premium",
    "Power Apps PDF function"
  ],
  published: "2026-11-29",
  updated: "2026-11-29",
  quickAnswer: "Call a flow from the button with the item's ID. In the flow, get the item, build an HTML page from its values in a Compose, save it to OneDrive for Business as an .html file, use OneDrive's Convert file with target type PDF, then save the PDF to SharePoint, email it, and delete the HTML file. Every connector in it is standard. The Power Apps PDF function can make a PDF of a screen without a flow, but it is still experimental.",
  sections: [
    section(
      "scenario",
      "What we're building",
      p("Approved equipment requests need a PDF for the finance team's records. In the Equipment Requests app, a **Create PDF** button on the details screen should save a tidy one-page PDF of the request to a **Request PDFs** library and email it to finance."),
      table(
        ["Option", "Licence", "Good for", "Watch out for"],
        ["HTML converted by OneDrive (this example)", "Standard", "Text and tables laid out the way you choose", "You write the layout as HTML"],
        ["Populate a Word template, then convert", "Premium", "Documents that must match a Word design", "The Word Online (Business) template action needs a premium licence"],
        ["The PDF function in Power Apps", "Standard", "A quick copy of what is on screen", "Experimental: off by default and not meant for production"]
      )
    ),
    section(
      "flow",
      "Step 1: Build the flow",
      p("Create an instant flow with the **Power Apps (V2)** trigger, named `RequestPDF`, and add a **Number** input named `RequestID`. Then add these actions:"),
      table(
        ["Action", "Settings"],
        ["SharePoint: **Get item**", "Site and list of Equipment Requests. **Id**: the `RequestID` input"],
        ["Data Operation: **Compose**, renamed `Compose HTML`", "The HTML below"],
        ["OneDrive for Business: **Create file**", "**Folder Path**: `/PDF work`. **File Name**: `REQ-@{triggerBody()?['number']}.html`. **File Content**: the output of Compose HTML"],
        ["OneDrive for Business: **Convert file**", "**File**: the **Id** from Create file. **Target type**: PDF"],
        ["SharePoint: **Create file**", "**Folder Path**: `/Request PDFs`. **File Name**: `REQ-@{triggerBody()?['number']}.pdf`. **File Content**: the **File content** from Convert file"],
        ["Office 365 Outlook: **Send an email (V2)**", "To the finance mailbox, with an attachment: name `REQ-@{triggerBody()?['number']}.pdf`, content from Convert file"],
        ["OneDrive for Business: **Delete file**", "**File**: the **Id** from Create file, so the HTML doesn't pile up"],
        ["**Respond to a Power App or flow**", "A text output named `filename` with the PDF's file name"]
      ),
      note("The trigger input's internal name may be `number` rather than `RequestID`. Pick it from dynamic content rather than typing the expression, and the designer writes the right one.")
    ),
    section(
      "html",
      "Step 2: Write the page as HTML",
      p("Convert file turns HTML into PDF, so the layout is a small web page. Keep the styles in a `<style>` block in the page and use simple tables, which convert reliably:"),
      code(pdfHtml, "Compose HTML"),
      ul(
        "Choice and person columns need the part inside them, such as `Status/Value` and `Author/DisplayName`, the same as anywhere else in a flow.",
        "Dates from SharePoint are UTC. `convertFromUtc` turns the generated time into the reader's time zone.",
        "Long text from a multiple lines of text column may contain characters that HTML treats as markup. If people can type `<` or `&`, wrap the value in `replace(replace(..., '&', '&amp;'), '<', '&lt;')`."
      ),
      tool("date-format-tester", "Check a formatDateTime format string, such as 'd MMMM yyyy', against a sample date before you put it in the page.")
    ),
    section(
      "app",
      "Step 3: Call it from the app",
      p("In Power Apps, add the flow from the **Power Automate** pane, then set the button's **OnSelect**:"),
      code(`Set(varPdf, RequestPDF.Run(galRequests.Selected.ID));
Notify(
    "Saved " & varPdf.filename & " to Request PDFs and emailed it to finance.",
    NotificationType.Success
)`, "Create PDF button"),
      ul(
        "If people tend to click twice, put `Set(varPdfRunning, true);` before the Run and `Set(varPdfRunning, false)` after it, and set the button's **DisplayMode** to `If(varPdfRunning, DisplayMode.Disabled, DisplayMode.Edit)`.",
        "The app waits while the flow runs. A flow that responds to Power Apps must do so within 120 seconds, which this one does comfortably.",
        "If you change the flow's inputs or outputs, remove the flow from the app and add it again so Power Apps picks up the new shape."
      )
    ),
    section(
      "pdf-function",
      "The alternative: the PDF function",
      p("Power Apps also has a `PDF` function that turns a screen, a container or a gallery into a PDF on the device, with no flow:"),
      code(`Set(varPdfFile, PDF(conRequestDetails, {Size: PaperSize.A4, ExpandContainers: true}))`, "PDF function (experimental)"),
      p("It is quick for a copy of what the user sees, but it is an experimental feature: it is off until you turn it on in **Settings**, **Upcoming features**, **Experimental**, and Microsoft says experimental features aren't meant for production. It also only captures the current screen and runs on the user's device, so large PDFs can be slow on phones. For records that finance relies on, the flow above is the safer choice.")
    ),
    section(
      "check",
      "Step 4: Check it",
      ul(
        "Press **Create PDF** on a request. The notification shows the file name, the PDF appears in Request PDFs, and finance gets the email.",
        "Open the PDF and check dates, currency and a long reason on more than one line.",
        "Check the **PDF work** folder in OneDrive is empty afterwards. If the flow failed between Create file and Delete file, an .html file is left behind there."
      )
    )
  ],
  faqs: [
    {
      question: "How do I create a PDF from Power Apps without a premium licence?",
      answer: "Send the record's ID to a flow. The flow builds an HTML page from the record, saves it to OneDrive for Business, converts it with Convert file and target type PDF, and saves or emails the result. SharePoint, OneDrive for Business and Outlook are standard connectors."
    },
    {
      question: "Can OneDrive convert HTML to PDF in Power Automate?",
      answer: "Yes. The OneDrive for Business Convert file action converts .htm and .html files, among many other formats, to PDF. Create the HTML file first, then convert it by its Id."
    },
    {
      question: "Is the Power Apps PDF function ready for production?",
      answer: "Not yet. It is an experimental feature that is off by default, and Microsoft says experimental features aren't meant for production use."
    }
  ],
  relatedTools: ["date-format-tester"],
  relatedPatterns: ["populate-word-template-convert-pdf-power-automate", "power-apps-pdf-function-generate-pdf-screen"],
  relatedLinks: [
    { href: "/guides/power-automate-choice-person-lookup-values", label: "Read choice, person and lookup values in a flow" },
    { href: "/errors/responsetimeout-power-apps-flow-120-seconds", label: "Fix: flow didn't respond within 120 seconds" }
  ],
  sources: [
    learnDoc("connectors/onedriveforbusiness", "OneDrive for Business connector reference"),
    learnDoc("graph/api/driveitem-get-content-format", "Convert to other formats (Microsoft Graph)"),
    powerFxDoc("reference/function-pdf", "PDF function (experimental)")
  ]
};
