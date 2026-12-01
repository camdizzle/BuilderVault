import { automateDoc, code, note, ol, p, section, table, tool, ul, type Guide } from "./types";

// Checked on 2026-12-01 against the Power Automate docs (Store and manage values in variables, Use data
// operations, Convert a time zone, Customize or format date and time values, Trigger approvals from a SharePoint
// library), the Azure Logic Apps variables article, and the SharePoint developer docs (SharePoint connector
// actions and triggers, Require approval of documents in SharePoint using Power Automate).

const published = "2026-12-01";

const spDev = "https://learn.microsoft.com/en-us/sharepoint/dev/business-apps/power-automate";

export const columnChangeGuide: Guide = {
  slug: "power-automate-run-flow-when-column-changes",
  title: "Run a SharePoint flow only when a specific column changes",
  shortTitle: "Run a flow when a column changes",
  description: "Make a SharePoint flow act only when one column, such as Status, actually changed. Use the When an item or a file is modified trigger with Get changes for an item or a file, the trigger window tokens and versioning, and stop the flow early when nothing you care about changed.",
  eyebrow: "Power Automate how-to",
  keywords: [
    "Power Automate when column changes",
    "Get changes for an item or a file",
    "Has Column Changed Power Automate",
    "Trigger Window Start Token",
    "SharePoint flow only when status changes",
    "Power Automate previous value SharePoint"
  ],
  published,
  updated: published,
  quickAnswer: "Use the SharePoint trigger When an item or a file is modified, then add Get changes for an item or a file (properties only). Pass the item ID, set Since to the trigger's Trigger Window Start Token and Until to its Trigger Window End Token. The action returns a true or false flag for every column. Check the one you need in a Condition and end the flow when it's false. The list must have versioning turned on.",
  sections: [
    section(
      "why",
      "Why a plain trigger isn't enough",
      p("When an item is created or modified fires on every edit, including edits your own flow makes. A trigger condition can check a column's current value, such as Status equals Approved, but it can't tell whether Status just changed or was already Approved before someone fixed a typo in the title."),
      p("Get changes compares the item with its previous version, so the flow knows which columns moved in this edit.")
    ),
    section(
      "setup",
      "Set it up",
      ol(
        "Turn on versioning in the list or library settings. Get changes needs it to compare versions.",
        "Add the trigger **When an item or a file is modified** for the list.",
        "Add **Get changes for an item or a file (properties only)**. Set the same site and list, **Id** to the trigger's ID, **Since** to **Trigger Window Start Token** and **Until** to **Trigger Window End Token**.",
        "Add a **Condition** on the column flag, such as **Has Column Changed: Status**, is equal to true.",
        "Put the real work in the **True** branch. Leave **False** empty, or end with **Terminate** set to Succeeded."
      ),
      code(`outputs('Get_changes_for_an_item_or_a_file_(properties_only)')?['body/ColumnHasChanged/Status']`, "Expression behind the Status flag"),
      note("The flag uses the column's internal name. A column created as Approval Status has the internal name `Approval_x0020_Status`."),
      tool("sharepoint-internal-name-helper", "Work out a column's internal name before you write the expression.")
    ),
    section(
      "combine",
      "Combine it with a trigger condition",
      p("Get changes runs inside the flow, so every edit still starts a run. Add a trigger condition for the cheap check, such as Status equals Approved, and use Get changes for the \"did it just change\" check. Runs that fail the trigger condition don't start at all."),
      code(`@equals(triggerOutputs()?['body/Status/Value'], 'Approved')`, "Trigger condition for a Choice column"),
      p("See [Write and test a trigger condition](/guides/power-automate-trigger-conditions-guide) for the syntax and how to test it.")
    ),
    section(
      "old-value",
      "Get the old value",
      p("Get changes returns true or false, not the previous value. It also returns **SinceVersionID** and **SinceVersionLabel**, which identify the version before the change. Read that version with Send an HTTP request to SharePoint:"),
      code(`Method: GET
Uri: _api/web/lists/getByTitle('Requests')/items(@{triggerOutputs()?['body/ID']})/versions(@{outputs('Get_changes_for_an_item_or_a_file_(properties_only)')?['body/SinceVersionID']})
Headers: Accept = application/json; odata=nometadata`, "Send an HTTP request to SharePoint"),
      p("The response holds the column values of that version, keyed by internal name.")
    ),
    section(
      "limits",
      "Limits to know",
      ul(
        "Only column changes are reported. File content changes and attachment changes aren't.",
        "Without versioning, the action can't tell what changed.",
        "If your flow updates the same item, that update fires the trigger again. Check the columns the flow writes, or a trigger condition, so it doesn't loop."
      )
    )
  ],
  faqs: [
    {
      question: "How do I trigger a flow only when a specific SharePoint column changes?",
      answer: "Use When an item or a file is modified, then Get changes for an item or a file (properties only) with Since set to Trigger Window Start Token and Until set to Trigger Window End Token. Check the column's Has Column Changed flag in a Condition."
    },
    {
      question: "Why does Get changes always return false or fail?",
      answer: "The list needs versioning turned on, and Since and Until must come from the When an item or a file is modified trigger. Other triggers don't provide the trigger window tokens."
    },
    {
      question: "Can Get changes tell me the old value?",
      answer: "No. It returns a true or false flag per column and the previous version's ID and label. Read that version with a SharePoint REST call to the item's versions endpoint to get the old value."
    }
  ],
  relatedTools: ["sharepoint-internal-name-helper"],
  relatedPatterns: ["power-automate-trigger-condition-status-changed"],
  relatedLinks: [
    { href: "/guides/power-automate-trigger-conditions-guide", label: "Write and test a trigger condition" },
    { href: "/guides/sharepoint-internal-column-names-power-automate", label: "SharePoint internal column names in a flow" }
  ],
  sources: [
    { href: `${spDev}/sharepoint-connector-actions-triggers`, label: "SharePoint connector actions and triggers" },
    { href: "https://learn.microsoft.com/en-us/archive/technet-wiki/54453.power-automate-get-specific-changes-to-a-list-item", label: "Power Automate: get specific changes to a list item (TechNet Wiki archive)" }
  ]
};

export const variablesComposeGuide: Guide = {
  slug: "power-automate-variables-vs-compose",
  title: "Variables vs Compose in Power Automate: which one to use",
  shortTitle: "Variables vs Compose",
  description: "When to store a value in a Power Automate variable and when a Compose action is better. How each behaves in loops and conditions, why variables must be initialized at the top level, and how concurrency changes the result.",
  eyebrow: "Power Automate how-to",
  keywords: [
    "Power Automate variable vs compose",
    "Initialize variable inside loop",
    "Power Automate Compose action",
    "Set variable apply to each concurrency",
    "Append to array variable",
    "Power Automate outputs Compose"
  ],
  published,
  updated: published,
  quickAnswer: "Use Compose for a value you work out once and then read, such as a formatted date or a built-up subject line. Use a variable only when the value has to change as the flow runs, such as a counter or a list you add to in a loop. Variables must be initialized at the top level of the flow, not inside loops, conditions or scopes. If a loop that changes a variable runs in parallel, the result is unpredictable.",
  sections: [
    section(
      "compare",
      "The difference in one table",
      table(
        ["", "Compose", "Variable"],
        ["Can it change?", "No. Set once when the action runs", "Yes, with Set, Increment, Decrement or Append"],
        ["Where you add it", "Anywhere, including inside loops", "Initialize only at the top level"],
        ["How you read it", "`outputs('Compose_name')`", "`variables('name')`"],
        ["Types", "Anything: text, number, array, object", "Integer, float, boolean, string, array, object"],
        ["In run history", "Shows its inputs and output", "Shows the value at each Set or Append"]
      )
    ),
    section(
      "compose",
      "When Compose is the better choice",
      ul(
        "A value you'd otherwise type in several places, such as a date in the right time zone or an approval title.",
        "An expression you want to check in the run history before using it.",
        "A value inside a loop that's only needed in that pass of the loop, such as a formatted line for one item."
      ),
      code(`// Compose: Due date text
formatDateTime(triggerOutputs()?['body/DueDate'], 'dd MMM yyyy')

// Later actions
Subject: Reminder: @{outputs('Due_date_text')}`, "Compose and its output"),
      p("Rename each Compose to say what it holds. `outputs('Due_date_text')` reads far better than `outputs('Compose_3')`.")
    ),
    section(
      "variables",
      "When you need a variable",
      ul(
        "A counter, such as the number of overdue items found. Use **Increment variable**.",
        "A list you build up in a loop. Use **Append to array variable**, or **Append to string variable** for text such as an HTML list.",
        "A flag that one branch sets and a later step reads, such as `varHasErrors`."
      ),
      code(`Initialize variable   Name: varOverdue   Type: Integer   Value: 0
Apply to each (items)
    Condition: DueDate < utcNow()
        True: Increment variable   Name: varOverdue   Value: 1
Send an email   Body: @{variables('varOverdue')} items are overdue`, "Counter pattern"),
      note("Each Initialize variable action creates one variable. Put them all at the top of the flow, after the trigger, with a start value.")
    ),
    section(
      "concurrency",
      "Loops, concurrency and variables",
      p("Apply to each runs one item at a time by default. If you turn on concurrency to speed it up, several passes run at once. Increment and Decrement are still safe, but Set variable and reading a variable inside the loop can give unexpected results, because another pass may change it in between."),
      ul(
        "If a loop sets a variable and reads it in the same pass, leave concurrency off.",
        "If you only need a value per pass, use a Compose inside the loop instead. It has its own value for each pass.",
        "To collect results from a parallel loop, use Select or Filter array on the source array instead of appending in the loop."
      )
    ),
    section(
      "mistakes",
      "Common mistakes",
      ul(
        "**Initialize variable inside a loop or condition.** Not allowed. Move it to the top level.",
        "**Wrong type.** Setting a string into an integer variable fails. The value must match the variable's type.",
        "**Variables for values that never change.** They add actions and clutter. A Compose is simpler.",
        "**Appending in a loop to build an array that Select could build in one action.** Select is faster and doesn't need a variable."
      ),
      p("See [variable cannot be initialized or updated with value of type](/errors/variable-cannot-be-initialized-or-updated-with-value-of-type) if a Set or Initialize fails on type.")
    )
  ],
  faqs: [
    {
      question: "Can I initialize a variable inside Apply to each?",
      answer: "No. Variables can only be initialized at the top level of the flow, not inside loops, conditions or scopes. Initialize it at the top and use Set variable inside the loop."
    },
    {
      question: "Is Compose faster than a variable?",
      answer: "Compose avoids extra Initialize and Set actions, and its value is fixed once it runs, which makes it simpler to reason about. Use a variable only when the value must change during the run."
    },
    {
      question: "Why is my variable wrong when the loop runs in parallel?",
      answer: "With concurrency on, several passes of Apply to each run at once and can change the variable between another pass's Set and its read. Turn concurrency off for that loop, or use Compose for per-pass values."
    }
  ],
  relatedTools: [],
  relatedPatterns: ["apply-to-each-concurrency-variables-power-automate", "power-automate-compose-date-formatting"],
  relatedLinks: [
    { href: "/guides/power-automate-expressions-explained", label: "Read and write Power Automate expressions" },
    { href: "/guides/filter-query-vs-filter-array-vs-condition", label: "Filter Query, Filter array or Condition" }
  ],
  sources: [
    automateDoc("create-variable-store-values", "Store and manage values in variables"),
    automateDoc("data-operations", "Use data operations (Compose, Select, Filter array)"),
    { href: "https://learn.microsoft.com/en-us/azure/logic-apps/logic-apps-create-variables-store-values", label: "Create variables to store and pass values (Azure Logic Apps)" }
  ]
};

export const flowTimeZoneGuide: Guide = {
  slug: "power-automate-time-zones-convert-format-dates",
  title: "Time zones in Power Automate: convert UTC and format dates correctly",
  shortTitle: "Time zones in flows",
  description: "Why dates in a flow come out in UTC, and how to fix them. Convert time zones with convertTimeZone, convertFromUtc and the Convert time zone action, format with formatDateTime, and get today's date in local time.",
  eyebrow: "Power Automate how-to",
  keywords: [
    "Power Automate convert time zone",
    "convertTimeZone Power Automate",
    "convertFromUtc Power Automate",
    "Power Automate formatDateTime",
    "Power Automate date wrong by hours",
    "Power Automate today local time"
  ],
  published,
  updated: published,
  quickAnswer: "Most connectors and utcNow() give you UTC times, which you can spot by the Z at the end. Convert them before you show or compare them: convertFromUtc(utcNow(), 'Eastern Standard Time', 'yyyy-MM-dd') gives today's date in New York time. Use Windows time zone names, which handle daylight saving for you. Convert local times back with convertToUtc before you filter or save them.",
  sections: [
    section(
      "why",
      "Why times come out wrong",
      p("Services pass dates in different formats and zones, and many use UTC. A value like `2026-03-10T01:28:14Z` is UTC because of the Z. If you show it as is, or compare it with a local date, it's off by your UTC offset and can land on the wrong day."),
      p("Run the flow once and look at the raw output in the run history before you write any conversion.")
    ),
    section(
      "functions",
      "The functions",
      table(
        ["Function", "Use it to"],
        ["`utcNow()`", "Get the current time in UTC"],
        ["`convertFromUtc(time, zone, format)`", "Turn a UTC time into local time"],
        ["`convertToUtc(time, zone, format)`", "Turn a local time into UTC"],
        ["`convertTimeZone(time, from, to, format)`", "Convert between any two zones"],
        ["`formatDateTime(time, format)`", "Format a time without changing its zone"]
      ),
      p("The format is optional in each. Standard formats are one letter, such as `D` for a long date. Custom formats spell it out, such as `dd/MM/yyyy HH:mm`.")
    ),
    section(
      "examples",
      "Examples you can copy",
      code(`// Today's date in local time
convertFromUtc(utcNow(), 'GMT Standard Time', 'yyyy-MM-dd')

// A SharePoint date shown in local time
convertFromUtc(triggerOutputs()?['body/DueDate'], 'AUS Eastern Standard Time', 'dd MMM yyyy h:mm tt')

// Only the time, from a UTC value
convertTimeZone(triggerBody()?['Date'], 'UTC', 'Eastern Standard Time', 'HH:mm')

// A local time a person typed, back to UTC for saving
convertToUtc('2026-12-01T09:00:00', 'Pacific Standard Time')`, "Expressions"),
      p("Names like `Pacific Standard Time` are Windows time zone IDs. They cover the zone all year, including daylight saving, even though the name says Standard."),
      tool("power-automate-expression-builder", "Build a date expression step by step before you put it in a flow.")
    ),
    section(
      "action",
      "No expressions: the Convert time zone action",
      ol(
        "Add the built-in **Convert time zone** action.",
        "Set **Base time** to the date you want to convert.",
        "Pick the **Source time zone** and **Destination time zone**.",
        "Optionally pick a **Format string**, then use the action's output in later steps."
      ),
      p("It's the same as convertTimeZone, with dropdowns for the zones.")
    ),
    section(
      "filters",
      "Dates in filters and schedules",
      ul(
        "When you filter SharePoint or Dataverse by date, build the boundaries in local time, then convert them to UTC. Otherwise \"today\" starts at midnight UTC.",
        "The Recurrence trigger has its own **Time zone** setting. Set it, or a 9 AM run will be 9 AM UTC.",
        "A SharePoint date-only column is stored with a time. Format with `yyyy-MM-dd` when you only want the day.",
        "If you get \"The date time string must match ISO 8601 format\", the input isn't a valid date string. Check for blanks and text dates."
      ),
      p("For a worked filter, see [Filter SharePoint items by date in a flow](/guides/power-automate-filter-query-by-date).")
    )
  ],
  faqs: [
    {
      question: "Why is my Power Automate date a few hours off?",
      answer: "The value is in UTC. Convert it with convertFromUtc and your Windows time zone name, such as convertFromUtc(value, 'Eastern Standard Time', 'g'), before you show it."
    },
    {
      question: "Do I need to handle daylight saving time myself?",
      answer: "No. Windows time zone names such as Pacific Standard Time apply daylight saving automatically when the date falls in it."
    },
    {
      question: "How do I get today's date in my time zone?",
      answer: "Use convertFromUtc(utcNow(), 'Your Time Zone', 'yyyy-MM-dd'). utcNow() alone gives UTC, which can be a different day from yours."
    },
    {
      question: "What's the difference between formatDateTime and convertTimeZone?",
      answer: "formatDateTime only changes how a time is written. convertTimeZone, convertFromUtc and convertToUtc change which zone it's in, and can format it in the same call."
    }
  ],
  relatedTools: ["power-automate-expression-builder"],
  relatedPatterns: ["convert-time-zone-format-date-power-automate", "power-automate-compose-date-formatting"],
  relatedLinks: [
    { href: "/guides/power-apps-dates-time-zones", label: "Dates and time zones in Power Apps" },
    { href: "/errors/datetime-string-must-match-iso-8601-format", label: "Error: date time string must match ISO 8601 format" }
  ],
  sources: [
    automateDoc("convert-time-zone", "Convert a time zone"),
    automateDoc("date-time-values", "Customize or format date and time values in a flow"),
    { href: "https://learn.microsoft.com/en-us/azure/logic-apps/workflow-definition-language-functions-reference", label: "Workflow expression functions reference" }
  ]
};

export const docApprovalGuide: Guide = {
  slug: "sharepoint-document-approval-content-approval-flow",
  title: "Approve SharePoint documents with content approval and Power Automate",
  shortTitle: "SharePoint document approval",
  description: "Build a document approval flow for a SharePoint library. Turn on content approval so drafts stay hidden, send an approval when a file is added, then set the file to Approved or Rejected with the Set content approval status action and its ETag.",
  eyebrow: "Power Automate how-to",
  keywords: [
    "SharePoint document approval flow",
    "Set content approval status Power Automate",
    "SharePoint content approval",
    "Power Automate ETag content approval",
    "SharePoint require content approval",
    "approve file move to folder Power Automate"
  ],
  published,
  updated: published,
  quickAnswer: "In the library, turn on Require content approval for submitted items in Versioning settings. New files are then Pending or Draft and hidden from most readers. Build a flow on When a file is created in a folder: get the file's metadata for its ETag, Start and wait for an approval, then use Set content approval status with Approve or Reject, the file's ID, the ETag and the approver's comments. Email the author the result.",
  sections: [
    section(
      "choose",
      "Two ways to run a document approval",
      table(
        ["", "Content approval status", "Move to a folder"],
        ["How it works", "SharePoint marks the file Approved or Rejected", "The flow moves approved files to another folder"],
        ["Pending files", "Hidden from readers until approved", "Visible to anyone with access to the incoming folder"],
        ["Setup", "Library setting plus the flow", "Two folders plus the flow"],
        ["Best for", "Policies, published documents", "Simple intake, like invoices"]
      ),
      p("This guide covers content approval. Microsoft's template **Start an approval for new file to move it to a different folder** covers the folder method.")
    ),
    section(
      "library",
      "Turn on content approval",
      ol(
        "Open the library's **Settings** > **Library settings** > **Versioning settings**.",
        "Set **Require content approval for submitted items** to **Yes** and save."
      ),
      p("New uploads now have an **Approval Status** of **Pending**, or **Draft** if minor versions are on. Documents pending approval aren't visible to everyone until they're approved.")
    ),
    section(
      "flow",
      "Build the flow",
      ol(
        "Trigger: **When a file is created (properties only)** on the library.",
        "**Get file metadata**, with the file identifier from the trigger. It returns the **ETag**.",
        "**Start and wait for an approval**: Approve/Reject, First to respond. Add the file name and **Link to item** so approvers can open it.",
        "**Condition**: the approval's **Outcome** is equal to Approve.",
        "In each branch, **Set content approval status** with the site, library, the trigger's **ID**, the action (Approve or Reject), the comments and the **ETag**.",
        "Send the author an email with the outcome and comments."
      ),
      code(`Site Address:  (your site)
Library Name:  Policies
Id:            ID (from the trigger)
Action:        Approve
Comments:      @{first(body('Start_and_wait_for_an_approval')?['responses'])?['comments']}
ETag:          ETag (from Get file metadata)`, "Set content approval status"),
      note("The action's help says ETag is optional, but it's required for documents and pages. Without it the action fails on files.")
    ),
    section(
      "permissions",
      "Approvers and permissions",
      ul(
        "Approvers should be site owners or members. If you manage access with SharePoint groups, make sure approvers have at least the **Design** permission level.",
        "The account that owns the flow's SharePoint connection must also be able to approve items in the library.",
        "Approvers get the request by email, in Teams and in the Power Automate Approvals page."
      ),
      p("If approvers don't get the email, see [approval email not received](/errors/approval-email-not-received-power-automate).")
    ),
    section(
      "tips",
      "Make it robust",
      ul(
        "Use **When a file is created** rather than created or modified, so the approval doesn't fire again when the status changes.",
        "Approvals time out after 30 days. Add a parallel branch with a reminder, or set a timeout on the approval action and handle it.",
        "Set content approval status works in SharePoint Online and SharePoint Server 2019 only.",
        "Use the same flow for list items and pages, with the ETag from the matching metadata action."
      )
    )
  ],
  faqs: [
    {
      question: "Why does Set content approval status fail on a document?",
      answer: "Documents and pages need the ETag, even though the action marks it optional. Get it from Get file metadata and pass it in the ETag field. Content approval must also be turned on in the library."
    },
    {
      question: "Who can see a document while it's pending approval?",
      answer: "With content approval on, documents pending approval aren't visible to the library's readers until they're approved. That's the main reason to use it instead of a folder move."
    },
    {
      question: "Can I approve SharePoint documents without content approval?",
      answer: "Yes. Use a flow that sends an approval and moves the file to an approved folder, as in Microsoft's template Start an approval for new file to move it to a different folder."
    }
  ],
  relatedTools: [],
  relatedPatterns: ["power-automate-approval-with-sharepoint-status-sync"],
  relatedLinks: [
    { href: "/guides/power-automate-approvals-quick-start", label: "Approvals in Power Automate: quick start" },
    { href: "/errors/approval-timed-out-after-30-days-power-automate", label: "Error: approval timed out after 30 days" }
  ],
  sources: [
    { href: `${spDev}/guidance/require-doc-approval`, label: "Require approval of documents in SharePoint using Power Automate" },
    { href: `${spDev}/sharepoint-connector-actions-triggers`, label: "SharePoint connector actions and triggers" },
    automateDoc("trigger-sharepoint-library", "Trigger approvals from a SharePoint document library")
  ]
};
