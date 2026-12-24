import { canvasDoc, code, note, p, section, ul } from "../guides/types";
import { type ControlPage } from "./types";

// Checked on 2026-12-24 against Microsoft Learn's modern control pages for Number input (modern-control-number-input),
// Link (modern-control-link), Card gallery (modern-control-card-gallery, preview) and Metrics card
// (modern-control-metrics-card, preview), and the modern controls reference. Card gallery and Metrics card are preview:
// re-check them in the monthly content review.

const published = "2026-12-24";

const modern = (page: string, label: string) => canvasDoc(`controls/modern-controls/${page}`, label);
const modernOverview = modern("overview-modern-controls", "Overview of modern controls and themes in canvas apps");
const turnOn = "Turn on modern controls in **Settings** > **Updates**, then search the **Insert** pane for";

export const numberInputControl: ControlPage = {
  slug: "number-input",
  name: "Number input (modern)",
  category: "Input",
  title: "Number input modern control in Power Apps: Value, Min, Max, Step and Precision",
  description: "How the modern Number input control takes numbers with step buttons, limits them with Min and Max, rounds with Precision, shows errors with ValidationState, and when its OnChange runs.",
  keywords: ["Power Apps number input", "modern number input", "Power Apps Number input Value", "Number input Min Max Step", "DecimalPrecision Power Apps", "Power Apps numeric input"],
  published,
  updated: published,
  quickAnswer: "The modern Number input returns a number in Value, so you don't need Value() to convert text. Default sets the starting number, Min and Max set the range, Step sets how far the up and down buttons move (1 by default), and Precision sets decimal places from DecimalPrecision.'0' to '3' or Auto. OnChange runs when the user leaves the box or uses the step buttons, not on every keystroke.",
  insert: `${turnOn} **Number input**.`,
  versions: "Modern only. In classic apps, use a [Text input](/controls/text-input) with `Format` set to `TextFormat.Number` and convert with `Value()`.",
  watchOut: "There's no currency symbol. Put the symbol in a separate label next to the box, and keep the stored value a plain number.",
  properties: [
    ["`Value`", "Output. The current number."],
    ["`Default`", "The number shown when the screen loads or the control is reset."],
    ["`Min`, `Max`", "The lowest and highest numbers allowed."],
    ["`Step`", "How much the step buttons add or take away. Default 1."],
    ["`Precision`", "Decimal places: `DecimalPrecision.Auto` (default) or `DecimalPrecision.'0'` to `'3'`."],
    ["`ValidationState`", "`ValidationState.Error` shows a red border; `ValidationState.None` is the default."],
    ["`HintText`", "Placeholder text when the box is empty."],
    ["`OnChange`", "Runs when the user leaves the box or presses a step button."],
    ["`Appearance`", "FilledDarker (default), FilledLighter or Outline."]
  ],
  sections: [
    section(
      "save",
      "Save a quantity",
      code(`// numQty.Min
1

// numQty.Max
99

// btnSave.OnSelect
Patch(Orders, Defaults(Orders), {Item: txtItem.Value, Quantity: numQty.Value})`),
      p("Because `Value` is already a number, it goes straight into a number column.")
    ),
    section(
      "validate",
      "Flag a value that's out of range",
      code(`// numBudget.ValidationState
If(numBudget.Value > varBudgetLeft, ValidationState.Error, ValidationState.None)

// lblBudgetError.Visible
numBudget.ValidationState = ValidationState.Error`),
      note("A red border alone isn't enough for everyone. Show a short message too, and set AccessibleLabel so screen readers say what the box is for.")
    )
  ],
  faqs: [
    { question: "Why doesn't OnChange run while I type?", answer: "The modern Number input runs OnChange when the box loses focus or a step button is pressed, not on every keystroke." },
    { question: "How do I show a currency amount?", answer: "The control has no currency symbol. Put the symbol in a label beside it, or show the formatted amount elsewhere with Text(numAmount.Value, \"[$-en-US]$#,##0.00\")." },
    { question: "What happened to TriggerOutput?", answer: "Microsoft removed TriggerOutput from the updated Number input. FontColor and FontSize were renamed Color and Size." }
  ],
  relatedControls: ["text-input", "slider", "edit-form-display-form"],
  relatedFunctions: ["value", "patch", "if", "text"],
  relatedGuides: ["power-apps-form-validation", "power-apps-modern-controls-themes"],
  relatedErrors: [],
  relatedPatterns: [],
  relatedTools: [],
  sources: [modern("modern-control-number-input", "Number input modern control in Power Apps"), modernOverview]
};

export const linkControl: ControlPage = {
  slug: "link",
  name: "Link (modern)",
  category: "Display",
  title: "Link modern control in Power Apps: open a web address from your app",
  description: "How the modern Link control shows clickable text that opens a web address, which properties set the text, URL and style, and which kinds of address it blocks.",
  keywords: ["Power Apps link control", "modern link Power Apps", "Power Apps hyperlink", "open URL Power Apps", "Power Apps clickable link"],
  published,
  updated: published,
  quickAnswer: "Set Text to the words people see and Url to the web address. When the user selects it, the address opens. Url has to use http, https or another safe scheme: javascript: and other unsafe schemes are blocked. Type switches between LinkAppearance.Default and LinkAppearance.Subtle. In Studio, Alt+select the link to test it.",
  insert: `${turnOn} **Link**.`,
  versions: "Modern only. In classic apps, use a label or button with `Launch(\"https://...\")` in `OnSelect`.",
  watchOut: "Make the link text say where it goes, such as *Open the leave policy*, not *Click here*. Set `AccessibleLabel` if the text alone isn't clear.",
  properties: [
    ["`Text`", "The words shown."],
    ["`Url`", "The web address to open."],
    ["`Type`", "`LinkAppearance.Default` or `LinkAppearance.Subtle`. This was called Appearance before."],
    ["`Wrap`, `AutoHeight`", "Wrap long text, and grow taller to fit it."],
    ["`DisplayMode`", "Edit makes it clickable, View shows plain text."],
    ["`Size`, `Color`, `FontWeight`, `Underline`", "Text styling. Size defaults to 15."],
    ["`AccessibleLabel`", "Describes where the link goes, for screen readers."]
  ],
  sections: [
    section(
      "record",
      "Link to the record in SharePoint",
      code(`// lnkItem.Text
"Open " & ThisItem.Title & " in SharePoint"

// lnkItem.Url
"https://contoso.sharepoint.com/sites/Requests/Lists/Requests/DispForm.aspx?ID=" & ThisItem.ID`)
    ),
    section(
      "notes",
      "Good to know",
      ul(
        "Microsoft suggests a tap target of at least 32 by 32 pixels on phones.",
        "Focus is handled automatically, so the old AcceptsFocus property was removed.",
        "To open another screen in the app rather than a web page, use a button with Navigate instead."
      )
    )
  ],
  faqs: [
    { question: "Why doesn't my link open?", answer: "Check the Url starts with https:// or http://. Unsafe schemes such as javascript: are blocked. In Studio, hold Alt and select the link to test it." },
    { question: "How do I link to another screen?", answer: "The Link control opens web addresses. To go to another screen, use a button or icon with Navigate in OnSelect." }
  ],
  relatedControls: ["button", "label", "html-text"],
  relatedFunctions: ["launch-param", "encodeurl-encodehtml-plaintext", "navigate"],
  relatedGuides: ["power-apps-modern-controls-themes", "power-apps-accessible-canvas-apps"],
  relatedErrors: [],
  relatedPatterns: [],
  relatedTools: [],
  sources: [modern("modern-control-link", "Link modern control in Power Apps"), modernOverview]
};

export const cardGalleryControl: ControlPage = {
  slug: "card-gallery",
  name: "Card gallery (modern, preview)",
  category: "Data and layout",
  title: "Card gallery modern control in Power Apps (preview): cards with images, groups and selection",
  description: "How the preview Card gallery shows records as cards with a title, subtitle, description and image, groups them, lets users select one or several, and how it differs from the classic Gallery.",
  keywords: ["Power Apps card gallery", "modern card gallery", "Power Apps cards layout", "Card gallery SelectedItems", "Card gallery GroupBy", "Power Apps gallery of cards"],
  published,
  updated: published,
  quickAnswer: "Set Items to a table, then Title, Subtitle, Description and Image to formulas such as ThisItem.Title. The gallery fits as many columns as MinCardWidth allows, every card has the same CardHeight, and GroupBy adds group headings. Selected and SelectedItems give the chosen cards, and SelectMultiple allows more than one. It's in preview, and unlike the classic Gallery you can't add your own controls inside a card.",
  insert: `${turnOn} **Card gallery**.`,
  versions: "Modern, in preview. The classic [Gallery](/controls/gallery) lets you design each item with any controls; the Card gallery has a fixed card layout.",
  watchOut: "Microsoft marks it as preview and not for production apps. It also doesn't make a query delegable, so filter large sources with delegable formulas first.",
  properties: [
    ["`Items`", "The table of records."],
    ["`Title`, `Subtitle`, `Description`", "The text on each card. Defaults are `ThisItem.Title`, `ThisItem.Subtitle` and `ThisItem.Body`."],
    ["`Image`, `HeaderImage`", "The main picture and a small picture beside the title."],
    ["`GroupBy`", "A text formula that groups cards under headings."],
    ["`Selectable`, `SelectMultiple`, `ShowSelector`", "Whether cards can be selected, more than one at a time, with a visible selector."],
    ["`Default`", "The record selected at the start or after Reset."],
    ["`Selected`, `SelectedItems`", "Output. The last selected record and all selected records."],
    ["`IsLoading`", "Output. true while Items is still loading."],
    ["`MinCardWidth`, `MaxColumns`, `CardHeight`, `Gap`", "Card size, column cap and spacing. CardHeight defaults to 200."],
    ["`EmptyStateText`, `LoadingStateText`", "Messages for no results and loading."],
    ["`OnChange`, `OnSelect`", "Run when the selection changes and when a card is activated, in that order."]
  ],
  sections: [
    section(
      "projects",
      "Show projects as cards, grouped by status",
      code(`// cgProjects.Items
Sort(Filter(Projects, Owner.Email = User().Email), Title)

// cgProjects.Subtitle
ThisItem.Client

// cgProjects.Description
ThisItem.Summary

// cgProjects.GroupBy
ThisItem.Status.Value

// cgProjects.ItemAccessibleLabel
ThisItem.Title`),
      note("When you group, every group value must be non-empty text. Mixing blank values with named groups isn't valid, so give blanks a name such as Coalesce(ThisItem.Status.Value, \"No status\").")
    ),
    section(
      "limits",
      "Limits to know",
      ul(
        "No search or sort properties: shape Items with Filter, Search and Sort.",
        "Every card has the same height.",
        "Reset(cgProjects) goes back to Default. There's no DefaultSelectedItems.",
        "With ShowSelector off, Ctrl+select (Command+select on a Mac) toggles one card in multi-select."
      )
    )
  ],
  faqs: [
    { question: "Is the Card gallery ready for production?", answer: "Not yet. Microsoft marks it as preview, and preview features aren't meant for production use." },
    { question: "Can I put buttons inside a card?", answer: "No. The Card gallery has a fixed layout. Use the classic Gallery if each item needs its own controls." },
    { question: "How do I get the selected cards?", answer: "Use Selected for the last selected record and SelectedItems for all of them when SelectMultiple is on." }
  ],
  relatedControls: ["gallery", "image", "containers"],
  relatedFunctions: ["filter", "sort", "search", "reset"],
  relatedGuides: ["power-apps-nested-galleries-grouped-lists", "power-apps-delegation-warning-explained"],
  relatedErrors: [],
  relatedPatterns: [],
  relatedTools: [],
  sources: [modern("modern-control-card-gallery", "Card gallery modern control in Power Apps (preview)"), modernOverview]
};

export const metricsCardControl: ControlPage = {
  slug: "metrics-card",
  name: "Metrics card (modern, preview)",
  category: "Display",
  title: "Metrics card modern control in Power Apps (preview): KPIs with a trend badge",
  description: "How the preview Metrics card shows a headline number with a title, description and an up or down trend, which properties control the trend colour, and why you calculate the numbers yourself.",
  keywords: ["Power Apps metrics card", "Power Apps KPI card", "modern metric card", "TrendValue TrendType", "Power Apps dashboard card"],
  published,
  updated: published,
  quickAnswer: "Set Title to the label, DisplayText to the number as text, and Description to a line of context. TrendValue shows a change badge (a plus sign is added for positive numbers) and TrendType sets whether it reads as Positive, Negative or Neutral. The card only shows what you give it: count, sum and format the values with Power Fx. It's in preview.",
  insert: `${turnOn} **Metrics card**.`,
  versions: "Modern, in preview. In classic apps, build a card from a container and labels.",
  watchOut: "TrendType doesn't follow the sign of TrendValue. For a number where down is good, such as open defects, set TrendType yourself.",
  properties: [
    ["`Title`", "The heading. Blank hides it."],
    ["`DisplayText`", "The main number, as text. Blank shows a dash."],
    ["`Description`", "Supporting text. Blank hides it."],
    ["`TrendValue`", "The change shown in the badge. `Blank()` hides the badge."],
    ["`TrendText`", "Text beside the badge, such as *vs last month*. Put units such as % here."],
    ["`TrendType`", "`MetricCardTrendType.Positive` (default), `Negative` or `Neutral`."],
    ["`HighlightPosition`, `HighlightColor`", "Where the accent strip goes and its colour."],
    ["`AutoHeight`, `Overflow`", "Grow to fit, or scroll, instead of clipping."],
    ["`OnSelect`", "Runs when the card is selected, for example to open a report."]
  ],
  sections: [
    section(
      "open-requests",
      "Open requests this month",
      code(`// mcOpen.Title
"Open requests"

// mcOpen.DisplayText
Text(CountRows(Filter(Requests, Status.Value = "Open")), "#,##0")

// mcOpen.TrendValue
varOpenNow - varOpenLastMonth

// mcOpen.TrendText
"vs last month"

// mcOpen.TrendType
If(varOpenNow > varOpenLastMonth, MetricCardTrendType.Negative, MetricCardTrendType.Positive)`),
      p("More open requests is bad news, so the formula sets TrendType to Negative when the number goes up."),
      note("CountRows on a large SharePoint list isn't delegable. Work counts out in a flow or a Dataverse rollup column, or keep the filter delegable, so the card isn't wrong past the row limit.")
    ),
    section(
      "hide",
      "Hide the comparison",
      p("Set both TrendValue and TrendText to `Blank()`. Blanking only TrendValue hides the badge but leaves the text.")
    )
  ],
  faqs: [
    { question: "Does the Metrics card calculate the number?", answer: "No. It only displays the values you give it. Count, sum, compare and format them with Power Fx." },
    { question: "How do I show a percentage trend?", answer: "Put the number in TrendValue and the % sign and any words in TrendText." },
    { question: "Is the Metrics card generally available?", answer: "No. Microsoft marks it as preview." }
  ],
  relatedControls: ["label", "containers", "charts", "power-bi-tile"],
  relatedFunctions: ["countrows", "sum", "text", "if"],
  relatedGuides: ["power-apps-delegation-warning-explained", "power-bi-tile-report-canvas-app"],
  relatedErrors: ["delegation-warning-might-not-work-correctly-on-large-data-sets"],
  relatedPatterns: [],
  relatedTools: [],
  sources: [modern("modern-control-metrics-card", "Metrics card modern control in Power Apps (preview)"), modernOverview]
};

export const modernControlsTwo: ControlPage[] = [numberInputControl, linkControl, cardGalleryControl, metricsCardControl];
