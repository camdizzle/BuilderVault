import { canvasDoc, code, note, p, section, table, ul } from "../guides/types";
import { fxRef, type FunctionPage } from "./types";

// Checked on 2026-12-02 against Microsoft's Power Fx reference pages for Now/Today/IsToday, Date/Time/DateTime,
// DateValue/TimeValue/DateTimeValue, Day/Month/Year/Hour/Minute/Second/Weekday, EDate/EOMonth, WeekNum/ISOWeekNum and
// Calendar/Clock (including their "applies to" tables), the Dataverse connector delegation table and
// "Show text, dates and times in canvas apps".

const published = "2026-12-02";
const category = "Dates and times" as const;
const datesDoc = canvasDoc("show-text-dates-times", "Show text, dates and times in canvas apps");

export const nowTodayFunction: FunctionPage = {
  slug: "now-today-istoday",
  name: "Now, Today and IsToday",
  category,
  title: "Now, Today and IsToday in Power Apps: the current date and time",
  description: "How the Power Fx Now and Today functions return the current date and time in the user's time zone, how IsToday tests a date, how to get UTC in a canvas app, and why Now doesn't tick on its own.",
  keywords: ["Power Apps Now function", "Power Apps Today function", "Power Apps IsToday", "Power Apps current date", "Power Apps current time UTC", "Power Apps filter today"],
  published,
  updated: published,
  quickAnswer: "Now() returns the current date and time and Today() returns today's date at midnight, both in the user's local time zone. IsToday(Date) is true when the date falls between midnight today and midnight tomorrow. They're worked out once when the formula runs, so a label set to Now() doesn't keep ticking; use a timer for a live clock. Canvas apps don't have UTCNow, so convert with TimeZoneOffset when you need UTC.",
  syntax: `Now()
Today()
IsToday( DateTime )`,
  arguments: [
    ["`DateTime`", "Required (IsToday)", "The date and time to test."]
  ],
  returns: "`Now` and `Today` return a date and time. `IsToday` returns true or false.",
  usableIn: "Any formula",
  delegation: "`Today()` and `Now()` are constants as far as the data source is concerned, so `Created >= Today()` delegates. Dataverse's connector page notes that Now and Today themselves aren't delegated as functions on a column, so compare the column with them rather than wrapping the column.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`Now()                                  // the date and time now, in the user's time zone
Today()                                // today at 12:00 AM
IsToday(ThisItem.DueDate)              // true when due today
Text(Now(), "yyyy-mm-dd hh:mm")        // "2026-12-02 09:14"
DateAdd(Today(), 1)                    // tomorrow at midnight`)
    ),
    section(
      "filters",
      "Filter by today, this week and overdue",
      p("Compare the column with a date worked out from Today. The calculation runs once in the app and the comparison is sent to the data source, so these delegate on SharePoint and Dataverse."),
      code(`// Due today
Filter(Tasks, DueDate >= Today(), DueDate < DateAdd(Today(), 1))

// Overdue and not done
Filter(Tasks, DueDate < Today(), Status.Value <> "Done")

// Created in the last 7 days
Filter(Requests, Created >= DateAdd(Today(), -7))`),
      note("`Filter(Tasks, IsToday(DueDate))` reads well but wraps the column in a function, so it isn't delegated. The two comparisons above give the same result and delegate.")
    ),
    section(
      "volatile",
      "Why Now() doesn't update on its own",
      p("Now and Today are volatile, but a formula only runs again when something it uses changes. A label with `Now()` shows the time the screen first worked it out. In a button's OnSelect, Now is read again each time the button is pressed, which is what you want for a timestamp."),
      code(`// Live clock: a Timer with Duration 1000, Repeat true, AutoStart true
// Timer.OnTimerEnd
Set(varNow, Now())

// Label.Text
Text(varNow, DateTimeFormat.LongTime24)`)
    ),
    section(
      "utc",
      "UTC in a canvas app",
      p("UTCNow, UTCToday and IsUTCToday exist in Power Fx but Microsoft lists them for Dataverse formula columns and Power Pages, not canvas apps. In a canvas app, convert local time with TimeZoneOffset."),
      code(`// The current time in UTC
DateAdd(Now(), TimeZoneOffset(), TimeUnit.Minutes)

// UTC as ISO 8601 text, for a flow or an API
Text(Now(), DateTimeFormat.UTC)`)
    ),
    section(
      "mistakes",
      "Common mistakes",
      ul(
        "**Comparing a date and time column with Today using `=`.** `DueDate = Today()` only matches values at exactly midnight. Use a range from Today to tomorrow.",
        "**Using Now() where you mean Today().** `Created >= Now()` excludes everything earlier today.",
        "**Expecting the label to tick.** Use a Timer that sets a variable, as above."
      )
    )
  ],
  faqs: [
    { question: "How do I get the current date in Power Apps?", answer: "Use Today() for the date at midnight, or Now() for the date and time. Both use the user's time zone." },
    { question: "How do I filter a gallery to items due today?", answer: "Filter(Tasks, DueDate >= Today(), DueDate < DateAdd(Today(), 1)). This delegates, where IsToday(DueDate) doesn't." },
    { question: "Is there UTCNow in Power Apps canvas apps?", answer: "Not in canvas apps. Use DateAdd(Now(), TimeZoneOffset(), TimeUnit.Minutes) for UTC, or Text(Now(), DateTimeFormat.UTC) for UTC as text." }
  ],
  relatedFunctions: ["dateadd-datediff", "text", "date-time", "year-month-day-weekday"],
  relatedGuides: ["power-apps-dates-time-zones"],
  relatedErrors: ["datetime-string-must-match-iso-8601-format"],
  relatedPatterns: ["delegation-safe-date-range-filter", "power-apps-timer-auto-refresh-autosave"],
  relatedTools: ["power-fx-formatter", "power-apps-delegation-checker"],
  sources: [fxRef("function-now-today-istoday", "Now, Today, IsToday, UTCNow, UTCToday and IsUTCToday functions"), canvasDoc("connections/connection-common-data-service", "Dataverse connector: delegable functions"), datesDoc]
};

export const dateTimeFunction: FunctionPage = {
  slug: "date-time",
  name: "Date, Time and DateTime",
  category,
  title: "Date, Time and DateTime in Power Apps: build a date from numbers",
  description: "How the Power Fx Date, Time and DateTime functions build a date or time from year, month, day, hour and minute numbers, how they roll over out-of-range values, and how to get the first and last day of a month.",
  keywords: ["Power Apps Date function", "Power Apps DateTime function", "Power Apps Time function", "Power Apps first day of month", "Power Apps last day of month", "Power Apps combine date and time"],
  published,
  updated: published,
  quickAnswer: "Date(Year, Month, Day) builds a date at midnight. Time(Hour, Minute, Second) builds a time with no date. DateTime(Year, Month, Day, Hour, Minute, Second) builds both at once. Months and days outside the normal range roll over, so Date(2026, 13, 1) is 1 January 2027 and Date(2026, 3, 0) is the last day of February. Years from 0 to 1899 are added to 1900, so always pass four-digit years.",
  syntax: `Date( Year, Month, Day )
Time( Hour, Minute, Second [, Milliseconds ] )
DateTime( Year, Month, Day, Hour, Minute, Second [, Milliseconds ] )`,
  arguments: [
    ["`Year`", "Required", "A four-digit year. 0 to 1899 is added to 1900, so 26 means 1926, not 2026."],
    ["`Month`", "Required", "Usually 1 to 12. Values outside that range move into other years."],
    ["`Day`", "Required", "Usually 1 to 31. Values past the end of the month move into the next month, and 0 means the last day of the previous month."],
    ["`Hour`, `Minute`, `Second`", "Required (Time, DateTime)", "Hour from 0 to 23, minutes and seconds from 0 to 59."],
    ["`Milliseconds`", "Optional", "0 to 999."]
  ],
  returns: "A date and time value. Date's time is midnight, and Time has no date.",
  usableIn: "Any formula",
  delegation: "Built from constants, the result is a constant, so `Filter(Orders, OrderDate >= Date(2026, 1, 1))` delegates.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`Date(2026, 12, 2)                       // 2 December 2026, midnight
DateTime(2026, 12, 2, 14, 30, 0)        // 2 December 2026, 2:30 PM
Time(9, 15, 0)                          // 9:15 AM, no date
Date(2026, 13, 1)                       // 1 January 2027
Date(2026, 3, 0)                        // 28 February 2026`)
    ),
    section(
      "month-boundaries",
      "First and last day of a month",
      code(`// First day of this month
Date(Year(Today()), Month(Today()), 1)

// Last day of this month (day 0 of next month)
Date(Year(Today()), Month(Today()) + 1, 0)

// Same thing with EOMonth
EOMonth(Today(), 0)

// Orders this month (delegable)
Filter(
    Orders,
    OrderDate >= Date(Year(Today()), Month(Today()), 1),
    OrderDate < Date(Year(Today()), Month(Today()) + 1, 1)
)`),
      p("The rollover makes December safe: in December, `Month(Today()) + 1` is 13, and Date moves it to January of the next year.")
    ),
    section(
      "combine",
      "Combine a date picker with a time",
      p("The classic date picker has no time. Add hour and minute dropdowns and combine them with DateTime. The modern date picker works the same way."),
      code(`DateTime(
    Year(dpStart.SelectedDate),
    Month(dpStart.SelectedDate),
    Day(dpStart.SelectedDate),
    Value(ddHour.Selected.Value),
    Value(ddMinute.Selected.Value),
    0
)

// Shorter: a date plus a time
dpStart.SelectedDate + Time(Value(ddHour.Selected.Value), Value(ddMinute.Selected.Value), 0)`)
    ),
    section(
      "mistakes",
      "Common mistakes",
      ul(
        "**Two-digit years.** `Date(26, 1, 1)` is 1 January 1926.",
        "**Building a date from text with Date.** If you have text such as \"2026-12-02\", use DateValue instead of splitting it.",
        "**Forgetting the time zone.** DateTime builds the value in the user's local time. Save it to a time zone independent column if everyone should see the same clock time."
      )
    )
  ],
  faqs: [
    { question: "How do I create a date in Power Apps?", answer: "Use Date(Year, Month, Day), as in Date(2026, 12, 2). Use DateTime to include a time." },
    { question: "How do I get the last day of the month in Power Apps?", answer: "Use EOMonth(Date, 0), or Date(Year(Date), Month(Date) + 1, 0), which is day zero of the next month." },
    { question: "How do I combine a date and a time in Power Apps?", answer: "Add a Time to a date, as in DatePicker1.SelectedDate + Time(14, 30, 0), or build the whole value with DateTime." }
  ],
  relatedFunctions: ["datevalue-timevalue", "year-month-day-weekday", "edate-eomonth", "dateadd-datediff"],
  relatedGuides: ["power-apps-dates-time-zones"],
  relatedErrors: [],
  relatedPatterns: ["delegation-safe-date-range-filter"],
  relatedTools: ["power-fx-formatter"],
  sources: [fxRef("function-date-time", "Date, DateTime and Time functions"), datesDoc]
};

export const dateValueFunction: FunctionPage = {
  slug: "datevalue-timevalue",
  name: "DateValue, TimeValue and DateTimeValue",
  category,
  title: "DateValue and DateTimeValue in Power Apps: convert text to a date",
  description: "How the Power Fx DateValue, TimeValue and DateTimeValue functions turn text into dates and times, which formats they accept, how the user's language changes the result, and how to read ISO dates from flows and JSON.",
  keywords: ["Power Apps DateValue", "Power Apps DateTimeValue", "Power Apps TimeValue", "Power Apps convert text to date", "Power Apps string to date", "Power Apps ISO date"],
  published,
  updated: published,
  quickAnswer: "DateValue(Text) turns text such as \"2026-12-02\" or \"12/02/2026\" into a date, TimeValue(Text) turns \"2:30 PM\" into a time, and DateTimeValue(Text) handles both. They read the text in the user's language, so \"10/1/2026\" is 1 October in English and 10 January in French. Pass a language as the second argument to fix that, or use ISO format (yyyy-mm-dd), which is read the same way everywhere.",
  syntax: `DateValue( Text [, Language ] )
TimeValue( Text [, Language ] )
DateTimeValue( Text [, Language ] )`,
  arguments: [
    ["`Text`", "Required", "Text containing a date, a time, or both. A Dynamic value from ParseJSON also works, as long as it's ISO 8601."],
    ["`Language`", "Optional", "A language tag such as `\"en-US\"` or `\"fr\"`. The user's language if you leave it out."]
  ],
  returns: "A date and time value. DateValue ignores any time in the text, and TimeValue ignores any date.",
  usableIn: "Any formula",
  delegation: "Use these on values, not on columns inside Filter. Converting a text column to a date isn't delegated.",
  sections: [
    section(
      "formats",
      "Formats they accept",
      table(
        ["Format", "Example", "Notes"],
        ["`YYYY-MM-DD`", "2026-12-02", "Read the same way in every language. The safest choice."],
        ["`MM/DD/YYYY`, `DD/MM/YYYY`", "12/02/2026", "Order depends on the user's language"],
        ["`MM/DD/YY`, `DD/MM/YY`", "12/02/26", "Order depends on the user's language"],
        ["`DD Mon YYYY`", "02 Dec 2026", ""],
        ["`Month DD, YYYY`", "December 2, 2026", ""]
      ),
      p("Hyphens work in place of slashes in the numeric formats.")
    ),
    section(
      "examples",
      "Examples",
      code(`DateValue("2026-12-02")                      // 2 December 2026
DateValue("10/1/2026", "en")                 // 1 October 2026
DateValue("10/1/2026", "fr")                 // 10 January 2026
TimeValue("2:30 PM")                         // 2:30 PM, no date
DateTimeValue("2026-12-02T14:30:00Z")        // 2:30 PM UTC, shown in the user's time zone

// Days from a typed date until today
DateDiff(DateValue(txtStart.Text), Today())`)
    ),
    section(
      "from-flows",
      "Dates coming back from a flow or JSON",
      p("Flows and APIs usually send ISO 8601 text such as `2026-12-02T14:30:00Z`. DateTimeValue reads it, and the Z means UTC, so the result shows in the user's local time. With ParseJSON, pass the field straight in."),
      code(`// From a flow's Respond to a Power App action
DateTimeValue(varFlowResult.duedate)

// From ParseJSON
DateTimeValue(ParseJSON(varJson).createdOn)`),
      note("For a Dynamic value, Microsoft says only ISO 8601 is accepted. Other formats give an error, so convert them to text first with `Text(...)`, then to a date.")
    ),
    section(
      "mistakes",
      "Common mistakes",
      ul(
        "**Relying on the user's language.** An app used in the US and the UK reads \"03/04/2026\" as two different dates. Use ISO dates, or pass a language.",
        "**Using DateValue on a date column.** A Date column from SharePoint or Dataverse is already a date. Wrapping it in DateValue converts it to text and back, which can shift it.",
        "**Expecting DateValue to keep the time.** Use DateTimeValue for text with a time."
      )
    )
  ],
  faqs: [
    { question: "How do I convert a string to a date in Power Apps?", answer: "Use DateValue(Text). For text with a time, use DateTimeValue(Text). ISO format, such as 2026-12-02, is read the same way in every language." },
    { question: "Why does DateValue give the wrong date?", answer: "It reads the text in the user's language, so day and month can swap. Pass a language tag as the second argument, or use ISO format." },
    { question: "How do I convert a time string to a time in Power Apps?", answer: "Use TimeValue(\"2:30 PM\"). It returns a time with no date part." }
  ],
  relatedFunctions: ["date-time", "text", "dateadd-datediff", "value"],
  relatedGuides: ["power-apps-dates-time-zones", "power-apps-parsejson-dynamic-values"],
  relatedErrors: ["datetime-string-must-match-iso-8601-format"],
  relatedPatterns: ["excel-date-serial-number-power-automate"],
  relatedTools: ["power-fx-formatter", "date-format-tester"],
  sources: [fxRef("function-datevalue-timevalue", "DateValue, TimeValue and DateTimeValue functions"), datesDoc]
};

export const datePartsFunction: FunctionPage = {
  slug: "year-month-day-weekday",
  name: "Year, Month, Day, Hour, Minute, Second and Weekday",
  category,
  title: "Year, Month, Day and Weekday in Power Apps: read parts of a date",
  description: "How the Power Fx Year, Month, Day, Hour, Minute, Second and Weekday functions return one part of a date or time, how to start the week on Monday, and how to filter or group by month without losing delegation.",
  keywords: ["Power Apps Year function", "Power Apps Month function", "Power Apps Weekday", "Power Apps day of week", "Power Apps is weekend", "Power Apps group by month"],
  published,
  updated: published,
  quickAnswer: "Year, Month, Day, Hour, Minute and Second each return one part of a date and time as a number. Weekday returns the day of the week from 1 (Sunday) to 7 (Saturday) by default; pass StartOfWeek.Monday to get 1 for Monday to 7 for Sunday, which makes a weekend test simply Weekday(Date, StartOfWeek.Monday) > 5. Wrapping a column in these functions stops delegation, so filter with a date range instead.",
  syntax: `Year( DateTime )   Month( DateTime )   Day( DateTime )
Hour( DateTime )   Minute( DateTime )  Second( DateTime )
Weekday( DateTime [, StartOfWeek ] )`,
  arguments: [
    ["`DateTime`", "Required", "The date or time to read."],
    ["`StartOfWeek`", "Optional (Weekday)", "A `StartOfWeek` value such as `StartOfWeek.Monday`, or an Excel code. Sunday is day 1 if you leave it out."]
  ],
  returns: "A whole number.",
  usableIn: "Any formula",
  delegation: "Not delegated when they wrap a column. `Filter(Orders, Year(OrderDate) = 2026)` only checks downloaded rows; `OrderDate >= Date(2026,1,1) && OrderDate < Date(2027,1,1)` delegates.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`// For Wednesday 2 December 2026 at 2:30:15 PM
Year(varWhen)        // 2026
Month(varWhen)       // 12
Day(varWhen)         // 2
Hour(varWhen)        // 14
Minute(varWhen)      // 30
Second(varWhen)      // 15
Weekday(varWhen)                         // 4, counting from Sunday
Weekday(varWhen, StartOfWeek.Monday)     // 3, counting from Monday`)
    ),
    section(
      "start-of-week",
      "StartOfWeek values",
      table(
        ["Value", "Numbers"],
        ["`StartOfWeek.Sunday` (default)", "1 Sunday to 7 Saturday"],
        ["`StartOfWeek.Monday`", "1 Monday to 7 Sunday"],
        ["`StartOfWeek.MondayZero`", "0 Monday to 6 Sunday"],
        ["`StartOfWeek.Tuesday` to `StartOfWeek.Saturday`", "1 for that day to 7 for the day before it"]
      )
    ),
    section(
      "uses",
      "Everyday uses",
      code(`// Is it a weekend?
Weekday(ThisItem.DueDate, StartOfWeek.Monday) > 5

// Monday of this week
DateAdd(Today(), -(Weekday(Today(), StartOfWeek.Monday) - 1))

// Day name, in the user's language
Text(ThisItem.DueDate, "dddd")

// Group loaded orders by month for a chart
AddColumns(
    GroupBy(
        AddColumns(colOrders, MonthKey, Text(OrderDate, "yyyy-mm")),
        MonthKey, Orders
    ),
    Total, Sum(Orders, Amount)
)`)
    ),
    section(
      "mistakes",
      "Common mistakes",
      ul(
        "**Filtering a big list with `Month(Created) = 12`.** Not delegated. Use a date range built with Date.",
        "**Assuming Monday is 1.** By default Sunday is 1. Pass `StartOfWeek.Monday` if your week starts on Monday.",
        "**Using Month to get the month name.** Month returns a number. `Text(Date, \"mmmm\")` returns the name."
      )
    )
  ],
  faqs: [
    { question: "How do I get the day of the week in Power Apps?", answer: "Weekday(Date) returns a number, 1 for Sunday by default. Text(Date, \"dddd\") returns the day's name." },
    { question: "How do I check if a date is a weekend in Power Apps?", answer: "Weekday(Date, StartOfWeek.Monday) > 5 is true for Saturday and Sunday." },
    { question: "How do I filter by year in Power Apps without a delegation warning?", answer: "Compare the column with a range: Date >= Date(2026, 1, 1) && Date < Date(2027, 1, 1). Year(Date) = 2026 isn't delegated." }
  ],
  relatedFunctions: ["date-time", "weeknum-isoweeknum", "text", "groupby"],
  relatedGuides: ["power-apps-dates-time-zones"],
  relatedErrors: ["delegation-warning-might-not-work-correctly-on-large-data-sets"],
  relatedPatterns: ["delegation-safe-date-range-filter", "groupby-sum-count-gallery-power-apps"],
  relatedTools: ["power-fx-formatter", "power-apps-delegation-checker"],
  sources: [fxRef("function-datetime-parts", "Day, Month, Year, Hour, Minute, Second and Weekday functions"), datesDoc]
};

export const eDateFunction: FunctionPage = {
  slug: "edate-eomonth",
  name: "EDate and EOMonth",
  category,
  title: "EDate and EOMonth in Power Apps: add months and find month end",
  description: "How the Power Fx EDate function moves a date by whole months and EOMonth returns the last day of a month, with examples for due dates, renewals and month-end reporting.",
  keywords: ["Power Apps EOMonth", "Power Apps EDate", "Power Apps end of month", "Power Apps add months", "Power Apps last day of month"],
  published,
  updated: published,
  quickAnswer: "EDate(Date, Months) moves a date forward or back by whole months and keeps the same day where it can, so 31 January plus one month is 28 or 29 February. EOMonth(Date, Months) moves by the same number of months and then goes to the last day of that month, so EOMonth(Today(), 0) is the end of this month. Both return a date with no time.",
  syntax: `EDate( DateTime, NumberOfMonths )
EOMonth( DateTime, NumberOfMonths )`,
  arguments: [
    ["`DateTime`", "Required", "The starting date."],
    ["`NumberOfMonths`", "Required", "Months to move. Negative goes back. In EOMonth, 0 means the end of the starting month."]
  ],
  returns: "A date, with no time part.",
  usableIn: "Any formula",
  delegation: "Use them to work out a date in the app and compare a column with the result, which delegates.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`EDate(Date(2026, 5, 15), 4)      // 15 September 2026
EDate(Date(2026, 5, 31), 1)      // 30 June 2026, June has no 31st
EOMonth(Date(2026, 5, 15), 0)    // 31 May 2026
EOMonth(Date(2026, 5, 15), 1)    // 30 June 2026
EOMonth(Today(), -1)             // last day of last month`)
    ),
    section(
      "reporting",
      "Month-end ranges for reports",
      code(`// Everything in last month (delegable)
Filter(
    Expenses,
    ExpenseDate > EOMonth(Today(), -2),
    ExpenseDate <= EOMonth(Today(), -1)
)

// Renewal date a year after the start
EDate(ThisItem.StartDate, 12)

// Invoice due at the end of the month after the invoice date
EOMonth(ThisItem.InvoiceDate, 1)`),
      note("EOMonth returns midnight at the start of the last day. If a column holds dates with times, compare with `< EOMonth(...) + 1` to include the whole last day.")
    ),
    section(
      "vs-dateadd",
      "EDate or DateAdd",
      p("`DateAdd(Date, 1, TimeUnit.Months)` also adds a month. The difference is that EDate and EOMonth always drop the time part, which makes them tidy for due dates. Use DateAdd when you need to keep the time.")
    ),
    section(
      "mistakes",
      "Common mistakes",
      ul(
        "**Using EOMonth for the first day of a month.** Add a day to the previous month's end: `EOMonth(Today(), -1) + 1`, or use `Date(Year(Today()), Month(Today()), 1)`.",
        "**Losing the time.** EDate and EOMonth drop it. Use DateAdd when the time matters.",
        "**Comparing with `<=` against a date and time column.** The last day's later times fall outside. Use `< EOMonth(...) + 1`."
      )
    )
  ],
  faqs: [
    { question: "How do I get the end of the month in Power Apps?", answer: "Use EOMonth(Date, 0). EOMonth(Today(), 0) is the last day of the current month." },
    { question: "How do I add months to a date in Power Apps?", answer: "Use EDate(Date, Months) or DateAdd(Date, Months, TimeUnit.Months). EDate drops the time part." }
  ],
  relatedFunctions: ["dateadd-datediff", "date-time", "now-today-istoday"],
  relatedGuides: ["power-apps-dates-time-zones"],
  relatedErrors: [],
  relatedPatterns: ["delegation-safe-date-range-filter"],
  relatedTools: ["power-fx-formatter"],
  sources: [fxRef("function-edate-eomonth", "EDate and EOMonth functions")]
};

export const weekNumFunction: FunctionPage = {
  slug: "weeknum-isoweeknum",
  name: "WeekNum and ISOWeekNum",
  category,
  title: "WeekNum and ISOWeekNum in Power Apps: week numbers",
  description: "How the Power Fx WeekNum and ISOWeekNum functions return the week of the year, why they give different numbers around New Year, and which one to use for timesheets and reports.",
  keywords: ["Power Apps week number", "Power Apps WeekNum", "Power Apps ISOWeekNum", "Power Apps ISO week", "Power Apps timesheet week"],
  published,
  updated: published,
  quickAnswer: "WeekNum(Date) counts the week containing 1 January as week 1, with weeks starting on Sunday unless you pass a StartOfWeek value, and can return up to 54. ISOWeekNum(Date) follows the ISO 8601 standard: weeks start on Monday and week 1 is the week with the year's first Thursday, so the first days of January can be week 52 or 53 of the previous year. Use ISOWeekNum for anything shared across Europe or with other systems.",
  syntax: `WeekNum( DateTime [, StartOfWeek ] )
ISOWeekNum( DateTime )`,
  arguments: [
    ["`DateTime`", "Required", "The date to number."],
    ["`StartOfWeek`", "Optional (WeekNum)", "`StartOfWeek.Monday` or another day, or an Excel code. Sunday if you leave it out."]
  ],
  returns: "A whole number: 1 to 54 for WeekNum, 1 to 53 for ISOWeekNum.",
  usableIn: "Any formula",
  delegation: "Not delegated when wrapped round a column. Store the week number in its own column if you need to filter a large list by it.",
  sections: [
    section(
      "examples",
      "How they differ at New Year",
      table(
        ["Date", "WeekNum", "ISOWeekNum"],
        ["Friday 1 January 2021", "1", "53"],
        ["Sunday 3 January 2021", "2", "53"],
        ["Monday 4 January 2021", "2", "1"],
        ["Sunday 26 December 2021", "53", "51"],
        ["Friday 31 December 2021", "53", "52"]
      ),
      p("These are Microsoft's own examples. The two functions disagree for most of the year once the first week is counted differently, not just at the edges.")
    ),
    section(
      "timesheets",
      "Label and group by ISO week",
      p("An ISO week can belong to the previous year, so a label needs the ISO year too. Take the year of that week's Thursday."),
      code(`// "2026-W49"
With(
    { thursday: DateAdd(ThisItem.WorkDate, 4 - Weekday(ThisItem.WorkDate, StartOfWeek.Monday)) },
    Year(thursday) & "-W" & Text(ISOWeekNum(ThisItem.WorkDate), "00")
)`)
    ),
    section(
      "mistakes",
      "Common mistakes",
      ul(
        "**Mixing WeekNum and ISOWeekNum.** Pick one for the whole app. Most of Europe, and Excel's ISOWEEKNUM, use ISO weeks.",
        "**Using the calendar year with an ISO week.** 1 January 2021 is ISO week 53 of 2020.",
        "**Looking for Excel's code 21.** Power Fx doesn't support it in WeekNum. Use ISOWeekNum."
      )
    )
  ],
  faqs: [
    { question: "How do I get the week number in Power Apps?", answer: "Use ISOWeekNum(Date) for ISO 8601 week numbers, which start on Monday, or WeekNum(Date) for weeks counted from 1 January." },
    { question: "Why is 1 January week 53 in Power Apps?", answer: "ISOWeekNum puts days before the year's first Thursday into the last week of the previous year, as the ISO standard says." }
  ],
  relatedFunctions: ["year-month-day-weekday", "text", "dateadd-datediff"],
  relatedGuides: ["power-apps-dates-time-zones"],
  relatedErrors: [],
  relatedPatterns: [],
  relatedTools: ["power-fx-formatter"],
  sources: [fxRef("function-weeknum", "WeekNum and ISOWeekNum functions")]
};

export const calendarClockFunction: FunctionPage = {
  slug: "calendar-clock",
  name: "Calendar and Clock",
  category,
  title: "Calendar and Clock in Power Apps: month and day names in the user's language",
  description: "How the Power Fx Calendar and Clock functions return month names, weekday names and AM/PM labels in the user's language, for dropdowns, date pickers and labels.",
  keywords: ["Power Apps Calendar.MonthsLong", "Power Apps month dropdown", "Power Apps weekday names", "Power Apps 24 hour clock", "Power Apps Clock.IsClock24"],
  published,
  updated: published,
  quickAnswer: "Calendar.MonthsLong() and Calendar.MonthsShort() return a table of the 12 month names, and Calendar.WeekdaysLong() and Calendar.WeekdaysShort() return the 7 day names starting with Sunday, all in the user's language. Clock.AmPm() returns AM and PM (or an empty table if the language uses a 24-hour clock), and Clock.IsClock24() tells you which. They're meant for dropdown Items, so a month picker is just Calendar.MonthsLong().",
  syntax: `Calendar.MonthsLong()     Calendar.MonthsShort()
Calendar.WeekdaysLong()   Calendar.WeekdaysShort()
Clock.AmPm()   Clock.AmPmShort()   Clock.IsClock24()`,
  arguments: [
    ["None", "", "Each function takes no arguments."]
  ],
  returns: "A single-column table of text with a `Value` column, except `Clock.IsClock24()`, which returns true or false.",
  usableIn: "Any formula",
  delegation: "Doesn't use a data source.",
  sections: [
    section(
      "examples",
      "What they return in English (US)",
      table(
        ["Formula", "Returns"],
        ["`Calendar.MonthsLong()`", "January, February … December"],
        ["`Calendar.MonthsShort()`", "Jan, Feb … Dec"],
        ["`Calendar.WeekdaysLong()`", "Sunday, Monday … Saturday"],
        ["`Calendar.WeekdaysShort()`", "Sun, Mon … Sat"],
        ["`Clock.AmPm()`", "AM, PM"],
        ["`Clock.AmPmShort()`", "A, P"],
        ["`Clock.IsClock24()`", "false"]
      )
    ),
    section(
      "month-picker",
      "A month and year picker",
      p("Pair each month name with its number, so the selected month can go straight into Date."),
      code(`// ddMonth.Items: each month with its number
ForAll(
    Sequence(12),
    { Month: Value, Name: Index(Calendar.MonthsLong(), Value).Value }
)

// ddYear.Items: this year and the four before it
Sequence(5, Year(Today()), -1)

// ddMonth shows Name; the first day of the chosen month
Date(ddYear.Selected.Value, ddMonth.Selected.Month, 1)`)
    ),
    section(
      "time-picker",
      "A time picker that follows the user's clock",
      code(`// ddHour.Items
If(Clock.IsClock24(), Sequence(24, 0), Sequence(12, 1))

// ddAmPm.Visible
!Clock.IsClock24()`)
    ),
    section(
      "mistakes",
      "Common mistakes",
      ul(
        "**Assuming weekdays start on Monday.** Calendar.WeekdaysLong() starts with Sunday.",
        "**Hard-coding English month names.** They don't translate. Calendar functions and `Text(Date, \"mmmm\")` follow the user's language."
      )
    )
  ],
  faqs: [
    { question: "How do I fill a dropdown with month names in Power Apps?", answer: "Set its Items property to Calendar.MonthsLong(), or Calendar.MonthsShort() for abbreviations. The names follow the user's language." },
    { question: "How do I know if the user has a 24-hour clock?", answer: "Clock.IsClock24() returns true when the user's language uses a 24-hour clock." }
  ],
  relatedFunctions: ["date-time", "text", "year-month-day-weekday"],
  relatedGuides: ["power-apps-dates-time-zones"],
  relatedErrors: [],
  relatedPatterns: ["power-apps-multi-language-labels-localisation"],
  relatedTools: ["power-fx-formatter"],
  sources: [fxRef("function-clock-calendar", "Calendar and Clock functions")]
};

export const dateFunctionsTwo: FunctionPage[] = [
  nowTodayFunction,
  dateTimeFunction,
  dateValueFunction,
  datePartsFunction,
  eDateFunction,
  weekNumFunction,
  calendarClockFunction
];
