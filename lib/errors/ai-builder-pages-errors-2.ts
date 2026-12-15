import { code, learnDoc, note, ol, p, table, ul } from "../guides/types";
import type { ErrorPage } from "./types";

// Checked on 2026-12-15 against Microsoft's troubleshooting articles in SupportArticles-docs: AI Builder
// (support/power-platform/ai-builder/power-automate/: actions disabled, AI models fail to import, too many requests,
// preview functionality expired) and Power Pages (support/power-platform/power-pages/: filter label in list components,
// troubleshoot common Portal Management app issues).

const ai = { product: "AI Builder" as const, published: "2026-12-15", updated: "2026-12-15" };
const pages = { product: "Power Pages" as const, published: "2026-12-15", updated: "2026-12-15" };

const aiKb = (page: string, label: string) => learnDoc(`troubleshoot/power-platform/ai-builder/power-automate/${page}`, label);
const pagesKb = (page: string, label: string) => learnDoc(`troubleshoot/power-platform/power-pages/${page}`, label);
const administerDoc = learnDoc("ai-builder/administer", "Administer AI Builder");
const portalMgmtDoc = learnDoc("power-pages/configure/portal-management-app", "Portal Management app");
const webRolesDoc = learnDoc("power-pages/security/create-web-roles", "Create and assign web roles");

const documentGuide = { href: "/guides/ai-builder-custom-document-processing-model", label: "Custom document processing model" };
const invoicesGuide = { href: "/guides/power-automate-ai-builder-invoices-receipts-text", label: "AI Builder invoices, receipts and text in flows" };
const triggerSettingsGuide = { href: "/guides/power-automate-trigger-settings-concurrency-split-on-retry", label: "Trigger settings: concurrency, split on and retry" };
const enhancedGuide = { href: "/guides/power-pages-enhanced-data-model", label: "Power Pages enhanced data model" };
const securityGuide = { href: "/guides/power-pages-security-model", label: "Power Pages security explained" };
const stylingGuide = { href: "/guides/power-pages-styling-themes-custom-css", label: "Style a Power Pages site" };
const pagesHub = { href: "/guides/power-pages-guides-by-task", label: "Power Pages guides by task" };

const actionsDisabled: ErrorPage = {
  ...ai,
  slug: "ai-builder-actions-disabled-deactivated",
  message: "AI Builder actions are disabled or deactivated",
  title: "Fix AI Builder actions that are disabled or deactivated in an environment",
  shortTitle: "AI Builder actions are disabled or deactivated",
  description: "Why AI Builder can't be used in an environment because its processes are turned off, and the list of processes an admin needs to activate.",
  keywords: ["AI Builder actions disabled", "AI Builder deactivated", "activate AI Builder processes", "IsPaiEnabled", "AI Builder not working environment"],
  quickAnswer: "AI Builder runs through a set of Dataverse processes. If they've been deactivated, AI Builder actions stop working in that environment. An environment admin needs to open the classic Processes list from the Power Platform admin center and activate the AI Builder processes, such as IsPaiEnabled, Predict and Train.",
  variants: [],
  meaning: [
    p("Behind AI Builder are Dataverse processes for training, prediction, scheduling and publishing. When those processes are off, makers and flows can't use AI Builder in the environment, even though the licence and credits are fine.")
  ],
  causes: [
    ol(
      "Someone deactivated processes in bulk, for example while cleaning up old workflows.",
      "A solution import or environment copy left the processes deactivated."
    )
  ],
  fixes: [
    ol(
      "Sign in to the Power Platform admin center as an environment admin and select the environment.",
      "Select **Settings** > **Resources** > **All legacy settings**.",
      "From the **Settings** menu, select **Processes**, then show **All Processes**.",
      "Activate each AI Builder process in the list below."
    ),
    code(`IsPaiEnabled
Predict
Predict by Reference
PredictionSchema
Train
QuickTest
BatchPrediction
ScheduleTraining
SchedulePrediction
ScheduleRetrain
UnschedulePrediction
UnscheduleTraining
CancelTraining
PublishAIConfiguration
UnpublishAIConfiguration`, "AI Builder processes to activate")
  ],
  prevention: [
    ul("Exclude system processes like these when deactivating workflows in bulk.")
  ],
  faqs: [
    { question: "Can a maker fix this?", answer: "Usually not. Activating these processes needs an environment admin, or someone with rights to manage processes in the environment." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [invoicesGuide, documentGuide],
  relatedErrors: ["current-environment-doesnt-meet-minimum-requirements-ai-builder", "ai-builder-credits-consumed-quota-exceeded"],
  sources: [aiKb("aibuilder-actions-are-disabled-deactivated", "AI Builder actions are disabled or deactivated"), administerDoc]
};

const modelsImport: ErrorPage = {
  ...ai,
  slug: "ai-builder-models-fail-to-import-new-environment-error-state",
  message: "AI models are in an error state after importing them in a new environment",
  title: "Fix AI Builder models that fail to import or show an error after a solution import",
  shortTitle: "AI Builder models fail to import in a new environment",
  description: "What to do when AI Builder models are in an error state after you import their solution into another environment: reinstall the solution, or retrain and ship a new version.",
  keywords: ["AI Builder model import failed", "AI Builder model error state after import", "AI Builder solution import model", "AI Builder ALM model"],
  quickAnswer: "Uninstall the solution that contains the models, delete the models by hand if the solution was unmanaged, reinstall the solution and wait for each model to finish Importing. If they still fail, retrain and publish the model in the source environment, export a new solution version and import that.",
  variants: [],
  meaning: [
    p("AI Builder models travel in solutions like other components, but they also carry trained state. If that state doesn't come across cleanly, the model shows an error in the target environment and flows or apps using it fail.")
  ],
  causes: [
    ol("The import of the model's trained state failed or was interrupted.")
  ],
  fixes: [
    ol(
      "Uninstall the solution containing the models in the target environment.",
      "If the solution was unmanaged, delete the models manually on the AI Builder models page.",
      "Reinstall the solution and wait until each model leaves the **Importing** state."
    ),
    p("If that doesn't fix it, ship a new model version:"),
    ol(
      "Run a new training in the source environment.",
      "Publish the model once training finishes.",
      "Export the model in a new version of the solution and import it into the target.",
      "If it still fails, contact Microsoft support."
    )
  ],
  prevention: [
    ul("Move models only in managed solutions through your normal ALM path, and check their state after each import before turning flows on.")
  ],
  faqs: [
    { question: "Do I have to retrain the model in production?", answer: "No. Microsoft's second option retrains in the source environment and imports a new solution version." }
  ],
  relatedTools: [],
  relatedPatterns: ["export-import-managed-solution-pac-cli"],
  relatedLinks: [documentGuide, { href: "/guides/power-platform-solutions-explained", label: "Power Platform solutions explained" }],
  relatedErrors: ["training-failed-and-the-model-cannot-be-used-ai-builder"],
  sources: [aiKb("aimodels-fail-to-be-imported-in-a-new-environment", "AI models fail to be imported in a new environment")]
};

const tooManyRequests: ErrorPage = {
  ...ai,
  slug: "429-toomanyrequests-ai-builder-model-power-automate",
  message: "429 – TooManyRequests",
  title: "Fix \"429 TooManyRequests\" from an AI Builder action in Power Automate",
  shortTitle: "429 TooManyRequests (AI Builder model)",
  description: "Why an AI Builder action in a flow fails with 429 TooManyRequests when many runs hit the same model at once, and how to lower the trigger's concurrency.",
  keywords: ["429 TooManyRequests AI Builder", "AI Builder too many requests", "AI Builder throttling Power Automate", "AI Builder concurrency control"],
  quickAnswer: "Too many flow runs called the same AI Builder model in a short time. Lower the flow's concurrency: open the trigger's Settings, reduce the degree of parallelism under Concurrency Control, and save. Fewer runs at once means fewer calls to the model.",
  variants: ["TooManyRequests"],
  meaning: [
    p("AI Builder limits how many requests a model handles in a short window. When a trigger fires for many files or items together, such as a batch upload to a SharePoint folder, parallel runs can go over that limit.")
  ],
  causes: [
    ol(
      "A trigger such as When a file is created in a folder fires for many files at once and runs in parallel.",
      "An Apply to each loop calls the model for many items in parallel."
    )
  ],
  fixes: [
    ol(
      "On the trigger, select the menu (...) and then **Settings**.",
      "Under **Concurrency Control**, turn it on and reduce the **Degree of parallelism**.",
      "Select **Done** and save the flow.",
      "If a loop calls the model, lower that loop's concurrency too."
    )
  ],
  prevention: [
    ul("Set concurrency deliberately on any flow that calls an AI Builder model for each file or row.")
  ],
  faqs: [
    { question: "Does lowering concurrency slow the flow down?", answer: "Each batch takes longer overall, but runs stop failing, so the total work usually finishes sooner than with retries." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [triggerSettingsGuide, invoicesGuide],
  relatedErrors: ["ai-builder-credits-consumed-quota-exceeded"],
  sources: [aiKb("too-many-requests-error-in-power-automate", "Too many requests error in Power Automate"), learnDoc("power-automate/limits-and-config", "Limits of automated, scheduled, and instant flows")]
};

const previewExpired: ErrorPage = {
  ...ai,
  slug: "your-model-uses-a-preview-functionality-which-has-expired-ai-builder",
  message: "Your model uses a preview functionality which has expired",
  title: "Fix \"Your model uses a preview functionality which has expired\" in AI Builder",
  shortTitle: "Your model uses a preview functionality which has expired",
  description: "Why an AI Builder document processing model stops working after its preview template became generally available, and how to retrain and publish it.",
  keywords: ["Your model uses a preview functionality which has expired", "AI Builder preview expired", "AI Builder retrain model", "document processing model stopped working"],
  quickAnswer: "The model was built on a preview template that has since become generally available, and it needs retraining. Select Edit model, go through the wizard (you don't have to change anything), retrain it and publish it again.",
  variants: [],
  meaning: [
    p("When a model template moves from preview to general availability, models built on the preview version can need retraining. Until then the model's detail page shows this message and the model stops working.")
  ],
  causes: [
    ol("The model was created with a preview model template that is now generally available.")
  ],
  fixes: [
    ol(
      "Open the model's detail page and select **Edit model**.",
      "Go through the wizard. You don't need to change anything.",
      "Retrain the model.",
      "Publish it, so apps and flows can use it again."
    )
  ],
  prevention: [
    ul("Keep a list of models built on preview features, and retrain them when Microsoft announces general availability.")
  ],
  faqs: [
    { question: "Do I lose my training data?", answer: "Microsoft's fix goes through the existing wizard without changes, so you retrain on what's already there." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [documentGuide],
  relatedErrors: ["training-failed-and-the-model-cannot-be-used-ai-builder"],
  sources: [aiKb("your-model-uses-a-preview-functionality-which-has-expired", "Your model uses a preview functionality which has expired"), learnDoc("ai-builder/form-processing-train", "Train a document processing model")]
};

const filterLabels: ErrorPage = {
  ...pages,
  slug: "power-pages-list-filter-labels-missing-design-studio",
  message: "Filter labels in list components aren't visible in Power Pages design studio",
  title: "Fix missing filter label text on Power Pages lists",
  shortTitle: "List filter labels are missing (invisible text)",
  description: "Why filter labels on Power Pages lists can't be seen on sites first built in Power Apps portals Studio, and the one CSS rule Microsoft adds to portalbasictheme.css to fix it.",
  keywords: ["Power Pages filter label missing", "Power Pages list filter text not visible", "portalbasictheme.css", "entitylist-filter-option-group"],
  quickAnswer: "The labels are there but drawn in an unreadable colour by the site's theme CSS. Download portalbasictheme.css from the site's web files, add a rule that sets the filter label colour, and upload it back in place of the old file.",
  variants: [],
  meaning: [
    p("Sites created in the older Power Apps portals Studio can carry a theme file whose text colour hides the filter labels on lists in the new design studio. Nothing is broken in the list itself.")
  ],
  causes: [
    ol("A text colour in the site's portalbasictheme.css theme file.")
  ],
  fixes: [
    ol(
      "Open the site in the Portal Management app, or the Power Pages Management app for the enhanced data model.",
      "Go to **Content** > **Web Files** and select portalbasictheme.css.",
      "Download the file from its note attachment (or from **File Content** in the Power Pages Management app) and keep a copy as a backup.",
      "Add the rule below to the end of the file and save it.",
      "Delete the old attachment and upload your edited file in its place, then save."
    ),
    code(`.entitylist-filter-option-group .h4 {
  color: #000000;
}`, "Add to the end of portalbasictheme.css")
  ],
  prevention: [
    ul("After moving a portals Studio site to the design studio, check lists, forms and filters on every theme you use.")
  ],
  faqs: [
    { question: "Can I use a colour other than black?", answer: "Yes, any colour with enough contrast against your filter background. Microsoft's example uses black." }
  ],
  relatedTools: [],
  relatedPatterns: ["power-pages-list-filter-search-actions"],
  relatedLinks: [stylingGuide, pagesHub],
  relatedErrors: [],
  sources: [pagesKb("filter-label-list-components", "Filter label text is missing in list components"), learnDoc("power-pages/configure/web-files", "Create and manage web files")]
};

const scriptError: ErrorPage = {
  ...pages,
  slug: "portal-management-app-error-in-one-of-the-scripts-for-this-record",
  message: "An error has occurred in one of the scripts for this record. Download the log file for more information.",
  title: "Fix \"An error has occurred in one of the scripts for this record\" in the Portal Management app",
  shortTitle: "Portal Management app: error in one of the scripts",
  description: "Why the Portal Management or Power Pages Management app shows a script error or gets stuck loading a record, and the three checks Microsoft recommends: extensions, security role and site package version.",
  keywords: ["An error has occurred in one of the scripts for this record", "Portal Management app script error", "Web resource method does not exist", "Power Pages Management app stuck loading"],
  quickAnswer: "Something stopped the app's scripts from loading. Most often it's a browser extension such as an ad blocker, so try again with extensions off or in another browser. If it continues, check your security role in the environment and whether a newer site package is available in the Power Platform admin center.",
  variants: [
    "ReferenceError: Web resource method does not exist.",
    "We can't get that information right now. Either try again or check our support page to see if there are any known issues."
  ],
  meaning: [
    p("The Portal Management and Power Pages Management apps are model-driven apps with scripts on their forms. When a script can't load, opening a web page, form, list or multistep form step shows this error or keeps loading.")
  ],
  causes: [
    ol(
      "A browser extension, such as an ad blocker, blocks the app's scripts.",
      "Your account doesn't have the required security role in the environment.",
      "The site's package is out of date."
    )
  ],
  fixes: [
    ol(
      "Turn off browser extensions and reload, or open the app in another browser without them.",
      "Check you have the security role the app needs in the site's environment.",
      "In the Power Platform admin center, select the site and open **Websites package(s) details**. If a higher version of CDSBasePortal (standard data model) or PowerPagesCore (enhanced data model) is available, upgrade it outside busy hours."
    ),
    note("Make sure you're in the right app for the site: Portal Management for the standard data model, Power Pages Management for the enhanced data model.")
  ],
  prevention: [
    ul("Keep site packages current, and use a browser profile without ad blockers for admin work.")
  ],
  faqs: [
    { question: "Why don't I see my site in the Portal Management app?", answer: "Sites on the enhanced data model are configured in the Power Pages Management app instead, which uses different tables." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [enhancedGuide, pagesHub],
  relatedErrors: ["power-pages-site-doesnt-load-server-error"],
  sources: [pagesKb("troubleshoot-portal-management-app", "Troubleshoot common Portal Management app issues"), portalMgmtDoc]
};

const webRole: ErrorPage = {
  ...pages,
  slug: "power-pages-cant-assign-web-role-to-contact-mspp-webrole",
  message: "Can't add a contact to a web role, or create a relationship with mspp_webrole",
  title: "Fix \"can't assign a web role to a contact\" in Power Pages",
  shortTitle: "Can't assign a web role to a contact",
  description: "Why you can't add contacts to a web role or relate contacts to mspp_webrole on an enhanced data model site, and the right place to assign web roles for each data model.",
  keywords: ["Power Pages can't assign web role", "mspp_webrole relationship", "add contact to web role Power Pages", "Power Pages Management app web roles", "Entra group web role Power Pages"],
  quickAnswer: "On the enhanced data model, Web Role (mspp_webrole) is a virtual table, so you can't build a relationship to it or add contacts from the role. Assign roles from the contact instead: in the Power Pages Management app, open the contact's Portal Contact (Enhanced Form) and add the web role there. On the standard data model, add contacts from the web role's Related tab.",
  variants: ["You can't create a relationship between the contact and the mspp_webrole table"],
  meaning: [
    table(
      ["Data model", "Web role table", "Where to assign roles"],
      ["Enhanced", "mspp_webrole, a virtual table", "Power Pages Management app: Security > Contacts > the contact > Portal Contact (Enhanced Form) > Web Roles"],
      ["Standard", "adx_webrole, a normal table", "Portal Management app: Security > Web Roles > the role > Related > Contacts"]
    )
  ],
  causes: [
    ol(
      "The site uses the enhanced data model, where web roles are virtual and can't be customized or related.",
      "You're following steps written for the standard data model."
    )
  ],
  fixes: [
    p("Enhanced data model:"),
    ol(
      "In the Power Pages Management app, select **Security** > **Contacts** and open the contact.",
      "Switch to the **Portal Contact (Enhanced Form)**.",
      "On the **General** tab, in **Web Roles**, select **Add Existing Web Role**, choose the roles and save."
    ),
    p("Standard data model:"),
    ol(
      "In the Portal Management app, select **Security** > **Web Roles** and open the role.",
      "On the **Related** tab, select **Contacts**, then **Add Existing Contact**, choose the contacts and save."
    ),
    note("Microsoft says there's no built-in way to map a Microsoft Entra group to a web role. Assign the role to each signed-in user's contact record. The new permissions apply the next time the user signs in.")
  ],
  prevention: [
    ul("Check which data model a site uses before following any web role steps, since the apps and tables differ.")
  ],
  faqs: [
    { question: "Can I give a web role to everyone in an Entra group?", answer: "Not with a built-in setting. Assign it per contact, or automate the assignment with a flow." }
  ],
  relatedTools: [],
  relatedPatterns: ["power-pages-table-permissions-web-roles", "power-pages-invitations-web-roles-onboarding"],
  relatedLinks: [securityGuide, enhancedGuide],
  relatedErrors: ["you-dont-have-permission-to-create-entity-power-pages"],
  sources: [pagesKb("troubleshoot-portal-management-app", "Troubleshoot common Portal Management app issues"), webRolesDoc]
};

export const aiBuilderErrorsTwo: ErrorPage[] = [actionsDisabled, modelsImport, tooManyRequests, previewExpired];
export const powerPagesErrorsThree: ErrorPage[] = [filterLabels, scriptError, webRole];
