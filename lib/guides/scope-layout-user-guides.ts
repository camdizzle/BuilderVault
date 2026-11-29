import { automateDoc, canvasDoc, code, learnDoc, note, ol, p, powerFxDoc, section, table, tool, ul, type Guide } from "./types";

// Checked on 2026-11-29 against Power Automate's "Use robust error handling" guidance, the Logic Apps
// "Handle errors and exceptions" article (Scope status and result()), "Create responsive layouts",
// "Building responsive canvas apps" and the Horizontal container reference, the Power Fx User function,
// and the Office 365 Users connection article and connector reference.

const published = "2026-11-29";

export const tryCatchScopeGuide: Guide = {
  slug: "power-automate-try-catch-finally-scope",
  title: "Try, catch and finally in Power Automate with Scope and result()",
  shortTitle: "Try, catch and finally with Scope",
  description: "How to build try, catch and finally blocks in a Power Automate cloud flow with Scope actions and Run after, find which step failed with result(), link to the failed run, and end the flow with the right status.",
  eyebrow: "Power Automate how-to",
  keywords: [
    "Power Automate try catch",
    "Power Automate Scope error handling",
    "Power Automate result function",
    "Power Automate run after has failed",
    "Power Automate get error message from scope",
    "Power Automate flow run URL"
  ],
  published,
  updated: published,
  quickAnswer: "Put the main steps in a Scope called Try. Add a second Scope called Catch and set its Run after to Try has failed and has timed out only. Inside Catch, filter result('Try') for items with the status Failed to find the step and its error, then log or notify, and end with Terminate set to Failed. Add a Finally scope that runs after Catch whether Catch succeeded, failed or was skipped.",
  sections: [
    section(
      "why",
      "Why use Scopes",
      p("By default, when an action fails, every action after it is skipped and the run is marked failed. Nobody hears about it unless they look at the run history, and Microsoft's own failure emails don't cover every failure. A Scope groups actions, so one Catch can handle a failure anywhere in the group instead of a Run after on every step."),
      table(
        ["Block", "Run after", "What goes in it"],
        ["**Try**", "The trigger or the previous step, is successful", "The real work"],
        ["**Catch**", "Try: has failed and has timed out", "Find the error, log it, tell someone"],
        ["**Finally**", "Catch: is successful, has failed and is skipped", "Clean-up that always runs, such as releasing a lock or updating a status"]
      )
    ),
    section(
      "build",
      "Build it",
      ol(
        "Add a **Scope** action, rename it **Try**, and move the main steps into it.",
        "Add a second Scope below it called **Catch**.",
        "On Catch, open **Settings**, or the menu and **Configure run after**. Tick **has failed** and **has timed out**, and clear **is successful**.",
        "Add a third Scope called **Finally**, with Run after on Catch set to **is successful**, **has failed** and **is skipped**.",
        "Save and test by forcing a failure, such as a Get item with an ID that doesn't exist."
      ),
      note("Catch is skipped when Try succeeds, which is why Finally needs **is skipped** ticked. Without it, Finally only runs when something went wrong.")
    ),
    section(
      "result",
      "Find the step that failed with result()",
      p("`result('Try')` returns an array with one item for each action at the top level of the Try scope, with its name, status, inputs, outputs and error. Filter it to the failed ones."),
      code(`Filter array
    From:  @{result('Try')}
    Condition (advanced mode):
    @equals(item()?['status'], 'Failed')`, "Failed actions in Try"),
      code(`// Name of the first failed action
first(body('Filter_array'))?['name']

// Its error message: one of these is usually filled in
first(body('Filter_array'))?['error']?['message']
first(body('Filter_array'))?['outputs']?['body']?['error']?['message']`, "Read the failure"),
      note("result() only returns top-level actions. A failure inside a Condition, Switch or Apply to each shows up as that container failing, not the action inside it. For deeper detail, add a Scope inside that container and call result() on it, or pass the container's name to result()."),
      tool("power-automate-expression-builder", "Build the expressions that read the failed action's name and message.")
    ),
    section(
      "link",
      "Link straight to the failed run",
      p("A notification is far more useful with a link to the run. workflow() returns the environment, flow and run IDs."),
      code(`concat(
  'https://make.powerautomate.com/environments/',
  workflow()?['tags']?['environmentName'],
  '/flows/',
  workflow()?['tags']?['logicAppName'],
  '/runs/',
  workflow()?['run']?['name']
)`, "Flow run URL in a Compose"),
      p("Put the run URL, the flow name from `workflow()?['tags']?['flowDisplayName']`, the failed action and its message into an email, a Teams message or a row in an error log list.")
    ),
    section(
      "end",
      "End with the right status",
      p("Once Catch has run, the flow would end as Succeeded, because the last steps worked. Add **Terminate** at the end of Catch with **Status** set to **Failed** and a short message, so the run history and any monitoring still show the failure."),
      ul(
        "Put Terminate at the end of Finally instead if you need Finally to run first. Terminate stops everything after it.",
        "For short network or throttling errors, set a retry policy on the action itself before relying on Catch. Microsoft recommends an exponential policy.",
        "Don't log every success. Microsoft warns that heavy custom logging adds actions and slows flows down."
      ),
      tool("error-handling-standards", "Agree on what every flow's Catch should log and who it should notify.")
    )
  ],
  faqs: [
    {
      question: "How do I do a try catch in Power Automate?",
      answer: "Put the steps in a Scope named Try, add a Scope named Catch below it, and set Catch's Run after to has failed and has timed out. Catch runs only when something in Try fails."
    },
    {
      question: "How do I get the error message from a failed Scope?",
      answer: "Use Filter array on result('Try') with the condition that item()?['status'] equals Failed. The failed action's name and error are in the filtered items."
    },
    {
      question: "Why does my flow show Succeeded after the Catch scope ran?",
      answer: "The run's status comes from the last actions, and those succeeded. End Catch with a Terminate action set to Failed."
    }
  ],
  relatedTools: ["power-automate-expression-builder", "error-handling-standards"],
  relatedPatterns: ["power-automate-try-catch-scope-error-handling"],
  relatedLinks: [
    { href: "/errors/actionfailed-no-dependent-actions-succeeded", label: "ActionFailed. No dependent actions succeeded" },
    { href: "/guides/power-automate-do-until-loop", label: "Do until loops, including retries" }
  ],
  sources: [
    automateDoc("guidance/coding-guidelines/error-handling", "Use robust error handling"),
    learnDoc("azure/logic-apps/error-exception-handling", "Handle errors and exceptions in Azure Logic Apps")
  ]
};

export const responsiveContainersGuide: Guide = {
  slug: "power-apps-responsive-layout-containers",
  title: "Responsive canvas apps in Power Apps with horizontal and vertical containers",
  shortTitle: "Responsive layouts with containers",
  description: "How to make a canvas app fit phones, tablets and desktops: turn off Scale to fit, lay screens out with horizontal and vertical containers, share space with Fill portions, and switch layouts at breakpoints with Parent.Size.",
  eyebrow: "Power Apps how-to",
  keywords: [
    "Power Apps responsive design",
    "Power Apps horizontal container",
    "Power Apps vertical container",
    "Power Apps Scale to fit",
    "Power Apps ScreenSize breakpoints",
    "Power Apps Fill portions"
  ],
  published,
  updated: published,
  quickAnswer: "In Settings, Display, turn off Scale to fit, Lock aspect ratio and Lock orientation. Fill the screen with a container set to Parent.Width and Parent.Height, then nest horizontal and vertical containers inside it instead of placing controls by X and Y. Share space with Fill portions, and change the layout on small screens with Parent.Size, for example by switching a container's direction to vertical on phones.",
  sections: [
    section(
      "setup",
      "Step 1: turn off scaling",
      p("By default an app is drawn at one size and scaled to fit the screen, so a tablet app looks tiny on a phone and huge on a big monitor. In **Settings**, **Display**, turn off **Scale to fit**, **Lock aspect ratio** and **Lock orientation**. The screen then takes the size of the window or device."),
      code(`// Screen.Width and Screen.Height (the defaults)
Max(App.Width, App.MinScreenWidth)
Max(App.Height, App.MinScreenHeight)`, "Screen size formulas"),
      note("The Studio canvas doesn't show responsive behaviour. Preview and resize the browser window, or publish and open the app on a phone.")
    ),
    section(
      "containers",
      "Step 2: lay out with containers",
      p("Horizontal and vertical containers place their children for you, so you never set X and Y inside them. Start with one container that fills the screen, then nest more inside it."),
      code(`// conMain: fills the screen
X: 0    Y: 0
Width:  Parent.Width
Height: Parent.Height

// Inside conMain (horizontal):
//   conNav  (vertical)  Fill portions 1
//   conBody (vertical)  Fill portions 3`, "A sidebar layout"),
      table(
        ["Setting", "What it does"],
        ["**Direction**", "Lays children out side by side or stacked"],
        ["**Justify**", "Places children along the direction: Start, Center, End or Space Between"],
        ["**Align**", "Places children across it. Stretch makes them fill the container"],
        ["**Gap**", "Space between children, in pixels"],
        ["**Wrap**", "Moves children to a new row when they don't fit"],
        ["**Fill portions** (on a child)", "How much of the spare space it gets. 1 and 3 split it a quarter and three quarters"],
        ["**Minimum width** (on a child)", "The smallest it shrinks to"],
        ["**Overflow**", "Scroll or Hide when the children don't fit"]
      ),
      p("New screens can start from the **Split-screen** or **Sidebar** layouts on the Layout tab, which are already built from containers.")
    ),
    section(
      "breakpoints",
      "Step 3: change the layout at breakpoints",
      p("A screen's **Size** property is 1 to 4, named ScreenSize.Small, Medium, Large and ExtraLarge. It comes from comparing the screen width with **App.SizeBreakpoints**, which is [600, 900, 1200] in tablet apps and [1200, 1800, 2400] in phone apps."),
      code(`// conMain.Direction: stack on phones
If(Parent.Size = ScreenSize.Small, LayoutDirection.Vertical, LayoutDirection.Horizontal)

// conNav.Visible: hide the sidebar on phones
Parent.Size >= ScreenSize.Medium

// A width that changes with size
Parent.Width * Switch(Parent.Size, ScreenSize.Small, 1, ScreenSize.Medium, 0.5, 0.33)`, "Breakpoint formulas"),
      p("Inside a container, Parent refers to the container. Use the screen's name, such as `scrHome.Size`, when the formula is several levels deep.")
    ),
    section(
      "gotchas",
      "Things that go wrong",
      table(
        ["Problem", "Cause and fix"],
        ["Formulas on X, Y, Width or Height reset to numbers", "Dragging a control overwrites them. Avoid dragging once you use formulas"],
        ["Controls can't be dragged inside a container", "That's by design. Use the container's settings, and reorder in the Tree view"],
        ["Children vanish on a small screen with Justify set to Center or End", "Use Start or Space Between when the container scrolls"],
        ["Align on children is ignored", "Wrap is on, and Wrap overrides Align"],
        ["A data table, chart or Add picture control won't go in", "Those aren't supported in layout containers. Place them outside"]
      ),
      p("Galleries still need formulas for their template: use `Parent.TemplateWidth` for controls inside the template.")
    )
  ],
  faqs: [
    {
      question: "How do I make a Power Apps canvas app responsive?",
      answer: "Turn off Scale to fit, Lock aspect ratio and Lock orientation in Settings, Display. Then build screens from horizontal and vertical containers sized to Parent.Width and Parent.Height, and adjust the layout with Parent.Size."
    },
    {
      question: "What are the screen size breakpoints in Power Apps?",
      answer: "App.SizeBreakpoints is [600, 900, 1200] by default in tablet apps, which gives ScreenSize.Small, Medium, Large and ExtraLarge. Phone apps use [1200, 1800, 2400]. You can change the values."
    },
    {
      question: "Why doesn't my layout change in Power Apps Studio?",
      answer: "The authoring canvas doesn't respond to sizing formulas. Preview the app and resize the browser window, or open the published app on another device."
    }
  ],
  relatedTools: ["power-apps-naming-linter", "power-apps-color-token-generator", "power-fx-formatter"],
  relatedPatterns: ["responsive-canvas-app-layout-containers"],
  relatedLinks: [{ href: "/guides/power-apps-component-libraries", label: "Component libraries" }],
  sources: [
    canvasDoc("build-responsive-apps", "Building responsive canvas apps"),
    canvasDoc("create-responsive-layout", "Create responsive layouts in canvas apps"),
    canvasDoc("controls/control-horizontal-container", "Horizontal container control")
  ]
};

export const currentUserGuide: Guide = {
  slug: "power-apps-current-user-user-office365users-dataverse",
  title: "Get the current user in Power Apps: User(), Office 365 Users or the Dataverse Users table",
  shortTitle: "Get the current user's details",
  description: "Which way to get the signed-in user's name, email, photo, job title, manager or Dataverse record in a canvas app, what each one returns, and how to load it once so the app stays fast.",
  eyebrow: "Power Apps how-to",
  keywords: [
    "Power Apps current user",
    "Power Apps User().Email",
    "Office365Users MyProfileV2",
    "Power Apps get manager",
    "Power Apps Dataverse current user",
    "User().EntraObjectId"
  ],
  published,
  updated: published,
  quickAnswer: "Use User() for the name, email, photo and Entra object ID. It needs no connection. Use the Office 365 Users connector and its MyProfileV2 function for job title, department, office and manager. In a Dataverse app, look up the Users table when you need the user's record for lookups or security. Load what you need once in a named formula or App.OnStart rather than calling it on every control.",
  sections: [
    section(
      "compare",
      "Which one to use",
      table(
        ["Source", "Gives you", "Needs"],
        ["**User()**", "FullName, Email, Image, EntraObjectId", "Nothing"],
        ["**Office 365 Users**", "Job title, department, office, phone, manager, direct reports, other people's profiles", "The Office 365 Users connection"],
        ["**Dataverse Users table**", "The user's row, for lookup columns, business unit and owner fields", "Dataverse"],
        ["**Your own table**", "App-specific details, such as role or region", "A list or table keyed on email"]
      )
    ),
    section(
      "user",
      "User()",
      code(`lblHello.Text:   "Hi " & User().FullName
imgMe.Image:     User().Image
// Store and compare in lower case
UserEmail = Lower(User().Email);`, "User()"),
      ul(
        "`User().Email` returns the user's UPN, the sign-in name, not necessarily their SMTP address. In most organisations they match. Where they don't, match on the UPN or use the Entra object ID.",
        "`User().EntraObjectId` is a GUID that never changes, even if the user's name or email does. It's the safest key for your own tables.",
        "The details are those of the Power Apps account, which may differ from what Office 365 shows."
      )
    ),
    section(
      "o365",
      "Office 365 Users",
      p("Add the **Office 365 Users** data source. Use the V2 actions, which return the profile with property names such as displayName, jobTitle and mail."),
      code(`// A named formula: called once, when first used
MyProfile = Office365Users.MyProfileV2();

lblTitle.Text:   MyProfile.jobTitle
lblDept.Text:    MyProfile.department

// The user's manager
MyManager = Office365Users.ManagerV2(User().Email);
lblManager.Text: MyManager.displayName`, "Profile and manager"),
      ul(
        "ManagerV2 fails when the user has no manager, such as a CEO or a guest. Wrap it in IfError, or check for blank before you use it.",
        "UserProfileV2 takes someone else's email or ID, which suits a people picker or a gallery of requesters.",
        "Each call is a request to the service. Don't call it inside a gallery template for every row. Collect the profiles you need once."
      ),
      code(`MyManager = IfError(Office365Users.ManagerV2(User().Email), Blank());`, "No manager")
    ),
    section(
      "dataverse",
      "The Dataverse Users table",
      p("When the app writes to a Dataverse lookup to the Users table, or filters on Owner, you need the user's row, not their email."),
      code(`MyUserRow = LookUp(Users, 'User Name' = User().Email);

// Set a lookup column to the current user
Patch(Requests, Defaults(Requests), { Title: txtTitle.Text, 'Assigned To': MyUserRow })

// My own records
Filter(Requests, Owner = MyUserRow)`, "Find the user's row"),
      p("'User Name' holds the UPN, which is what User().Email returns. Primary Email holds the mailbox address and may not match.")
    ),
    section(
      "speed",
      "Load it once",
      p("Calling the connector from many controls slows the app and adds requests. Named formulas, defined in **App.Formulas**, are worked out when first needed and kept up to date. Use them for user details that don't change during a session. Use App.OnStart and Set only when the value must be ready before the first screen."),
      tool("onstart-to-named-formulas", "Move user lookups out of App.OnStart into named formulas.")
    )
  ],
  faqs: [
    {
      question: "How do I get the current user's email in Power Apps?",
      answer: "Use User().Email. It returns the user's UPN, which usually matches their email address. Store it with Lower() so comparisons don't depend on case."
    },
    {
      question: "How do I get the current user's manager in Power Apps?",
      answer: "Add the Office 365 Users connector and call its ManagerV2 function with User().Email, then read displayName from the result. Wrap it in IfError for users who have no manager."
    },
    {
      question: "What's the difference between User() and the Office 365 Users profile?",
      answer: "User() needs no connection and returns the name, email, photo and Entra object ID. MyProfileV2 needs the Office 365 Users connection and adds job title, department, office and phone numbers."
    }
  ],
  relatedTools: ["onstart-to-named-formulas", "power-fx-formatter", "patch-formula-builder"],
  relatedPatterns: ["power-apps-current-user-profile-cache", "dataverse-current-user-row-canvas-app", "power-automate-get-manager-approval-route"],
  relatedLinks: [{ href: "/guides/power-apps-choice-lookup-person-columns", label: "Choice, lookup and person columns" }],
  sources: [
    powerFxDoc("reference/function-user", "User function"),
    canvasDoc("connections/connection-office365-users", "Connect to Office 365 Users from Power Apps"),
    learnDoc("connectors/office365users", "Office 365 Users connector reference")
  ]
};
