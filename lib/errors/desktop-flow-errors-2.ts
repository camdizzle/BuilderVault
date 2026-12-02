import { automateDoc, code, learnDoc, note, ol, p, ul } from "../guides/types";
import type { ErrorPage } from "./types";

// More desktop flow run error codes. Checked on 2026-12-02 against Microsoft's support articles "Error codes when
// running an attended or unattended desktop flow" and "Troubleshoot desktop flow run queue errors", and the
// Power Automate articles on machines, machine groups, connections, unattended runs and run queues.

const base = { product: "Desktop flows" as const, published: "2026-12-02", updated: "2026-12-02" };
const support = (page: string, label: string) => learnDoc(`troubleshoot/power-platform/power-automate/desktop-flows/${page}`, label);

const runErrorsDoc = support("troubleshoot-errors-running-attended-or-unattended-desktop-flows", "Error codes when running an attended or unattended desktop flow");
const queueErrorsDoc = support("troubleshoot-desktop-flow-run-queue-errors", "Troubleshoot desktop flow run queue errors");
const unattendedDoc = automateDoc("desktop-flows/run-unattended-desktop-flows", "Run unattended desktop flows");
const machinesDoc = automateDoc("desktop-flows/manage-machines", "Manage machines");
const groupsDoc = automateDoc("desktop-flows/manage-machine-groups", "Manage machine groups");

const unattendedGuide = { href: "/guides/power-automate-desktop-unattended-runs", label: "Attended vs unattended runs" };
const queueGuide = { href: "/guides/power-automate-desktop-run-queue-monitoring", label: "Run queue and monitoring" };
const machineGuide = { href: "/guides/power-automate-desktop-register-machine", label: "Register a machine" };
const groupGuide = { href: "/guides/power-automate-desktop-machine-groups", label: "Machine groups" };
const cloudGuide = { href: "/guides/power-automate-run-desktop-flow-from-cloud-flow", label: "Run a desktop flow from a cloud flow" };

const sessionErrors = [
  "attendedusersessionnotactive-desktop-flow",
  "sessionexistsfortheuserwhenunattended-desktop-flow",
  "win10alreadyhasactivesession-desktop-flow",
  "toomanyactivesessions-desktop-flow"
];

const noCandidate: ErrorPage = {
  ...base,
  slug: "nocandidatemachine-desktop-flow",
  message: "NoCandidateMachine: No machine able to run the desktop flow has been found.",
  title: "Fix NoCandidateMachine in a desktop flow run",
  shortTitle: "NoCandidateMachine",
  description: "Why a desktop flow fails with NoCandidateMachine after waiting in the queue, how to see what it was waiting for, and how to clear the queue, add capacity and stop runs piling up.",
  keywords: ["NoCandidateMachine", "No machine able to run the desktop flow has been found", "desktop flow queue timeout", "desktop flow 12 hours", "desktop flow stuck queued"],
  quickAnswer: "The run waited in the machine's or group's queue for the maximum time, 12 hours (one hour for connect with sign-in connections), without a machine becoming free. Open the run's details in Monitor > Desktop flow runs and read its queue events to see why. Then clear the backlog by cancelling parent cloud flow runs, and add machines, unattended bots or time between schedules.",
  variants: ["No machine able to run the desktop flow has been found.", "The run has exceeded the queue waiting time limit."],
  meaning: [
    p("When a cloud flow starts a desktop flow, the run joins the target machine's queue in order of priority and request time. If no machine (or unattended bot) takes it before the queue time limit, the run fails with NoCandidateMachine. Nothing ran on the machine.")
  ],
  causes: [
    ol(
      "More runs are requested than the machines can finish, so the queue keeps growing.",
      "The machine was offline, restarting, or in maintenance mode for hours.",
      "The machine had no free unattended bot, or no Process capacity was allocated to it.",
      "Every run needed a session state the machine never reached, such as a user signed in for attended runs.",
      "Runs ahead in the queue were long or stuck."
    )
  ],
  fixes: [
    ol(
      "Open the failed run in **Monitor > Desktop flow runs** and look at its queue events. They show what it waited for.",
      "Open **Monitor > Machines**, select the machine or group, and check its status, bots and **Run queue**.",
      "If there's a backlog, cancel the parent cloud flow runs (bulk-cancel from the cloud flow's run history) so new runs aren't stuck behind old ones.",
      "Bring the machine online, or turn off maintenance mode.",
      "Add capacity: more machines in a group, more unattended bots, or a hosted machine group.",
      "Spread schedules so flows don't all start at the same time."
    ),
    p("See [the run queue](/guides/power-automate-desktop-run-queue-monitoring) for how ordering and priority work.")
  ],
  prevention: [
    ul(
      "Watch queue length on busy machines and add capacity before it reaches hours.",
      "Give urgent flows a higher priority in the cloud flow action.",
      "Use a machine group so one machine being down doesn't stop everything."
    )
  ],
  faqs: [
    { question: "How long does a desktop flow wait in the queue?", answer: "Up to 12 hours. Runs that use a connect with sign-in connection can wait for one hour. After that they fail with NoCandidateMachine." },
    { question: "How do I clear a desktop flow queue?", answer: "Cancel the parent cloud flow runs. Cancelling a parent run also removes its queued desktop flow run, and you can bulk-cancel from the cloud flow's run history." },
    { question: "Does NoCandidateMachine mean my desktop flow is broken?", answer: "No. The flow never started. The problem is machine capacity or availability, not the flow's actions." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [queueGuide, groupGuide],
  relatedErrors: ["uiflowalreadyrunning-desktop-flow", "groupisempty-desktop-flow", "nolistenerconnected-desktop-flow"],
  sources: [queueErrorsDoc, runErrorsDoc, automateDoc("desktop-flows/run-desktop-flows-best-practices", "Desktop flow best practices")]
};

const alreadyRunning: ErrorPage = {
  ...base,
  slug: "uiflowalreadyrunning-desktop-flow",
  message: "UIFlowAlreadyRunning: A desktop flow is already running on the machine.",
  title: "Fix UIFlowAlreadyRunning in a desktop flow run",
  shortTitle: "UIFlowAlreadyRunning",
  description: "What UIFlowAlreadyRunning (HTTP 429) means for a desktop flow, why another run, a full session limit or an already signed-in user causes it, and how to wait, cancel or add capacity.",
  keywords: ["UIFlowAlreadyRunning", "A desktop flow is already running on the machine", "desktop flow 429", "desktop flow already running", "cancel desktop flow run"],
  quickAnswer: "Another desktop flow is already running on the machine, the machine has reached its session limit, or the run tried to open a session for a user who is already signed in. Wait for the running flow to finish, or cancel its parent cloud flow run. If it happens often, add machines or bots, or spread the schedules.",
  variants: ["A desktop flow is already running on the machine. You need to wait for its completion."],
  meaning: [p("The machine refused the run with HTTP 429 because it's busy. On Windows 10 and 11 one session runs one flow, and on Windows Server each account gets one session.")],
  causes: [
    ol(
      "A previous run, from you or someone else, is still going.",
      "The number of active sessions has reached the machine's limit.",
      "The run tried to open a session for a user who is already signed in.",
      "A recording or a test run in the designer is going on the machine."
    )
  ],
  fixes: [
    ol(
      "Check **Monitor > Desktop flow runs** and the machine's **Run queue** for the run that's using the machine.",
      "Wait for it to finish, or cancel its parent cloud flow run.",
      "Stop any recording or designer test run on the machine.",
      "Sign out sessions that shouldn't be there."
    )
  ],
  prevention: [ul("Use a machine group so runs go to whichever machine is free.", "Don't build or test on a machine that runs production flows.", "Stagger schedules that target the same machine.")],
  faqs: [
    { question: "Why does a second desktop flow fail instead of queuing?", answer: "Normally runs queue, but some session states make the machine reject the run instead, such as a session already open for the same user. Signing that session out lets runs queue normally." },
    { question: "Can two desktop flows run on one machine?", answer: "On Windows Server, yes, if they use different accounts. On Windows 10 and 11, one at a time." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [queueGuide],
  relatedErrors: ["nocandidatemachine-desktop-flow", "toomanyactivesessions-desktop-flow"],
  sources: [queueErrorsDoc, runErrorsDoc]
};

const attendedNotActive: ErrorPage = {
  ...base,
  slug: "attendedusersessionnotactive-desktop-flow",
  message: "AttendedUserSessionNotActive",
  title: "Fix AttendedUserSessionNotActive and AttendedUserNotLoggedIn",
  shortTitle: "AttendedUserSessionNotActive",
  description: "Why an attended desktop flow run fails when the user's session is locked, disconnected or not signed in, and how to check the account, the machine and the UIFlowService permissions.",
  keywords: ["AttendedUserSessionNotActive", "AttendedUserNotLoggedIn", "attended desktop flow session locked", "attended desktop flow not signed in", "UIFlowService Remote Desktop Users"],
  quickAnswer: "Attended runs need the connection's user signed in on the target machine with an unlocked, connected session. Sign in as that user and leave the session unlocked, check with whoami that the account matches the connection, and confirm the run is going to the machine you think. Also make sure the UIFlowService account is in the machine's Remote Desktop Users group.",
  variants: ["AttendedUserNotLoggedIn", "The user session is not active.", "The user is not logged in on the machine."],
  meaning: [p("An attended desktop flow runs in a person's existing Windows session. AttendedUserSessionNotActive means that user's session is locked or disconnected. AttendedUserNotLoggedIn means the user isn't signed in at all.")],
  causes: [
    ol(
      "The screen locked, or the remote desktop window was closed, which disconnects the session.",
      "A different account is signed in from the one in the desktop flow connection.",
      "The connection targets a different machine from the one you're signed in to.",
      "The Power Automate service account (UIFlowService) can't see sessions because it isn't in Remote Desktop Users."
    )
  ],
  fixes: [
    ol(
      "Sign in on the machine as the connection's user and keep the session unlocked while the flow runs.",
      "Run `whoami` in a command prompt and compare it with the connection's username.",
      "In the machine runtime app, select **View machine in portal** to confirm it's the machine the connection targets.",
      "Add the service account to Remote Desktop Users, then restart the machine."
    ),
    code("NT SERVICE\\UIFlowService", "Default service account"),
    note("If nobody will be at the machine, the flow should run unattended instead, which needs Process capacity on the machine.")
  ],
  prevention: [ul("Turn off screen lock for the bot account on dedicated attended machines, if your security policy allows it.", "Don't close remote desktop windows to a machine running attended flows; sign out or leave them open.")],
  faqs: [
    { question: "Can an attended desktop flow run on a locked computer?", answer: "No. Attended runs need the user's session unlocked. To run on a locked or signed-out machine, use an unattended run." },
    { question: "I closed my remote desktop window and the flow failed. Why?", answer: "Closing the window disconnects the session, and a disconnected session counts as not active for attended runs." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [unattendedGuide],
  relatedErrors: ["nosessionfoundforpasswordless-desktop-flow", "sessionexistsfortheuserwhenunattended-desktop-flow"],
  sources: [queueErrorsDoc, runErrorsDoc]
};

const sessionExists: ErrorPage = {
  ...base,
  slug: "sessionexistsfortheuserwhenunattended-desktop-flow",
  message: "SessionExistsForTheUserWhenUnattended",
  title: "Fix an unattended desktop flow when the user already has a session",
  shortTitle: "SessionExistsForTheUserWhenUnattended",
  description: "Why an unattended desktop flow fails when the connection's user already has a session on the machine, including UnattendedUserSessionLocked and UnattendedUserSessionDisconnected, and how to sign it out properly.",
  keywords: ["SessionExistsForTheUserWhenUnattended", "UnattendedUserSessionLocked", "UnattendedUserSessionDisconnected", "unattended desktop flow user signed in", "sign out session desktop flow"],
  quickAnswer: "Unattended runs open their own session for the connection's user, so that user must not already have one on the machine, even a locked or disconnected one. Sign the session out (not just lock it or close the remote desktop window), then run again. Use a dedicated bot account for unattended runs so people don't sign in with it.",
  variants: ["UnattendedUserSessionLocked", "UnattendedUserSessionDisconnected"],
  meaning: [p("The connection's account already has a Windows session on the target machine. UnattendedUserSessionLocked and UnattendedUserSessionDisconnected are the same problem, with the existing session locked or disconnected.")],
  causes: [
    ol(
      "Someone signed in with the bot account to check something and locked the screen or closed the remote desktop window.",
      "A previous run's session didn't sign out cleanly.",
      "You use your own account for unattended runs and you're signed in."
    )
  ],
  fixes: [
    ol(
      "Sign in to the machine as an administrator and open **Task Manager > Users**, or run the command below.",
      "Sign out the connection user's session.",
      "Run the flow again."
    ),
    code("query user\nlogoff <session ID>", "Find and sign out a session"),
    p("To avoid the sign-in and sign-out cost on each run, turn on **Reuse sessions for unattended runs** instead; Power Automate then manages the session itself.")
  ],
  prevention: [ul("Use a dedicated account for unattended runs that people don't sign in with.", "Sign out, rather than disconnect, after maintenance.", "Set a group policy that signs out disconnected sessions after a short time.")],
  faqs: [
    { question: "Is a locked session OK for unattended runs?", answer: "No. Any session for the connection's user, locked or disconnected, blocks an unattended run. On Windows 10 and 11, any other user's session blocks it too." },
    { question: "How do I sign out a disconnected session?", answer: "As an administrator, open Task Manager, go to Users, right-click the session and choose Sign off, or run query user and then logoff with the session ID." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [unattendedGuide],
  relatedErrors: sessionErrors.filter((s) => s !== "sessionexistsfortheuserwhenunattended-desktop-flow"),
  sources: [queueErrorsDoc, runErrorsDoc, unattendedDoc]
};

const win10Session: ErrorPage = {
  ...base,
  slug: "win10alreadyhasactivesession-desktop-flow",
  message: "Win10AlreadyHasActiveSession",
  title: "Fix Win10AlreadyHasActiveSession in an unattended desktop flow",
  shortTitle: "Win10AlreadyHasActiveSession",
  description: "Why unattended desktop flows fail on Windows 10 and 11 when anyone is signed in, and the options: sign out, use a dedicated machine, or move to Windows Server.",
  keywords: ["Win10AlreadyHasActiveSession", "unattended desktop flow Windows 10 active session", "Windows 11 unattended desktop flow", "sign out to run unattended"],
  quickAnswer: "Windows 10 and 11 allow only one active session, and an unattended run needs to open its own. If anyone is signed in, even with a locked screen, the run fails. Sign out every user on the machine before unattended runs, keep the machine dedicated to bots, or use Windows Server, which can run sessions side by side.",
  variants: ["Windows 10 only. You need to sign out from the active session on the machine."],
  meaning: [p("The machine runs a desktop edition of Windows, which can't host a second interactive session. Power Automate can't create the session for the unattended run while another one exists.")],
  causes: [ol("A person is signed in at the console or over remote desktop.", "A locked or disconnected session was left behind.", "The machine auto-signs in a user at startup.")],
  fixes: [
    ol("Sign out every user on the machine.", "Turn off automatic sign-in at startup.", "Run the flow again."),
    p("If people need to use the machine during the day, schedule unattended runs out of hours, or move them to a dedicated machine.")
  ],
  prevention: [ul("Keep unattended bot machines separate from people's PCs.", "For several unattended runs at once, use Windows Server or a hosted machine group.")],
  faqs: [
    { question: "Does this happen on Windows 11 too?", answer: "Yes. The code says Windows 10, but Windows 11 has the same one-session limit for unattended runs." },
    { question: "Can I use my own PC for unattended runs?", answer: "Only while you're signed out of it. Most teams use a dedicated VM instead." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [unattendedGuide, { href: "/guides/power-automate-hosted-rpa-hosted-machines", label: "Hosted machines" }],
  relatedErrors: sessionErrors.filter((s) => s !== "win10alreadyhasactivesession-desktop-flow"),
  sources: [runErrorsDoc, unattendedDoc]
};

const tooManySessions: ErrorPage = {
  ...base,
  slug: "toomanyactivesessions-desktop-flow",
  message: "TooManyActiveSessions",
  title: "Fix TooManyActiveSessions on Windows Server desktop flows",
  shortTitle: "TooManyActiveSessions",
  description: "Why a Windows Server machine refuses an unattended desktop flow session with TooManyActiveSessions, and how to free sessions or allow more with Remote Desktop Services.",
  keywords: ["TooManyActiveSessions", "Windows Server desktop flow sessions", "Remote Desktop Services desktop flow", "concurrent unattended desktop flows"],
  quickAnswer: "The Windows Server machine has no room for another session. Without Remote Desktop Services, Windows Server allows two remote sessions at once. Sign out at least one session, such as an admin who left a remote desktop open, or turn on and license Remote Desktop Services to run more flows in parallel.",
  variants: ["Windows Server only. You need to sign out at least one active session on the machine."],
  meaning: [p("Power Automate tried to create a new session for an unattended run, and Windows refused because the session limit was reached.")],
  causes: [ol("Admins or users are signed in, or left disconnected sessions.", "Several unattended runs with different accounts are already going.", "Remote Desktop Services isn't set up, so only two sessions are allowed.")],
  fixes: [
    ol("List sessions with **query user** and sign out the ones that shouldn't be there.", "Reduce how many bots run at once on the machine to what it allows.", "To run more than two sessions at once, install and license Remote Desktop Services."),
    note("Size the machine for every session: roughly 2 more cores and 4 GB of RAM per extra concurrent session.")
  ],
  prevention: [ul("Set a policy to sign out disconnected sessions.", "Match the number of unattended bots to the sessions the server allows.")],
  faqs: [
    { question: "How many desktop flows can run at once on Windows Server?", answer: "One per account, as long as the server has session slots. Without Remote Desktop Services that's two remote sessions; with it, as many as the hardware and licences allow." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [queueGuide, unattendedGuide],
  relatedErrors: sessionErrors.filter((s) => s !== "toomanyactivesessions-desktop-flow"),
  sources: [runErrorsDoc, automateDoc("desktop-flows/run-desktop-flows-concurrently", "Run desktop flows concurrently")]
};

const rdpNotEnabled: ErrorPage = {
  ...base,
  slug: "rdpisnotenabled-desktop-flow",
  message: "RDPIsNotEnabled",
  title: "Fix RDPIsNotEnabled in an unattended desktop flow",
  shortTitle: "RDPIsNotEnabled",
  description: "Unattended desktop flows run in a remote desktop session, so Remote Desktop must be turned on. How to enable it, and the related RdpPermissionNotGranted error when the account isn't allowed to use it.",
  keywords: ["RDPIsNotEnabled", "RdpPermissionNotGranted", "enable Remote Desktop desktop flow", "unattended desktop flow remote desktop", "Remote Desktop Users group"],
  quickAnswer: "Unattended runs sign in through a remote desktop session, and Remote Desktop is turned off on the machine. Turn it on in Settings > System > Remote Desktop (or by group policy), then add the connection's account to the Remote Desktop Users group. If the account isn't allowed, you'll see RdpPermissionNotGranted instead.",
  variants: ["RdpPermissionNotGranted", "You need to enable Remote Desktop on the machine."],
  meaning: [p("Power Automate creates the Windows session for an unattended run over remote desktop. RDPIsNotEnabled means Remote Desktop is off. RdpPermissionNotGranted means it's on but the connection's account may not use it.")],
  causes: [ol("Remote Desktop is turned off, often by a security baseline or group policy.", "The account isn't in Administrators or Remote Desktop Users.", "A policy denies the account remote desktop or local sign-in.")],
  fixes: [
    ol(
      "Turn on Remote Desktop: **Settings > System > Remote Desktop**, or ask IT to change the group policy.",
      "Add the connection's account to the **Remote Desktop Users** group.",
      "Open **secpol.msc** and check **Local Policies > User Rights Assignment**: the account must not be in **Deny log on locally** or **Deny log on through Remote Desktop Services**.",
      "Run the flow again."
    )
  ],
  prevention: [ul("Include Remote Desktop and the group membership in the build of every bot machine.", "Ask IT to exclude bot machines from policies that turn Remote Desktop off.")],
  faqs: [
    { question: "Do attended desktop flows need Remote Desktop?", answer: "Attended runs use the user's existing session, so they don't need Remote Desktop turned on. The UIFlowService account still needs to be in Remote Desktop Users." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [unattendedGuide],
  relatedErrors: ["logon-type-has-not-been-granted-desktop-flow", "uiflowservicenordppermissions-desktop-flow"],
  sources: [runErrorsDoc, unattendedDoc]
};

const serviceNoRdp: ErrorPage = {
  ...base,
  slug: "uiflowservicenordppermissions-desktop-flow",
  message: "UIFlowServiceNoRdpPermissions",
  title: "Fix UIFlowServiceNoRdpPermissions and SessionNotFoundAfterCreation",
  shortTitle: "UIFlowServiceNoRdpPermissions",
  description: "Why the Power Automate service on the machine can't list Windows sessions, which breaks unattended runs with UIFlowServiceNoRdpPermissions or SessionNotFoundAfterCreation, and how to give it the right group membership.",
  keywords: ["UIFlowServiceNoRdpPermissions", "SessionNotFoundAfterCreation", "UIFlowService Remote Desktop Users", "NT SERVICE UIFlowService", "desktop flow service permissions"],
  quickAnswer: "The Power Automate service (UIFlowService) needs to list the Windows sessions on the machine, and it can't. Add the account it runs as, normally NT SERVICE\\UIFlowService, to the machine's Remote Desktop Users group, make sure group policy doesn't remove it again, and restart the service.",
  variants: ["SessionNotFoundAfterCreation"],
  meaning: [p("The service that runs desktop flows on the machine creates and finds sessions. Without Remote Desktop Users membership it can't enumerate them, so it either fails straight away or can't find the session it just created.")],
  causes: [ol("The service account was never added to Remote Desktop Users.", "A group policy resets Remote Desktop Users membership and removes it.", "The service was changed to run as a different account that lacks the membership.")],
  fixes: [
    ol("Open **Computer Management > Local Users and Groups > Groups > Remote Desktop Users**.", "Add the service account shown below (or the custom account the service runs as).", "Restart the Power Automate service or the machine.", "If it keeps disappearing, ask IT to add it in the group policy that manages the group."),
    code("NT SERVICE\\UIFlowService", "Default service account")
  ],
  prevention: [ul("Add the service account in the same policy that sets Remote Desktop Users on bot machines.")],
  faqs: [
    { question: "What is UIFlowService?", answer: "The Windows service that Power Automate for desktop installs to run desktop flows triggered from the cloud. By default it runs as NT SERVICE\\UIFlowService." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [unattendedGuide],
  relatedErrors: ["rdpisnotenabled-desktop-flow", "uiflowagentnotavailable-desktop-flow", "attendedusersessionnotactive-desktop-flow"],
  sources: [runErrorsDoc]
};

const agentNotAvailable: ErrorPage = {
  ...base,
  slug: "uiflowagentnotavailable-desktop-flow",
  message: "UIFlowAgentNotAvailable",
  title: "Fix UIFlowAgentNotAvailable: the Power Automate service isn't running",
  shortTitle: "UIFlowAgentNotAvailable",
  description: "Why a desktop flow fails with UIFlowAgentNotAvailable when the Power Automate service on the machine is stopped, and how to fix Error 1069 logon failures when it won't start.",
  keywords: ["UIFlowAgentNotAvailable", "uiflowservice not running", "Error 1069 UIFlowService", "Power Automate service won't start", "UIFlowAgentLauncherServiceIsNotRunning"],
  quickAnswer: "The Power Automate service (UIFlowService) on the target machine isn't running. Open services.msc, start the Power Automate service and set it to Automatic. If it won't start with Error 1069, a logon failure, the account it runs as has a wrong or expired password, or lacks the Log on as a service right; switch it back to the default account or fix that account.",
  variants: ["UIFlowAgentLauncherServiceIsNotRunning", "Windows could not start the UIFlowService service on Local Computer. Error 1069: The service did not start due to a logon failure."],
  meaning: [p("Cloud-triggered runs are handed to a Windows service on the machine. If it's stopped or crashed, Power Automate can't start the desktop flow. A similar code, UIFlowAgentLauncherServiceIsNotRunning, means the Power Automate agent launcher service is stopped.")],
  causes: [ol("The service stopped or was disabled.", "It was changed to run as a domain account whose password expired or changed.", "That account lacks the Log on as a service right.", "An update or repair left the service stopped.")],
  fixes: [
    ol(
      "Open **services.msc** and find the Power Automate service.",
      "Start it, and set **Startup type** to **Automatic**.",
      "If you see Error 1069, open its **Log On** tab and either switch back to the default account or enter the custom account's current password.",
      "If a custom account is needed, give it **Log on as a service** in secpol.msc.",
      "Also check the **Power Automate agent launcher service** is running."
    )
  ],
  prevention: [ul("Leave the service on its default account unless you need a custom one.", "If you use a custom account, exclude it from password expiry or update the service when it changes.")],
  faqs: [
    { question: "Can I change the account UIFlowService runs as?", answer: "Yes, with the Power Automate for desktop troubleshooter or the service's Log On tab, but that account then needs Log on as a service, Remote Desktop Users membership and a password that doesn't expire unexpectedly." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [machineGuide],
  relatedErrors: ["uiflowservicenordppermissions-desktop-flow", "nolistenerconnected-desktop-flow"],
  sources: [runErrorsDoc, automateDoc("desktop-flows/troubleshoot", "Troubleshoot desktop flows")]
};

const noListener: ErrorPage = {
  ...base,
  slug: "nolistenerconnected-desktop-flow",
  message: "NoListenerConnected: The endpoint wasn't found. There are no listeners connected to the endpoint.",
  title: "Fix NoListenerConnected and ConnectionNotEstablished in desktop flows",
  shortTitle: "NoListenerConnected",
  description: "Why Power Automate can't reach the machine for a desktop flow run (HTTP 404), with NoListenerConnected, ConnectionNotEstablished or ConnectionTimeout, and how to check the machine is online and can reach the required endpoints.",
  keywords: ["NoListenerConnected", "ConnectionNotEstablished", "ConnectionTimeout desktop flow", "desktop flow machine offline", "desktop flow firewall endpoints"],
  quickAnswer: "The cloud can't reach the machine. Either it's offline, asleep or restarting, or a firewall or proxy blocks the Power Automate endpoints it needs. Check the machine is on and shows as connected in the machine runtime app and in Monitor > Machines, that the Power Automate service is running, and that the required URLs are allowed through the firewall and proxy.",
  variants: ["ConnectionNotEstablished", "ConnectionTimeout", "None of the connected listeners accepted the connection within the allowed timeout.", "This request operation didn't receive a reply within the configured timeout."],
  meaning: [p("Registered machines keep an outbound connection to Power Automate so the cloud can send them runs. These 404 errors mean that connection isn't there, or the machine didn't answer in time.")],
  causes: [ol("The machine is off, asleep, hibernating or restarting.", "The network dropped, or a VPN changed routing.", "A firewall or proxy blocks the Power Automate service endpoints.", "The Power Automate service on the machine is stopped.")],
  fixes: [
    ol(
      "Check the machine's status in **Monitor > Machines** and in the machine runtime app.",
      "Make sure the machine doesn't sleep. Set power options to never sleep on bot machines.",
      "Check the Power Automate service is running in services.msc.",
      "Ask IT to allow the endpoints listed in Microsoft's IP address configuration article for desktop flows, including through any proxy.",
      "Run the Power Automate for desktop troubleshooter's connectivity checks."
    )
  ],
  prevention: [ul("Turn off sleep on bot machines and schedule Windows updates out of hours.", "Use a machine group so runs go to another machine if one is unreachable.")],
  faqs: [
    { question: "My machine is on. Why does it say no listeners connected?", answer: "The Power Automate service may be stopped, or the network or proxy may block its outbound connection. Check the service and the required endpoints." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [machineGuide],
  relatedErrors: ["uiflowagentnotavailable-desktop-flow", "machinenotfound-desktop-flow", "nocandidatemachine-desktop-flow"],
  sources: [runErrorsDoc, automateDoc("ip-address-configuration", "IP address configuration")]
};

const groupEmpty: ErrorPage = {
  ...base,
  slug: "groupisempty-desktop-flow",
  message: "GroupIsEmpty: The machine group is empty.",
  title: "Fix GroupIsEmpty: the machine group has no machines",
  shortTitle: "GroupIsEmpty",
  description: "Why a desktop flow run fails with GroupIsEmpty, and how to add machines to the group, or fix the connection when the group was deleted (XrmMachineGroupNotFound).",
  keywords: ["GroupIsEmpty", "machine group is empty", "XrmMachineGroupNotFound", "add machine to group desktop flow", "machine group deleted"],
  quickAnswer: "The desktop flow connection targets a machine group with no machines in it. Add at least one machine from its machine runtime app (Machine group, pick the group, enter the group password, Add machine), then start new runs. If the group itself was deleted you'll see XrmMachineGroupNotFound: create the group again and update the connection.",
  variants: ["XrmMachineGroupNotFound", "Add machines to the group, then reschedule new runs."],
  meaning: [p("Runs that target a group are handed to its machines. With none in the group, there's nowhere to run.")],
  causes: [ol("The group was created but no machine was added yet.", "Machines were removed, re-registered elsewhere, or moved to another environment.", "The group was deleted, which gives XrmMachineGroupNotFound.")],
  fixes: [ol("On a machine, open **Power Automate machine runtime > Machine group**, choose the group and select **Add machine** with the group password.", "Check the group in **Monitor > Machines > Machine groups** shows the machine.", "For a deleted group, create it again, add machines, and edit the desktop flow connection to target it.", "Start new runs; failed ones aren't retried automatically.")],
  prevention: [ul("Keep at least two machines in production groups.", "Store the group password somewhere the team can reach.")],
  faqs: [
    { question: "I lost the group password. How do I add a machine?", answer: "It can't be recovered. Regenerate it from a machine already in the group: in the machine runtime app, choose Edit group password and Re-generate password." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [groupGuide],
  relatedErrors: ["nocandidatemachine-desktop-flow", "machinenotfound-desktop-flow"],
  sources: [runErrorsDoc, groupsDoc]
};

const machineNotFound: ErrorPage = {
  ...base,
  slug: "machinenotfound-desktop-flow",
  message: "MachineNotFound",
  title: "Fix MachineNotFound in a desktop flow run",
  shortTitle: "MachineNotFound",
  description: "Why a desktop flow fails with MachineNotFound or EndpointDoNotExist when the machine was unregistered or re-registered, or the environment moved region, and how to register it and fix the connection.",
  keywords: ["MachineNotFound", "EndpointDoNotExist", "desktop flow machine not found", "re-register machine Power Automate", "desktop flow DnsError"],
  quickAnswer: "Power Automate no longer knows the machine the connection points at. It was unregistered or deleted, re-registered (which gives it a new identity), or the environment was moved to another region. Check the machine's status in the machine runtime app and Monitor > Machines, register it again if needed, and edit the desktop flow connection to point at it.",
  variants: ["EndpointDoNotExist", "DnsError", "The endpoint wasn't found. Register your machine again and schedule new runs."],
  meaning: [p("The connection or run refers to a machine registration that doesn't exist any more, or whose endpoint changed during the run.")],
  causes: [ol("The machine was deleted in the portal or unregistered in the runtime app.", "It was re-registered during a run, so the old endpoint vanished.", "The environment was moved to a different region.", "Windows was reset, losing the registration.")],
  fixes: [ol("Open the machine runtime app and check it's signed in and registered in the right environment.", "If not, register it again.", "Edit the desktop flow connection so it targets the registered machine or its group.", "Start new runs.")],
  prevention: [ul("Don't re-register machines while runs are going; use maintenance mode first.", "Point production connections at machine groups, so one machine's registration doesn't break them.")],
  faqs: [
    { question: "Why did re-registering my machine break the flows?", answer: "Registering again creates a new machine record. Connections that pointed at the old one fail until you edit them to target the new one." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [machineGuide],
  relatedErrors: ["sessionnotfound-desktop-flow", "groupisempty-desktop-flow", "nolistenerconnected-desktop-flow"],
  sources: [runErrorsDoc, machinesDoc]
};

const sessionNotFound: ErrorPage = {
  ...base,
  slug: "sessionnotfound-desktop-flow",
  message: "SessionNotFound: The Windows session on the machine for the given run can't be found.",
  title: "Fix SessionNotFound in an unattended desktop flow",
  shortTitle: "SessionNotFound",
  description: "Why an unattended desktop flow loses its Windows session, usually because the machine rebooted mid-run or the VM was cloned after Power Automate was installed, and how to fix each.",
  keywords: ["SessionNotFound", "desktop flow session can't be found", "cloned VM Power Automate", "machine rebooted during desktop flow", "SessionHasLoggedOff"],
  quickAnswer: "Power Automate can't find the Windows session it was using for the run. Either the machine restarted during the run, often for Windows updates, or the VM was cloned after Power Automate was installed, so several machines share one identity. For a reboot, schedule updates outside run times and run again. For a cloned VM, delete the machine in the portal and register each VM again.",
  variants: ["SessionHasLoggedOff"],
  meaning: [p("The run's session disappeared, or another machine with the same registration answered for it.")],
  causes: [ol("The machine rebooted or the session was signed out during the run.", "The VM was cloned after the machine runtime was installed and registered.", "A session time limit policy ended the session.")],
  fixes: [
    ol("Check the machine's event log for a restart at the time of the run.", "Schedule Windows updates and restarts outside run hours, or use maintenance mode while patching.", "For cloned VMs, delete the machine in **Monitor > Machines**, then reinstall or re-register the runtime on each VM so each has its own identity.", "Check remote desktop session time limit policies aren't shorter than your longest run.")
  ],
  prevention: [ul("Install Power Automate after imaging, never in the base image.", "Use maintenance mode before planned restarts.")],
  faqs: [
    { question: "Can I clone a VM that has Power Automate for desktop installed?", answer: "Not after the machine runtime is installed and registered. Install it on each VM after cloning, or the copies share one identity." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [machineGuide, { href: "/guides/power-automate-desktop-install-requirements", label: "Install Power Automate for desktop" }],
  relatedErrors: ["machinenotfound-desktop-flow", "sessioncreationtimeout-desktop-flow"],
  sources: [runErrorsDoc, machinesDoc]
};

const throttled: ErrorPage = {
  ...base,
  slug: "desktopflowsactionthrottled-desktop-flow",
  message: "DesktopFlowsActionThrottled",
  title: "Fix DesktopFlowsActionThrottled: too many runs on one connection",
  shortTitle: "DesktopFlowsActionThrottled",
  description: "Why the Run a flow built with Power Automate for desktop action fails with HTTP 429 DesktopFlowsActionThrottled, the per-connection limit, and how to spread runs across connections.",
  keywords: ["DesktopFlowsActionThrottled", "desktop flow throttled", "desktop flow 429", "70 desktop flow runs per minute", "desktop flow connection limit"],
  quickAnswer: "Too many desktop flow runs are being started through the same desktop flow connection. One connection supports up to 70 runs a minute. Spread the flows across several connections (each with its own account), slow down how fast the cloud flow starts runs, for example with concurrency control on an Apply to each, and check the connection's usage.",
  variants: ["The desktop flow action failed because of throttling."],
  meaning: [p("Power Automate limits how many desktop flow runs one connection can start in a short time. Above it, the cloud flow action is rejected with HTTP 429.")],
  causes: [ol("An Apply to each with high concurrency starts a desktop flow per item.", "Many cloud flows share one connection.", "A trigger fired for a large batch at once.")],
  fixes: [ol("Lower the Apply to each's concurrency, or add a delay between runs.", "Create more desktop flow connections and split the cloud flows between them.", "Send work through a [work queue](/guides/power-automate-work-queues) and have each desktop flow process many items, instead of one run per item.")],
  prevention: [ul("Batch items: one desktop flow run that processes 100 rows is better than 100 runs.", "Plan connection usage for high-volume flows.")],
  faqs: [
    { question: "What is the desktop flow run limit per connection?", answer: "Up to 70 desktop flow runs per minute for each connection." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [cloudGuide],
  relatedErrors: ["desktopflowsactiontimeout-desktop-flow", "uiflowalreadyrunning-desktop-flow"],
  sources: [runErrorsDoc, automateDoc("desktop-flows/trigger-desktop-flows", "Trigger desktop flows from cloud flows")]
};

const actionTimeout: ErrorPage = {
  ...base,
  slug: "desktopflowsactiontimeout-desktop-flow",
  message: "DesktopFlowsActionTimeout",
  title: "Fix DesktopFlowsActionTimeout: the desktop flow ran too long",
  shortTitle: "DesktopFlowsActionTimeout",
  description: "Why the cloud flow's desktop flow action fails with DesktopFlowsActionTimeout, how to raise the action's timeout, and when to split a long desktop flow into shorter ones.",
  keywords: ["DesktopFlowsActionTimeout", "desktop flow timeout", "Run a flow built with Power Automate for desktop timeout", "long running desktop flow", "desktop flow exceeded maximum duration"],
  quickAnswer: "The desktop flow ran longer than the timeout set on the cloud flow's Run a flow built with Power Automate for desktop action. Open the action's Settings and raise Timeout to more than your longest expected run, as an ISO 8601 duration such as PT6H. If runs are that long because they process many items, split the work into shorter runs or use a work queue.",
  variants: ["The execution of the desktop flow action exceeded maximum duration."],
  meaning: [p("The cloud flow stopped waiting for the desktop flow because the action's timeout passed.")],
  causes: [ol("The timeout is shorter than the run really takes.", "The desktop flow is waiting for something that never appears, such as a window, with no timeout of its own.", "It processes more items than it used to.")],
  fixes: [
    ol("Select the action's **...** > **Settings**, and set **Timeout**, for example PT6H for six hours.", "Add timeouts to Wait for window and Wait for UI element actions inside the desktop flow so it fails fast instead of hanging.", "Split large batches into several runs, or process from a work queue."),
    code("PT30M   30 minutes\nPT6H    6 hours\nP1D     1 day", "ISO 8601 durations")
  ],
  prevention: [ul("Measure normal run times and set the timeout with headroom.", "Remember that time waiting in the queue also counts towards the wait.")],
  faqs: [
    { question: "Can a desktop flow run for more than a day?", answer: "Yes, if the action's timeout allows it. Microsoft recommends raising the timeout for flows that run longer than 24 hours." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [cloudGuide],
  relatedErrors: ["desktopflowsactionthrottled-desktop-flow", "nocandidatemachine-desktop-flow"],
  sources: [runErrorsDoc, automateDoc("desktop-flows/run-desktop-flows-best-practices", "Desktop flow best practices")]
};

const schemaVersion: ErrorPage = {
  ...base,
  slug: "unsupportedrpascriptschemaversion-desktop-flow",
  message: "UnsupportedRpaScriptSchemaVersion",
  title: "Fix a desktop flow saved by a newer Power Automate for desktop",
  shortTitle: "UnsupportedRpaScriptSchemaVersion",
  description: "Why a desktop flow saved in a newer Power Automate for desktop fails on a machine with an older version, and how to update the machines and keep versions in step.",
  keywords: ["UnsupportedRpaScriptSchemaVersion", "desktop flow newer version", "update Power Automate for desktop", "InvalidUIFlowsCertificates", "desktop flow version mismatch"],
  quickAnswer: "The desktop flow was saved with a newer version of Power Automate for desktop than the one installed on the machine that tried to run it. Install the latest Power Automate for desktop on that machine (and every machine in its group), then run again.",
  variants: ["InvalidUIFlowsCertificates", "The selected flow was issued by a later version of Power Automate for desktop."],
  meaning: [p("Each version of the designer saves flows in a schema the runtime must understand. An older runtime can't read a flow saved by a newer designer. InvalidUIFlowsCertificates is similar: the installed version is old enough that its certificate expired.")],
  causes: [ol("A maker updated their designer and saved the flow; the run machine wasn't updated.", "Machines in one group are on different versions.", "Automatic updates are off on MSI installs.")],
  fixes: [ol("Install the latest Power Automate for desktop on the run machine.", "Update every machine in the same group to the same version.", "Run the flow again.")],
  prevention: [ul("Turn on automatic updates for MSI installs (version 2.54 and later), or update bot machines on a schedule.", "Update run machines before makers' PCs.")],
  faqs: [
    { question: "How do I check the installed version?", answer: "In Power Automate for desktop, open Help and About. In the portal, Monitor > Machines shows each machine's version." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [{ href: "/guides/power-automate-desktop-install-requirements", label: "Install and update Power Automate for desktop" }],
  relatedErrors: ["machinenotfound-desktop-flow"],
  sources: [runErrorsDoc, automateDoc("desktop-flows/install", "Install Power Automate")]
};

const accountLocked: ErrorPage = {
  ...base,
  slug: "accountlockedout-desktop-flow",
  message: "AccountLockedOut",
  title: "Fix AccountLockedOut in an unattended desktop flow",
  shortTitle: "AccountLockedOut",
  description: "Why the Windows account in a desktop flow connection gets locked out, usually by retries with an old password, and how to unlock it and stop it happening with credentials in Azure Key Vault.",
  keywords: ["AccountLockedOut", "desktop flow account locked", "desktop flow password rotation", "unattended desktop flow lockout policy", "SessionCreationInvalidCredentials"],
  quickAnswer: "Windows locked the connection's account after too many failed sign-ins or password changes. It's an Active Directory or local policy, not a Power Automate licence problem. Usually the password was rotated but the desktop flow connection still has the old one, so every run fails and adds to the count. Unlock the account, update the connection's password, and move it to a credential in Azure Key Vault so rotations don't break it.",
  variants: ["SessionCreationInvalidCredentials"],
  meaning: [p("The account in the desktop flow connection is locked by an account lockout policy, so Windows won't create a session for it.")],
  causes: [ol("The password changed and the connection wasn't updated.", "The username is in the wrong format, so each attempt fails. Use user@domain.com for Entra joined machines and DOMAIN\\user for domain-joined ones.", "Many scheduled runs retried quickly with bad credentials.")],
  fixes: [ol("Ask IT to unlock the account, and check its sign-in logs.", "Edit the desktop flow connection with the current password and the right username format.", "Turn off or pause schedules until the connection is fixed, so they don't lock it again.")],
  prevention: [ul("Use a [credential in Azure Key Vault](/guides/power-automate-desktop-credentials-key-vault) so password rotation updates one secret.", "Agree rotation timing with the team that owns the bot account.")],
  faqs: [
    { question: "Is AccountLockedOut caused by Power Automate?", answer: "No. Windows or Active Directory locks the account under your organization's lockout policy. Power Automate just reports it." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [{ href: "/guides/power-automate-desktop-flow-connections", label: "Desktop flow connections" }],
  relatedErrors: ["windowsidentityincorrect-credentials-invalid-desktop-flow", "logon-type-has-not-been-granted-desktop-flow"],
  sources: [runErrorsDoc, automateDoc("desktop-flows/desktop-flow-connections", "Manage desktop flow connections")]
};

const passwordless: ErrorPage = {
  ...base,
  slug: "nosessionfoundforpasswordless-desktop-flow",
  message: "NoSessionFoundForPasswordless",
  title: "Fix NoSessionFoundForPasswordless with connect with sign-in",
  shortTitle: "NoSessionFoundForPasswordless",
  description: "Why a desktop flow using a connect with sign-in (passwordless) connection fails when the user has no open session on the machine, and the related tenant allowlist error on domain-joined machines.",
  keywords: ["NoSessionFoundForPasswordless", "connect with sign-in desktop flow", "passwordless desktop flow", "UnallowedTenantForConnectWithSignIn", "PasswordlessTokenExpiry"],
  quickAnswer: "Connect with sign-in connections can only run attended, in a session the user already has open. Sign in on the machine as that user, keep the session unlocked, and run again. If nobody will be signed in, use a username and password (or credential) connection with unattended mode and Process capacity instead.",
  variants: ["UnallowedTenantForConnectWithSignIn", "PasswordlessTokenExpiry", "An opened session on the machine is required to run the desktop flow in attended mode."],
  meaning: [p("A passwordless connection has no password to create a Windows session, so it needs one that's already open.")],
  causes: [ol("The user isn't signed in on the machine.", "The flow is set to Unattended, which this connection type doesn't support.", "On a domain-joined (not Entra joined) machine, the tenant isn't allowlisted, giving UnallowedTenantForConnectWithSignIn.", "The action's asynchronous pattern is off, which can give PasswordlessTokenExpiry.")],
  fixes: [ol("Sign in as the connection's user and leave the session unlocked.", "Set the cloud flow action's run mode to Attended.", "Ask IT to allowlist the Power Platform tenant on domain-joined machines.", "Leave the asynchronous pattern on in the action's settings.")],
  prevention: [ul("Use connect with sign-in only for flows people start while they're at their PC.", "Remember queued runs with this connection can wait for one hour at most.")],
  faqs: [
    { question: "Can a connect with sign-in connection run unattended?", answer: "No. It works only for attended runs where the user is already signed in." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [{ href: "/guides/power-automate-desktop-flow-connections", label: "Desktop flow connections" }],
  relatedErrors: ["attendedusersessionnotactive-desktop-flow"],
  sources: [runErrorsDoc, automateDoc("desktop-flows/desktop-flow-connections", "Manage desktop flow connections")]
};

export const desktopFlowErrors2: ErrorPage[] = [
  noCandidate,
  alreadyRunning,
  attendedNotActive,
  sessionExists,
  win10Session,
  tooManySessions,
  rdpNotEnabled,
  serviceNoRdp,
  agentNotAvailable,
  noListener,
  groupEmpty,
  machineNotFound,
  sessionNotFound,
  throttled,
  actionTimeout,
  schemaVersion,
  accountLocked,
  passwordless
];
