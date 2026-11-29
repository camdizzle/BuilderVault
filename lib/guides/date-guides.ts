import { code, learnDoc, note, p, powerFxDoc, section, table, tool, ul, type Guide } from "./types";

// Checked against Microsoft's "Data types" (Date, Time, and DateTime), DateValue, DateAdd and
// TimeZoneOffset, Now and Today, and the Dataverse date and time behavior pages on 2026-11-29.

const published = "2026-11-29";

export const datesGuide: Guide = {
  slug: "power-apps-dates-time-zones",
  title: "Dates in Power Apps: time zones, DateValue, date maths and filtering by date",
  shortTitle: "Dates and time zones in Power Apps",
  description: "How Power Apps holds dates and why they shift between time zones, how to turn text into a date safely, how to add and compare dates, how to filter SharePoint by date without a delegation warning, and how dates change when they reach a flow.",
  eyebrow: "Power Fx how-to",
  keywords: [
    "Power Apps date time zone",
    "Power Apps date one day off",
    "Power Apps DateValue",
    "Power Apps convert to UTC",
    "Power Apps TimeZoneOffset",
    "Power Apps filter by date SharePoint",
    "Power Apps today filter",
    "Dataverse date only time zone"
  ],
  published,
  updated: published,
  quickAnswer: "Power Apps holds every date and time in UTC and shows it in the time zone of the device. A value saved as midnight by someone in one time zone can therefore appear as the previous day to someone in another. Use a date-only, time zone independent column for dates without a time, such as birthdays. Convert text with DateValue and an ISO date such as 2026-11-29, add and compare with DateAdd and DateDiff, and filter on date ranges such as Created >= Today() rather than Year(Created) so SharePoint can do the filtering.",
  sections: [
    section(
      "how-held",
      "How Power Apps holds a date",
      p("A canvas app keeps every date and time as a moment in UTC. When it shows a value, or when someone picks one, it converts using the time zone of the browser or device. So the same stored moment looks different to people in different places:"),
      table(
        ["Stored", "Seen 7 hours west of UTC", "Seen 4 hours east of UTC"],
        ["Sunday 19 May, 4:00 AM UTC", "Saturday 18 May, 9:00 PM", "Sunday 19 May, 8:00 AM"]
      ),
      p("That example is Microsoft's own. It is right for a meeting time, which happens at one moment everywhere. It is wrong for a birthday or a due date, where everyone should see the same day. Those need a column that doesn't convert, which data sources call **time zone independent** or **date only**."),
      note("Model-driven apps use the time zone in the user's Dataverse settings, not the device's. If the two differ, the same person can see different times in a canvas app and a model-driven app.")
    ),
    section(
      "columns",
      "Pick the right kind of column",
      table(
        ["Data source", "For a moment in time", "For a date everyone sees the same"],
        ["Dataverse", "**Date and time** with **User local** behaviour", "**Date only** behaviour, or **Time zone independent**"],
        ["SharePoint", "**Date & Time** column", "**Date only** column, and check the site's regional time zone"]
      ),
      p("Microsoft warns against a Dataverse column with the **Date only** format but **User local** behaviour: users in different time zones can see different dates, because the time is still stored and converted."),
      p("If people in another office see a SharePoint date one day off, compare the site's time zone in **Site settings**, **Regional settings** with theirs. A date saved as midnight in one zone falls on the previous day further west.")
    ),
    section(
      "now-today",
      "Today, Now and the date picker",
      ul(
        "`Today()` is midnight at the start of today in the user's time zone. `Now()` is the current date and time.",
        "A date picker's `SelectedDate` is also midnight at the start of the chosen day.",
        "So `ThisItem.Created = Today()` is almost never true, because Created has a time. Compare a range instead: `ThisItem.Created >= Today() && ThisItem.Created < DateAdd(Today(), 1)`.",
        "`IsToday(ThisItem.Created)` tests the same thing in a label, but it can't be delegated in a filter."
      )
    ),
    section(
      "datevalue",
      "Turn text into a date",
      p("DateValue reads text as a date using the user's language unless you give one, so `10/1/2026` is 1 October in English (US) and 10 January in French. Use the ISO form when you control the text, or pass the language:"),
      code(`// Safe everywhere: year, month, day
DateValue("2026-11-29")

// Text you know is day first, whoever is using the app: read it as French
DateValue("29/11/2026", "fr")

// A date and time
DateTimeValue("2026-11-29 14:30")

// Build a date from numbers instead of text
Date(2026, 11, 29)`, "DateValue, DateTimeValue and Date"),
      p("A date in a JSON reply from ParseJSON converts directly when it is in ISO 8601 form, such as `DateValue(varJson.due)` where `varJson` holds the ParseJSON result. For other formats, wrap the value in `Text()` first.")
    ),
    section(
      "maths",
      "Add, subtract and compare",
      p("Microsoft recommends DateAdd and DateDiff over adding or subtracting dates directly, which can give odd results across time zones."),
      code(`// A week from today
DateAdd(Today(), 7, TimeUnit.Days)

// Whole days until the due date (negative when it is overdue)
DateDiff(Today(), ThisItem.DueDate, TimeUnit.Days)

// First and last day of this month
Date(Year(Today()), Month(Today()), 1)
DateAdd(Date(Year(Today()), Month(Today()) + 1, 1), -1, TimeUnit.Days)`, "DateAdd and DateDiff"),
      ul(
        "DateDiff counts boundaries crossed, not full periods. `DateDiff(Date(2026, 1, 31), Date(2026, 2, 1), TimeUnit.Months)` is 1, though only a day has passed.",
        "The units default to days, so `DateAdd(Today(), 7)` also works.",
        "`Date(2026, 13, 1)` rolls over to 1 January 2027, which is why `Month(Today()) + 1` works in December."
      )
    ),
    section(
      "utc",
      "Convert between local time and UTC",
      p("TimeZoneOffset gives the minutes between the user's local time and UTC. Add it to go to UTC, and subtract it to come back:"),
      code(`// Now in UTC
DateAdd(Now(), TimeZoneOffset(), TimeUnit.Minutes)

// A UTC value shown as the user's local time
DateAdd(varStartUtc, -TimeZoneOffset(varStartUtc), TimeUnit.Minutes)

// Text in ISO 8601 UTC form, for an API or a flow
Text(Now(), DateTimeFormat.UTC)`, "TimeZoneOffset"),
      p("Pass the date to TimeZoneOffset when it isn't today, so daylight saving time for that date is used. `UTCNow()` and `UTCToday()` exist in Power Fx, but only in some places such as Dataverse for Teams formula columns, so in a canvas app use the DateAdd form.")
    ),
    section(
      "filter",
      "Filter by date without a delegation warning",
      p("SharePoint and Dataverse can filter on comparisons with a date column. They can't run functions such as Year, Month or Text on the column, so those formulas only see the first rows."),
      table(
        ["Instead of", "Write"],
        ["`Year(Created) = 2026`", "`Created >= Date(2026, 1, 1) && Created < Date(2027, 1, 1)`"],
        ["`IsToday(Created)`", "`Created >= Today() && Created < DateAdd(Today(), 1)`"],
        ["`Text(DueDate, \"yyyy-mm\") = \"2026-11\"`", "`DueDate >= Date(2026, 11, 1) && DueDate < Date(2026, 12, 1)`"],
        ["`DateDiff(DueDate, Today()) > 0`", "`DueDate < Today()`"]
      ),
      p("Work out the date values outside the column first, as with `DateAdd(Today(), 1)`. A function on the right-hand side doesn't stop delegation, because it doesn't depend on the row."),
      tool("power-apps-delegation-checker", "Paste a date filter and pick your data source to see whether each part runs on the server.")
    ),
    section(
      "flows",
      "Dates in Power Automate",
      ul(
        "Flows work in UTC. `utcNow()` and the dates SharePoint returns are UTC, so a time put straight into an email is hours out for most people.",
        "Convert before you show it: `convertFromUtc(utcNow(), 'GMT Standard Time', 'dd MMM yyyy HH:mm')`.",
        "Format strings in flows are .NET style, where `MM` is the month and `mm` is minutes. In Power Fx's Text function `mm` is the month unless it follows an hour, so a format copied between the two can show minutes where you expected the month.",
        "Send dates from Power Apps to a flow as ISO text, such as `Text(dpDue.SelectedDate, \"yyyy-mm-dd\")`, so the flow doesn't have to guess the format."
      ),
      tool("date-format-tester", "Try a Power Automate date format string, or a Power Fx Text format, against a sample date before you use it.")
    ),
    section(
      "problems",
      "When dates go wrong",
      table(
        ["What you see", "Likely cause", "Fix"],
        ["A date shows as the day before for some people", "A date saved as midnight is converted for their time zone", "Use a date-only or time zone independent column. For SharePoint, check the site's regional time zone"],
        ["A time in a flow's email is hours out", "The flow shows a UTC value", "Use `convertFromUtc` with the reader's time zone"],
        ["DateValue gives a blank or the wrong month", "The text is in a different order from the user's language", "Use ISO text, or pass a language such as \"fr\" as the second argument"],
        ["A filter for today's items finds nothing", "The column has a time, so `= Today()` never matches", "Compare a range from `Today()` to `DateAdd(Today(), 1)`"],
        ["A delegation warning on a date filter", "A function such as Year or Text is applied to the column", "Compare the column with date values worked out first"]
      )
    )
  ],
  faqs: [
    {
      question: "Why does my date show one day off in Power Apps?",
      answer: "Power Apps holds dates in UTC and shows them in the viewer's time zone. A date saved as midnight in one zone is the previous evening further west. Use a date-only or time zone independent column for dates that should look the same everywhere."
    },
    {
      question: "How do I convert a date to UTC in Power Apps?",
      answer: "Add the time zone offset: DateAdd(Now(), TimeZoneOffset(), TimeUnit.Minutes). For an ISO 8601 UTC string, use Text(Now(), DateTimeFormat.UTC)."
    },
    {
      question: "How do I filter a SharePoint list for today's items in Power Apps?",
      answer: "Compare a range: Filter(Requests, Created >= Today() && Created < DateAdd(Today(), 1)). This is delegated to SharePoint. IsToday(Created) and Year(Created) are not."
    },
    {
      question: "Why does DateValue return the wrong date?",
      answer: "DateValue reads the text using the user's language, so 10/1/2026 is October in the US and January in France. Use 2026-10-01, or pass a language as the second argument, such as DateValue(\"1/10/2026\", \"fr\") for day-first text."
    }
  ],
  relatedTools: ["date-format-tester", "power-apps-delegation-checker"],
  relatedPatterns: ["delegation-safe-date-range-filter"],
  relatedLinks: [
    { href: "/guides/power-fx-text-function-format-dates-numbers-currency", label: "Format dates with the Text function" },
    { href: "/functions/dateadd-datediff", label: "DateAdd and DateDiff" },
    { href: "/guides/power-automate-filter-query-by-date", label: "Filter by date in Power Automate" }
  ],
  sources: [
    powerFxDoc("data-types", "Data types: Date, Time and DateTime"),
    powerFxDoc("reference/function-datevalue-timevalue", "DateValue, TimeValue and DateTimeValue functions"),
    powerFxDoc("reference/function-dateadd-datediff", "DateAdd, DateDiff and TimeZoneOffset functions"),
    powerFxDoc("reference/function-now-today-istoday", "Now, Today and IsToday functions"),
    learnDoc("power-apps/maker/data-platform/behavior-format-date-time-field", "Behavior and format of the date and time column")
  ]
};
