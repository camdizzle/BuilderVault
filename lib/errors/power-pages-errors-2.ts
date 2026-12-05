import { code, learnDoc, note, ol, p, table, ul } from "../guides/types";
import type { ErrorPage } from "./types";

// Checked on 2026-12-05 against Power Pages docs: "Site Checker startup issues" (admin/site-checker-startup-issue),
// "View website error logs" (admin/view-portal-error-log), "Compose HTTP requests and handle errors for the portals Web
// API" (configure/web-api-http-requests-handle-errors) and the Web API overview's Webapi/error/innererror site setting.

const pages = { product: "Power Pages" as const, published: "2026-12-05", updated: "2026-12-05" };
const pagesDoc = (page: string, label: string) => learnDoc(`power-pages/${page}`, label);

const startupDoc = pagesDoc("admin/site-checker-startup-issue", "Site Checker startup issues");
const errorLogDoc = pagesDoc("admin/view-portal-error-log", "View website error logs");
const webApiErrorsDoc = pagesDoc("configure/web-api-http-requests-handle-errors", "Compose HTTP requests and handle errors for the Power Pages Web API");
const webApiOverviewDoc = pagesDoc("configure/web-api-overview", "Power Pages Web API overview");
const siteCheckerGuide = { href: "/guides/power-pages-security-scan-site-checker", label: "Security scan and Site Checker" };

const siteServerError: ErrorPage = {
  ...pages,
  slug: "power-pages-site-doesnt-load-server-error",
  message: "Website doesn't load and displays server error",
  title: "Power Pages site shows a server error and won't load: causes and fixes",
  shortTitle: "Site won't load: server error",
  description: "Why a whole Power Pages site stops loading and shows a server error, how Site Checker finds the cause, and the fix for each: a changed Dataverse URL, administration mode, a broken connection after a restore, a timeout or a missing website binding.",
  keywords: ["Power Pages site not loading server error", "Website binding not found Power Pages", "Power Pages administration mode", "Update Dynamics 365 URL Power Pages", "Power Pages site down after restore", "Power Pages Site Checker startup"],
  quickAnswer: "The site can't reach its Dataverse environment. Run Site Checker, which names the cause. The common ones: the environment's URL changed (use Update Dynamics 365 URL), the environment is in administration mode (turn it off), the environment was restored from a backup (shut down and start the site), a timeout (restart the site), or the website binding records were deleted (delete the remaining ones and restart).",
  variants: ["Website binding not found", "Request to Microsoft Dataverse environment has timed out", "An unexpected error has occurred while trying to connect to your Microsoft Dataverse environment"],
  meaning: [
    p("Every page on a Power Pages site is built from records in its Dataverse environment. If the site can't connect to that environment at start-up, nothing loads and visitors see a server error instead of the site."),
    p("Site Checker, in the Power Platform admin center, tests the connection and reports which of these causes applies.")
  ],
  causes: [
    table(
      ["Site Checker result", "What happened"],
      ["URL of the connected Dataverse environment has changed", "Someone renamed the environment's URL after the site was created"],
      ["Environment is in administration mode", "An admin turned it on, or it switched on when the environment changed from production to sandbox"],
      ["Authentication connection is broken", "The environment was restored from a backup, or deleted and re-created from one"],
      ["Request to the environment has timed out", "Dataverse didn't answer in time"],
      ["Website binding not found", "The website binding records were deleted from Dataverse"],
      ["An unexpected error has occurred", "Something else went wrong while connecting"]
    )
  ],
  fixes: [
    p("All of these start in the [Power Platform admin center](https://admin.powerplatform.microsoft.com): under **Resources**, select **Power Pages sites**, then your site."),
    ol(
      "**URL changed:** select the **...** next to **Site Actions** and choose **Update Dynamics 365 URL**.",
      "**Administration mode:** open the environment's settings and turn administration mode off.",
      "**Broken connection after a restore:** select **Shut down this site** and **Stop**, then **Start this site** and **Start**. If the organization ID changed in the restore, this won't work, and Microsoft says to reset the site and provision it again against the same environment.",
      "**Timeout:** it usually clears on its own. Otherwise open **Site Actions** and select **Restart site**.",
      "**Website binding not found:** in the Portal Management app, open **Website** > **Website Bindings**, delete the records for your site (the **Sitename** column identifies them), then restart the site so it creates new ones.",
      "**Unexpected error:** Microsoft suggests deleting the website host only, not the website configuration, then re-creating the site from the existing website data. You'll need to set up custom domains and other integrations again."
    ),
    note("If binding records aren't re-created automatically, Microsoft describes making one by hand: any **Name**, your **Website** record, and the site's host name in **Sitename** (no https://, and your custom domain if you use one). Then restart.")
  ],
  prevention: [
    ul(
      "Restart or check the site after changing an environment's URL, switching it to sandbox, or restoring a backup.",
      "Don't delete website binding records when cleaning up Dataverse data.",
      "Keep custom errors on for live sites, and use diagnostic logging to Azure Blob storage to see server errors."
    )
  ],
  faqs: [
    { question: "Where is Site Checker?", answer: "In the Power Platform admin center, under Resources > Power Pages sites, select your site, then select Run in the Site Checker panel of the Site Health section. It reports startup, configuration and performance problems." },
    { question: "How do I see the real server error?", answer: "Select Disable custom errors from Site Actions to see the detailed error page while you investigate, then enable custom errors again. Microsoft says custom errors can't be turned off for private sites." },
    { question: "Will resetting the site delete my pages?", answer: "Deleting the website host keeps the website configuration in Dataverse if you choose not to delete it. You then re-create the site from that existing data." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [siteCheckerGuide, { href: "/guides/power-pages-alm-solutions-pipelines", label: "Power Pages ALM, solutions and pipelines" }],
  relatedErrors: ["cds-error-occurred-power-pages-web-api"],
  sources: [startupDoc, pagesDoc("admin/site-checker", "Run Site Checker"), errorLogDoc]
};

const cdsError: ErrorPage = {
  ...pages,
  slug: "cds-error-occurred-power-pages-web-api",
  message: "CDS error occurred.",
  title: "Fix \"CDS error occurred\" (9004010D) and 500 errors from the Power Pages Web API",
  shortTitle: "CDS error occurred (9004010D)",
  description: "What the Power Pages Web API's \"CDS error occurred\" (9004010D) and \"An unexpected error occurred while processing the request\" responses mean, and how to turn on inner errors to see the real Dataverse error.",
  keywords: ["CDS error occurred Power Pages", "9004010D", "CDSError Power Pages Web API", "An unexpected error occurred while processing the request Power Pages", "Webapi/error/innererror"],
  quickAnswer: "Dataverse rejected the request and the Web API passed on only a general message. Read the cdscode in the response, then turn on the Webapi/error/innererror site setting on a development site to see Dataverse's own error, which usually names the problem, such as a required column, a wrong value or a plug-in. Fix that, then turn inner errors off again.",
  variants: ["9004010D CDSError", "An unexpected error occurred while processing the request."],
  meaning: [
    p("The Power Pages Web API passes each request to Dataverse. Microsoft's error list gives `9004010D` the name **CDSError** and the message \"CDS error occurred\" (CDS is Dataverse's old name). So the request got past Power Pages' own checks, such as column lists and table permissions, and failed in Dataverse."),
    p("Unhandled errors come back as HTTP 500 with \"An unexpected error occurred while processing the request.\" In both cases the real reason is in the inner error, which is hidden by default."),
    code(`{
  "error": {
    "code": "9004010D",
    "message": "CDS error occurred.",
    "cdscode": "<Dataverse error code>",
    "innererror": {
      "code": "800xxxxx",
      "message": "<Dataverse's own message>"
    }
  }
}`, "Response shape (innererror only when turned on)")
  ],
  causes: [
    ol(
      "**A Dataverse rule failed**, such as a required column left empty or a value of the wrong type.",
      "**A plug-in or real-time workflow on the table threw an error.**",
      "**A lookup was set wrongly**, for example a bind to a record that doesn't exist.",
      "**Dataverse was busy or unavailable**, which can also show as a 500."
    )
  ],
  fixes: [
    ol(
      "Check the `cdscode` in the response body. Search it on this site's [error library](/errors) or Microsoft's Dataverse error codes.",
      "On a development site, add the site setting `Webapi/error/innererror` with the value `True`, then repeat the request.",
      "Read `innererror.message`. Fix what it names, such as a missing required column or a plug-in error.",
      "Set `Webapi/error/innererror` back to `False`, or delete it, before the site goes live."
    ),
    note("Inner errors can show internal details. Microsoft's default is False; keep it off on live sites.")
  ],
  prevention: [
    ul(
      "Test Web API calls against the same required columns and plug-ins as production.",
      "Handle errors in your JavaScript and show a friendly message, logging the code for support."
    )
  ],
  faqs: [
    { question: "What does CDS mean in this error?", answer: "Common Data Service, the old name for Dataverse. The error means Dataverse rejected the request." },
    { question: "Is it a permissions problem?", answer: "Usually not. Missing table permissions and column settings have their own codes, such as 90040103 and 90040101." }
  ],
  relatedTools: [],
  relatedPatterns: ["power-pages-web-api-create-record"],
  relatedLinks: [{ href: "/guides/power-pages-client-api", label: "Power Pages client API" }],
  relatedErrors: ["attribute-in-table-is-not-enabled-for-web-api-power-pages", "you-dont-have-permission-to-create-entity-power-pages", "power-pages-site-doesnt-load-server-error"],
  sources: [webApiErrorsDoc, webApiOverviewDoc]
};

export const powerPagesErrorsTwo: ErrorPage[] = [siteServerError, cdsError];
