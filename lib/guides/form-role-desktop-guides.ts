import { automateDoc, canvasDoc, code, learnDoc, note, ol, p, section, table, tool, ul, type Guide } from "./types";

// Checked on 2026-11-29 against "Understand SharePoint forms integration" (Power Apps) and "Create your first
// custom form" (SharePoint dev docs); the Dataverse security roles pattern on this site and Microsoft's notes on
// role assignment; and the Power Automate desktop flow articles (introduction, install, requirements, getting
// started, trigger desktop flows from cloud flows, run unattended desktop flows).

const published = "2026-11-29";

export const sharePointListFormGuide: Guide = {
  slug: "power-apps-customize-sharepoint-list-form",
  title: "Customize a SharePoint list form with Power Apps",
  shortTitle: "Customize a SharePoint list form",
  description: "How to replace a SharePoint list's built-in form with a Power Apps form: what the SharePointIntegration control does, how saving and cancelling work, how to show or hide fields, who can use the form, and when the built-in form is the better choice.",
  eyebrow: "Power Apps how-to",
  keywords: [
    "customize SharePoint list form Power Apps",
    "SharePointIntegration control",
    "Power Apps SharePoint form OnSave",
    "RequestHide Power Apps",
    "SharePointIntegration.Selected",
    "SharePoint custom form permissions"
  ],
  published,
  updated: published,
  quickAnswer: "Open the list and select Integrate, Power Apps, Customize forms. Power Apps opens a form wired to the list through the SharePointIntegration control, whose OnNew, OnView, OnEdit, OnSave and OnCancel run the matching form functions. Change the fields and formulas, keep those actions and RequestHide() in the form's OnSuccess, then save and select Publish to SharePoint.",
  sections: [
    section(
      "first",
      "Before you start: do you need Power Apps?",
      p("The built-in list form can already hide fields with conditional formulas and arrange sections with JSON. Use Power Apps when you need more than that, such as cascading choices, rules that look up other lists, several screens, or your own validation messages."),
      p("The [conditional fields pattern](/patterns/sharepoint-list-form-conditional-fields-formula) shows how far the built-in form goes.")
    ),
    section(
      "create",
      "Create the form",
      ol(
        "Open the list in SharePoint or Microsoft Lists.",
        "Select **Integrate**, **Power Apps**, **Customize forms**.",
        "In Power Apps Studio, expand the containers in the Tree view and select the form, **SharePointForm1**.",
        "Use **Edit fields** to choose and order the fields. Leave the form's **DataSource** set to the list.",
        "Save, then select **Publish to SharePoint**. Test new, view, edit, save and cancel from the list."
      ),
      p("New forms use a responsive layout inside containers. The form's columns change with the width of the panel, so keep the generated sizing formulas rather than typing fixed numbers.")
    ),
    section(
      "integration",
      "How the SharePointIntegration control works",
      table(
        ["Property", "Runs when", "Generated formula"],
        ["**OnNew**", "The user selects New", "`NewForm(SharePointForm1)`"],
        ["**OnView**", "The user opens an item", "`ViewForm(SharePointForm1)`"],
        ["**OnEdit**", "The user selects Edit", "`EditForm(SharePointForm1)`"],
        ["**OnSave**", "The user selects Save", "`SubmitForm(SharePointForm1)`"],
        ["**OnCancel**", "The user selects Cancel", "`ResetForm(SharePointForm1)`"]
      ),
      code(`// SharePointForm1.Item
If(
    IsBlank(SharePointIntegration.Selected),
    First('Requests'),
    SharePointIntegration.Selected
)

// SharePointForm1.OnSuccess: hide only after a good save
ResetForm(Self); RequestHide()`, "Item and OnSuccess"),
      ul(
        "Put logic that must run before the form appears in OnNew, OnView or OnEdit. OnStart and OnVisible don't run each time a form opens, and SharePointIntegration's values may not be ready there.",
        "SharePointIntegration's properties only have values when the form runs in SharePoint, not in Studio.",
        "Use the form's **OnFailure** and its **Error** property to show a failed save. Don't call RequestHide there.",
        "Don't put Launch() or similar actions in OnNew or OnView. They can run in the background while the form is hidden."
      )
    ),
    section(
      "fields",
      "Show, hide and default fields",
      code(`// A data card's Visible: only for hardware requests
DataCardValue_Category.Selected.Value = "Hardware"

// Required only when it's shown
DataCardValue_Category.Selected.Value = "Hardware"     // the card's Required

// Default a person column to the current user on new items
If(SharePointForm1.Mode = FormMode.New,
   { Claims: "i:0#.f|membership|" & Lower(User().Email),
     DisplayName: User().FullName, Email: User().Email },
   Parent.Default)`, "Card formulas"),
      p("Unlock a data card before changing its properties. The card names, such as DataCardValue_Category, differ in every form, so pick yours from the Tree view.")
    ),
    section(
      "state",
      "Things that catch people out",
      table(
        ["Problem", "Fix"],
        ["A variable set from Selected shows old values", "In OnView, look the item up again: `LookUp('Requests', ID = SharePointIntegration.SelectedListItemID)`"],
        ["Collections keep old rows between items", "The session stays open. Clear them in OnView, OnNew and OnEdit"],
        ["Changes don't appear in the list", "Only the published version shows. Select Publish to SharePoint again"],
        ["Two forms on the screen and the wrong one saves", "Set a variable in OnNew, OnView and OnEdit, and submit the matching form in OnSave"]
      )
    ),
    section(
      "access",
      "Who can use it, and how to go back",
      ul(
        "You can't share the form like an app. Everyone with at least Read or Restricted View on the list gets it.",
        "People with permission only on certain items, and not the list, can't open the custom form.",
        "To go back to the built-in form, open the list's settings, then **Form settings**, and choose **Use the default SharePoint form**.",
        "There's no automatic way to move a custom form to another site or environment. Plan to rebuild or copy it by hand."
      ),
      tool("power-fx-formatter", "Tidy long card formulas before you paste them back into the form.")
    )
  ],
  faqs: [
    {
      question: "How do I customize a SharePoint list form with Power Apps?",
      answer: "Open the list and select Integrate, Power Apps, Customize forms. Edit the form in Power Apps Studio, then save and select Publish to SharePoint."
    },
    {
      question: "Why does my custom SharePoint form not close after saving?",
      answer: "The form's OnSuccess must call RequestHide(), for example ResetForm(Self); RequestHide(). Keep it in OnSuccess so the form only closes after a successful save."
    },
    {
      question: "How do I remove a Power Apps custom form from a SharePoint list?",
      answer: "Open the list settings, select Form settings, choose Use the default SharePoint form and save. You can also delete the custom form there."
    }
  ],
  relatedTools: ["power-fx-formatter", "patch-sharepoint-columns-cheat-sheet"],
  relatedPatterns: ["sharepoint-list-form-conditional-fields-formula", "power-apps-form-mode-new-edit-view"],
  relatedLinks: [
    { href: "/guides/power-apps-choice-lookup-person-columns", label: "Choice, lookup and person columns" },
    { href: "/guides/build-first-canvas-app-sharepoint-list", label: "Build a first canvas app on a SharePoint list" }
  ],
  sources: [
    canvasDoc("sharepoint-form-integration", "Understand SharePoint forms integration"),
    learnDoc("sharepoint/dev/business-apps/power-apps/get-started/create-your-first-custom-form", "Create your first custom form")
  ]
};

export const securityRolesCanvasGuide: Guide = {
  slug: "power-apps-dataverse-security-roles-canvas-app",
  title: "Use Dataverse security roles in a canvas app",
  shortTitle: "Dataverse security roles in canvas apps",
  description: "How Dataverse security roles protect a canvas app's data, how to read the signed-in user's roles in Power Fx to show or hide screens and buttons, why roles from teams are missed, and why hiding a button isn't security.",
  eyebrow: "Dataverse how-to",
  keywords: [
    "Power Apps check security role",
    "Dataverse security role canvas app",
    "systemuserroles_association Power Apps",
    "Power Apps hide button by role",
    "Power Apps admin screen security",
    "Dataverse team security roles"
  ],
  published,
  updated: published,
  quickAnswer: "Security roles decide what a user can read and change in Dataverse, whatever the app shows. To change the app itself, look up the user's row in Users, read its Security Roles relationship, and turn the role names into true or false named formulas for Visible and DisplayMode. That only sees roles given to the user directly, not through a team, and it's for convenience. The roles' table privileges are the real protection.",
  sections: [
    section(
      "two",
      "Two different jobs",
      table(
        ["Job", "Done by", "If you skip it"],
        ["Stop people reading or changing data", "Table privileges in the security role", "Anyone can reach the data, through this app or another"],
        ["Show each user only what they can use", "Formulas in the app that read the roles", "Users see buttons that fail when pressed"]
      ),
      note("Hiding a screen or button doesn't protect anything. A user can open the table in another app, a flow or the API. Set the privileges on the role first, then tidy the app.")
    ),
    section(
      "roles",
      "Set up roles for the app",
      ol(
        "Create a custom role for each kind of user, such as Request User and Request Approver, rather than relying on System Administrator.",
        "Give each role the table privileges it needs, such as Read and Create on Requests for users, and Write for approvers.",
        "Assign the roles to users, or to a Microsoft Entra group team so membership is managed in one place.",
        "When you share the app, pick the roles in the share panel."
      )
    ),
    section(
      "read",
      "Read the user's roles in Power Fx",
      p("Add the **Users** table as a data source. Its many-to-many relationship to Security Roles is available on the user's row."),
      code(`// App.Formulas
MyUserRow = LookUp(Users, 'User Name' = User().Email);

MyRoles = Concat(
    MyUserRow.'Security Roles (systemuserroles_association)',
    Name,
    ";"
);

IsApprover = "Request Approver" in MyRoles;
IsAdmin    = "System Administrator" in MyRoles || "Request Admin" in MyRoles;`, "Role flags"),
      code(`// Approve button
Visible:      IsApprover
// or keep it visible but disabled
DisplayMode:  If(IsApprover, DisplayMode.Edit, DisplayMode.Disabled)

// Admin screen OnVisible
If(Not(IsAdmin), Navigate(scrHome, ScreenTransition.None))`, "Use the flags"),
      ul(
        "'User Name' holds the UPN, which is what User().Email returns. Some apps match on 'Primary Email' instead, which works where the two are the same.",
        "`in` on a joined string is a simple contains test. Give roles names that don't contain each other, or check the role table directly with CountRows and Filter.",
        "Named formulas are worked out once and reused, so the lookup doesn't run on every control."
      ),
      tool("onstart-to-named-formulas", "Move role checks out of App.OnStart into named formulas.")
    ),
    section(
      "teams",
      "Roles through teams aren't in that list",
      p("The relationship above only holds roles assigned to the user directly. If roles come from a team, including a Microsoft Entra group team, the user can have the privileges but the app's check says no."),
      ul(
        "Check team membership too: read the user's Teams relationship and test for the team name.",
        "Or keep a small table of app permissions keyed on the user, managed by an admin.",
        "Or test what the user can actually do, such as `DataSourceInfo(Requests, DataSourceInfo.EditPermission)`, which reflects all their roles."
      ),
      code(`// Can this user edit Requests at all?
CanEditRequests = DataSourceInfo(Requests, DataSourceInfo.EditPermission);`, "Ask the table")
    ),
    section(
      "test",
      "Test with real accounts",
      ul(
        "Test with a user who has only the basic role. Admins see everything, so testing as yourself proves little.",
        "Try the hidden actions another way, such as opening the table in a model-driven app, and check they fail.",
        "Role changes can take a little while to reach a session. Sign out and back in after changing a test user's roles."
      )
    )
  ],
  faqs: [
    {
      question: "How do I check a user's security role in a canvas app?",
      answer: "Look up the user in the Users table, then read the 'Security Roles (systemuserroles_association)' relationship, for example with Concat to join the role names, and test for the role you need."
    },
    {
      question: "Why doesn't my role check work for some users?",
      answer: "The relationship only lists roles assigned directly. Roles that come from a team aren't included. Check the user's teams as well, or test permissions with DataSourceInfo."
    },
    {
      question: "Is hiding a button by role enough to secure a Power Apps app?",
      answer: "No. The data is protected by the table privileges in the user's security roles. Hiding a button only tidies the app."
    }
  ],
  relatedTools: ["onstart-to-named-formulas", "dataverse-table-naming-helper", "power-fx-formatter"],
  relatedPatterns: ["check-dataverse-security-role-in-canvas-app", "dataverse-current-user-row-canvas-app"],
  relatedLinks: [
    { href: "/examples/dataverse-security-roles-examples", label: "Dataverse security role examples" },
    { href: "/guides/power-apps-current-user-user-office365users-dataverse", label: "Get the current user's details" },
    { href: "/errors/principal-user-is-missing-privilege-dataverse", label: "Principal user is missing privilege" },
    { href: "/guides/share-power-apps-canvas-app", label: "Share a canvas app" }
  ],
  sources: [
    learnDoc("power-platform/admin/security-roles-privileges", "Security roles and privileges"),
    learnDoc("power-platform/power-fx/reference/function-datasourceinfo", "DataSourceInfo function")
  ]
};

export const desktopFlowsBasicsGuide: Guide = {
  slug: "power-automate-desktop-flows-getting-started",
  title: "Power Automate for desktop: getting started with desktop flows",
  shortTitle: "Desktop flows: getting started",
  description: "What desktop flows are, which account and Windows edition you need, how to install Power Automate for desktop, how to build and run a first flow, how a cloud flow starts one, and the difference between attended and unattended runs.",
  eyebrow: "Power Automate how-to",
  keywords: [
    "Power Automate Desktop",
    "Power Automate for desktop getting started",
    "desktop flow vs cloud flow",
    "attended vs unattended desktop flow",
    "run desktop flow from cloud flow",
    "Power Automate Desktop free"
  ],
  published,
  updated: published,
  quickAnswer: "Desktop flows automate apps and websites on a Windows PC by clicking, typing and reading the screen. Install Power Automate for desktop from the Microsoft Store or the MSI installer, sign in, select New flow and build it from actions or the recorder. Running it yourself on your PC is free with a Microsoft or work account. Starting it from a cloud flow needs a premium licence, and running it with nobody signed in needs the Process plan.",
  sections: [
    section(
      "what",
      "Desktop flow or cloud flow?",
      table(
        ["", "Cloud flow", "Desktop flow"],
        ["Runs on", "Microsoft's cloud", "A Windows PC or server"],
        ["Works with", "Services through connectors", "Any app, website, file or folder on that machine, through its screen"],
        ["Best for", "Anything that has a connector or API", "Old systems, desktop apps and sites with no API"]
      ),
      p("Use a cloud flow when a connector exists. It's faster and less fragile. Reach for a desktop flow when the only way in is the screen, and start it from a cloud flow when it needs to run on a schedule or after an event.")
    ),
    section(
      "accounts",
      "Accounts, licences and Windows",
      table(
        ["Sign in with", "What you get"],
        ["A Microsoft account", "Build and run flows on your own PC at no extra cost. Flows are saved to your OneDrive"],
        ["A work or school account", "The same at no extra cost, saved in your default environment, which needs a Dataverse database"],
        ["A premium (attended RPA) licence", "Start desktop flows from cloud flows, premium connectors, sharing and monitoring"],
        ["The Process plan", "Unattended runs, with nobody signed in to the machine"]
      ),
      ul(
        "It runs on Windows 10 and 11 (Home, Pro and Enterprise) and Windows Server 2016 to 2025. ARM devices aren't supported.",
        "On Windows Home you can build flows but can't start them from the cloud."
      )
    ),
    section(
      "install",
      "Install it",
      table(
        ["", "Microsoft Store", "MSI installer"],
        ["Admin rights", "Not needed", "Needed"],
        ["Updates", "Automatic", "Manual, or automatic if set up"],
        ["Machine runtime, for connecting the PC to the cloud", "Not included", "Included as an option"]
      ),
      p("You can't have both versions installed. For a PC that cloud flows will run on, use the MSI and tick the machine runtime app, then register the machine in Power Automate.")
    ),
    section(
      "first",
      "Build a first flow",
      ol(
        "Open Power Automate for desktop and select **New flow**. Name it and select **Create**.",
        "Drag actions from the Actions pane, such as **Get files in folder**, **For each**, **Copy file** and **Write text to file**.",
        "Use the **recorder** to capture clicks and typing in an app or a website, then tidy the recorded steps.",
        "Select **Run** to test, and watch the Variables pane to see values as it goes.",
        "Save. The **Examples** tab in the console has ready-made flows you can copy and learn from."
      ),
      code(`Get files in folder   Folder: %Documents%   -> %Files%
For each %CurrentItem% in %Files%
    Copy file   %CurrentItem%  to  D:\\Backup
    Write text to file   D:\\Backup\\log.txt   %CurrentItem.FullName%   (append)
End`, "A backup flow, as it reads in the designer"),
      note("Variables are written between percent signs, such as %Files%. Mark variables that hold passwords as sensitive so their values are hidden in logs.")
    ),
    section(
      "cloud",
      "Start it from a cloud flow",
      ol(
        "Register the PC as a machine. Install the machine runtime app and sign in.",
        "In a cloud flow, add **Run a flow built with Power Automate for desktop**.",
        "Create a desktop flow connection to the machine, with a Windows account that can sign in to it.",
        "Choose **Attended** or **Unattended**, pick the desktop flow and fill in its input variables.",
        "Use its output variables in later steps of the cloud flow."
      ),
      ul(
        "Inputs to a desktop flow can be up to 2 MB.",
        "One connection can start up to 70 desktop flow runs a minute."
      )
    ),
    section(
      "unattended",
      "Attended and unattended runs",
      table(
        ["", "Attended", "Unattended"],
        ["Someone signed in", "Yes, the flow runs in their session", "No. Power Automate signs in, runs the flow and signs out"],
        ["Licence", "Premium attended", "Process plan"],
        ["Needs", "An unlocked session", "No other sessions on Windows 10 and 11, not even a locked one"]
      ),
      ul(
        "Unattended runs use a remote desktop session, so the account needs to be in the machine's Remote Desktop Users group.",
        "The screen resolution in that session can differ from the one you built on, so elements may not be found. Build at the same resolution where you can.",
        "Unattended flows can't run with elevated, administrator rights."
      )
    ),
    section(
      "errors",
      "Common errors",
      table(
        ["Error", "See"],
        ["Failed to get UI element", "[The error page](/errors/action-failed-failed-to-get-ui-element-desktop-flow)"],
        ["Failed to assume control of Microsoft Edge", "[The error page](/errors/failed-to-assume-control-of-microsoft-edge-desktop-flow)"],
        ["Session creation timed out", "[The error page](/errors/sessioncreationtimeout-desktop-flow)"],
        ["Logon type has not been granted", "[The error page](/errors/logon-type-has-not-been-granted-desktop-flow)"],
        ["Credentials invalid", "[The error page](/errors/windowsidentityincorrect-credentials-invalid-desktop-flow)"],
        ["Remote desktop app consent required", "[The error page](/errors/msentraremotedesktopappconsentrequired-desktop-flow)"]
      )
    )
  ],
  faqs: [
    {
      question: "Is Power Automate for desktop free?",
      answer: "Building and running desktop flows yourself on your own Windows PC is available at no extra cost with a Microsoft account or a work or school account. Starting them from cloud flows needs a premium licence, and unattended runs need the Process plan."
    },
    {
      question: "What's the difference between attended and unattended desktop flows?",
      answer: "Attended flows run in a session where someone is signed in. Unattended flows run with nobody signed in: Power Automate signs in to the machine, runs the flow and signs out."
    },
    {
      question: "Can I trigger a desktop flow from a cloud flow on Windows Home?",
      answer: "No. On Windows 10 Home and Windows 11 Home you can build and run desktop flows, but not start them from the cloud."
    }
  ],
  relatedTools: ["recurrence-schedule-planner", "power-automate-expression-builder"],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/create-first-power-automate-cloud-flow", label: "Create your first cloud flow" },
    { href: "/guides/power-automate-try-catch-finally-scope", label: "Try, catch and finally with Scope" }
  ],
  sources: [
    automateDoc("desktop-flows/introduction", "Introduction to desktop flows"),
    automateDoc("desktop-flows/install", "Install Power Automate"),
    automateDoc("desktop-flows/requirements", "Prerequisites and limitations"),
    automateDoc("desktop-flows/trigger-desktop-flows", "Trigger desktop flows from cloud flows"),
    automateDoc("desktop-flows/run-unattended-desktop-flows", "Run unattended desktop flows")
  ]
};
