import { code, learnDoc, note, ol, p, section, table, tool, ul, type Guide } from "./types";

// Checked on 2026-12-01 against the Gallery control, Show a list of items, GroupBy, geospatial overview, Interactive
// map, Address input and signals docs, the Power Fx reference (ParseJSON; Dynamic values; RecordOf and Type), and
// the Power Apps docs on accessible app structure, colors, live regions, content visibility and accessibility properties.

const published = "2026-12-01";

export const nestedGalleryGuide: Guide = {
  slug: "power-apps-nested-galleries-grouped-lists",
  title: "Nested galleries in Power Apps: show child records and grouped lists",
  shortTitle: "Nested galleries",
  description: "Put a gallery inside another gallery to show orders with their lines, or a list grouped by category. How to set the inner gallery's Items, group rows with GroupBy, size the rows, read values from the inner gallery, and keep it fast.",
  eyebrow: "Power Apps how-to",
  keywords: [
    "Power Apps nested gallery",
    "gallery inside gallery Power Apps",
    "Power Apps grouped gallery",
    "Power Apps gallery GroupBy",
    "Power Apps parent child gallery",
    "Power Apps gallery AllItems"
  ],
  published,
  updated: published,
  quickAnswer: "Select the outer gallery's first row template, then insert a second gallery into it. Set the inner gallery's Items to the child rows for the current outer row, such as Filter(OrderLines, OrderID = ThisItem.ID), or to ThisItem.Lines when the outer gallery is grouped with GroupBy. You can nest only two levels. Each inner gallery loads its own rows, so keep the outer list short.",
  sections: [
    section(
      "when",
      "When to nest a gallery",
      ul(
        "**Parent and child records**: orders and their lines, projects and their tasks.",
        "**A list grouped by a column**: requests grouped by status, with a heading for each group.",
        "**Cards with a short list inside**: a team card listing its members."
      ),
      p("If people only need the children of one selected record, a second gallery next to the first, filtered on `galOrders.Selected`, is simpler and makes far fewer data calls.")
    ),
    section(
      "build",
      "Build a parent and child gallery",
      ol(
        "Add a vertical gallery and set its **Items** to the parent table, such as `Orders`.",
        "Select the gallery's first row (the template), so the edit pencil shows in its top-left corner.",
        "Insert a second gallery. It's placed inside the template.",
        "Set the inner gallery's **Items** to the child rows for the current parent."
      ),
      code(`// Inner gallery: Items, with a SharePoint or SQL lookup column of IDs
Filter(OrderLines, OrderID = ThisItem.ID)

// Inner gallery: Items, with a Dataverse one-to-many relationship
ThisItem.'Order Lines'

// Inner gallery: Height, so it fits its rows
Self.AllItemsCount * Self.TemplateHeight`, "Inner gallery formulas"),
      p("Inside the inner gallery, `ThisItem` means the child row. To use a value from the parent row there, refer to a control in the outer template, such as `lblOrderNumber.Text`.")
    ),
    section(
      "group",
      "Show a grouped list",
      p("Group the rows in the outer gallery, then list each group's rows in the inner one."),
      code(`// Outer gallery: Items
GroupBy(Requests, Status, Rows)

// Label in the outer template: Text
ThisItem.Status & " (" & CountRows(ThisItem.Rows) & ")"

// Inner gallery: Items
SortByColumns(ThisItem.Rows, "Title")`, "Grouped list"),
      note("GroupBy isn't delegable. It groups only the rows the app has fetched, up to the data row limit. Filter the data source with a delegable condition first, so you group the rows you actually want.")
    ),
    section(
      "size",
      "Size the rows",
      ul(
        "Use a **Blank flexible height** gallery for the outer gallery when groups have different numbers of child rows. Each row grows to fit its content.",
        "Set the inner gallery's Height from its row count, as above, and turn off its scroll bar so the page scrolls as one list.",
        "Microsoft notes that if someone scrolls a flexible height gallery before all items load, the item in view can be pushed down. Use a standard gallery if that matters."
      )
    ),
    section(
      "totals",
      "Show totals for each parent",
      code(`// Label in the outer template: Text
"Items: " & CountRows(Filter(OrderLines, OrderID = ThisItem.ID)) &
" | Total: " & Text(Sum(Filter(OrderLines, OrderID = ThisItem.ID), Quantity * Price), "$#,##0.00")`, "Totals per parent row"),
      p("Calculate totals from the data, not from the inner gallery's controls. A gallery's AllItems only holds the rows that have loaded so far.")
    ),
    section(
      "performance",
      "Keep it fast",
      ul(
        "**Nesting is limited to two levels.** You can't put a gallery inside a gallery that's already inside another gallery.",
        "**Each outer row can trigger its own query** when the inner Items filters a data source. Load the child rows once into a collection, or use a Dataverse relationship, when the outer list is long.",
        "**Turn on DelayItemLoading** on the outer gallery so the screen appears before the rows load.",
        "**Check calls with Live monitor** to see how many requests the screen makes."
      )
    )
  ],
  faqs: [
    {
      question: "How do I put a gallery inside another gallery in Power Apps?",
      answer: "Select the first row template of the outer gallery, then insert a gallery. Set the inner gallery's Items to the child rows for ThisItem, such as Filter(OrderLines, OrderID = ThisItem.ID)."
    },
    {
      question: "How many levels can galleries be nested?",
      answer: "Two. You can put a gallery inside a gallery, but not inside a gallery that is itself inside another gallery."
    },
    {
      question: "How do I group a gallery by a column in Power Apps?",
      answer: "Set the outer gallery's Items to GroupBy(Source, Column, Rows), show the group name in a label, and put a nested gallery inside with Items set to ThisItem.Rows."
    }
  ],
  relatedTools: ["gallery-search-filter-builder", "power-apps-delegation-checker"],
  relatedPatterns: ["calculate-totals-gallery-collection", "power-apps-gallery-inline-edit-save"],
  relatedLinks: [
    { href: "/functions/groupby", label: "GroupBy function" },
    { href: "/guides/power-apps-live-monitor-app-checker", label: "Check calls with Live monitor" }
  ],
  sources: [
    learnDoc("power-apps/maker/canvas-apps/controls/control-gallery", "Gallery control"),
    learnDoc("power-apps/maker/canvas-apps/add-gallery", "Show a list of items in canvas apps"),
    learnDoc("power-platform/power-fx/reference/function-groupby", "GroupBy and Ungroup functions")
  ]
};

export const mapLocationGuide: Guide = {
  slug: "power-apps-map-location-address-input",
  title: "Maps and location in Power Apps: map control, address input and GPS",
  shortTitle: "Maps and location",
  description: "Show records as pins on an interactive map, let people pick an address with suggestions, read the device's GPS position with the Location signal, and know which features need your admin to turn on full geospatial support.",
  eyebrow: "Power Apps how-to",
  keywords: [
    "Power Apps map control",
    "Power Apps address input",
    "Power Apps Location.Latitude",
    "Power Apps GPS location",
    "Power Apps show pins on map",
    "Power Apps geospatial"
  ],
  published,
  updated: published,
  quickAnswer: "Insert > Media > Map adds an interactive map. Set its Items to a table with latitude and longitude columns, and set ItemsLatitudes, ItemsLongitudes and ItemsLabels to those column names in quotes. Location.Latitude and Location.Longitude give the device's position. The Address input control and pins from addresses need full geospatial support, which an admin turns on per environment in the Power Platform admin center.",
  sections: [
    section(
      "support",
      "Limited vs full support",
      table(
        ["Feature", "Limited (default)", "Full"],
        ["Map tiles", "Yes", "Yes"],
        ["Pins and shapes from latitude and longitude", "Yes", "Yes"],
        ["Pins and route waypoints from addresses", "No", "Yes"],
        ["Routes between waypoints", "No", "Yes"],
        ["Address input suggestions", "No", "Yes"]
      ),
      p("To turn on full support, an admin opens the environment in the Power Platform admin center, goes to **Settings > Product > Features**, turns on **Full** under **Map and address services**, and agrees to the terms. The controls use the Spatial Services connector, so data policies must allow it. Geospatial controls aren't available in US Government clouds.")
    ),
    section(
      "pins",
      "Show records as pins",
      code(`// Map: Items
Filter(Sites, Region = drpRegion.Selected.Value)

// Map: ItemsLabels, ItemsLatitudes, ItemsLongitudes (column names, in quotes)
"Title"
"Latitude"
"Longitude"`, "Pins from a table"),
      ul(
        "A map shows up to 5,000 pins from latitude and longitude, but only 50 from addresses, because addresses must be looked up first.",
        "Store latitude and longitude in your data where you can. When both are set, the map uses them and skips the address.",
        "Turn on **Cluster pins** to group nearby pins when people zoom out.",
        "**ItemsColors** and **ItemsIcons** set a color or icon per pin from columns in the data."
      )
    ),
    section(
      "selected",
      "React to what people select",
      table(
        ["Output", "What it gives you"],
        ["`Map1.Selected`", "The record of the selected pin"],
        ["`Map1.ClickedLocation`", "The latitude and longitude of the last place clicked"],
        ["`Map1.CenterLocation`", "The map's center point"],
        ["`Map1.GeocodedItems`", "Coordinates looked up for pins given as addresses"]
      ),
      p("For example, show a details panel with `Map1.Selected.Title`, or set **Show info cards** to *On click* to show the pin's fields in a card on the map.")
    ),
    section(
      "address",
      "Pick an address with suggestions",
      p("Insert the **Address input** control. As people type, it suggests addresses and, once they pick one, returns it as separate fields."),
      code(`// Save the chosen address
Patch(Sites, Defaults(Sites), {
    Title: txtName.Text,
    Address: AddressInput1.FreeformAddress,
    City: AddressInput1.Municipality,
    PostalCode: AddressInput1.PostalCode,
    Latitude: AddressInput1.SelectedLatitude,
    Longitude: AddressInput1.SelectedLongitude
})`, "Address input"),
      ul(
        "By default it searches around the user's location. Turn on **Search within radius** and set Latitude, Longitude and Radius in meters to narrow it.",
        "**Country set** limits suggestions to countries, such as `US,CA`.",
        "**Search result limit** sets how many suggestions show."
      )
    ),
    section(
      "gps",
      "Read the device's location",
      code(`// Where am I?
Location.Latitude
Location.Longitude

// Map: show the user's position
// Show current location = On
// CurrentLocationLatitude: Location.Latitude
// CurrentLocationLongitude: Location.Longitude

// Stamp a check-in with the position
Patch(CheckIns, Defaults(CheckIns), {
    Title: User().FullName,
    Latitude: Location.Latitude,
    Longitude: Location.Longitude
})`, "Location signal"),
      ul(
        "The first time the app reads Location, the device asks the user for permission.",
        "Location comes from GPS and other information, such as cell towers and the IP address, so accuracy varies, especially in a browser.",
        "Formulas that use Location recalculate as the device moves, which uses battery. Use `Disable(Location)` and `Enable(Location)` to stop and start updates."
      ),
      note("To just open directions in the phone's maps app, use Launch with a maps link. It needs no geospatial support.")
    )
  ],
  faqs: [
    {
      question: "Why doesn't the Address input control work in my app?",
      answer: "Address input needs full geospatial support. An admin turns it on per environment in the Power Platform admin center under Settings > Product > Features > Map and address services, and data policies must allow the Spatial Services connector."
    },
    {
      question: "How do I get the current GPS location in Power Apps?",
      answer: "Use Location.Latitude and Location.Longitude. The device asks for permission the first time. Use Disable(Location) when you don't need updates, to save battery."
    },
    {
      question: "How many pins can the Power Apps map show?",
      answer: "Up to 5,000 pins from latitude and longitude, and up to 50 from addresses. Store coordinates in your data to avoid the address limit."
    }
  ],
  relatedTools: [],
  relatedPatterns: ["power-apps-launch-email-phone-maps-links"],
  relatedLinks: [
    { href: "/guides/power-platform-environments-data-policies", label: "Environments and data policies" }
  ],
  sources: [
    learnDoc("power-apps/maker/canvas-apps/geospatial-overview", "Add geospatial controls to canvas apps"),
    learnDoc("power-apps/maker/canvas-apps/geospatial-component-map", "Interactive map control"),
    learnDoc("power-apps/maker/canvas-apps/geospatial-component-input-address", "Address input control"),
    learnDoc("power-platform/power-fx/reference/signals", "Acceleration, App, Compass, Connection and Location signals")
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
