import { automateDoc, code, note, ol, p, section, table, ul, type Guide } from "./types";

// Desktop flow guides, part 2: building flows (variables, UI elements, web, Excel, errors, structure, Power Fx,
// images and virtual desktops, custom actions), credentials, work queues and ALM.
// Checked on 2026-12-02 against Microsoft's Power Automate desktop flow articles: variable data types, manage
// variables, UI elements, build a custom selector, repair selectors, automate using images, virtual desktops,
// errors, use loops, Power Fx in desktop flows, custom actions, create an Azure Key Vault credential, work queues
// overview and processing, version control, and the Excel actions reference.

const published = "2026-12-02";
const eyebrow = "Desktop flows how-to";

const gettingStarted = { href: "/guides/power-automate-desktop-flows-getting-started", label: "Getting started with desktop flows" };
const uiElementError = { href: "/errors/action-failed-failed-to-get-ui-element-desktop-flow", label: "Failed to get UI element error" };

export const desktopVariablesGuide: Guide = {
  slug: "power-automate-desktop-variables-data-types",
  title: "Desktop flow variables: percent notation, lists, datatables and custom objects",
  shortTitle: "Desktop flow variables",
  description: "How variables work in Power Automate desktop flows: the %variable% notation, text, number and Boolean values, lists, datatables, datarows and custom objects, how to read items from each, sensitive variables, and input and output variables.",
  eyebrow,
  keywords: ["Power Automate desktop variables", "desktop flow datatable", "desktop flow list index", "custom object desktop flow", "percent notation desktop flow", "desktop flow sensitive variable"],
  published,
  updated: published,
  quickAnswer: "In a desktop flow, anything between percent signs is an expression: %Name% reads a variable, %Count + 1% does sums, and %Name[0]% reads the first item of a list. Lists and datatables count from 0. Datatables hold rows and columns, and %Table[0]['Email']% reads one cell by column name. A custom object is a set of named properties, created with %{{ }}% and read with %Customer.Name%. Variables are created by actions or with Set variable.",
  sections: [
    section(
      "notation",
      "Percent notation",
      p("Desktop flows (without Power Fx turned on) treat text between `%` signs as an expression. Everything outside the percent signs is plain text."),
      table(
        ["You write", "You get"],
        ["%InvoiceId%", "The value of InvoiceId"],
        ["Invoice %InvoiceId% is due", "Text with the value inserted"],
        ["%Total * 1.2%", "A number worked out at run time"],
        ["%Name = 'Contoso'%", "True or False"],
        ["%%", "A literal percent sign is written as two of them: 50%% gives 50%"]
      ),
      note("Variable names aren't case sensitive in classic desktop flows, but they are when Power Fx is turned on. See [Power Fx in desktop flows](/guides/power-automate-desktop-power-fx).")
    ),
    section(
      "types",
      "The data types",
      table(
        ["Type", "Make one with", "Read from it"],
        ["Text", "Set variable to some text", "%Text.Length%, %Text.ToUpper%"],
        ["Number", "Set variable to %5%", "Use in sums"],
        ["Boolean", "Set variable to %True% or %False%", "Use in If"],
        ["List", "Create new list, then Add item to list", "%List[0]%, %List.Count%"],
        ["Datatable", "Read from Excel worksheet, Create new data table", "%Table[0][1]%, %Table[0]['Email']%, %Table.RowsCount%"],
        ["Datarow", "A For each over a datatable", "%Row['Email']% or %Row[1]%"],
        ["Custom object", "Set variable to %{{ }}%, or Convert JSON to custom object", "%Obj.Name%, %Obj['Name']%"]
      )
    ),
    section(
      "lists",
      "Lists and datatables",
      ul(
        "Indexes start at 0. %List[0]% is the first item, and %Table[0][0]% is the first cell.",
        "Slices take a start and stop index: %List[2:4]% gives items 2 and 3. Leave one side empty for start or end, as in %List[:4]%.",
        "Loop over a list or datatable with **For each**. Over a datatable, the loop variable is a datarow.",
        "Tick **First line of range contains column names** when reading Excel, so you can use column names instead of numbers."
      ),
      code("%ExcelData[0]['Invoice number']%\n%ExcelData.Columns[0]%\n%CurrentItem['Amount'] * 1.2%", "Datatable expressions")
    ),
    section(
      "objects",
      "Custom objects and JSON",
      p("A custom object is the desktop flow version of a JSON object. Use **Convert JSON to custom object** on text from a cloud flow input, a web service or a work queue item, then read properties with dot notation."),
      code("%{{ 'Name': 'Contoso', 'Total': 1253.78 }}%\n%Invoice.Customer.Email%\n%Invoice['Line items'][0].Sku%", "Custom object examples"),
      p("Use **Convert custom object to JSON** to send structured data back to a cloud flow as one text output.")
    ),
    section(
      "pane",
      "The variables pane",
      ul(
        "**Flow variables** lists every variable in the flow, with its current value while you debug.",
        "**Input/output variables** are the ones a cloud flow can pass in and read back. See [run a desktop flow from a cloud flow](/guides/power-automate-run-desktop-flow-from-cloud-flow).",
        "Right-click a variable to rename it everywhere, find its usages, or mark it **sensitive** so its value is hidden in the designer and logs.",
        "Variables are global to the whole flow, including subflows."
      )
    )
  ],
  faqs: [
    {
      question: "Why does my list start at 0 in a desktop flow?",
      answer: "Classic desktop flows index lists and datatables from 0, like most programming languages. Flows with Power Fx turned on use Index(List, 1) and count from 1, like Excel."
    },
    {
      question: "How do I read a column by name from an Excel datatable?",
      answer: "Turn on First line of range contains column names in Read from Excel worksheet, then use %Table[RowNumber]['Column name']%, or %CurrentItem['Column name']% inside a For each."
    },
    {
      question: "How do I write a percent sign in a desktop flow?",
      answer: "Write it twice. 50%% shows as 50% because a single percent sign starts an expression."
    }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [gettingStarted, { href: "/guides/power-automate-desktop-power-fx", label: "Power Fx in desktop flows" }, { href: "/guides/power-automate-desktop-excel-automation", label: "Excel automation" }],
  sources: [
    automateDoc("desktop-flows/variable-data-types", "Variable data types"),
    automateDoc("desktop-flows/manage-variables", "Manage variables and the variables pane")
  ]
};

export const uiElementsGuide: Guide = {
  slug: "power-automate-desktop-ui-elements-selectors",
  title: "UI elements and selectors in desktop flows: capture, edit and fix them",
  shortTitle: "UI elements and selectors",
  description: "How Power Automate for desktop finds buttons and fields: UI elements, selectors and their attributes, UIA and MSAA, text-based selectors, variables and operators in selectors, extra fallback selectors, and repairing a selector that broke.",
  eyebrow,
  keywords: ["desktop flow selector", "UI element Power Automate desktop", "custom selector", "repair selector", "dynamic selector variable", "UIA MSAA selector"],
  published,
  updated: published,
  quickAnswer: "Every UI automation action targets a UI element, and each UI element has one or more selectors: a path from the window down to the control, with attributes such as Name or Id at each level. When an app changes, the selector stops matching and the action fails with Failed to get UI element. Fix it by editing the selector to drop attributes that change, replacing changing values with variables or operators such as Contains, adding a second selector as a fallback, or running Repair selector.",
  sections: [
    section(
      "what",
      "What a selector looks like",
      p("Selectors describe where a control sits, level by level. Each level is an element type plus attributes in square brackets, and `>` means \"inside\"."),
      code("window[Name=\"Invoice entry\"][Process=\"erp\"] > pane[Id=\"main\"] > edit[Name=\"Customer\"]", "A desktop selector"),
      ul(
        "Desktop elements sit under **Computer** in the UI elements pane; web elements sit under a web page.",
        "Selectors built by the picker for web pages through UI automation actions are desktop selectors. Use browser actions and web elements for websites.",
        "One UI element can have several selectors. If the first fails, Power Automate tries the next in order."
      )
    ),
    section(
      "types",
      "UIA, MSAA and UIA3 Raw",
      table(
        ["Kind", "Use it for"],
        ["UI Automation (UIA)", "The default. Best for modern Windows apps"],
        ["Microsoft Active Accessibility (MSAA)", "Older or custom apps that don't expose UIA"],
        ["UIA3 Raw", "When UIA can't see an element and you need the raw tree"]
      ),
      p("Choose the mode in the UI element picker before capturing.")
    ),
    section(
      "robust",
      "Make selectors that survive changes",
      ol(
        "Right-click the UI element and select **Edit** to open the selector builder.",
        "Untick attributes whose values change, such as window titles that include a record number or a date, or an Ordinal that depends on position.",
        "Switch an attribute's operator from **Equal to** to **Contains**, **Starts with**, **Ends with** or **Regular expression** when part of it changes.",
        "Put a variable in an attribute value, such as %CustomerName%, to target a different element each time.",
        "Remove levels that aren't needed. Fewer levels means fewer things that can change.",
        "Add a second selector for the same element as a fallback, for example one by Name and one by Id."
      ),
      note("Right-click in the picker and choose **Capture based on text** to make a selector from the element's visible text. It's handy for menus and links whose position moves but text doesn't.")
    ),
    section(
      "repair",
      "When a selector breaks",
      ul(
        "Run the flow to the failing action, then right-click the UI element and choose **Repair**. Power Automate re-captures the element and suggests a new selector.",
        "Check whether the app's window title, language or version changed on the machine that runs the flow.",
        "On unattended runs, a different screen resolution can hide elements. Set the unattended resolution to match.",
        "Add **Wait for window** or **Wait for UI element to appear** before the action if the app is slow.",
        "Use **UI elements collections** (premium) to share one set of tested elements across flows."
      )
    )
  ],
  faqs: [
    {
      question: "How do I make a selector work when the window title changes?",
      answer: "Edit the selector, select the window level, and either untick the Name attribute or change its operator to Contains or Starts with and keep only the part that stays the same."
    },
    {
      question: "Can I use a variable in a selector?",
      answer: "Yes. In the selector builder, type the variable in percent signs, such as %RowNumber%, in an attribute's value. The selector then matches a different element each time."
    },
    {
      question: "What's the difference between UI elements and web elements?",
      answer: "Desktop UI elements belong to Windows apps and work with UI automation actions. Web elements belong to pages and work with browser automation actions through the browser extension."
    }
  ],
  relatedTools: ["power-fx-regex-tester"],
  relatedPatterns: [],
  relatedLinks: [uiElementError, { href: "/guides/power-automate-desktop-web-automation", label: "Web automation" }, { href: "/guides/power-automate-desktop-images-ocr-virtual-desktops", label: "Images, OCR and virtual desktops" }],
  sources: [
    automateDoc("desktop-flows/ui-elements", "Automate using UI elements"),
    automateDoc("desktop-flows/build-custom-selectors", "Build a custom selector"),
    automateDoc("desktop-flows/repair-selector", "Repair selectors")
  ]
};

export const webAutomationGuide: Guide = {
  slug: "power-automate-desktop-web-automation",
  title: "Web automation in desktop flows: launch a browser, fill forms and extract data",
  shortTitle: "Web automation",
  description: "Automate websites with Power Automate for desktop: the browser extension, launching or attaching to Edge, Chrome or Firefox, filling fields, clicking, waiting, extracting tables and lists with paging, downloads, and when a connector or API is the better choice.",
  eyebrow,
  keywords: ["Power Automate desktop web automation", "extract data from web page", "Launch new Microsoft Edge", "desktop flow fill web form", "desktop flow browser extension", "web scraping Power Automate desktop"],
  published,
  updated: published,
  quickAnswer: "Install and enable the Power Automate browser extension, then start with **Launch new Microsoft Edge** (or Chrome or Firefox), which gives you a browser instance variable. Use **Populate text field on web page**, **Press button on web page** and **Click link on web page** to work the site, **Wait for web page content** to wait, and **Extract data from web page** to pull tables or repeating lists, across pages if needed, into a datatable. Close it with **Close web browser**.",
  sections: [
    section(
      "setup",
      "Set up the browser",
      ul(
        "Install the Power Automate extension in Edge, Chrome or Firefox and make sure it's turned on. The designer offers it under **Tools > Browser extensions**.",
        "Use the same browser profile and extension on every machine that runs the flow.",
        "For unattended runs, sign in to the site inside the flow, or use a profile that's already signed in under the run's account."
      ),
      note("If the browser opens but the flow can't control it, see [Failed to assume control of Microsoft Edge](/errors/failed-to-assume-control-of-microsoft-edge-desktop-flow).")
    ),
    section(
      "flow",
      "A typical web flow",
      ol(
        "**Launch new Microsoft Edge** with the start URL. Choose **Launch new instance**, or **Attach to running instance** to use a tab that's already open.",
        "**Wait for web page content** until a field or text appears.",
        "**Populate text field on web page** for each input, then **Press button on web page**.",
        "**Get details of web page element** to read a value, or **Extract data from web page** for tables.",
        "**Close web browser** at the end, also in your error path so browsers don't pile up."
      )
    ),
    section(
      "extract",
      "Extract tables and lists",
      ul(
        "Run the flow to the page, open **Extract data from web page**, and right-click the page to pick values. Picking two items in a repeating list makes Power Automate find the rest.",
        "Right-click a table and choose **Extract entire HTML table** for real tables.",
        "Set **Pager** to follow a Next button and collect several pages, with a maximum page count.",
        "Store the result in a variable (a datatable) or straight into a new Excel sheet."
      )
    ),
    section(
      "tips",
      "Make it reliable",
      table(
        ["Problem", "Fix"],
        ["The page loads slowly", "Wait for web page content, or raise the action's timeout, rather than a fixed Wait"],
        ["Clicks don't register", "Turn on Physical click or send events in the action's advanced options"],
        ["IDs change every load", "Edit the web selector to use a stable attribute, such as name or a label's text"],
        ["You need data the page computes", "Run JavaScript function on web page and return a value"],
        ["The site has an API", "Use a cloud flow connector or HTTP instead. It's faster and doesn't break on layout changes"]
      )
    )
  ],
  faqs: [
    {
      question: "Do I need the browser extension for web automation?",
      answer: "Yes. Browser actions in desktop flows control Edge, Chrome and Firefox through the Power Automate extension. Without it, the launch action can't take control of the browser."
    },
    {
      question: "How do I scrape several pages of results?",
      answer: "In Extract data from web page, set a pager element, usually the Next button, and a maximum number of pages. The action follows it and adds every page to the same datatable."
    },
    {
      question: "Should I automate a website or use a connector?",
      answer: "Use a connector or API whenever one exists. Web automation is for sites with no other way in, and it can break when the page layout changes."
    }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [{ href: "/guides/power-automate-desktop-install-requirements", label: "Install Power Automate for desktop" }, { href: "/guides/power-automate-desktop-ui-elements-selectors", label: "UI elements and selectors" }, { href: "/guides/power-automate-desktop-excel-automation", label: "Excel automation" }],
  sources: [
    automateDoc("desktop-flows/automation-web", "Automate web flows"),
    automateDoc("desktop-flows/install-browser-extensions", "Install Power Automate browser extensions")
  ]
};

export const excelAutomationGuide: Guide = {
  slug: "power-automate-desktop-excel-automation",
  title: "Excel automation in desktop flows: read, write, macros and closing cleanly",
  shortTitle: "Excel automation",
  description: "Work with Excel files in Power Automate for desktop: Launch Excel, read a worksheet into a datatable, write values, find the first free row, run macros, save and close, and when the Excel Online connector or CSV actions are better.",
  eyebrow,
  keywords: ["Power Automate desktop Excel", "Read from Excel worksheet", "Write to Excel worksheet", "Run Excel macro desktop flow", "first free row Excel desktop flow", "Close Excel desktop flow"],
  published,
  updated: published,
  quickAnswer: "Start with **Launch Excel** to open a file (or a blank workbook), which gives an Excel instance. **Read from Excel worksheet** reads a cell, a range or all values into a datatable; tick **First line of range contains column names**. **Get first free column/row** tells you where to add data, and **Write to Excel worksheet** writes a value or a whole datatable. **Run Excel macro** runs VBA. Always finish with **Close Excel** and choose to save or not, or Excel stays open on the machine.",
  sections: [
    section(
      "actions",
      "The core actions",
      table(
        ["Action", "What it's for"],
        ["Launch Excel", "Open a workbook or a blank one; choose visible, read-only, and whether to load add-ins"],
        ["Attach to running Excel", "Use a workbook that's already open"],
        ["Set active Excel worksheet", "Pick the sheet by name or index"],
        ["Read from Excel worksheet", "One cell, a range, or all available values into a datatable"],
        ["Get first free column/row from Excel worksheet", "Find where the data ends, to append"],
        ["Write to Excel worksheet", "Write one value, a list or a datatable at a cell"],
        ["Run Excel macro", "Run VBA in a macro-enabled workbook"],
        ["Close Excel", "Save, save as, or close without saving"]
      )
    ),
    section(
      "append",
      "Append rows to a sheet",
      ol(
        "**Launch Excel** with the file path.",
        "**Get first free column/row from Excel worksheet**. It returns FirstFreeRow.",
        "**Write to Excel worksheet** with the value or datatable, at column 1 and row %FirstFreeRow%.",
        "**Close Excel** with **Save document**."
      ),
      note("Excel rows and columns start at 1 in these actions, while datatables you read start at 0. Mixing the two up is the most common off-by-one bug.")
    ),
    section(
      "macros",
      "Macros and Excel features without actions",
      p("For things there's no action for, such as autofitting columns, unhiding sheets, refreshing pivot tables or saving as PDF, use **Run Excel macro** in a .xlsm file, or **Run VBScript** against Excel. Microsoft's how-to articles cover autofit, unhide and convert to PDF this way.")
    ),
    section(
      "choose",
      "Pick the right approach",
      table(
        ["Situation", "Use"],
        ["The file is in SharePoint or OneDrive and is a proper table", "The Excel Online (Business) connector in a cloud flow. No desktop needed"],
        ["The file is plain CSV", "Read from CSV file and Write to CSV file. Faster, no Excel needed"],
        ["You need formulas, formatting or macros", "Desktop Excel actions"],
        ["A big sheet you query like a database", "Open a SQL connection to the workbook and run SELECT queries"]
      ),
      p("Desktop Excel actions need Excel installed and licensed on the machine that runs the flow. Avoid opening the same file that a person has open, and make sure Excel isn't left running from a failed earlier run.")
    )
  ],
  faqs: [
    {
      question: "Why does Excel stay open after my desktop flow?",
      answer: "The flow didn't reach Close Excel, usually because an action failed first. Put Close Excel in your error handling too, or end the process with Terminate process as a last resort."
    },
    {
      question: "How do I read an Excel sheet with column headers?",
      answer: "In Read from Excel worksheet, choose All available values from worksheet and turn on First line of range contains column names. Then read cells with %Data[0]['Header']%."
    },
    {
      question: "Do desktop Excel actions need Excel installed?",
      answer: "Yes. They drive the Excel app, so it must be installed and activated on the machine. CSV actions and the Excel Online connector don't need it."
    }
  ],
  relatedTools: ["excel-to-power-fx"],
  relatedPatterns: [],
  relatedLinks: [{ href: "/guides/power-automate-desktop-variables-data-types", label: "Variables and datatables" }, { href: "/guides/power-automate-excel-quick-start", label: "Excel Online in cloud flows" }, { href: "/guides/power-automate-office-scripts-run-script", label: "Office Scripts" }],
  sources: [
    automateDoc("desktop-flows/actions-reference/excel", "Excel actions reference"),
    automateDoc("desktop-flows/how-to/run-macros-excel", "Run macros in Excel")
  ]
};

export const desktopErrorHandlingGuide: Guide = {
  slug: "power-automate-desktop-error-handling",
  title: "Error handling in desktop flows: On error, retries, On block error and Get last error",
  shortTitle: "Error handling",
  description: "How to stop a desktop flow from failing on the first glitch: an action's On error settings, retry policies, continuing or going to a label, running a subflow, On block error for groups of actions, Get last error, and failing on purpose.",
  eyebrow,
  keywords: ["desktop flow error handling", "On block error", "Get last error", "desktop flow retry", "desktop flow On error continue", "Stop flow end with error"],
  published,
  updated: published,
  quickAnswer: "Open an action's **On error** settings to retry it a set number of times, set a variable, run a subflow, and then either throw the error or continue (to the next action, a label, or by repeating the action). For a group of steps, wrap them in **On block error** so one policy covers them all, including logic errors. Use **Get last error** to read what failed, and **Stop flow** with **End with error** to fail on purpose with a clear message the cloud flow can see.",
  sections: [
    section(
      "action",
      "On error for one action",
      table(
        ["Option", "What it does"],
        ["Retry action if an error occurs", "Try again a number of times with a fixed or exponential wait"],
        ["Set variable", "Store a flag, such as HasError = True"],
        ["Run subflow", "Call your clean-up or logging subflow"],
        ["Throw error", "Stop the flow (the default)"],
        ["Continue flow run", "Go to the next action, repeat this action, or go to a label"]
      ),
      p("Under **Advanced**, you can handle each kind of exception for that action differently, for example retry on a timeout but stop on a file that doesn't exist.")
    ),
    section(
      "block",
      "On block error for several actions",
      p("Put the steps for one record between **On block error** and **End**. The block's policy applies to all of them, and it also catches logic errors such as reading a list item that doesn't exist."),
      ul(
        "A retry starts again from the beginning of the block.",
        "If all retries fail, the block's exception handling mode applies: continue after the block, or throw.",
        "An action's own On error settings win over the block's."
      ),
      note("A block per record is the classic pattern: if one invoice fails, log it and carry on with the next instead of stopping the whole run.")
    ),
    section(
      "read",
      "Find out what failed",
      p("**Get last error** returns an error variable with the action's name, index and location, the subflow, the message and details. Tick **Clear error** so a later check doesn't see the same error again."),
      code("Get last error -> LastError (Clear error: on)\nIf %LastError.Message% is not empty\n  Write text to file: %LastError.ActionName% failed: %LastError.Message%\nEnd", "Log the last error")
    ),
    section(
      "fail",
      "Fail on purpose",
      p("When data is wrong, use **Stop flow** with **End with error** and an error message. The cloud flow's Run a flow built with Power Automate for desktop action fails with that message, so a person sees \"Invoice I-1006 has no customer\" instead of a generic UI error."),
      p("Clean up before stopping: close the browser and Excel, and sign out of apps, so the next run starts clean.")
    )
  ],
  faqs: [
    {
      question: "How do I make a desktop flow skip a failed item and carry on?",
      answer: "Inside the For each, wrap the steps in On block error, set it to continue after the block, and log the item in the handler with Get last error."
    },
    {
      question: "Does On block error retry from the action that failed?",
      answer: "No. A block retry starts again from the first action in the block. Set retries on the single action if you only want that one repeated."
    },
    {
      question: "How do I pass an error message back to the cloud flow?",
      answer: "Use Stop flow with End with error and a message, or set a text output variable such as ErrorMessage and end normally. The first makes the cloud flow action fail; the second lets the cloud flow decide."
    }
  ],
  relatedTools: ["error-handling-standards"],
  relatedPatterns: [],
  relatedLinks: [{ href: "/guides/power-automate-desktop-subflows-loops-conditions", label: "Subflows, loops and conditions" }, { href: "/guides/power-automate-try-catch-finally-scope", label: "Try and catch in cloud flows" }, uiElementError],
  sources: [automateDoc("desktop-flows/errors", "Handle errors in desktop flows")]
};

export const subflowsLoopsGuide: Guide = {
  slug: "power-automate-desktop-subflows-loops-conditions",
  title: "Structure a desktop flow: subflows, loops, conditions and child desktop flows",
  shortTitle: "Subflows, loops and conditions",
  description: "Keep desktop flows readable: subflows and Run subflow, calling another desktop flow with inputs and outputs, Loop, Loop condition and For each, Exit loop and Next loop, If and Switch, labels, and wait actions.",
  eyebrow,
  keywords: ["desktop flow subflow", "Run desktop flow action", "desktop flow loop", "For each desktop flow", "desktop flow Switch", "desktop flow Go to label"],
  published,
  updated: published,
  quickAnswer: "Split a desktop flow into **subflows** (tabs next to Main) and call them with **Run subflow**; they share the flow's variables. To reuse logic across flows, call another desktop flow with **Run desktop flow** and pass inputs and outputs. Loop with **For each** over lists and datatables, **Loop** for a counted range, and **Loop condition** while something is true. Use **Exit loop** and **Next loop** to leave or skip, and **If** or **Switch** to branch.",
  sections: [
    section(
      "subflows",
      "Subflows",
      ul(
        "Every desktop flow has a **Main** subflow, which is where it starts. Add others from the **Subflows** tab.",
        "Call one with **Run subflow**. When it ends, the flow carries on after that action.",
        "Subflows share all of the flow's variables. There are no parameters, so name the variables they use clearly.",
        "Use **Exit subflow** to return early."
      ),
      p("A good split is one subflow per stage: Login, ProcessInvoice, Logout, plus a HandleError subflow that the On error settings call.")
    ),
    section(
      "child",
      "Child desktop flows",
      p("**Run desktop flow** calls another desktop flow, passing its input variables and reading its outputs, like a function. Use it for logic several flows share, such as signing in to an ERP. Each child flow is its own flow to share and move between environments, so keep the count low."),
      note("Flows with Power Fx turned on need care with child flow outputs of list, custom object and datatable types. See [Power Fx in desktop flows](/guides/power-automate-desktop-power-fx).")
    ),
    section(
      "loops",
      "Loops",
      table(
        ["Action", "Use it to"],
        ["For each", "Go through every item of a list or row of a datatable"],
        ["Loop", "Count from a start value to an end value in steps; LoopIndex holds the counter"],
        ["Loop condition", "Repeat while a condition is true, such as while a Next button exists"],
        ["Exit loop", "Leave the loop now"],
        ["Next loop", "Skip to the next item"]
      )
    ),
    section(
      "branches",
      "Conditions, labels and waits",
      ul(
        "**If**, **Else if** and **Else** branch on a comparison. Special checks include **If file exists**, **If window contains** and **If web page contains**.",
        "**Switch** and **Case** compare one value against several, which is tidier than a chain of Else ifs.",
        "**Label** and **Go to** jump around the flow. Use them sparingly; a subflow is usually clearer.",
        "Prefer **Wait for window**, **Wait for file** or **Wait for web page content** to a fixed **Wait** of a number of seconds."
      )
    )
  ],
  faqs: [
    {
      question: "Can I pass parameters to a subflow?",
      answer: "No. Subflows share the flow's variables. To get parameters and return values, put the logic in a separate desktop flow and call it with Run desktop flow."
    },
    {
      question: "How do I loop until a button disappears?",
      answer: "Use Loop condition with an If UI element exists check, or a Wait for UI element to disappear action inside the loop with a timeout so it can't run forever."
    },
    {
      question: "What is LoopIndex?",
      answer: "The variable the Loop action fills with the current counter. In For each, use the loop's CurrentItem variable instead."
    }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [{ href: "/guides/power-automate-desktop-error-handling", label: "Error handling" }, { href: "/guides/power-automate-desktop-variables-data-types", label: "Variables and data types" }],
  sources: [
    automateDoc("desktop-flows/use-loops", "Use loops"),
    automateDoc("desktop-flows/errors", "Handle errors in desktop flows")
  ]
};

export const desktopPowerFxGuide: Guide = {
  slug: "power-automate-desktop-power-fx",
  title: "Power Fx in desktop flows: what changes when you turn it on",
  shortTitle: "Power Fx in desktop flows",
  description: "Turning on Power Fx for a desktop flow changes how you write every expression: the = prefix, one-based Index, case-sensitive names, initialized variables, typed values and untyped objects, ${ } interpolation, and the actions that aren't supported.",
  eyebrow,
  keywords: ["Power Fx desktop flow", "Power Automate desktop Power Fx", "Index desktop flow Power Fx", "deferred type provided", "untyped object desktop flow", "Power Fx enabled desktop flow"],
  published,
  updated: published,
  quickAnswer: "You choose Power Fx when you create a desktop flow, and it can't be switched off afterwards. Expressions then start with = instead of using percent signs, lists count from 1 with Index(List, 1), variable names become case sensitive, and every variable must be set before it's used. Insert values into text and selectors with ${expression}. Datatables and JSON objects are untyped, so wrap them in Text(), Value() or Boolean() when you need a type. Switch and Case aren't supported.",
  sections: [
    section(
      "compare",
      "Classic vs Power Fx expressions",
      table(
        ["Task", "Classic", "Power Fx"],
        ["Read a variable", "%Name%", "=Name"],
        ["Add one", "%Count + 1%", "=Count + 1"],
        ["First list item", "%List[0]%", "=Index(List, 1)"],
        ["Cell in row 1, column 2", "%Table[0][1]%", "=Index(Index(Table, 1), 2)"],
        ["Text with a value in it", "Invoice %Id%", "Invoice ${Id}"],
        ["New object", "%{{ 'a': 1 }}%", "={a: 1}"],
        ["New list", "Create new list", "=[1, 2, 3]"]
      )
    ),
    section(
      "rules",
      "Rules that catch people out",
      ul(
        "Every expression starts with `=`. Without it, the field is plain text.",
        "Indexes start at 1, like Excel.",
        "**NewVar** and **newVar** are different variables.",
        "Use a variable before it's set and you get an error, not a blank.",
        "**If** takes one condition expression, not the classic two operands and an operator.",
        "Switch, Case and Default case aren't supported."
      )
    ),
    section(
      "types",
      "Typed and untyped values",
      p("Power Fx is strongly typed. Values whose shape isn't known until run time, such as datatables from Excel, objects from Convert JSON to custom object, and Run .NET script outputs, are treated as untyped objects. Convert them before comparing or calculating."),
      code("=Value(Index(Index(ExcelData, 1), 3)) * 1.2\n=Text(Invoice.Customer)\n=Boolean(Settings.IsActive)", "Converting untyped values"),
      p("A variable whose type changes during the run shows a **Deferred type provided** warning. Keep each variable to one type to avoid it.")
    ),
    section(
      "when",
      "Should you turn it on?",
      table(
        ["Turn it on if", "Stay classic if"],
        ["Your team already writes Power Fx in canvas apps", "You're reusing older flows and examples"],
        ["You want one formula language across Power Platform", "You rely on Switch and Case"],
        ["You like Excel-style functions such as Filter and Sum", "Others maintaining the flow only know percent notation"]
      ),
      p("Test Power Fx flows after each Power Automate for desktop update. Version 2.48 changed how untyped values behave, and some flows needed fixes.")
    )
  ],
  faqs: [
    {
      question: "Can I turn on Power Fx for an existing desktop flow?",
      answer: "No. You choose it when you create the flow. To switch, create a new Power Fx flow and rebuild the expressions."
    },
    {
      question: "What does Deferred type provided mean?",
      answer: "Power Fx can't work out a variable's type at design time, usually because it holds different types during the run. Keep the variable to one type, or convert values with Text(), Value() or Boolean()."
    },
    {
      question: "How do I put a variable in a selector with Power Fx on?",
      answer: "Use ${VariableName} inside the selector's attribute value, the same as in any text field."
    }
  ],
  relatedTools: ["power-fx-formatter"],
  relatedPatterns: [],
  relatedLinks: [{ href: "/guides/power-automate-desktop-variables-data-types", label: "Classic variables and notation" }, { href: "/functions", label: "Power Fx function reference" }],
  sources: [automateDoc("desktop-flows/power-fx", "Power Fx in desktop flows")]
};

export const imagesVirtualDesktopsGuide: Guide = {
  slug: "power-automate-desktop-images-ocr-virtual-desktops",
  title: "Desktop flows on Citrix and remote desktops: virtual desktop agent, images and OCR",
  shortTitle: "Citrix, images and OCR",
  description: "Automate apps you can only see as a picture: the Power Automate agent for virtual desktops on Citrix and RDP, image-based actions and their matching settings, OCR actions to read text from the screen, and mouse and keyboard as a last resort.",
  eyebrow,
  keywords: ["Power Automate desktop Citrix", "Power Automate agent for virtual desktops", "desktop flow image recognition", "desktop flow OCR", "automate remote desktop Power Automate", "Move mouse to image"],
  published,
  updated: published,
  quickAnswer: "For Citrix or Windows remote desktop, install the Power Automate agent for virtual desktops inside the virtual desktop, and keep its version the same as Power Automate for desktop on your machine. Then UI elements captured inside the session work like local ones. Where there are no UI elements at all, use image actions such as Move mouse to image and If image exists, OCR actions to read text from the screen, and keyboard shortcuts. Image and coordinate methods are the most fragile, so use them last.",
  sections: [
    section(
      "order",
      "Try these in order",
      ol(
        "A connector or API in a cloud flow.",
        "UI elements, locally or through the virtual desktop agent.",
        "Keyboard shortcuts with **Send keys**, which survive layout changes better than clicks.",
        "OCR to find or read text on screen.",
        "Images, then screen coordinates, as a last resort."
      )
    ),
    section(
      "vdi",
      "Citrix and remote desktop",
      ul(
        "Install Power Automate for desktop on the machine where you build and run flows, and the **Power Automate agent for virtual desktops** inside the Citrix or RDP desktop, as an administrator.",
        "Supported: Windows RDP, RemoteApp, Citrix Desktop and Citrix Virtual Apps. Others aren't, and neither are Windows Home editions or the Microsoft Store install of Power Automate.",
        "The agent must be running while you build and while the flow runs. It starts when the user signs in.",
        "Versions must match. At run time Power Automate syncs them for you.",
        "Elements captured inside a session appear under an **RDP** or **Citrix** parent in the UI elements pane.",
        "Use **Focus window** on the virtual desktop window first; elements aren't found if it's minimized."
      ),
      note("On newer Citrix VDA versions, the agent's virtual channel must be on the Citrix allow list or the agent can't talk to Power Automate. Microsoft's virtual desktops article lists the exact entries.")
    ),
    section(
      "images",
      "Image actions",
      ul(
        "Capture images in the **Images** tab of the designer. Organize them in folders and remove unused ones.",
        "Use them in actions such as **Move mouse to image**, **If image exists** and **Wait for image**.",
        "Choose the **Basic** or **Advanced** matching algorithm, and a **Tolerance**. Higher tolerance finds more but can match the wrong thing.",
        "Capture at the resolution and scaling the flow will run at. A different DPI breaks matches."
      )
    ),
    section(
      "ocr",
      "Read text with OCR",
      p("OCR actions read text from the screen or an image, and can find where some text is so you can click near it. Use them for text inside images, scanned forms or terminal screens. Pick the OCR engine and language in the action. For documents rather than screens, AI Builder document processing usually does better; see [document processing with AI Builder](/guides/ai-builder-custom-document-processing-model).")
    )
  ],
  faqs: [
    {
      question: "Can Power Automate for desktop automate Citrix apps?",
      answer: "Yes. Install the Power Automate agent for virtual desktops inside the Citrix desktop or app server, and UI elements inside the session can be captured and used. Without the agent, only images, OCR and keyboard work."
    },
    {
      question: "Why does my image action fail on another machine?",
      answer: "Screen resolution, display scaling, theme or font smoothing differ, so the pixels don't match. Capture images on a machine set up like the one that runs the flow, or raise the tolerance a little."
    },
    {
      question: "Does the virtual desktop agent work with the Store version of Power Automate?",
      answer: "Not out of the box. Microsoft lists it as a known issue; the workaround is installing the Microsoft Visual C++ Redistributable."
    }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [{ href: "/guides/power-automate-desktop-ui-elements-selectors", label: "UI elements and selectors" }, uiElementError],
  sources: [
    automateDoc("desktop-flows/virtual-desktops", "Automate on virtual desktops"),
    automateDoc("desktop-flows/images", "Automate using images")
  ]
};

export const customActionsGuide: Guide = {
  slug: "power-automate-desktop-custom-actions",
  title: "Custom actions in desktop flows: build, sign and share your own actions",
  shortTitle: "Custom actions",
  description: "What custom actions are in Power Automate for desktop, when to build one instead of using scripts, the .NET SDK, signing the DLLs and .cab file, uploading to an environment, using them from the Assets library, and their limits.",
  eyebrow,
  keywords: ["Power Automate desktop custom actions", "desktop flow custom action SDK", "Assets library Power Automate", "sign cab file custom action", "Run .NET script desktop flow", "custom actions ALM"],
  published,
  updated: published,
  quickAnswer: "Custom actions are your own actions, written in C# with Microsoft's actions SDK, that appear in the designer like built-in ones. Build them as a .NET class library, package them into a .cab file, and sign the DLLs and the .cab with a certificate your machines trust. Upload them to the environment in the Power Automate portal, then makers add them to a flow from the Assets library. They need Power Automate for desktop 2.32 or later and a premium licence.",
  sections: [
    section(
      "when",
      "Custom action or script?",
      table(
        ["Option", "Good for", "Downside"],
        ["Run PowerShell, Python, VBScript or JavaScript", "A one-off step in one flow", "Copied into each flow; hard to test and update"],
        ["Run .NET script", "Small C# or VB.NET snippets", "Same as scripts"],
        ["Custom action", "Logic many flows share, written and tested by developers", "Needs code, signing and an upload process"],
        ["Cloud flow connector", "Anything with an API", "Runs in the cloud, not on the machine"]
      )
    ),
    section(
      "build",
      "Build and publish one",
      ol(
        "Create a .NET class library and add the Power Automate desktop actions SDK package.",
        "Write each action as a class with input and output properties and an Execute method. Add error handling for the exceptions you expect.",
        "Sign every DLL, including dependencies, with your organization's code-signing certificate.",
        "Package the DLLs into a .cab file and sign that too.",
        "In the Power Automate portal, upload the .cab under custom actions for the environment.",
        "In the designer, open **Assets library**, add the custom action group to the flow, and it appears in the actions pane."
      ),
      note("Machines that run the flow, including hosted machine group bots, must trust the signing certificate.")
    ),
    section(
      "limits",
      "Limits to plan for",
      ul(
        "A custom actions group can be up to 30 MB when uploaded.",
        "They live in one environment. Use a dev, test and production model, and upload each version to each.",
        "Solution-based ALM isn't fully supported for desktop flows that depend on custom actions.",
        "Not available where the environment uses customer-managed keys (BYOK).",
        "Every dependency must be the same version across custom actions in one process.",
        "Custom security roles need read access to the Desktop Flow Module table for makers to use them."
      )
    )
  ],
  faqs: [
    {
      question: "What language are custom actions written in?",
      answer: "C# on .NET, using Microsoft's actions SDK for Power Automate for desktop."
    },
    {
      question: "Why won't my custom action load on the run machine?",
      answer: "Usually the DLLs or .cab aren't signed with a certificate that machine trusts, or a required endpoint is blocked. Check the certificate is installed in the machine's trusted store."
    },
    {
      question: "Do custom actions need a premium licence?",
      answer: "Yes. Custom actions are one of the premium RPA features in Power Automate Premium."
    }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [{ href: "/guides/power-automate-desktop-alm-version-control", label: "Desktop flow ALM and version control" }, { href: "/guides/power-automate-desktop-subflows-loops-conditions", label: "Subflows and child flows" }],
  sources: [
    automateDoc("desktop-flows/custom-actions", "Custom actions in desktop flows"),
    automateDoc("desktop-flows/premium-features", "Premium RPA features")
  ]
};

export const credentialsGuide: Guide = {
  slug: "power-automate-desktop-credentials-key-vault",
  title: "Credentials in desktop flows: Azure Key Vault and CyberArk instead of passwords",
  shortTitle: "Credentials and Azure Key Vault",
  description: "Stop typing passwords into desktop flow connections and flows: what Power Automate credentials are, the Azure Key Vault setup an admin does first, creating and sharing a credential, using it in a connection or with Get credential, and the limits.",
  eyebrow,
  keywords: ["Power Automate credentials", "desktop flow Azure Key Vault", "Get credential action", "CyberArk Power Automate", "desktop flow secret environment variable", "desktop flow password rotation"],
  published,
  updated: published,
  quickAnswer: "A Power Automate credential is a named pair of environment variables: a username, and a password stored as a secret in Azure Key Vault (or fetched from CyberArk). Create one on the **Credentials** page with **New credential**, choose where it's used (a connection or a desktop flow), and pick the variables. Use it in a desktop flow connection so the Windows password is read from the vault at run time, or inside a flow with the **Get credential** action. When the password changes, update the secret in the vault and nothing else.",
  sections: [
    section(
      "why",
      "Why use credentials",
      ul(
        "Passwords aren't typed into connections or flows, so makers never see them.",
        "Rotating a password means updating one secret in the vault.",
        "Security teams keep control of the secrets in Key Vault or CyberArk."
      )
    ),
    section(
      "admin",
      "What an admin sets up first",
      ol(
        "Register the Microsoft Power Platform resource provider in the Azure subscription.",
        "Create an Azure Key Vault in the same tenant as the environment, and add the secrets.",
        "Give the Dataverse service principal permission to read secrets in the vault.",
        "Give the people who create credentials permission on the vault, at least read on the secrets they'll use."
      ),
      p("These are the same steps as for secret environment variables, because that's what a credential's password is. Certificate-based authentication needs extra setup. Credentials aren't available in US Government clouds.")
    ),
    section(
      "create",
      "Create a credential",
      ol(
        "In the Power Automate portal, open **Credentials** (under **More > Discover all > Data** if it isn't in the menu) and select **New credential**.",
        "Give it a name and description.",
        "Choose where it's used: **Connection** or **Desktop flow**, and **Azure Key Vault** as the store if asked.",
        "For the username, pick or create a text environment variable, such as CONTOSO\\rpa-bot.",
        "For the password, pick or create a secret environment variable with the subscription, resource group, vault name and secret name.",
        "Save, then share it from **Share** as User or Co-owner with the people who need it."
      )
    ),
    section(
      "use",
      "Use it",
      table(
        ["Where", "How"],
        ["Desktop flow connection", "Select Switch to credentials when creating the connection, and pick the credential"],
        ["Inside a desktop flow", "The Get credential action returns a sensitive variable; pick its username and password in actions that need them"],
        ["CyberArk", "Same idea, with the secret fetched from a CyberArk Central Credential Provider at run time"]
      ),
      note("A credential's chosen variables can't be swapped later. Update the environment variable or the vault secret instead. Deleting a credential doesn't delete its environment variables.")
    )
  ],
  faqs: [
    {
      question: "Where does Power Automate store credential passwords?",
      answer: "In your Azure Key Vault (or CyberArk). Power Automate stores only a reference in a secret environment variable and reads the value at run time."
    },
    {
      question: "Can a cloud flow use a Power Automate credential?",
      answer: "Credentials are built for desktop flow connections and desktop flows. Cloud flows can read Key Vault secrets through the Azure Key Vault connector or secret environment variables instead."
    },
    {
      question: "Why can't I see my credential in the connection picker?",
      answer: "Microsoft lists a known issue where the picker on the Connections page doesn't show every credential. Create the connection from the cloud flow's desktop flow action instead."
    }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [{ href: "/guides/power-automate-desktop-flow-connections", label: "Desktop flow connections" }, { href: "/guides/power-platform-connection-references-environment-variables", label: "Environment variables" }],
  sources: [
    automateDoc("desktop-flows/create-azurekeyvault-credential", "Create an Azure Key Vault credential"),
    automateDoc("desktop-flows/create-cyberark-credential", "Create a CyberArk credential"),
    automateDoc("desktop-flows/desktop-flow-connections", "Manage desktop flow connections")
  ]
};

export const workQueuesGuide: Guide = {
  slug: "power-automate-work-queues",
  title: "Work queues in Power Automate: add, process and retry work items",
  shortTitle: "Work queues",
  description: "Use Power Automate work queues to hand work between flows and bots: what a work queue is, creating one, adding items from cloud and desktop flows, processing them with Process work queue items, item statuses, exceptions and auto-retry, expiry and priority.",
  eyebrow,
  keywords: ["Power Automate work queue", "Process work queue items", "Add work queue item", "work queue IT exception", "work queue auto retry", "desktop flow work queue"],
  published,
  updated: published,
  quickAnswer: "A work queue is a list of work items stored in Dataverse that flows add to and take from. A cloud or desktop flow adds items with a name, priority, expiry and a value (usually JSON). Desktop flows process them with **Process work queue items**, which loops over queued items in priority order, and **Update work queue item** to mark each one processed, a business exception, or an IT exception. IT exceptions can be retried automatically up to the queue's retry count.",
  sections: [
    section(
      "why",
      "Why use a queue",
      ul(
        "One flow collects the work (from email, Excel or an API) and others process it, so each part can fail or scale on its own.",
        "Several bots can take items from the same queue without doing the same item twice.",
        "High-priority items are done first, and items can expire.",
        "People can see and fix failed items in the portal."
      ),
      p("You need a premium licence and a role with access to the work queue tables, such as Environment Maker.")
    ),
    section(
      "add",
      "Create a queue and add items",
      ol(
        "In the Power Automate portal open **Monitor > Work queues** and select **New work queue**. Set a name, priority and default time to live.",
        "Add items from a desktop flow with **Add work queue item**, from a cloud flow with the Dataverse connector, or bulk-import a CSV in the portal.",
        "Give each item a clear name, such as the invoice number, a priority (Low, Normal, High), an expiry, and the data as JSON in the value."
      ),
      code("{\n  \"InvoiceId\": \"I-1006\",\n  \"AccountName\": \"Fabrikam\",\n  \"Amount\": 1253.78\n}", "A work item value")
    ),
    section(
      "process",
      "Process items in a desktop flow",
      ol(
        "Add **Process work queue items** and pick the queue. It's a loop: each pass gives you WorkQueueItem and marks it Processing.",
        "Convert %WorkQueueItem.Value% with **Convert JSON to custom object**.",
        "Do the work.",
        "Finish with **Update work queue item**: Processed, Generic exception, Business exception or IT exception, with processing notes."
      ),
      table(
        ["Status", "Use it when"],
        ["Processed", "The item is done"],
        ["Business exception", "The data is wrong; a person needs to look"],
        ["IT exception", "Something technical failed; a retry may work"],
        ["Generic exception", "Anything else that failed"]
      ),
      note("Set a max auto-retry count on the queue. An IT exception then sends the item round again until the count runs out. Override it per flow in the action's advanced settings.")
    ),
    section(
      "stuck",
      "Items stuck in Processing",
      p("If the desktop flow crashes before Update work queue item, the item stays in Processing. Use a scheduled cloud flow to find items processing for too long and set them back to Queued or to an exception, and wrap the processing in [On block error](/guides/power-automate-desktop-error-handling) so failures are recorded.")
    )
  ],
  faqs: [
    {
      question: "Where are work queues stored?",
      answer: "In Dataverse tables in the environment, so they need an environment with Dataverse and count towards its storage."
    },
    {
      question: "Can cloud flows process work queue items?",
      answer: "Yes. Cloud flows can add, read and update items with the Dataverse connector, and can hand items to desktop flows. Desktop flows have the dedicated Process work queue items action."
    },
    {
      question: "How do I stop two bots taking the same item?",
      answer: "Process work queue items takes care of that. Each item it hands out is marked Processing, so other bots skip it."
    }
  ],
  relatedTools: ["parse-json-schema-generator"],
  relatedPatterns: [],
  relatedLinks: [{ href: "/guides/power-automate-desktop-machine-groups", label: "Machine groups" }, { href: "/guides/power-automate-desktop-error-handling", label: "Error handling" }, { href: "/guides/power-automate-hosted-rpa-hosted-machines", label: "Hosted machine groups" }],
  sources: [
    automateDoc("desktop-flows/work-queues", "Work queues overview"),
    automateDoc("desktop-flows/work-queues-process", "Process work queues")
  ]
};

export const desktopAlmGuide: Guide = {
  slug: "power-automate-desktop-alm-version-control",
  title: "Desktop flow ALM: solutions, environments and version control",
  shortTitle: "Desktop flow ALM and versions",
  description: "Move desktop flows from dev to test to production with solutions, what doesn't travel (machines, connections, custom actions), connection references for the cloud flow, and the save draft, publish, compare and restore features of desktop flow version control.",
  eyebrow,
  keywords: ["desktop flow solution", "desktop flow ALM", "desktop flow version control", "publish desktop flow", "compare desktop flow versions", "move desktop flow between environments"],
  published,
  updated: published,
  quickAnswer: "Build desktop flows inside a solution, together with the cloud flows that call them, and move the solution as managed to test and production. Machines and desktop flow connections don't move: each environment needs its own registered machines and connections, wired through connection references. From version 2.62, desktop flow version control adds Save draft, Publish, a version history, comparisons and restore, so changes don't reach production until you publish.",
  sections: [
    section(
      "solutions",
      "Desktop flows in solutions",
      ol(
        "Create a solution with your publisher in the dev environment.",
        "Create the desktop flow from inside the solution, or add an existing one with **Add existing > Automation > Desktop flow**.",
        "Add the cloud flows that call it. Their desktop flow action should use a connection reference.",
        "Export as managed and import into test, mapping the connection reference to a desktop flow connection there.",
        "Register machines or groups in each environment, because a machine belongs to one environment."
      ),
      p("See [connection references and environment variables](/guides/power-platform-connection-references-environment-variables) and [managed vs unmanaged solutions](/guides/power-platform-managed-vs-unmanaged-solutions).")
    ),
    section(
      "travel",
      "What travels and what doesn't",
      table(
        ["Item", "Moves with the solution?"],
        ["Desktop flow, with its UI elements and images", "Yes"],
        ["Cloud flow and connection reference", "Yes"],
        ["Environment variables (including credential variables)", "Yes; set values per environment"],
        ["Machines and machine groups", "No; set up per environment"],
        ["Desktop flow connections", "No; create in the target, then map"],
        ["Custom actions", "Not fully; upload per environment"],
        ["Work queues", "Yes, as solution components"]
      )
    ),
    section(
      "versions",
      "Version control",
      p("Desktop flow version control arrived with Power Automate for desktop 2.62 (November 2025). An admin turns it on per environment in the Power Platform admin center under **Settings > Product > Features**, and it can't be turned off once on. The environment and flow need the v2 schema."),
      table(
        ["Feature", "What it does"],
        ["Save draft", "Saves your work as the latest version without changing what runs"],
        ["Publish", "Makes a version the one the console and cloud flows run"],
        ["Version history", "Every draft and published version, with who and when"],
        ["Compare", "Shows added, removed and changed actions, subflows and variables between two versions"],
        ["Restore", "Makes an older version the latest draft"]
      ),
      note("Versions are stored in Dataverse, compressed, with no limit on how many. Custom security roles need the read component changeset payload privilege to view and restore versions.")
    )
  ],
  faqs: [
    {
      question: "Why doesn't my desktop flow run after importing the solution?",
      answer: "The target environment needs its own registered machine or group and a desktop flow connection, and the cloud flow's connection reference must be mapped to that connection."
    },
    {
      question: "Can I compare two versions of a desktop flow?",
      answer: "Yes, with version control turned on (version 2.62 and later). Flag one version with Compare this version in the version history, then pick the other."
    },
    {
      question: "Does saving a desktop flow change what runs in production?",
      answer: "With version control on, Save draft doesn't. Only Publish changes the version that runs. Without version control, saving changes the flow straight away."
    }
  ],
  relatedTools: ["deployment-settings-generator", "solution-layering-checklist-generator"],
  relatedPatterns: [],
  relatedLinks: [{ href: "/guides/power-platform-solutions-explained", label: "Solutions explained" }, { href: "/guides/power-automate-solution-aware-cloud-flows", label: "Solution-aware flows" }],
  sources: [
    automateDoc("desktop-flows/version-control", "Version control in Power Automate for desktop"),
    automateDoc("desktop-flows/manage-machines", "Manage machines")
  ]
};

export const desktopBuildGuides: Guide[] = [
  desktopVariablesGuide,
  uiElementsGuide,
  webAutomationGuide,
  excelAutomationGuide,
  desktopErrorHandlingGuide,
  subflowsLoopsGuide,
  desktopPowerFxGuide,
  imagesVirtualDesktopsGuide,
  customActionsGuide,
  credentialsGuide,
  workQueuesGuide,
  desktopAlmGuide
];
