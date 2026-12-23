import { code, learnDoc, note, ol, p, section, table, ul, type Guide } from "./types";

// Checked on 2026-12-23 against Microsoft Learn (live pages):
// - "Prompt columns" (power-apps/maker/data-platform/prompt-column, updated 2026-10-20)
// - "Use generative actions in cloud flows (preview)", "Create generative actions" and the generative actions FAQ
// - "Overview of process mining", "Tutorial: Get started with the process mining capability", "Prepare processes and data"
//   and "Troubleshoot issues in the process mining capability" (updated 2026-11-25)
// - "Important changes (deprecations) coming in Power Platform" (Test Engine deprecated April 2026), the pac test reference,
//   and "Power Platform Playwright samples" overview, get started and sample tests (updated 2026-04-17 / 2026-07-10)
// Process mining licensing comes from this site's Power Automate licensing guide, not the pages above.

const published = "2026-12-23";

const promptColumnDoc = learnDoc("power-apps/maker/data-platform/prompt-column", "Prompt columns in Microsoft Dataverse");
const genActionsDoc = learnDoc("power-automate/generative-actions-overview", "Use generative actions in cloud flows");
const genActionsCreateDoc = learnDoc("power-automate/create-generative-actions", "Create generative actions in cloud flows");
const genActionsFaqDoc = learnDoc("power-automate/faqs-generative-actions", "FAQ for generative actions in cloud flows");
const miningOverviewDoc = learnDoc("power-automate/process-mining-overview", "Overview of process mining");
const miningTutorialDoc = learnDoc("power-automate/process-mining-tutorial", "Tutorial: Get started with the process mining capability");
const miningDataDoc = learnDoc("power-automate/process-mining-processes-and-data", "Prepare processes and data");
const miningTroubleshootDoc = learnDoc("power-automate/process-mining-troubleshoot", "Troubleshoot issues in the process mining capability");
const deprecationsDoc = learnDoc("power-platform/important-changes-coming", "Important changes (deprecations) coming in Power Platform");
const playwrightOverviewDoc = learnDoc("power-platform/developer/playwright-samples/overview", "Power Platform Playwright samples overview");
const playwrightStartDoc = learnDoc("power-platform/developer/playwright-samples/get-started", "Get started with Power Platform Playwright samples");
const playwrightSamplesDoc = learnDoc("power-platform/developer/playwright-samples/samples", "Sample tests for Power Platform Playwright samples");
const pacTestDoc = learnDoc("power-platform/developer/cli/reference/test", "pac test");

const aiCreditsLink = { href: "/guides/ai-builder-credits-copilot-credits", label: "AI Builder credits and Copilot Credits" };
const formulaColumnsLink = { href: "/guides/dataverse-formula-calculated-rollup-columns", label: "Formula, calculated and rollup columns" };
const promptsLink = { href: "/guides/copilot-studio-ai-builder-prompts-reusable", label: "Reusable AI Builder prompts" };
const automateLicensingLink = { href: "/guides/power-automate-licensing-premium-process", label: "Power Automate Premium vs Process licences" };
const pipelinesLink = { href: "/guides/power-platform-pipelines-guide", label: "Power Platform pipelines" };

const promptColumns: Guide = {
  slug: "dataverse-prompt-columns",
  title: "Dataverse prompt columns: fill a column with AI every time a row changes",
  shortTitle: "Dataverse prompt columns",
  description: "Create a Dataverse prompt column that writes an AI summary, classification or answer into each row, choose its input columns, add filter conditions to save credits, backfill existing rows, read its status, and know what it costs.",
  eyebrow: "Dataverse how-to",
  keywords: ["Dataverse prompt column", "prompt column Power Apps", "AI column Dataverse", "Dataverse AI generated column", "prompt column backfill", "PromptColumnStatus", "Allow prompt column execution"],
  published,
  updated: published,
  quickAnswer: "A prompt column is a Dataverse column whose value is written by an AI prompt that reads other columns in the same row. Create it from the table with New > Column, set Data type to Prompt, clear Allow form fill assistance, then + Add new prompt, write the instructions and add input columns. It runs when a row is created or when one of its input columns changes, never on demand, and each run uses Copilot Credits or AI Builder credits. A table can have up to five. Copilot and AI Prompts must be on for the environment.",
  sections: [
    section(
      "when",
      "When to use one",
      table(
        ["Use a prompt column for", "Use something else for"],
        ["A summary of a long description or notes", "Arithmetic or text joins: use a [formula column](/guides/dataverse-formula-calculated-rollup-columns)"],
        ["Sorting free text into categories, or a sentiment", "Totals from child rows: use a rollup"],
        ["Pulling a value out of free text, such as a product name", "Logic that must be exact every time: use a flow or plug-in"]
      ),
      p("The value is stored in the row, so it shows in views, forms, search and reports like any other column, without anyone pressing a button.")
    ),
    section(
      "before",
      "Before you start",
      ul(
        "Turn on **Copilot** and **AI Prompts** in the environment's **Features** settings.",
        "Turn off **Block unmanaged customizations** in the environment, or creating the column fails with an error about msdyn_AIConfiguration.",
        "Prompt columns use the same licensing as AI Builder prompts and consume Copilot Credits or AI Builder credits. Microsoft says AI Builder credits are retiring, so plan on Copilot Credits. See [AI Builder credits and Copilot Credits](/guides/ai-builder-credits-copilot-credits).",
        "Testing in the prompt designer is free. The credit figure shown there is an estimate for one run."
      )
    ),
    section(
      "create",
      "Create the column",
      ol(
        "In Power Apps, select **Tables** and open the table.",
        "Select **New** > **Column**, and enter a display name and description.",
        "Set **Data type** to **Prompt**.",
        "Clear **Allow form fill assistance**.",
        "Select **+Add new prompt** and write the instructions. Be specific and say what format you want back.",
        "Delete the default input, select **+Add content**, pick the table, then the column to read, and select **Add**. Add more columns the same way.",
        "Select **Test**. Open **Knowledge used** to check which inputs it read.",
        "Select **Save** on the prompt, then **Save** on the column."
      ),
      p("To test against a specific row, edit the text input variable PromptColumnRecordId and paste the row's ID. That variable is added automatically and is required to save."),
      code(`Summarize the customer's issue in the Description column in one sentence
of no more than 25 words. Then on a new line write one of:
Billing, Technical, Account, Other.`, "Example prompt")
    ),
    section(
      "inputs",
      "Inputs it can't read",
      p("Formula columns, file columns, image columns and other prompt columns can't be inputs. If you pick one, its value is ignored. Prompt columns aren't audited.")
    ),
    section(
      "filters",
      "Run it only when it's needed",
      p("Every create, and every change to an input column, is a paid run. Filter conditions stop runs on rows that don't need one, for example only rows whose status is Open:"),
      ol(
        "Open the prompt column.",
        "Open the table variable in the prompt, select **Apply filter**, then **Add filter** and set the condition.",
        "Select **OK**, check **Filters selected** on the column pane, and **Save**."
      ),
      note("Editing the prompt doesn't recalculate existing rows. They update the next time one of their input columns changes, or when you run a bulk backfill.")
    ),
    section(
      "status",
      "Read the status columns",
      p("Each prompt column adds a status column and a details column. Show them from the table's columns list with **Show existing column**."),
      table(
        ["Status", "Meaning"],
        ["0 NotStarted", "Row created, not analysed yet"],
        ["1 InProgress", "Running. Details shows when it started"],
        ["2 Completed", "Succeeded. Details shows when"],
        ["2000 Completed", "Skipped because the filter conditions weren't met"],
        ["2001 Completed", "Skipped because no input column changed"],
        ["3 Failed", "Failed. Details shows the error"]
      ),
      p("If users see \"AI field generation failed\", check that the user can read the input columns and that the environment has Copilot entitlement and credits.")
    ),
    section(
      "backfill",
      "Fill in existing rows",
      ol(
        "An admin turns on **Allow bulk processing of existing records** in the environment's **Features** settings. It's off by default.",
        "Open the prompt column and check **Also generate values for Existing records in bulk**.",
        "Review the row count and estimated credits, save, and select **Run prompt**."
      ),
      p("The job runs in the background under **System jobs** and is cancelled if it hasn't finished in seven days. Apply filters and test on a few rows first. Prompt columns brought in by a solution import wait in System jobs until someone starts them, because **Require review before processing imported prompt columns** is on by default."),
      p("To stop a column generating values, open it and clear **Allow prompt column execution**. To see what it has cost, go to Power Automate > **Automation center** > **AI Builder activity** and check **Estimated consumption**.")
    )
  ],
  faqs: [
    { question: "When does a Dataverse prompt column recalculate?", answer: "When a row is created, and when one of the columns the prompt reads is updated. There's no on-demand run, and editing the prompt doesn't recalculate existing rows." },
    { question: "How many prompt columns can a table have?", answer: "Up to five per table." },
    { question: "Do prompt columns cost credits?", answer: "Yes. Each run consumes Copilot Credits or AI Builder credits. Testing in the prompt designer is free, and filter conditions avoid runs on rows that don't need one." },
    { question: "Can a prompt column read a formula column?", answer: "No. Formula, file, image and other prompt columns can't be inputs, and their values are ignored." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [formulaColumnsLink, aiCreditsLink, promptsLink],
  sources: [promptColumnDoc]
};

const generativeActions: Guide = {
  slug: "power-automate-generative-actions",
  title: "Generative actions in Power Automate: describe the step and let AI choose the actions",
  shortTitle: "Generative actions in cloud flows",
  description: "How generative actions in Power Automate cloud flows work: write an intent, review the inputs, outputs and connectors AI suggests, preview it safely, check the reasoning in run history, and the limits of the preview.",
  eyebrow: "Power Automate how-to",
  keywords: ["Power Automate generative actions", "Add generative action", "AI action Power Automate", "generative action cloud flow", "Power Automate intent based action", "generative actions limitations"],
  published,
  updated: published,
  quickAnswer: "A generative action is a step in a cloud flow where you write what should happen, and an AI runtime picks the actions and their order. In the designer, select + then Add generative action (preview), select + New generative action, describe the intent and select Generate. Review the suggested inputs, outputs, connectors and actions, run it in the Preview tab with sample inputs, then select Add. It's a preview, English only, takes text inputs up to 2,500 characters, and can only use a short list of Microsoft 365 connectors.",
  sections: [
    section(
      "how",
      "How it differs from a normal action",
      p("A normal action does one fixed thing. A generative action is given an intent, such as \"Find the order in the Orders list, email the customer its status and post a summary in the team channel\", plus the connectors and actions it's allowed to use. At run time it plans which of those actions to call and in what order."),
      p("It never calls an action you didn't approve in its plan, and it only works on the inputs and reference documents you give it.")
    ),
    section(
      "create",
      "Create one",
      ol(
        "Create or open a cloud flow in the designer.",
        "Select **+**, then **Add generative action (preview)**.",
        "On the **Parameters** tab, select **+ New generative action**.",
        "Describe the intent and select **Generate**.",
        "Review the suggested inputs, outputs, connectors and actions. Accept or reject each, or add your own.",
        "Open the **Preview** tab, enter sample inputs such as an order ID, and run it. Preview pauses before taking any action, so you can check each step.",
        "Change the intent or actions and preview again until it behaves, then select **Add**."
      ),
      note("Rejected suggestions are deleted when you preview or add the action.")
    ),
    section(
      "inputs",
      "Inputs, outputs and references",
      ul(
        "Inputs are text, up to 2,500 characters each, and can come from earlier steps.",
        "If dynamic content is long or full of HTML, trim it with a **Compose** action first.",
        "Outputs are text you can use in later steps.",
        "You can attach up to three OneDrive documents as references. A Word document must be labelled non-confidential, be in the flow owner's OneDrive and be under 10 MB."
      )
    ),
    section(
      "connectors",
      "Connectors it can use",
      p("The preview is limited to SharePoint, Office 365 Outlook, OneDrive for work or school, Planner, Microsoft Teams, Notifications, Office 365 Users, Approvals and Excel Online (Business). Microsoft says to contact your Microsoft representative to ask for others."),
      note("Data policies are enforced at the level of the generative action. It doesn't separate Business and Non-Business connectors between the flow's connections and the action's connections, so check it against your DLP rules.")
    ),
    section(
      "monitor",
      "Monitor and edit it",
      ul(
        "In **My flows**, the **Generative actions** tab lists each one with its status and last run.",
        "Select the action name, then **Run history**, to see inputs, outputs, each action it called, the reasoning behind each call and the data it used.",
        "Select the action name, then **Edit**, to change the intent, inputs, outputs or actions. Preview again after any change.",
        "Cancelling the flow run doesn't cancel a running generative action. Cancel it separately."
      )
    ),
    section(
      "when",
      "When to use one, and when not to",
      table(
        ["Good fit", "Poor fit"],
        ["Steps whose order depends on the content, such as triage", "Steps that must run the same way every time, such as finance postings"],
        ["Prototyping a process before building it action by action", "Production flows that need predictable, auditable runs"],
        ["Work that only touches the supported Microsoft 365 connectors", "Anything that needs Dataverse, SQL or premium connectors"]
      ),
      p("Because it's a preview, Microsoft says not to use it in production. For a fixed AI step such as summarising or classifying text, a [prompt](/guides/copilot-studio-ai-builder-prompts-reusable) in a normal action is more predictable.")
    )
  ],
  faqs: [
    { question: "Is generative actions in Power Automate generally available?", answer: "No. It's a preview feature, and Microsoft says preview features aren't meant for production use. It's also English only." },
    { question: "Which connectors can generative actions use?", answer: "SharePoint, Office 365 Outlook, OneDrive for work or school, Planner, Microsoft Teams, Notifications, Office 365 Users, Approvals and Excel Online (Business)." },
    { question: "Can a generative action do something I didn't approve?", answer: "No. Microsoft says it never takes an action that isn't part of its plan, and it can only use the actions you defined and authenticated." },
    { question: "How long can a generative action input be?", answer: "Inputs are text and limited to 2,500 characters each." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [promptsLink, { href: "/guides/power-automate-create-flow-with-copilot", label: "Building flows after Copilot in the designer" }, aiCreditsLink],
  sources: [genActionsDoc, genActionsCreateDoc, genActionsFaqDoc]
};

const processMining: Guide = {
  slug: "power-automate-process-mining-getting-started",
  title: "Process mining in Power Automate: find out how a process really runs",
  shortTitle: "Process mining in Power Automate",
  description: "Get started with process mining in Power Automate: the event log columns it needs, where to get the data (CSV, OData for Dataverse), creating and analysing a process, the desktop app, and fixes for the most common analysis errors.",
  eyebrow: "Power Automate how-to",
  keywords: ["Power Automate process mining", "process mining event log", "process mining Case ID Activity Name", "process mining Dataverse OData", "Power Automate Process Mining desktop app", "process mining failure when analyzing"],
  published,
  updated: published,
  quickAnswer: "Process mining reads an event log from the system where work happens and draws the process as it really runs, with how often and how long each path takes. The log needs a Case ID, an Activity Name and a timestamp (or a start and end timestamp). In Power Automate, select Process mining, Start here, name the process, import the data with Power Query, map each column to its attribute type, and select Save and analyze. Open the result in the Process Mining desktop app for deeper analysis. Process mining is included in Power Automate Premium.",
  sections: [
    section(
      "data",
      "The data it needs",
      table(
        ["Attribute", "Required?", "Example"],
        ["Case ID", "Yes, on every row", "The invoice or request number"],
        ["Activity Name", "Yes", "Invoice received, Approved, Paid"],
        ["Start Timestamp and End Timestamp", "At least one timestamp", "When each activity happened"],
        ["Resource", "No", "The person or system that did it"],
        ["Event or case level attributes", "No", "Department, invoice amount"],
        ["Financial per event or per case", "No", "Cost of each step"]
      ),
      p("Case ID and Activity Name must be text, and timestamps must be date/time. You need at least one case with two activities, or the analysis stops."),
      p("Many Dynamics 365 apps already keep this history in the Activities table. SAP, Salesforce and other systems store it under other names and may need joins.")
    ),
    section(
      "sources",
      "Where to get it",
      ul(
        "**Text/CSV** is the quickest way to try it. Uploading a file needs OneDrive for Business.",
        "**Dataverse**: the Dataverse connector isn't supported here. Choose **OData** in Power Query instead, with your environment address plus the path below, sign in with **Organizational account**, and the Activities table is called activitypointers.",
        "**Dataflows** can't be used as a source.",
        "Other Power Query connectors, such as SQL Server, can be used."
      ),
      code(`https://<your-org>.crm.dynamics.com/api/data/v9.2`, "OData address for Dataverse")
    ),
    section(
      "create",
      "Create and analyse a process",
      ol(
        "In Power Automate, select your environment, then **Process mining** in the left pane.",
        "Under **Create new process**, select **Start here**, enter a name and select **Import data**, then **Continue**.",
        "Optionally pick your own Power BI workspace, then **Continue**.",
        "Choose the data source, connect, and select **Next** through the Power Query screen.",
        "Match each column to its **Attribute Type**: Case ID, Activity Name, timestamps and any optional attributes.",
        "Select **Save and analyze**. After a few minutes you get a process map and a dashboard."
      ),
      p("Microsoft's tutorial uses a sample accounts payable refunds file, which is a good way to learn the screens before you use real data.")
    ),
    section(
      "desktop",
      "Go deeper in the desktop app",
      p("From the analytics page, select **Download Process Mining app**. The desktop app lets you switch the map between case counts, mean durations and costs, filter to cases that went through a particular step, and save views. **Process compare** overlays two views, for example cases that needed a special voucher against those that didn't, so you can see where the paths split.")
    ),
    section(
      "errors",
      "Common analysis errors",
      table(
        ["Message", "Fix"],
        ["Failure when analyzing", "Ask the environment admin for the Environment Maker security role"],
        ["Following column(s) don't have the right data types", "Make Case ID and Activity Name text and timestamps date/time. Date formats in another locale are the usual cause"],
        ["More than 50% of your data has invalid format", "The same type or locale fix"],
        ["You must have one case with at least two activities", "Check the Case ID and Activity Name mapping"],
        ["The number of rows in your data exceeds the limit", "Filter rows in Power Query"],
        ["too many processes in this environment", "Delete old processes, use another environment, or use your own Power BI workspace. Managed workspaces allow 1,000 reports per environment"]
      ),
      note("If you don't open a process's analytics page for 14 days, you have to analyse it again.")
    )
  ],
  faqs: [
    { question: "What columns does Power Automate process mining need?", answer: "Case ID, Activity Name and at least one timestamp (or a start and an end timestamp). Resource, case and event attributes and financial values are optional." },
    { question: "Can process mining read Dataverse directly?", answer: "Not with the Dataverse connector. Use the OData connector with your environment address followed by /api/data/v9.2, signed in with an organizational account." },
    { question: "Which licence includes process mining?", answer: "Power Automate Premium includes process mining. See the Power Automate licensing guide for what each licence covers." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [automateLicensingLink, { href: "/guides/power-automate-desktop-flows-getting-started", label: "Get started with desktop flows" }],
  sources: [miningOverviewDoc, miningTutorialDoc, miningDataDoc, miningTroubleshootDoc]
};

const playwright: Guide = {
  slug: "power-apps-playwright-testing-test-engine-replacement",
  title: "Test Power Apps with Playwright: the replacement for Power Apps Test Engine",
  shortTitle: "Test Power Apps with Playwright",
  description: "Power Apps Test Engine is deprecated. Set up Microsoft's Power Platform Playwright samples to write end-to-end tests for canvas apps, model-driven apps and custom pages in TypeScript, sign in once, and run them in CI.",
  eyebrow: "Power Apps how-to",
  keywords: ["Power Apps Test Engine deprecated", "Power Apps Playwright", "power-platform-playwright-samples", "test canvas app Playwright", "test model-driven app Playwright", "pac test run deprecated", "Power Apps automated UI tests"],
  published,
  updated: published,
  quickAnswer: "Microsoft deprecated Power Apps Test Engine (and pac test run) in April 2026 and points to the Power Platform Playwright samples instead. Clone the samples repository, install with Rush or npm, install the Edge browser for Playwright, fill in the .env file with your app addresses and a test user, sign in once with npm run auth:headful to save the session, then run npx playwright test. Tests are TypeScript, with page objects for canvas apps, model-driven apps and custom pages, and run headless in GitHub Actions or Azure Pipelines.",
  sections: [
    section(
      "why",
      "Why Test Engine went away",
      p("Microsoft's deprecations page says Test Engine was deprecated in April 2026 because of near-zero usage and the limits of its Power Fx test format, and that its documentation and GitHub repository are no longer maintained. The `pac test run` command is marked deprecated too. The replacement is the open-source Power Platform Playwright samples."),
      table(
        ["", "Test Engine", "Playwright samples"],
        ["Tests written in", "Power Fx in YAML", "TypeScript"],
        ["Runs on", ".NET", "Node.js"],
        ["Page objects", "No", "Yes, for canvas, model-driven and generated apps"],
        ["Sign-in", "Config file", "Saved browser session, reused across tests"],
        ["AI-assisted authoring", "No", "Yes, through the Playwright MCP server"]
      ),
      p("For quick checks inside Studio, the [Test Studio pattern](/patterns/canvas-app-automated-tests-test-studio) still describes how makers record canvas app tests.")
    ),
    section(
      "setup",
      "Set it up",
      p("You need Node.js 20 or later, Git, an app deployed in an environment, and a test user who can open it. Microsoft's samples target the Northwind Traders solution."),
      code(`git clone https://github.com/microsoft/power-platform-playwright-samples.git
cd power-platform-playwright-samples
node common/scripts/install-run-rush.js install
cd packages/e2e-tests
npx playwright install msedge
cp .env.example .env`, "Terminal"),
      p("Then fill in .env. These names come from Microsoft's sample tests page:"),
      code(`MS_AUTH_EMAIL=testuser@contoso.com
MS_USER_PASSWORD=<password>
CANVAS_APP_URL=https://apps.powerapps.com/play/<app-id>
MODEL_DRIVEN_APP_URL=https://<org>.crm.dynamics.com/main.aspx?appid=<app-id>
CUSTOM_PAGE_NAME=AccountsCustomPage`, ".env"),
      note("Microsoft's get started page lists CANVAS_APP_ID in its example .env, while its sample code reads CANVAS_APP_URL. Check the .env.example in the version of the repository you cloned.")
    ),
    section(
      "auth",
      "Sign in once",
      code(`npm run auth:headful
npm run auth:mda:headful`, "Terminal, in packages/e2e-tests"),
      ul(
        "The first command opens a browser for you to sign in, then saves the session in the .playwright-ms-auth folder.",
        "The second does the same for the Dynamics 365 domain that model-driven apps use.",
        "Saved sessions expire. When tests start failing on sign-in, run these again. For CI, Microsoft's authentication guide covers certificate-based sign-in."
      )
    ),
    section(
      "run",
      "Run the tests",
      code(`npx playwright test
npx playwright test tests/northwind/canvas --project=default
npx playwright test tests/northwind/mda --project=model-driven-app
npx playwright test --ui
npx playwright show-report`, "Terminal"),
      p("`--ui` opens Playwright's interactive runner, which is the easiest way to watch a test and fix a selector.")
    ),
    section(
      "write",
      "Write your own test",
      p("The toolkit's AppProvider launches an app, and page objects give you helpers. Canvas apps run inside an iframe, so scope selectors to it and use each control's name:"),
      code(`import { test, expect } from '@playwright/test';
import { AppProvider, AppType, AppLaunchMode } from 'power-platform-playwright-toolkit';

test('gallery shows orders', async ({ page, context }) => {
  const app = new AppProvider(page, context);
  await app.launch({
    app: 'My Canvas App',
    type: AppType.Canvas,
    mode: AppLaunchMode.Play,
    skipMakerPortal: true,
    directUrl: process.env.CANVAS_APP_URL
  });
  const canvas = page.frameLocator('iframe[name="fullscreen-app-host"]');
  await expect(canvas.locator('[data-control-name="Gallery1"]')).toBeVisible();
});`, "tests/my-app/my-app.test.ts"),
      p("For model-driven apps, the grid and form helpers in Microsoft's samples include filterByKeyword, waitForGridLoad, getCellValue, openRecord, save and isDirty, so you rarely need raw selectors."),
      ul(
        "Give canvas controls meaningful names. They become your selectors.",
        "Use a dedicated test user and test data, and clean up records the test creates.",
        "Run the suite after each deployment, for example as a stage after a [pipeline](/guides/power-platform-pipelines-guide) deploys to test."
      )
    )
  ],
  faqs: [
    { question: "Is Power Apps Test Engine deprecated?", answer: "Yes. Microsoft deprecated it in April 2026 and no longer maintains its documentation or GitHub repository. The pac test run command is marked deprecated too. Microsoft recommends the Power Platform Playwright samples instead." },
    { question: "Can Playwright test a canvas app?", answer: "Yes. Microsoft's samples launch the app in play mode and find controls inside the fullscreen-app-host iframe by their data-control-name, which is the control's name in Studio." },
    { question: "Which browser do the Power Platform Playwright samples use?", answer: "Microsoft Edge is the default, installed with npx playwright install msedge. Playwright can also run Chromium, Firefox and WebKit." }
  ],
  relatedTools: [],
  relatedPatterns: ["canvas-app-automated-tests-test-studio"],
  relatedLinks: [pipelinesLink, { href: "/guides/power-apps-code-apps-getting-started", label: "Get started with code apps" }],
  sources: [deprecationsDoc, playwrightOverviewDoc, playwrightStartDoc, playwrightSamplesDoc, pacTestDoc]
};

export const aiMiningTestingGuides: Guide[] = [promptColumns, generativeActions, processMining, playwright];
