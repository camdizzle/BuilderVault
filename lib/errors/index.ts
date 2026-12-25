import { appErrors } from "./app-errors";
import { connectionErrorsOne } from "./connection-errors-1";
import { connectionErrorsTwo } from "./connection-errors-2";
import { approvalErrors } from "./approval-errors";
import { dataverseErrors } from "./dataverse-errors";
import { desktopFlowErrors } from "./desktop-flow-errors";
import { desktopFlowErrors2 } from "./desktop-flow-errors-2";
import { powerPagesErrors } from "./power-pages-errors";
import { flowErrorsOne } from "./flow-errors-1";
import { flowErrorsTwo } from "./flow-errors-2";
import { solutionErrors } from "./solution-errors";
import { appFlowErrors } from "./app-flow-errors";
import { dataverseErrorsTwo } from "./dataverse-errors-2";
import { flowErrorsThree } from "./flow-errors-3";
import { regexErrors } from "./regex-errors";
import { formulaErrors } from "./formula-errors";
import { moreErrors } from "./more-errors";
import { copilotStudioErrors } from "./copilot-studio-errors";
import { copilotStudioErrorsTwo } from "./copilot-studio-errors-2";
import { copilotStudioVoiceErrors } from "./copilot-studio-voice-errors";
import { copilotStudioToolErrors } from "./copilot-studio-tool-errors";
import { connectedAgentErrors } from "./connected-agent-errors";
import { copilotStudioKnowledgeErrors } from "./copilot-studio-knowledge-errors";
import { dataverseWebApiErrors } from "./dataverse-webapi-errors";
import { flowFormulaErrors } from "./array-buffer-template-errors";
import { teamsOutlookErrors } from "./teams-outlook-errors";
import { excelErrors } from "./excel-errors";
import { flowCodeErrors } from "./flow-code-errors";
import { approvalErrorsTwo } from "./approval-errors-2";
import { designerErrors } from "./designer-errors";
import { connectorErrorsSix } from "./connector-errors-6";
import { triggerErrors } from "./trigger-errors";
import { pluginPipelineErrors } from "./plugin-pipeline-errors";
import { modelDrivenErrors } from "./model-driven-errors";
import { powerPagesErrorsTwo } from "./power-pages-errors-2";
import { aiBuilderErrors } from "./ai-builder-errors";
import { solutionErrorsTwo } from "./solution-errors-2";
import { wrapOfflineErrors } from "./wrap-offline-errors";
import { aiBuilderErrorsTwo, powerPagesErrorsThree } from "./ai-builder-pages-errors-2";
import { copilotStudioErrorsThree } from "./copilot-studio-errors-3";
import { teamsWorkflowsErrors } from "./teams-workflows-errors";
import { dataverseDeadlockErrors } from "./dataverse-deadlock-errors";
import { canvasErrorsTwo } from "./canvas-errors-2";
import { dataverseErrorsThree } from "./dataverse-errors-3";
import { powerPagesErrorsFour } from "./power-pages-errors-4";
import { almEnvironmentErrors } from "./alm-environment-errors";
import type { ErrorPage, ErrorProduct } from "./types";

export type { ErrorPage, ErrorProduct } from "./types";
export { errorSections } from "./types";

export const errorPages: ErrorPage[] = [...flowErrorsOne, ...flowErrorsTwo, ...flowErrorsThree, ...flowCodeErrors, ...approvalErrors, ...approvalErrorsTwo, ...designerErrors, ...dataverseErrors, ...connectionErrorsOne, ...connectionErrorsTwo, ...appErrors, ...wrapOfflineErrors, ...modelDrivenErrors, ...formulaErrors, ...moreErrors, ...flowFormulaErrors, ...teamsOutlookErrors, ...excelErrors, ...connectorErrorsSix, ...triggerErrors, ...regexErrors, ...appFlowErrors, ...dataverseErrorsTwo, ...dataverseWebApiErrors, ...solutionErrors, ...solutionErrorsTwo, ...pluginPipelineErrors, ...desktopFlowErrors, ...desktopFlowErrors2, ...powerPagesErrors, ...powerPagesErrorsTwo, ...powerPagesErrorsThree, ...copilotStudioErrors, ...copilotStudioErrorsTwo, ...copilotStudioVoiceErrors, ...copilotStudioToolErrors, ...connectedAgentErrors, ...copilotStudioKnowledgeErrors, ...copilotStudioErrorsThree, ...aiBuilderErrors, ...aiBuilderErrorsTwo, ...teamsWorkflowsErrors, ...canvasErrorsTwo, ...dataverseErrorsThree, ...powerPagesErrorsFour, ...almEnvironmentErrors, ...dataverseDeadlockErrors];

export const errorProducts: ErrorProduct[] = ["Power Automate", "Connections and sign-in", "Power Apps", "Dataverse", "Solution import", "Desktop flows", "Power Pages", "Copilot Studio", "AI Builder"];

export const errorPath = (page: Pick<ErrorPage, "slug">) => `/errors/${page.slug}`;

export function getErrorBySlug(slug: string) {
  return errorPages.find((page) => page.slug === slug);
}

export function getErrorsByProduct(product: ErrorProduct) {
  return errorPages.filter((page) => page.product === product);
}

/** Error pages that name this tool in relatedTools. Shown on the tool's own page. */
export function getErrorsForTool(toolSlug: string) {
  return errorPages.filter((page) => page.relatedTools.includes(toolSlug));
}
