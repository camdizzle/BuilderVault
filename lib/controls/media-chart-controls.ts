import { code, note, p, section, table, ul } from "../guides/types";
import { controlDoc, modernDoc, type ControlPage } from "./types";

// Checked on 2026-12-02 against Microsoft's canvas app control reference pages for Camera, Add picture, Barcode reader
// (and the retired Barcode scanner), Microphone, Audio and Video, Attachments (classic and the modern preview control),
// Timer, Export and Import, Column/Line/Pie chart, and Power BI tile.

const published = "2026-12-02";

export const cameraControl: ControlPage = {
  slug: "camera",
  name: "Camera",
  category: "Media and devices",
  title: "Camera control in Power Apps: take photos and save them",
  description: "How the Power Apps Camera control takes photos with Photo or Stream, switches between cameras, which browsers support it, its resolution limit, and how to save the picture to SharePoint or Dataverse.",
  keywords: ["Power Apps camera control", "take photo Power Apps", "camera Stream Power Apps", "switch camera Power Apps", "save photo SharePoint Power Apps"],
  published,
  updated: published,
  quickAnswer: "The Camera control shows a live camera view. Selecting it captures a picture into Photo, and Stream gives a new image every StreamRate milliseconds. Pick which camera to use with the Camera property and AvailableDevices. Save the picture by collecting camMain.Photo and sending it to a flow or an image column. For phone apps where people expect the device's own camera screen, the Add picture control is often simpler.",
  insert: "**Insert** > **Media** > **Camera**.",
  versions: "Classic only.",
  watchOut: "Microsoft lists a maximum resolution of 640 x 480 for this control. For sharper photos on a phone, use the Add picture control, which opens the device's own camera.",
  properties: [
    ["`Photo`", "The picture taken when the person selects the control."],
    ["`Stream`", "An image updated automatically, every `StreamRate` milliseconds."],
    ["`StreamRate`", "How often Stream updates, in milliseconds."],
    ["`OnStream`", "Runs each time Stream updates."],
    ["`Camera`", "Which camera to use, as a number. Matches an entry in `AvailableDevices`."],
    ["`AvailableDevices`", "A table of the cameras on the device."],
    ["`OnSelect`", "Runs when the person selects the control, which also takes the photo."]
  ],
  sections: [
    section(
      "save",
      "Take a photo and keep it",
      code(`// camMain.OnSelect
Collect(colPhotos, {Photo: camMain.Photo, Taken: Now()})

// imgPreview.Image
Last(colPhotos).Photo`),
      p("To store it, send the photo to a flow or patch it into a Dataverse image column. The [save camera photo to SharePoint](/patterns/save-camera-photo-to-sharepoint-library-power-apps) pattern shows the flow route.")
    ),
    section(
      "switch",
      "Switch between front and back cameras",
      code(`// drpCamera.Items
camMain.AvailableDevices

// camMain.Camera
drpCamera.Selected.Id`)
    ),
    section(
      "support",
      "Where it works",
      p("Microsoft lists support in the Power Apps mobile app and in current Edge, Chrome, Firefox and Opera browsers. People are asked for permission to use the camera the first time.")
    )
  ],
  faqs: [
    { question: "How do I save a photo from the Power Apps camera to SharePoint?", answer: "Pass camMain.Photo to a Power Automate flow that creates a file in a document library, or use the Add picture control's Media with a flow. The save camera photo pattern walks through it." },
    { question: "Why are my Power Apps camera photos low quality?", answer: "The Camera control's maximum resolution is 640 x 480. Use the Add picture control on phones to use the device's own camera." }
  ],
  relatedControls: ["add-picture", "image", "barcode-reader"],
  relatedFunctions: ["collect", "patch", "now-today-istoday"],
  relatedGuides: ["power-apps-save-photos-attachments-sharepoint"],
  relatedErrors: [],
  relatedPatterns: ["save-camera-photo-to-sharepoint-library-power-apps", "dataverse-file-image-columns-canvas-app"],
  relatedTools: [],
  sources: [controlDoc("control-camera", "Camera control in Power Apps")]
};

export const addPictureControl: ControlPage = {
  slug: "add-picture",
  name: "Add picture",
  category: "Media and devices",
  title: "Add picture control in Power Apps: upload or take a photo",
  description: "How the Power Apps Add picture control lets people pick an image or take one with the device camera, how its Media and OnChange work, and how to save the picture.",
  keywords: ["Power Apps add picture", "upload image Power Apps", "AddMediaButton Media", "add picture OnChange", "take photo phone Power Apps"],
  published,
  updated: published,
  quickAnswer: "Add picture is a grouped control: an Image that previews the picture and a button that opens a file picker, or the camera on a phone. The chosen picture is in the button's Media property, and OnChange runs after a picture is chosen. Save it by sending Media to a flow or patching it into an image column.",
  insert: "**Insert** > **Media** > **Add picture**.",
  versions: "Classic only.",
  watchOut: "The picture is in the inner button, usually named AddMediaButton1, not in the group. Rename the button so formulas stay readable.",
  properties: [
    ["`Media`", "On the button. The picture that was chosen."],
    ["`OnChange`", "On the button. Runs after a picture is chosen."],
    ["`FileName`", "On the button. The name of the chosen file."],
    ["`Image`", "On the image. Shows the chosen picture, set to the button's Media."]
  ],
  sections: [
    section(
      "save",
      "Save the picture",
      code(`// btnAddPhoto.OnChange
Patch(Inspections, galInspections.Selected, {Photo: btnAddPhoto.Media})`),
      p("That works for a Dataverse image column. For SharePoint, send the picture to a flow, as in the [save photos and attachments guide](/guides/power-apps-save-photos-attachments-sharepoint).")
    ),
    section(
      "reset",
      "Clear it for the next picture",
      code(`Reset(btnAddPhoto)`)
    )
  ],
  faqs: [
    { question: "Can people take a photo with Add picture?", answer: "Yes. On a phone or tablet, the button offers the device camera as well as the photo library." },
    { question: "Camera or Add picture?", answer: "Add picture uses the device's own camera and file picker, which suits phones. The Camera control shows a live view inside the app and can stream images." }
  ],
  relatedControls: ["camera", "image", "attachments"],
  relatedFunctions: ["patch", "reset"],
  relatedGuides: ["power-apps-save-photos-attachments-sharepoint"],
  relatedErrors: [],
  relatedPatterns: ["dataverse-file-image-columns-canvas-app", "save-camera-photo-to-sharepoint-library-power-apps"],
  relatedTools: [],
  sources: [controlDoc("control-add-picture", "Add picture control in Power Apps")]
};

export const barcodeReaderControl: ControlPage = {
  slug: "barcode-reader",
  name: "Barcode reader",
  category: "Media and devices",
  title: "Barcode reader control in Power Apps: scan barcodes and QR codes",
  description: "How the Power Apps Barcode reader scans barcodes and QR codes on phones and tablets, reads results from Barcodes and OnScan, which devices support it, and what replaced the old barcode scanners.",
  keywords: ["Power Apps barcode reader", "scan QR code Power Apps", "barcode OnScan", "barcode scanner retired Power Apps", "barcode reader browser"],
  published,
  updated: published,
  quickAnswer: "The Barcode reader is a button that opens the device camera to scan barcodes and QR codes. After a scan, OnScan runs and the results are in the Barcodes table, with a Value and a Type for each code. Use the value to look up a record. It works in the Power Apps mobile app on Android, iOS and Windows, not in a web browser. It replaces the retired Barcode scanner.",
  insert: "**Insert** > **Media** > **Barcode reader**.",
  versions: "The Barcode reader replaces the retired Barcode scanner and the older web barcode scanner. Apps still using those should switch.",
  watchOut: "Scanning doesn't work in a web browser. Test on a phone or tablet in the Power Apps mobile app.",
  properties: [
    ["`Barcodes`", "A table of scanned codes, each with `Value` and `Type`."],
    ["`OnScan`", "Runs after a successful scan."],
    ["`OnCancel`", "Runs if the person closes the scanner without scanning."],
    ["`OnChange`", "Runs when the scanned results change."],
    ["`BarcodeType`", "Which barcode types to look for. Detected automatically by default."],
    ["`Text`", "The button's label."]
  ],
  sections: [
    section(
      "lookup",
      "Scan and look up a record",
      code(`// brScan.OnScan
Set(varAsset, LookUp(Assets, AssetTag = First(brScan.Barcodes).Value));
If(
    IsBlank(varAsset),
    Notify("No asset with that tag", NotificationType.Warning),
    Navigate(scrAsset)
)`),
      p("The [barcode lookup guide](/guides/power-apps-barcode-reader-scan-lookup) builds this out, including a typed fallback for when the camera can't read a code.")
    ),
    section(
      "fallback",
      "Plan for the browser",
      ul(
        "Add a text input so people can type the code when they're on a laptop.",
        "Hide the Barcode reader where it can't work, for example with `Param(\"source\")` or a screen-size check, or just explain it needs the mobile app."
      )
    )
  ],
  faqs: [
    { question: "Can Power Apps scan QR codes?", answer: "Yes. The Barcode reader reads QR codes and common barcode types. It needs the Power Apps mobile app on Android, iOS or Windows." },
    { question: "Why doesn't my barcode scanner work in the browser?", answer: "The Barcode reader doesn't scan in a web browser. Use the mobile app, and give browser users a text box to type the code." }
  ],
  relatedControls: ["camera", "text-input", "button"],
  relatedFunctions: ["lookup", "first-last", "set", "notify", "navigate"],
  relatedGuides: ["power-apps-barcode-reader-scan-lookup"],
  relatedErrors: [],
  relatedPatterns: ["barcode-scanner-lookup-record-power-apps"],
  relatedTools: [],
  sources: [controlDoc("control-new-barcode-scanner", "Barcode reader control in Power Apps"), controlDoc("control-barcode-scanner", "Barcode scanner control (retired)")]
};

export const microphoneControl: ControlPage = {
  slug: "microphone",
  name: "Microphone",
  category: "Media and devices",
  title: "Microphone control in Power Apps: record audio",
  description: "How the Power Apps Microphone control records audio, where the recording is kept, how to play it back and save it, and which browsers and devices support it.",
  keywords: ["Power Apps microphone", "record audio Power Apps", "microphone Audio property", "save audio Power Apps", "voice note Power Apps"],
  published,
  updated: published,
  quickAnswer: "The Microphone control records audio while people hold or toggle it, and the recording is in its Audio property. OnStart and OnStop run when recording starts and stops, so OnStop is where you collect or save the clip. Play it back with an Audio control whose Media is the recording. Microsoft lists support in the mobile app and in current Edge, Chrome and Firefox.",
  insert: "**Insert** > **Media** > **Microphone**.",
  versions: "Classic only.",
  watchOut: "The recording is replaced each time. Collect it in OnStop if people may record more than once.",
  properties: [
    ["`Audio`", "The latest recording."],
    ["`OnStart`", "Runs when recording starts."],
    ["`OnStop`", "Runs when recording stops."],
    ["`Mic`", "Which microphone to use on devices with more than one."]
  ],
  sections: [
    section(
      "notes",
      "Voice notes",
      code(`// micNote.OnStop
Collect(colNotes, {Clip: micNote.Audio, Recorded: Now()})

// audPlayback.Media (inside a gallery of colNotes)
ThisItem.Clip`),
      p("To keep the clips, send them to a flow that saves files, or to a Dataverse file column.")
    )
  ],
  faqs: [
    { question: "Does the Power Apps microphone work in a browser?", answer: "Microsoft lists support in current Edge, Chrome and Firefox as well as the mobile app. People are asked for permission the first time." }
  ],
  relatedControls: ["audio-video", "camera"],
  relatedFunctions: ["collect", "now-today-istoday", "patch"],
  relatedGuides: [],
  relatedErrors: [],
  relatedPatterns: ["dataverse-file-image-columns-canvas-app"],
  relatedTools: [],
  sources: [controlDoc("control-microphone", "Microphone control in Power Apps")]
};

export const audioVideoControl: ControlPage = {
  slug: "audio-video",
  name: "Audio and Video",
  category: "Media and devices",
  title: "Audio and Video controls in Power Apps: play media and YouTube",
  description: "How the Power Apps Audio and Video controls play uploaded files, web media and YouTube videos, start and pause from formulas, and which media sources work.",
  keywords: ["Power Apps video control", "Power Apps audio control", "YouTube Power Apps", "AutoStart video", "play video Power Apps"],
  published,
  updated: published,
  quickAnswer: "The Audio and Video controls play whatever their Media property points to: a file uploaded to the app, a recording, an HTTPS URL, or for Video, a YouTube link. AutoStart plays when the screen appears, AutoPause stops when people leave, Loop repeats, and Start can play or stop it from a formula. OnEnd runs when the media finishes.",
  insert: "**Insert** > **Media** > **Audio** or **Video**.",
  versions: "Classic only.",
  watchOut: "Microsoft says media from the web must use HTTPS and be reachable without signing in, and Azure Media Services links are no longer supported.",
  properties: [
    ["`Media`", "What to play: uploaded media, a recording, a URL or a YouTube link."],
    ["`AutoStart`", "Plays when the screen appears."],
    ["`AutoPause`", "Pauses when people leave the screen."],
    ["`Start`", "Plays when it becomes true."],
    ["`Loop`", "Plays again from the start when it ends."],
    ["`ShowControls`", "Shows the play, pause and volume controls."],
    ["`OnEnd`, `OnPause`, `OnStart`", "Run when the media ends, pauses or starts."]
  ],
  sections: [
    section(
      "training",
      "Mark a training video as watched",
      code(`// vidTraining.Media
"https://www.youtube.com/watch?v=VIDEO_ID"

// vidTraining.OnEnd
Patch(Training, LookUp(Training, Employee = User().Email), {Watched: true})`)
    ),
    section(
      "start",
      "Play from a button",
      code(`// btnPlay.OnSelect
Set(varPlay, false); Set(varPlay, true)

// audIntro.Start
varPlay`),
      p("Setting the variable to false then true makes sure Start changes, so the audio plays again.")
    )
  ],
  faqs: [
    { question: "Can Power Apps play YouTube videos?", answer: "Yes. Set a Video control's Media to the YouTube link." },
    { question: "Why won't my video play?", answer: "Web media must use HTTPS and be reachable without signing in. Files behind a SharePoint sign-in often fail; upload the media to the app or host it publicly." }
  ],
  relatedControls: ["microphone", "image", "timer", "stream"],
  relatedFunctions: ["set", "patch", "user"],
  relatedGuides: [],
  relatedErrors: [],
  relatedPatterns: [],
  relatedTools: [],
  sources: [controlDoc("control-audio-video", "Audio and Video controls in Power Apps")]
};

export const attachmentsControl: ControlPage = {
  slug: "attachments",
  name: "Attachments",
  category: "Media and devices",
  title: "Attachments control in Power Apps: add files to SharePoint and Dataverse",
  description: "How the Power Apps Attachments control adds, shows and removes files on SharePoint list items and Dataverse records, its size and count limits, and the modern Attachments control.",
  keywords: ["Power Apps attachments control", "SharePoint attachments Power Apps", "MaxAttachmentSize", "attachments outside form Power Apps", "upload file Power Apps"],
  published,
  updated: published,
  quickAnswer: "The Attachments control lets people add, view and remove files on a record. In a form, it's the card for a SharePoint list's Attachments or a Dataverse attachment column, and SubmitForm saves the files. Set MaxAttachments and MaxAttachmentSize to limit what people add. The control's Items must be that attachment column; it can't take a collection.",
  insert: "Add the **Attachments** field to an Edit form. Copy the control out of the form to use it elsewhere, or use the modern **Attachments** control.",
  versions: "Classic, plus a [modern Attachments control](/controls/attachments-modern) in preview that works outside forms and saves with Patch or SubmitForm.",
  watchOut: "MaxAttachmentSize is in megabytes, where Microsoft counts 1 MB as 1,000,000 bytes. Set it below the data source's own limit so people see a clear message rather than a save error.",
  properties: [
    ["`Items`", "The attachments to show: the record's attachment column."],
    ["`MaxAttachments`", "The most files people can add."],
    ["`MaxAttachmentSize`", "The largest file, in MB."],
    ["`Attachments`", "The files now in the control, including new ones."],
    ["`OnAddFile`, `OnRemoveFile`", "Run when a file is added or removed."],
    ["`DisplayMode`", "Set to `DisplayMode.View` to show files without changing them."]
  ],
  sections: [
    section(
      "flow",
      "Send attachments to a flow",
      code(`// btnSend.OnSelect
MyFlow.Run(
    ForAll(attFiles.Attachments,
        {name: Name, contentBytes: Value})
)`),
      p("The flow's trigger needs an array input for this. The [attachment control guidance](/patterns/power-apps-attachment-control-guidance) pattern covers the details.")
    ),
    section(
      "limits",
      "Limits",
      ul(
        "Items must be a SharePoint attachments column or a Dataverse attachments column, not a collection.",
        "SharePoint list attachments go with the list item, not into a document library. To file documents in a library, use a flow.",
        "The modern Attachments control (preview) works outside a form and saves with Patch or SubmitForm."
      )
    )
  ],
  faqs: [
    { question: "Can I use the Attachments control outside a form?", answer: "Yes. Copy the control from a form, or use the modern Attachments control, then save with Patch or send the files to a flow." },
    { question: "How do I limit attachment size in Power Apps?", answer: "Set MaxAttachmentSize in megabytes, and MaxAttachments for the number of files." }
  ],
  relatedControls: ["attachments-modern", "edit-form-display-form", "add-picture", "pdf-viewer"],
  relatedFunctions: ["submitform", "patch", "forall"],
  relatedGuides: ["power-apps-save-photos-attachments-sharepoint", "power-apps-customize-sharepoint-list-form"],
  relatedErrors: [],
  relatedPatterns: ["power-apps-attachment-control-guidance"],
  relatedTools: [],
  sources: [controlDoc("control-attachments", "Attachments control in Power Apps"), modernDoc("modern-control-attachments", "Attachments modern control")]
};

export const timerControl: ControlPage = {
  slug: "timer",
  name: "Timer",
  category: "Media and devices",
  title: "Timer control in Power Apps: countdowns, auto-refresh and autosave",
  description: "How the Power Apps Timer control counts down and runs OnTimerEnd, how Duration, Repeat and AutoStart work, why timers don't run while editing, and how to auto-refresh data or show a countdown.",
  keywords: ["Power Apps timer", "OnTimerEnd", "auto refresh Power Apps timer", "countdown Power Apps", "timer Repeat AutoStart"],
  published,
  updated: published,
  quickAnswer: "A Timer counts for its Duration in milliseconds and then runs OnTimerEnd. Turn on Repeat to run it again and again, such as to refresh data every minute, and AutoStart to start it when the screen appears. Start can begin or stop it from a variable. Hide it with Visible set to false; it still runs. In Power Apps Studio, timers only run in Preview.",
  insert: "**Insert** > **Input** > **Timer**.",
  versions: "Classic only.",
  watchOut: "A timer that refreshes data every few seconds can hit service limits for everyone using the app. Keep the interval as long as the job allows.",
  properties: [
    ["`Duration`", "How long the timer runs, in milliseconds. Up to 24 hours; 60 seconds by default."],
    ["`OnTimerEnd`", "Runs when the timer finishes."],
    ["`OnTimerStart`", "Runs when it starts."],
    ["`Repeat`", "Starts again when it finishes."],
    ["`AutoStart`", "Starts when the screen appears."],
    ["`Start`", "Starts the timer when true."],
    ["`Value`", "How many milliseconds have passed."],
    ["`Reset`", "Sets it back to zero when true."]
  ],
  sections: [
    section(
      "refresh",
      "Refresh data every minute",
      code(`// tmrRefresh.Duration
60000

// tmrRefresh.Repeat
true

// tmrRefresh.AutoStart
true

// tmrRefresh.OnTimerEnd
Refresh(Orders)`)
    ),
    section(
      "countdown",
      "Show a countdown",
      code(`// lblCountdown.Text
RoundDown((tmrQuiz.Duration - tmrQuiz.Value) / 1000, 0) & " seconds left"`)
    ),
    section(
      "autosave",
      "Autosave",
      p("A repeating timer that saves a draft every minute or two protects long forms. The [timer auto-refresh and autosave](/patterns/power-apps-timer-auto-refresh-autosave) pattern shows how to save only when something changed.")
    )
  ],
  faqs: [
    { question: "Why isn't my Power Apps timer running?", answer: "In Power Apps Studio, timers run only in Preview mode. Also check Start or AutoStart is true." },
    { question: "What's the maximum timer duration?", answer: "Microsoft lists 24 hours. Duration is in milliseconds, so one minute is 60000." }
  ],
  relatedControls: ["progress-bar-spinner", "label", "screen"],
  relatedFunctions: ["refresh", "set", "round", "patch"],
  relatedGuides: [],
  relatedErrors: [],
  relatedPatterns: ["power-apps-timer-auto-refresh-autosave"],
  relatedTools: [],
  sources: [controlDoc("control-timer", "Timer control in Power Apps")]
};

export const exportImportControl: ControlPage = {
  slug: "export-import",
  name: "Export and Import",
  category: "Media and devices",
  title: "Export and Import controls in Power Apps: move a collection between apps",
  description: "What the Power Apps Export and Import controls do, why the file they make can only be read by Power Apps, and how to export real CSV or Excel files instead.",
  keywords: ["Power Apps export control", "Power Apps import control", "export collection Power Apps", "export to CSV Power Apps", "import data canvas app"],
  published,
  updated: published,
  quickAnswer: "The Export control saves a collection to a file, and the Import control loads such a file back into an app. Microsoft notes the file can only be read by Power Apps, so this suits moving data between apps or devices, not making a spreadsheet. To give people a CSV or Excel file, build the text with Concat and send it to a flow, or use Download.",
  insert: "**Insert** > **Input** > **Export** or **Import**.",
  versions: "Classic only.",
  watchOut: "People often expect a CSV. The Export control doesn't make one.",
  properties: [
    ["`Data`", "Export. The collection to save."],
    ["`Data`", "Import. The data that was loaded, read after OnSelect."],
    ["`OnSelect`", "Runs when the control is selected."]
  ],
  sections: [
    section(
      "csv",
      "A real CSV instead",
      code(`Set(
    varCsv,
    "Title,Status" & Char(10) &
    Concat(colTasks, Title & "," & Status, Char(10))
)`),
      p("Send varCsv to a flow that creates a file, as the [export collection to CSV](/patterns/export-collection-to-csv-power-apps) pattern shows.")
    ),
    section(
      "offline",
      "Keeping data on the device",
      p("For keeping data between sessions on one device, [SaveData and LoadData](/functions/savedata-loaddata) are simpler than Export and Import.")
    )
  ],
  faqs: [
    { question: "Can the Export control make an Excel or CSV file?", answer: "No. Microsoft says the file can only be read by Power Apps. Build CSV text with Concat and save it with a flow." }
  ],
  relatedControls: ["data-table", "gallery"],
  relatedFunctions: ["concat", "savedata-loaddata", "char-unichar", "set"],
  relatedGuides: [],
  relatedErrors: [],
  relatedPatterns: ["export-collection-to-csv-power-apps"],
  relatedTools: [],
  sources: [controlDoc("control-export-import", "Export and Import controls in Power Apps")]
};

export const chartsControl: ControlPage = {
  slug: "charts",
  name: "Column, line and pie charts",
  category: "Charts and reports",
  title: "Charts in Power Apps: column, line and pie charts from your data",
  description: "How Power Apps column, line and pie charts show data from a table: shaping Items with GroupBy and AddColumns, series limits, labels and legends, and when to use Power BI instead.",
  keywords: ["Power Apps chart", "column chart Power Apps", "pie chart Power Apps", "line chart Power Apps", "chart Items GroupBy"],
  published,
  updated: published,
  quickAnswer: "Column, line and pie charts are grouped controls: a title label, the chart and a legend. The chart draws its Items: the first column gives the labels and the next columns give the values, up to nine series. Shape the data first with GroupBy and Sum, or AddColumns, so each row is one bar or slice.",
  insert: "**Insert** > **Charts** > **Column chart**, **Line chart** or **Pie chart**.",
  versions: "Classic charts. Modern column, line and pie charts are also available when modern controls are turned on.",
  watchOut: "Charts work on the rows the app has loaded. Totals over large data sets may be wrong if the grouping can't be delegated.",
  properties: [
    ["`Items`", "The data: a label column then up to nine value columns."],
    ["`Series`", "How many value columns to draw."],
    ["`ItemColorSet`", "The colours to use for the series or slices."],
    ["`Markers`", "Shows values on columns and points."],
    ["`LabelPosition`", "Pie chart. Where slice labels go."]
  ],
  sections: [
    section(
      "group",
      "Count requests by status",
      code(`// chtStatus.Items
AddColumns(
    GroupBy(Requests, Status, Rows),
    Count, CountRows(Rows)
)`),
      p("Then remove the Rows column from the chart's data, or use ShowColumns to keep only Status and Count. The [GroupBy sum and count](/patterns/groupby-sum-count-gallery-power-apps) pattern shows more.")
    ),
    section(
      "choose",
      "Charts or Power BI?",
      table(
        ["Use", "When"],
        ["Built-in charts", "A simple picture of data already in the app"],
        ["Power BI tile", "Rich reports, large data, or reports people already use"]
      )
    )
  ],
  faqs: [
    { question: "How do I make a pie chart in Power Apps?", answer: "Insert a pie chart and set Items to a table with a label column and a value column, such as a GroupBy of your data with a count." },
    { question: "How many series can a Power Apps chart have?", answer: "Up to nine value columns." }
  ],
  relatedControls: ["power-bi-tile", "data-table", "gallery"],
  relatedFunctions: ["groupby", "addcolumns", "countrows", "sum", "showcolumns"],
  relatedGuides: ["power-bi-power-apps-power-automate-integration"],
  relatedErrors: [],
  relatedPatterns: ["groupby-sum-count-gallery-power-apps", "calculate-totals-gallery-collection"],
  relatedTools: [],
  sources: [controlDoc("control-column-line-chart", "Column chart and line chart controls"), controlDoc("control-pie-chart", "Pie chart control")]
};

export const powerBiTileControl: ControlPage = {
  slug: "power-bi-tile",
  name: "Power BI tile",
  category: "Charts and reports",
  title: "Power BI tile control in Power Apps: show a report tile in an app",
  description: "How the Power Apps Power BI tile shows a tile from a Power BI dashboard, how to filter it, the licences and sharing it needs, and where it isn't available.",
  keywords: ["Power BI tile Power Apps", "embed Power BI in Power Apps", "Power BI tile filter", "Power BI in canvas app", "Power BI tile not loading"],
  published,
  updated: published,
  quickAnswer: "The Power BI tile shows one tile from a Power BI dashboard. Pick the Workspace, Dashboard and Tile, and the tile appears in the app. People need access to the dashboard in Power BI to see it. Microsoft notes it isn't available in some government clouds and in China, and can't go inside a gallery.",
  insert: "**Insert** > **Charts** > **Power BI tile**.",
  versions: "Classic only.",
  watchOut: "The app doesn't share the dashboard for you. Share the dashboard in Power BI with everyone who uses the app, or they see an empty tile.",
  properties: [
    ["`Workspace`", "The Power BI workspace."],
    ["`Dashboard`", "The dashboard in that workspace."],
    ["`Tile`", "The tile on that dashboard."],
    ["`LoadPowerBIContent`", "When true, the tile loads. Set false on hidden screens to save loading."],
    ["`TileUrl`", "The tile's address, which can carry a filter."],
    ["`OnSelect`", "Runs when the tile is selected. Opens the report by default."]
  ],
  sections: [
    section(
      "filter",
      "Filter the tile",
      code(`// pbiSales.TileUrl
"https://app.powerbi.com/embed?dashboardId=...&tileId=...&config=..." &
"&$filter=Store/Region eq '" & drpRegion.Selected.Value & "'"`),
      p("Add a filter to the end of the tile's existing URL. Microsoft's Power BI tile page describes the filter syntax.")
    ),
    section(
      "limits",
      "Limits",
      ul(
        "Not available in China or in some US government (GCC High and DoD) environments.",
        "Not supported inside a gallery.",
        "People need permission to the dashboard in Power BI."
      ),
      note("To go the other way, putting a Power Apps app inside a Power BI report, see the [Power BI, Power Apps and Power Automate guide](/guides/power-bi-power-apps-power-automate-integration).")
    )
  ],
  faqs: [
    { question: "Why is my Power BI tile blank in Power Apps?", answer: "Most often the person can't see the dashboard in Power BI. Share it with them, and check LoadPowerBIContent is true." },
    { question: "Can I embed a whole Power BI report in Power Apps?", answer: "The Power BI tile shows one dashboard tile. Selecting it can open the full report." }
  ],
  relatedControls: ["charts", "gallery"],
  relatedFunctions: ["launch-param"],
  relatedGuides: ["power-bi-power-apps-power-automate-integration"],
  relatedErrors: [],
  relatedPatterns: [],
  relatedTools: [],
  sources: [controlDoc("control-power-bi-tile", "Power BI tile control in Power Apps")]
};

export const mediaChartControls: ControlPage[] = [
  cameraControl,
  addPictureControl,
  barcodeReaderControl,
  microphoneControl,
  audioVideoControl,
  attachmentsControl,
  timerControl,
  exportImportControl,
  chartsControl,
  powerBiTileControl
];
