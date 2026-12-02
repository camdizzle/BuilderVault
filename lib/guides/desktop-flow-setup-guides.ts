import { automateDoc, code, learnDoc, note, ol, p, section, table, ul, type Guide } from "./types";

// Desktop flow guides, part 1: installing, machines, connections, running from the cloud, queues and hosted RPA.
// Checked on 2026-12-02 against Microsoft's Power Automate desktop flow articles: install, requirements,
// manage machines, manage machine groups, desktop flow connections, trigger desktop flows from cloud flows,
// run unattended desktop flows, run sequentially, run concurrently, best practices, monitor desktop flow runs,
// hosted RPA overview, hosted machines and premium features, plus the desktop flow troubleshooting articles.

const published = "2026-12-02";
const eyebrow = "Desktop flows how-to";

const gettingStarted = { href: "/guides/power-automate-desktop-flows-getting-started", label: "Getting started with desktop flows" };

export const desktopInstallGuide: Guide = {
  slug: "power-automate-desktop-install-requirements",
  title: "Install Power Automate for desktop: MSI vs Microsoft Store, requirements and updates",
  shortTitle: "Install Power Automate for desktop",
  description: "Which installer to use for Power Automate for desktop, the Windows editions and hardware it needs, the machine runtime app, .NET, browser extensions, updates, and why you shouldn't bake it into a VM image.",
  eyebrow,
  keywords: ["install Power Automate for desktop", "Power Automate desktop MSI vs Microsoft Store", "Power Automate desktop requirements", "machine runtime app", "Power Automate desktop Windows Home", "Power Automate desktop browser extension"],
  published,
  updated: published,
  quickAnswer: "Use the MSI installer on any machine that will run flows from the cloud, because only the MSI includes the machine runtime app that registers the machine. Use the Microsoft Store version only on a personal PC where you don't have admin rights. You can't have both installed. You need 64-bit or 32-bit Windows 10 or 11 Pro or Enterprise, or Windows Server 2016 or later, for cloud runs. Windows Home can build and run flows locally but can't be triggered from the cloud. ARM devices aren't supported.",
  sections: [
    section(
      "which",
      "MSI or Microsoft Store?",
      table(
        ["", "MSI installer", "Microsoft Store"],
        ["Admin rights to install", "Needed", "Not needed"],
        ["Machine runtime app (to register the machine)", "Included as an option", "Not included"],
        ["Updates", "Manual, or automatic from version 2.54 if you configure them", "Automatic"],
        ["Silent install for IT", "Yes", "No"],
        ["Typical use", "Work machines that run flows from the cloud", "A personal PC with no admin rights"]
      ),
      p("You can't install both versions on one machine. To switch, uninstall the one you have first. To check which you've got, open **Settings > Apps**: **Power Automate for desktop** is the MSI version, and plain **Power Automate** is the Store version."),
      note("An admin can add the machine runtime app from the MSI alongside a Store install of the designer. That's the only supported mix.")
    ),
    section(
      "requirements",
      "What the machine needs",
      table(
        ["", "Minimum", "Recommended"],
        ["Processor", "1.00 GHz, 2 cores (4 for unattended)", "1.60 GHz, 2 cores (4 for unattended)"],
        ["Memory", "2 GB", "4 GB"],
        ["Disk", "1 GB", "2 GB"]
      ),
      ul(
        "Windows 10 or 11 (Home, Pro or Enterprise), or Windows Server 2016, 2019, 2022 or 2025. ARM processors aren't supported.",
        "A keyboard, internet access, TLS 1.2, and the Power Automate URLs and IP addresses open on your firewall or proxy.",
        "For a work or school account, an environment with a Dataverse database. Desktop flows are stored there.",
        "These figures don't include the apps your flow automates. Size the machine for those too."
      ),
      table(
        ["What you want to do", "Windows Home", "Pro, Enterprise or Server"],
        ["Build flows and run them yourself", "Yes", "Yes"],
        ["Start them from a cloud flow, attended or unattended", "No", "Yes"],
        ["See runs and logs in the portal", "Yes", "Yes"]
      )
    ),
    section(
      "steps",
      "Install with the MSI",
      ol(
        "Download the installer from Microsoft's Install Power Automate page and run it as an administrator.",
        "Keep **Power Automate for desktop** selected. Also select **Machine-runtime app** if this machine will run flows from the cloud.",
        "Select the Java option only if you automate Java applets, and close Java apps first.",
        "Accept the terms and select **Install**.",
        "Open Power Automate for desktop, sign in, and pick the environment you want to build in.",
        "Install and turn on the browser extension for Edge, Chrome or Firefox if you'll automate websites. The installer offers links, or use **Tools > Browser extensions** in the designer."
      ),
      p("From version 2.69 the MSI needs the .NET 10 runtime and downloads it for you. If that fails behind a proxy, download the x64 and x86 runtimes by hand, install both, and run the installer again. The x86 one is needed even on 64-bit Windows.")
    ),
    section(
      "vm",
      "Virtual machines and images",
      ul(
        "Don't install Power Automate for desktop into a base VM image. Registration details can be copied into every VM built from it, which causes unexpected behaviour. Install it on each machine after imaging, with a script if you need to automate it.",
        "Don't clone a VM after the machine runtime is installed and registered. Each clone looks like the same machine.",
        "On multi-session Windows, plan about 4 cores and 4 GB of RAM for the first session and 2 cores and 4 GB for each extra session that runs a bot at the same time.",
        "Resetting a PC loses its machine registration. Register it again afterwards."
      )
    ),
    section(
      "updates",
      "Keep it up to date",
      p("The Store version updates itself. The MSI from version 2.54 can update automatically if IT turns that on; older MSI installs show a notification when a new version is out. Keep machines that run the same flows on the same version, and update a test machine first, because a new version can change how actions behave."),
      p("Next, [register the machine](/guides/power-automate-desktop-register-machine) so cloud flows can start desktop flows on it.")
    )
  ],
  faqs: [
    {
      question: "Can I install Power Automate for desktop without admin rights?",
      answer: "Yes, from the Microsoft Store. That version doesn't include the machine runtime app, so the machine can't be registered to run flows from the cloud unless an admin also installs the runtime from the MSI."
    },
    {
      question: "Does Power Automate for desktop work on Windows Home?",
      answer: "You can build desktop flows and run them yourself on Windows 10 Home or Windows 11 Home. You can't start them from a cloud flow, and Home machines can't be registered for direct connectivity."
    },
    {
      question: "Does Power Automate for desktop run on Mac or ARM?",
      answer: "No. It needs Windows on an x86 or x64 processor. Devices with ARM processors aren't supported."
    }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [gettingStarted, { href: "/guides/power-automate-desktop-register-machine", label: "Register a machine" }, { href: "/guides/power-automate-desktop-web-automation", label: "Web automation in desktop flows" }],
  sources: [
    automateDoc("desktop-flows/install", "Install Power Automate"),
    automateDoc("desktop-flows/requirements", "Prerequisites and limitations"),
    automateDoc("desktop-flows/install-browser-extensions", "Install Power Automate browser extensions")
  ]
};

export const registerMachineGuide: Guide = {
  slug: "power-automate-desktop-register-machine",
  title: "Register a machine for desktop flows: environments, roles and maintenance mode",
  shortTitle: "Register a machine",
  description: "How to connect a Windows machine to Power Automate so cloud flows can run desktop flows on it: the machine runtime app, the roles you need, choosing the environment, unattended bots, maintenance mode, and the mistakes that break registration.",
  eyebrow,
  keywords: ["register machine Power Automate", "Power Automate machine runtime", "desktop flow machine", "Desktop Flow Machine Owner", "maintenance mode desktop flows", "change machine environment"],
  published,
  updated: published,
  quickAnswer: "Install Power Automate for desktop with the MSI and select the machine runtime app. Open **Power Automate machine runtime**, sign in, and the machine registers in the selected environment. You need the Environment Maker or Desktop Flow Machine Owner role there. A machine runs cloud-triggered flows from one environment at a time, and changing that environment removes its connections. Use maintenance mode in **Monitor > Machines** before patching it.",
  sections: [
    section(
      "why",
      "Why register a machine",
      p("You can build and run desktop flows yourself without registering anything. Registration is what lets a **cloud flow** reach the machine, so desktop flows can run on a schedule, after an event, or with nobody signed in. Microsoft calls this direct connectivity. It replaced the on-premises data gateway for desktop flows, which is deprecated everywhere except China regions.")
    ),
    section(
      "before",
      "Before you start",
      ul(
        "Windows 10 or 11 Pro or Enterprise, or Windows Server. Home editions can't be registered.",
        "Power Automate for desktop installed with the MSI, with the **Machine-runtime app** feature selected.",
        "The **Environment Maker** or **Desktop Flow Machine Owner** security role in the target environment.",
        "An environment with Dataverse. Dataverse for Teams environments can't hold machines.",
        "A machine you trust. Anyone who is an admin on it can see and change what your flows do."
      )
    ),
    section(
      "steps",
      "Register it",
      ol(
        "Open **Power Automate machine runtime** from the Start menu. In the designer it's **Settings > Open machine settings**.",
        "Sign in with your work account. The machine registers in the environment shown.",
        "If you're asked, pick the environment the machine should run flows for.",
        "Give it a clear name and description, such as the team and the apps installed on it.",
        "Check it appears in the Power Automate portal under **Monitor > Machines**."
      ),
      note("A machine runs cloud-triggered desktop flows for one environment at a time. Changing **Machine environment** later removes every connection that points at it, so plan separate machines for dev, test and production.")
    ),
    section(
      "unattended",
      "Turn on unattended bots",
      p("An unattended run needs an unattended bot on the machine, and each bot runs one unattended flow at a time. Bots come from **Process** capacity, or the older unattended RPA add-on, allocated to the machine in **Monitor > Machines > the machine > Settings**. Two bots on a Windows Server machine can run two flows at once with two different accounts. See [attended vs unattended runs](/guides/power-automate-desktop-unattended-runs).")
    ),
    section(
      "maintenance",
      "Maintenance mode",
      p("Before installing updates or new app versions, turn on maintenance mode so no new runs land on the machine."),
      ol("In the portal go to **Monitor > Machines** and open the machine.", "Select **Settings** and turn on **Enable maintenance mode**, then **Activate**."),
      ul(
        "A run that's already going isn't cancelled.",
        "New runs for a standalone machine wait in its queue. Runs for a group go to another machine in the group.",
        "Putting a group in maintenance mode puts every machine in it in maintenance mode."
      )
    ),
    section(
      "mistakes",
      "What breaks registration",
      table(
        ["Mistake", "What happens"],
        ["Cloning a VM after the runtime is installed", "The clones share one identity and runs fail with errors such as SessionNotFound"],
        ["Resetting Windows", "The registration is lost"],
        ["Moving the machine to another environment", "Its existing connections are removed"],
        ["Deleting the machine in the portal", "Runs fail with MachineNotFound until you register it again"],
        ["Adding it to a group", "Connections that pointed at the single machine break and need to target the group"]
      ),
      p("If a machine keeps failing to connect, remove it in the portal and register it again from the machine runtime app.")
    )
  ],
  faqs: [
    {
      question: "Which role do I need to register a machine?",
      answer: "Environment Maker or Desktop Flow Machine Owner in the environment you're registering it in."
    },
    {
      question: "Can one machine run desktop flows for two environments?",
      answer: "Not at the same time. A machine runs cloud-triggered desktop flows for one environment. You can change the environment, but that removes its current connections."
    },
    {
      question: "Do I still need an on-premises data gateway for desktop flows?",
      answer: "No. Gateways for desktop flows are deprecated except in China regions. Register the machine directly with the machine runtime app instead."
    }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/power-automate-desktop-machine-groups", label: "Machine groups" },
    { href: "/guides/power-automate-desktop-flow-connections", label: "Desktop flow connections" },
    { href: "/errors/machinenotfound-desktop-flow", label: "MachineNotFound error" }
  ],
  sources: [
    automateDoc("desktop-flows/manage-machines", "Manage machines"),
    automateDoc("desktop-flows/requirements", "Prerequisites and limitations")
  ]
};

export const machineGroupsGuide: Guide = {
  slug: "power-automate-desktop-machine-groups",
  title: "Machine groups for desktop flows: spread runs across bots",
  shortTitle: "Machine groups",
  description: "What a machine group is, how to create one and add machines, the account and password rules every machine in the group must share, how runs are shared out, sharing and maintenance mode.",
  eyebrow,
  keywords: ["machine group Power Automate", "desktop flow machine group", "add machine to group", "machine group password", "distribute desktop flow runs", "RPA bot pool"],
  published,
  updated: published,
  quickAnswer: "A machine group is a pool of registered machines that a desktop flow connection can target. When the cloud flow starts a run, it waits in the group's queue and goes to the first free machine. Create the group in **Monitor > Machines > New machine > Group**, then add each machine from its machine runtime app with the group password. Every machine must accept the connection's account, so use a domain or Entra account, or the same local account and password on every machine.",
  sections: [
    section(
      "why",
      "When you need one",
      ul(
        "More runs than one machine can finish in time, especially near the 12-hour queue limit.",
        "You want runs to carry on when one machine is down for patching.",
        "Several flows share the same set of bots, set up the same way."
      ),
      p("For one person's attended flows on their own PC, a single machine is simpler.")
    ),
    section(
      "create",
      "Create a group and add machines",
      ol(
        "In the Power Automate portal, go to **Monitor > Machines**, select **New machine**, then **Group**. Name it and select **Create**.",
        "On each machine, open **Power Automate machine runtime**, select **Machine group**, pick the group and select **Add machine**.",
        "The first time a machine joins, you set a password for the group. Keep it somewhere safe: every later machine needs it to join.",
        "Create or edit the desktop flow connection so it targets the group, not a single machine."
      ),
      note("Adding a machine to a group breaks connections that pointed at that machine on its own. Update them to target the group.")
    ),
    section(
      "accounts",
      "The account rule",
      p("The connection signs in to whichever machine picks up the run, so that account has to work on all of them."),
      table(
        ["Account type", "What to do"],
        ["Local Windows account", "Create the same user with the same password on every machine in the group"],
        ["Active Directory or Microsoft Entra joined", "Make sure the account can sign in to every machine, and is in Remote Desktop Users for unattended runs"]
      ),
      p("Machines in a group should also have the same apps, versions, screen resolution and browser extension, or a flow that passes on one machine will fail on another.")
    ),
    section(
      "queue",
      "How runs are shared out",
      p("Runs wait in the group's queue in order of priority, then the time they were requested. When a machine, or an unattended bot on it, is free, it takes the next run. A run that doesn't start within 12 hours fails with NoCandidateMachine. See [the run queue](/guides/power-automate-desktop-run-queue-monitoring) for how to watch and reorder it.")
    ),
    section(
      "manage",
      "Share it and pause it",
      ul(
        "Share the group from its details page, as **User** (can use it in connections) or **Co-owner** (can also change it).",
        "Turn on maintenance mode for the group from **Settings** to stop new runs going to any machine in it. Runs already going finish.",
        "Settings such as **Reuse sessions for unattended runs** are set at group level, and machines inherit them when they join."
      )
    )
  ],
  faqs: [
    {
      question: "I lost the machine group password. What now?",
      answer: "It can't be recovered. Machines already in the group keep working. In the machine runtime app, open the group's menu, select Edit group password, then Re-generate password, and use the new one for the next machine you add."
    },
    {
      question: "Does a machine group balance runs evenly?",
      answer: "It hands each run to the next free machine in queue order. It doesn't spread them by load, so a slow machine simply takes fewer runs."
    },
    {
      question: "Can a machine be in two groups?",
      answer: "No. A machine belongs to one group at a time, in the environment it's registered in."
    }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/power-automate-desktop-register-machine", label: "Register a machine" },
    { href: "/guides/power-automate-hosted-rpa-hosted-machines", label: "Hosted machine groups" },
    { href: "/errors/groupisempty-desktop-flow", label: "GroupIsEmpty error" }
  ],
  sources: [
    automateDoc("desktop-flows/manage-machine-groups", "Manage machine groups"),
    automateDoc("desktop-flows/run-desktop-flows-best-practices", "Desktop flow best practices")
  ]
};

export const unattendedRunsGuide: Guide = {
  slug: "power-automate-desktop-unattended-runs",
  title: "Attended vs unattended desktop flows: sessions, licences and what goes wrong",
  shortTitle: "Attended vs unattended runs",
  description: "How attended and unattended desktop flow runs differ: who must be signed in, the Windows session Power Automate creates, screen resolution, the Process licence, reusing sessions, and the session errors each mode causes.",
  eyebrow,
  keywords: ["unattended desktop flow", "attended vs unattended RPA", "Power Automate Process license", "desktop flow Remote Desktop Users", "reuse Windows session desktop flow", "unattended screen resolution"],
  published,
  updated: published,
  quickAnswer: "An attended run needs the connection's user signed in on the machine with an unlocked session, and runs in front of them. An unattended run needs everyone signed out: Power Automate opens its own remote desktop session with the connection's account, runs the flow with the screen locked, and signs out. Unattended runs need Process capacity on the machine and an account in the Remote Desktop Users group. Most failures are a session in the wrong state for the mode.",
  sections: [
    section(
      "compare",
      "The two modes side by side",
      table(
        ["", "Attended", "Unattended"],
        ["Someone at the machine", "Yes, signed in as the connection's user", "No, all users signed out"],
        ["Session used", "The user's open, unlocked session", "A new remote desktop session Power Automate creates"],
        ["Screen", "Visible; the user should leave it alone", "Locked, so nobody sees it run"],
        ["Licence", "Power Automate Premium for the user", "Power Automate Process (or unattended RPA add-on) on the machine"],
        ["Typical use", "A helper the user starts while they work", "Back-office jobs on a schedule or trigger"]
      )
    ),
    section(
      "unattended-rules",
      "Rules for unattended runs",
      ul(
        "On Windows 10 and 11, any other session on the machine, even a locked one, stops the run.",
        "On Windows Server, a locked session for the same user as the connection causes an error. Other users' sessions are fine.",
        "The connection's account must be allowed to sign in over remote desktop, usually by being in the **Remote Desktop Users** group.",
        "Unattended flows can't run with elevated (administrator) rights.",
        "Signing in to the machine while an unattended run is going can make it fail.",
        "Microphones, speakers and cameras aren't available in an unattended session."
      ),
      note("The remote desktop session may open at a different resolution from the one you built the flow at. Elements can move or fall off screen. Set the unattended screen resolution on the machine, as Microsoft's article on screen resolution for unattended mode describes, and test unattended before going live.")
    ),
    section(
      "attended-rules",
      "Rules for attended runs",
      ul(
        "The connection's user must be signed in, with the session unlocked, when the run starts. Use `whoami` in a command prompt to check the signed-in account matches.",
        "The machine's UIFlowService account must be in the Remote Desktop Users group. Its full name is in the code block below.",
        "A **Connect with sign-in** connection works only for attended runs, and the run can wait in the queue for no more than an hour."
      ),
      code("NT SERVICE\\UIFlowService", "Add this account to Remote Desktop Users")
    ),
    section(
      "reuse",
      "Reuse sessions for unattended runs",
      p("By default every unattended run signs in, runs and signs out, which takes time. Turn on **Reuse sessions for unattended runs** in the machine's or group's **Settings** and Power Automate locks the session after a run and reuses it for the next one. It isn't supported on machines that let one user have several sessions.")
    ),
    section(
      "errors",
      "Errors you'll see",
      table(
        ["Error", "Usual cause"],
        ["[AttendedUserSessionNotActive](/errors/attendedusersessionnotactive-desktop-flow)", "Attended run, but the user isn't signed in or the session is locked"],
        ["[SessionExistsForTheUserWhenUnattended](/errors/sessionexistsfortheuserwhenunattended-desktop-flow)", "Unattended run, but the user has a session open"],
        ["[TooManyActiveSessions](/errors/toomanyactivesessions-desktop-flow)", "Windows Server has no session slots left"],
        ["[RDPIsNotEnabled](/errors/rdpisnotenabled-desktop-flow)", "Remote Desktop is turned off on the machine"],
        ["[Logon type has not been granted](/errors/logon-type-has-not-been-granted-desktop-flow)", "The account isn't allowed to sign in remotely"],
        ["[SessionCreationTimeout](/errors/sessioncreationtimeout-desktop-flow)", "Windows took too long to open the session"]
      )
    )
  ],
  faqs: [
    {
      question: "Do I need the Process licence for attended runs?",
      answer: "No. Attended runs started from a cloud flow need Power Automate Premium for the user. The Process licence, or unattended RPA add-on, is for unattended runs and is assigned to the machine."
    },
    {
      question: "Can an unattended desktop flow run while I'm signed in to the machine?",
      answer: "Not on Windows 10 or 11: any session, even locked, blocks it. On Windows Server it can, as long as your session isn't the same account as the connection."
    },
    {
      question: "Why does my unattended flow fail when the attended one works?",
      answer: "Usually screen resolution, a pop-up that only appears on first sign-in, or an app that needs a desktop the remote session doesn't have. Turn on video logs in the cloud flow action to see the last 60 seconds before the failure."
    }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [gettingStarted, { href: "/guides/power-automate-desktop-flow-connections", label: "Desktop flow connections" }, { href: "/guides/power-automate-run-desktop-flow-from-cloud-flow", label: "Run a desktop flow from a cloud flow" }],
  sources: [
    automateDoc("desktop-flows/run-unattended-desktop-flows", "Run unattended desktop flows"),
    automateDoc("desktop-flows/desktop-flow-connections", "Manage desktop flow connections"),
    learnDoc("troubleshoot/power-platform/power-automate/desktop-flows/troubleshoot-errors-running-attended-or-unattended-desktop-flows", "Error codes when running attended or unattended desktop flows")
  ]
};

export const desktopConnectionsGuide: Guide = {
  slug: "power-automate-desktop-flow-connections",
  title: "Desktop flow connections: username and password, sign-in, credentials and run owner",
  shortTitle: "Desktop flow connections",
  description: "The ways to create a desktop flow connection, which works for attended and unattended runs, how to use stored credentials instead of a typed password, sharing with service principals, and setting the run owner.",
  eyebrow,
  keywords: ["desktop flow connection", "connect with sign-in desktop flow", "desktop flow credentials", "desktop flow run owner", "share desktop flow connection", "desktop flow connection password expired"],
  published,
  updated: published,
  quickAnswer: "A desktop flow connection tells Power Automate which machine or group to use and how to sign in to Windows there. **Connect with username and password** works for attended and unattended runs, and can use a stored credential from Azure Key Vault or CyberArk instead of a typed password. **Connect with sign-in** uses your Entra account with no password, but only for attended runs. Connections can't be shared with people, only with service principals.",
  sections: [
    section(
      "options",
      "The connection types",
      table(
        ["", "Username and password", "Username and credential", "Sign-in (passwordless)"],
        ["Attended runs", "Yes", "Yes", "Yes"],
        ["Unattended runs", "Yes", "Yes", "No"],
        ["Password stored in the connection", "Yes", "No, read from the vault at run time", "No"],
        ["When the Windows password changes", "Edit the connection", "Update the secret in the vault", "Nothing to change"]
      )
    ),
    section(
      "create",
      "Create one",
      ol(
        "In the Power Automate portal go to **Data > Connections**, select **New connection** and choose **Desktop flows**. You can also create it from the **Run a flow built with Power Automate for desktop** action.",
        "Choose **Connect with username and password** or **Connect with sign-in**.",
        "Pick the machine or machine group.",
        "For username and password, enter the Windows account as a domain or local name, for example `CONTOSO\\rpa-bot` or `MACHINE\\rpa-bot`, or an Entra account. Or select **Switch to credentials** and pick a stored credential.",
        "Select **Create**."
      )
    ),
    section(
      "signin",
      "Connect with sign-in",
      p("This uses a token from your Entra account instead of a Windows password, which suits organizations that don't allow stored passwords. It needs:"),
      ul(
        "The machine Entra joined, or domain joined with your tenant allowlisted on it.",
        "The user in the same tenant as the environment, with permission to sign in to the machine.",
        "A session for that user already open on the machine when the run starts."
      ),
      note("Runs can wait in the queue for at most one hour with this connection, and unattended runs fail. Leave the action's asynchronous pattern turned on, or runs can fail with a token expiry error.")
    ),
    section(
      "credentials",
      "Use credentials instead of passwords",
      p("A credential points at a secret held in Azure Key Vault or CyberArk. The connection reads the password when the run starts, so rotating the password in the vault doesn't break the flow. See [credentials and Azure Key Vault](/guides/power-automate-desktop-credentials-key-vault) for setup.")
    ),
    section(
      "share",
      "Sharing and run owner",
      ul(
        "A desktop flow connection can't be shared with other people. Each maker creates their own, or the team uses a service principal.",
        "You can share it with a **service principal** user as **Can use** or **Can edit**, never **Can share**.",
        "The **run owner** is the identity whose permissions are checked during the run. By default it's the connection's creator. Set a service principal as run owner for production flows that shouldn't depend on one person."
      ),
      p("Anyone who can edit a cloud flow that uses your connection can run desktop flows on your machine as your Windows account. Only add co-owners you trust.")
    )
  ],
  faqs: [
    {
      question: "Why can't I share my desktop flow connection with a colleague?",
      answer: "Desktop flow connections hold the right to sign in to a machine as a Windows account, so they can only be shared with service principals. Colleagues create their own connection, or the flow runs under a service principal."
    },
    {
      question: "My Windows password changed and the flow fails. What do I update?",
      answer: "Edit the desktop flow connection and enter the new password. To stop this happening, switch the connection to a credential stored in Azure Key Vault and update the secret there instead."
    },
    {
      question: "Can I use connect with sign-in for unattended runs?",
      answer: "No. It only works for attended runs, where the user is already signed in. Unattended runs need a username and password or a credential."
    }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/power-automate-desktop-unattended-runs", label: "Attended vs unattended runs" },
    { href: "/errors/windowsidentityincorrect-credentials-invalid-desktop-flow", label: "Credentials invalid error" },
    { href: "/errors/expireddesktopflowconnection-connection-no-longer-valid", label: "Expired desktop flow connection" }
  ],
  sources: [
    automateDoc("desktop-flows/desktop-flow-connections", "Manage desktop flow connections"),
    automateDoc("desktop-flows/trigger-desktop-flows", "Trigger desktop flows from cloud flows")
  ]
};

export const runFromCloudGuide: Guide = {
  slug: "power-automate-run-desktop-flow-from-cloud-flow",
  title: "Run a desktop flow from a cloud flow: inputs, outputs, timeouts and limits",
  shortTitle: "Run a desktop flow from a cloud flow",
  description: "Call a desktop flow from a cloud flow with the Run a flow built with Power Automate for desktop action: input and output variables, sensitive values, the timeout and asynchronous settings, priority, video logs, and the limits.",
  eyebrow,
  keywords: ["run desktop flow from cloud flow", "Run a flow built with Power Automate for desktop", "desktop flow input variables", "desktop flow output variables", "desktop flow timeout", "desktop flow video logs"],
  published,
  updated: published,
  quickAnswer: "Add **Run a flow built with Power Automate for desktop** to a cloud flow, pick a desktop flow connection, choose **Attended** or **Unattended**, and select the desktop flow. Its input variables appear as fields, and its output variables come back as dynamic content. Inputs can total up to 2 MB, and one connection can start up to 70 runs a minute. For long flows, raise the action's timeout in its settings, and keep the asynchronous pattern on.",
  sections: [
    section(
      "steps",
      "Add the action",
      ol(
        "Create or open a cloud flow with any trigger: a schedule, a new email, a button, a SharePoint item.",
        "Add **Run a flow built with Power Automate for desktop**.",
        "Pick or create a [desktop flow connection](/guides/power-automate-desktop-flow-connections) to the machine or group.",
        "Set **Run mode** to Attended or Unattended.",
        "Pick the desktop flow. Its input variables appear as fields.",
        "Use the desktop flow's outputs in later steps, from dynamic content."
      )
    ),
    section(
      "variables",
      "Inputs and outputs",
      p("In Power Automate for desktop, add variables in the **Input/output variables** pane. The **External name** is what the cloud flow shows. Inputs and outputs can be text, number, Boolean, custom object, list or datatable."),
      table(
        ["Setting", "What it does"],
        ["External name", "The field name in the cloud flow"],
        ["Description", "Help text shown under the field"],
        ["Mark as sensitive", "Hides the value in run logs"],
        ["Mark as optional", "Lets the cloud flow leave it blank"]
      ),
      p("Pass structured data as JSON text and convert it in the desktop flow with **Convert JSON to custom object**. It's easier to test and survives changes better than many separate inputs."),
      note("Turn on **Secure inputs** and **Secure outputs** in the action's settings for passwords or personal data, as well as marking the variable sensitive.")
    ),
    section(
      "settings",
      "Action settings that matter",
      table(
        ["Setting", "Why change it"],
        ["Timeout", "The default suits most flows. For runs that can take hours, set an ISO 8601 duration such as PT8H"],
        ["Asynchronous pattern", "Leave it on. With it off, cancelling the cloud flow doesn't stop the desktop flow"],
        ["Retry policy", "Use the default only if the desktop flow is safe to run twice"],
        ["Priority (advanced)", "Moves the run up or down the machine's queue"],
        ["Video logs (unattended, advanced)", "Records the last 60 seconds before a failure on the machine"]
      )
    ),
    section(
      "errors",
      "Handle a failed run",
      p("When the desktop flow fails, the action fails, and its error carries the desktop flow's error message. Put the action in a Scope and add a **Configure run after** branch for **has failed** or **has timed out** to notify someone or log the item. See [try, catch and finally with scopes](/guides/power-automate-try-catch-finally-scope)."),
      p("Inside the desktop flow, use **Stop flow** with **End with error** and a message to fail on purpose with a clear reason the cloud flow can show.")
    ),
    section(
      "limits",
      "Limits",
      ul(
        "Inputs: up to 2 MB per run (1 MB in China regions).",
        "Up to 70 desktop flow runs a minute on one connection. Spread heavy loads across connections.",
        "A run waits in the machine's queue for up to 12 hours before it fails.",
        "Desktop flows started from the designer don't write run logs to the portal; ones started from the cloud do."
      )
    )
  ],
  faqs: [
    {
      question: "How do I pass a list of items to a desktop flow?",
      answer: "Make a list or datatable input variable, or pass the items as JSON text and convert it inside the desktop flow with Convert JSON to custom object."
    },
    {
      question: "Why doesn't cancelling the cloud flow stop the desktop flow?",
      answer: "The asynchronous pattern is turned off in the action's settings. With it on, cancelling the parent cloud flow also cancels the child desktop flow."
    },
    {
      question: "My desktop flow takes 3 hours. Will the action time out?",
      answer: "Set the action's timeout in its settings to longer than the slowest run you expect, for example PT6H. Also allow for the time the run waits in the queue."
    }
  ],
  relatedTools: ["power-automate-expression-builder", "parse-json-schema-generator"],
  relatedPatterns: [],
  relatedLinks: [gettingStarted, { href: "/guides/power-automate-desktop-variables-data-types", label: "Variables and data types" }, { href: "/guides/power-automate-desktop-run-queue-monitoring", label: "Run queue and monitoring" }],
  sources: [
    automateDoc("desktop-flows/trigger-desktop-flows", "Trigger desktop flows from cloud flows"),
    automateDoc("desktop-flows/manage-variables", "Manage variables and the variables pane"),
    automateDoc("desktop-flows/run-desktop-flows-best-practices", "Desktop flow best practices")
  ]
};

export const runQueueGuide: Guide = {
  slug: "power-automate-desktop-run-queue-monitoring",
  title: "Desktop flow run queue and monitoring: priority, 12-hour timeout and run logs",
  shortTitle: "Run queue and monitoring",
  description: "How queued desktop flow runs are ordered, why they time out after 12 hours, how to reorder the queue, run several flows at once on Windows Server, and where to find run logs, queue events and video logs.",
  eyebrow,
  keywords: ["desktop flow queue", "desktop flow queued", "desktop flow 12 hours timeout", "desktop flow run priority", "monitor desktop flow runs", "run desktop flows concurrently"],
  published,
  updated: published,
  quickAnswer: "Each machine or group runs one flow per bot at a time. Other runs wait in a first-in, first-out queue ordered by priority, then request time, and fail with NoCandidateMachine if they don't start within 12 hours. Watch and reorder the queue in **Monitor > Machines > the machine > Run queue**. Look at runs and their action logs in **Monitor > Desktop flow runs**. To run more at once, add machines, add unattended bots, or use Windows Server with several accounts.",
  sections: [
    section(
      "order",
      "How the queue works",
      ol(
        "The first run starts on the machine.",
        "Others are marked **Queued**, sorted by priority and then by when they were requested.",
        "When a run finishes, the next becomes **Next to run** and starts."
      ),
      p("The order applies to every user's runs on that machine. If the machine is offline, for a restart or a network problem, runs wait for it rather than failing straight away, up to the same 12 hours.")
    ),
    section(
      "reorder",
      "Watch and reorder",
      ul(
        "Open **Monitor > Machines**, select the machine or group, and open **Run queue** to see each run's place.",
        "Change a run's priority, or move it to the top of the queue.",
        "Set a default priority in the cloud flow action's advanced options for flows that should always jump ahead.",
        "To clear a stuck queue, cancel the parent cloud flow runs. Bulk-cancel from the cloud flow's run history."
      )
    ),
    section(
      "concurrency",
      "Run more at once",
      table(
        ["Option", "How it helps"],
        ["Spread runs over the day", "Cheapest. Works if you control the schedules"],
        ["Machine group", "Each free machine takes the next run"],
        ["More unattended bots on a machine", "Each bot is one more run at a time, with Process capacity"],
        ["Windows Server with several accounts", "Each connection's account gets its own session. Same-user concurrency isn't supported"],
        ["Hosted machine group", "Bots scale up and down on demand"]
      ),
      note("More than two sessions at once on Windows Server needs Remote Desktop Services turned on and licensed.")
    ),
    section(
      "monitor",
      "Where to look when something goes wrong",
      table(
        ["Page", "What it shows"],
        ["Monitor > Desktop flow runs", "Every run you can see: status, mode, duration (excluding queue time) and parent flow"],
        ["A run's details", "Action-by-action log, errors, and queue events showing how long it waited and why"],
        ["Monitor > Machines", "Machine status, bots, queue, and maintenance mode"],
        ["Video logs folder on the machine", "The last 60 seconds before an unattended failure"]
      ),
      p("Turn on **Auto refresh** on the runs page to watch live; it works for up to 50 runs. Cloud-started runs keep up to 32 MB of action logs with log version 1, roughly 50,000 to 80,000 actions. Runs started from the designer don't send logs at all."),
      code("%localappdata%\\Microsoft\\Power Automate Desktop\\VideoLogs", "Default video log folder")
    )
  ],
  faqs: [
    {
      question: "Why is my desktop flow stuck on Queued?",
      answer: "Another run is using the machine, the machine is offline or in maintenance mode, or there's no free unattended bot. Open the run's details to see the queue events, and the machine's Run queue page to see what's ahead of it."
    },
    {
      question: "How long can a desktop flow wait in the queue?",
      answer: "Up to 12 hours. After that it fails with NoCandidateMachine. Connect with sign-in connections are limited to one hour."
    },
    {
      question: "Can two desktop flows run at the same time on one PC?",
      answer: "Not on Windows 10 or 11: one session runs one flow. On Windows Server, runs with different accounts can each get their own session at the same time."
    }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/errors/nocandidatemachine-desktop-flow", label: "NoCandidateMachine error" },
    { href: "/guides/power-automate-desktop-machine-groups", label: "Machine groups" },
    { href: "/guides/power-automate-hosted-rpa-hosted-machines", label: "Hosted RPA" }
  ],
  sources: [
    automateDoc("desktop-flows/run-desktop-flows-sequentially", "Run desktop flows sequentially"),
    automateDoc("desktop-flows/run-desktop-flows-concurrently", "Run desktop flows concurrently"),
    automateDoc("desktop-flows/monitor-desktop-flow-runs", "Monitor desktop flow runs"),
    automateDoc("desktop-flows/run-desktop-flows-best-practices", "Desktop flow best practices")
  ]
};

export const hostedRpaGuide: Guide = {
  slug: "power-automate-hosted-rpa-hosted-machines",
  title: "Hosted RPA: hosted machines and hosted machine groups explained",
  shortTitle: "Hosted machines and hosted RPA",
  description: "What Power Automate hosted machines and hosted machine groups are, how they differ from your own machines, the Hosted Process licence, Intune and Entra prerequisites, custom VM images, and when they're worth it.",
  eyebrow,
  keywords: ["Power Automate hosted machine", "hosted machine group", "hosted RPA", "Power Automate Hosted Process license", "hosted bot", "Power Automate custom VM image"],
  published,
  updated: published,
  quickAnswer: "Hosted RPA means Microsoft runs the Windows machines for you in Azure. A **hosted machine** is one Windows 11 VM you can sign in to, build on and run attended or unattended flows on. A **hosted machine group** spins bots up and down automatically to run unattended flows at scale. Both need the Power Automate Hosted Process licence, one per machine or bot, plus Windows, Intune and Entra ID in your tenant. You can use Microsoft's default image or your own.",
  sections: [
    section(
      "compare",
      "Hosted machine vs hosted machine group",
      table(
        ["", "Hosted machine", "Hosted machine group"],
        ["What it is", "One persistent Windows VM", "A pool of bots created when runs need them"],
        ["Sign in to it", "Yes, the creator can", "No"],
        ["Run modes", "Attended and unattended", "Unattended"],
        ["Good for", "Building and testing, or a small team's production flows", "Production volume that rises and falls"],
        ["Licence", "One Hosted Process per machine", "One Hosted Process per bot (the group's maximum)"]
      )
    ),
    section(
      "prereqs",
      "What your tenant needs",
      ul(
        "The **Power Automate Hosted Process** licence allocated to the environment. It licenses the machine, not the user.",
        "Power Automate Premium for the people who build and manage the flows.",
        "Windows, Intune and Microsoft Entra ID licences, with Intune allowing corporate Windows enrolment.",
        "The Windows 365 and Azure Virtual Desktop service principals in your tenant. They're usually created automatically.",
        "The **System Administrator** or **Desktop Flows Machine Configuration Admin** role to manage VM images."
      )
    ),
    section(
      "create",
      "Create a hosted machine",
      ol(
        "In the Power Automate portal, go to **Monitor > Machines** and select **New > Hosted machine**.",
        "Name it and choose an image: Microsoft's default Windows 11 image with Edge, or your own from Azure Compute Gallery.",
        "Choose the network: Microsoft's, or your own Azure virtual network to reach on-premises systems.",
        "Create it. Provisioning takes a while; the machine registers itself to the environment when it's ready.",
        "Sign in from the portal with your work account and build or test as on any machine."
      ),
      p("Hosted machine groups are created from **New > Hosted machine group** with the maximum number of bots. The bots appear when runs are queued and are reclaimed when they're idle.")
    ),
    section(
      "when",
      "Is it worth it?",
      table(
        ["Choose hosted when", "Keep your own machines when"],
        ["You don't want to patch and maintain VMs", "You already run a VM estate cheaply"],
        ["Load rises and falls during the day or month", "Load is steady and predictable"],
        ["Apps install cleanly into an image", "Apps need hardware, dongles or manual setup"],
        ["Your target systems are reachable from Azure or your VNet", "Systems are only on a local network you can't connect"]
      ),
      note("Bots in a hosted group share capacity across groups. Ten bots of capacity can lean towards finance at month end and sales the rest of the time.")
    )
  ],
  faqs: [
    {
      question: "Who can sign in to a hosted machine?",
      answer: "Only its creator, from the Power Automate portal. Other accounts can still run unattended flows on it if they've been added on the machine."
    },
    {
      question: "Does the Process licence cover hosted machines?",
      answer: "No. Hosted machines and hosted machine group bots need the Hosted Process licence. The Process licence is for unattended bots on machines you provide."
    },
    {
      question: "Can hosted machines reach systems on my network?",
      answer: "Yes, if you connect them to your own Azure virtual network that can reach those systems."
    }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/power-automate-desktop-machine-groups", label: "Machine groups" },
    { href: "/guides/power-automate-desktop-run-queue-monitoring", label: "Run queue and monitoring" },
    { href: "/guides/power-platform-licensing-for-makers", label: "Licensing for makers" }
  ],
  sources: [
    automateDoc("desktop-flows/hosted-rpa-overview", "Introduction to hosted RPA"),
    automateDoc("desktop-flows/hosted-machines", "Hosted machines"),
    automateDoc("desktop-flows/premium-features", "Premium RPA features")
  ]
};

export const desktopSetupGuides: Guide[] = [
  desktopInstallGuide,
  registerMachineGuide,
  machineGroupsGuide,
  unattendedRunsGuide,
  desktopConnectionsGuide,
  runFromCloudGuide,
  runQueueGuide,
  hostedRpaGuide
];
