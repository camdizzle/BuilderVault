import { automateDoc, canvasDoc, code, learnDoc, note, ol, p, powerFxDoc, section, table, tool, ul, type Guide } from "./types";

// Checked on 2026-11-29 against Microsoft's Attachments control, Camera control and Add picture control
// references, the SaveData, LoadData and ClearData reference, "Develop offline-capable canvas apps", and
// "Use data operations" (Select and Create CSV table) in the Power Automate docs. Flow shapes match the
// site's photo, offline and CSV patterns.

const published = "2026-11-29";

export const photosAttachmentsGuide: Guide = {
  slug: "power-apps-save-photos-attachments-sharepoint",
  title: "Save photos and attachments from Power Apps to SharePoint",
  shortTitle: "Photos and attachments to SharePoint",
  description: "The three ways to get files and photos from a canvas app into SharePoint: list item attachments through a form, photos sent to a document library by a flow, and Dataverse file and image columns. With the limits of each and the formulas to use.",
  eyebrow: "Power Fx how-to",
  keywords: [
    "Power Apps save photo to SharePoint",
    "Power Apps attachments SharePoint",
    "Power Apps camera to SharePoint library",
    "Power Apps add picture save",
    "Power Apps upload file to document library",
    "Power Apps attachment control"
  ],
  published,
  updated: published,
  quickAnswer: "To attach files to a SharePoint list item, add the Attachments field to an Edit form and save with SubmitForm: the Attachments control only adds and deletes files inside a form. To save a photo to a document library, take it with a Camera or Add picture control and send it to a flow that uses the Power Apps (V2) trigger with a File input, then SharePoint Create file. On Dataverse, use a file or image column instead.",
  sections: [
    section(
      "choose",
      "Pick the right place for the file",
      table(
        ["Where the file goes", "How the app sends it", "Good for", "Watch out for"],
        ["Attachments on a list item", "The Attachments control in an Edit form, saved with SubmitForm", "A few files that belong to one item", "Only works inside a form, and files are hard to reach from other tools"],
        ["A document library", "A flow with a Power Apps (V2) File input and SharePoint Create file", "Photos and documents that people browse, share or keep", "Needs a flow, and a file name you choose"],
        ["A Dataverse file or image column", "The column's control in a form, or Patch", "Apps already on Dataverse", "Dataverse licensing and storage"]
      )
    ),
    section(
      "attachments",
      "Attachments on a list item",
      p("Add the **Attachments** field to an Edit form whose data source is the list. The form creates an Attachments control for it. Files that users add or delete are only saved when the form is saved:"),
      code(`// Save button
SubmitForm(frmRequest)

// frmRequest.OnSuccess
Notify("Saved with " & CountRows(frmRequest.LastSubmit.Attachments) & " attachments.", NotificationType.Success);
Back()`, "Save the form, and its attachments"),
      p("Microsoft lists these limits for the classic Attachments control:"),
      ul(
        "It only adds and deletes files inside a form. Outside a form, it appears disabled.",
        "Its **Items** must be the list's Attachments column. Collections, and tables made with functions such as ForAll, aren't supported.",
        "In a browser users can pick several files and drag them in. In Power Apps Mobile they add one file at a time.",
        "Files in OneDrive or other cloud storage may not attach. Download them to the device first.",
        "Uploading and viewing attachments isn't supported in Teams on Android or iOS.",
        "Use **MaxAttachments** and **MaxAttachmentSize** (in MB, where 1 MB is 1,000,000 bytes) to limit what users can add."
      ),
      note("A newer modern Attachments control, in preview, also works outside a form. Check its current status before you rely on it in production.")
    ),
    section(
      "photo-library",
      "Photos to a document library",
      p("Take the photo with a **Camera** control, whose **Photo** property holds the last picture taken, or an **Add picture** control, which lets users take a photo or choose one from the device. Then hand it to a flow:"),
      table(
        ["Flow step", "Settings"],
        ["**Power Apps (V2)** trigger", "A **File** input, plus a **Text** input for the file name"],
        ["SharePoint: **Create file**", "**Folder Path**: `/Shared Documents/Request Photos`. **File Name**: the text input. **File Content**: `@{triggerBody()?['file']?['contentBytes']}`"],
        ["**Respond to a Power App or flow**", "A text output with the new file's path, if the app needs it"]
      ),
      code(`// Upload button. AddMediaButton1 is the Add picture button, UploadedImage1 its image
Set(varUploading, true);
IfError(
    SavePhoto.Run(
        {name: "photo.jpg", contentBytes: UploadedImage1.Image},
        "REQ-" & galRequests.Selected.ID & "-" & Text(Now(), "yyyymmdd-hhmmss") & ".jpg"
    );
    Notify("Photo saved.", NotificationType.Success),
    Notify("Upload failed: " & FirstError.Message, NotificationType.Error)
);
Set(varUploading, false)`, "Send the photo to the flow"),
      ul(
        "Use the **Power Apps (V2)** trigger. The older Power Apps trigger has no File input.",
        "With a Camera control, pass `Camera1.Photo` as the content.",
        "Put the item's ID and a timestamp in the file name, so a second photo doesn't overwrite the first.",
        "Pass the image itself. Turning it into text first, for example with JSON, changes what the flow receives."
      )
    ),
    section(
      "dataverse",
      "On Dataverse",
      p("Dataverse has its own file and image columns. Add the column to an Edit form and the form saves it, with no flow. See the [Dataverse file and image columns pattern](/patterns/dataverse-file-image-columns-canvas-app) for the formulas.")
    ),
    section(
      "problems",
      "When it doesn't work",
      table(
        ["What you see", "Likely cause", "Fix"],
        ["The Attachments control is greyed out", "It isn't inside an Edit form, or the form is in View mode", "Put it in an Edit form and set the form's **DefaultMode** to Edit or New"],
        ["Files appear in the control but not on the item", "The form was never submitted", "Save with `SubmitForm`, not a Patch of the other fields"],
        ["Each upload replaces the last photo", "Every file gets the same name", "Add the item ID and a timestamp to the name"],
        ["The flow's File input is missing", "The flow uses the older Power Apps trigger", "Rebuild the trigger as Power Apps (V2)"]
      ),
      p("Step-by-step fixes for the greyed-out control are on the [Attachments control disabled](/errors/attachments-control-disabled-power-apps) page.")
    )
  ],
  faqs: [
    {
      question: "Why can't I add attachments in Power Apps?",
      answer: "The classic Attachments control only adds and deletes files inside an Edit form, and its Items must be the list's Attachments column. Outside a form it appears disabled. Users also have to save the form for the files to be kept."
    },
    {
      question: "How do I save a photo from Power Apps to a SharePoint document library?",
      answer: "Send it to a flow. Use the Power Apps (V2) trigger with a File input, then SharePoint Create file with the input's contentBytes as the file content. In the app, call the flow with a record such as {name: \"photo.jpg\", contentBytes: UploadedImage1.Image}."
    },
    {
      question: "Can I use the Attachments control outside a form?",
      answer: "Not the classic control: outside a form it is disabled. Microsoft's modern Attachments control, in preview, also works outside a form."
    }
  ],
  relatedTools: ["patch-formula-builder"],
  relatedPatterns: ["save-camera-photo-to-sharepoint-library-power-apps", "power-apps-attachment-control-guidance", "dataverse-file-image-columns-canvas-app"],
  relatedLinks: [
    { href: "/guides/power-apps-patch-vs-submitform-vs-collect", label: "Patch, SubmitForm or Collect" },
    { href: "/errors/responsetimeout-power-apps-flow-120-seconds", label: "Fix: flow didn't respond within 120 seconds" }
  ],
  sources: [
    canvasDoc("controls/control-attachments", "Attachments control"),
    canvasDoc("controls/control-camera", "Camera control"),
    canvasDoc("controls/control-add-picture", "Add picture control")
  ]
};

export const offlineSaveDataGuide: Guide = {
  slug: "power-apps-offline-savedata-loaddata",
  title: "Make a Power Apps canvas app work offline with SaveData and LoadData",
  shortTitle: "Offline apps with SaveData and LoadData",
  description: "How to keep data on the device with SaveData and LoadData, queue changes while offline and send them when the connection returns, and the limits Microsoft sets: 1 MB in a browser or Teams, device memory on phones, plain text storage on the web.",
  eyebrow: "Power Fx how-to",
  keywords: [
    "Power Apps offline",
    "Power Apps SaveData LoadData",
    "Power Apps offline SharePoint",
    "Power Apps Connection.Connected",
    "Power Apps offline sync",
    "SaveData limit"
  ],
  published,
  updated: published,
  quickAnswer: "Load your data into a collection, keep a copy on the device with SaveData, and read it back with LoadData when Connection.Connected is false. Put changes made offline in a second collection, save that too, and Patch them to the data source when the device is back online. It works in Power Apps Mobile. In a browser or Teams, SaveData is limited to 1 MB, and the functions don't work in Studio. For Dataverse, use the built-in offline feature instead.",
  sections: [
    section(
      "when",
      "When to use it",
      table(
        ["Your data source", "Use"],
        ["Dataverse", "The built-in mobile offline feature, which downloads data and syncs changes for you"],
        ["SharePoint, SQL Server or any other connector", "SaveData and LoadData, with your own sync, as on this page"]
      ),
      p("Offline only works in the Power Apps Mobile players on iOS, Android and Windows. A canvas app in a web browser can't run offline, even on a phone.")
    ),
    section(
      "cache",
      "Step 1: keep a copy on the device",
      code(`// App.OnStart
If(
    Connection.Connected,
    ClearCollect(colSites, Filter(Sites, Active));
    SaveData(colSites, "sites"),
    LoadData(colSites, "sites", true)
);
LoadData(colQueue, "queue", true)`, "Load online, fall back to the device"),
      ul(
        "The third argument of LoadData, `true`, stops an error when nothing has been saved yet, such as the first time the app opens offline.",
        "LoadData adds to what is already in the collection. Call `Clear` first if you load the same collection more than once.",
        "The name is a key, not a file name, and it is private to the app. It can't contain any of `* \" . ? : \\ < > | /`.",
        "The collection must be defined somewhere by Collect or ClearCollect, even if LoadData is what fills it."
      )
    ),
    section(
      "queue",
      "Step 2: queue changes made offline",
      code(`// Save button
If(
    Connection.Connected,
    Patch(Inspections, Defaults(Inspections), {Title: txtTitle.Text, Notes: txtNotes.Text}),
    Collect(colQueue, {Title: txtTitle.Text, Notes: txtNotes.Text, LocalId: GUID()});
    SaveData(colQueue, "queue")
);
Notify(If(Connection.Connected, "Saved.", "Saved on this device. It will be sent when you're online."))`, "Save now, or keep it for later"),
      p("Call SaveData straight after every change to the queue. If the app closes before the next save, the change is lost.")
    ),
    section(
      "sync",
      "Step 3: send the queue when the connection returns",
      code(`// Timer: Duration 30000, Repeat and AutoStart on. OnTimerEnd:
If(
    Connection.Connected && CountRows(colQueue) > 0,
    ForAll(
        colQueue As q,
        IfError(
            Patch(Inspections, Defaults(Inspections), {Title: q.Title, Notes: q.Notes});
            Remove(colQueue, q),
            false
        )
    );
    SaveData(colQueue, "queue")
)`, "Sync on a timer"),
      p("A record is only removed from the queue once its Patch succeeds, so a failure leaves it there for the next try. SaveData and LoadData don't resolve conflicts: if someone else changed the same record while the device was offline, your formulas decide what wins.")
    ),
    section(
      "limits",
      "Limits to plan for",
      table(
        ["Limit", "What Microsoft says"],
        ["Browser and Teams", "SaveData is limited to 1 MB"],
        ["Power Apps Mobile", "No fixed limit, but the functions work on an in-memory collection. Expect 30 MB to 70 MB of memory to be available"],
        ["Power Apps Studio", "The functions don't work while you author the app in a browser. Test on a phone or tablet"],
        ["Security", "Data saved in a web browser is stored as plain text and isn't encrypted. Don't use SaveData for sensitive data on the web"],
        ["Shared devices", "Data may or may not be kept apart when different Power Apps users sign in under the same device account"],
        ["Dataverse lookups", "A collection filled with LoadData can't update a Dataverse lookup column"]
      ),
      note("Photos take a lot of space. Microsoft's own example warns that with the 1 MB limit, a camera photo may not fit even once. Save photos online, or keep only a few on the device.")
    ),
    section(
      "clear",
      "Clear the device copy",
      code(`ClearData("queue")   // one name
ClearData()          // everything this app saved`, "ClearData"),
      p("Clear the cache when a user signs out on a shared device, or when the shape of a saved collection changes in a new version of the app.")
    ),
    section(
      "test",
      "Test it",
      ol(
        "Publish the app and open it in Power Apps Mobile while online, so the cache is filled.",
        "Turn on airplane mode, close the app completely and open it again. The data should still be there.",
        "Save a record offline, close the app, then turn the connection back on and open it. The timer should send the record."
      )
    )
  ],
  faqs: [
    {
      question: "Does SaveData work in a web browser?",
      answer: "Yes, but it is limited to 1 MB in a browser and in Teams, and the data is stored as plain text. It doesn't work while you are authoring in Power Apps Studio. A canvas app in a browser can't run offline at all."
    },
    {
      question: "How much data can SaveData store on a phone?",
      answer: "There's no fixed limit in Power Apps Mobile, but the functions work on an in-memory collection. Microsoft says to expect 30 MB to 70 MB of available memory and to test on the devices your users have."
    },
    {
      question: "Why does LoadData fail the first time the app runs?",
      answer: "Nothing has been saved under that name yet. Pass true as the third argument, LoadData(colQueue, \"queue\", true), to skip the error when there's nothing to load."
    }
  ],
  relatedTools: ["power-fx-formatter"],
  relatedPatterns: ["power-apps-offline-savedata-loaddata"],
  relatedLinks: [
    { href: "/errors/there-was-a-problem-loading-your-data-loaddata-power-apps", label: "Fix: There was a problem loading your data" },
    { href: "/guides/power-apps-patch-vs-submitform-vs-collect", label: "Patch, SubmitForm or Collect" }
  ],
  sources: [
    powerFxDoc("reference/function-savedata-loaddata", "SaveData, LoadData and ClearData functions"),
    canvasDoc("offline-apps", "Develop offline-capable canvas apps")
  ]
};

export const sharePointToCsvGuide: Guide = {
  slug: "power-automate-export-sharepoint-list-csv",
  title: "Export a SharePoint list to CSV with Power Automate",
  shortTitle: "SharePoint list to CSV with a flow",
  description: "A flow that reads a SharePoint list, turns choice, person and lookup columns into plain text with Select, builds the file with Create CSV table, and saves or emails it on a schedule. With how to get past the first 100 items.",
  eyebrow: "Power Automate how-to",
  keywords: [
    "Power Automate export SharePoint list to CSV",
    "Create CSV table Power Automate",
    "SharePoint list to CSV flow",
    "Power Automate CSV email attachment",
    "Create CSV table choice column",
    "Power Automate Select action"
  ],
  published,
  updated: published,
  quickAnswer: "Get items from the list, with Top Count or pagination set so you get every item. Use Select to make one simple object per item, reading the Value of choice columns and the DisplayName of person columns. Give the Select output to Create CSV table, then save it with Create file or attach it to an email. Run it on a Recurrence trigger for a regular export.",
  sections: [
    section(
      "flow",
      "The flow",
      table(
        ["Step", "Settings"],
        ["**Recurrence** trigger", "For example, every Monday at 7:00 in your time zone. Use a manual or Power Apps trigger for exports on demand"],
        ["SharePoint: **Get items**", "Site and list. **Top Count** up to 5000, or turn on **Pagination** in the action's settings for more"],
        ["Data Operation: **Select**", "**From**: the `value` of Get items. **Map**: one key per CSV column"],
        ["Data Operation: **Create CSV table**", "**From**: the output of Select. **Columns**: Automatic"],
        ["SharePoint: **Create file**", "**File Name**: `requests-@{formatDateTime(utcNow(), 'yyyy-MM-dd')}.csv`. **File Content**: the output of Create CSV table"],
        ["Office 365 Outlook: **Send an email (V2)**, optional", "Attach the file: the same name, with the CSV output as content"]
      ),
      tool("recurrence-schedule-planner", "Pick the days, time and time zone, and check the next run times before you set the Recurrence trigger.")
    ),
    section(
      "select",
      "Step 1: flatten the columns with Select",
      p("Get items returns choice, person and lookup columns as objects. Create CSV table with Automatic columns would put those objects in the file as JSON. Select turns each item into a flat object with only the columns you want, in the order you want:"),
      table(
        ["CSV column (key)", "Value"],
        ["`Title`", "`item()?['Title']`"],
        ["`Status`", "`item()?['Status']?['Value']`"],
        ["`Requested by`", "`item()?['Author']?['DisplayName']`"],
        ["`Department`", "`item()?['Department']?['Value']`"],
        ["`Created`", "`formatDateTime(item()?['Created'], 'yyyy-MM-dd')`"]
      ),
      p("The keys become the CSV headers, so give them the names people expect to see. Column names in the expressions are internal names, which can differ from what the list shows."),
      tool("sharepoint-internal-name-helper", "Work out a column's internal name from its display name before you write the expressions.")
    ),
    section(
      "csv",
      "Step 2: build the CSV",
      p("Create CSV table turns an array of objects into a table with a header row. With **Columns** set to Automatic, the headers come from the keys of the objects. With **Custom**, you name each header and its value, which also works without a Select."),
      ul(
        "Give it an array. A single object, or text, gives an error. See [columns must be specified](/errors/create-csv-table-columns-must-be-specified-power-automate).",
        "Dates come out exactly as they are in the data. Format them in Select, and convert from UTC if the reader needs local times.",
        "If people open the file in Excel and see broken accented characters, add a byte order mark to the start of the file content, as below."
      ),
      code(`concat(
    decodeUriComponent('%EF%BB%BF'),
    body('Create_CSV_table')
)`, "File Content with a byte order mark")
    ),
    section(
      "all-items",
      "Step 3: make sure you got every item",
      p("Get items returns 100 items by default. Set **Top Count** up to 5,000, or turn on **Pagination** in the action's settings and set a threshold. Pagination can go up to 5,000 items on most Microsoft 365 licences and 100,000 on premium licences."),
      p("A **Filter Query** that has to look at more than 5,000 items fails unless the column is indexed. See [the list view threshold error](/errors/exceeds-list-view-threshold-power-automate)."),
      tool("odata-filter-query-builder", "Build a Filter Query for Get items, such as only this month's items, so the export stays small.")
    ),
    section(
      "check",
      "Check the export",
      ul(
        "Count the rows: compare `length(body('Select'))` with the number of items in the list.",
        "Open the file in Excel and check the header row, a date and a person column.",
        "Run it once with a filter that returns no items. The file should contain only the header row."
      )
    )
  ],
  faqs: [
    {
      question: "How do I export a SharePoint list to CSV in Power Automate?",
      answer: "Use Get items, then Select to choose and flatten the columns, then Create CSV table with the Select output, then Create file to save it to SharePoint or OneDrive, or attach it to an email."
    },
    {
      question: "Why does my CSV show JSON for choice and person columns?",
      answer: "Those columns are objects. Read the part you want in a Select before Create CSV table: item()?['Status']?['Value'] for a choice and item()?['Author']?['DisplayName'] for a person."
    },
    {
      question: "Why does my export only have 100 rows?",
      answer: "Get items returns 100 items by default. Set Top Count up to 5,000, or turn on Pagination in the action's settings and set a threshold."
    }
  ],
  relatedTools: ["recurrence-schedule-planner", "odata-filter-query-builder", "sharepoint-internal-name-helper"],
  relatedPatterns: ["export-collection-to-csv-power-apps"],
  relatedLinks: [
    { href: "/guides/sharepoint-get-items-filter-query", label: "Get items and Filter Query" },
    { href: "/guides/power-automate-choice-person-lookup-values", label: "Read choice, person and lookup values in a flow" }
  ],
  sources: [
    automateDoc("data-operations", "Use data operations (Select, Create CSV table)"),
    learnDoc("connectors/sharepointonline", "SharePoint connector reference")
  ]
};
