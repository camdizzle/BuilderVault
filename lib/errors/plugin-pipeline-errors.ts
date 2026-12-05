import { code, learnDoc, ol, p, ul } from "../guides/types";
import type { ErrorPage } from "./types";

// Checked on 2026-12-04. Plug-in messages and fixes are from Microsoft's "Troubleshoot Dataverse plug-ins" support
// article. The solution import messages are from the support articles "Concurrent solution operation failures" and
// "InvalidPluginAssemblyContent error when importing a solution". The pipelines pages are from Microsoft knowledge
// articles KA-25562 (stuck deployments) and KA-25563 (resource not found for the segment).

const dv = { product: "Dataverse" as const, published: "2026-12-04", updated: "2026-12-04" };
const sol = { product: "Solution import" as const, published: "2026-12-04", updated: "2026-12-04" };
const pluginDoc = learnDoc("troubleshoot/power-platform/dataverse/plug-in-execution/dataverse-plug-ins-errors", "Troubleshoot Dataverse plug-ins");
const pluginGuide = { href: "/guides/dataverse-first-plug-in-step-by-step", label: "Write your first plug-in" };
const pipelinesGuide = { href: "/guides/power-platform-pipelines-guide", label: "Power Platform pipelines guide" };
const pipelinesKbStuck = { href: "https://community.powerplatform.com/article/KA-25562", label: "Power Platform Pipelines stuck deploying (Microsoft KA-25562)" };
const pipelinesKbSegment = { href: "https://community.dynamics.com/article/KA-25563", label: "Resource not found for segment error when using Power Platform Pipelines (Microsoft KA-25563)" };

const messageSizeExceeded: ErrorPage = {
  ...dv,
  slug: "message-size-exceeded-when-sending-context-to-sandbox-dataverse",
  message: "Message size exceeded when sending context to Sandbox. Message size: ### Mb",
  title: "Fix \"Message size exceeded when sending context to Sandbox\" in Dataverse",
  shortTitle: "Message size exceeded (Sandbox)",
  description: "Why a Dataverse operation fails with error -2147220970, \"Message size exceeded when sending context to Sandbox\", when a plug-in is registered, and how to avoid it.",
  keywords: ["Message size exceeded when sending context to Sandbox", "-2147220970", "Dataverse plug-in message size", "plug-in 116.85 MB"],
  quickAnswer: "The operation's data was larger than 116.85 MB, and a plug-in is registered on that message, so Dataverse refused to pass it to the plug-in sandbox. It usually happens when retrieving a record with many related records that hold large files. Remove the plug-in step from that message if it isn't needed, or change the calling code to work in smaller parts.",
  variants: ["Error Code: -2147220970"],
  meaning: [p("Plug-ins run in a sandbox, and Dataverse sends them the operation's context, including its data. When that payload is over 116.85 MB, Dataverse stops with this error. The message shows the size of the payload that caused it. Without a plug-in on the message, the same operation completes.")],
  causes: [ol("**A retrieve that brings back large files**, such as a record with many related rows holding attachments.", "**A plug-in registered on a broad message**, such as Retrieve or RetrieveMultiple, so even large reads go through the sandbox.")],
  fixes: [
    ol(
      "Find the plug-in step registered on the message in the error, using the Plug-in Registration Tool or the solution's plug-in steps.",
      "If the step isn't needed for this message, remove or disable it.",
      "If the call comes from your own code or a flow, retrieve the data in smaller parts: fewer related rows per call, and leave file and image columns out unless you need them."
    )
  ],
  prevention: [ul("Register plug-in steps on the narrowest message and table you can.", "Add filtering attributes to update steps so they don't run for every change.", "Keep large files in file columns or SharePoint and fetch them only when needed.")],
  faqs: [
    { question: "What is the size limit for plug-in context in Dataverse?", answer: "Microsoft gives 116.85 MB. Over that, operations with a plug-in registered fail with this error." },
    { question: "Can I raise the limit?", answer: "No. It protects the platform's performance. Reduce the payload or remove the plug-in from that message." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [pluginGuide],
  relatedErrors: ["sandbox-worker-process-crashed-dataverse", "isv-code-aborted-the-operation-dataverse"],
  sources: [pluginDoc]
};

const isolationLevel: ErrorPage = {
  ...dv,
  slug: "cannot-start-transaction-with-different-isolation-level-dataverse",
  message: "You cannot start a transaction with a different isolation level than is already set on the current transaction",
  title: "Fix \"You cannot start a transaction with a different isolation level\" in a Dataverse plug-in",
  shortTitle: "Different isolation level",
  description: "Why a Dataverse plug-in fails with -2147220989, \"You cannot start a transaction with a different isolation level\", and how to fix it by moving schema changes to an asynchronous step.",
  keywords: ["You cannot start a transaction with a different isolation level", "-2147220989", "Dataverse plug-in isolation level", "plug-in create table synchronous"],
  quickAnswer: "A synchronous plug-in tried to change the data schema, for example creating a table or column, inside the running transaction. Dataverse doesn't support that. Register the step to run asynchronously, or move the schema change out of the plug-in.",
  variants: ["Error Code: -2147220989"],
  meaning: [p("Synchronous plug-ins run inside the database transaction of the operation that triggered them. Schema changes need their own kind of transaction, so Dataverse refuses to start one inside it. Microsoft says modifying any part of the data schema in a synchronous plug-in isn't supported, because these operations take longer and can leave apps with out-of-date cached metadata.")],
  causes: [ol("**The plug-in creates or changes tables, columns or relationships** in a synchronous step.", "**It calls a message that changes metadata**, such as creating an option set, from a synchronous step.")],
  fixes: [
    ol(
      "Open the step in the Plug-in Registration Tool.",
      "Change **Execution Mode** from Synchronous to **Asynchronous**. Asynchronous steps can make schema changes.",
      "If the user must see the result straight away, make the schema change ahead of time (in the solution) instead of at run time."
    )
  ],
  prevention: [ul("Keep synchronous plug-ins to business logic on data rows.", "Ship schema in solutions, not from code at run time.")],
  faqs: [{ question: "Can a plug-in create a column?", answer: "Only in an asynchronous step. Microsoft doesn't support schema changes in synchronous plug-ins." }],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [pluginGuide],
  relatedErrors: ["isv-code-reduced-the-open-transaction-count-dataverse"],
  sources: [pluginDoc]
};

const disabledUser: ErrorPage = {
  ...dv,
  slug: "user-is-disabled-disabled-users-cannot-access-the-system-plug-in",
  message: "The user with SystemUserId=<User-ID> in OrganizationContext=<Context> is disabled. Disabled users cannot access the system. Consider enabling this user. Also, users are disabled if they don't have a license assigned to them.",
  title: "Fix \"Disabled users cannot access the system\" from a Dataverse plug-in",
  shortTitle: "Plug-in runs as a disabled user",
  description: "Why a Dataverse plug-in fails saying the user is disabled, how to find the plug-in steps set to run as that user, and how to fix them.",
  keywords: ["Disabled users cannot access the system", "plug-in disabled user", "Run in User's Context disabled", "impersonatinguserid plug-in step"],
  quickAnswer: "A plug-in step is set to run as a specific user (Run in User's Context), and that user has been disabled or lost their licence. Find the steps that impersonate the user ID in the error and change them to run as an active account, such as the calling user or an application user.",
  variants: ["Disabled users cannot access the system. Consider enabling this user."],
  meaning: [p("Each plug-in step can run as the calling user or as a named user. When the named user is disabled, often because they left or their licence was removed, every operation that fires the step fails with this error.")],
  causes: [ol("**The step's Run in User's Context is a person who has left** or been disabled.", "**The user's licence was removed**, which also disables them.")],
  fixes: [
    p("Find every step that runs as the disabled user. Run this Web API query in a browser signed in to the environment, with the user ID from the error:"),
    code(`https://<env-url>/api/data/v9.2/sdkmessageprocessingsteps?$filter=_impersonatinguserid_value eq '<disabled-user-id>'&$select=name,stage,mode`, "Web API query"),
    ol(
      "Open each step in the Plug-in Registration Tool.",
      "Set **Run in User's Context** to **Calling User**, or to an active application user with the privileges the plug-in needs.",
      "Update the step, then repeat the operation that failed.",
      "If the steps are in a managed solution, fix them in the source environment and redeploy."
    )
  ],
  prevention: [ul("Run plug-in steps as the calling user or an application user, not as a person.", "Check plug-in steps before disabling a maker's account.")],
  faqs: [{ question: "Why did this start when someone left?", answer: "Their account was disabled or unlicensed, and a plug-in step was set to run as them." }],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [pluginGuide, { href: "/guides/dataverse-application-users-service-principals", label: "Application users and service principals" }],
  relatedErrors: ["principal-user-is-missing-privilege-dataverse"],
  sources: [pluginDoc]
};

const invalidPluginAssembly: ErrorPage = {
  ...sol,
  slug: "plug-in-assembly-does-not-contain-the-required-types-8004418b",
  message: "Plug-in assembly does not contain the required types or assembly content cannot be updated.",
  title: "Fix \"Plug-in assembly does not contain the required types\" (8004418b) on solution import",
  shortTitle: "InvalidPluginAssemblyContent",
  description: "Why a solution import fails with InvalidPluginAssemblyContent, error 8004418b, after a plug-in assembly changed, and why raising the solution version fixes it.",
  keywords: ["Plug-in assembly does not contain the required types", "8004418b", "InvalidPluginAssemblyContent", "assembly content cannot be updated", "solution import plug-in assembly"],
  quickAnswer: "The plug-in assembly in the solution was changed in a way that needs a solution upgrade, such as a new assembly name, version, isolation mode, public key token or culture, but the solution's version number wasn't raised. Increase the solution's version and import again.",
  variants: ["Error code: 8004418b", "InvalidPluginAssemblyContent"],
  meaning: [p("When the identity of a plug-in assembly changes, Dataverse treats it as a new version of the component. It only accepts that as a solution upgrade, so the solution's version must go up. Importing with the same version tries to update the old assembly in place, which isn't allowed.")],
  causes: [ol("**The assembly's version, name, culture or public key token changed**, for example after signing it with a new key.", "**The isolation level changed.**", "**The solution was exported again without raising its version.**")],
  fixes: [ol("Open the solution in the source environment and raise its version number, for example from 1.0.0.3 to 1.0.1.0.", "Export it again.", "Import the new version into the target environment.")],
  prevention: [ul("Raise the solution version on every release.", "Keep the assembly's strong-name key the same between releases.")],
  faqs: [{ question: "Do I need a new solution?", answer: "No. Raise the existing solution's version and import it as an upgrade." }],
  relatedTools: [],
  relatedPatterns: ["solution-version-numbering-scheme"],
  relatedLinks: [pluginGuide],
  relatedErrors: ["holding-solution-upgrade-exists-cannot-update-solution"],
  sources: [learnDoc("troubleshoot/power-platform/dataverse/working-with-solutions/invalidpluginassemblycontent-error-when-importing-solution", "InvalidPluginAssemblyContent error when importing a solution")]
};

const concurrentOperation: ErrorPage = {
  ...sol,
  slug: "cannot-start-the-requested-operation-another-import-running",
  message: "Cannot start the requested operation [PublishAll] because there is another [Import] running at this moment. Use Solution History for more details.",
  title: "Fix \"Cannot start the requested operation because there is another [Import] running\"",
  shortTitle: "Another solution operation running",
  description: "Why importing, publishing or deleting a solution, or a pipeline deployment, fails because another solution operation is running, and how to avoid it.",
  keywords: ["Cannot start the requested operation because there is another Import running", "CustomizationLockException", "solution installation or removal failed due to the installation or removal of another solution", "pipeline deployment another import running"],
  quickAnswer: "Dataverse allows only one solution operation at a time in an environment. An import, publish, delete or pipeline deployment was started while another was still running. Check Solution History, wait for the running operation to finish, and run imports one after another.",
  variants: [
    "Microsoft.Crm.ObjectModel.CustomizationLockException",
    "The solution installation or removal failed due to the installation or removal of another solution at the same time. Please try again later.",
    "Cannot start another [Import] because"
  ],
  meaning: [p("Solution imports, deletes, Publish all customizations and some background jobs lock the environment's customizations. A second operation that starts before the first finishes gets this error. The names in square brackets tell you which operation you tried and which one was already running.")],
  causes: [ol("**Two imports at once**, often from a script or several pipeline runs targeting the same environment.", "**Publishing while an import runs.**", "**A deployment during the environment's maintenance window**, when platform operations are running.")],
  fixes: [
    ol(
      "Open **Solutions** > **See history** (Solution History) in the target environment and check whether an operation is still in progress.",
      "Wait for it to finish, then retry.",
      "If you import several solutions, import them one at a time, in dependency order.",
      "In scripts, wait for each import to complete before starting the next or publishing."
    )
  ],
  prevention: [ul("Queue deployments to the same environment instead of running them in parallel.", "Schedule production deployments away from the environment's maintenance window.")],
  faqs: [{ question: "Does this happen with pipelines too?", answer: "Yes. Microsoft notes pipeline deployments fail the same way when another solution operation is running in the target environment. Run them one at a time." }],
  relatedTools: [],
  relatedPatterns: ["power-platform-pipelines-dev-test-prod"],
  relatedLinks: [pipelinesGuide],
  relatedErrors: ["import-failed-due-to-missing-dependencies"],
  sources: [learnDoc("troubleshoot/power-platform/dataverse/working-with-solutions/concurrent-solution-operation-failures", "Concurrent solution operation failures")]
};

const pipelinesSegment: ErrorPage = {
  ...sol,
  slug: "resource-not-found-for-the-segment-deploymentstageruns-pipelines",
  message: "0x80060888 - Resource not found for the segment 'deploymentstageruns'.",
  title: "Fix \"Resource not found for the segment 'deploymentstageruns'\" in Power Platform pipelines",
  shortTitle: "Pipelines: resource not found (0x80060888)",
  description: "Why Power Platform pipelines show 0x80060888, \"Resource not found for the segment\", for deploymentstageruns, deploymentpipelines or deploymentenvironments, and how to fix access or install the pipelines app.",
  keywords: ["0x80060888 pipelines", "Resource not found for the segment deploymentstageruns", "Resource not found for the segment deploymentpipelines", "RetrieveDeploymentPipelineInfo", "Power Platform pipelines error"],
  quickAnswer: "The pipelines page couldn't read the pipeline tables in the pipelines host environment. Either you don't have a pipelines security role there, or the Power Platform Pipelines app isn't installed in the host. Ask the host admin to give you the Deployment Pipeline User role (or the admin role), or install the app. It can also be a brief connection problem, so refresh once first.",
  variants: [
    "0x80060888 - Resource not found for the segment 'deploymentpipelines'.",
    "0x80060888 - Resource not found for the segment 'deploymentenvironments'.",
    "0x80060888 - Resource not found for the segment 'RetrieveDeploymentPipelineInfo'.",
    "0x80060888 - Resource not found for the segment 'RetrieveDeploymentPipelines'."
  ],
  meaning: [p("Pipelines store their setup and run history in tables in a host environment. The segment named in the message is the table or action that couldn't be reached, for example `deploymentstageruns` for run history.")],
  causes: [ol("**No pipelines security role** in the host environment, so you can't read the table named in the error.", "**The Power Platform Pipelines app isn't installed** in the custom host environment.", "**A temporary network problem.**")],
  fixes: [
    ol(
      "Refresh the page once to rule out a passing connection problem.",
      "Ask an admin of the pipelines host environment to give you the **Deployment Pipeline User** security role, or **Deployment Pipeline Administrator** if you manage pipelines.",
      "If the host is a custom host, check in the Power Platform admin center that the **Power Platform Pipelines** app is installed in it, and install it if not.",
      "Try the pipeline again."
    )
  ],
  prevention: [ul("Give makers the pipeline user role through a security group or team.", "Document which environment is the pipelines host.")],
  faqs: [{ question: "Which environment do I need the role in?", answer: "The pipelines host environment, where the pipeline configuration lives, not the source or target." }],
  relatedTools: [],
  relatedPatterns: ["power-platform-pipelines-dev-test-prod"],
  relatedLinks: [pipelinesGuide],
  relatedErrors: ["resource-not-found-for-the-segment-dataverse", "pipelines-stuck-currently-deploying-version"],
  sources: [pipelinesKbSegment, learnDoc("power-platform/alm/custom-host-pipelines", "Create a pipeline using a custom pipelines host")]
};

const pipelinesStuck: ErrorPage = {
  ...sol,
  slug: "pipelines-stuck-currently-deploying-version",
  message: "Currently deploying version",
  title: "Fix a Power Platform pipeline stuck on \"Currently deploying version\"",
  shortTitle: "Pipeline stuck deploying",
  description: "Why a Power Platform pipeline keeps showing \"Currently deploying version\" after the import has finished, and how to clear the stuck run so you can deploy again.",
  keywords: ["Power Platform pipeline stuck deploying", "Currently deploying version", "pipeline deployment stuck", "deploymentstagerun delete", "pipelines run history stuck"],
  quickAnswer: "The import in the target environment has already finished, but the final status didn't get written back to the pipelines host, so the run still looks active. Copy the run's Deployment stage run ID from Run history, open that record in the Deployment Pipeline Configuration app in the host environment, and delete it.",
  variants: ["Pipeline stuck deploying"],
  meaning: [p("Microsoft describes this as the deployment service sometimes failing to update the host with the final status. The solution may have imported fine, or failed, in the target. Only the run record in the host is stuck.")],
  causes: [ol("**The status update back to the host failed** after the import finished.")],
  fixes: [
    ol(
      "Check the target environment's **Solution History** to see whether the import actually succeeded.",
      "On the pipelines page, open **Run history**, select the stuck run, expand **More details**, then **Support Info**, and copy the **Deployment stage run ID**.",
      "Open the **Deployment Pipeline Configuration** app in the pipelines host environment and open any record under **Run History**.",
      "In the browser address, replace the id at the end with the ID you copied, so the address ends in etn=deploymentstagerun&id=<your ID>, and press Enter.",
      "Delete that record. You can then run the pipeline again."
    )
  ],
  prevention: [ul("Confirm the result in the target's Solution History rather than relying on the pipeline status alone.")],
  faqs: [{ question: "Will deleting the run undo the deployment?", answer: "No. It only removes the stuck run record in the host. Whatever happened in the target environment stays." }],
  relatedTools: [],
  relatedPatterns: ["power-platform-pipelines-dev-test-prod"],
  relatedLinks: [pipelinesGuide],
  relatedErrors: ["cannot-start-the-requested-operation-another-import-running", "resource-not-found-for-the-segment-deploymentstageruns-pipelines"],
  sources: [pipelinesKbStuck]
};

export const pluginPipelineErrors: ErrorPage[] = [messageSizeExceeded, isolationLevel, disabledUser, invalidPluginAssembly, concurrentOperation, pipelinesSegment, pipelinesStuck];
