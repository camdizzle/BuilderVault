import { code, learnDoc, ol, p, ul } from "../guides/types";
import type { ErrorPage } from "./types";

// Checked on 2026-12-25 against:
// - Troubleshoot Dataverse bulk operation errors (SupportArticles-docs support/power-platform/dataverse/bulk-deleting-data/
//   bulk-operation-errors.md, ms.date 2023-11-09): "Generic SQL error" with Sql Number 1205 (-2147204784) and "The
//   transaction of the SQL command has already been rolled back or committed" (-2147220907), both caused by concurrent
//   updates to the same record.
// - Scalable Customization Design: Concurrency issues (power-apps/developer/data-platform/scalable-customization-design/
//   concurrency-issues, updated 2022-02-15): async plug-ins and workflows run in parallel, synchronous chains extend locks.
// - Scalable Customization Design: Transaction design patterns (updated 2023-11-02): consistent lock ordering, short
//   transactions, one update per record, no counters on parent or user rows.
// Microsoft documents no other Dataverse deadlock messages word for word, so only these two have pages.

const base = { product: "Dataverse" as const, published: "2026-12-25", updated: "2026-12-25" };

const bulkErrorsDoc = learnDoc("troubleshoot/power-platform/dataverse/bulk-deleting-data/bulk-operation-errors", "Troubleshoot Dataverse bulk operation errors");
const concurrencyDoc = learnDoc("power-apps/developer/data-platform/scalable-customization-design/concurrency-issues", "Scalable customization design: concurrency issues");
const transactionDoc = learnDoc("power-apps/developer/data-platform/scalable-customization-design/transaction-design-patterns", "Scalable customization design: transaction design patterns");
const pluginErrorsDoc = learnDoc("troubleshoot/power-platform/dataverse/plug-in-execution/dataverse-plug-ins-errors", "Troubleshoot Dataverse plug-ins");

const dataverseGuide = { href: "/guides/power-automate-dataverse-quick-start", label: "Dataverse connector quick start" };
const concurrencyGuide = { href: "/guides/power-automate-trigger-settings-concurrency-split-on-retry", label: "Trigger concurrency, split on and retry settings" };

const findTheCollision = [
  ol(
    "Note the table and row the failed request was writing to. The flow run, plug-in trace log or your own logging shows it.",
    "List everything that writes to that row: flows with a Dataverse trigger, loops with concurrency turned on, plug-ins and classic workflows registered on the table, and integrations.",
    "Look for two of them running at the same moment against the same row. A common case is many child rows each updating one parent row, such as a total or a counter.",
    "Check for chains: a synchronous plug-in or workflow that updates another row can start more synchronous steps, all in the same transaction, so locks are held longer than you expect."
  )
];

const genericSqlDeadlock: ErrorPage = {
  ...base,
  slug: "generic-sql-error-sql-number-1205-deadlock-dataverse",
  message: "Generic SQL error. CRM ErrorCode: -2147204784 Sql ErrorCode: -2146232060 Sql Number: 1205",
  title: "Fix \"Generic SQL error\" Sql Number 1205 (deadlock) in Dataverse",
  shortTitle: "Generic SQL error, Sql Number 1205",
  description: "Why a Dataverse update fails with Generic SQL error and Sql Number 1205, a SQL Server deadlock, why it happens when the same row is updated at the same time, and how to change flows, plug-ins and bulk jobs so it stops.",
  keywords: [
    "Generic SQL error Dataverse",
    "Sql Number: 1205",
    "-2147204784",
    "Dataverse deadlock",
    "SQL deadlock Power Automate Dataverse",
    "Sql error: Generic SQL error",
    "Dataverse 1205 deadlock victim",
    "Update a row Generic SQL error"
  ],
  quickAnswer: "Sql Number 1205 is SQL Server's deadlock error. Two operations were each waiting for a lock the other held, so the database ended one of them, and yours lost. Microsoft says this happens when the same record is updated concurrently, and the fix is not to send concurrent requests to the same record. In Power Automate that usually means turning off concurrency on the loop or trigger that updates a shared row.",
  variants: [
    "Sql error: Generic SQL error",
    "Error Code: -2147204784",
    "Sql ErrorCode: -2146232060",
    "Sql Number: 1205",
    "0x80044150"
  ],
  meaning: [
    p("Dataverse stores rows in SQL Server. To change a row safely, an operation takes a lock on it and keeps the lock until its whole transaction finishes."),
    p("A deadlock happens when two operations each hold a lock the other needs. Operation A has row X and waits for row Y, while operation B has row Y and waits for row X. Neither can continue, so SQL Server picks one, rolls it back and returns error 1205. Dataverse wraps that in **Generic SQL error**."),
    p("Nothing is wrong with your data or your columns. The failure depends on timing, which is why the same flow or job works when you test it alone and fails under real load.")
  ],
  causes: [
    ol(
      "**Concurrent updates to the same row.** This is the cause Microsoft names. Typical examples: an **Apply to each** loop with concurrency turned on that updates the same parent row from every item, or many flow runs that all update one shared record.",
      "**Several automations on one event.** Microsoft notes that asynchronous plug-ins and workflows fired from the same event on the same row are likely to run in parallel, and they often update the same parent row.",
      "**Bulk operations.** Bulk create, update or delete requests sent in parallel that touch the same rows, or rows linked by relationships.",
      "**Rows locked in a different order.** Two processes that update the same set of rows, but in a different order, can deadlock each other. Microsoft's example is two transactions updating User X and User Y in opposite orders.",
      "**Long synchronous chains.** A synchronous plug-in or workflow that triggers more synchronous steps keeps every lock for the whole chain, which makes collisions more likely."
    ),
    p("Where to look:"),
    ...findTheCollision
  ],
  fixes: [
    p("**Stop parallel writes to the same row.** In Power Automate, open the loop's settings and turn **Concurrency control** off, or set the degree of parallelism to 1, for any loop that updates a shared row. If many runs of the flow update the same row, set the trigger's concurrency to 1 so runs queue instead of overlapping. See " + "[trigger settings](/guides/power-automate-trigger-settings-concurrency-split-on-retry)" + "."),
    p("**Update a row once, not many times.** Microsoft recommends consolidating updates to the same row into a single update, as late in the transaction as possible. In a flow, collect the values first, then send one **Update a row**."),
    p("**Don't keep counters on a parent or user row.** Microsoft specifically advises against storing counts, such as open tasks per user, on a parent or user row that many operations update. Calculate the number when it's needed, or use a rollup column."),
    p("**Lock rows in the same order everywhere.** In plug-ins and integrations that update several rows, always update them in a consistent order, for example by ID. Microsoft says this alone prevents many deadlocks: the second process waits instead of deadlocking."),
    p("**Move slow work out of the transaction.** Work that doesn't need to roll back with the save can run in an asynchronous plug-in or a flow, so the original transaction and its locks end sooner."),
    p("**Retry once the collision has passed.** A deadlock depends on timing, so the same request sent again a moment later usually succeeds. Make sure your code or flow retries rather than giving up, but fix the parallel writes too, or the errors come back under load."),
    code(`// Plug-in or integration: update related rows in a consistent order
var ordered = rowsToUpdate.OrderBy(r => r.Id);
foreach (var row in ordered)
{
    service.Update(row);
}`, "Consistent order (C#)")
  ],
  prevention: [
    ul(
      "Draw out every flow, plug-in and workflow that fires on the busiest tables, and look for several writing to the same parent row.",
      "Test bulk jobs and flows with realistic volumes and other users working, not one record at a time.",
      "Keep plug-ins short and avoid parallel threads inside them. Microsoft calls parallel execution in plug-ins an anti-pattern.",
      "Use smaller batches for bulk operations and spread big jobs over time."
    )
  ],
  faqs: [
    { question: "What does Sql Number 1205 mean in Dataverse?", answer: "It's SQL Server's deadlock error. Two operations each held a lock the other needed, so the database cancelled one of them. Dataverse reports it as Generic SQL error with error code -2147204784." },
    { question: "Why does my Power Automate flow get a Dataverse deadlock only sometimes?", answer: "Deadlocks depend on timing. They happen only when two operations update the same rows at the same moment, for example a loop with concurrency turned on, or several flow runs updating one parent row." },
    { question: "How do I stop Dataverse deadlocks in a flow?", answer: "Don't send concurrent updates to the same row. Turn off concurrency on the loop or trigger that updates a shared row, update each row once, and avoid storing counters on a parent row." },
    { question: "Is my data corrupted after a deadlock error?", answer: "No. SQL Server rolls back the operation it cancels, so that change simply wasn't saved. Run it again once the other operation has finished." }
  ],
  relatedTools: [],
  relatedPatterns: ["dataverse-changeset-transaction-power-automate", "chunk-array-into-batches-power-automate"],
  relatedLinks: [dataverseGuide, concurrencyGuide],
  relatedErrors: ["transaction-sql-command-already-rolled-back-or-committed-dataverse", "sql-error-execution-timeout-expired-dataverse", "isv-code-reduced-the-open-transaction-count-dataverse"],
  sources: [bulkErrorsDoc, concurrencyDoc, transactionDoc]
};

const rolledBack: ErrorPage = {
  ...base,
  slug: "transaction-sql-command-already-rolled-back-or-committed-dataverse",
  message: "The transaction of the SQL command has already been rolled back or committed; this is usually caused by a swallowed SQL deadlock exception.",
  title: "Fix \"The transaction of the SQL command has already been rolled back or committed\" in Dataverse",
  shortTitle: "Transaction already rolled back or committed",
  description: "Why Dataverse fails with The transaction of the SQL command has already been rolled back or committed, error -2147220907, what a swallowed SQL deadlock is, and how to fix the concurrent updates and the plug-in code behind it.",
  keywords: [
    "The transaction of the SQL command has already been rolled back or committed",
    "swallowed SQL deadlock exception",
    "-2147220907",
    "Dataverse transaction rolled back or committed",
    "Dataverse plug-in deadlock",
    "Dataverse bulk update deadlock"
  ],
  quickAnswer: "An earlier SQL deadlock ended the transaction, but something carried on as if it hadn't, so the next database command found no transaction to use. Microsoft says this error and the deadlock behind it are likely when the same record is updated concurrently, and the fix is to stop concurrent requests on the same record. If a plug-in catches errors and continues, that code needs fixing too.",
  variants: [
    "Error Code: -2147220907",
    "this is usually caused by a swallowed SQL deadlock exception"
  ],
  meaning: [
    p("This is a deadlock you didn't see. First, two operations updating the same rows deadlocked and SQL Server rolled one of them back. Then the code in that rolled-back operation kept going. When it sent its next command, the transaction it belonged to was already gone, so Dataverse reported this error instead of the original deadlock."),
    p("\"Swallowed\" means something caught the deadlock error and didn't pass it on. In Dataverse, that's usually a synchronous plug-in with a try and catch around a service call. Microsoft notes that inside a plug-in any failed data operation ends the whole transaction, so code can't recover from it and continue.")
  ],
  causes: [
    ol(
      "**The same row is updated at the same time.** Microsoft names this as the likely cause. Parallel bulk requests, loops with concurrency on, or several flows updating one shared row all do it.",
      "**A plug-in catches the deadlock and continues.** The plug-in's try and catch hides the first error, so the next call fails with this message instead.",
      "**Several automations fire on the same row.** Asynchronous plug-ins and workflows from the same event run in parallel and often update the same parent row."
    ),
    p("Where to look:"),
    ...findTheCollision
  ],
  fixes: [
    p("**Stop concurrent requests on the same row.** This is Microsoft's resolution. Send updates for one row one at a time: turn off concurrency on the Power Automate loop or trigger that writes the shared row, and make sure parallel bulk requests don't include the same rows."),
    p("**Let errors stop the plug-in.** If a plug-in wraps service calls in try and catch, it must rethrow, or throw an `InvalidPluginExecutionException`, rather than continue. Then the real deadlock error is reported and the save fails cleanly."),
    code(`try
{
    service.Update(parent);
}
catch (FaultException<OrganizationServiceFault> ex)
{
    // Don't carry on: the transaction is already over.
    throw new InvalidPluginExecutionException("Updating the parent row failed.", ex);
}`, "Plug-in: rethrow, don't swallow (C#)"),
    p("**Reduce what shares a row.** Update each row once per transaction, avoid counters on parent rows, and update related rows in a consistent order. The " + "[Generic SQL error 1205 page](/errors/generic-sql-error-sql-number-1205-deadlock-dataverse)" + " covers these in more detail."),
    p("**Retry the failed request.** The other operation has usually finished by the time you retry, so the request often succeeds. Fixing the parallel writes is what stops it recurring.")
  ],
  prevention: [
    ul(
      "Review plug-ins for try and catch blocks that log an error and carry on.",
      "Keep one owner for each shared row: one flow or one plug-in that updates it, rather than several.",
      "Load-test bulk jobs with realistic volumes before running them in production."
    )
  ],
  faqs: [
    { question: "What is a swallowed SQL deadlock exception?", answer: "A deadlock error that something caught and ignored. The transaction was already rolled back, so the next database command in the same operation fails with The transaction of the SQL command has already been rolled back or committed." },
    { question: "How do I fix The transaction of the SQL command has already been rolled back or committed?", answer: "Microsoft's resolution is to stop concurrent requests on the same record. Also make sure no plug-in catches data errors and continues." },
    { question: "Is this the same as There is no active transaction?", answer: "They're related but not the same. There is no active transaction usually means a plug-in ignored a failed service call. This message says the earlier failure was a deadlock caused by concurrent updates." }
  ],
  relatedTools: [],
  relatedPatterns: ["dataverse-changeset-transaction-power-automate"],
  relatedLinks: [dataverseGuide, concurrencyGuide],
  relatedErrors: ["generic-sql-error-sql-number-1205-deadlock-dataverse", "isv-code-reduced-the-open-transaction-count-dataverse", "sql-error-execution-timeout-expired-dataverse"],
  sources: [bulkErrorsDoc, pluginErrorsDoc, concurrencyDoc, transactionDoc]
};

export const dataverseDeadlockErrors: ErrorPage[] = [genericSqlDeadlock, rolledBack];
