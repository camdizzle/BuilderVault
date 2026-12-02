import { code, note, p, section, table, ul } from "../guides/types";
import { controlDoc, modernDoc, type ControlPage } from "./types";

// Checked on 2026-12-02 against Microsoft's canvas app control reference pages for Label (text box), HTML text, Image,
// Icons and shapes, PDF viewer (experimental), Gallery (including its limitations), Edit and Display form, Card, Data
// table, Screen, Container, Horizontal and Vertical container, Grid container, and the modern Text, Progress bar,
// Spinner, Form, Data Grid (which replaces the deprecated modern Table) and Tab list pages.

const published = "2026-12-02";

export const labelControl: ControlPage = {
  slug: "label",
  name: "Label (Text)",
  category: "Display",
  title: "Label control in Power Apps: show text, numbers and dates",
  description: "How the Power Apps Label control shows text and formula results, how to format numbers and dates in it, grow it to fit with AutoHeight, and use the modern Text control.",
  keywords: ["Power Apps label", "label Text property", "AutoHeight label Power Apps", "format number label Power Apps", "modern Text control"],
  published,
  updated: published,
  quickAnswer: "A Label shows whatever its Text property gives, from a fixed string to a formula such as \"Hello \" & User().FullName. Format numbers and dates with the Text function. Turn on AutoHeight to grow the label to fit long text, and Wrap to break lines. With modern controls turned on, the equivalent is the Text control.",
  insert: "**Insert** > **Display** > **Text label** (classic) or **Text** (modern).",
  versions: "Classic Label and modern Text. Both use `Text`. The classic label adds `AutoHeight`, `Wrap` and `Overflow`.",
  watchOut: "A number or date shown directly uses the app's default format. Wrap it in [Text](/functions/text) to control decimals, currency and date layout.",
  properties: [
    ["`Text`", "What the label shows. Any formula that gives text, a number or a date."],
    ["`AutoHeight`", "Classic. Grows the label to show all its text."],
    ["`Wrap`", "Breaks long text onto more lines."],
    ["`Overflow`", "Classic. `Overflow.Scroll` adds a scroll bar for long text."],
    ["`OnSelect`", "Runs when the label is selected."]
  ],
  sections: [
    section(
      "examples",
      "Examples",
      code(`"Welcome, " & User().FullName
Text(ThisItem.Amount, "$#,##0.00")
Text(ThisItem.DueDate, "dd mmm yyyy")
CountRows(galTasks.AllItems) & " tasks"
If(ThisItem.Overdue, "Overdue", "On track")`)
    ),
    section(
      "lines",
      "Line breaks",
      code(`"Line one" & Char(10) & "Line two"`),
      p("[Char(10)](/functions/char-unichar) is a line break. The label must have Wrap on, and enough height or AutoHeight, to show both lines.")
    ),
    section(
      "galleries",
      "In galleries",
      p("Inside a gallery, a label reads the row with ThisItem, such as `ThisItem.Title`. With AutoHeight on, use a **flexible height** gallery so each row grows with its text.")
    )
  ],
  faqs: [
    { question: "How do I format a number with two decimal places in a Power Apps label?", answer: "Use Text(value, \"0.00\"), or \"#,##0.00\" for thousands separators." },
    { question: "How do I make a label grow to fit its text?", answer: "Turn on AutoHeight on the classic label. In a gallery, use a flexible height gallery so the row grows too." }
  ],
  relatedControls: ["html-text", "text-input", "gallery"],
  relatedFunctions: ["text", "concat", "char-unichar", "if", "user"],
  relatedGuides: ["power-fx-text-function-format-dates-numbers-currency"],
  relatedErrors: [],
  relatedPatterns: ["power-apps-multi-language-labels-localisation"],
  relatedTools: ["power-fx-formatter"],
  sources: [controlDoc("control-text-box", "Label control in Power Apps"), modernDoc("modern-control-text", "Text modern control")]
};

export const htmlTextControl: ControlPage = {
  slug: "html-text",
  name: "HTML text",
  category: "Display",
  title: "HTML text control in Power Apps: formatted text, tables and badges",
  description: "How the Power Apps HTML text control shows formatted HTML, how to build tables and status badges with it, show rich text from SharePoint, and avoid its layout quirks.",
  keywords: ["Power Apps HTML text", "HtmlText Power Apps", "HTML table Power Apps", "rich text display Power Apps", "HTML text AutoHeight"],
  published,
  updated: published,
  quickAnswer: "An HTML text control shows the HTML in its HtmlText property, so you can use bold, colours, lists, tables and links. Build the HTML with & and Concat, for example to show a table of rows. It also displays rich text saved from the Rich text editor or a SharePoint enhanced rich text column. Links inside it open, but they don't run the control's OnSelect.",
  insert: "**Insert** > **Display** > **HTML text**.",
  versions: "Classic only.",
  watchOut: "Lists lose their bullets and indent, because the control removes some browser styling. Add inline styles such as `padding-left` to `<ul>`.",
  properties: [
    ["`HtmlText`", "The HTML to show."],
    ["`AutoHeight`", "Grows the control to fit, up to a height of 7,680."],
    ["`OnSelect`", "Runs when the control is selected. Ignored for links inside the HTML."]
  ],
  sections: [
    section(
      "table",
      "A table from a collection",
      code(`"<table style='border-collapse:collapse;width:100%'>" &
"<tr><th align='left'>Item</th><th align='right'>Qty</th></tr>" &
Concat(colCart,
    "<tr><td>" & Name & "</td><td align='right'>" & Quantity & "</td></tr>") &
"</table>"`),
      p("The same HTML works as an email body, which makes this a quick way to preview what an email will look like.")
    ),
    section(
      "badge",
      "A status badge",
      code(`"<span style='background:" & If(ThisItem.Status = "Late", "#fde2e1", "#e3f4ea") &
"; padding:2px 8px; border-radius:10px'>" & ThisItem.Status & "</span>"`)
    ),
    section(
      "position",
      "Absolute positioning",
      p("Microsoft notes the control assumes its content is relatively positioned. If you use absolute positioning inside, wrap the content in a `<div style='position:relative'>`.")
    )
  ],
  faqs: [
    { question: "How do I show rich text from SharePoint in Power Apps?", answer: "Set an HTML text control's HtmlText to the column, such as ThisItem.Description. The column must be an enhanced rich text column for the formatting to be there." },
    { question: "Can HTML text run JavaScript?", answer: "No. It shows HTML and inline styles only." }
  ],
  relatedControls: ["rich-text-editor", "label", "image"],
  relatedFunctions: ["concat", "encodeurl-encodehtml-plaintext", "if"],
  relatedGuides: ["power-apps-send-email-office-365-outlook", "worked-example-power-apps-form-to-pdf"],
  relatedErrors: [],
  relatedPatterns: [],
  relatedTools: [],
  sources: [controlDoc("control-html-text", "HTML text control in Power Apps")]
};

export const imageControl: ControlPage = {
  slug: "image",
  name: "Image",
  category: "Display",
  title: "Image control in Power Apps: show pictures from SharePoint, Dataverse and URLs",
  description: "How the Power Apps Image control shows uploaded media, web images, SharePoint pictures and Dataverse image columns, how ImagePosition fits them, and why some images don't load.",
  keywords: ["Power Apps image control", "show SharePoint image Power Apps", "Dataverse image column canvas app", "ImagePosition Power Apps", "image not showing Power Apps"],
  published,
  updated: published,
  quickAnswer: "An Image control shows whatever its Image property points to: media uploaded to the app, a web address, a photo from a camera or Add picture control, or an image column from a data source. ImagePosition sets how it fits the box: Fit, Fill, Stretch, Tile or Center. Web images must use HTTPS and be reachable without signing in.",
  insert: "**Insert** > **Media** > **Image**.",
  versions: "Classic only.",
  watchOut: "Images behind a sign-in, such as a SharePoint file URL pasted as text, won't load. Use the data source's own image or thumbnail column instead.",
  properties: [
    ["`Image`", "What to show: uploaded media by name, a URL, a control's Photo, or an image column."],
    ["`ImagePosition`", "`ImagePosition.Fit`, `Fill`, `Stretch`, `Tile` or `Center`."],
    ["`OnSelect`", "Runs when the image is selected."],
    ["`TabIndex`", "0 or more makes screen readers treat the image as a button."]
  ],
  sections: [
    section(
      "sources",
      "Where images come from",
      table(
        ["Source", "Image property"],
        ["Media uploaded to the app", "`'company-logo'`"],
        ["A public web address", "`\"https://contoso.com/logo.png\"`"],
        ["Camera control", "`camMain.Photo`"],
        ["Add picture control", "`AddMediaButton1.Media`"],
        ["SharePoint picture library item", "`ThisItem.Thumbnail.Large`"],
        ["Dataverse image column", "`ThisItem.Photo`"]
      ),
      note("Dataverse image columns show a thumbnail by default. Microsoft's image column docs describe how to show the full-size image.")
    ),
    section(
      "fallback",
      "A placeholder when there's no image",
      code(`If(IsBlank(ThisItem.Photo), 'placeholder-image', ThisItem.Photo)`)
    )
  ],
  faqs: [
    { question: "Why isn't my image showing in Power Apps?", answer: "Usually because the URL needs a sign-in or uses HTTP. Microsoft says external images must use HTTPS and be reachable anonymously. For SharePoint and Dataverse, use their image or thumbnail columns." },
    { question: "How do I stop an image looking stretched?", answer: "Set ImagePosition to Fit, which keeps the proportions, or Fill, which crops to fill the box." }
  ],
  relatedControls: ["camera", "add-picture", "icons-shapes", "gallery"],
  relatedFunctions: ["if", "isblank", "patch"],
  relatedGuides: ["power-apps-save-photos-attachments-sharepoint"],
  relatedErrors: [],
  relatedPatterns: ["dataverse-file-image-columns-canvas-app", "save-camera-photo-to-sharepoint-library-power-apps"],
  relatedTools: [],
  sources: [controlDoc("control-image", "Image control in Power Apps")]
};

export const iconsShapesControl: ControlPage = {
  slug: "icons-shapes",
  name: "Icons and shapes",
  category: "Display",
  title: "Icons and shapes in Power Apps: clickable icons and decorations",
  description: "How Power Apps icons and shapes work: choosing an icon, colouring it, making it act like a button, changing it with a formula, and keeping it accessible. Covers the modern Icon too.",
  keywords: ["Power Apps icons", "icon OnSelect Power Apps", "Power Apps shapes", "change icon formula", "modern icon Power Apps"],
  published,
  updated: published,
  quickAnswer: "Icons such as Add, Trash and ChevronRight, and shapes such as rectangles and circles, are controls you can colour, size and select. Set the picture with the Icon property, the colour with Color for icons or Fill for shapes, and the action with OnSelect. Because the Icon property takes a formula, one control can switch pictures, such as a tick or a cross depending on a status.",
  insert: "**Insert** > **Icons** or **Shapes**. With modern controls on, the old ones are under **Classic icons** and the modern **Icon** uses Fluent icon names.",
  versions: "Classic icons and shapes, and the modern Icon control, which uses Fluent icon names as text.",
  watchOut: "An icon used as a button needs an AccessibleLabel. Microsoft notes that when TabIndex is 0 or more, screen readers treat it as a button even if the label is empty.",
  properties: [
    ["`Icon`", "Classic. The picture, such as `Icon.Add` or `Icon.Trash`."],
    ["`Color`", "The icon's colour."],
    ["`Fill`", "A shape's colour, or an icon's background."],
    ["`OnSelect`", "Runs when it's selected."],
    ["`AccessibleLabel`", "What a screen reader says, such as \"Delete request\"."],
    ["`Rotation`", "Turns the icon or shape."]
  ],
  sections: [
    section(
      "switch",
      "An icon that changes with the data",
      code(`// icoStatus.Icon (inside a gallery)
If(ThisItem.Approved, Icon.Check, Icon.Cancel)

// icoStatus.Color
If(ThisItem.Approved, Color.Green, Color.Red)`)
    ),
    section(
      "delete",
      "A delete icon with a confirmation",
      code(`// icoDelete.OnSelect
If(Confirm("Delete " & ThisItem.Title & "?"), Remove(Requests, ThisItem))`),
      p("[Confirm](/functions/confirm) shows a dialog and returns true when the person agrees.")
    )
  ],
  faqs: [
    { question: "How do I change an icon's colour in Power Apps?", answer: "Set its Color property, for example Color.Red or ColorValue(\"#0F6CBD\"). For shapes, set Fill." },
    { question: "Icon or button?", answer: "Icons suit common actions with a well-known picture, such as add, edit and delete. Use a button when the action needs words." }
  ],
  relatedControls: ["button", "image", "gallery"],
  relatedFunctions: ["if", "confirm", "colors", "remove", "navigate"],
  relatedGuides: ["power-apps-accessible-canvas-apps"],
  relatedErrors: [],
  relatedPatterns: [],
  relatedTools: [],
  sources: [controlDoc("control-shapes-icons", "Icon and shape controls in Power Apps"), modernDoc("modern-control-icon", "Icon modern control")]
};

export const pdfViewerControl: ControlPage = {
  slug: "pdf-viewer",
  name: "PDF viewer",
  category: "Display",
  title: "PDF viewer control in Power Apps: show a PDF in an app",
  description: "How the Power Apps PDF viewer shows a PDF from a URL or a data source, its limits on HTTPS, printing and placement, and what to do when a document won't open.",
  keywords: ["Power Apps PDF viewer", "show PDF in Power Apps", "PDF viewer SharePoint", "PDF viewer Document property", "Power Apps PDF not loading"],
  published,
  updated: published,
  quickAnswer: "The PDF viewer shows the PDF in its Document property, which can be an HTTPS address or file content from a data source. Microsoft marks it as experimental and lists its limits: HTTPS only, no printing, and only PDFs that follow the PDF 32000 standard. It can't go inside a gallery or a container. When a file won't open, people are offered the option to open it in a browser instead.",
  insert: "**Insert** > **Media** > **PDF viewer**.",
  versions: "Classic only, and marked experimental by Microsoft.",
  watchOut: "Don't place it inside a gallery or container; Microsoft lists it as unsupported in both. Show the selected document in a viewer outside the gallery.",
  properties: [
    ["`Document`", "The PDF: an HTTPS URL in quotes, or file content."],
    ["`Page`", "The page to show."],
    ["`OnStateChange`", "Runs when the control's state changes, such as when loading finishes."],
    ["`OnSelect`", "Runs when it's selected."]
  ],
  sections: [
    section(
      "gallery",
      "Show the document a person picks",
      code(`// pdfViewer.Document (outside the gallery)
galDocuments.Selected.'Link to item'`),
      p("Whether a SharePoint link loads depends on the sign-in the viewer can use. When it doesn't, [Launch](/functions/launch-param) the link so it opens in the browser.")
    ),
    section(
      "make",
      "Making a PDF instead",
      p("To turn a screen into a PDF, use the [PDF function](/functions/pdf) and send the result to a flow. See the [form to PDF worked example](/guides/worked-example-power-apps-form-to-pdf).")
    )
  ],
  faqs: [
    { question: "Can I print from the Power Apps PDF viewer?", answer: "No. Microsoft lists printing as unsupported. Open the document in the browser to print it." },
    { question: "Why won't my PDF load?", answer: "It must be served over HTTPS and follow the PDF 32000 standard, and the viewer must be able to reach it. Offer a Launch link as a fallback." }
  ],
  relatedControls: ["image", "attachments", "html-text"],
  relatedFunctions: ["pdf", "launch-param", "download"],
  relatedGuides: ["worked-example-power-apps-form-to-pdf"],
  relatedErrors: [],
  relatedPatterns: ["power-apps-pdf-function-generate-pdf-screen"],
  relatedTools: [],
  sources: [controlDoc("control-pdf-viewer", "PDF viewer control (experimental) in Power Apps")]
};

export const progressSpinnerControl: ControlPage = {
  slug: "progress-bar-spinner",
  name: "Progress bar and Spinner",
  category: "Display",
  title: "Progress bar and Spinner in Power Apps: show loading and progress",
  description: "How the modern Progress bar and Spinner controls show that something is happening in a Power Apps canvas app, and how to use the screen's LoadingSpinner without them.",
  keywords: ["Power Apps progress bar", "Power Apps spinner", "loading spinner Power Apps", "LoadingSpinner screen", "show loading Power Apps"],
  published,
  updated: published,
  quickAnswer: "The modern Progress bar shows how far along something is, with Value out of Max, or an ongoing bar when the end isn't known. The modern Spinner shows that something is loading. Show either while a variable is true, set before a slow step and cleared after it. Screens also have a LoadingSpinner property that shows a spinner while their controls or data load.",
  insert: "**Insert** > **Display** > **Progress bar** or **Spinner** (modern controls must be turned on).",
  versions: "Modern only. In classic apps, a rectangle whose width is a share of the full bar does the same job.",
  watchOut: "Power Fx formulas run one after another in a behaviour formula, so the screen may not redraw between steps. Set the variable, then run the slow work, and test that the spinner actually appears.",
  properties: [
    ["`Value`, `Max`", "Progress bar. How far along, out of what."],
    ["`Visible`", "Show it only while the work runs, such as `varBusy`."],
    ["`LoadingSpinner`", "On a screen: `LoadingSpinner.None`, `Controls` or `Data`."]
  ],
  sections: [
    section(
      "busy",
      "Show a spinner while saving",
      code(`// btnSave.OnSelect
Set(varBusy, true);
IfError(SubmitForm(frmRequest), Notify(FirstError.Message, NotificationType.Error));
Set(varBusy, false)

// spnSaving.Visible
varBusy`)
    ),
    section(
      "steps",
      "Progress through steps",
      code(`// prgSteps.Value
varStep

// prgSteps.Max
4`),
      p("Increase varStep as people move through a multi-screen form, and the bar shows how far they've got.")
    )
  ],
  faqs: [
    { question: "How do I show a loading spinner in Power Apps?", answer: "Set a screen's LoadingSpinner property to Data or Controls, or add a modern Spinner whose Visible is a variable you set to true before slow work and false after." },
    { question: "Is there a progress bar in classic Power Apps?", answer: "Not as a control. Use a rectangle inside another rectangle, with the inner width set to a share of the outer width." }
  ],
  relatedControls: ["screen", "button", "timer"],
  relatedFunctions: ["set", "iferror", "submitform", "notify"],
  relatedGuides: ["power-apps-modern-controls-themes", "speed-up-slow-power-fx-formulas"],
  relatedErrors: [],
  relatedPatterns: [],
  relatedTools: [],
  sources: [modernDoc("modern-control-progress-bar", "Progress bar modern control"), modernDoc("modern-control-spinner", "Spinner modern control"), controlDoc("control-screen", "Screen control in Power Apps")]
};

export const galleryControl: ControlPage = {
  slug: "gallery",
  name: "Gallery",
  category: "Data and layout",
  title: "Gallery control in Power Apps: Items, Selected, ThisItem and limits",
  description: "How the Power Apps Gallery control shows a list of records: Items, ThisItem and Selected, filtering and searching, flexible height, nesting limits, controls you can't put inside, and AllItems.",
  keywords: ["Power Apps gallery", "gallery Items filter", "gallery Selected", "ThisItem Power Apps", "nested gallery limit", "flexible height gallery"],
  published,
  updated: published,
  quickAnswer: "A Gallery repeats a template for every record in its Items, and controls inside read the row with ThisItem. The row someone selects is in Gallery.Selected, which forms and other screens use. Filter, search and sort in the Items formula. Galleries load more rows as people scroll, so AllItems and AllItemsCount count only what's loaded, not the whole source.",
  insert: "**Insert** > **Layout** > **Vertical gallery**, **Horizontal gallery**, **Flexible height gallery** or **Blank gallery**.",
  versions: "Classic gallery, plus the modern **Card gallery** for responsive card layouts.",
  watchOut: "Forms, the PDF viewer, Power BI tiles and the rich text editor can't go inside a gallery, and galleries nest only two deep.",
  properties: [
    ["`Items`", "The records to show, such as `Filter(Tasks, Status = \"Open\")`."],
    ["`Selected`", "The selected record."],
    ["`Default`", "The record selected when the gallery loads."],
    ["`OnSelect`", "Runs when a row is selected."],
    ["`TemplateSize`", "The height of each row (or width, for horizontal galleries)."],
    ["`WrapCount`", "How many items per row, for grids of cards."],
    ["`AllItems`, `AllItemsCount`", "The loaded rows, including the controls in each. May be fewer than the source."]
  ],
  sections: [
    section(
      "items",
      "Filter, search and sort",
      code(`// galTasks.Items
SortByColumns(
    Filter(
        Tasks,
        Status = ddStatus.Selected.Value,
        StartsWith(Title, txtSearch.Text)
    ),
    "Modified", SortOrder.Descending
)`),
      p("Keep the Items formula delegable so it works past the data row limit. See [delegation](/guides/power-apps-delegation-warning-explained) and the [searchable gallery guide](/guides/power-apps-searchable-filterable-gallery-sharepoint).")
    ),
    section(
      "selected",
      "Selected and forms",
      code(`// frmTask.Item
galTasks.Selected

// galTasks.OnSelect
Navigate(scrTask)`),
      p("Selected is the record, so any column is available: `galTasks.Selected.Title`.")
    ),
    section(
      "limits",
      "Limits to plan for",
      ul(
        "**Not allowed inside a gallery:** Display form, Edit form, PDF viewer, Power BI tile, Rich text editor, scrollable screens and the web barcode scanner.",
        "**Nesting:** a gallery can sit in a gallery, but not three deep. See [nested galleries](/guides/power-apps-nested-galleries-grouped-lists).",
        "**Patching from OnChange inside a gallery** to the gallery's own source can slow the app, Microsoft warns.",
        "**Flexible height galleries** can jump when people scroll before all rows load."
      )
    ),
    section(
      "empty",
      "When there are no rows",
      code(`// lblNoResults.Visible
IsEmpty(galTasks.AllItems)`),
      p("The [empty state pattern](/patterns/power-apps-empty-state-gallery) shows a friendlier message.")
    )
  ],
  faqs: [
    { question: "How do I get the selected item in a Power Apps gallery?", answer: "Use GalleryName.Selected, such as galTasks.Selected.Title. Set a form's Item to GalleryName.Selected to show that record." },
    { question: "Why does AllItemsCount show fewer items than my list has?", answer: "Galleries load rows as people scroll, and AllItems only holds what has loaded. Count the source with CountRows on a delegable query instead." },
    { question: "Can I put a form inside a gallery?", answer: "No. Microsoft lists Edit and Display forms as unsupported inside galleries. Put text inputs in the gallery and save with Patch, or show the form beside the gallery." }
  ],
  relatedControls: ["edit-form-display-form", "data-table", "data-grid", "containers", "label"],
  relatedFunctions: ["filter", "search", "sort", "lookup", "patch", "select"],
  relatedGuides: ["power-apps-searchable-filterable-gallery-sharepoint", "power-apps-nested-galleries-grouped-lists", "power-apps-delegation-warning-explained"],
  relatedErrors: ["delegation-warning-might-not-work-correctly-on-large-data-sets"],
  relatedPatterns: ["power-apps-gallery-inline-edit-save", "power-apps-empty-state-gallery", "power-apps-gallery-pagination-next-previous", "sort-gallery-by-column-header-power-apps", "groupby-sum-count-gallery-power-apps"],
  relatedTools: ["power-apps-delegation-checker", "power-fx-formatter"],
  sources: [controlDoc("control-gallery", "Gallery control in Power Apps"), modernDoc("modern-control-card-gallery", "Card gallery modern control")]
};

export const formControl: ControlPage = {
  slug: "edit-form-display-form",
  name: "Edit form and Display form",
  category: "Data and layout",
  title: "Edit form and Display form in Power Apps: DataSource, Item and SubmitForm",
  description: "How Power Apps Edit and Display forms show, create and edit a record: DataSource, Item, Mode, SubmitForm, OnSuccess and OnFailure, cancel buttons, validation, and the modern Form.",
  keywords: ["Power Apps edit form", "display form Power Apps", "SubmitForm OnSuccess", "form Item Power Apps", "NewForm EditForm", "modern form Power Apps"],
  published,
  updated: published,
  quickAnswer: "A form shows one record from its DataSource: the record in Item, such as a gallery's Selected. An Edit form saves changes with SubmitForm, runs OnSuccess or OnFailure afterwards, and switches between new and edit with NewForm and EditForm. A Display form only shows the record. Valid tells you whether required fields are filled, and LastSubmit holds the saved record, including its new ID.",
  insert: "**Insert** > **Input** > **Edit form** or **Display form**.",
  versions: "Classic and modern. Microsoft supports both. The modern Form follows the app's theme and has `Mode`, `Valid`, `OnSuccess` and `OnFailure` like the classic one.",
  watchOut: "A Cancel button must call [ResetForm](/functions/submitform), even if it also navigates away. Otherwise the form keeps the half-made changes.",
  properties: [
    ["`DataSource`", "The table the record comes from and is saved to."],
    ["`Item`", "The record to show or edit, such as `galTasks.Selected`."],
    ["`DefaultMode`", "`FormMode.Edit`, `FormMode.New` or `FormMode.View`."],
    ["`Mode`", "The current mode."],
    ["`OnSuccess`, `OnFailure`", "Run after SubmitForm succeeds or fails."],
    ["`Valid`", "true when every card's value is valid."],
    ["`LastSubmit`", "The record as last saved, including a new record's ID."],
    ["`Unsaved`", "true when the form has changes not yet saved."],
    ["`Error`", "A friendly message when SubmitForm fails."]
  ],
  sections: [
    section(
      "flow",
      "New, edit and save",
      code(`// btnNew.OnSelect
NewForm(frmTask); Navigate(scrTask)

// galTasks.OnSelect
EditForm(frmTask); Navigate(scrTask)

// btnSave.OnSelect
SubmitForm(frmTask)

// frmTask.OnSuccess
Notify("Saved", NotificationType.Success); Navigate(scrList)

// btnCancel.OnSelect
ResetForm(frmTask); Navigate(scrList)`)
    ),
    section(
      "vs-patch",
      "Form or Patch?",
      table(
        ["Use", "When"],
        ["SubmitForm", "One record, fields mostly match columns, and you want validation and required fields for free"],
        ["Patch", "Several records, a custom layout, or values that don't come from a form"]
      ),
      p("See [Patch vs SubmitForm vs Collect](/guides/power-apps-patch-vs-submitform-vs-collect).")
    ),
    section(
      "limits",
      "Things to know",
      ul(
        "**Containers don't work inside forms**, so arrange cards with the form's own columns and layout.",
        "**Each field is a card.** Unlock a card to change its controls or the value it saves; see [data cards](/controls/card).",
        "**SharePoint list forms** are Edit forms too; see [customise a SharePoint list form](/guides/power-apps-customize-sharepoint-list-form)."
      )
    )
  ],
  faqs: [
    { question: "How do I get the ID of a record I just created with a form?", answer: "Use FormName.LastSubmit.ID in OnSuccess. LastSubmit holds the record as saved." },
    { question: "Why does my form keep old values after I cancel?", answer: "Call ResetForm(FormName) in the cancel button's OnSelect, as well as Navigate." },
    { question: "How do I submit several forms together?", answer: "Submit the first, then submit the next in its OnSuccess, so each waits for the one before. The submit multiple forms pattern shows how." }
  ],
  relatedControls: ["card", "gallery", "button", "combo-box"],
  relatedFunctions: ["submitform", "patch", "notify", "navigate", "validate"],
  relatedGuides: ["power-apps-patch-vs-submitform-vs-collect", "power-apps-form-validation", "power-apps-customize-sharepoint-list-form"],
  relatedErrors: ["unable-to-save-form-data-onsave-preventdefault-business-process-flow"],
  relatedPatterns: ["power-apps-form-mode-new-edit-view", "submit-multiple-power-apps-forms", "build-modal-edit-form"],
  relatedTools: ["patch-formula-builder"],
  sources: [controlDoc("control-form-detail", "Edit form and Display form controls in Power Apps"), modernDoc("modern-control-form", "Form modern control")]
};

export const cardControl: ControlPage = {
  slug: "card",
  name: "Card (data card)",
  category: "Data and layout",
  title: "Data card in Power Apps forms: DataField, Default, Update and Required",
  description: "How data cards inside Power Apps forms show and save one field: DataField, Default, Update, Required and Valid, how to unlock a card, and how to change the control inside it.",
  keywords: ["Power Apps data card", "card Update property", "unlock card Power Apps", "DataCardValue", "card Required Power Apps"],
  published,
  updated: published,
  quickAnswer: "Each field in a form is a Card. DataField says which column it's for, Default gives the value to show, and Update gives the value SubmitForm saves. The control inside, such as DataCardValue3, sits between the two. Unlock the card on the Advanced tab to change those formulas, swap the control, or make the field required.",
  insert: "Cards are added for you when you pick fields for a form. Add more from the form's **Edit fields** pane.",
  versions: "Cards belong to classic forms. The modern Form has its own field layout.",
  watchOut: "If you swap the control inside a card, change the card's Update to read the new control, or the form saves the old value.",
  properties: [
    ["`DataField`", "The column this card shows and saves."],
    ["`Default`", "The value to show, usually `ThisItem.Column`."],
    ["`Update`", "The value SubmitForm saves, such as `DataCardValue3.Text`."],
    ["`Required`", "Whether the field must be filled in. Comes from the column by default."],
    ["`DisplayName`", "The field's caption."],
    ["`Valid`", "Whether the card's value passes the column's rules."],
    ["`Error`", "The message shown when it doesn't."]
  ],
  sections: [
    section(
      "update",
      "Save a different value",
      code(`// Title card .Update
Proper(Trim(DataCardValue1.Text))

// Status card .Default for a new record
If(frmTask.Mode = FormMode.New, "Draft", ThisItem.Status)`)
    ),
    section(
      "required",
      "Make a field required only sometimes",
      code(`// ReturnDate card .Required
rdoTripType.Selected.Value = "Return"`),
      p("The form's Valid property and SubmitForm both respect this. See [form validation](/guides/power-apps-form-validation).")
    )
  ],
  faqs: [
    { question: "How do I edit a card's formulas in a Power Apps form?", answer: "Select the card, open the Advanced tab of the properties pane and select Unlock to change properties." },
    { question: "What's the DataCardValue control?", answer: "The input inside a card, such as a text input or combo box. Its value feeds the card's Update property." }
  ],
  relatedControls: ["edit-form-display-form", "text-input", "combo-box"],
  relatedFunctions: ["submitform", "if", "trim", "lower-upper-proper"],
  relatedGuides: ["power-apps-form-validation", "power-apps-customize-sharepoint-list-form"],
  relatedErrors: [],
  relatedPatterns: ["power-apps-form-mode-new-edit-view"],
  relatedTools: [],
  sources: [controlDoc("control-card", "Card control in Power Apps"), controlDoc("control-form-detail", "Edit form and Display form controls")]
};

export const dataTableControl: ControlPage = {
  slug: "data-table",
  name: "Data table",
  category: "Data and layout",
  title: "Data table control in Power Apps: a quick read-only grid",
  description: "How the classic Power Apps Data table control shows records in columns with headers, how Selected works, its limits, and when a gallery or the modern Data Grid is the better choice.",
  keywords: ["Power Apps data table", "data table Items", "data table Selected", "Power Apps grid of records", "data table vs gallery"],
  published,
  updated: published,
  quickAnswer: "A Data table shows records as rows and columns with headers, with almost no setup: set Items and pick fields. The selected row is in Selected, so forms and other controls can use it, just like a gallery. It's read-only and offers little styling per cell, so use a gallery for custom layouts, or the modern Data Grid for sorting, searching and paging.",
  insert: "**Insert** > **Layout** > **Data table**.",
  versions: "Classic. The modern equivalent is the [Data Grid](/controls/data-grid); the modern Table control it replaced is deprecated.",
  watchOut: "Microsoft notes that no data appears if you use FirstN in Items, and the Data table isn't supported inside containers.",
  properties: [
    ["`Items`", "The records to show."],
    ["`Selected`", "The selected row."],
    ["Field columns", "Add, remove and order columns in the **Edit fields** pane."]
  ],
  sections: [
    section(
      "example",
      "Example",
      code(`// dtOrders.Items
Filter(Orders, CustomerId = galCustomers.Selected.ID)

// frmOrder.Item
dtOrders.Selected`)
    ),
    section(
      "choose",
      "Which control to use",
      table(
        ["Need", "Control"],
        ["A quick grid with headers", "Data table"],
        ["Sorting, searching and paging built in", "Data Grid (modern)"],
        ["Your own layout, buttons or inputs per row", "Gallery"]
      )
    )
  ],
  faqs: [
    { question: "Can I edit data in a Power Apps data table?", answer: "No, the classic Data table is for display. Use a gallery with inputs, or a form for the selected row." },
    { question: "Why is my data table empty?", answer: "Microsoft lists FirstN in the Items formula as a cause. Also check the Items formula returns rows in a label with CountRows." }
  ],
  relatedControls: ["data-grid", "gallery", "edit-form-display-form"],
  relatedFunctions: ["filter", "sort", "showcolumns", "addcolumns"],
  relatedGuides: ["power-apps-delegation-warning-explained"],
  relatedErrors: [],
  relatedPatterns: ["sort-gallery-by-column-header-power-apps"],
  relatedTools: [],
  sources: [controlDoc("control-data-table", "Data table control in Power Apps")]
};

export const dataGridControl: ControlPage = {
  slug: "data-grid",
  name: "Data Grid (modern)",
  category: "Data and layout",
  title: "Data Grid modern control in Power Apps: searchable, sortable tables",
  description: "How the modern Data Grid shows records with search, sorting, selection and paging in a Power Apps canvas app, how its counts work with large data, and why it replaces the modern Table control.",
  keywords: ["Power Apps Data Grid", "modern data grid", "modern table deprecated Power Apps", "data grid pagination", "data grid SelectedItems"],
  published,
  updated: published,
  quickAnswer: "The Data Grid is the modern control for showing records in a table with search, sorting, row selection and paging. Set Items, turn on Searchable for a search bar, and SelectMultiple for several rows, read from SelectedItems. It replaces the modern Table control, which Microsoft has deprecated: move apps off Table before 1 June 2027.",
  insert: "**Insert** > **Layout** > **Data Grid** (modern controls must be turned on).",
  versions: "Modern only. The classic [Data table](/controls/data-table) isn't affected by the Table deprecation.",
  watchOut: "ItemsCount counts the rows loaded, not the rows in the data source. Microsoft warns not to treat it, or AllItemsLoaded, as a server-side total.",
  properties: [
    ["`Items`", "The records to show."],
    ["`Searchable`", "Shows a search bar above the grid."],
    ["`DelegateSearch`", "When true, the grid exposes `SearchText` for you to use in Items instead of searching loaded rows itself."],
    ["`SelectMultiple`", "Lets people select several rows."],
    ["`Selected`, `SelectedItems`", "The last selected row, and all selected rows."],
    ["`Pagination`", "`Pagination.None`, `Pagination.Auto` or `Pagination.Number`."],
    ["`ItemsCount`, `AllItemsLoaded`", "How many rows have loaded, and whether loading has finished."]
  ],
  sections: [
    section(
      "search",
      "Search on the server",
      code(`// grdCases.DelegateSearch
true

// grdCases.Items
Search(Cases, grdCases.SearchText, Title, CaseNumber)`),
      p("With DelegateSearch on, your Items formula does the searching, so it can be delegated to the data source rather than only searching loaded rows.")
    ),
    section(
      "migrate",
      "Moving from the modern Table",
      ul(
        "Microsoft has deprecated the modern **Table** control. Existing apps keep working during the migration period.",
        "Replace Table with Data Grid before **1 June 2027**.",
        "Microsoft's Table page describes the migration, including how properties map."
      )
    ),
    section(
      "wrap",
      "Performance",
      note("Turning on text wrapping for a column turns off row virtualisation, and the app checker flags it. Keep wrapping off for large data sets.")
    )
  ],
  faqs: [
    { question: "Is the Power Apps modern Table control deprecated?", answer: "Yes. Microsoft says to use the Data Grid for new apps and migrate existing Table controls before 1 June 2027. The classic Data table isn't affected." },
    { question: "How do I get the selected rows from a Data Grid?", answer: "Turn on SelectMultiple and read GridName.SelectedItems. For one row, use GridName.Selected." }
  ],
  relatedControls: ["data-table", "gallery", "edit-form-display-form"],
  relatedFunctions: ["search", "filter", "forall", "patch"],
  relatedGuides: ["power-apps-modern-controls-themes", "power-apps-delegation-warning-explained"],
  relatedErrors: [],
  relatedPatterns: [],
  relatedTools: [],
  sources: [modernDoc("modern-control-data-grid", "Data Grid modern control"), modernDoc("modern-control-table", "Table modern control (deprecated)")]
};

export const screenControl: ControlPage = {
  slug: "screen",
  name: "Screen",
  category: "Data and layout",
  title: "Screen control in Power Apps: OnVisible, OnHidden and navigation",
  description: "How Power Apps screens work: OnVisible and OnHidden, when to load data there instead of App.OnStart, navigating with transitions, LoadingSpinner, and the screen templates.",
  keywords: ["Power Apps screen", "OnVisible Power Apps", "OnHidden", "screen LoadingSpinner", "App.OnStart vs OnVisible"],
  published,
  updated: published,
  quickAnswer: "Every canvas app is made of screens. OnVisible runs each time someone arrives on the screen, which makes it the place to set up variables and load data that screen needs. OnHidden runs when they leave. Move between screens with Navigate, optionally with a transition. LoadingSpinner shows a spinner until the screen's controls or data are ready.",
  insert: "**New screen** on the command bar, then pick blank or a template such as list, form or scrollable.",
  versions: "Screens are the same with classic and modern controls.",
  watchOut: "OnVisible runs every visit, not once. Loading a large data set there on every return slows the app. Load once in a named formula or App.OnStart, or check whether the data is already there.",
  properties: [
    ["`OnVisible`", "Runs every time the screen appears."],
    ["`OnHidden`", "Runs when the person leaves the screen."],
    ["`Fill`, `BackgroundImage`", "The screen's background."],
    ["`LoadingSpinner`", "`LoadingSpinner.None`, `Controls` or `Data`."],
    ["`Width`, `Height`", "Follow `App.Width` and `App.Height` in responsive apps."]
  ],
  sections: [
    section(
      "onvisible",
      "Set up a screen",
      code(`// scrTask.OnVisible
Set(varSaving, false);
If(IsEmpty(colStatuses), ClearCollect(colStatuses, Choices(Tasks.Status)))`)
    ),
    section(
      "navigate",
      "Navigate and pass data",
      code(`Navigate(scrTask, ScreenTransition.Cover, {locTaskId: ThisItem.ID})`),
      p("The record in the third argument sets context variables on the target screen. See [Navigate](/functions/navigate).")
    ),
    section(
      "start",
      "OnVisible or App.OnStart?",
      table(
        ["Put it in", "When"],
        ["Named formulas (App.Formulas)", "Values the whole app uses that can be calculated on demand"],
        ["App.OnStart", "Things that must run once before anything else"],
        ["Screen OnVisible", "Set-up specific to one screen, run on each visit"]
      ),
      p("See [named formulas](/guides/power-fx-named-formulas-explained) and [a faster app start](/guides/power-apps-faster-app-start-concurrent-onstart).")
    )
  ],
  faqs: [
    { question: "What's the difference between OnVisible and App.OnStart?", answer: "App.OnStart runs once when the app opens. A screen's OnVisible runs every time someone navigates to that screen." },
    { question: "How do I pass a value to another screen?", answer: "Use Navigate's third argument, such as Navigate(scrDetail, ScreenTransition.None, {locId: ThisItem.ID}), or a global variable set with Set." }
  ],
  relatedControls: ["containers", "progress-bar-spinner", "gallery"],
  relatedFunctions: ["navigate", "set", "updatecontext", "concurrent", "app-object"],
  relatedGuides: ["power-fx-named-formulas-explained", "power-apps-faster-app-start-concurrent-onstart", "power-apps-responsive-layout-containers"],
  relatedErrors: [],
  relatedPatterns: ["power-apps-deep-link-open-record-param"],
  relatedTools: [],
  sources: [controlDoc("control-screen", "Screen control in Power Apps")]
};

export const containersControl: ControlPage = {
  slug: "containers",
  name: "Containers",
  category: "Data and layout",
  title: "Containers in Power Apps: horizontal, vertical and grid layouts",
  description: "How Power Apps containers group controls and build responsive layouts: plain containers, horizontal and vertical auto-layout containers, the grid container, fill portions, gaps, wrapping and their limits.",
  keywords: ["Power Apps containers", "horizontal container", "vertical container", "responsive layout Power Apps", "grid container Power Apps", "fill portions"],
  published,
  updated: published,
  quickAnswer: "Containers group controls so they move, hide and resize together. A plain Container lets you place children anywhere. Horizontal and Vertical containers lay their children out in a row or column for you, sharing space by fill portions with a gap between, and can wrap. The Grid container places children in rows and columns. Nest them to build layouts that work on phones and desktops.",
  insert: "**Insert** > **Layout** > **Container**, **Horizontal container**, **Vertical container** or **Grid container**.",
  versions: "Containers work with both classic and modern controls.",
  watchOut: "Containers don't work inside forms, and Microsoft lists the Data table, PDF viewer and web barcode scanner as unsupported inside them.",
  properties: [
    ["Direction", "Row or column, for auto-layout containers."],
    ["Gap", "Space between children, in pixels."],
    ["Wrap", "Moves children to a new row or column when they don't fit."],
    ["Horizontal and Vertical overflow", "Scroll or hide content that doesn't fit."],
    ["Fill portions (on a child)", "How much of the spare space the child takes, compared with its siblings."],
    ["Minimum width (on a child)", "The smallest the child can shrink to."],
    ["Align in container (on a child)", "How the child lines up across the container."]
  ],
  sections: [
    section(
      "layout",
      "A responsive screen layout",
      ul(
        "Set the screen's Width and Height to follow App.Width and App.Height, and turn off **Scale to fit** in the app's display settings.",
        "Add a Vertical container that fills the screen: header, body and footer.",
        "In the body, add a Horizontal container with Wrap on: a list and a detail panel. On a phone the panel wraps below the list.",
        "Give the list fill portions of 1 and the panel 2, so the panel gets two thirds of the width on wide screens."
      ),
      p("The [responsive layout guide](/guides/power-apps-responsive-layout-containers) walks through this step by step.")
    ),
    section(
      "hide",
      "Hide a group of controls",
      code(`// conAddress.Visible
rdoDelivery.Selected.Value = "Deliver"`),
      p("In an auto-layout container, hidden children give their space back, so the rest of the layout closes up.")
    )
  ],
  faqs: [
    { question: "What's the difference between a container and a horizontal container?", answer: "A plain container lets you place controls anywhere inside it. Horizontal and vertical containers arrange their children automatically in a row or column." },
    { question: "Can I put containers inside a form?", answer: "No. Microsoft says containers don't work within forms." }
  ],
  relatedControls: ["screen", "gallery", "tab-list"],
  relatedFunctions: ["app-object", "if"],
  relatedGuides: ["power-apps-responsive-layout-containers", "power-apps-modern-controls-themes"],
  relatedErrors: [],
  relatedPatterns: ["responsive-canvas-app-layout-containers", "build-modal-edit-form"],
  relatedTools: [],
  sources: [
    controlDoc("control-container", "Container control in Power Apps"),
    controlDoc("control-horizontal-container", "Horizontal container control"),
    controlDoc("control-vertical-container", "Vertical container control"),
    controlDoc("control-grid-container", "Grid container control")
  ]
};

export const tabListControl: ControlPage = {
  slug: "tab-list",
  name: "Tab list",
  category: "Data and layout",
  title: "Tab list control in Power Apps: tabs that switch content or screens",
  description: "How the modern Tab list control shows tabs in a Power Apps canvas app, how to switch sections or screens with Selected and OnChange, and how to build tabs in classic apps.",
  keywords: ["Power Apps tabs", "tab list Power Apps", "modern tab control", "Power Apps tab navigation", "tabs gallery Power Apps"],
  published,
  updated: published,
  quickAnswer: "The modern Tab list shows a row of tabs from its Items and remembers the chosen one in Selected. Show different containers depending on Selected.Value, or navigate to another screen in OnChange. In apps without modern controls, a horizontal gallery of buttons with a variable for the current tab does the same job.",
  insert: "**Insert** > **Layout** > **Tab list** (modern controls must be turned on).",
  versions: "Modern only.",
  watchOut: "OnChange runs only when the tab changes. Use OnSelect if selecting the current tab again should do something, such as scroll to the top.",
  properties: [
    ["`Items`", "The tabs, such as `[\"Details\", \"Notes\", \"Files\"]`."],
    ["`Default`", "The tab selected when the control loads."],
    ["`Selected`", "The current tab."],
    ["`OnChange`", "Runs when a different tab is selected."],
    ["`OnSelect`", "Runs when any tab is selected, including the current one."]
  ],
  sections: [
    section(
      "sections",
      "Show a section per tab",
      code(`// tabs.Items
["Details", "Notes", "Files"]

// conDetails.Visible
tabs.Selected.Value = "Details"

// conNotes.Visible
tabs.Selected.Value = "Notes"`)
    ),
    section(
      "classic",
      "Tabs without modern controls",
      code(`// galTabs.Items
["Details", "Notes", "Files"]

// btnTab.OnSelect (inside the gallery)
Set(varTab, ThisItem.Value)

// btnTab.Fill
If(varTab = ThisItem.Value, RGBA(15, 108, 189, 1), Color.White)`)
    )
  ],
  faqs: [
    { question: "How do I add tabs to a Power Apps screen?", answer: "Turn on modern controls and insert a Tab list, then show containers based on its Selected value. In classic apps, use a horizontal gallery of buttons and a variable." }
  ],
  relatedControls: ["containers", "screen", "gallery"],
  relatedFunctions: ["set", "if", "navigate"],
  relatedGuides: ["power-apps-modern-controls-themes"],
  relatedErrors: [],
  relatedPatterns: [],
  relatedTools: [],
  sources: [modernDoc("modern-control-tabs-or-tabs-list", "Tab list modern control")]
};

export const displayLayoutControls: ControlPage[] = [
  labelControl,
  htmlTextControl,
  imageControl,
  iconsShapesControl,
  pdfViewerControl,
  progressSpinnerControl,
  galleryControl,
  formControl,
  cardControl,
  dataTableControl,
  dataGridControl,
  screenControl,
  containersControl,
  tabListControl
];
