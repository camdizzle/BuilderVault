import { code, learnDoc, note, ol, p, section, table, ul, type Guide } from "./types";

// Model-driven Client API guides (batch 5).
// Checked on 2026-12-02 against the Power Apps developer docs for the model-driven Client API reference
// (MicrosoftDocs/powerapps-docs, developer/model-driven-apps/clientapi): form OnLoad and OnSave events, getSaveMode,
// preventDefault, addPreSearch, addCustomFilter, setNotification, addNotification, setSubmitMode, formSelector,
// grid refresh, Xrm.Navigation (navigateTo, openAlertDialog, openConfirmDialog, openForm) and Xrm.Utility.

const published = "2026-12-02";
const eyebrow = "Client API how-to";
const clientApiDoc = (page: string, label: string) => learnDoc(`power-apps/developer/model-driven-apps/clientapi/${page}`, label);

const basicsLink = { href: "/guides/model-driven-form-javascript-onload-onchange", label: "Form JavaScript basics" };
const webApiLink = { href: "/guides/model-driven-xrm-webapi-related-rows", label: "Xrm.WebApi and related rows" };
const cheatSheetLink = { href: "/cheat-sheets/model-driven-client-api-cheat-sheet", label: "Client API cheat sheet" };

export const clientApiColumnsGuide: Guide = {
  slug: "model-driven-client-api-columns-controls",
  title: "Client API columns and controls: set values, require fields and show messages",
  shortTitle: "Client API columns and controls",
  description: "Work with columns and controls in model-driven form scripts: the difference between getAttribute and getControl, setting values so OnChange fires, required levels, submit modes, hiding and locking controls, and control-level notifications.",
  eyebrow,
  keywords: ["formContext.getAttribute setValue", "setRequiredLevel", "setSubmitMode", "fireOnChange", "control setNotification", "model-driven setDisabled setVisible"],
  published,
  updated: published,
  quickAnswer: "A column (attribute) holds the data; a control is how it shows on the form, and one column can have several controls. Use getAttribute() on the form context for values, required level and submit mode, and getControl() for visibility, locking and notifications. setValue doesn't fire OnChange, so call fireOnChange() after it when other logic depends on the change. setting the required level makes a field mandatory, and a control's setNotification() shows a message under the field and blocks save until cleared.",
  sections: [
    section(
      "attr-vs-control",
      "Column or control?",
      table(
        ["Use", "Object", "Methods"],
        ["Read or change data", "`getAttribute`", "getValue, setValue, fireOnChange"],
        ["Make mandatory or optional", "`getAttribute`", "setRequiredLevel('none' | 'recommended' | 'required')"],
        ["Control what's saved", "`getAttribute`", "setSubmitMode('always' | 'never' | 'dirty')"],
        ["Show, hide, lock", "`getControl`", "setVisible, setDisabled"],
        ["Field messages", "`getControl`", "setNotification, clearNotification, addNotification"]
      ),
      p("If a column is on the form twice, for example in the header and a tab, `getControl` returns the first. Loop through the column's `controls` collection with `forEach` to change all of them.")
    ),
    section(
      "set",
      "Set a value properly",
      code(`function onTypeChange(executionContext) {
    const formContext = executionContext.getFormContext();
    const type = formContext.getAttribute("cr123_requesttype").getValue();
    const priority = formContext.getAttribute("cr123_priority");

    if (type === 100000002) { // Urgent
        priority.setValue(100000000);
        priority.fireOnChange();
        priority.setRequiredLevel("required");
    } else {
        priority.setRequiredLevel("none");
    }
}`, "Choice values are numbers"),
      ul(
        "Choices take the option's number, not the label.",
        "Lookups take an array: `[{ id: guid, name: 'Contoso', entityType: 'account' }]`.",
        "Dates take a JavaScript Date.",
        "Values you set on a read-only field aren't saved unless you call `setSubmitMode('always')`."
      )
    ),
    section(
      "notify",
      "Messages on a field",
      code(`const email = formContext.getControl("emailaddress1");
if (value && !value.includes("@")) {
    email.setNotification("Enter a valid email address.", "emailCheck");
} else {
    email.clearNotification("emailCheck");
}`, "setNotification blocks save"),
      p("A control with a notification can't be saved, which makes it a simple validator. `addNotification` adds a recommendation with actions, such as a suggested value the user can accept with one click.")
    )
  ],
  faqs: [
    { question: "Why doesn't my OnChange code run when I call setValue?", answer: "setValue never fires OnChange. Call fireOnChange() on the column afterwards." },
    { question: "Why wasn't my value saved?", answer: "Values set on disabled fields aren't submitted by default. Call setSubmitMode('always') on the column." },
    { question: "Does setRequiredLevel work for business process flow fields?", answer: "Fields in the process bar have their own controls with a header_process_ prefix. Get those controls separately." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [basicsLink, cheatSheetLink, { href: "/guides/model-driven-client-api-onsave-validation", label: "OnSave validation" }],
  sources: [
    clientApiDoc("reference/attributes/setSubmitMode", "setSubmitMode"),
    clientApiDoc("reference/controls/setNotification", "setNotification"),
    clientApiDoc("reference/controls/addNotification", "addNotification")
  ]
};

export const clientApiOnSaveGuide: Guide = {
  slug: "model-driven-client-api-onsave-validation",
  title: "Model-driven OnSave: validate, cancel a save and run async checks",
  shortTitle: "OnSave validation",
  description: "Write OnSave handlers for model-driven forms: cancel a save with preventDefault, react to how the user saved with getSaveMode, return a promise for async checks, and the 10-second limit and app setting async handlers need.",
  eyebrow,
  keywords: ["model-driven OnSave preventDefault", "getSaveMode", "async OnSave handler", "cancel save Dynamics 365 JavaScript", "Async onSave handler setting"],
  published,
  updated: published,
  quickAnswer: "Register a function on the form's OnSave event with Pass execution context ticked. Call preventDefault() on the event arguments (getEventArgs()) to stop the save, synchronously. getSaveMode() on the same arguments tells you how the user saved: 1 Save, 2 Save and Close, 59 Save and New, 70 auto-save, and others. To await a Web API check, return a promise from the handler; turn on Async onSave handler in the app's settings, and know each promise has 10 seconds before it times out.",
  sections: [
    section(
      "cancel",
      "Cancel a save",
      code(`function onSave(executionContext) {
    const formContext = executionContext.getFormContext();
    const start = formContext.getAttribute("cr123_start").getValue();
    const end = formContext.getAttribute("cr123_end").getValue();

    if (start && end && end < start) {
        executionContext.getEventArgs().preventDefault();
        formContext.ui.setFormNotification("End date must be after start date.", "ERROR", "dates");
    } else {
        formContext.ui.clearFormNotification("dates");
    }
}`)
    ),
    section(
      "mode",
      "How did they save?",
      table(
        ["getSaveMode()", "Meaning"],
        ["1", "Save"],
        ["2", "Save and Close"],
        ["59", "Save and New"],
        ["70", "Auto-save"],
        ["5 / 6", "Deactivate / Reactivate"],
        ["47", "Assign"]
      ),
      p("Skip heavy checks on auto-save (70) and run them when the user saves deliberately.")
    ),
    section(
      "async",
      "Async checks",
      code(`function onSave(executionContext) {
    const formContext = executionContext.getFormContext();
    const accountId = formContext.getAttribute("parentcustomerid").getValue()?.[0]?.id;
    if (!accountId) return;

    return Xrm.WebApi.retrieveRecord("account", accountId, "?$select=statecode")
        .then((account) => {
            if (account.statecode !== 0) {
                throw new Error("The account is inactive.");
            }
        });
}`, "Return the promise"),
      ol(
        "In the app designer, open **Settings** and turn on **Async onSave handler**.",
        "Return one promise per handler; use `Promise.all` for several calls.",
        "Keep each call well under 10 seconds, the timeout per promise.",
        "To block the save on a failed check, call `preventDefault()` before you return the promise, then save again in code when the check passes."
      ),
      note("A rejected or timed-out promise behaves like a script error; it doesn't automatically cancel the save.")
    )
  ],
  faqs: [
    { question: "Can I call preventDefault inside a then()?", answer: "No. preventDefault only works synchronously. Prevent first, run the check, then call formContext.data.save() if it passes." },
    { question: "Why does my OnSave run twice?", answer: "Auto-save and manual saves both fire OnSave. Check getSaveMode and skip the logic for 70." },
    { question: "Should validation live in JavaScript?", answer: "Use it for a good user experience, but enforce rules that matter with business rules or plug-ins too, because imports and flows skip form scripts." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [basicsLink, webApiLink, { href: "/guides/dataverse-business-rules-vs-flows-vs-plug-ins", label: "Where Dataverse logic belongs" }],
  sources: [
    clientApiDoc("reference/events/form-onsave", "Form OnSave event"),
    clientApiDoc("reference/save-event-arguments/getSaveMode", "getSaveMode"),
    clientApiDoc("reference/save-event-arguments/preventDefault", "preventDefault")
  ]
};

export const clientApiLookupFilterGuide: Guide = {
  slug: "model-driven-client-api-filter-lookup",
  title: "Filter a lookup in a model-driven form with addPreSearch and addCustomFilter",
  shortTitle: "Filter a lookup with JavaScript",
  description: "Limit the rows a lookup offers based on other fields on the form, using addPreSearch and addCustomFilter with a FetchXML filter, and when the no-code related records filter is enough.",
  eyebrow,
  keywords: ["addPreSearch", "addCustomFilter", "filter lookup model-driven JavaScript", "dependent lookup Dataverse", "removePreSearch", "lookup FetchXML filter"],
  published,
  updated: published,
  quickAnswer: "In the form's OnLoad, get the lookup control and call addPreSearch() with your handler. In the handler, call addCustomFilter with a FetchXML <filter> element, for example to show only contacts whose parent account matches the account on the form. Each filter is ANDed with the lookup's view. Remove and re-add the handler when the driving field changes. For a simple parent-child match, the form designer's Filter by related rows setting does it without code.",
  sections: [
    section(
      "nocode",
      "Try the no-code option first",
      p("In the form designer, select the lookup and turn on **Filter by related rows**. If the relationship you need exists, for example contact to account, that's all you need. Use script when the filter depends on a choice, a date, or something without a relationship.")
    ),
    section(
      "code",
      "The script",
      code(`let presearch;

function onLoad(executionContext) {
    const formContext = executionContext.getFormContext();
    presearch = () => filterContacts(formContext);
    formContext.getControl("cr123_contact").addPreSearch(presearch);
}

function filterContacts(formContext) {
    const account = formContext.getAttribute("cr123_account").getValue();
    if (!account) return;
    const id = account[0].id.replace(/[{}]/g, "");
    const filter = \`<filter type="and">
        <condition attribute="parentcustomerid" operator="eq" value="\${id}" />
        <condition attribute="statecode" operator="eq" value="0" />
    </filter>\`;
    formContext.getControl("cr123_contact").addCustomFilter(filter, "contact");
}`, "OnLoad: filter contacts by the selected account"),
      ul(
        "The handler runs every time the user opens the lookup, so the filter always uses the current account.",
        "The second argument to addCustomFilter is the table the filter applies to, which matters for lookups that allow several tables.",
        "Clear the contact in the account's OnChange so a stale contact doesn't stay selected."
      )
    ),
    section(
      "gotchas",
      "Gotchas",
      ul(
        "addCustomFilter only works inside a PreSearch handler.",
        "Use a FetchXML `<filter>`, not a whole query.",
        "Strip the braces from GUIDs.",
        "Users can still type a value in other places such as Quick Create or imports, so back the rule with a business rule or plug-in if it matters."
      )
    )
  ],
  faqs: [
    { question: "How do I remove the filter?", answer: "Call removePreSearch with the same function reference you passed to addPreSearch. That's why the example keeps it in a variable." },
    { question: "Can I filter on a related table's column?", answer: "Not with addCustomFilter's filter alone. Use a lookup view that includes the link, or filter by an ID you look up first with Xrm.WebApi." },
    { question: "Does this filter the Advanced lookup dialog too?", answer: "The custom filter applies to the lookup's search results. Test advanced lookup in your app version and keep server-side rules for anything critical." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [basicsLink, { href: "/guides/dataverse-fetchxml-queries", label: "FetchXML queries" }, cheatSheetLink],
  sources: [
    clientApiDoc("reference/controls/addPreSearch", "addPreSearch"),
    clientApiDoc("reference/controls/addCustomFilter", "addCustomFilter")
  ]
};

export const clientApiNavigationGuide: Guide = {
  slug: "model-driven-client-api-dialogs-navigation",
  title: "Client API navigation: dialogs, side panes, opening forms and progress indicators",
  shortTitle: "Client API dialogs and navigation",
  description: "Use Xrm.Navigation and Xrm.Utility in model-driven apps to show alert and confirm dialogs, open a record or custom page in a modal or side dialog, open forms with default values, and show a progress indicator during long calls.",
  eyebrow,
  keywords: ["Xrm.Navigation.navigateTo", "openConfirmDialog", "openAlertDialog", "Xrm.Navigation.openForm", "showProgressIndicator", "model-driven open custom page dialog"],
  published,
  updated: published,
  quickAnswer: "Xrm.Navigation.openAlertDialog and openConfirmDialog return promises, so await the user's answer (result.confirmed). navigateTo opens a record, list or custom page, either full page (target 1) or as a dialog (target 2) centred or docked to the side with position 2. openForm opens a form with default values. Wrap slow calls in Xrm.Utility.showProgressIndicator and closeProgressIndicator. Never use window.alert or window.confirm.",
  sections: [
    section(
      "dialogs",
      "Alerts and confirmations",
      code(`const result = await Xrm.Navigation.openConfirmDialog({
    title: "Close request",
    text: "Close this request and notify the requester?"
});
if (result.confirmed) {
    // carry on
}`, "Confirm before acting")
    ),
    section(
      "navigate",
      "Open records and pages",
      code(`await Xrm.Navigation.navigateTo(
    { pageType: "entityrecord", entityName: "contact", entityId: contactId },
    { target: 2, position: 2, width: { value: 500, unit: "px" } }
);
formContext.getControl("Contacts").refresh();`, "Open a record in a side dialog, then refresh the subgrid"),
      table(
        ["pageType", "Opens"],
        ["entityrecord", "A form, new or existing"],
        ["entitylist", "A view of a table"],
        ["custom", "A custom page, with name set to its logical name"],
        ["webresource", "An HTML web resource"]
      ),
      p("Target 1 replaces the current page; target 2 opens a dialog. Position 1 centres it; position 2 docks it to the side. The promise resolves when the dialog closes.")
    ),
    section(
      "openform",
      "New record with defaults",
      code(`Xrm.Navigation.openForm(
    { entityName: "task", useQuickCreateForm: true },
    {
        subject: "Follow up",
        regardingobjectid: accountId,
        regardingobjectidname: accountName,
        regardingobjectidtype: "account"
    }
);`, "Quick create a task regarding the current account")
    ),
    section(
      "progress",
      "Progress indicator",
      code(`Xrm.Utility.showProgressIndicator("Checking stock...");
try {
    await checkStock();
} finally {
    Xrm.Utility.closeProgressIndicator();
}`),
      note("Always close the indicator in finally, or an error leaves the user stuck behind it.")
    )
  ],
  faqs: [
    { question: "How do I open a custom page from a command button?", answer: "Call navigateTo with pageType custom and the page's logical name, and pass a recordId if the page needs context. The custom pages guide has an example." },
    { question: "Can I pass data back from a dialog?", answer: "navigateTo's promise resolves when the dialog closes. For custom pages, write the result to Dataverse or a variable the form reads after the promise resolves." },
    { question: "Why not window.confirm?", answer: "It isn't supported in model-driven apps and is blocked in some clients. Use openConfirmDialog." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [{ href: "/guides/model-driven-custom-pages", label: "Custom pages" }, { href: "/guides/model-driven-command-bar-power-fx", label: "Command bar with Power Fx" }, cheatSheetLink],
  sources: [
    clientApiDoc("reference/xrm-navigation/navigateTo", "navigateTo"),
    clientApiDoc("reference/xrm-navigation/openConfirmDialog", "openConfirmDialog"),
    clientApiDoc("reference/xrm-navigation/openForm", "openForm"),
    clientApiDoc("reference/xrm-utility/showProgressIndicator", "showProgressIndicator")
  ]
};

export const clientApiTabsFormsGuide: Guide = {
  slug: "model-driven-client-api-tabs-sections-forms",
  title: "Client API tabs, sections and forms: show the right layout for the record",
  shortTitle: "Client API tabs, sections and forms",
  description: "Show, hide, collapse and focus tabs and sections in model-driven form scripts, react when a user switches tabs, check the form type and switch to a different form with formSelector.",
  eyebrow,
  keywords: ["formContext.ui.tabs", "setVisible section model-driven", "TabStateChange", "formSelector navigate", "getFormType", "model-driven switch form JavaScript"],
  published,
  updated: published,
  quickAnswer: "Get a tab with formContext.ui.tabs.get('tabname') and a section with tab.sections.get('sectionname'), then call setVisible or, for tabs, setDisplayState('expanded' | 'collapsed') and setFocus(). Use formContext.ui.getFormType() to tell create (1) from update (2). To move the user to a different form, find it in formContext.ui.formSelector.items and call navigate(). Use the tab's TabStateChange event to load heavy content only when the tab opens.",
  sections: [
    section(
      "tabs",
      "Tabs and sections",
      code(`const tab = formContext.ui.tabs.get("tab_finance");
tab.setVisible(isFinanceUser);
tab.sections.get("sec_credit").setVisible(isFinanceUser);

if (formContext.ui.getFormType() === 1) { // Create
    formContext.ui.tabs.get("tab_history").setVisible(false);
}`),
      p("Use the tab and section **names** from the form designer, not their labels. Hiding a section also hides every control in it, which is easier than hiding fields one by one.")
    ),
    section(
      "lazy",
      "Load content when a tab opens",
      p("Add a handler to the tab's **TabStateChange** event. Check `tab.getDisplayState() === 'expanded'` and only then refresh subgrids or call the Web API. Forms with many subgrids open faster this way.")
    ),
    section(
      "forms",
      "Switch forms",
      code(`const target = formContext.ui.formSelector.items.get().find(f => f.getLabel() === "Partner request");
const current = formContext.ui.formSelector.getCurrentItem();
if (target && current.getId() !== target.getId()) {
    target.navigate();
}`, "Move partner requests to their own form"),
      note("Users see the form switch, and unsaved changes prompt a save. Run this early in OnLoad, and prefer security roles on forms when the choice depends only on who the user is.")
    )
  ],
  faqs: [
    { question: "What are the form type values?", answer: "0 undefined, 1 create, 2 update, 3 read only, 4 disabled, 6 bulk edit." },
    { question: "Can I hide the tab a user is on?", answer: "Avoid it. Move focus to another tab with setFocus first, or the user loses their place." },
    { question: "Should I use script or form security roles?", answer: "If the layout depends only on the user's role, assign forms to security roles. Use script when it depends on the record's data." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [basicsLink, { href: "/guides/model-driven-main-forms-tabs-sections", label: "Main forms, tabs and sections" }, cheatSheetLink],
  sources: [
    clientApiDoc("reference/formcontext-ui-tabs", "formContext.ui.tabs"),
    clientApiDoc("reference/formContext-ui-formSelector", "formContext.ui.formSelector"),
    clientApiDoc("reference/formContext-ui/getFormType", "getFormType")
  ]
};

export const clientApiGridsGuide: Guide = {
  slug: "model-driven-client-api-subgrids",
  title: "Client API subgrids: refresh, read selected rows and react to changes",
  shortTitle: "Client API subgrids",
  description: "Script subgrids on model-driven forms: refresh after a change, count rows, read the selected rows, run code when a subgrid loads, and use editable grid events for row-level validation.",
  eyebrow,
  keywords: ["subgrid refresh JavaScript", "getGrid getSelectedRows", "subgrid addOnLoad", "editable grid OnRecordSelect", "model-driven subgrid count"],
  published,
  updated: published,
  quickAnswer: "Get the subgrid by its control name with getControl() on the form context. Call refresh() after you create or change related rows. On getGrid(), the total record count gives the number of rows and getSelectedRows() returns the rows a user ticked, each with its record ID. Use addOnLoad to run code every time the subgrid loads, for example to recalculate a total. Editable grids add OnRecordSelect, OnChange and OnSave events per row.",
  sections: [
    section(
      "basics",
      "Common calls",
      code(`const grid = formContext.getControl("Contacts");
grid.refresh();

grid.addOnLoad(() => {
    const count = grid.getGrid().getTotalRecordCount();
    formContext.getAttribute("cr123_contactcount").setValue(count);
});

const selectedIds = grid.getGrid().getSelectedRows().get()
    .map(row => row.getData().getEntity().getId());`)
    ),
    section(
      "editable",
      "Editable grid events",
      table(
        ["Event", "Fires when", "Typical use"],
        ["OnRecordSelect", "A row is selected", "Lock cells depending on the row's status"],
        ["OnChange", "A cell value changes", "Recalculate or validate that row"],
        ["OnSave", "A row is saved", "Final row-level check"]
      ),
      p("In these handlers, `executionContext.getFormContext()` returns the row, and the row's entity `attributes` collection gives you its cells.")
    ),
    section(
      "tips",
      "Tips",
      ul(
        "getTotalRecordCount counts the rows that match the view's filter, not only the rows on the current page.",
        "addOnLoad fires on every refresh, so avoid calling refresh() inside it.",
        "Subgrids on collapsed tabs may not load until the tab opens.",
        "For rows the user hasn't selected, query with Xrm.WebApi instead of reading the grid."
      )
    )
  ],
  faqs: [
    { question: "Why is getControl returning null for my subgrid?", answer: "Use the subgrid's control name from the form designer, not its label, and make sure the form has finished loading." },
    { question: "Can I filter a subgrid with JavaScript?", answer: "The supported way is to choose or create a view for the subgrid. Changing a subgrid's FetchXML from script isn't a supported API." },
    { question: "How do I refresh a subgrid after a flow updates rows?", answer: "Call refresh() after the action that starts the flow completes, or poll briefly. The grid doesn't know a flow changed data." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [basicsLink, { href: "/guides/model-driven-quick-create-quick-view-subgrid", label: "Quick create, quick view and subgrids" }, cheatSheetLink],
  sources: [
    clientApiDoc("reference/grids/gridcontrol/refresh", "GridControl refresh"),
    clientApiDoc("reference/grids/grid/getSelectedRows", "getSelectedRows"),
    clientApiDoc("reference/events/grid-onrecordselect", "Grid OnRecordSelect event")
  ]
};

export const clientApiContextGuide: Guide = {
  slug: "model-driven-client-api-user-context-roles",
  title: "Client API user and app context: roles, user settings and the current app",
  shortTitle: "Client API user and context",
  description: "Read who the user is and where the script runs in a model-driven app: user ID, name, language and security roles from Xrm.Utility.getGlobalContext, the environment URL, and the current app, and why role checks in script aren't security.",
  eyebrow,
  keywords: ["getGlobalContext userSettings", "userSettings.roles", "check security role JavaScript model-driven", "getClientUrl", "getCurrentAppProperties", "Xrm.Utility.getGlobalContext"],
  published,
  updated: published,
  quickAnswer: "The global context's userSettings gives userId, userName, languageId and roles, a collection of the security roles and teams the user is associated with, each with id and name; securityRoles, which only returned IDs, is deprecated. getClientUrl() on the global context returns the environment URL, and the current app properties give the app's details. Use role checks only to tailor the form. Real access control belongs in security roles, because users can run script themselves.",
  sections: [
    section(
      "user",
      "Who is the user?",
      code(`const settings = Xrm.Utility.getGlobalContext().userSettings;
const isApprover = settings.roles.get().some(r => r.name === "Request Approver");

formContext.getControl("cr123_approvalnotes").setVisible(isApprover);`, "Show a field to one role"),
      table(
        ["Property", "Returns"],
        ["userId", "The user's GUID, with braces"],
        ["userName", "Display name"],
        ["languageId", "LCID, for example 1033"],
        ["roles", "Collection of { id, name } for the user's roles"],
        ["dateFormattingInfo", "The user's date format"]
      ),
      note("Test role checks with a user who gets the role through a team as well as one assigned it directly, so the script behaves the same for both.")
    ),
    section(
      "app",
      "Where am I?",
      p("These methods are on the object returned by `Xrm.Utility.getGlobalContext()`."),
      ul(
        "`getClientUrl()`: the environment's base URL, for building Web API or record links.",
        "`getCurrentAppProperties()`: a promise for the current app's name, ID and unique name.",
        "`getCurrentAppUrl()`: the URL including the app ID."
      ),
      p("Use the app's unique name to run different logic when the same form is used in two apps.")
    ),
    section(
      "security",
      "Script isn't security",
      p("Hiding a tab from non-approvers is a convenience. Anyone can open the browser console, the Web API or Excel export. Protect data with [security roles](/guides/dataverse-security-roles-privileges-access-levels) and [column security](/patterns/dataverse-column-security-profiles), and use script only to tidy the experience.")
    )
  ],
  faqs: [
    { question: "Why does my role check use the role name?", answer: "Role IDs differ between environments, because each environment gets its own copy of a role. Names are stable if your solution keeps them." },
    { question: "Is Xrm.Page still supported?", answer: "Xrm.Page is deprecated. Use the formContext from the execution context in form scripts and Xrm.Utility.getGlobalContext for global information." },
    { question: "How do I get the user's time zone?", answer: "userSettings exposes time zone information through getTimeZoneOffsetMinutes(). For display, Dataverse handles user-local times on date fields automatically." }
  ],
  relatedTools: [],
  relatedPatterns: ["check-dataverse-security-role-in-canvas-app"],
  relatedLinks: [basicsLink, { href: "/guides/dataverse-security-roles-privileges-access-levels", label: "Security roles and access levels" }, cheatSheetLink],
  sources: [
    clientApiDoc("reference/xrm-utility/getGlobalContext", "getGlobalContext"),
    clientApiDoc("reference/xrm-utility/getGlobalContext/userSettings", "userSettings")
  ]
};

export const clientApiGuides: Guide[] = [
  clientApiColumnsGuide,
  clientApiOnSaveGuide,
  clientApiLookupFilterGuide,
  clientApiNavigationGuide,
  clientApiTabsFormsGuide,
  clientApiGridsGuide,
  clientApiContextGuide
];
