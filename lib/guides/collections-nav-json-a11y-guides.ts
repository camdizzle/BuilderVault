import { code, learnDoc, note, ol, p, section, table, tool, ul, type Guide } from "./types";

// Checked on 2026-12-01 against the Power Fx reference (Collect, Clear and ClearCollect; Back and Navigate; Launch
// and Param; ParseJSON; Dynamic values; RecordOf and Type) and the Power Apps docs on variables, collections,
// accessible app structure, accessible colors, live regions, content visibility and accessibility properties.

const published = "2026-12-01";

export const collectionsGuide: Guide = {
  slug: "power-apps-collections-explained",
  title: "Power Apps collections: ClearCollect, Collect, Remove and when not to use them",
  shortTitle: "Collections explained",
  description: "What a collection is in a canvas app, how to create, add to, update and clear one, the delegation limit when you copy a data source into a collection, and when a named formula, variable or the data source itself is the better choice.",
  eyebrow: "Power Apps how-to",
  keywords: [
    "Power Apps collection",
    "ClearCollect Power Apps",
    "Collect vs ClearCollect",
    "Power Apps remove item from collection",
    "Power Apps collection limit 2000",
    "Power Apps collection vs variable"
  ],
  published,
  updated: published,
  quickAnswer: "A collection is a table that lives in the app while it runs. ClearCollect(colCart, ...) empties it and fills it, Collect adds rows, Remove or RemoveIf deletes rows, Patch or UpdateIf changes them, and Clear empties it. Use one for data the user is building, like a cart or checklist, or to keep data offline with SaveData. Don't copy a big data source into a collection: ClearCollect isn't delegable, so you only get the first 500 to 2,000 rows.",
  sections: [
    section(
      "functions",
      "The functions",
      table(
        ["Function", "What it does"],
        ["`ClearCollect(col, items)`", "Empties the collection, then adds the items. Creates it if needed"],
        ["`Collect(col, items)`", "Adds a value, record or table of records"],
        ["`Patch(col, record, changes)`", "Changes one row"],
        ["`UpdateIf(col, condition, changes)`", "Changes every row that matches"],
        ["`Remove(col, record)`", "Removes one row, such as `ThisItem` in a gallery"],
        ["`RemoveIf(col, condition)`", "Removes every row that matches"],
        ["`Clear(col)`", "Removes all rows and keeps the columns"]
      ),
      p("All of these are behavior functions, so they go in properties like OnSelect, OnVisible or App.OnStart, not in Items or Text.")
    ),
    section(
      "example",
      "A shopping cart example",
      code(`// Add to cart button: OnSelect
Collect(colCart, { ProductId: ThisItem.ID, Name: ThisItem.Title, Qty: 1, Price: ThisItem.Price })

// Remove icon in the cart gallery: OnSelect
Remove(colCart, ThisItem)

// Change quantity
Patch(colCart, ThisItem, { Qty: ThisItem.Qty + 1 })

// Total label: Text
Text(Sum(colCart, Qty * Price), "$#,##0.00")

// After the order is saved
Clear(colCart)`, "Collection formulas"),
      p("Name collections with a `col` prefix so they're easy to tell apart from data sources in formulas. When a collection holds a single value, read it with `First(colName).Value`.")
    ),
    section(
      "limit",
      "The 500 to 2,000 row limit",
      p("`ClearCollect(colOrders, Orders)` isn't delegable. Power Apps only fetches the first rows of the data source, up to the app's data row limit (500 by default, up to 2,000), and the collection quietly has fewer rows than the source."),
      ul(
        "Show large data straight from the data source with a delegable `Filter` in the gallery's Items.",
        "Collect only what you need: `ClearCollect(colMine, Filter(Orders, Owner.Email = User().Email))`, where the filter is delegable.",
        "Don't raise the limit and hope. It slows the app and still breaks past 2,000 rows."
      ),
      tool("power-apps-delegation-checker", "Check whether the formula you collect from is delegable.")
    ),
    section(
      "when",
      "When a collection is the wrong tool",
      table(
        ["Need", "Use instead"],
        ["A fixed lookup list, such as statuses", "A named formula in App.Formulas"],
        ["A single value, such as the selected ID", "A variable with Set or UpdateContext"],
        ["Show records from SharePoint or Dataverse", "The data source directly in Items"],
        ["Keep data when the app closes", "A collection with SaveData and LoadData"]
      ),
      p("Microsoft notes that collections don't recalculate automatically the way formulas do, which can make an app harder to understand. Use them for data the user is actively building or changing.")
    ),
    section(
      "debug",
      "See what's in a collection",
      p("In Studio, open **Variables** in the left pane and look under **Collections** to see each collection's rows and where it's used. A temporary gallery or data table with Items set to the collection works too.")
    )
  ],
  faqs: [
    {
      question: "What's the difference between Collect and ClearCollect?",
      answer: "Collect adds rows to a collection and keeps what's already there. ClearCollect empties the collection first, then adds the rows, so it replaces the contents."
    },
    {
      question: "Why does my collection only have 500 or 2,000 rows?",
      answer: "ClearCollect and Collect aren't delegable. When you collect from a data source, Power Apps only fetches up to the app's data row limit. Filter with a delegable formula first, or show the data source directly."
    },
    {
      question: "How do I remove an item from a collection?",
      answer: "Use Remove(colName, ThisItem) from a gallery, or RemoveIf(colName, condition) to remove every matching row. Clear(colName) removes all rows."
    },
    {
      question: "Do collections keep their data when the app closes?",
      answer: "No. A collection only lasts while the app runs. Use SaveData and LoadData to keep a collection on the device between sessions."
    }
  ],
  relatedTools: ["power-apps-delegation-checker"],
  relatedPatterns: ["calculate-totals-gallery-collection", "patch-collection-checklist-items", "export-collection-to-csv-power-apps"],
  relatedLinks: [
    { href: "/guides/power-fx-set-vs-updatecontext-vs-with", label: "Set vs UpdateContext vs With" },
    { href: "/guides/power-apps-offline-savedata-loaddata", label: "Offline with SaveData and LoadData" }
  ],
  sources: [
    learnDoc("power-platform/power-fx/reference/function-clear-collect-clearcollect", "Collect, Clear and ClearCollect functions"),
    learnDoc("power-apps/maker/canvas-apps/working-with-variables", "Understand canvas-app variables and collections"),
    learnDoc("power-apps/maker/canvas-apps/create-update-collection", "Create and update a collection")
  ]
};

export const navigateGuide: Guide = {
  slug: "power-apps-navigate-screens-pass-data",
  title: "Navigate between screens in Power Apps and pass data to the next screen",
  shortTitle: "Navigate and pass data",
  description: "Move between screens with Navigate and Back, choose a transition, pass a record or value to the next screen with a context variable, a global variable or the gallery's Selected item, and open the app on a specific screen with Param and StartScreen.",
  eyebrow: "Power Apps how-to",
  keywords: [
    "Power Apps Navigate",
    "Power Apps pass data between screens",
    "Navigate context variable",
    "Power Apps Back function",
    "Power Apps StartScreen Param",
    "Power Apps deep link to screen"
  ],
  published,
  updated: published,
  quickAnswer: "Use Navigate(scrDetails, ScreenTransition.Cover) in a button's OnSelect to change screens, and Back() to return. To pass data, add a record as the third argument: Navigate(scrDetails, ScreenTransition.None, { locRequest: ThisItem }). locRequest is then a context variable on scrDetails. You can also just read galRequests.Selected from the next screen. To open the app on a screen, set App.StartScreen using Param(\"screen\").",
  sections: [
    section(
      "basics",
      "Navigate and Back",
      code(`// Go to the details screen
Navigate(scrDetails, ScreenTransition.Cover)

// Return to the previous screen, with the reverse transition
Back()`, "OnSelect"),
      table(
        ["Transition", "Effect"],
        ["ScreenTransition.None", "Instant switch (the default)"],
        ["ScreenTransition.Fade", "The old screen fades out"],
        ["ScreenTransition.Cover / CoverRight", "The new screen slides over the old one"],
        ["ScreenTransition.UnCover / UnCoverRight", "The old screen slides away"]
      ),
      p("Back remembers every screen you navigated through and uses the reverse transition unless you pass one. It returns false if there's nowhere to go back to.")
    ),
    section(
      "pass",
      "Three ways to pass data",
      table(
        ["Method", "Formula", "Best when"],
        ["Read the gallery", "`galRequests.Selected.Title` on the next screen", "One gallery leads to one detail screen"],
        ["Context variable", "`Navigate(scrDetails, ScreenTransition.None, { locRequest: ThisItem })`", "Several screens or controls lead to the same screen"],
        ["Global variable", "`Set(gblRequest, ThisItem); Navigate(scrDetails)`", "Many screens need the same record"]
      ),
      p("Screens that aren't showing keep running, so formulas on one screen can refer to controls on another. A context variable passed with Navigate is the only way to set a context variable on a screen other than the current one.")
    ),
    section(
      "form",
      "Open a form for new or existing records",
      code(`// New request button
NewForm(frmRequest);
Navigate(scrEdit, ScreenTransition.Cover)

// Edit icon in the gallery
EditForm(frmRequest);
Navigate(scrEdit, ScreenTransition.Cover, { locRequest: ThisItem })

// frmRequest.Item on scrEdit
locRequest`, "Form navigation"),
      p("In the form's OnSuccess, call `Back()` so people return to the list after saving.")
    ),
    section(
      "visible",
      "Run code when a screen opens or closes",
      ul(
        "**OnVisible** on the new screen runs every time it appears. Use it to refresh data or reset controls.",
        "**OnHidden** on the old screen runs when you leave it.",
        "`App.ActiveScreen` tells you which screen is showing, for example to highlight the current item in a navigation menu."
      ),
      note("Heavy work in OnVisible runs on every visit. Load data once in a named formula or App.OnStart if it doesn't change between visits.")
    ),
    section(
      "deep-link",
      "Open the app on a specific screen",
      p("Add parameters to the app's web link, such as `&screen=details&id=42`, and read them with `Param()`. Param always returns text."),
      code(`// App.StartScreen
If(Param("screen") = "details", scrDetails, scrHome)

// scrDetails: OnVisible
If(
    !IsBlank(Param("id")),
    Set(gblRequest, LookUp(Requests, ID = Value(Param("id"))))
)`, "Deep link"),
      p("Use this in email notifications from a flow, so the link opens the right record. Get the app's web link from the app's **Details** page.")
    )
  ],
  faqs: [
    {
      question: "How do I pass a value to another screen in Power Apps?",
      answer: "Add a record as the third argument of Navigate, such as Navigate(scrDetails, ScreenTransition.None, { locRequest: ThisItem }). locRequest becomes a context variable on scrDetails. You can also read Gallery.Selected or use a global variable set with Set."
    },
    {
      question: "How do I go back to the previous screen?",
      answer: "Use Back(). It returns to the screen shown before, with the reverse of the transition used to get there."
    },
    {
      question: "How do I open a Power Apps app on a specific screen?",
      answer: "Add a parameter to the app's link, such as &screen=details, and set App.StartScreen to a formula that checks Param(\"screen\") and returns the screen to show."
    }
  ],
  relatedTools: ["gallery-search-filter-builder"],
  relatedPatterns: ["teams-channel-notification-deep-link-to-app", "power-apps-form-mode-new-edit-view"],
  relatedLinks: [
    { href: "/guides/power-fx-set-vs-updatecontext-vs-with", label: "Set vs UpdateContext vs With" },
    { href: "/guides/power-apps-form-validation", label: "Power Apps form validation" }
  ],
  sources: [
    learnDoc("power-platform/power-fx/reference/function-navigate", "Back and Navigate functions"),
    learnDoc("power-platform/power-fx/reference/function-param", "Launch and Param functions"),
    learnDoc("power-apps/maker/canvas-apps/add-screen-context-variables", "Add a screen and navigate between screens")
  ]
};

export const fxParseJsonGuide: Guide = {
  slug: "power-apps-parsejson-dynamic-values",
  title: "ParseJSON in Power Apps: read JSON text into records and tables",
  shortTitle: "ParseJSON in Power Apps",
  description: "Turn JSON text, such as a flow's response or a stored settings column, into values you can use in a canvas app. Convert Dynamic values with Text, Value and Boolean, turn arrays into tables with ForAll, or skip the conversions by passing a Type to ParseJSON.",
  eyebrow: "Power Apps how-to",
  keywords: [
    "Power Apps ParseJSON",
    "ParseJSON array to table",
    "Power Apps untyped object",
    "Power Fx Dynamic value",
    "ParseJSON Type Power Apps",
    "Power Apps JSON from flow"
  ],
  published,
  updated: published,
  quickAnswer: "ParseJSON(text) returns a Dynamic value (formerly called an untyped object). Read fields with dot notation and convert them: Text(ParseJSON(json).name), Value(ParseJSON(json).total). For an array, use ForAll(ParseJSON(json).items, { id: Value(ThisRecord.id), name: Text(ThisRecord.name) }). Or define a type with Type() in App.Formulas and pass it as ParseJSON's second argument to get a typed record or table with no conversions.",
  sections: [
    section(
      "why",
      "When you need ParseJSON",
      ul(
        "A flow returns a JSON array as text so the app can get many rows back at once.",
        "A Dataverse or SharePoint column stores settings or line items as JSON.",
        "A connector returns a dynamic value."
      ),
      p("JSON text can't be used directly. ParseJSON turns it into something formulas can read.")
    ),
    section(
      "dynamic",
      "Read fields and convert them",
      code(`// varJson = { "name": "Contoso", "total": 1250.5, "approved": true, "due": "2026-12-15" }
Text(ParseJSON(varJson).name)               // "Contoso"
Value(ParseJSON(varJson).total)             // 1250.5
Boolean(ParseJSON(varJson).approved)        // true
DateValue(ParseJSON(varJson).due)           // 15 Dec 2026
Text(ParseJSON(varJson).address.city)       // nested field`, "Dynamic values"),
      p("Every field needs a conversion function. Dates convert directly only from ISO 8601 text such as `2026-12-15`. Missing fields come back blank instead of failing.")
    ),
    section(
      "arrays",
      "Turn a JSON array into a table",
      code(`// varJson = { "items": [ { "id": 1, "name": "One" }, { "id": 2, "name": "Two" } ] }
ClearCollect(
    colItems,
    ForAll(
        ParseJSON(varJson).items,
        { id: Value(ThisRecord.id), name: Text(ThisRecord.name) }
    )
)`, "ForAll over an array"),
      p("Set the gallery's Items to `colItems`. For an array of plain values such as `[1, 2, 3]`, use `ForAll(ParseJSON(varJson).numbers, Value(ThisRecord))`.")
    ),
    section(
      "typed",
      "Skip conversions with a type",
      code(`// App.Formulas
ItemType := Type({ id: Number, name: Text, due: Date });
ItemsType := Type([ ItemType ]);

// Anywhere in the app
ClearCollect(colItems, ParseJSON(varItemsJson, ItemsType))`, "ParseJSON with Type"),
      ul(
        "Columns in the type but not in the JSON come back blank.",
        "Columns in the JSON but not in the type are ignored.",
        "Values must be convertible to the type, or ParseJSON returns an error."
      )
    ),
    section(
      "flow",
      "Get JSON back from a flow",
      ol(
        "In the flow, build the array with **Select**, then return it with **Respond to a Power App or flow** as a text output, using `string(body('Select'))`.",
        "In the app, store it: `Set(varJson, MyFlow.Run().result)`.",
        "Parse it with ForAll or a type as shown above."
      ),
      note("If ParseJSON returns an error, the text isn't valid JSON. Check for quotes that weren't escaped and for empty results, and wrap the call in IfError while testing.")
    )
  ],
  faqs: [
    {
      question: "How do I convert ParseJSON output to a table?",
      answer: "Use ForAll over the array and convert each field, such as ForAll(ParseJSON(json).items, { id: Value(ThisRecord.id), name: Text(ThisRecord.name) }). Or pass a table type defined with Type() as ParseJSON's second argument."
    },
    {
      question: "What is a Dynamic value in Power Fx?",
      answer: "It's the result of ParseJSON or of a connector that returns dynamic data. It was previously called an untyped object. You must convert its fields with functions like Text, Value or Boolean before using them."
    },
    {
      question: "Why can't I use a ParseJSON field directly in a label?",
      answer: "The field is a Dynamic value, not text. Wrap it in Text(), for example Text(ParseJSON(json).name)."
    }
  ],
  relatedTools: [],
  relatedPatterns: ["parse-json-sharepoint-power-apps-collection", "power-automate-parse-json-from-power-apps"],
  relatedLinks: [
    { href: "/guides/call-power-automate-flow-from-power-apps", label: "Call a flow from Power Apps and get values back" },
    { href: "/guides/power-fx-forall-explained", label: "ForAll explained" },
    { href: "/guides/power-automate-parse-json-guide", label: "Parse JSON in a flow" }
  ],
  sources: [
    learnDoc("power-platform/power-fx/reference/function-parsejson", "ParseJSON function"),
    learnDoc("power-platform/power-fx/untyped-object", "Dynamic values"),
    learnDoc("power-platform/power-fx/reference/function-type", "RecordOf and Type functions")
  ]
};

export const accessibilityGuide: Guide = {
  slug: "power-apps-accessible-canvas-apps",
  title: "Make an accessible canvas app: screen readers, keyboard, contrast and live regions",
  shortTitle: "Accessible canvas apps",
  description: "Build canvas apps that work with screen readers and keyboards. Name screens, set AccessibleLabel, use headings, get the reading order right, manage keyboard focus, meet contrast ratios, and announce changes with live regions.",
  eyebrow: "Power Apps how-to",
  keywords: [
    "Power Apps accessibility",
    "Power Apps screen reader",
    "Power Apps AccessibleLabel",
    "Power Apps TabIndex AcceptsFocus",
    "Power Apps live region",
    "Power Apps color contrast"
  ],
  published,
  updated: published,
  quickAnswer: "Give every screen a meaningful name, set AccessibleLabel on every button, icon and input, and set one label per screen to the Heading1 role. Screen readers read controls top to bottom, then left to right, so lay them out in that order or group them in containers. Keep text contrast at 4.5:1 or more. Use a label with Live set to Polite to announce messages like \"Item added\". Then run the Accessibility checker.",
  sections: [
    section(
      "labels",
      "Names, labels and headings",
      ul(
        "**Screen names** are read when a screen opens. Rename Screen1 to something like \"Requests list\".",
        "**AccessibleLabel** on buttons, icons, images and inputs tells screen readers what they are. An icon button with no label is read as nothing useful.",
        "Leave **AccessibleLabel** empty on decorative images, icons and shapes to hide them from screen readers.",
        "Set the main title label's **Role** to **Heading1**, exactly once per screen, and section titles to **Heading2**, so people can jump between parts of the screen."
      ),
      code(`// Delete icon in a gallery
AccessibleLabel: "Delete request " & ThisItem.Title`, "Label that includes context")
    ),
    section(
      "order",
      "Reading order and keyboard focus",
      p("Screen readers go through controls top to bottom, then left to right, by their X and Y position. The order in the tree view doesn't matter."),
      ul(
        "Group related controls in a container so they're read together, instead of row by row across the screen.",
        "Use auto-layout containers when controls show and hide, because order based on an X or Y formula is fixed when the app is saved.",
        "Classic controls use **TabIndex**: 0 to include in keyboard navigation, -1 to skip. Avoid values above 0.",
        "Modern controls use **AcceptsFocus** instead.",
        "Hidden and disabled controls are skipped automatically."
      ),
      note("If you call SetFocus as soon as a screen loads, the screen name isn't read. Make a visible title a live region instead, so the change is announced.")
    ),
    section(
      "contrast",
      "Color and contrast",
      table(
        ["Element", "Minimum contrast"],
        ["Normal text against its background", "4.5:1"],
        ["Large text", "3:1"],
        ["Icons, borders and focus borders", "3:1 against what's around them"],
        ["Disabled or decorative items", "No requirement"]
      ),
      p("Check every state: Color with Fill, HoverColor with HoverFill, and PressedColor with PressedFill. The built-in themes meet these ratios. Custom colors may not."),
      tool("power-apps-color-token-generator", "Check contrast for your brand colors before you use them.")
    ),
    section(
      "live",
      "Announce changes with live regions",
      p("A screen reader user only hears the part of the screen they're on. To tell them about a change elsewhere, like a saved record or a validation error, use a label as a live region."),
      code(`// lblStatus: Live = Live.Polite, Visible = true
Text: locStatusMessage

// After saving
UpdateContext({ locStatusMessage: "" });
UpdateContext({ locStatusMessage: "Request saved" })`, "Live region"),
      ul(
        "**Polite** waits until the screen reader finishes speaking. **Assertive** interrupts, so keep it for critical messages.",
        "Keep the live label visible and don't change its Live value. Some screen readers lose track of it.",
        "To repeat the same message, set the text to empty first, then back to the message."
      )
    ),
    section(
      "screen-reader-only",
      "Content for screen readers only",
      p("To give screen reader users extra context, such as a text summary of a chart, add a label and hide it visually: set its Size to 0, or its Width and Height to 1. It stays in the reading order."),
      p("Then open the App checker and select **Accessibility** to find missing labels, invisible focus borders and other issues.")
    )
  ],
  faqs: [
    {
      question: "How do I make a Power Apps icon readable by screen readers?",
      answer: "Set its AccessibleLabel to describe what it does, such as \"Delete request\". Leave AccessibleLabel empty only for decorative icons you want screen readers to skip."
    },
    {
      question: "How do I change the tab order in a canvas app?",
      answer: "Screen readers and the keyboard follow the controls' position, top to bottom then left to right. Group controls in containers to keep them together. Use TabIndex 0 or -1 for classic controls and AcceptsFocus for modern controls, and avoid TabIndex values above 0."
    },
    {
      question: "How do I announce a message to screen reader users?",
      answer: "Use a label as a live region: set its Live property to Polite (or Assertive for urgent messages), keep it visible, and change its text when something happens."
    },
    {
      question: "What color contrast does a canvas app need?",
      answer: "At least 4.5:1 for normal text, 3:1 for large text, and 3:1 for icons, borders and focus indicators against their surroundings."
    }
  ],
  relatedTools: ["power-apps-color-token-generator", "power-apps-naming-linter"],
  relatedPatterns: ["power-apps-accessible-status-text"],
  relatedLinks: [
    { href: "/guides/power-apps-live-monitor-app-checker", label: "Run the Accessibility checker" },
    { href: "/guides/power-apps-responsive-layout-containers", label: "Responsive layout with containers" }
  ],
  sources: [
    learnDoc("power-apps/maker/canvas-apps/controls/properties-accessibility", "Accessibility properties"),
    learnDoc("power-apps/maker/canvas-apps/accessible-apps-structure", "Organize controls in accessible canvas apps"),
    learnDoc("power-apps/maker/canvas-apps/accessible-apps-color", "Accessible colors for canvas apps"),
    learnDoc("power-apps/maker/canvas-apps/accessible-apps-live-regions", "Announce dynamic changes with live regions"),
    learnDoc("power-apps/maker/canvas-apps/accessible-apps-content-visibility", "Show or hide content from assistive technologies")
  ]
};
