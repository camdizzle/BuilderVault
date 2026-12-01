import { code, learnDoc, note, ol, p, table, ul } from "../guides/types";
import type { ErrorPage } from "./types";

// Checked on 2026-12-01 against the Excel Online (Business) connector reference (common errors: 403 Forbidden,
// 502 BadGateway for read-only files, 429; known issues: write access, the location-based policy message,
// the 6-minute lock, 25 MB file size, 100 calls per 60 seconds), the Office Scripts platform limits page
// (Run script limits, Conditional Access messages, BadGateway for ISO strict workbooks) and
// "Troubleshoot Office Scripts running in Power Automate" (fetch is not defined, unavailable web APIs).

const base = { product: "Power Automate" as const, published: "2026-12-01", updated: "2026-12-01" };

const excelDoc = learnDoc("connectors/excelonlinebusiness", "Excel Online (Business) connector reference");
const scriptLimitsDoc = learnDoc("office/dev/scripts/testing/platform-limits", "Platform limits and requirements for Office Scripts");
const scriptFlowDoc = learnDoc("office/dev/scripts/testing/power-automate-troubleshooting", "Troubleshoot Office Scripts running in Power Automate");

const excelForbidden: ErrorPage = {
  ...base,
  slug: "excel-online-403-forbidden-power-automate",
  message: "403 Forbidden",
  title: "Fix \"403 Forbidden\" from Excel Online (Business) in a flow",
  shortTitle: "Excel Online: 403 Forbidden",
  description: "Why Excel Online (Business) actions such as List rows present in a table fail with 403 Forbidden, even when you can open the file, and how to give the connection the write access it needs.",
  keywords: ["Excel Online 403 Forbidden", "List rows present in a table 403", "Power Automate Excel Forbidden", "Excel connector write access", "Excel Online Business permission error"],
  quickAnswer: "The account behind the Excel connection can't write to the file. Every Excel Online (Business) action needs write access, even ones that only read, such as List rows present in a table. Give that account Edit permission on the file or its library, or move the file somewhere it can edit.",
  variants: ["Forbidden", "Status code 403 Excel Online (Business)"],
  meaning: [
    p("Microsoft says write access to the file is required for **all** Excel Online (Business) actions. Without it, the Graph API behind the connector returns 403 Forbidden. So a flow that only reads rows can still fail if the connection's account has view-only access.")
  ],
  causes: [
    ol(
      "**View-only access.** The connection's account can open the file but not edit it.",
      "**The connection belongs to someone else.** A co-owner or a service account built the connection, and that account has no access to the file.",
      "**The file moved** to a site or library where the account has fewer permissions.",
      "**A guest account from another tenant.** Microsoft notes that guests get 404 Not Found from this connector, which can look like a permissions problem."
    )
  ],
  fixes: [
    ol(
      "Open the failed run and note which connection the Excel action uses.",
      "Check that account's access to the file. In SharePoint, use **Manage access** on the file.",
      "Give it **Can edit** on the file, or on the library if the flow picks files dynamically.",
      "Run the flow again."
    ),
    note("If people must not edit the workbook, keep the master copy read-only for them, and let the flow's service account be the only editor.")
  ],
  prevention: [ul("Run Excel flows from a service account with edit access to the library that holds the workbooks.", "Keep workbooks that flows use in one library with fixed permissions.")],
  faqs: [
    { question: "Why does List rows present in a table need edit permission?", answer: "Microsoft says write access is required for every Excel Online (Business) action. Without it the connector returns 403 Forbidden." },
    { question: "Can a guest user run an Excel Online (Business) flow on another tenant's file?", answer: "Microsoft notes that the connector returns 404 Not Found for guest users from a different tenant." }
  ],
  relatedTools: [],
  relatedPatterns: ["excel-list-rows-large-table-filter-power-automate"],
  relatedLinks: [{ href: "/guides/power-automate-excel-quick-start", label: "Excel connector quick start" }],
  relatedErrors: ["excel-online-502-badgateway-read-only-workbook", "excel-error-executing-the-api-no-table"],
  sources: [excelDoc]
};

const excelReadOnly: ErrorPage = {
  ...base,
  slug: "excel-online-502-badgateway-read-only-workbook",
  message: "502 BadGateway",
  title: "Fix \"502 BadGateway\" from Excel Online (Business) when the workbook is read-only",
  shortTitle: "Excel Online: 502 BadGateway",
  description: "Why Excel Online (Business) actions and Run script fail with 502 BadGateway on one particular workbook, from a read-only file to the Strict Open XML format, and how to fix the file.",
  keywords: ["Excel Online 502 BadGateway", "Excel Online Business BadGateway read-only", "Run script BadGateway", "Excel strict Open XML Power Automate", "Add a row into a table 502"],
  quickAnswer: "When it happens on every run for the same workbook, the file is the problem, not the service. Microsoft lists two causes: the workbook is in read-only mode, or, for Run script, the workbook is saved in the Strict Open XML format. Turn off read-only, or save it again as a standard Excel Workbook (.xlsx).",
  variants: ["BadGateway", "Status code 502 Excel Online (Business)"],
  meaning: [
    p("A 502 is often a passing fault, and resubmitting the run fixes it. When the same Excel action fails every time on the same workbook, look at the file's settings. Microsoft's common errors table for the connector lists read-only mode as the cause of 502 BadGateway.")
  ],
  causes: [
    ol(
      "**The workbook is read-only.** It is set to open as read-only, marked as final, or protected.",
      "**The Strict Open XML format.** Run script doesn't support workbooks saved as Strict Open XML Spreadsheet, and returns BadGateway.",
      "**Slow recalculation.** Heavy formulas can make the connector time out. Microsoft suggests simplifying them or setting calculation to Manual.",
      "**A passing service fault,** when it fails only now and then."
    )
  ],
  fixes: [
    ol(
      "Open the workbook in Excel and check **File > Info**. Turn off **Always open read-only**, Mark as Final, and any workbook protection the flow doesn't need.",
      "If the flow runs a script, use **File > Save As** and choose **Excel Workbook (*.xlsx)**, not Strict Open XML Spreadsheet.",
      "If the workbook has many volatile formulas, move the calculations into the flow or set calculation to Manual.",
      "If it fails only sometimes, set a retry policy on the action, as described in the [general BadGateway page](/errors/badgateway-502-power-automate)."
    )
  ],
  prevention: [ul("Keep workbooks that flows write to free of protection and read-only settings.", "Keep them small. The connector supports files up to 25 MB and requests up to 5 MB.")],
  faqs: [{ question: "Why does Run script return BadGateway?", answer: "Microsoft says Run script doesn't support workbooks in the Strict Open XML format. Save the file as a standard Excel Workbook." }],
  relatedTools: [],
  relatedPatterns: ["office-scripts-run-script-excel-power-automate"],
  relatedLinks: [{ href: "/guides/power-automate-excel-quick-start", label: "Excel connector quick start" }],
  relatedErrors: ["badgateway-502-power-automate", "excel-online-403-forbidden-power-automate", "file-is-locked-for-shared-use-power-automate"],
  sources: [excelDoc, scriptLimitsDoc]
};

const networkLocation: ErrorPage = {
  ...base,
  slug: "due-to-organizational-policies-cant-access-network-location-excel",
  message: "Due to organizational policies, you can't access these resources from this network location.",
  title: "Fix \"Due to organizational policies, you can't access these resources from this network location\" in an Excel flow",
  shortTitle: "Organizational policies: network location",
  description: "Why Excel Online (Business) actions and Office Scripts in a flow are blocked by a SharePoint network location policy or Conditional Access, and what an administrator can change.",
  keywords: ["Due to organizational policies, you can't access these resources from this network location", "Excel Online network location policy flow", "SharePoint location-based policy Power Automate", "Office Scripts untrusted device", "Due to organizational policies untrusted device"],
  quickAnswer: "Your organisation limits SharePoint and OneDrive to certain networks or devices. The flow's requests come from Microsoft's servers, not your network, so the policy blocks them. Only an administrator can fix it, by adjusting the location-based policy or the Conditional Access policy for the service.",
  variants: ["Due to organizational policies, you can't access this resource from this untrusted device."],
  meaning: [
    p("SharePoint can be set to allow access only from listed IP ranges. Microsoft notes that the Excel connector's calls go through the Graph API, which doesn't pass on the user's IP address, so a location-based policy blocks them. The untrusted device version comes from Conditional Access, which Office Scripts in a flow can also hit.")
  ],
  causes: [
    ol(
      "**A SharePoint location-based policy** that allows only your offices' IP ranges.",
      "**A Conditional Access policy** that requires a managed device for SharePoint or Office."
    )
  ],
  fixes: [
    ol(
      "Send the error and the file's site address to your SharePoint or Microsoft Entra administrator.",
      "Ask whether the site or tenant uses a network location policy or a device-based Conditional Access policy.",
      "Agree a change with them. Microsoft's guidance is to review the policy rather than work around it from the flow.",
      "If the policy has to stay, store the workbook somewhere the policy doesn't cover, with your administrator's agreement."
    )
  ],
  prevention: [ul("Before building flows on a protected site, ask the administrator whether network or device policies apply to it.")],
  faqs: [{ question: "Why does my Excel flow say I can't access resources from this network location?", answer: "A SharePoint location-based policy blocks it. The connector's requests don't come from your network, so only an administrator can allow them." }],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [{ href: "/guides/power-automate-excel-quick-start", label: "Excel connector quick start" }],
  relatedErrors: ["access-blocked-by-conditional-access-policies-power-automate", "excel-online-403-forbidden-power-automate"],
  sources: [excelDoc, scriptLimitsDoc]
};

const fetchNotDefined: ErrorPage = {
  ...base,
  slug: "office-scripts-fetch-is-not-defined-power-automate",
  message: "Runtime error: Line 5: fetch is not defined",
  title: "Fix \"fetch is not defined\" when an Office Script runs from Power Automate",
  shortTitle: "Office Scripts: fetch is not defined",
  description: "Why an Office Script that works in Excel fails with fetch is not defined, or another API is not defined, when Run script calls it from a flow, and how to move the web call into the flow.",
  keywords: ["fetch is not defined Office Scripts", "Office Scripts Power Automate fetch", "Run script fetch error", "TextEncoder is not defined Office Scripts", "Office Scripts external API call flow"],
  quickAnswer: "Scripts run from Power Automate can't call external services, so fetch isn't available there, even though the same script works when you run it in Excel. Make the web call in the flow with an HTTP action, then pass the result into the script as a parameter. Other browser APIs such as TextEncoder and Crypto may be missing in flows too.",
  variants: ["fetch is not defined", "TextEncoder is not defined", "crypto is not defined"],
  meaning: [
    p("When you run a script in Excel, it runs in your browser, which offers `fetch` and many other web APIs. When a flow runs it, the script runs on a server without them. Microsoft says external calls fail when a script runs through Power Automate, and that some web APIs, such as `TextEncoder` or `Crypto`, may not be available.")
  ],
  causes: [ol("The script calls `fetch` to read from or send to a web service.", "The script uses another browser API that isn't available in flows.")],
  fixes: [
    ol(
      "Remove the `fetch` call from the script.",
      "In the flow, add an HTTP action before Run script, such as **HTTP with Microsoft Entra ID** or the HTTP action, to call the service.",
      "Add a parameter to the script's `main` function and pass the HTTP action's body to it.",
      "To send data out, return it from the script and post it with an HTTP action after Run script."
    ),
    code(`function main(workbook: ExcelScript.Workbook, rates: string) {
  // rates comes from an HTTP action in the flow
  const data: { code: string; rate: number }[] = JSON.parse(rates);
  const sheet = workbook.getWorksheet("Rates");
  sheet.getRange("A2").getResizedRange(data.length - 1, 1)
    .setValues(data.map((row) => [row.code, row.rate]));
}`, "Office Script"),
    note("After you add a parameter, remove the Run script action from the flow and add it again, so the flow picks up the new signature.")
  ],
  prevention: [ul("Keep scripts that flows run to workbook work only. Do web calls, email and files in the flow.", "Test scripts from a flow, not only in Excel, before relying on them.")],
  faqs: [{ question: "Can an Office Script call an API when run from Power Automate?", answer: "No. External calls fail when a script runs through Power Automate. Call the API with an HTTP action in the flow and pass the result to the script." }],
  relatedTools: ["power-automate-expression-builder"],
  relatedPatterns: ["office-scripts-run-script-excel-power-automate"],
  relatedLinks: [{ href: "/guides/power-automate-excel-quick-start", label: "Excel connector quick start" }],
  relatedErrors: ["office-scripts-cant-find-this-script-power-automate"],
  sources: [scriptFlowDoc, scriptLimitsDoc]
};

const cantFindScript: ErrorPage = {
  ...base,
  slug: "office-scripts-cant-find-this-script-power-automate",
  message: "We can't find this script. It may have been deleted by another user.",
  title: "Fix \"We can't find this script. It may have been deleted by another user\" in Office Scripts",
  shortTitle: "Office Scripts: can't find this script",
  description: "Why Excel or a flow says it can't find an Office Script that still exists, from Conditional Access to a moved or renamed script file, and how to point the flow at the script again.",
  keywords: ["We can't find this script. It may have been deleted by another user", "Office Scripts can't find script", "Run script script not found", "Office Scripts Conditional Access", "Power Automate Run script missing script"],
  quickAnswer: "Either the script file really moved or was deleted, or a Conditional Access policy is stopping Excel from reaching it. Microsoft lists this message under Conditional Access for older Excel versions. Check the script is still in its OneDrive or SharePoint folder, reselect it in the flow, and if it is there, ask your administrator about device policies.",
  variants: [],
  meaning: [
    p("Office Scripts are stored as .osts files in OneDrive, or in a SharePoint library when you use Run script from SharePoint library. Excel and the flow find the script by its file. The message appears when that lookup fails.")
  ],
  causes: [
    ol(
      "**Conditional Access.** A policy that blocks unmanaged devices can stop the script from loading, which older Excel versions report with this message.",
      "**The script file moved, was renamed or was deleted,** for example when someone tidied up their OneDrive Documents/Office Scripts folder.",
      "**The script's owner left,** and their OneDrive was removed."
    )
  ],
  fixes: [
    ol(
      "Check the script's .osts file is still where the flow expects it.",
      "In the flow, open Run script and select the script again from the list.",
      "For scripts several people or flows depend on, save them to a SharePoint library and use **Run script from SharePoint library**, so they don't depend on one person's OneDrive.",
      "If the file is there and the error persists, ask your administrator whether a Conditional Access policy applies to Office on your device."
    ),
    table(
      ["Action", "Where the script lives"],
      ["Run script", "The flow owner's OneDrive"],
      ["Run script from SharePoint library", "A SharePoint document library"]
    )
  ],
  prevention: [ul("Keep business scripts in a SharePoint library, not in a personal OneDrive.", "Don't rename or move .osts files that flows use.")],
  faqs: [{ question: "Where are Office Scripts stored?", answer: "As .osts files, by default in your OneDrive. Run script from SharePoint library uses scripts stored in a SharePoint library instead." }],
  relatedTools: [],
  relatedPatterns: ["office-scripts-run-script-excel-power-automate"],
  relatedLinks: [{ href: "/guides/hand-over-power-automate-flows-when-someone-leaves", label: "Hand over flows when someone leaves" }],
  relatedErrors: ["office-scripts-fetch-is-not-defined-power-automate", "due-to-organizational-policies-cant-access-network-location-excel"],
  sources: [scriptLimitsDoc, scriptFlowDoc]
};

export const excelErrors: ErrorPage[] = [excelForbidden, excelReadOnly, networkLocation, fetchNotDefined, cantFindScript];
