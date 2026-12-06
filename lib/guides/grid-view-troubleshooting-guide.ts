import { code, learnDoc, note, ol, p, section, table, ul, type Guide } from "./types";

// Checked on 2026-12-06 against Microsoft's support articles "Troubleshooting grid issues in Power Apps" and its eleven
// linked articles (sorting, column filters, editing, incorrect content, not all records, lookup filter suggestions,
// modern advanced find, nested grid, Quick Find, columns without data, record count), "Troubleshoot view issues in
// model-driven apps", and "Use Live monitor to troubleshoot model-driven app behavior".

const published = "2026-12-06";
const kb = (page: string, label: string) => learnDoc(`troubleshoot/power-platform/power-apps/create-and-use-apps/${page}`, label);

export const gridViewTroubleshootingGuide: Guide = {
  slug: "model-driven-grid-view-troubleshooting",
  title: "Model-driven grid or view not working? Missing records, sorting, filters and Quick Find",
  shortTitle: "Fix model-driven grids and views",
  description: "A checklist for model-driven app grids and views that misbehave: records missing or a count that doesn't match, sorting or column filters that don't work, cells you can't edit, Quick Find returning the wrong rows, empty columns, and views missing from the view selector.",
  eyebrow: "Power Apps how-to",
  keywords: ["model-driven grid not showing all records", "model-driven view not showing", "grid sorting not working Power Apps", "column filter not working model-driven", "Quick Find wrong results", "record count doesn't match grid", "view missing from view selector", "subgrid not showing records"],
  published,
  updated: published,
  quickAnswer: "Start by ruling out custom scripts, then open the app in Live monitor and look at the grid's event: it shows the FetchXML query the grid ran, how many records came back, and the grid's settings. Most problems are a filter you didn't expect (in the view, Quick Find, the jump bar or a relationship), a view that isn't in the app, a page size or subgrid row limit, a column type Dataverse can't sort, filter or edit, or duplicate rows in the query.",
  sections: [
    section(
      "before",
      "Before you start",
      ol(
        "**Rule out custom scripts.** Microsoft recommends this first, even if the scripts used to work. The `DisableFormHandlers` and related URL flags switch them off for your session only; [this page shows how](/errors/web-resource-method-does-not-exist-model-driven).",
        "**Try the standard version.** If the problem involves a custom table, view or relationship, see whether it happens with an out-of-the-box one.",
        "**Turn off business rules** that touch the table, to see whether one is involved.",
        "**Avoid third-party tools** while you reproduce it."
      ),
      p("Then open **Live monitor**: in Power Apps, open **Solutions**, open the solution with the app, select the app, and select **Live monitor**. Select **Play model-driven app**, go to the grid, and look at its events. Microsoft's articles refer to the grid's **GridChecker** event and to properties such as `recordsCount`, `viewFetchXML` and `viewFields`.")
    ),
    section(
      "symptoms",
      "Find your symptom",
      table(
        ["What you see", "Most likely cause", "Jump to"],
        ["Fewer records than expected, or the wrong records", "An extra filter, a view setting or a relationship", "Missing or wrong records"],
        ["The count at the bottom is higher than the rows shown", "Duplicate rows in the query", "Count doesn't match"],
        ["Can't sort, or the order looks wrong", "Sorting is off, the column type can't be sorted, or multi-column sort", "Sorting"],
        ["Can't filter a column, or a filter returns the wrong rows", "Filtering is off, the column type can't be filtered, or other filters apply", "Column filters"],
        ["Lookup column filter shows No Records Found", "The related rows have no primary name, or the lookup view lacks it", "Column filters"],
        ["Editable grid won't let you edit", "Editing isn't on, the record is read-only, or the column can't be edited", "Editing"],
        ["Quick Find returns the wrong rows", "It searches different columns than you think", "Quick Find"],
        ["A column is empty", "Permissions, or the query doesn't fetch that column", "Empty columns"],
        ["A view is missing from the view selector", "The view isn't added to the app", "Views"]
      )
    ),
    section(
      "missing",
      "Missing or wrong records",
      ul(
        "**Check what the grid received.** In Live monitor, compare `recordsCount` with what you see. If they match, the data is right and the view is the problem: check the view's columns and filters, and for a subgrid, whether it's set to show only related records.",
        "**Look for filters you didn't add.** Inspect the FetchXML query. Besides the view's own filters, rows can be filtered by a Quick Find search, the jump bar (the A to Z bar at the bottom), the relationship to the parent record, a table-specific filter such as a queue, and grid column filters.",
        "**Check the page size.** A grid shows one page at a time. On a form, a subgrid's **Maximum number of rows** setting also limits how many rows it shows.",
        "**Nested grid is empty?** Its **Child Items Parent Id** must be a standard lookup column on the parent grid's table that points to the nested grid's table. Live monitor's `childRecordsCount` tells you whether any child rows came back. If it's 0, check the relationship and the nested grid's view filters."
      )
    ),
    section(
      "count",
      "The count doesn't match the rows shown",
      p("If the count at the bottom of the grid is higher than the rows you can see, and Live monitor's `recordsCount` matches the count, the query is returning duplicate rows, usually by joining to related rows of the same table. Microsoft's fix is to add `distinct=\"true\"` to the query, or change the view so it doesn't pull duplicates."),
      code(`<fetch distinct="true">
  <entity name="account">
    ...
  </entity>
</fetch>`, "FetchXML")
    ),
    section(
      "sorting",
      "Sorting",
      ul(
        "**No column can be sorted:** sorting is switched off on the grid control. Check that its **enableSorting** property is true.",
        "**Wrong order when the grid opens:** the default order comes from the view's **Sort by** setting. Fix it in the view, then save and publish.",
        "**One column can't be sorted:** Dataverse doesn't support sorting on that column type. Live monitor shows `disableSorting` as true.",
        "**The order looks wrong:** sorting follows the column type, not the content, so numbers stored in a text column sort alphabetically. Sort icons on more than one column mean a multi-column sort (made with Shift). Sort a single column again, or refresh, to clear it."
      )
    ),
    section(
      "filters",
      "Column filters",
      ul(
        "**No column can be filtered:** check the grid control's **Enable Filtering** property is on.",
        "**One column can't be filtered:** Dataverse doesn't support filtering on some column types.",
        "**The filter returns the wrong rows:** other filters are applied too. Inspect the FetchXML in Live monitor and look for view, Quick Find, jump bar and relationship filters.",
        "**A lookup column's filter shows No Records Found:** either the related rows don't have their primary name column filled in, or the related table's **Lookup View** doesn't include the primary name column. Add it to the lookup view."
      ),
      p("In modern advanced find, filters on activities and queues can come back after you delete them, because they're page filters. Conditions using `in`, or standard operators on Date columns, may not show correctly there: Microsoft suggests several `eq` conditions joined with Or, and date-specific operators.")
    ),
    section(
      "editing",
      "Editing in the grid",
      ul(
        "**Nothing can be edited:** check the grid's editable setting is on, and that the configuration is saved and published. A form can also make a subgrid read-only, for example when the record is deactivated.",
        "**Some cells can't be edited:** the column's `IsEditable` is false in Live monitor. The column type may not be editable (calculated columns aren't), the user may lack permission, or a script makes it read-only."
      )
    ),
    section(
      "quick-find",
      "Quick Find returns the wrong rows",
      p("In Live monitor, find the FetchXML Quick Find produced. Its search conditions are marked `isquickfindfields`. Which columns it searches depends on an environment setting, **Use quick find view of an entity for searching on grids and sub-grids**:"),
      ul(
        "**Off:** it searches all searchable columns.",
        "**On:** it searches the columns in the table's **Quick Find** view, and any filter on that view applies as well. Add or remove find columns in that view."
      )
    ),
    section(
      "empty",
      "A column is empty",
      ol(
        "Open the same page as a user with full admin rights. If the data appears, it's a permission or column security issue for the original user.",
        "Otherwise, in Live monitor check that every column in `viewFields` is also in the `viewFetchXML` query and isn't marked hidden. Custom code that changes the query is a common cause.",
        "Microsoft also says a view can be corrupt: save and publish it again."
      )
    ),
    section(
      "views",
      "Views missing or wrong",
      table(
        ["Problem", "Fix"],
        ["A public view isn't in the view selector", "Add the view to the app in the app designer"],
        ["View selector is blank after See all records on a dashboard", "The dashboard's view isn't in the app. Add it"],
        ["Personal views don't show", "A subgrid on the table's form uses Show All Views. Change it to Off or Show Selected Views"],
        ["Shared personal views are missing for some users", "Give them Direct User (Basic) access to the Saved View table. Access through an owner team set to Team privileges only isn't enough"],
        ["A column isn't in the column editor's Add columns list", "The column's IsValidForGrid is false, so it can't be shown in a grid"],
        ["Save changes to current view is missing", "By design for system views, and it moves to the view selector when modern advanced find is on"],
        ["The view selector looks broken", "A third-party CSS library such as Bootstrap on the form is restyling it"]
      ),
      note("Changes to views and grid settings only reach users after you save and publish. Check that first.")
    )
  ],
  faqs: [
    { question: "Why does my model-driven grid not show all records?", answer: "Usually an extra filter (from the view, Quick Find, the jump bar or a relationship), the page size, or a subgrid's Maximum number of rows setting. Live monitor shows the query and how many records came back." },
    { question: "Why is the record count higher than the rows shown?", answer: "The query returns duplicate rows. Microsoft suggests adding distinct=\"true\" to the FetchXML or changing the view so it doesn't join duplicate related rows." },
    { question: "Why can't I sort or filter a column?", answer: "Either sorting or filtering is switched off on the grid control, or Dataverse doesn't support it for that column type." },
    { question: "Why is my view missing from the view selector?", answer: "Public views must be added to the app in the app designer. Personal views can be hidden when a subgrid on the form uses Show All Views." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/model-driven-views-charts-dashboards", label: "Views, charts and dashboards" },
    { href: "/guides/dataverse-fetchxml-queries", label: "FetchXML queries" },
    { href: "/errors/web-resource-method-does-not-exist-model-driven", label: "Web resource method does not exist" }
  ],
  sources: [
    kb("grid-issues", "Troubleshooting grid issues in Power Apps"),
    kb("cannot-use-sorting-or-sorting-not-work-correctly", "Can't use sorting or sorting doesn't work correctly"),
    kb("cannot-use-column-filters-on-grid-subgrid-or-filtering-not-work-correctly", "Can't use column filters on a grid or subgrid"),
    kb("overall-record-count-not-match-displayed-content", "The overall record count doesn't match the displayed content"),
    kb("quick-find-not-produce-correct-results", "Quick Find doesn't return correct results"),
    kb("troubleshoot-model-driven-app-view-issues", "Troubleshoot view issues in model-driven apps"),
    learnDoc("power-apps/maker/model-driven-apps/monitor-form-checker", "Use Live monitor to troubleshoot model-driven app behavior")
  ]
};
