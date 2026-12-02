import { automateDoc, code, learnDoc, note, ol, p, section, table, ul, type Guide } from "./types";

// Checked on 2026-12-01 against "Manage cloud flow run history in Dataverse" (solution flows only, the FlowRun columns,
// 28-day default and 2,419,200 seconds, the admin center choices of 28, 14 and 7 days or Disabled,
// FlowRunTimeToLiveInSeconds, TTLInSeconds, FlowEvent codes, read access for owners, the 20 GB partition limit,
// not lossless, don't trigger on FlowRun, request limits, Application Insights), the Flow Run (flowrun) table
// reference (logical names, duration in milliseconds) and "Explore Power Automate's automation center" (Runs and
// Errors pages, up to an hour's delay, the Flow Run read privilege in the Environment Maker role).

const published = "2026-12-01";

export const flowRunHistoryGuide: Guide = {
  slug: "power-automate-flow-run-history-dataverse",
  title: "Flow run history in Dataverse: find failed runs across flows and keep history longer",
  shortTitle: "Flow run history in Dataverse",
  description: "How cloud flow run history in Dataverse works: the Flow Run table, which flows it covers, how long runs are kept and how to change it, a daily failed-runs report flow, and the gaps to know before you rely on it.",
  eyebrow: "Power Automate how-to",
  keywords: [
    "Power Automate run history Dataverse",
    "FlowRun table Power Automate",
    "Power Automate run history 28 days",
    "keep flow run history longer",
    "FlowRunTimeToLiveInSeconds",
    "list failed flow runs all flows",
    "Power Automate automation center runs"
  ],
  published,
  updated: published,
  quickAnswer: "In environments with Dataverse, every run of a flow that is in a solution is also written as a row in the Flow Run table, with its status, start and end time, error code and error message. You can read those rows like any table: in the automation center, in the table view, or with the Dataverse connector's List rows. Rows are kept for 28 days by default. An administrator can shorten that in the Power Platform admin center, or set a longer custom value, which uses more Dataverse storage. The data can be incomplete, so use it for reports and alerts, not as an audit record.",
  sections: [
    section(
      "what",
      "What gets recorded",
      p("Each flow run becomes one row in the **Flow Run** table (`flowrun`). Only flows that live in a solution, with their definitions in Dataverse, are recorded. Flows outside solutions keep their run history on the flow's details page only."),
      table(
        ["Column", "Logical name", "Holds"],
        ["Name", "`name`", "The run's ID, the same one the flow's run history shows"],
        ["Status", "`status`", "How the run ended, such as Failed"],
        ["Start time, End time", "`starttime`, `endtime`", "When the run started and finished"],
        ["Duration", "`duration`", "How long the run took, in milliseconds"],
        ["Trigger type", "`triggertype`", "Automated, Scheduled or Manual"],
        ["Error code, Error message", "`errorcode`, `errormessage`", "Why a failed run failed"],
        ["Workflow", "`workflow`", "A lookup to the flow"],
        ["Is primary, Parent run", "`isprimary`, `parentrunid`", "Whether a child flow run was started by another flow"],
        ["Time to live", "`ttlinseconds`", "Seconds until the row is deleted"]
      ),
      p("The rows are owned by the flow's primary owner and stored in an elastic table. They use the environment's Dataverse database storage."),
      note("Microsoft says writing the rows doesn't count towards Power Platform request limits, but reading them does. A flow that reads the table every few minutes uses requests like any other.")
    ),
    section(
      "where",
      "Where to look at it",
      ul(
        "**The automation center.** Its Runs and Errors pages are built on this data, with filters and charts across all your flows. Microsoft says new runs can take up to an hour to appear there.",
        "**The table itself.** In Power Apps, open **Tables**, show **All** tables, and open **Flow Run**. You can filter and export the rows like any table.",
        "**A flow or an app.** Use the Dataverse connector's **List rows** on the **Flow Runs** table, or add the table to a canvas app or a Power BI report."
      ),
      p("To read the table, a user needs the read privilege on Flow Run. Microsoft says it is included in the Environment Maker role in standard environments.")
    ),
    section(
      "report",
      "Build a daily failed-runs report",
      p("One scheduled flow can tell you every morning which flows failed yesterday, instead of each owner reading their own email notifications."),
      ol(
        "Create a scheduled cloud flow inside a solution, running once a day.",
        "Add **List rows** from the Dataverse connector, with **Table name** set to **Flow Runs**.",
        "Set **Filter rows** to the failed runs of the last day, as below.",
        "Set **Select columns** to the columns the report uses, as below, so the flow doesn't fetch the rest.",
        "Add **Create HTML table** with the rows, then **Send an email (V2)** or **Post message in a chat or channel** to send it.",
        "Put a **Condition** before the message that checks the number of rows is more than 0, so nobody gets an empty report."
      ),
      code(`status eq 'Failed' and starttime ge @{addDays(utcNow(), -1)}`, "Filter rows"),
      code(`name,starttime,errorcode,errormessage,_workflow_value`, "Select columns"),
      code(`length(outputs('List_rows')?['body/value'])`, "Number of failed runs"),
      p("To show each flow's name, expand the **Workflow** lookup in **Expand Query** with `Workflow($select=name)`, or look the flow up with **Get a row by ID** on the **Processes** table."),
      note("Don't use **When a row is added, modified or deleted** on the Flow Run table. Microsoft warns this makes an endless loop, because every run of the trigger flow adds another row.")
    ),
    section(
      "retention",
      "Keep runs for longer, or for less time",
      p("Rows are deleted automatically when their time to live runs out. The default is 28 days, which is 2,419,200 seconds. The flow's own run history page isn't affected by this setting."),
      table(
        ["Where", "Choices", "Who"],
        ["Power Platform admin center: environment, **Settings**, **Product**, **Features**, **Cloud flow run history in Dataverse**", "28 days, 14 days, 7 days or Disabled", "An administrator"],
        ["The `FlowRunTimeToLiveInSeconds` column of the environment's Organization row", "Any number of seconds. 0 stops recording", "An administrator, in the table view or with the Web API"]
      ),
      p("A longer value only applies to runs recorded after the change. Common values in seconds:"),
      table(
        ["Days", "Seconds"],
        ["7", "604,800"],
        ["14", "1,209,600"],
        ["28", "2,419,200"],
        ["60", "5,184,000"]
      ),
      p("Keeping runs longer costs Dataverse storage. If the environment runs short, an administrator can lower the value, or set **Time to live** on a set of existing Flow Run rows so they are deleted within a minute or two. Deleted rows can't be recovered."),
      p("For history you must keep for months, such as a compliance record, copy what you need into your own table or list on a schedule, because no setting here keeps runs forever.")
    ),
    section(
      "gaps",
      "Gaps to know before you rely on it",
      ul(
        "**It isn't complete.** Microsoft says the data stream isn't transactional, so a small number of runs can be missing. The flow's own run history page is the complete record.",
        "**Busy owners can lose rows.** Runs can be throttled and skipped when one user has many flows with high run rates, and each user's partition is limited to 20 GB.",
        "**Owners need read access.** If a flow's primary owner can't read the Flow Run table, that flow's runs aren't recorded.",
        "**Shared flows aren't shared rows.** Each row belongs to the flow's primary owner, so co-owners may not see it.",
        "**Gaps are logged.** The **Flow Event** table gets rows when recording was paused, for example because the time to live was set to 0 or storage ran out. No event doesn't prove nothing is missing."
      ),
      p("For complete, detailed monitoring across an organisation, including each trigger and action, Microsoft points administrators to Application Insights for cloud flows.")
    )
  ],
  faqs: [
    { question: "How long does Power Automate keep flow run history?", answer: "The flow details page shows the last 28 days. Run history in the Dataverse Flow Run table is also kept for 28 days by default, and an administrator can change it per environment." },
    { question: "Can I keep Power Automate run history for longer than 28 days?", answer: "Yes, for flows in solutions. An administrator sets a larger FlowRunTimeToLiveInSeconds value on the environment's Organization row. It uses more Dataverse storage and only applies to new runs." },
    { question: "How do I find all failed flow runs in an environment?", answer: "Use the automation center's Errors and Runs pages, or list rows from the Flow Run table with a filter of status eq 'Failed'." },
    { question: "Why is my flow missing from the Flow Run table?", answer: "The flow may not be in a solution, its owner may not have read access to the table, recording may be turned off for the environment, or the run may be less than an hour old." },
    { question: "Does reading the Flow Run table use Power Platform requests?", answer: "Yes. Writing the rows doesn't count, but reading them through the API or a flow does." }
  ],
  relatedTools: ["odata-filter-query-builder"],
  relatedPatterns: ["power-platform-request-limits-monitor", "power-automate-try-catch-scope-error-handling"],
  relatedLinks: [
    { href: "/guides/power-automate-solution-aware-cloud-flows", label: "Solution-aware cloud flows" },
    { href: "/guides/troubleshoot-failed-flow-run", label: "Troubleshoot a failed flow run" },
    { href: "/guides/dataverse-elastic-tables-vs-standard-tables", label: "Elastic tables vs standard tables" }
  ],
  sources: [
    automateDoc("dataverse/cloud-flow-run-metadata", "Manage cloud flow run history in Dataverse"),
    learnDoc("power-apps/developer/data-platform/reference/entities/flowrun", "Flow Run (flowrun) table reference"),
    automateDoc("automation-center-overview", "Explore Power Automate's automation center")
  ]
};
