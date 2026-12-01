import { code, learnDoc, note, ol, p, section, table, ul, type Guide } from "./types";

// Checked on 2026-12-01 against the Dataverse connection article for canvas apps (delegable Search for text columns,
// calling Dataverse actions with the Environment object), "Working with dynamic values", the Dataverse search
// overview and query API (search, entities, options, top up to 100 with a default of 50, the 100 character limit,
// the response's Value, Id, EntityName, Attributes and Score), "Configure Dataverse search for your environment"
// (on by default for production, Quick Find view columns, Track changes and Appear in search results) and the
// Power Automate "Use Dataverse search to retrieve rows" article (Search rows, index delay).

const published = "2026-12-01";

const entitiesJson = `"[{""name"":""account"",""selectColumns"":[""name"",""address1_city""],""searchColumns"":[""name"",""address1_city""]},{""name"":""contact"",""selectColumns"":[""fullname"",""emailaddress1""],""searchColumns"":[""fullname"",""emailaddress1""]}]"`;

export const dataverseSearchGuide: Guide = {
  slug: "power-apps-dataverse-search-canvas-app",
  title: "Dataverse search in canvas apps: Search() or the relevance search index",
  shortTitle: "Dataverse search in canvas apps",
  description: "Two ways to search Dataverse from a canvas app: the delegable Search and StartsWith functions on one table, and Dataverse search, the ranked index across tables that you call with the Environment object. When to use each, how to set up the index, and a working search screen.",
  eyebrow: "Power Apps how-to",
  keywords: [
    "Dataverse search canvas app",
    "Power Apps Dataverse relevance search",
    "Environment.searchquery Power Apps",
    "Power Apps search multiple Dataverse tables",
    "Power Apps Search function Dataverse delegation",
    "Dataverse search rows Power Automate",
    "Dataverse search Quick Find view columns"
  ],
  published,
  updated: published,
  quickAnswer: "For one table, use Search() or Filter with StartsWith in a gallery. Both are delegated to Dataverse for text columns, and the results are always up to date. When users need one search box across several tables, results ranked by relevance, or forgiveness for typos, use Dataverse search: add the Environment data source and call Environment.searchquery, then read the results with ParseJSON. Dataverse search only covers tables and columns that are indexed, and new rows can take a while to appear.",
  sections: [
    section(
      "choose",
      "Which kind of search to use",
      table(
        ["", "Search() or StartsWith on a table", "Dataverse search"],
        ["Tables", "One per formula", "Several in one query"],
        ["Matching", "Text contains or starts with the term", "Words, ranked by relevance, with wildcards and optional fuzzy matching"],
        ["Columns searched", "The ones you name in the formula", "The Find columns in each table's Quick Find view"],
        ["Fresh data", "Immediately", "After the index catches up"],
        ["Set-up", "None", "Turned on for the environment, and tables enabled"],
        ["Result", "Rows of the table, ready for a gallery", "JSON with IDs, table names, chosen columns and a score"]
      ),
      p("Most apps should start with `Search()` or `StartsWith`. Reach for Dataverse search when a single search box has to find customers, contacts and cases together, or when people search with partial words and typos and expect the best match first.")
    ),
    section(
      "function",
      "Search() and StartsWith on one table",
      p("Dataverse can run `Search` and `StartsWith` itself for text columns, so a gallery can search a table of any size without a delegation warning. Search doesn't work on number, choice or date columns."),
      code(`// Gallery Items: contains-style search across two text columns
Search(Accounts, txtSearch.Text, name, address1_city)

// Starts-with search combined with other filters
Filter(
    Accounts,
    StartsWith('Account Name', txtSearch.Text),
    Status = 'Status (Accounts)'.Active
)`, "Power Apps"),
      p("Turn on **DelayOutput** on the search box, so the gallery doesn't query on every keystroke. The [Dataverse filter and search pattern](/patterns/dataverse-delegation-filter-search-large-tables) has a full gallery formula with choice, lookup and date filters, and the [delegation guide](/guides/power-apps-delegation-dataverse) explains which functions Dataverse runs itself.")
    ),
    section(
      "setup",
      "Set up Dataverse search",
      ol(
        "**Check it is on.** Dataverse search is on by default in production environments. In other environments an administrator turns it on in the Power Platform admin center, under the environment's Settings, Product, Features.",
        "**Enable each table.** In the table's properties, under Advanced options, turn on **Track changes** and **Appear in search results**.",
        "**Choose the columns.** The table's **Quick Find view** decides what is indexed. Its Find columns are the ones searched. Text, lookup and choice columns can be searched. Its filter conditions are applied to the results too.",
        "**Wait for the index.** Newly enabled tables and newly added rows aren't searchable straight away. Microsoft says it can take a few hours for new rows to appear in results."
      ),
      note("Turning Dataverse search off deletes the index within 12 hours, and turning it back on starts a full rebuild, which can take an hour or more, or days for large organisations.")
    ),
    section(
      "call",
      "Call Dataverse search from a canvas app",
      p("Canvas apps can call Dataverse actions directly through the **Environment** object. Select **Add data**, search for **Environment**, and add it. The search action is `Environment.searchquery`. It takes a record of parameters and returns its results as JSON text in a field named `response`, which you read with `ParseJSON`."),
      table(
        ["Parameter", "What it does"],
        ["search", "The search text. Required, from 1 to 100 characters"],
        ["entities", "Which tables to search, and for each, which columns to return and search, as JSON text"],
        ["top", "How many results. The default is 50 and the maximum is 100"],
        ["skip", "How many results to skip, for paging"],
        ["filter", "An OData-style filter applied to all results, such as statecode eq 0"],
        ["options", "Settings such as the Lucene query type, as JSON text"]
      ),
      code(`// Search button OnSelect
If(
    !IsBlank(Trim(txtSearch.Text)),
    Set(
        varSearch,
        ParseJSON(
            Environment.searchquery(
                {
                    search: Left(txtSearch.Text, 100),
                    top: 25,
                    entities: ${entitiesJson}
                }
            ).response
        )
    );
    ClearCollect(
        colResults,
        ForAll(
            Table(varSearch.Value),
            {
                Id: GUID(ThisRecord.Value.Id),
                TableName: Text(ThisRecord.Value.EntityName),
                Title: Coalesce(
                    Text(ThisRecord.Value.Attributes.name),
                    Text(ThisRecord.Value.Attributes.fullname)
                ),
                Score: Value(ThisRecord.Value.Score)
            }
        )
    )
)`, "Power Apps"),
      p("The entities text is the hard part to type. Inside a Power Fx string, each double quote is written twice. Column names are logical names such as `fullname`, not display names, and each column you return must be in the table's index."),
      p("Results come back best match first. Each one has an `Id`, the table's logical name in `EntityName`, the columns you asked for in `Attributes`, and a relevance `Score`. Show `colResults` in a gallery, with `TableName` as a subtitle so users know whether a result is an account or a contact.")
    ),
    section(
      "open",
      "Open the record the user picks",
      p("The search returns IDs, not rows of your tables. To open a result, look the row up in its table:"),
      code(`// Gallery OnSelect
Switch(
    ThisItem.TableName,
    "account", Navigate(scrAccount, ScreenTransition.None, { selAccount: LookUp(Accounts, Account = ThisItem.Id) }),
    "contact", Navigate(scrContact, ScreenTransition.None, { selContact: LookUp(Contacts, Contact = ThisItem.Id) })
)`, "Power Apps")
    ),
    section(
      "syntax",
      "Search syntax users can type",
      table(
        ["Typed", "Finds"],
        ["`contoso`", "Records with the word contoso"],
        ["`cont*`", "Words starting with cont"],
        ["`\"blue bike\"`", "The exact phrase"],
        ["`bike +blue`", "Both words"],
        ["`bike -red`", "bike, and not red"]
      ),
      p("For fuzzy matching, which finds words misspelled by up to two characters, switch to the Lucene syntax with the options parameter and add `~` to the term:"),
      code(`options: "{'querytype': 'lucene'}",
search: txtSearch.Text & "~"`, "Extra parameters"),
      p("Characters such as `+ - & | ! ( ) { } [ ] ^ \" ~ * ? : \\ /` have a meaning in search. To search for them literally, put a backslash before each one.")
    ),
    section(
      "flow",
      "Dataverse search in Power Automate",
      p("Flows use the Dataverse connector's **Search rows** action, which runs the same index. Set **Search term**, and optionally **Table filter**, **Row filter**, **Sort by** and **Search type** (simple or full, where full is Lucene). Each result has a row table name, a row object ID and a search score. Use **Get a row by ID** with the table and ID to read the whole row.")
    ),
    section(
      "traps",
      "Things that catch people out",
      ul(
        "**A record you just created isn't found.** The index updates after the save, not during it. Use `Search()` on the table when users need to find what they just entered.",
        "**A column isn't searched.** Add it to the Find columns of the table's Quick Find view, then wait for the index.",
        "**An attribute is blank in the results.** Ask for it in `selectColumns` for that table, using its logical name.",
        "**Empty search box.** The search text must be at least one character, so check for blank before calling.",
        "**No results at all.** Check Dataverse search is on in the environment and the table has Appear in search results turned on."
      )
    )
  ],
  faqs: [
    { question: "Is the Search function delegable to Dataverse?", answer: "Yes, for text columns. Search on number, choice and date columns isn't delegable." },
    { question: "How do I search several Dataverse tables from one search box in Power Apps?", answer: "Add the Environment data source and call Environment.searchquery with the tables listed in the entities parameter, then read the results with ParseJSON." },
    { question: "Which columns does Dataverse search look in?", answer: "The Find columns of each table's Quick Find view. Add a column there to make it searchable." },
    { question: "How many results can Dataverse search return?", answer: "Up to 50 by default and at most 100 per request. Use skip to page through more." },
    { question: "Why doesn't a new record show in Dataverse search?", answer: "The search index updates after the record is saved. Microsoft says it can take a few hours for newly added rows to appear." }
  ],
  relatedTools: ["power-apps-delegation-checker", "gallery-search-filter-builder"],
  relatedPatterns: ["dataverse-delegation-filter-search-large-tables", "power-apps-search-with-multiple-fields"],
  relatedLinks: [
    { href: "/guides/power-fx-lookup-vs-filter-vs-search", label: "LookUp vs Filter vs Search" },
    { href: "/guides/power-apps-searchable-filterable-gallery-sharepoint", label: "Build a searchable gallery" }
  ],
  sources: [
    learnDoc("power-apps/maker/canvas-apps/connections/connection-common-data-service", "Connect to Dataverse from a canvas app"),
    learnDoc("power-apps/maker/canvas-apps/untyped-and-dynamic-objects", "Working with dynamic values"),
    learnDoc("power-apps/developer/data-platform/search/query", "Search Dataverse records with the query API"),
    learnDoc("power-platform/admin/configure-relevance-search-organization", "Configure Dataverse search for your environment"),
    learnDoc("power-automate/dataverse/search", "Use Dataverse search to retrieve rows")
  ]
};
