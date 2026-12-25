import { canvasDoc, code, note, p, section, ul } from "../guides/types";
import { type ControlPage } from "./types";

// Checked on 2026-12-24 against Microsoft Learn: "Interactive map control" (geospatial-component-map), "Address input
// control" (geospatial-component-input-address), the geospatial overview (admin enablement, Spatial Services connector),
// and the modern control pages for Header (modern-controls-header), Info button (modern-control-info-button), Badge
// (modern-controls-badge) and Avatar (modern-control-avatar). Microsoft marks none of these as preview on their pages,
// but modern controls change often, so re-check them in the monthly content review.

const published = "2026-12-24";

const modern = (page: string, label: string) => canvasDoc(`controls/modern-controls/${page}`, label);
const geoOverview = canvasDoc("geospatial-overview", "Overview of geospatial features in canvas apps");
const mapDoc = canvasDoc("geospatial-component-map", "Interactive map control in Power Apps");
const addressDoc = canvasDoc("geospatial-component-input-address", "Address input control in Power Apps");
const modernOverview = modern("overview-modern-controls", "Overview of modern controls and themes in canvas apps");

const geoSetup = "An admin has to turn on full map services first: in the Power Platform admin center, open the environment, go to **Settings** > **Product** > **Features**, turn on **Full** under *Map and address services*, accept the terms and save. Data policies must also allow the Spatial Services connector.";

export const mapControl: ControlPage = {
  slug: "map",
  name: "Interactive map",
  category: "Media and devices",
  title: "Interactive map control in Power Apps: pins, routes and shapes",
  description: "How the Power Apps interactive map shows pins from latitude and longitude or addresses, clusters them, draws routes and shapes, and tells you which pin the user selected, plus the admin setting it needs.",
  keywords: ["Power Apps map control", "Power Apps interactive map", "map pins Power Apps", "ItemsLatitudes ItemsLongitudes", "Power Apps map route", "Power Apps geospatial"],
  published,
  updated: published,
  quickAnswer: "Set Items to a table, then point ItemsLatitudes and ItemsLongitudes (or ItemsAddresses) at its columns and ItemsLabels at the label column. The map shows up to 5,000 pins from coordinates or 50 from addresses. Selected gives the pin the user picked. An admin must turn on full map services for the environment, and data policies must allow the Spatial Services connector.",
  insert: "On the **Insert** pane, search for **Map**.",
  versions: "There's one interactive map control. It's separate from the classic **Address input** control, which often sits beside it.",
  watchOut: "Addresses are slow and limited to 50 pins. Store latitude and longitude in your data and use those columns for anything bigger.",
  properties: [
    ["`Items`", "The table of locations to pin."],
    ["`ItemsLabels`", "The column with each pin's label."],
    ["`ItemsLatitudes`, `ItemsLongitudes`", "The columns with each pin's coordinates."],
    ["`ItemsAddresses`", "The column with addresses, when you have no coordinates."],
    ["`ItemsColors`, `ItemsIcons`", "Columns that set each pin's colour and icon."],
    ["`Clustering`", "Groups nearby pins into one bubble."],
    ["`DefaultLatitude`, `DefaultLongitude`, `DefaultZoomLevel`", "Where the map starts. Zoom runs from 0 to 22."],
    ["`CurrentLocation`", "Shows the device's location on the map."],
    ["`InfoCards`", "Shows a card for a pin on click or on hover."],
    ["`UseRouting`", "Turns on directions between waypoints."],
    ["`ShowShapes`, `ShapeDrawing`", "Shows GeoJSON shapes and lets users draw their own."],
    ["`Selected`, `SelectedItems`", "Output. The pin or pins the user selected."],
    ["`CenterLocation`, `ClickedLocation`", "Output. The map's centre and the last point clicked."]
  ],
  sections: [
    section(
      "setup",
      "Before you start",
      p(geoSetup),
      note("Microsoft says the map runs with limited support until full map services are on, and geospatial features aren't available in Power Apps US Government.")
    ),
    section(
      "pins",
      "Pin a list of sites",
      code(`// mapSites.Items
Sites

// mapSites.ItemsLabels
"Title"

// mapSites.ItemsLatitudes
"Latitude"

// mapSites.ItemsLongitudes
"Longitude"`),
      p("The Items properties name columns of the table, so they're written as text. Turn on `Clustering` when pins overlap at low zoom.")
    ),
    section(
      "selected",
      "React to the pin the user picks",
      code(`// lblSite.Text
mapSites.Selected.Title

// mapSites.OnSelect
Navigate(scrSiteDetails, ScreenTransition.None, {site: mapSites.Selected})`),
      p("`Selected` returns the whole row behind the pin, so you can show any of its columns or pass it to another screen.")
    ),
    section(
      "limits",
      "Limits to know",
      ul(
        "Up to 5,000 pins from latitude and longitude.",
        "Up to 50 pins from addresses.",
        "Up to 500 shapes.",
        "The map needs an internet connection."
      )
    )
  ],
  faqs: [
    { question: "Why does my Power Apps map show only some pins?", answer: "If the pins come from addresses, the map shows at most 50. Use latitude and longitude columns instead, which allow up to 5,000 pins." },
    { question: "Why is the map control limited or missing features?", answer: "An admin has to turn on full map and address services for the environment in the Power Platform admin center, and data policies must allow the Spatial Services connector." },
    { question: "How do I know which pin was selected?", answer: "Use the map's Selected property. It returns the row behind the pin, for example mapSites.Selected.Title." }
  ],
  relatedControls: ["address-input", "gallery", "camera"],
  relatedFunctions: ["signals", "navigate", "filter"],
  relatedGuides: ["power-apps-map-location-address-input"],
  relatedErrors: [],
  relatedPatterns: [],
  relatedTools: [],
  sources: [mapDoc, geoOverview]
};

export const addressInputControl: ControlPage = {
  slug: "address-input",
  name: "Address input",
  category: "Input",
  title: "Address input control in Power Apps: address suggestions and coordinates",
  description: "How the Power Apps Address input control suggests real addresses as people type, limits results by country or radius, and gives you the street, city, postal code and coordinates of the one they pick.",
  keywords: ["Power Apps address input", "address autocomplete Power Apps", "SelectedLatitude SelectedLongitude", "Power Apps address suggestions", "CountrySet Power Apps", "OnAddressSelect"],
  published,
  updated: published,
  quickAnswer: "The Address input suggests addresses once the user types at least three characters, including one number. When they pick one, OnAddressSelect runs and output properties such as FreeformAddress, StreetNumber, StreetName, Municipality, PostalCode, Country, SelectedLatitude and SelectedLongitude hold the parts. Limit suggestions with CountrySet or with SearchWithinRadius plus Latitude, Longitude and Radius. It needs full map services turned on by an admin.",
  insert: "On the **Insert** pane, search for **Address input**.",
  versions: "There's one Address input control. Pair it with the **Interactive map** to show the chosen address as a pin.",
  watchOut: "Suggestions only start after three characters that include a number. A user who types just a street name sees nothing.",
  properties: [
    ["`Default`, `HintText`", "The starting text and the hint shown when empty."],
    ["`SearchResultLimit`", "How many suggestions to show."],
    ["`CountrySet`", "Comma-separated ISO country codes to search, such as `\"US,CA,MX\"`."],
    ["`SearchWithinRadius`", "Turns on searching near a point. Needed for `Latitude`, `Longitude` and `Radius` (in metres)."],
    ["`OnAddressSelect`", "Runs when the user picks a suggested address."],
    ["`UserInput`", "Output. What the user has typed."],
    ["`FreeformAddress`", "Output. The full address as one line."],
    ["`StreetNumber`, `StreetName`, `Municipality`, `PostalCode`", "Output. The parts of the chosen address."],
    ["`CountrySubdivision`, `Country`, `CountryCode`", "Output. State or region, country name and code."],
    ["`SelectedLatitude`, `SelectedLongitude`", "Output. The chosen address's coordinates."]
  ],
  sections: [
    section("setup", "Before you start", p(geoSetup)),
    section(
      "save",
      "Save the address and its coordinates",
      code(`// btnSave.OnSelect
Patch(
    Sites,
    Defaults(Sites),
    {
        Title: txtName.Value,
        Address: addrSite.FreeformAddress,
        City: addrSite.Municipality,
        PostalCode: addrSite.PostalCode,
        Latitude: addrSite.SelectedLatitude,
        Longitude: addrSite.SelectedLongitude
    }
)`),
      p("Saving the coordinates now means a map can pin the site later from latitude and longitude, which is faster and allows far more pins than geocoding addresses.")
    ),
    section(
      "near",
      "Suggest addresses near the user",
      code(`// addrSite.SearchWithinRadius
true

// addrSite.Latitude
Location.Latitude

// addrSite.Longitude
Location.Longitude

// addrSite.Radius
20000`),
      note("Radius is in metres, so 20000 is 20 km. Reading Location asks the user for permission on their device.")
    )
  ],
  faqs: [
    { question: "Why doesn't the Address input show suggestions?", answer: "It needs at least three characters including one number, and an admin must turn on full map and address services for the environment." },
    { question: "How do I limit addresses to one country?", answer: "Set CountrySet to ISO 3166 alpha-2 codes, such as \"GB\" or \"US,CA\"." }
  ],
  relatedControls: ["map", "text-input", "edit-form-display-form"],
  relatedFunctions: ["patch", "signals"],
  relatedGuides: ["power-apps-map-location-address-input"],
  relatedErrors: [],
  relatedPatterns: [],
  relatedTools: [],
  sources: [addressDoc, geoOverview]
};

export const headerControl: ControlPage = {
  slug: "header",
  name: "Header (modern)",
  category: "Display",
  title: "Header modern control in Power Apps: title, logo and user picture",
  description: "How the modern Header control shows a screen title, your logo and the signed-in user's picture across the top of a canvas app screen, which properties it has, and what it can't do yet.",
  keywords: ["Power Apps header control", "modern header Power Apps", "Power Apps app header logo", "IsProfilePictureVisible", "OnSelectLogo", "Power Apps title bar"],
  published,
  updated: published,
  quickAnswer: "The modern Header puts a title, a logo and the current user's picture across the top of a screen. Title defaults to the screen's name, Logo sets the image, and IsTitleVisible, IsLogoVisible and IsProfilePictureVisible turn each part on or off. OnSelectLogo runs when the logo is selected, which is handy for going home. It doesn't copy itself to other screens, so add it to each one.",
  insert: "Turn on modern controls in **Settings** > **Updates**, then search the **Insert** pane for **Header**.",
  versions: "Modern only. In classic apps, build a header from a container, an image and a label, or put one in a component library.",
  watchOut: "The header isn't shared between screens. Add it to every screen, or wrap it in a component so you change it in one place.",
  properties: [
    ["`Title`, `IsTitleVisible`", "The title text (the screen name by default) and whether it shows."],
    ["`Logo`, `IsLogoVisible`", "The logo image and whether it shows."],
    ["`LogoMaxHeight`, `LogoToolTip`", "The logo's largest height and its tooltip."],
    ["`IsProfilePictureVisible`", "Shows the signed-in user's picture."],
    ["`OnSelectLogo`", "Runs when the user selects the logo."],
    ["`Style`, `BasePaletteColor`", "The colour variant, taken from the app theme."],
    ["`Font`, `TitleFontSize`, `FontColor`", "The title's font, size and colour."]
  ],
  sections: [
    section(
      "home",
      "Make the logo go home",
      code(`// hdrMain.OnSelectLogo
Navigate(scrHome, ScreenTransition.None)

// hdrMain.Title
"Site inspections"`)
    ),
    section(
      "limits",
      "What it doesn't do yet",
      ul(
        "Microsoft lists customizing colours and app navigation as unsupported, and says that list will change.",
        "It doesn't replicate across screens."
      ),
      p("For navigation menus, add buttons or a tab list below the header, or build your own header in a [component library](/guides/power-apps-component-libraries).")
    )
  ],
  faqs: [
    { question: "Does the Header control show the user's photo automatically?", answer: "Yes. With IsProfilePictureVisible on, it shows the signed-in user's picture." },
    { question: "How do I use the same header on every screen?", answer: "The Header doesn't replicate across screens, so either add it to each screen or put your header inside a component and reuse that." }
  ],
  relatedControls: ["containers", "image", "tab-list", "avatar-badge"],
  relatedFunctions: ["navigate", "user"],
  relatedGuides: ["power-apps-modern-controls-themes", "power-apps-component-libraries", "power-apps-responsive-layout-containers"],
  relatedErrors: [],
  relatedPatterns: [],
  relatedTools: [],
  sources: [modern("modern-controls-header", "Header modern control in Power Apps"), modernOverview]
};

export const infoButtonControl: ControlPage = {
  slug: "info-button",
  name: "Info button (modern)",
  category: "Display",
  title: "Info button modern control in Power Apps: help text in a flyout",
  description: "How the modern Info button shows a small information icon that opens a flyout with help text, which properties set the text and colour, and when it won't open.",
  keywords: ["Power Apps info button", "modern info button", "Power Apps help icon tooltip", "Power Apps flyout help text", "ModernInformationButton"],
  published,
  updated: published,
  quickAnswer: "The Info button is a small information icon. When the user selects it, a flyout opens showing the text in Content. Use it beside a field to explain what to enter without cluttering the screen. IconColor sets the icon's colour, and OnSelect can run extra actions. With DisplayMode set to View, the flyout can't open.",
  insert: "Turn on modern controls in **Settings** > **Updates**, then search the **Insert** pane for **Info button**.",
  versions: "Modern only. In classic apps, an icon with a Tooltip or a toggled label does the same job.",
  watchOut: "Set `AccessibleLabel`, such as *About the cost centre field*, so screen reader users know what the icon explains.",
  properties: [
    ["`Content`", "The help text shown in the flyout."],
    ["`IconColor`", "The colour of the icon."],
    ["`OnSelect`", "Extra actions to run when it's selected."],
    ["`DisplayMode`", "Edit, View or Disabled. In View the flyout can't open."],
    ["`Width`, `Height`", "Both default to 32."],
    ["`Size`, `Color`, `FontWeight`", "The flyout text's size, colour and weight."],
    ["`AccessibleLabel`", "What screen readers announce."]
  ],
  sections: [
    section(
      "field",
      "Explain a field",
      code(`// infCostCentre.Content
"Your cost centre is the 6-digit code on your payslip. Ask your manager if you're not sure."

// infCostCentre.AccessibleLabel
"About the cost centre field"`),
      p("Place it just to the right of the field's label. Keep the text to a sentence or two: longer help belongs on its own screen.")
    )
  ],
  faqs: [
    { question: "Why won't my Info button open?", answer: "If DisplayMode is View or Disabled, the flyout can't open. Set it to Edit." },
    { question: "Were the font properties renamed?", answer: "Yes. Microsoft renamed FontColor to Color, FontSize to Size, and FontItalic, FontUnderline and FontStrikethrough to Italic, Underline and Strikethrough." }
  ],
  relatedControls: ["label", "text-input", "icons-shapes"],
  relatedFunctions: ["notify"],
  relatedGuides: ["power-apps-form-validation", "power-apps-accessible-canvas-apps", "power-apps-modern-controls-themes"],
  relatedErrors: [],
  relatedPatterns: [],
  relatedTools: [],
  sources: [modern("modern-control-info-button", "Info button modern control in Power Apps"), modernOverview]
};

export const avatarBadgeControl: ControlPage = {
  slug: "avatar-badge",
  name: "Avatar and Badge (modern)",
  category: "Display",
  title: "Avatar and Badge modern controls in Power Apps: people, status and counts",
  description: "How the modern Avatar shows a person's picture or initials with a presence badge, and how the modern Badge shows a status or count with intent colours, with their properties and common formulas.",
  keywords: ["Power Apps avatar control", "Power Apps badge control", "modern avatar Power Apps", "modern badge Power Apps", "PresenceBadge", "BadgeIntent"],
  published,
  updated: published,
  quickAnswer: "Avatar shows a person: Name (the current user's full name by default) drives the initials, Image shows their photo, and Badge adds a presence dot such as PresenceBadge.Available. Badge shows a short status or count: Content sets the text, Intent picks the colour meaning (Positive, Caution, Critical and so on), and Appearance and Shape set the look. Neither fetches data on its own, so set them with formulas.",
  insert: "Turn on modern controls in **Settings** > **Updates**, then search the **Insert** pane for **Avatar** or **Badge**.",
  versions: "Modern only. Badge's old `ThemeColor` property is now `Intent`; for example Success became Positive and Danger became Critical.",
  watchOut: "Badge doesn't shorten big numbers. Write the cap yourself, such as `If(n > 99, \"99+\", Text(n))`.",
  properties: [
    ["`Name` (Avatar)", "The person's name. Defaults to `User().FullName` and drives the initials."],
    ["`Image` (Avatar)", "Their picture. Defaults to `User().Image`."],
    ["`Badge` (Avatar)", "A presence badge such as `PresenceBadge.Available`, `Busy`, `Away` or `OutOfOffice`. Blank shows none."],
    ["`Shape` (Avatar)", "`AvatarShape.Circular` or `AvatarShape.Square`."],
    ["`Content` (Badge)", "The text or number shown."],
    ["`Icon`, `IconPosition` (Badge)", "An optional Fluent icon, before or after the text."],
    ["`Intent` (Badge)", "The colour meaning: Neutral, Highlight, Informative, Positive, Attention, Caution, Urgent or Critical."],
    ["`Appearance` (Badge)", "Filled, Ghost, Outline or Tint."],
    ["`OnSelect`", "Makes either control act like a button. Blank keeps it display-only."]
  ],
  sections: [
    section(
      "person",
      "Show the person a row is assigned to",
      code(`// avAssignee.Name (inside a gallery)
ThisItem.'Assigned To'.DisplayName

// avAssignee.Image
Office365Users.UserPhotoV2(ThisItem.'Assigned To'.Email)`),
      note("Calling Office365Users.UserPhotoV2 for every row of a long gallery is slow. For big lists, let the Avatar show initials instead.")
    ),
    section(
      "status",
      "Colour a status badge",
      code(`// bdgStatus.Content
ThisItem.Status.Value

// bdgStatus.Intent
Switch(
    ThisItem.Status.Value,
    "Approved", BadgeIntent.Positive,
    "Rejected", BadgeIntent.Critical,
    "Waiting", BadgeIntent.Caution,
    BadgeIntent.Neutral
)`)
    ),
    section(
      "count",
      "Show a count",
      code(`// bdgOpen.Content
With({n: CountRows(Filter(Requests, Status.Value = "Open"))}, If(n > 99, "99+", Text(n)))`),
      p("If the badge shows only an icon, set `AccessibleLabel` yourself. Studio doesn't ask for it.")
    )
  ],
  faqs: [
    { question: "Does the Avatar show the user's presence automatically?", answer: "No. Set the Badge property yourself, for example from a presence lookup, using values such as PresenceBadge.Available or PresenceBadge.Busy." },
    { question: "What happened to the Badge ThemeColor property?", answer: "It was renamed Intent. Microsoft maps Brand to Highlight, Danger to Critical, Important to Attention, Severe to Urgent, Subtle to Neutral, Success to Positive and Warning to Caution." }
  ],
  relatedControls: ["persona", "gallery", "label", "header"],
  relatedFunctions: ["user", "switch", "countrows", "with"],
  relatedGuides: ["office-365-users-search-people-power-apps-power-automate", "power-apps-modern-controls-themes"],
  relatedErrors: [],
  relatedPatterns: [],
  relatedTools: [],
  sources: [modern("modern-control-avatar", "Avatar modern control in Power Apps"), modern("modern-controls-badge", "Badge modern control in Power Apps"), modernOverview]
};

export const mapModernControls: ControlPage[] = [mapControl, addressInputControl, headerControl, infoButtonControl, avatarBadgeControl];
