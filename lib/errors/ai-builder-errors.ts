import { learnDoc, note, ol, p, ul } from "../guides/types";
import type { ErrorPage } from "./types";

// Checked on 2026-12-05 against Microsoft's AI Builder troubleshooting articles (SupportArticles-docs,
// support/power-platform/ai-builder/) and "Requirements and limitations for a document processing model"
// (ai-builder-docs/form-processing-model-requirements.md).

const ai = { product: "AI Builder" as const, published: "2026-12-05", updated: "2026-12-05" };
const kb = (page: string, label: string) => learnDoc(`troubleshoot/power-platform/ai-builder/${page}`, label);
const requirementsDoc = learnDoc("ai-builder/form-processing-model-requirements", "Requirements and limitations for a document processing model");
const documentGuide = { href: "/guides/ai-builder-custom-document-processing-model", label: "Custom document processing model" };
const invoicesGuide = { href: "/guides/power-automate-ai-builder-invoices-receipts-text", label: "AI Builder invoices, receipts and text in flows" };
const creditsGuide = { href: "/guides/ai-builder-credits-copilot-credits", label: "AI Builder credits and Copilot Credits" };

const dependencyTimeout: ErrorPage = {
  ...ai,
  slug: "408-dependency-timeout-ai-builder-document-processing",
  message: "408 - Dependency Timeout",
  title: "Fix \"408 - Dependency Timeout\" from AI Builder document processing in a flow",
  shortTitle: "408 Dependency Timeout (AI Builder)",
  description: "Why an AI Builder document processing, invoice, receipt or ID action fails in Power Automate with \"408 - Dependency Timeout\", and how to fix it with a re-save, a page range, smaller files and retries.",
  keywords: ["408 Dependency Timeout AI Builder", "AI Builder document processing timeout", "Extract information from documents timeout Power Automate", "AI Builder page range", "AI Builder large PDF"],
  quickAnswer: "The document took too long to process, usually because it has many pages or is a large file. Open the flow and save it again so the action gets the 60-minute timeout Microsoft introduced in April 2022, use the Page range input to process only the pages you need, make the file smaller, and add a retry after a delay.",
  variants: ["Dependency Timeout"],
  meaning: [
    p("AI Builder's document actions in Power Automate send the file to a model and wait for the result. When the model doesn't finish in time, the action fails with **408 - Dependency Timeout**."),
    p("Microsoft says the timeout for document processing, invoice, receipt and identity document actions went up from 90 seconds to 60 minutes in April 2022. Flows created or saved before then keep the old 90-second limit until they're saved again.")
  ],
  causes: [
    ol(
      "**The flow was last saved before April 2022**, so the action still has the 90-second timeout.",
      "**The document has many pages.**",
      "**The file is large**, close to the 20 MB limit.",
      "**A temporary slowdown in the service.**"
    )
  ],
  fixes: [
    ol(
      "Open the flow, select **Save**, and test again. That gives the action the 60-minute timeout.",
      "In the action, fill in **Page range** with only the pages the model needs, such as 1-2.",
      "Make the file smaller: split the PDF, or reduce the image size and resolution.",
      "Add a retry: after the AI Builder action, add a step that runs only when it fails (**Configure run after** > **has failed**), waits with a **Delay**, and tries again a limited number of times."
    )
  ],
  prevention: [ul("Send only the pages you need.", "Keep documents under the 20 MB limit and split long PDFs before processing.", "Leave a delay between retries rather than retrying straight away.")],
  faqs: [
    { question: "What is the timeout for AI Builder document actions?", answer: "Microsoft says 60 minutes for flows created or saved after April 2022. Older flows keep 90 seconds until you save them again." },
    { question: "What is the largest document AI Builder can process?", answer: "Microsoft's requirements say a document must not exceed 20 MB." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [invoicesGuide, documentGuide],
  relatedErrors: ["fields-could-not-be-loaded-for-this-document-ai-builder", "ai-builder-action-output-empty-statuscode-202"],
  sources: [kb("power-automate/dependency-timeout-error-when-using-a-form-processing-model-in-power-automate", "Dependency timeout error when using a document processing model in Power Automate"), requirementsDoc]
};

const fieldsNotLoaded: ErrorPage = {
  ...ai,
  slug: "fields-could-not-be-loaded-for-this-document-ai-builder",
  message: "Fields could not be loaded for this document",
  title: "Fix \"Fields could not be loaded for this document\" in AI Builder",
  shortTitle: "Fields could not be loaded",
  description: "Why AI Builder shows \"Fields could not be loaded for this document\" while you tag fields in a document processing model, and how to fix it with a retry or a smaller document.",
  keywords: ["Fields could not be loaded for this document", "AI Builder tagging error", "document processing model fields not loading", "AI Builder document too large"],
  quickAnswer: "AI Builder couldn't read the document you're tagging. If it's a passing connection problem, select Retry. If it keeps failing, the document is too large: split a long PDF so it has only the pages the model needs, or reduce an image's dimensions, then upload the smaller file in its place.",
  variants: [],
  meaning: [p("While you build a document processing model, AI Builder reads each training document so you can tag its fields. This message means it couldn't load that document's text and layout.")],
  causes: [ol("**A temporary problem**, such as a poor internet connection.", "**The document is too large.**")],
  fixes: [
    ol(
      "Select **Retry**.",
      "If it fails again, for a PDF with many pages, split it so it contains only the pages the model should learn, and upload that instead.",
      "For an image, reduce its dimensions and upload it to replace the original."
    ),
    note("Microsoft's requirements: JPG, PNG or PDF for training, at most 20 MB, and images between 50 × 50 and 10,000 × 10,000 pixels. Remove any password from a PDF first.")
  ],
  prevention: [ul("Prepare training documents with only the pages you need.", "Use text-based PDFs where you can. Microsoft says they extract better than scans.")],
  faqs: [{ question: "Can I train with TIFF files?", answer: "No. Microsoft says TIFF can't be used for training, though a trained model can read TIFF files in a cloud flow." }],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [documentGuide],
  relatedErrors: ["training-failed-and-the-model-cannot-be-used-ai-builder", "408-dependency-timeout-ai-builder-document-processing"],
  sources: [kb("power-automate/fields-could-not-be-loaded-for-this-document-error-in-form-processing", "Fields couldn't be loaded for this document error in a document processing model"), requirementsDoc]
};

const trainingFailed: ErrorPage = {
  ...ai,
  slug: "training-failed-and-the-model-cannot-be-used-ai-builder",
  message: "Training failed and the model cannot be used",
  title: "Fix \"Training failed and the model cannot be used\" in AI Builder",
  shortTitle: "Training failed (AI Builder)",
  description: "Why an AI Builder document processing model fails training with \"Training failed and the model cannot be used\", and what to check in your training documents before retraining.",
  keywords: ["Training failed and the model cannot be used", "AI Builder training failed", "document processing model training error", "AI Builder retrain model"],
  quickAnswer: "Either a temporary error stopped training, or the training documents don't meet Microsoft's requirements. Select Edit model and train again. If it fails again, check the documents: JPG, PNG or PDF, no passwords, under 20 MB each, images between 50 × 50 and 10,000 × 10,000 pixels, and good-quality scans.",
  variants: [],
  meaning: [p("After you tag your documents and select **Train**, AI Builder builds the model. If training fails, the model can't be published or used in apps and flows until a training run succeeds.")],
  causes: [ol("**A temporary service error.**", "**Training documents that don't meet the requirements**, such as a TIFF file, a password-protected PDF, a file over 20 MB, or a poor scan.")],
  fixes: [
    ol(
      "On the model's page, select **Edit model** and train it again.",
      "If it fails again, check each training document against the requirements and replace any that don't meet them.",
      "Retrain, then publish the model once training succeeds."
    )
  ],
  prevention: [ul("Check documents against the requirements before uploading.", "Use clear, high-quality scans or text-based PDFs.", "Group documents with the same layout into the same collection.")],
  faqs: [{ question: "How do I retrain a document processing model?", answer: "On the model's page, select Edit model, go through the wizard and select Train. Publish it again after training succeeds if apps or flows use it." }],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [documentGuide],
  relatedErrors: ["fields-could-not-be-loaded-for-this-document-ai-builder"],
  sources: [kb("power-automate/training-failed-and-the-model-cannot-be-used-error-in-form-processing", "Training failed and the model can't be used in a document processing model"), requirementsDoc]
};

const pagesParameter: ErrorPage = {
  ...ai,
  slug: "api-operation-does-not-contain-definition-for-parameter-pages-ai-builder",
  message: "The API operation does not contain a definition for parameter 'item/requestv2/pages'",
  title: "Fix \"does not contain a definition for parameter 'item/requestv2/pages'\" in an AI Builder flow",
  shortTitle: "No definition for parameter pages",
  description: "Why saving a Power Automate flow that uses the Pages input of an AI Builder document processing action fails with WorkflowOperationParametersExtraParameter, and how republishing the model fixes it.",
  keywords: ["WorkflowOperationParametersExtraParameter", "does not contain a definition for parameter item/requestv2/pages", "AI Builder Pages parameter flow save failed", "Extract information from documents pages"],
  quickAnswer: "The flow uses the Pages input of a document processing action, but the model was published before that input existed. Go to the model in AI Builder, unpublish it, publish it again, then save the flow.",
  variants: ["Flow save failed with code 'WorkflowOperationParametersExtraParameter'"],
  meaning: [p("The **Pages** input lets a document processing action read only some pages. The flow checks every input against the model's published definition when you save. Microsoft says this error means the model needs to be republished so its definition includes Pages.")],
  causes: [ol("**The model was published before the Pages input was available**, and hasn't been republished since.")],
  fixes: [
    ol(
      "Open your model's page in AI Builder.",
      "Select **Unpublish**, wait for it to finish, then select **Publish**.",
      "Go back to the flow and save it again."
    ),
    note("Unpublishing makes the model unavailable to apps and flows until you publish it again, so do it when the flows that use it aren't running.")
  ],
  prevention: [ul("Republish older document processing models before adding newer action inputs such as Pages.")],
  faqs: [{ question: "Do I need to retrain the model?", answer: "No. Microsoft's fix is to unpublish and republish it." }],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [documentGuide],
  relatedErrors: ["408-dependency-timeout-ai-builder-document-processing"],
  sources: [kb("power-automate/pages-parameter-generates-an-error-when-saving-a-form-processing-flow", "Pages parameter generates an error when saving a document processing flow"), learnDoc("ai-builder/publish-model", "Publish your model in AI Builder")]
};

const minimumRequirements: ErrorPage = {
  ...ai,
  slug: "current-environment-doesnt-meet-minimum-requirements-ai-builder",
  message: "The current environment doesn't meet the minimum requirements.",
  title: "Fix \"The current environment doesn't meet the minimum requirements\" in AI Builder",
  shortTitle: "Environment doesn't meet minimum requirements",
  description: "Why AI Builder says the current environment doesn't meet the minimum requirements when you create a model, and how to get the updates installed, plus what to check if AI Builder actions are turned off.",
  keywords: ["The current environment doesn't meet the minimum requirements", "AI Builder environment requirements", "AI Builder not available in environment", "AI Builder processes turned off", "IsPaiEnabled"],
  quickAnswer: "The environment's Dataverse database doesn't have the latest AI Builder updates. Microsoft's fix is to open a support request in the Power Platform admin center asking for the latest AI Builder updates to be installed in that environment.",
  variants: [],
  meaning: [p("AI Builder runs on components installed in each environment's Dataverse database. When those are out of date, AI Builder won't let you create a model there and shows this message.")],
  causes: [ol("**The environment's Dataverse database is missing the latest AI Builder updates.**")],
  fixes: [
    ol(
      "Create a support request in the [Power Platform admin center](https://admin.powerplatform.microsoft.com).",
      "Ask for the latest AI Builder updates to be installed in the environment, and give its name or ID."
    ),
    p("If AI Builder instead stops working with no message, an admin may have turned its processes or plug-in steps off. Microsoft lists the ones that must be on, including **IsPaiEnabled**, **Predict**, **Train** and **PublishAIConfiguration**. Check them in the environment's **Processes** list and in the Default Solution's **Plug-in steps**.")
  ],
  prevention: [ul("Don't turn off system processes or plug-in steps in bulk in the Default Solution.")],
  faqs: [{ question: "Can I install the AI Builder updates myself?", answer: "Microsoft's article says to request them through a support request in the Power Platform admin center." }],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [creditsGuide],
  relatedErrors: ["ai-builder-credits-consumed-quota-exceeded"],
  sources: [
    kb("power-automate/the-current-environment-donot-meet-the-minimum-requirements-error-message", "The current environment doesn't meet the minimum requirements"),
    kb("power-automate/aibuilder-actions-are-disabled-deactivated", "AI Builder actions are disabled or deactivated"),
    kb("power-apps/aibuilder-processes-and-plug-in-steps-are-turned-off-in-default-solution", "AI Builder processes and plug-in steps are turned off in default solution")
  ]
};

const output202: ErrorPage = {
  ...ai,
  slug: "ai-builder-action-output-empty-statuscode-202",
  message: "Unable to process template language expressions in action ... statusCode: 202",
  title: "AI Builder action output is empty or shows statusCode 202 in Power Automate",
  shortTitle: "AI Builder output empty (statusCode 202)",
  description: "Why an AI Builder action in Power Automate returns JSON starting with statusCode 202 instead of results, so the next action fails, and how turning the asynchronous pattern back on fixes it.",
  keywords: ["AI Builder statusCode 202", "AI Builder action output empty", "Unable to process template language expressions AI Builder", "Asynchronous pattern AI Builder action"],
  quickAnswer: "The AI Builder action returned before the model finished, because its Asynchronous pattern setting is off. The output is only a 202 Accepted response, so the next action can't find the fields it expects. Open the action's Settings, turn Asynchronous pattern on, save and run the flow again.",
  variants: ["statusCode: 202"],
  meaning: [
    p("AI Builder actions work asynchronously: the service accepts the job with **202 Accepted**, and Power Automate keeps checking until the result is ready. With the **Asynchronous pattern** setting off, the flow stops waiting at the first 202 and moves on."),
    p("The action's output is then a small JSON body starting with `statusCode: 202`, with no extracted fields, and the next action that reads a field fails with an expression error.")
  ],
  causes: [ol("**Asynchronous pattern is turned off** in the AI Builder action's settings.")],
  fixes: [
    ol(
      "In the flow designer, select the AI Builder action and open **Settings**.",
      "Turn **Asynchronous pattern** on.",
      "Save the flow and run it again."
    )
  ],
  prevention: [ul("Leave Asynchronous pattern on for AI Builder actions. They need it to wait for results.")],
  faqs: [{ question: "What does 202 mean here?", answer: "Accepted. AI Builder has the job but hasn't finished it. With the asynchronous pattern on, the flow waits for the result." }],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [invoicesGuide],
  relatedErrors: ["408-dependency-timeout-ai-builder-document-processing"],
  sources: [kb("power-automate/the-output-of-an-ai-builder-action-is-empty-in-power-automate-or-the-next-action-returns-an-error", "Output of an AI Builder action is empty in Power Automate or the next action returns an error"), learnDoc("power-automate/limits-and-config#timeout", "Timeout (Power Automate limits)")]
};

export const aiBuilderErrors: ErrorPage[] = [dependencyTimeout, fieldsNotLoaded, trainingFailed, pagesParameter, minimumRequirements, output202];
