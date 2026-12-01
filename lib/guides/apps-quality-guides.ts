import { code, learnDoc, note, ol, p, section, table, tool, ul, type Guide } from "./types";

// Checked on 2026-12-01 against the Power Apps docs: Validate, Errors, Edit form and Card control references,
// Understand canvas-app forms, Live monitor for canvas apps, Accessibility checker, modern controls and
// modern themes, the modern control references, Copilot in Power Apps overview and Build apps through conversation.

const published = "2026-12-01";

export const formValidationGuide: Guide = {
  slug: "power-apps-form-validation",
  title: "Power Apps form validation: required fields, Validate, Valid and error messages",
  shortTitle: "Power Apps form validation",
  description: "Validate a canvas app form before it saves. Use card Required and Valid, the form's Valid, Error and ErrorKind properties, the Validate and Errors functions, IsMatch for formats, and OnSuccess and OnFailure to react.",
  eyebrow: "Power Apps how-to",
  keywords: [
    "Power Apps form validation",
    "Power Apps required field",
    "Power Apps Validate function",
    "Form.Valid Power Apps",
    "Power Apps OnFailure Form.Error",
    "Power Apps disable submit until valid"
  ],
  published,
  updated: published,
  quickAnswer: "An Edit form already checks the data source's rules when SubmitForm runs: empty required cards and values outside the column's limits stop the save, set the form's Error and ErrorKind, and run OnFailure. Add your own rules with a card's Required property, the Validate function and IsMatch, and set the Save button's DisplayMode from Form.Valid so people can't submit a bad record. Show Form.Error in a label for anything the data source rejects.",
  sections: [
    section(
      "layers",
      "Three layers of validation",
      table(
        ["Layer", "What it checks", "Where you set it"],
        ["Data source rules", "Required columns, lengths, number ranges and other metadata", "In Dataverse, SharePoint or SQL. The form reads them"],
        ["Card and form properties", "Required, Valid and the card's Error message", "On each data card and the form"],
        ["Your formulas", "Formats, cross-field rules, business rules", "Validate, IsMatch and If, on the Save button or card"]
      ),
      p("Start with the data source. A rule set there protects every app and flow that writes to it, not only this form.")
    ),
    section(
      "required",
      "Required fields",
      p("Each data card has a **Required** property. It starts from the data source's metadata, and you can set it to any formula, such as `true` or a condition on another field."),
      code(`// Card for Manager: required only for purchases over 5,000
Required: Value(DataCardValue_Amount.Text) > 5000`, "Data card property"),
      ul(
        "Controls inside the card should use `Parent.Required`, for example to show an asterisk.",
        "The card's **Error** property holds the message for that field after SubmitForm runs. The error label in a generated card already shows it.",
        "A card is **Valid** when its value passes the data source's rules and its Required check. The form's **Valid** is true only when every card is valid."
      ),
      note("Modern Text input, Number input and Combobox controls have their own **Required** and **ValidationState** properties. `ValidationState.Error` only changes the styling, so you still need a rule that blocks the save.")
    ),
    section(
      "block-save",
      "Stop people from saving bad data",
      p("Disable the Save button until the form and your own rules pass. People get feedback right away, and SubmitForm only runs on data that should save."),
      code(`If(
    EditForm1.Valid &&
        IsMatch(DataCardValue_Email.Text, Match.Email) &&
        DateValue_End.SelectedDate >= DateValue_Start.SelectedDate,
    DisplayMode.Edit,
    DisplayMode.Disabled
)`, "Save button DisplayMode"),
      code(`// Shows a message under the end date only when it's wrong
If(
    DateValue_End.SelectedDate < DateValue_Start.SelectedDate,
    "End date must be on or after the start date"
)`, "Label Text for a cross-field rule"),
      p("Tell people why the button is off. A disabled button with no message reads as broken."),
      tool("power-fx-regex-tester", "Build and test a pattern for IsMatch before you add it to a form.")
    ),
    section(
      "validate",
      "Check a value against the data source with Validate",
      p("`Validate` asks the data source whether a value would be accepted, without saving it. It returns blank when the value is fine and an error message when it isn't."),
      code(`// Column check: blank, or a message such as "Values must be between 0 and 100."
Validate(Scores, Percentage, Value(txtPercent.Text))

// Whole record check
Validate(Scores, galScores.Selected, { Percentage: Value(txtPercent.Text) })`, "Validate"),
      p("It's useful when you save with Patch instead of a form, because a Patch has no form to collect card errors for you. Put the result in a label, or test `IsBlank(Validate(...))` before you call Patch.")
    ),
    section(
      "after-submit",
      "Handle the result of SubmitForm",
      table(
        ["Property", "What it gives you"],
        ["OnSuccess", "Runs after the save. Use it to Notify, Navigate or ResetForm"],
        ["OnFailure", "Runs when the save fails, including validation failures"],
        ["Error", "A readable message from the data source when the save fails"],
        ["ErrorKind", "The kind of failure, such as `ErrorKind.Conflict` or `ErrorKind.Validation`"],
        ["LastSubmit", "The saved record, including server-generated values like the ID"],
        ["Unsaved", "True while the form holds changes that haven't been saved"]
      ),
      code(`// OnSuccess
Notify("Request saved", NotificationType.Success);
Navigate(scrDetails)

// OnFailure
Notify(EditForm1.Error, NotificationType.Error)`, "Form properties"),
      p("If ErrorKind is `ErrorKind.Conflict`, someone else changed the record first. Refresh the data source, then ask the person to make the change again."),
      p("For Patch, Collect and Remove, use `Errors(DataSource)` or wrap the call in `IfError`. Errors returns a table with Record, Column, Message and an Error kind such as `ErrorKind.MissingRequired` or `ErrorKind.EditPermission`.")
    ),
    section(
      "unsaved",
      "Warn about unsaved changes",
      code(`// Cancel or Back button OnSelect
If(
    EditForm1.Unsaved,
    Set(varConfirmLeave, true),
    Back()
)`, "Cancel button"),
      p("Show a small confirmation container when `varConfirmLeave` is true, with buttons that either ResetForm and go back, or stay on the screen.")
    )
  ],
  faqs: [
    {
      question: "Why does my form save even though a field is empty?",
      answer: "The column isn't required in the data source and the card's Required property is false. Set the card's Required property to true, or make the column required in the data source so every app enforces it."
    },
    {
      question: "Does Form.Valid include my IsMatch rules?",
      answer: "No. Form.Valid combines the cards' Valid properties, which come from the data source's rules and each card's Required setting. Add your own rules next to it in the Save button's DisplayMode or in the code that calls SubmitForm."
    },
    {
      question: "How do I show the reason a save failed?",
      answer: "Put a label on the screen with its Text set to the form's Error property, or call Notify with it in OnFailure. For Patch, read the Message column of Errors for the data source, or use IfError around the Patch."
    },
    {
      question: "What does Validate return?",
      answer: "Blank when the value passes the data source's rules, or a text message describing the problem when it doesn't. It doesn't save anything."
    }
  ],
  relatedTools: ["patch-formula-builder", "power-fx-regex-tester"],
  relatedPatterns: ["validate-power-apps-form-with-ismatch", "power-apps-submit-button-disable-while-saving", "power-apps-form-mode-new-edit-view"],
  relatedLinks: [
    { href: "/guides/power-apps-patch-vs-submitform-vs-collect", label: "Patch vs SubmitForm vs Collect" },
    { href: "/errors/entry-is-required-or-has-an-invalid-value", label: "Error: entry is required or has an invalid value" }
  ],
  sources: [
    learnDoc("power-platform/power-fx/reference/function-validate", "Validate function"),
    learnDoc("power-platform/power-fx/reference/function-errors", "Errors function"),
    learnDoc("power-apps/maker/canvas-apps/controls/control-form-detail", "Edit form and Display form controls"),
    learnDoc("power-apps/maker/canvas-apps/controls/control-card", "Card control"),
    learnDoc("power-apps/maker/canvas-apps/working-with-forms", "Understand canvas-app forms")
  ]
};

export const liveMonitorGuide: Guide = {
  slug: "power-apps-live-monitor-app-checker",
  title: "Debug a canvas app with Live monitor and the Accessibility checker",
  shortTitle: "Live monitor and App checker",
  description: "Find slow formulas, failing calls and throttling in a canvas app with Live monitor, in Studio or on the published app. Then use the App checker's Accessibility option to fix labels, focus and other issues before you publish.",
  eyebrow: "Power Apps how-to",
  keywords: [
    "Power Apps Live monitor",
    "Power Apps monitor published app",
    "Power Apps App checker",
    "Power Apps accessibility checker",
    "Debug published app setting",
    "Power Apps 429 rate limit exceeded"
  ],
  published,
  updated: published,
  quickAnswer: "Open Live monitor from Advanced tools > Open live monitor in Studio, or from Apps > the dropdown next to Details > Live monitor > Play published app. It lists every event as it happens: data calls, their status, duration and response size, and the control and property that caused them. Use it to find slow or repeated calls and HTTP 429 throttling. The App checker icon in the upper right of Studio has an Accessibility option that lists errors, warnings and tips to fix.",
  sections: [
    section(
      "open",
      "Open Live monitor",
      table(
        ["Where", "Steps"],
        ["While you edit", "In Studio, select **Advanced tools** on the left pane, then **Open live monitor**. It opens in a new tab tied to your Studio session"],
        ["Published app", "In Power Apps, select **Apps**, pick the app, open the dropdown next to **Details**, select **Live monitor**, then **Play published app**"],
        ["Power Apps mobile (preview)", "Use **Copy monitor link** instead and open it on the device"]
      ),
      p("Live monitor has no effect on the app, so you can use it in production as well as test."),
      note("To see the formulas behind events in the published app, turn on **Debug published app** in **File** > **Settings**. It slows the app for everyone, so turn it off when you're done.")
    ),
    section(
      "read",
      "Read the event table",
      table(
        ["Column", "What to look for"],
        ["Category and Operation", "Network calls such as getRows or createRow, and screen loads"],
        ["Status and Result", "Failures and HTTP codes like 429 or 403"],
        ["Duration", "Slow calls. Sort by it to find the worst ones"],
        ["Control and Property", "Which formula made the call, such as a label's Text"],
        ["Response size", "Calls that pull far more data than the screen shows"]
      ),
      p("Select an event to see its request, response and formula in the details pane.")
    ),
    section(
      "patterns",
      "Common problems it reveals",
      ul(
        "**Repeated calls from one property.** A label's Text that calls `CountRows` or `LookUp` runs again whenever its inputs change. Move it to a variable or named formula.",
        "**HTTP 429, rate limit exceeded.** Too many requests in a short time. Microsoft's example traces it to CountRows on several tables running for every new row.",
        "**Big responses.** A gallery that loads whole tables when it shows ten columns. Use `ShowColumns` or narrower views.",
        "**Slow OnStart.** A long run of calls before the first screen. Move work to screen OnVisible or named formulas."
      ),
      tool("power-apps-delegation-checker", "Check a formula for delegation problems before you look for them in Live monitor.")
    ),
    section(
      "accessibility",
      "Check accessibility with the App checker",
      ol(
        "In Studio, select the **App checker** icon in the upper-right corner.",
        "Select **Accessibility**. Issues are listed by severity, then by screen.",
        "Select an issue to jump to the property it's about.",
        "Fix it, then select **Re-check**. Fixed items drop off the list."
      ),
      table(
        ["Issue", "Severity", "Fix"],
        ["Missing accessible label", "Error", "Set AccessibleLabel on interactive controls"],
        ["Focus isn't showing", "Error", "Set FocusBorderThickness above 0"],
        ["Missing captions", "Warning", "Set ClosedCaptionsURL on audio and video"],
        ["Turn off autostart", "Warning", "Set Autostart to false on media"],
        ["Revise screen name", "Tip", "Rename default screen names"],
        ["Check the order of the screen items", "Tip", "Avoid TabIndex values above 0"]
      ),
      p("The checker doesn't test color contrast. Check that separately.")
    )
  ],
  faqs: [
    {
      question: "Can I use Live monitor on an app other people are using?",
      answer: "Yes. Open it for the published app and select Play published app. Live monitor has no effect on the app. Turning on Debug published app to see formulas does slow the app for everyone, so turn it off afterward."
    },
    {
      question: "Why does Live monitor show 429 errors?",
      answer: "HTTP 429 means the service throttled the app for sending too many requests in a short time. Look for a property, often a label's Text, that sends the same kind of call many times, and cache the result instead."
    },
    {
      question: "Where is the Accessibility checker?",
      answer: "Select the App checker icon in the upper-right corner of Power Apps Studio, then select Accessibility. Select Re-check after you make changes."
    },
    {
      question: "Does the Accessibility checker test color contrast?",
      answer: "No. It finds screen reader and keyboard issues. Check color contrast separately."
    }
  ],
  relatedTools: ["power-apps-delegation-checker", "power-apps-naming-linter"],
  relatedPatterns: ["power-apps-monitor-debug-performance-trace"],
  relatedLinks: [
    { href: "/guides/speed-up-slow-power-fx-formulas", label: "Speed up slow Power Fx formulas" },
    { href: "/guides/fix-common-power-fx-formula-errors", label: "Fix common Power Fx formula errors" }
  ],
  sources: [
    learnDoc("power-apps/maker/monitor-canvasapps", "Debugging canvas apps with Live monitor"),
    learnDoc("power-apps/maker/monitor-overview", "Live monitor overview"),
    learnDoc("power-apps/maker/canvas-apps/accessibility-checker", "Review a canvas app for accessibility")
  ]
};

export const modernControlsGuide: Guide = {
  slug: "power-apps-modern-controls-themes",
  title: "Power Apps modern controls and themes: turn them on and style an app",
  shortTitle: "Modern controls and themes",
  description: "Turn on modern controls and themes in a canvas app, learn the property names that differ from classic controls, build a custom theme from a seed color, copy it to other apps as YAML, and use App.Theme in formulas.",
  eyebrow: "Power Apps how-to",
  keywords: [
    "Power Apps modern controls",
    "Power Apps modern themes",
    "Power Apps custom theme YAML",
    "App.Theme.Colors Power Apps",
    "modern controls and themes setting",
    "Fluent 2 Power Apps"
  ],
  published,
  updated: published,
  quickAnswer: "In Studio, select Settings > Updates > New and turn on Modern controls and themes. Modern Fluent 2 controls then appear in the Insert menu, and classic ones move to the Classic categories. Open the Themes pane to pick a theme or select Add a theme to build one from a seed color. Copy a theme as YAML to reuse it in other apps, and use App.Theme.Colors in formulas so classic controls follow the theme too.",
  sections: [
    section(
      "turn-on",
      "Turn on modern controls and themes",
      ol(
        "Open the app in Studio.",
        "Select **Settings** > **Updates**, then the **New** tab.",
        "Turn on **Modern controls and themes** and close Settings."
      ),
      p("The Insert menu now shows modern controls in their usual groups, with **Classic** and **Classic icons** groups for the old ones. A **Themes** item appears on the app authoring menu."),
      note("With modern themes on, you can't pick classic themes from the command bar. To keep them, turn on **Keep classic themes** under **Updates** > **Retired**.")
    ),
    section(
      "controls",
      "Modern controls and their key properties",
      table(
        ["Control", "Main property", "Worth knowing"],
        ["Text input", "Text", "Default sets the start value. TriggerOutput sets when Text updates"],
        ["Number input", "Value", "Min, Max, Step and Precision"],
        ["Combobox", "Selected or SelectedItems", "Items, ItemDisplayText, SelectMultiple"],
        ["Checkbox and Toggle", "Checked", "Label and AccessibleLabel"],
        ["Button", "OnSelect", "Text is the label"],
        ["Data Grid", "Selected or SelectedItems", "Searchable, Pagination. Replaces the modern Table control"]
      ),
      p("Others include Text, Link, Avatar, Info button, Progress bar, Spinner, Slider, Tabs, Card gallery, Metrics card and Form."),
      note("The modern Table control is deprecated. Use the Data Grid control for new apps and move existing Table controls to it before June 1, 2027. The classic Data table control isn't affected."),
      p("Text input's TriggerOutput can be `TriggerOutput.Keypress` (the default), `TriggerOutput.FocusOut` or `TriggerOutput.Delayed`. FocusOut is a good fit for a search box that queries a large table.")
    ),
    section(
      "theme",
      "Create a custom theme",
      ol(
        "Select **Themes** on the app authoring menu, then **Add a theme** > **Create custom theme**.",
        "Pick a **Primary (seed) color**. A 16-slot palette is generated from it.",
        "Name the theme and pick a **Font**.",
        "Adjust **Torsion** (tint and tone) and **Vibrancy** (how muted or bright), or override single slots.",
        "Select **Create**. The theme is applied to the app."
      ),
      p("By default the palette is tuned for accessibility. **Lock primary color** (preview) keeps your exact brand color in the primary slot instead, and turns off Torsion and Vibrancy."),
      tool("power-apps-color-token-generator", "Generate brand color tokens and check contrast before you pick a seed color.")
    ),
    section(
      "yaml",
      "Copy a theme to another app",
      p("On a theme card, select **More options** (...) > **Copy theme**. In the other app, select **Add a theme** > **Paste theme**."),
      code(`Themes:
  Contoso Blue:
    Font: "'Segoe UI', 'Open Sans', sans-serif"
    BasePaletteColor: '#2e4bf0'
    HueTorsion: -27
    Vibrancy: -52
    ColorOverrides:
      Darker10: '#1a2d8f'`, "Theme YAML"),
      p("Keep the YAML in your team's repo or wiki so every app starts from the same theme. If a theme with the same name exists, the pasted one is renamed.")
    ),
    section(
      "power-fx",
      "Use the theme in formulas",
      p("`App.Theme` is the active theme. It has a Name, a Font and a Colors record with the 16 palette slots. Point classic controls and shapes at it, and they change when the theme does."),
      code(`// Classic button
Fill: App.Theme.Colors.Primary

// Header rectangle
Fill: App.Theme.Colors.Darker20`, "Formulas"),
      p("Reference `App.Theme` rather than a theme's own name, so a theme change still flows through.")
    )
  ],
  faqs: [
    {
      question: "How do I turn on modern controls in Power Apps?",
      answer: "In Studio, select Settings, then Updates, open the New tab and turn on Modern controls and themes. The modern controls then appear in the Insert menu."
    },
    {
      question: "Is the modern Table control still supported?",
      answer: "It's deprecated and no longer being developed. Use the Data Grid control for new apps and move existing Table controls before June 1, 2027. Existing apps keep working during that time."
    },
    {
      question: "Can I share a theme between apps?",
      answer: "Yes. Copy the theme from its card's More options menu, which puts it on the clipboard as YAML, then use Add a theme and Paste theme in the other app."
    },
    {
      question: "How do I make classic controls match a modern theme?",
      answer: "Set their color properties from App.Theme.Colors, such as Fill set to App.Theme.Colors.Primary. They then follow whichever theme is active."
    }
  ],
  relatedTools: ["power-apps-color-token-generator"],
  relatedPatterns: ["canvas-app-teams-tab-context-theme"],
  relatedLinks: [
    { href: "/guides/power-apps-live-monitor-app-checker", label: "Check accessibility with the App checker" }
  ],
  sources: [
    learnDoc("power-apps/maker/canvas-apps/controls/modern-controls/overview-modern-controls", "Overview of modern controls and themes"),
    learnDoc("power-apps/maker/canvas-apps/controls/modern-controls/modern-theming", "Use modern themes in canvas apps"),
    learnDoc("power-apps/maker/canvas-apps/controls/modern-controls/modern-controls-reference", "Modern controls reference"),
    learnDoc("power-apps/maker/canvas-apps/controls/modern-controls/modern-control-text-input", "Text input modern control")
  ]
};

export const copilotAppGuide: Guide = {
  slug: "power-apps-build-app-with-copilot",
  title: "Build a Power Apps app with Copilot: describe it, review the tables, open the app",
  shortTitle: "Build an app with Copilot",
  description: "Create a canvas app from a plain-language description with Copilot in Power Apps. What you need first, how to write the prompt, how to review the tables Copilot drafts, and what to check before you share the app.",
  eyebrow: "Power Apps how-to",
  keywords: [
    "Power Apps Copilot create app",
    "build app with Copilot Power Apps",
    "Start with data Create new data",
    "Copilot in Power Apps prerequisites",
    "Power Apps Copilot prompt examples",
    "turn off Copilot Power Apps"
  ],
  published,
  updated: published,
  quickAnswer: "On the Power Apps home screen, select Start with data, then Create new data. Describe the data you want to track in the Copilot panel, such as tasks with rooms, staff and status. Copilot drafts Dataverse tables, columns, sample rows and relationships. Ask it for changes, then select Save and open app to get a working canvas app. You need a Dataverse database in the environment and the System Customizer role.",
  sections: [
    section(
      "before",
      "Before you start",
      ul(
        "The environment needs a **Dataverse database**. Copilot creates real tables.",
        "You need the **System Customizer** security role, or higher, in that environment.",
        "Copilot must be available in your region. Some regions need data movement across regions turned on by an admin.",
        "Use a dev or personal environment. Tables created here are part of the environment, so don't experiment in production."
      ),
      note("If you lack permission in the current environment, Power Apps asks you to create the app in your own environment instead.")
    ),
    section(
      "steps",
      "Create the app",
      ol(
        "Sign in to Power Apps and select **Start with data** on the home screen.",
        "Select **Create new data**. The **Create new tables** workspace opens with the Copilot panel.",
        "Describe what you want to track and select **Submit**.",
        "Review the tables, columns, sample data and relationships Copilot proposes.",
        "Ask for changes in the panel until the model is right.",
        "Select **Save and open app**. The tables are created and the app opens in Studio."
      ),
      code(`Create tables to track equipment loans, including the item, its serial number,
the borrower, the loan date, the due date and whether it was returned`, "Example prompt")
    ),
    section(
      "prompt",
      "Write a prompt that gets a good data model",
      ul(
        "Name the things you track (equipment, borrowers), not the screens you want.",
        "List the columns that matter, with types when it's not obvious: dates, money, yes or no, a choice list.",
        "Say how things relate: \"each loan has one item and one borrower\".",
        "Ask for one change at a time afterward, such as \"Add a choice column for condition with Good, Fair and Damaged\"."
      ),
      p("The panel has three starting points: **Create** to describe tables, **Import data** to start from Excel, a CSV file or a SharePoint list, and **Change** to edit what's there.")
    ),
    section(
      "review",
      "Review before you save",
      table(
        ["Check", "Why"],
        ["Table and column names", "They're hard to rename cleanly once apps and flows use them"],
        ["Column types", "A date stored as text can't be sorted or filtered by date"],
        ["Choice vs lookup", "Use a lookup when the list of values will grow or needs its own details"],
        ["Relationships", "Make sure each lookup points the right way"],
        ["Sample rows", "Fine for testing. Delete them before real use"]
      ),
      p("Use **Existing table** to reuse a table you already have instead of creating a near copy.")
    ),
    section(
      "after",
      "After the app opens",
      ul(
        "Treat it as a first draft. Rename screens and controls, and check the formulas Copilot wrote.",
        "Set up security roles so people can read and write the new tables.",
        "Move the app and tables into a solution before you take them to test or production.",
        "Check delegation on any gallery that filters or searches large tables."
      ),
      tool("power-apps-naming-linter", "Rename the generated screens and controls to a consistent convention."),
      note("Admins can turn off Copilot preview features for an environment in the Power Platform admin center under the environment's Settings > Features. Generally available Copilot features are on by default.")
    )
  ],
  faqs: [
    {
      question: "Why can't I see Create new data or the Copilot panel?",
      answer: "Your environment may not have a Dataverse database, you may lack the System Customizer role, Copilot may not be available in your region, or an admin may have turned off Copilot preview features."
    },
    {
      question: "Does Copilot create real Dataverse tables?",
      answer: "Yes. When you select Save and open app, the tables and relationships are created in the environment and the app opens for editing."
    },
    {
      question: "Can I start from Excel or SharePoint instead?",
      answer: "Yes. Use Import data in the Copilot panel to create tables from an Excel or CSV file, or from a SharePoint list."
    },
    {
      question: "Is an app built with Copilot ready to share?",
      answer: "Treat it as a starting point. Review names, column types and formulas, set up security roles, and move it into a solution before others use it."
    }
  ],
  relatedTools: ["power-apps-naming-linter", "power-apps-delegation-checker"],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/power-apps-form-validation", label: "Add validation to the generated forms" }
  ],
  sources: [
    learnDoc("power-apps/maker/canvas-apps/ai-conversations-create-app", "Build apps through conversation with Copilot"),
    learnDoc("power-apps/maker/canvas-apps/ai-overview", "Copilot in Power Apps overview")
  ]
};
