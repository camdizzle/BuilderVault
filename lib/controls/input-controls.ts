import { code, note, p, section, table } from "../guides/types";
import { controlDoc, modernDoc, type ControlPage } from "./types";

// Checked on 2026-12-02 against Microsoft's canvas app control reference pages for Button, Text input, Date picker,
// Check box, Toggle, Slider, Rating, Rich text editor, Pen input, Combo box, Drop down, Radio and List box, and the
// modern Button, Text input, Number input, Date picker, Checkbox, Toggle, Slider, Rating, Combobox, Dropdown and
// Radio group pages, including the modern controls overview.

const published = "2026-12-02";

export const buttonControl: ControlPage = {
  slug: "button",
  name: "Button",
  category: "Input",
  title: "Button control in Power Apps: OnSelect, disabling and styling",
  description: "How the Power Apps Button control runs formulas in OnSelect, how to disable it while saving or until a form is valid, and how the classic and modern buttons differ.",
  keywords: ["Power Apps button", "button OnSelect", "disable button Power Apps", "Power Apps button DisplayMode", "modern button Power Apps"],
  published,
  updated: published,
  quickAnswer: "A Button runs the formulas in its OnSelect property when someone selects it. Separate several formulas with a semicolon, such as Patch(...); Navigate(...). Control when it can be pressed with DisplayMode, for example DisplayMode.Disabled until a form is valid. The classic button has AutoDisableOnSelect, which greys it out while OnSelect is still running, so a double tap doesn't save twice.",
  insert: "**Insert** > **Input** > **Button**. With modern controls turned on, the modern Button is under **Input** and the classic one under **Classic**.",
  versions: "Classic and modern. The modern button adds an `Icon` property and follows the app's modern theme. See [modern controls and themes](/guides/power-apps-modern-controls-themes).",
  watchOut: "Formulas in OnSelect run in order, but a Patch that fails doesn't stop the next line. Wrap saves in [IfError](/functions/iferror) before you navigate away.",
  properties: [
    ["`OnSelect`", "The formulas that run when the button is selected."],
    ["`Text`", "The caption on the button."],
    ["`DisplayMode`", "`DisplayMode.Edit` to allow selecting, `DisplayMode.Disabled` to grey it out."],
    ["`AutoDisableOnSelect`", "Classic only. Disables the button while OnSelect is running."],
    ["`Visible`", "Whether the button shows at all."],
    ["`Icon`", "Modern only. A Fluent icon name, such as `\"Save\"`."]
  ],
  sections: [
    section(
      "save",
      "A save button that handles errors",
      code(`// btnSave.OnSelect
IfError(
    Patch(Requests, Defaults(Requests), {Title: txtTitle.Text, Priority: ddPriority.Selected.Value}),
    Notify("Couldn't save: " & FirstError.Message, NotificationType.Error),
    Notify("Saved", NotificationType.Success);
    Navigate(scrList)
)`),
      p("If the Patch fails, the person sees why and stays on the screen. If it works, they get a confirmation and move on.")
    ),
    section(
      "disable",
      "Disable until the form is ready",
      code(`// btnSave.DisplayMode
If(
    IsBlank(txtTitle.Text) || IsBlank(ddPriority.Selected),
    DisplayMode.Disabled,
    DisplayMode.Edit
)`),
      p("For an Edit form, `If(frmRequest.Valid, DisplayMode.Edit, DisplayMode.Disabled)` uses the form's own required-field checks. The [disable a submit button while saving pattern](/patterns/power-apps-submit-button-disable-while-saving) covers slow saves.")
    ),
    section(
      "select",
      "Pressing a button from another formula",
      p("[Select(btnSave)](/functions/select) runs a button's OnSelect from another control, such as a gallery item or the Enter key in a text box. It's queued and runs after the current formula finishes.")
    )
  ],
  faqs: [
    { question: "How do I run more than one action from a Power Apps button?", answer: "Separate the formulas in OnSelect with a semicolon, such as Patch(...); Navigate(Screen2). In languages that use a comma as the decimal separator, the separator is a double semicolon." },
    { question: "How do I stop users pressing a button twice?", answer: "Leave AutoDisableOnSelect on for a classic button, or set DisplayMode to Disabled while a variable such as varSaving is true." }
  ],
  relatedControls: ["icons-shapes", "edit-form-display-form", "text-input"],
  relatedFunctions: ["patch", "navigate", "notify", "iferror", "select", "submitform"],
  relatedGuides: ["power-apps-patch-vs-submitform-vs-collect", "power-apps-form-validation"],
  relatedErrors: [],
  relatedPatterns: ["power-apps-submit-button-disable-while-saving", "role-based-button-visibility-sharepoint-security-list"],
  relatedTools: ["power-fx-formatter"],
  sources: [controlDoc("control-button", "Button control in Power Apps"), modernDoc("modern-control-button", "Button modern control")]
};

export const textInputControl: ControlPage = {
  slug: "text-input",
  name: "Text input",
  category: "Input",
  title: "Text input control in Power Apps: Default, Text, clearing and validation",
  description: "How the Power Apps Text input control works: Default and Text, clearing it after a save, number and password modes, DelayOutput for search boxes, and the modern Text input and Number input controls.",
  keywords: ["Power Apps text input", "clear text input Power Apps", "Power Apps text input default", "DelayOutput Power Apps", "modern text input Power Apps"],
  published,
  updated: published,
  quickAnswer: "Read what someone typed from TextInput1.Text and set the starting value with Default. To clear the box after saving, call Reset(TextInput1), which puts it back to its Default. Set Mode to Multiline or Password and Format to Number for other kinds of input. For a search box, turn on DelayOutput so a gallery filter doesn't rerun on every keystroke.",
  insert: "**Insert** > **Input** > **Text input**. Modern controls add **Number input** for numbers.",
  versions: "Classic and modern. The modern Text input also exposes `Text`, uses `Type` for password and other modes, and has `TriggerOutput` to choose when `Text` updates. Numbers have their own modern **Number input** with `Value`, `Min`, `Max` and `Step`.",
  watchOut: "Changing a variable used in Default doesn't always clear the box: if the variable already held that value, nothing changes. Use [Reset](/functions/reset) instead.",
  properties: [
    ["`Default`", "The starting value, such as `ThisItem.Title` or `\"\"`."],
    ["`Text`", "What the person has typed. Use it in other formulas."],
    ["`Mode`", "Classic: `TextMode.SingleLine`, `TextMode.MultiLine` or `TextMode.Password`."],
    ["`Format`", "Classic: `TextFormat.Text` or `TextFormat.Number`."],
    ["`HintText`", "Grey placeholder text shown while the box is empty."],
    ["`DelayOutput`", "Updates Text half a second after typing stops. Use it for search boxes."],
    ["`MaxLength`", "The most characters allowed."],
    ["`OnChange`", "Runs when the value changes. For the classic control, that's when the person leaves the box or presses Enter."]
  ],
  sections: [
    section(
      "clear",
      "Clear the box after saving",
      code(`// btnAdd.OnSelect
Collect(colNames, {Name: txtName.Text});
Reset(txtName)`),
      p("Reset sets the box back to its Default. If Default is `\"\"`, the box is empty again.")
    ),
    section(
      "search",
      "A search box for a gallery",
      code(`// txtSearch.DelayOutput
true

// galItems.Items
Search(Products, txtSearch.Text, Name, Code)`),
      p("See [searchable, filterable galleries](/guides/power-apps-searchable-filterable-gallery-sharepoint) for delegation with SharePoint.")
    ),
    section(
      "numbers",
      "Numbers",
      p("A classic text input always gives text, even with Format set to Number. Convert it before maths or saving to a number column:"),
      code(`Value(txtQuantity.Text) * Value(txtPrice.Text)`),
      p("The modern Number input returns a number in `Value`, so no conversion is needed.")
    ),
    section(
      "validate",
      "Simple validation",
      code(`// lblEmailError.Visible
!IsBlank(txtEmail.Text) && !IsMatch(txtEmail.Text, Match.Email)`),
      p("See [form validation](/guides/power-apps-form-validation) and [IsMatch](/functions/ismatch) for more checks.")
    )
  ],
  faqs: [
    { question: "How do I clear a text input in Power Apps?", answer: "Call Reset(TextInputName) from a button or after a save. It returns the box to its Default value, so set Default to \"\" if it should be empty." },
    { question: "Why doesn't my text input update when I change the Default?", answer: "Default only takes effect when the value it points to changes or the control is reset. If someone has typed in the box, use Reset to show the Default again." },
    { question: "How do I make a text box for numbers only?", answer: "Set the classic Format property to Number, or use the modern Number input control. Convert classic text input values with Value() before calculations." }
  ],
  relatedControls: ["label", "number-input", "rich-text-editor", "edit-form-display-form", "button"],
  relatedFunctions: ["reset", "ismatch", "value", "search", "isblank", "trim"],
  relatedGuides: ["power-apps-form-validation", "power-apps-searchable-filterable-gallery-sharepoint"],
  relatedErrors: [],
  relatedPatterns: ["validate-power-apps-form-with-ismatch"],
  relatedTools: ["power-fx-regex-tester", "power-fx-formatter"],
  sources: [
    controlDoc("control-text-input", "Text input control in Power Apps"),
    modernDoc("modern-control-text-input", "Text input modern control"),
    modernDoc("modern-control-number-input", "Number input modern control")
  ]
};

export const datePickerControl: ControlPage = {
  slug: "date-picker",
  name: "Date picker",
  category: "Input",
  title: "Date picker control in Power Apps: SelectedDate, blank dates and time zones",
  description: "How the Power Apps Date picker works: DefaultDate and SelectedDate, starting blank, formats and languages, limiting the years, adding a time, and the modern Date picker.",
  keywords: ["Power Apps date picker", "date picker blank default", "SelectedDate Power Apps", "Power Apps date picker format", "date picker time zone"],
  published,
  updated: published,
  quickAnswer: "Read the chosen date from DatePicker1.SelectedDate and set the starting date with DefaultDate. To start empty, set DefaultDate to Blank(). The date is in the user's local time. Format sets how it shows, and the classic control's StartYear and EndYear limit the years people can pick. To capture a time as well, add drop-downs for hours and minutes and combine them.",
  insert: "**Insert** > **Input** > **Date picker**.",
  versions: "Classic and modern. Both use `DefaultDate` and `SelectedDate`. The classic control adds `StartYear`, `EndYear`, `IsEditable` and `DateTimeZone`.",
  watchOut: "SelectedDate is a date at midnight local time. Saved to a date-and-time column, it can show as the day before for people in other time zones. See [dates and time zones](/guides/power-apps-dates-time-zones).",
  properties: [
    ["`DefaultDate`", "The starting date. `Today()` by default, `Blank()` to start empty, or `ThisItem.DueDate` in a form."],
    ["`SelectedDate`", "The date the person chose, in local time."],
    ["`Format`", "How the date shows, such as `DateTimeFormat.ShortDate`, `DateTimeFormat.LongDate` or a custom pattern."],
    ["`Language`", "Classic. The language for month names, such as `\"fr-fr\"`."],
    ["`StartYear`, `EndYear`", "Classic. The earliest and latest years in the calendar."],
    ["`IsEditable`", "Classic. Whether people can type a date as well as pick one."],
    ["`OnChange`", "Runs when the date changes."]
  ],
  sections: [
    section(
      "filter",
      "Filter a gallery by date",
      code(`// galOrders.Items
Filter(Orders, OrderDate >= dpFrom.SelectedDate, OrderDate < DateAdd(dpTo.SelectedDate, 1, TimeUnit.Days))`),
      p("Adding a day to the end date includes orders from the whole of the last day.")
    ),
    section(
      "time",
      "Date and time together",
      code(`DateAdd(
    DateAdd(dpStart.SelectedDate, Value(ddHour.Selected.Value), TimeUnit.Hours),
    Value(ddMinute.Selected.Value), TimeUnit.Minutes
)`),
      p("This is what the date-and-time card in a form does for you. Use [DateAdd](/functions/dateadd-datediff) to build the value you save.")
    ),
    section(
      "check",
      "Stop past dates",
      code(`// lblDateError.Visible
dpDue.SelectedDate < Today()`),
      note("The classic date picker has no minimum-date property. Show a message and disable the save button instead.")
    )
  ],
  faqs: [
    { question: "How do I make a Power Apps date picker start blank?", answer: "Set DefaultDate to Blank(). The control shows its placeholder until someone picks a date." },
    { question: "How do I reset a date picker?", answer: "Call Reset(DatePickerName). It returns to DefaultDate." },
    { question: "Why is my saved date one day off?", answer: "The picker gives midnight local time, and the data source stores UTC. Save to a date-only column, or set the column's time zone behaviour, as described in the dates and time zones guide." }
  ],
  relatedControls: ["text-input", "drop-down", "edit-form-display-form"],
  relatedFunctions: ["now-today-istoday", "dateadd-datediff", "text", "date-time", "reset"],
  relatedGuides: ["power-apps-dates-time-zones", "power-fx-text-function-format-dates-numbers-currency"],
  relatedErrors: [],
  relatedPatterns: [],
  relatedTools: ["power-fx-formatter"],
  sources: [controlDoc("control-date-picker", "Date picker control in Power Apps"), modernDoc("modern-control-date-picker", "Date picker modern control")]
};

export const checkBoxControl: ControlPage = {
  slug: "check-box",
  name: "Check box",
  category: "Input",
  title: "Check box control in Power Apps: Value, OnCheck and select all",
  description: "How the Power Apps Check box control sets a true or false value, how to save it to a yes/no column, use OnCheck and OnUncheck, and build select-all in a gallery. Covers the modern Checkbox too.",
  keywords: ["Power Apps checkbox", "check box Value Power Apps", "OnCheck Power Apps", "select all checkbox gallery", "modern checkbox Checked"],
  published,
  updated: published,
  quickAnswer: "A classic Check box gives true or false in its Value property, starts from Default, and shows its caption from Text. The modern Checkbox uses Checked and Label instead. OnCheck and OnUncheck run when it's ticked or cleared. In a gallery, a check box per row plus a filter on that check box gives you multi-select without a collection.",
  insert: "**Insert** > **Input** > **Check box** (classic) or **Checkbox** (modern).",
  versions: "Classic uses `Value`, `Default` and `Text`. Modern uses `Checked` and `Label`. Formulas written for one need changing for the other.",
  watchOut: "A Default formula that points at a variable doesn't re-tick boxes the person has changed. Use [Reset](/functions/reset) or a select-all variable used by every box.",
  properties: [
    ["`Value`", "Classic. true when ticked."],
    ["`Default`", "Classic. The starting state, such as `ThisItem.IsActive`."],
    ["`Checked`", "Modern. The state, both starting value and current."],
    ["`Text` / `Label`", "The caption next to the box."],
    ["`OnCheck`, `OnUncheck`", "Formulas that run when it's ticked or cleared."]
  ],
  sections: [
    section(
      "save",
      "Save to a yes/no column",
      code(`Patch(Tasks, ThisItem, {Done: chkDone.Value})`),
      p("A SharePoint yes/no column and a Dataverse two-option column both take true or false directly.")
    ),
    section(
      "gallery",
      "Tick rows in a gallery",
      code(`// chkSelect.Default (inside the gallery)
false

// btnApprove.OnSelect
ForAll(
    Filter(galTasks.AllItems, chkSelect.Value),
    Patch(Tasks, LookUp(Tasks, ID = ThisRecord.ID), {Status: "Approved"})
)`),
      p("The [bulk update selected gallery items pattern](/patterns/power-apps-bulk-update-selected-gallery-items) adds select-all and a count.")
    ),
    section(
      "show",
      "Show other controls when ticked",
      code(`// dpReturn.Visible
chkReturnTrip.Value`)
    )
  ],
  faqs: [
    { question: "What's the difference between a check box and a toggle in Power Apps?", answer: "They behave the same and both give true or false. A toggle reads as on or off, which suits settings; a check box suits agreeing to something or picking rows." },
    { question: "How do I untick all check boxes in a gallery?", answer: "Set each box's Default to a variable such as varSelectAll, then set the variable and Reset the gallery, or set the variable to true and back to false." }
  ],
  relatedControls: ["toggle", "gallery", "list-box"],
  relatedFunctions: ["forall", "filter", "patch", "reset", "if"],
  relatedGuides: ["power-apps-choice-lookup-person-columns"],
  relatedErrors: [],
  relatedPatterns: ["power-apps-bulk-update-selected-gallery-items"],
  relatedTools: [],
  sources: [controlDoc("control-check-box", "Check box control in Power Apps"), modernDoc("modern-control-checkbox", "Checkbox modern control")]
};

export const toggleControl: ControlPage = {
  slug: "toggle",
  name: "Toggle",
  category: "Input",
  title: "Toggle control in Power Apps: on/off settings and yes/no columns",
  description: "How the Power Apps Toggle control sets true or false, shows on and off text, saves to a yes/no column and shows or hides other controls, with the classic and modern property names.",
  keywords: ["Power Apps toggle", "toggle Value", "toggle TrueText FalseText", "modern toggle Checked", "Power Apps yes no toggle"],
  published,
  updated: published,
  quickAnswer: "A classic Toggle gives true or false in Value, starts from Default, and can show TrueText and FalseText beside it. The modern Toggle uses Checked and Label. OnCheck, OnUncheck and OnChange run when it changes. Use it for settings, filters such as Show closed items, and yes/no columns.",
  insert: "**Insert** > **Input** > **Toggle**.",
  versions: "Classic uses `Value`, `Default`, `TrueText` and `FalseText`. Modern uses `Checked`, `Label` and `LabelPosition`.",
  watchOut: "An unlabelled toggle tells people nothing. Set a label that says what on means, such as *Show closed requests*.",
  properties: [
    ["`Value`", "Classic. true when on."],
    ["`Default`", "Classic. The starting state."],
    ["`Checked`", "Modern. The state."],
    ["`TrueText`, `FalseText`", "Classic. Text shown when on or off."],
    ["`OnCheck`, `OnUncheck`, `OnChange`", "Formulas that run when the state changes."]
  ],
  sections: [
    section(
      "filter",
      "A filter switch",
      code(`// galRequests.Items
Filter(Requests, tglShowClosed.Value || Status <> "Closed")`),
      p("When the toggle is off, closed requests are hidden. When it's on, the `||` lets every row through.")
    ),
    section(
      "save",
      "Save immediately",
      code(`// tglActive.OnChange (inside a gallery)
Patch(Products, ThisItem, {Active: Self.Value})`),
      note("Microsoft warns that an OnChange in a gallery that patches the gallery's own data source can slow the app. For long lists, collect changes and save them with one button.")
    )
  ],
  faqs: [
    { question: "How do I set a toggle from a SharePoint yes/no column?", answer: "Set Default (classic) or Checked (modern) to the column, such as ThisItem.Approved." },
    { question: "Can a toggle show Yes and No instead of On and Off?", answer: "On the classic toggle, set TrueText to \"Yes\" and FalseText to \"No\"." }
  ],
  relatedControls: ["check-box", "radio", "gallery"],
  relatedFunctions: ["filter", "patch", "if", "boolean"],
  relatedGuides: ["power-apps-choice-lookup-person-columns"],
  relatedErrors: [],
  relatedPatterns: [],
  relatedTools: [],
  sources: [controlDoc("control-toggle", "Toggle control in Power Apps"), modernDoc("modern-control-toggle", "Toggle modern control")]
};

export const sliderControl: ControlPage = {
  slug: "slider",
  name: "Slider",
  category: "Input",
  title: "Slider control in Power Apps: Min, Max and Value",
  description: "How the Power Apps Slider control picks a number by dragging, how to set its range and steps, filter by it, and when a number input is the better choice.",
  keywords: ["Power Apps slider", "slider Value Power Apps", "slider Min Max", "modern slider Power Apps", "slider filter gallery"],
  published,
  updated: published,
  quickAnswer: "A Slider lets people pick a number between Min and Max by dragging a handle, and the chosen number is in Value. Default sets where the handle starts. Use it for ranges where an approximate value is fine, such as a price ceiling or a percentage. For exact numbers, a Number input or text input is easier.",
  insert: "**Insert** > **Input** > **Slider**.",
  versions: "Classic and modern. Both use `Min`, `Max`, `Default` and `Value`. The classic control adds `Layout` for vertical sliders and `ShowValue`.",
  watchOut: "Filtering a large list on every drag movement reruns the query constantly. Filter on a separate button, or accept the cost for small local lists.",
  properties: [
    ["`Min`, `Max`", "The range."],
    ["`Default`", "Where the handle starts."],
    ["`Value`", "The number chosen."],
    ["`OnChange`", "Runs when the value changes."],
    ["`Layout`", "Classic. `Layout.Horizontal` or `Layout.Vertical`."],
    ["`ShowValue`", "Classic. Shows the number while dragging."]
  ],
  sections: [
    section(
      "filter",
      "Filter by a maximum price",
      code(`// sldMaxPrice: Min 0, Max 500, Default 500
// galProducts.Items
Filter(Products, Price <= sldMaxPrice.Value)`)
    ),
    section(
      "label",
      "Show the value in words",
      code(`// lblBudget.Text
"Up to " & Text(sldMaxPrice.Value, "$#,##0")`)
    )
  ],
  faqs: [
    { question: "How do I read a slider's value in Power Apps?", answer: "Use SliderName.Value. It's a number between the Min and Max you set." },
    { question: "Can a slider pick decimals?", answer: "The modern slider has a Step property. For precise decimals, a Number input is easier for people to use." }
  ],
  relatedControls: ["rating", "text-input", "gallery"],
  relatedFunctions: ["filter", "text", "round"],
  relatedGuides: [],
  relatedErrors: [],
  relatedPatterns: [],
  relatedTools: [],
  sources: [controlDoc("control-slider", "Slider control in Power Apps"), modernDoc("modern-control-slider", "Slider modern control")]
};

export const ratingControl: ControlPage = {
  slug: "rating",
  name: "Rating",
  category: "Input",
  title: "Rating control in Power Apps: star ratings and feedback forms",
  description: "How the Power Apps Rating control collects a star rating, sets the number of stars, shows a saved rating read-only, and averages ratings in a gallery.",
  keywords: ["Power Apps rating", "star rating Power Apps", "rating control Value", "feedback form Power Apps", "average rating Power Apps"],
  published,
  updated: published,
  quickAnswer: "A Rating shows a row of stars. The person's choice is in Value, Max sets how many stars there are, and Default sets the starting rating. To show a saved rating without letting people change it, set ReadOnly on the classic control or DisplayMode to View. The modern Rating has a Step property for half stars.",
  insert: "**Insert** > **Input** > **Rating**.",
  versions: "Classic and modern. Both use `Default`, `Max` and `Value`. The modern control adds `Step` for half stars and an `Icon` property for the shape.",
  watchOut: "Value is 0 when nothing is picked. Check for 0 before saving, or a blank rating is stored as zero stars.",
  properties: [
    ["`Value`", "The rating chosen."],
    ["`Default`", "The starting rating, such as `ThisItem.Rating`."],
    ["`Max`", "How many stars."],
    ["`ReadOnly`", "Classic. Shows the rating without letting people change it."],
    ["`OnChange`", "Runs when the rating changes."]
  ],
  sections: [
    section(
      "save",
      "Save feedback",
      code(`// btnSend.OnSelect
If(
    rtgScore.Value = 0,
    Notify("Pick a rating first", NotificationType.Warning),
    Patch(Feedback, Defaults(Feedback), {Score: rtgScore.Value, Comment: txtComment.Text});
    Reset(rtgScore); Reset(txtComment)
)`)
    ),
    section(
      "average",
      "Average rating",
      code(`// lblAverage.Text
Text(Average(Filter(Feedback, Product = galProducts.Selected.Name), Score), "0.0") & " / 5"`)
    )
  ],
  faqs: [
    { question: "How do I change the number of stars?", answer: "Set Max, for example 10 for a ten-point scale." },
    { question: "How do I show a rating in a gallery without letting people change it?", answer: "Set the classic Rating's ReadOnly to true, or set DisplayMode to DisplayMode.View." }
  ],
  relatedControls: ["slider", "gallery", "button"],
  relatedFunctions: ["patch", "reset", "if", "sum"],
  relatedGuides: [],
  relatedErrors: [],
  relatedPatterns: [],
  relatedTools: [],
  sources: [controlDoc("control-rating", "Rating control in Power Apps"), modernDoc("modern-control-rating", "Rating modern control")]
};

export const richTextEditorControl: ControlPage = {
  slug: "rich-text-editor",
  name: "Rich text editor",
  category: "Input",
  title: "Rich text editor in Power Apps: HtmlText, Default and saving",
  description: "How the Power Apps Rich text editor lets people format text, how to save its HtmlText to a SharePoint or Dataverse column, show it again, and turn it into plain text.",
  keywords: ["Power Apps rich text editor", "HtmlText Power Apps", "rich text SharePoint multiline", "rich text editor Default", "Power Apps formatted text"],
  published,
  updated: published,
  quickAnswer: "The Rich text editor gives people a toolbar for bold, lists, colours and links. Its result is HTML in the HtmlText property, and Default sets the starting content. Save HtmlText to a multi-line text column that allows rich text, show it again with an HTML text control, and use PlainText() when you need it without the tags, such as in a search.",
  insert: "**Insert** > **Input** > **Rich text editor**.",
  versions: "Classic only. In a form, choose the **Edit multi-line text** card and change its control to the rich text editor.",
  watchOut: "The editor strips scripts, styles and tags it doesn't support. Don't use it to edit raw HTML; it isn't an HTML editor.",
  properties: [
    ["`Default`", "The starting content, as HTML."],
    ["`HtmlText`", "The formatted result, as HTML."],
    ["`DisplayMode`", "`DisplayMode.View` shows the content without the toolbar."],
    ["`OnChange`", "Runs when the content changes."]
  ],
  sections: [
    section(
      "save",
      "Save and show it again",
      code(`// btnSave.OnSelect
Patch(Articles, galArticles.Selected, {Body: rteBody.HtmlText})

// htmlPreview.HtmlText
galArticles.Selected.Body`),
      p("In SharePoint, use a multi-line text column with **Enhanced rich text** turned on, or the tags show as text in list views.")
    ),
    section(
      "plain",
      "Plain text for emails and searches",
      code(`PlainText(rteBody.HtmlText)`),
      p("[PlainText](/functions/encodeurl-encodehtml-plaintext) removes the tags. For an HTML email, send HtmlText as it is.")
    )
  ],
  faqs: [
    { question: "Can I use the rich text editor inside a gallery?", answer: "No. Microsoft lists the rich text editor among the controls a gallery doesn't support." },
    { question: "How do I clear the rich text editor?", answer: "Call Reset(RichTextEditorName) with Default set to \"\"." }
  ],
  relatedControls: ["html-text", "text-input", "edit-form-display-form"],
  relatedFunctions: ["encodeurl-encodehtml-plaintext", "patch", "reset"],
  relatedGuides: ["power-apps-send-email-office-365-outlook", "power-apps-customize-sharepoint-list-form"],
  relatedErrors: [],
  relatedPatterns: [],
  relatedTools: [],
  sources: [controlDoc("control-richtexteditor", "Rich text editor control in Power Apps")]
};

export const penInputControl: ControlPage = {
  slug: "pen-input",
  name: "Pen input",
  category: "Input",
  title: "Pen input control in Power Apps: capture and save a signature",
  description: "How the Power Apps Pen input control captures a drawing or signature, how to save its Image to SharePoint, Dataverse or a flow, and clear it for the next person.",
  keywords: ["Power Apps pen input", "signature Power Apps", "save signature SharePoint", "pen input Image", "Power Apps signature to PDF"],
  published,
  updated: published,
  quickAnswer: "Pen input lets people draw with a finger, pen or mouse, most often to sign. The drawing is in its Image property. Save it to a Dataverse image column with Patch, or turn it into text with JSON(PenInput1.Image, JSONFormat.IncludeBinaryData) and send it to a flow to save as a file in SharePoint. Reset(PenInput1) clears it.",
  insert: "**Insert** > **Input** > **Pen input**.",
  versions: "Classic only. There's no modern pen input.",
  watchOut: "Pen input can't be used with a keyboard. Microsoft recommends offering a typed alternative, such as a text box for the signer's name.",
  properties: [
    ["`Image`", "The drawing, as an image."],
    ["`Mode`", "`PenMode.Draw` or `PenMode.Erase`."],
    ["`Color`", "The ink colour."],
    ["`ShowControls`", "Shows the draw and erase buttons."]
  ],
  sections: [
    section(
      "flow",
      "Save a signature to SharePoint",
      code(`// btnSign.OnSelect
SaveSignature.Run(
    "signature-" & Text(Now(), "yyyymmddhhmmss") & ".png",
    JSON(penSignature.Image, JSONFormat.IncludeBinaryData)
)`),
      p("In the flow, decode the text into a file with [dataUriToBinary](/expressions/binary-datauri) and create it in a library. The [save a pen input signature pattern](/patterns/power-apps-pen-input-signature-save) has the whole flow.")
    ),
    section(
      "dataverse",
      "Save to Dataverse",
      code(`Patch(Inspections, galInspections.Selected, {Signature: penSignature.Image})`),
      p("This works for a Dataverse image column. SharePoint has no image column that Patch can write a drawing to, which is why the flow route is common there.")
    )
  ],
  faqs: [
    { question: "How do I clear a pen input in Power Apps?", answer: "Call Reset(PenInputName)." },
    { question: "Where can I save a signature from Power Apps?", answer: "Patch it to a Dataverse image or file column, send it to a flow that creates a file in a SharePoint library, or include the screen in a PDF with the PDF function." }
  ],
  relatedControls: ["image", "camera", "add-picture"],
  relatedFunctions: ["json", "patch", "reset", "pdf"],
  relatedGuides: ["power-apps-save-photos-attachments-sharepoint"],
  relatedErrors: [],
  relatedPatterns: ["power-apps-pen-input-signature-save"],
  relatedTools: [],
  sources: [controlDoc("control-pen-input", "Pen input control in Power Apps")]
};

export const comboBoxControl: ControlPage = {
  slug: "combo-box",
  name: "Combo box",
  category: "Choosing from a list",
  title: "Combo box control in Power Apps: Items, default selections and search",
  description: "How the Power Apps Combo box works: Items, SelectedItems and DefaultSelectedItems, single or multiple selection, searching large lists, saving to choice and person columns, and the modern Combobox.",
  keywords: ["Power Apps combo box", "DefaultSelectedItems", "combo box SelectedItems", "combo box search delegation", "modern combobox Power Apps"],
  published,
  updated: published,
  quickAnswer: "A Combo box lets people search a list and pick one item or several. Set the list in Items, turn multiple selection on or off with SelectMultiple, and set the starting choice with DefaultSelectedItems. Read the choice from Selected for one item or SelectedItems for many. Searching uses SearchFields on the classic control and runs on the server for delegable sources, so it works with large lists.",
  insert: "**Insert** > **Input** > **Combo box**.",
  versions: "Classic and modern. The modern Combobox uses `ItemDisplayText` for what each row shows and `SearchText` for what's typed. Microsoft has deprecated the classic `Default` property; use `DefaultSelectedItems`.",
  watchOut: "DefaultSelectedItems needs a table of records that match the Items, not text. `[\"High\"]` works only when Items is a single-column table of text.",
  properties: [
    ["`Items`", "The list to choose from."],
    ["`DefaultSelectedItems`", "The starting selection, as a table, such as `ThisItem.Tags`."],
    ["`SelectedItems`", "Everything selected, as a table."],
    ["`Selected`", "The last item selected, as a record."],
    ["`SelectMultiple`", "Allows several choices."],
    ["`IsSearchable`", "Shows a search box."],
    ["`SearchFields`", "Classic. The text columns searched, such as `[\"Title\", \"Code\"]`."],
    ["`DisplayFields`", "Classic. The columns shown for each item."]
  ],
  sections: [
    section(
      "choice",
      "SharePoint choice and person columns",
      code(`// cmbStatus.Items
Choices(Requests.Status)

// cmbStatus.DefaultSelectedItems (in a form or for an existing item)
[ThisItem.Status]

// Save a single choice
Patch(Requests, ThisItem, {Status: cmbStatus.Selected})`),
      p("[Choices](/functions/choices) returns the column's options in the shape the column expects, so Patch accepts the selected record as it is. See [choice, lookup and person columns](/guides/power-apps-choice-lookup-person-columns).")
    ),
    section(
      "multi",
      "Several choices",
      code(`// cmbTags.SelectMultiple
true

// Save to a multi-choice column
Patch(Requests, ThisItem, {Tags: cmbTags.SelectedItems})

// Show them as text
Concat(cmbTags.SelectedItems, Value, ", ")`)
    ),
    section(
      "defaults",
      "Default values that won't show",
      p("When the default doesn't appear, the records in DefaultSelectedItems don't match the records in Items. Look one up from the same source so they match:"),
      code(`// cmbManager.DefaultSelectedItems
Filter(Employees, Email = User().Email)`),
      p("The [combo box guide](/guides/power-apps-combo-box-items-default-selected-items-save) works through each data source.")
    )
  ],
  faqs: [
    { question: "Why doesn't DefaultSelectedItems show my default?", answer: "The default must be records that match the Items table. Build it from the same source, such as Filter(Items source, condition), or wrap a single record in square brackets." },
    { question: "How many items can a combo box show?", answer: "Microsoft says the combo box searches on the server using SearchFields, so large sources don't slow it down, as long as the Items formula is delegable. That makes it a better fit than a drop-down for long lists." },
    { question: "How do I clear a combo box?", answer: "Call Reset(ComboBoxName). It returns to DefaultSelectedItems." }
  ],
  relatedControls: ["drop-down", "list-box", "radio", "edit-form-display-form"],
  relatedFunctions: ["choices", "patch", "concat", "filter", "reset"],
  relatedGuides: ["power-apps-combo-box-items-default-selected-items-save", "power-apps-choice-lookup-person-columns", "office-365-users-search-people-power-apps-power-automate"],
  relatedErrors: ["missing-column-claims-patch-person-column-power-apps"],
  relatedPatterns: ["default-selected-items-modern-combo-boxes", "dataverse-choices-combo-box-canvas-app", "power-apps-cascading-dropdowns-sharepoint"],
  relatedTools: ["power-fx-formatter"],
  sources: [controlDoc("control-combo-box", "Combo box control in Power Apps"), modernDoc("modern-control-combobox", "Combobox modern control")]
};

export const dropDownControl: ControlPage = {
  slug: "drop-down",
  name: "Drop down",
  category: "Choosing from a list",
  title: "Drop down control in Power Apps: Items, Default and Selected",
  description: "How the Power Apps Drop down control picks one value from a list, how to set its default, read Selected, start blank, build cascading drop-downs, and when to use a combo box instead.",
  keywords: ["Power Apps dropdown", "drop down Default Power Apps", "dropdown Selected Value", "cascading dropdown Power Apps", "dropdown blank default"],
  published,
  updated: published,
  quickAnswer: "A Drop down shows one value and opens a list of choices. Set the list in Items and read the choice from Selected, such as ddStatus.Selected.Value. On the classic control, Default is the text of the item to start on, and AllowEmptySelection lets it start blank. It shows at most 500 items, so use a combo box for long lists or when people need to search.",
  insert: "**Insert** > **Input** > **Drop down**.",
  versions: "Classic and modern. The modern Dropdown uses `ItemDisplayText` and a record for `Default`, and is marked as preview in Microsoft's reference.",
  watchOut: "The classic drop-down shows only the first 500 items. A long list looks complete but isn't.",
  properties: [
    ["`Items`", "The list, such as `[\"Low\", \"High\"]`, `Choices(Tasks.Priority)` or a table."],
    ["`Value`", "Classic. The column shown when Items has several columns."],
    ["`Default`", "Classic: the text of the item to start on. Modern: a record."],
    ["`Selected`", "The chosen item, as a record."],
    ["`AllowEmptySelection`", "Classic. Lets the control start with nothing chosen."],
    ["`OnChange`", "Runs when the choice changes."]
  ],
  sections: [
    section(
      "read",
      "Reading the choice",
      table(
        ["Items is", "Read the choice with"],
        ["`[\"Low\", \"High\"]`", "`ddPriority.Selected.Value`"],
        ["`Choices(Tasks.Priority)`", "`ddPriority.Selected.Value`"],
        ["A table of records", "`ddCustomer.Selected.Name` or any column"]
      )
    ),
    section(
      "cascade",
      "Cascading drop-downs",
      code(`// ddCountry.Items
Distinct(Locations, Country)

// ddCity.Items
Filter(Locations, Country = ddCountry.Selected.Value)`),
      p("See the [cascading drop-downs pattern](/patterns/power-apps-cascading-dropdowns-sharepoint) for resetting the second list when the first changes.")
    ),
    section(
      "blank",
      "Start with nothing chosen",
      p("Set AllowEmptySelection to true and Default to `\"\"` on the classic control. Then check the choice before saving:"),
      code(`IsBlank(ddPriority.Selected.Value)`)
    )
  ],
  faqs: [
    { question: "How do I set the default value of a drop-down in Power Apps?", answer: "On the classic control, set Default to the text of the item, such as \"Medium\" or ThisItem.Priority.Value. The modern Dropdown takes a record." },
    { question: "Drop-down or combo box?", answer: "A drop-down is simpler for short lists of one choice. A combo box searches, allows several choices and handles long lists." }
  ],
  relatedControls: ["combo-box", "radio", "list-box"],
  relatedFunctions: ["choices", "distinct", "filter", "isblank", "reset"],
  relatedGuides: ["power-apps-choice-lookup-person-columns", "power-apps-combo-box-items-default-selected-items-save"],
  relatedErrors: [],
  relatedPatterns: ["power-apps-cascading-dropdowns-sharepoint"],
  relatedTools: [],
  sources: [controlDoc("control-drop-down", "Drop down control in Power Apps"), modernDoc("modern-control-dropdown", "Dropdown modern control")]
};

export const radioControl: ControlPage = {
  slug: "radio",
  name: "Radio",
  category: "Choosing from a list",
  title: "Radio control in Power Apps: one choice from a few options",
  description: "How the Power Apps Radio control shows a few options side by side or stacked, how to set its default and read the choice, and how the modern Radio group differs.",
  keywords: ["Power Apps radio button", "radio control Default", "radio Selected Value", "modern radio group Power Apps", "horizontal radio Power Apps"],
  published,
  updated: published,
  quickAnswer: "A Radio control shows every option at once and lets people pick one. Set the options in Items, the starting choice in Default, and read the choice from Selected.Value. Layout makes it horizontal or vertical. Use it for two to five options; for more, a drop-down saves space.",
  insert: "**Insert** > **Input** > **Radio** (classic) or **Radio group** (modern).",
  versions: "Classic and modern. The modern Radio group uses `ItemDisplayText` and `Default` as a record, and has `Required`.",
  watchOut: "A classic radio with no Default starts with nothing chosen, and `Selected.Value` is blank. Check it before saving.",
  properties: [
    ["`Items`", "The options."],
    ["`Default`", "The starting choice."],
    ["`Selected`", "The chosen option, as a record."],
    ["`Layout`", "Classic. `Layout.Horizontal` or `Layout.Vertical`."],
    ["`OnChange`", "Runs when the choice changes."]
  ],
  sections: [
    section(
      "example",
      "Example",
      code(`// rdoDelivery.Items
["Collect", "Deliver"]

// lblAddress.Visible and txtAddress.Visible
rdoDelivery.Selected.Value = "Deliver"`)
    ),
    section(
      "choice",
      "From a choice column",
      code(`// rdoPriority.Items
Choices(Tasks.Priority)

// rdoPriority.Default
ThisItem.Priority.Value`)
    )
  ],
  faqs: [
    { question: "How do I make radio buttons horizontal in Power Apps?", answer: "Set the classic Radio control's Layout to Layout.Horizontal." },
    { question: "How do I clear a radio selection?", answer: "Call Reset(RadioName). It returns to Default, so leave Default blank if it should start empty." }
  ],
  relatedControls: ["drop-down", "toggle", "combo-box"],
  relatedFunctions: ["choices", "if", "reset", "switch"],
  relatedGuides: ["power-apps-choice-lookup-person-columns"],
  relatedErrors: [],
  relatedPatterns: [],
  relatedTools: [],
  sources: [controlDoc("control-radio", "Radio control in Power Apps"), modernDoc("modern-controls-radio-group", "Radio group modern control")]
};

export const listBoxControl: ControlPage = {
  slug: "list-box",
  name: "List box",
  category: "Choosing from a list",
  title: "List box control in Power Apps: always-visible multi-select",
  description: "How the Power Apps List box shows every option at once and lets people pick several, how to read SelectedItems, and when a combo box or check boxes work better.",
  keywords: ["Power Apps list box", "list box SelectedItems", "multi select list Power Apps", "list box Default", "Power Apps listbox"],
  published,
  updated: published,
  quickAnswer: "A List box shows all its options in a scrolling box, and people can pick one or several. Set the options in Items, allow several with SelectMultiple, and read the choices from SelectedItems, or Selected for one. It's a classic control with no modern version, so for new apps a Combo box with SelectMultiple is usually the better fit.",
  insert: "**Insert** > **Input** > **List box** (under **Classic** when modern controls are on).",
  versions: "Classic only.",
  watchOut: "A list box takes a lot of space and has no search. For more than ten or so options, use a [combo box](/controls/combo-box).",
  properties: [
    ["`Items`", "The options."],
    ["`Default`", "The starting choice."],
    ["`SelectMultiple`", "Allows several choices."],
    ["`Selected`", "The last item selected."],
    ["`SelectedItems`", "Every selected item, as a table."],
    ["`SelectedItemsText`", "The selected items' text, as a table."]
  ],
  sections: [
    section(
      "read",
      "Reading the choices",
      code(`// Count them
CountRows(lstSkills.SelectedItems)

// As text
Concat(lstSkills.SelectedItems, Value, ", ")`)
    )
  ],
  faqs: [
    { question: "List box or combo box?", answer: "A list box shows every option without opening anything, which suits a handful of choices. A combo box saves space, searches and handles long lists." }
  ],
  relatedControls: ["combo-box", "check-box", "drop-down"],
  relatedFunctions: ["concat", "countrows", "forall"],
  relatedGuides: [],
  relatedErrors: [],
  relatedPatterns: [],
  relatedTools: [],
  sources: [controlDoc("control-list-box", "List box control in Power Apps")]
};

export const inputControls: ControlPage[] = [
  buttonControl,
  textInputControl,
  datePickerControl,
  checkBoxControl,
  toggleControl,
  sliderControl,
  ratingControl,
  richTextEditorControl,
  penInputControl,
  comboBoxControl,
  dropDownControl,
  radioControl,
  listBoxControl
];
