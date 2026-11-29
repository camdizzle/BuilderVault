import { automateDoc, canvasDoc, code, note, ol, p, section, table, tool, ul, type Guide } from "./types";

// Checked on 2026-11-29 against Microsoft's "Component library" and "Component library ALM" articles,
// "Canvas components" known limitations, the Logic Apps "Run loops" article (Until loop behaviour, which
// Power Automate's Do until shares), Power Automate's limits, and the Barcode reader control reference.

const published = "2026-11-29";

export const componentLibrariesGuide: Guide = {
  slug: "power-apps-component-libraries",
  title: "Component libraries in Power Apps: build, share and update reusable components",
  shortTitle: "Component libraries",
  description: "How to build a canvas component library, publish it, add its components to apps, push updates to those apps, share it with other makers, and move it between environments in a solution, plus the limits that catch people out.",
  eyebrow: "Power Apps how-to",
  keywords: [
    "Power Apps component library",
    "canvas component library",
    "Power Apps reusable components",
    "update component library Power Apps",
    "component library solution ALM",
    "Get more components Power Apps"
  ],
  published,
  updated: published,
  quickAnswer: "Create the library from Component libraries in Power Apps, build the components there, then save and publish it. In an app, select Insert, then Get more components, and pick the components you want. When you publish a new version of the library, makers see an update notice the next time they edit their apps, and they choose Update. In a solution, move the library together with the apps that use it.",
  sections: [
    section(
      "what",
      "What a component library is for",
      p("A component library is a special canvas app that holds component definitions instead of screens to use. Apps in the same environment import components from it, keep a link back to it, and are told when a newer version is published. It's Microsoft's recommended way to reuse components across apps."),
      table(
        ["Option", "Reused across apps", "Gets updates"],
        ["A component inside one app", "No", "Not applicable"],
        ["A component library", "Yes, in the same environment", "Yes, when the maker accepts the update"],
        ["A code component (Power Apps component framework)", "Yes", "Yes, by importing a new version. Not allowed inside a component library"]
      ),
      p("Good candidates are headers, menus, buttons with your styling, and small input groups that every app needs.")
    ),
    section(
      "create",
      "Step 1: create the library and build components",
      ol(
        "In Power Apps, select **Component libraries**, then **New component library**. If it isn't in the left pane, select **More**, **Discover all**, and find it under **App enhancements**.",
        "Name the library, such as Menu components.",
        "Build each component on the **Components** tab. Add custom input properties for what the app passes in, and output properties for what the component sends back.",
        "Test the components on the library's screens. Those screens are only for testing and aren't shared with apps.",
        "Save. Use **Save with version notes** so makers can see what changed."
      ),
      code(`// Inside a component: use Set, not UpdateContext
Set(varOpen, !varOpen)

// Output property MenuSelected.Value, read by the app
galMenu.Selected.Title

// In the app
cmpMenu.MenuSelected`, "Component variables and outputs"),
      note("A component can't hold a data source or controls bound to one, such as a form or a data table. Pass the data in through an input property instead.")
    ),
    section(
      "publish",
      "Step 2: publish",
      p("Select **Publish** in the library. Only published versions reach apps, and it can take up to 5 minutes after publishing before apps see the new version."),
      p("Each component has an **Allow customization** setting, on by default. If it's on, makers can choose **Edit component** in their app, which makes a local copy and cuts the link to the library. Turn it off for components that must stay standard.")
    ),
    section(
      "use",
      "Step 3: add components to an app",
      ol(
        "Open the app in Power Apps Studio and select **Insert**.",
        "Select **Get more components**. The libraries in the current environment are listed.",
        "Pick single components or **Select all**, then import.",
        "Add them from **Library components** in the Insert pane."
      ),
      p("If a library isn't listed, it hasn't been shared with you. Sharing works like sharing a canvas app, and anyone you share it with can also edit it.")
    ),
    section(
      "update",
      "Step 4: get updates into apps",
      ul(
        "When a maker edits an app that uses an older version, a notice appears. **Review** shows the version notes, and **Update** brings in the new version.",
        "Makers can also check on demand with the **Check for updates** icon in the Insert pane.",
        "Apps don't change until a maker accepts the update and republishes the app. Nothing changes in running apps on its own.",
        "A component a maker copied locally with Edit component no longer gets updates."
      )
    ),
    section(
      "alm",
      "Move it between environments",
      ul(
        "An app that uses a library component depends on the library. Put the library in the same solution as the apps, or import a solution with the library first.",
        "If you import the app without the library, the import fails with missing dependencies.",
        "Export always takes the library's latest version, so update the apps to that version before you export.",
        "Turn off the **Allow customizations** managed property to stop the library being edited in the target environment.",
        "Sharing a library that's in a solution with a security group can't be done from the sharing screen. Microsoft says to use the Set-AdminPowerAppRoleAssignment cmdlet with CanEdit."
      ),
      tool("solution-layering-checklist-generator", "Make a checklist for moving the library and its apps through your environments.")
    ),
    section(
      "limits",
      "Limits to plan for",
      table(
        ["Limit", "What to do"],
        ["Keep a library to about 20 components for good performance", "Split by purpose, such as navigation and inputs"],
        ["Flows can't be added to components in a library", "Run the flow from the app, triggered by an output property"],
        ["A component can't go inside a gallery or a form", "Place it on the screen or in a container"],
        ["Code components aren't supported in a library", "Import them into the app directly"],
        ["You can't import components from a downloaded library file", "Import the library through a solution instead"],
        ["A library used by an app can't be deleted", "Remove its components from the apps first"]
      )
    )
  ],
  faqs: [
    {
      question: "How do I update a component library in my app?",
      answer: "Publish the new library version, then edit the app. Select Review on the update notice, or Check for updates in the Insert pane, then Update. Save and publish the app."
    },
    {
      question: "Why don't I see my component library under Get more components?",
      answer: "It must be in the same environment and shared with you, and it must have been published. Wait a few minutes after publishing."
    },
    {
      question: "Can I use a flow in a component library?",
      answer: "No. Adding and running Power Automate flows in component libraries isn't supported. Run the flow from the app instead."
    }
  ],
  relatedTools: ["power-apps-naming-linter", "power-apps-color-token-generator", "solution-layering-checklist-generator"],
  relatedPatterns: ["power-apps-componentized-header-pattern"],
  relatedLinks: [
    { href: "/guides/power-platform-managed-vs-unmanaged-solutions", label: "Managed vs unmanaged solutions" },
    { href: "/errors/import-failed-due-to-missing-dependencies", label: "Import failed due to missing dependencies" }
  ],
  sources: [
    canvasDoc("component-library", "Component library"),
    canvasDoc("component-library-alm", "Component library ALM"),
    canvasDoc("create-component", "Canvas components")
  ]
};

export const doUntilGuide: Guide = {
  slug: "power-automate-do-until-loop",
  title: "Do until in Power Automate: loops that repeat until a condition is met",
  shortTitle: "Do until loops",
  description: "How the Do until loop works in Power Automate: when it checks the condition, its Count and Timeout limits, why it can end as Succeeded without meeting the condition, and how to build polling, retry and paging loops with it.",
  eyebrow: "Power Automate how-to",
  keywords: [
    "Power Automate Do until",
    "Do until loop limit",
    "Do until timeout PT1H",
    "Power Automate polling loop",
    "Power Automate retry loop",
    "Do until vs Apply to each"
  ],
  published,
  updated: published,
  quickAnswer: "Do until runs the actions inside it, then checks its condition, and repeats until the condition is true. It also stops at its Count limit, 60 by default, or its Timeout, one hour by default, whichever comes first, and it can still show Succeeded when that happens. Change both under Change limits. Put a Delay inside polling loops, and check the condition again after the loop.",
  sections: [
    section(
      "how",
      "How it runs",
      ul(
        "The actions inside run first, then the condition is checked. The loop always runs at least once.",
        "It stops when the condition is true, when it reaches its **Count**, or when it reaches its **Timeout**.",
        "Timeout is checked before each run. An iteration that is already running isn't stopped, but the next one doesn't start.",
        "The loop is marked **Succeeded** if the actions in its last iteration succeeded, even if it stopped because of a limit. If an action fails in the last iteration, the loop is marked **Failed**.",
        "A failed action in an earlier iteration doesn't fail the loop. The next iteration runs."
      ),
      p("Use Apply to each when you have a list to work through. Use Do until when you don't know how many times something needs to run, such as waiting for a status to change.")
    ),
    section(
      "limits",
      "Count and Timeout",
      table(
        ["Setting", "Default", "Notes"],
        ["Count", "60", "Up to 5,000"],
        ["Timeout", "PT1H, one hour", "ISO 8601 duration, such as PT30M or P1D. A flow run can last 30 days in total"]
      ),
      p("Both are under **Change limits** on the action. Set them for the worst case you expect, plus some room, so the loop never ends early without you knowing."),
      code(`PT10M   10 minutes
PT1H    one hour (default)
PT12H   12 hours
P1D     one day`, "Timeout values")
    ),
    section(
      "condition",
      "Write the condition",
      p("Most loops set a variable inside the loop and check it in the condition. Initialize the variable before the loop, because Initialize variable can't go inside a loop."),
      code(`// Before the loop
Initialize variable  varDone  Boolean  false

// Do until condition, in the expression editor
@equals(variables('varDone'), true)

// After the loop: did it really finish?
Condition: variables('varDone') is equal to true`, "A done flag")
    ),
    section(
      "poll",
      "Pattern: wait for something to finish",
      ol(
        "Start the job, such as a request to an API that returns a job ID.",
        "Add Do until with the condition that the status is Complete or Failed.",
        "Inside it: **Delay** for a minute, get the status, and set a variable to it.",
        "Set Count and Timeout so that Count times the delay is a little more than the longest the job takes.",
        "After the loop, branch on the status, and handle the case where the loop ran out."
      ),
      note("Without a Delay, the loop uses up its 60 iterations in seconds and can hit the service's request limits. The Delay sets how often you check."),
      p("The [polling loop pattern](/patterns/do-until-polling-loop-timeout-power-automate) has the full build.")
    ),
    section(
      "retry",
      "Pattern: retry until an action succeeds",
      p("For a file that's locked or a record someone else is editing, put the action in Do until. Set **Run after** on the next step so it runs whether the action succeeded or failed, set the flag only on success, and wait before the next try."),
      code(`Do until  @equals(variables('varDone'), true)   Count 10
    Update file properties
    Set variable varDone = true          (runs after: is successful)
    Delay 2 minutes                      (runs after: has failed)`, "Retry with a limit"),
      p("The built-in retry policy on the action itself is simpler for short network failures. Use a loop when the wait is longer or the action needs to change between tries. See [The file is locked for shared use](/errors/file-is-locked-for-shared-use-power-automate).")
    ),
    section(
      "page",
      "Pattern: page through an API",
      p("When an API returns a link to the next page, loop until there's no link left. Append each page's items to an array variable, and set the next link variable from the response."),
      code(`Do until  @empty(variables('varNextLink'))
    HTTP GET  @{variables('varNextLink')}
    Append to array variable  varItems  body('HTTP')?['value']
    Set variable  varNextLink  @{coalesce(body('HTTP')?['@odata.nextLink'], '')}`, "Follow next links"),
      p("Initialize varNextLink with the first page's URL. The [paging pattern](/patterns/paginate-api-next-link-do-until-power-automate) has the details."),
      tool("power-automate-expression-builder", "Build the condition and the expressions inside the loop.")
    ),
    section(
      "debug",
      "Read the run history",
      ul(
        "While the loop is still running, you can't open its iterations. They appear once it finishes.",
        "For long loops, log progress inside the loop, such as a row in a list or a Teams message, so you can see where it is.",
        "After it finishes, select the loop and use the arrows to step through each iteration."
      )
    )
  ],
  faqs: [
    {
      question: "Why does my Do until loop stop after 60 runs?",
      answer: "The default Count is 60. Open Change limits on the loop and raise it, up to 5,000. Check the Timeout too, which is one hour by default."
    },
    {
      question: "Why did my Do until loop succeed when the condition wasn't met?",
      answer: "Reaching the Count or Timeout ends the loop, and it shows Succeeded if the last iteration's actions succeeded. Check the condition again after the loop and handle the case where it's still false."
    },
    {
      question: "Does Do until check the condition before or after the first run?",
      answer: "After. The actions run first, so the loop always runs at least once."
    }
  ],
  relatedTools: ["power-automate-expression-builder", "error-handling-standards"],
  relatedPatterns: ["do-until-polling-loop-timeout-power-automate", "paginate-api-next-link-do-until-power-automate"],
  relatedLinks: [{ href: "/guides/power-automate-limits", label: "Power Automate limits" }],
  sources: [
    automateDoc("limits-and-config", "Limits of automated, scheduled, and instant flows"),
    { href: "https://learn.microsoft.com/azure/logic-apps/logic-apps-control-flow-loops", label: "Run loops (Until), Azure Logic Apps" }
  ]
};

export const barcodeReaderGuide: Guide = {
  slug: "power-apps-barcode-reader-scan-lookup",
  title: "Scan barcodes in Power Apps with the barcode reader control",
  shortTitle: "Barcode reader",
  description: "How to scan barcodes and QR codes with the Power Apps barcode reader control, read the result from its Barcodes table, look up the matching record, scan several codes at once, and what works on which device.",
  eyebrow: "Power Apps how-to",
  keywords: [
    "Power Apps barcode reader",
    "Power Apps barcode scanner",
    "Power Apps scan QR code",
    "Power Apps scan and look up record",
    "BarcodeReader Barcodes Value",
    "Power Apps barcode web browser"
  ],
  published,
  updated: published,
  quickAnswer: "Add the Barcode reader control. It's a button that opens the device's scanner. In its OnScan, read the code with First(Self.Barcodes).Value and look up the matching record. It works in the Power Apps app on Android, iOS and Windows, but doesn't scan in a web browser, so give users a text box to type the code as well.",
  sections: [
    section(
      "basic",
      "Scan and look up a record",
      code(`// brScan.OnScan
Set(varCode, First(Self.Barcodes).Value);
Set(varItem, LookUp(Products, Barcode = varCode));
If(
    IsBlank(varItem),
    Notify("No product found for " & varCode, NotificationType.Warning),
    Navigate(scrProduct)
)`, "OnScan"),
      ul(
        "**Barcodes** is a table with a **Value** and a **Type** column, one row for each code scanned in the session.",
        "Store the barcode as text in your data, even when it looks like a number, so leading zeros aren't lost.",
        "An equals test on a text column is delegable in SharePoint and Dataverse, so the lookup works on big lists."
      ),
      note("The older Barcode scanner control is retired. It used a Value property instead of the Barcodes table. Use the Barcode reader for new apps.")
    ),
    section(
      "settings",
      "Settings that matter",
      table(
        ["Property", "What it does"],
        ["**Scanning mode**", "Automatically scan the first code seen, let the user pick one with Select to scan, or Scan multiple in one session. Windows always scans automatically"],
        ["**BarcodeType**", "Limit the types it looks for. Auto by default"],
        ["**Scanning quality**", "Higher helps with small codes but can be slower"],
        ["**PreferFrontCamera**", "Use the front camera"],
        ["**BeepOnScan** and **VibrateOnScan**", "Feedback when a code is read"],
        ["**OnCancel**", "Runs when the user closes the scanner without scanning"]
      ),
      p("Limiting **BarcodeType** to the codes you use, such as Code 128 for labels or QR codes, makes scanning faster and avoids picking up the wrong code on a crowded box.")
    ),
    section(
      "multiple",
      "Scan several codes at once",
      p("With **Scanning mode** set to Scan multiple, the user scans a batch and closes the scanner. Every code is in Barcodes."),
      code(`// brScan.OnScan: add the batch to a collection
ForAll(
    Self.Barcodes,
    Collect(colScanned, { Code: Value, ScannedAt: Now() })
)`, "Collect a batch")
    ),
    section(
      "devices",
      "Devices and fallbacks",
      table(
        ["Where the app runs", "Scanning"],
        ["Power Apps app on Android and iOS", "Yes, all three scanning modes"],
        ["Power Apps app on Windows", "Yes, automatic only, and fewer code types"],
        ["Web browser", "No"]
      ),
      ul(
        "Add a text input next to the scanner so users on a browser, or with a damaged label, can type the code. Run the same lookup from it.",
        "Show the scanned value in a label with **Live** set to Polite, so screen reader users hear it.",
        "Windows doesn't read Data Matrix, Aztec, PDF417 or Code 93. Check Microsoft's table if you rely on one of those."
      ),
      code(`// txtCode.OnChange: the same lookup for typed codes
Set(varItem, LookUp(Products, Barcode = Trim(Self.Text)))`, "Typed fallback"),
      p("The control can't be started with Select(). Microsoft's workaround is to make the reader transparent and place it over the control users tap.")
    )
  ],
  faqs: [
    {
      question: "How do I get the scanned value from the barcode reader?",
      answer: "Use First(BarcodeReaderName.Barcodes).Value. Barcodes is a table with Value and Type columns, one row for each code scanned."
    },
    {
      question: "Why doesn't the barcode reader work in my browser?",
      answer: "The control doesn't scan in a web browser. Use the Power Apps app on Android, iOS or Windows, or let users type the code."
    },
    {
      question: "Can Power Apps scan more than one barcode at a time?",
      answer: "Yes. Set Scanning mode to Scan multiple. Each code scanned in the session is a row in the Barcodes table."
    }
  ],
  relatedTools: ["power-fx-formatter", "power-apps-delegation-checker"],
  relatedPatterns: ["barcode-scanner-lookup-record-power-apps"],
  relatedLinks: [
    { href: "/guides/power-apps-offline-savedata-loaddata", label: "Offline apps with SaveData and LoadData" },
    { href: "/guides/power-fx-lookup-vs-filter-vs-search", label: "LookUp vs Filter vs Search" }
  ],
  sources: [
    canvasDoc("controls/control-barcodereader", "Barcode reader control"),
    canvasDoc("controls/control-new-barcode-scanner", "Barcode scanner control (retired)")
  ]
};
