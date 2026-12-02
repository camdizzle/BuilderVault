import { code, note, p, section, table, ul } from "../guides/types";
import { wdlRef, type ExpressionPage } from "./types";

// Checked on 2026-12-02 against Microsoft's workflow expression reference (utcNow, formatDateTime, addDays,
// addHours, addMinutes, addSeconds, addToTime, subtractFromTime, convertTimeZone, convertFromUtc, convertToUtc,
// startOfDay, startOfHour, startOfMonth, dayOfWeek, dayOfMonth, dayOfYear, ticks, dateDifference, formatTimeSpan,
// getFutureTime, getPastTime and parseDateTime).

const published = "2026-12-02";
const customFormats = { href: "https://learn.microsoft.com/en-us/dotnet/standard/base-types/custom-date-and-time-format-strings", label: "Custom date and time format strings (.NET)" };
const timeZoneNames = { href: "https://learn.microsoft.com/en-us/windows-hardware/manufacture/desktop/default-time-zones", label: "Default time zone names (Windows)" };

export const utcNowExpression: ExpressionPage = {
  slug: "utcnow",
  name: "utcNow",
  category: "Dates and times",
  title: "utcNow in Power Automate: the current date and time",
  description: "How the Power Automate utcNow expression returns the current date and time in UTC, how to format it, and how to get today's date in your own time zone.",
  keywords: ["Power Automate utcNow", "current date Power Automate", "today's date Power Automate", "utcNow format", "Power Automate now local time"],
  published,
  updated: published,
  quickAnswer: "utcNow() returns the current date and time in UTC, such as 2026-12-02T17:18:31.3384797Z. Pass a format to change the layout: utcNow('yyyy-MM-dd') gives today's date in UTC. For your local date or time, convert it: convertFromUtc(utcNow(), 'Pacific Standard Time', 'yyyy-MM-dd').",
  syntax: "utcNow('<format>'?)",
  parameters: [["`format`", "Optional", "A .NET date format, such as `'yyyy-MM-dd'` or `'u'`. The default is `'o'`, the full ISO 8601 timestamp."]],
  returns: "A string.",
  watchOut: "utcNow is UTC, not your time zone. Between your evening and midnight UTC, `utcNow('yyyy-MM-dd')` already shows tomorrow's date in the Americas.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`utcNow()                    // 2026-12-02T17:18:31.3384797Z
utcNow('u')                 // 2026-12-02 17:18:31Z
utcNow('yyyy-MM-dd')        // 2026-12-02
utcNow('dddd')              // Wednesday
utcNow('ddd, d MMM yyyy')   // Wed, 2 Dec 2026`)
    ),
    section(
      "local",
      "Today in your time zone",
      code(`convertFromUtc(utcNow(), 'GMT Standard Time', 'yyyy-MM-dd')
convertFromUtc(utcNow(), 'Eastern Standard Time', 'dd/MM/yyyy HH:mm')`),
      p("Time zone names are the Windows names, such as `GMT Standard Time` or `AUS Eastern Standard Time`. See [convertTimeZone](/expressions/converttimezone) for the details.")
    ),
    section(
      "one-value",
      "Use the same timestamp everywhere",
      p("utcNow gives the time when that expression runs, so two actions a minute apart get two different values. If several steps must agree, such as a file name and a log row, put utcNow() in a Compose at the start and reference the Compose.")
    )
  ],
  faqs: [
    { question: "How do I get today's date in Power Automate?", answer: "utcNow('yyyy-MM-dd') gives today's date in UTC. For your own time zone, use convertFromUtc(utcNow(), 'Your Time Zone Name', 'yyyy-MM-dd')." },
    { question: "Is there a now() function in Power Automate?", answer: "No. utcNow() is the current time, in UTC. Convert it to a local time zone with convertFromUtc." }
  ],
  relatedExpressions: ["formatdatetime", "converttimezone", "adddays-addhours", "startofday-startofmonth", "getfuturetime-getpasttime"],
  relatedGuides: ["power-automate-time-zones-convert-format-dates"],
  relatedErrors: [],
  relatedPatterns: ["convert-time-zone-format-date-power-automate"],
  relatedTools: ["power-automate-expression-builder"],
  sources: [wdlRef("utcNow", "utcNow() in the workflow expression reference")]
};

export const formatDateTimeExpression: ExpressionPage = {
  slug: "formatdatetime",
  name: "formatDateTime",
  category: "Dates and times",
  title: "formatDateTime in Power Automate: format codes and examples",
  description: "How the Power Automate formatDateTime expression turns a date into text in any layout, the format codes you need (dd, MM, yyyy, HH, mm), the MM and mm trap, and locales for month names.",
  keywords: ["Power Automate formatDateTime", "formatDateTime format codes", "Power Automate date format dd/MM/yyyy", "formatDateTime examples", "Power Automate month name"],
  published,
  updated: published,
  quickAnswer: "formatDateTime(date, 'format') returns a date as text in the layout you choose. 'dd/MM/yyyy' gives 02/12/2026, 'yyyy-MM-dd' gives 2026-12-02, and 'dddd d MMMM' gives Wednesday 2 December. Capital MM is the month and lower-case mm is minutes. Add a locale as the third value for month and day names in another language.",
  syntax: "formatDateTime('<timestamp>', '<format>'?, '<locale>'?)",
  parameters: [
    ["`timestamp`", "Required", "A date as text, such as a column value, utcNow() or `'2026-12-02'`."],
    ["`format`", "Optional", "A .NET date format. Defaults to the full ISO 8601 timestamp."],
    ["`locale`", "Optional", "Such as `'fr-FR'` or `'de-DE'`, for names of months and days. Defaults to `en-us`."]
  ],
  returns: "A string.",
  watchOut: "formatDateTime doesn't change the time zone. A UTC time formatted as `HH:mm` is still UTC. Convert first with [convertFromUtc](/expressions/converttimezone).",
  sections: [
    section(
      "codes",
      "Format codes",
      table(
        ["Code", "Means", "Example"],
        ["`yyyy`", "Four-digit year", "2026"],
        ["`MM`", "Month, two digits", "12"],
        ["`MMM` / `MMMM`", "Short / full month name", "Dec / December"],
        ["`dd`", "Day, two digits", "02"],
        ["`d`", "Day, no leading zero", "2"],
        ["`ddd` / `dddd`", "Short / full day name", "Wed / Wednesday"],
        ["`HH`", "Hour, 24-hour clock", "17"],
        ["`hh`", "Hour, 12-hour clock", "05"],
        ["`mm`", "Minutes", "18"],
        ["`ss`", "Seconds", "31"],
        ["`tt`", "AM or PM", "PM"]
      ),
      note("`MM` is the month and `mm` is minutes. `dd/mm/yyyy` gives dates such as 02/18/2026, with the minutes where the month should be.")
    ),
    section(
      "examples",
      "Examples",
      code(`formatDateTime(utcNow(), 'dd/MM/yyyy')            // 02/12/2026
formatDateTime(utcNow(), 'MM/dd/yyyy hh:mm tt')   // 12/02/2026 05:18 PM
formatDateTime(utcNow(), 'yyyy-MM-dd')            // 2026-12-02
formatDateTime('01/31/2016', 'dddd MMMM d', 'fr-FR')   // dimanche janvier 31`)
    ),
    section(
      "blank",
      "When the date might be blank",
      p("formatDateTime fails on null or an empty string. Check first:"),
      code(`if(empty(triggerBody()?['DueDate']), '', formatDateTime(triggerBody()?['DueDate'], 'dd MMM yyyy'))`)
    ),
    section(
      "text-input",
      "Dates in other layouts",
      p("formatDateTime reads ISO dates and US-style dates such as `03/15/2018`. A UK-style date such as `15/03/2018` fails or is read wrongly. Read it with [parseDateTime](/expressions/parsedatetime) and a locale first:"),
      code(`formatDateTime(parseDateTime('15/03/2018', 'en-GB'), 'yyyy-MM-dd')`)
    )
  ],
  faqs: [
    { question: "How do I format a date as dd/MM/yyyy in Power Automate?", answer: "Use formatDateTime(yourDate, 'dd/MM/yyyy'). Use capital MM for the month, because lower-case mm is minutes." },
    { question: "Why is the time wrong after formatDateTime?", answer: "The date is in UTC. formatDateTime changes only the layout. Use convertFromUtc(date, 'Your Time Zone', 'format') to convert and format in one step." },
    { question: "How do I show the month name in another language?", answer: "Pass a locale as the third value: formatDateTime(date, 'MMMM', 'es-ES') gives the month name in Spanish." }
  ],
  relatedExpressions: ["converttimezone", "parsedatetime", "utcnow", "adddays-addhours", "dayofweek"],
  relatedGuides: ["power-automate-time-zones-convert-format-dates", "power-automate-filter-query-by-date"],
  relatedErrors: ["datetime-string-must-match-iso-8601-format", "template-function-expects-string-provided-value-null"],
  relatedPatterns: ["power-automate-compose-date-formatting", "convert-time-zone-format-date-power-automate"],
  relatedTools: ["power-automate-expression-builder"],
  sources: [wdlRef("formatDateTime", "formatDateTime() in the workflow expression reference"), customFormats]
};

export const addDaysExpression: ExpressionPage = {
  slug: "adddays-addhours",
  name: "addDays, addHours, addMinutes and addSeconds",
  category: "Dates and times",
  title: "addDays in Power Automate: add or subtract days, hours and minutes",
  description: "How addDays, addHours, addMinutes and addSeconds move a date forward or back in Power Automate, how to subtract with a negative number, and how to add months when there's no addMonths.",
  keywords: ["Power Automate addDays", "addHours Power Automate", "subtract days Power Automate", "Power Automate add months", "Power Automate yesterday date"],
  published,
  updated: published,
  quickAnswer: "addDays(date, 7) returns the date a week later, and addDays(date, -1) the day before. addHours, addMinutes and addSeconds work the same way for smaller steps. Each takes an optional format: addDays(utcNow(), 30, 'yyyy-MM-dd'). There's no addMonths; use addToTime(date, 1, 'Month').",
  syntax: `addDays('<timestamp>', <days>, '<format>'?)
addHours('<timestamp>', <hours>, '<format>'?)
addMinutes('<timestamp>', <minutes>, '<format>'?)
addSeconds('<timestamp>', <seconds>, '<format>'?)`,
  parameters: [
    ["`timestamp`", "Required", "The starting date as text."],
    ["`days`, `hours`, ...", "Required", "A whole number to add. Negative numbers subtract."],
    ["`format`", "Optional", "A .NET date format for the result."]
  ],
  returns: "A string.",
  watchOut: "The number must be an integer. A value from a form or Excel arrives as text; wrap it in `int()`.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`addDays('2018-03-15T00:00:00Z', 10)          // 2018-03-25T00:00:00.0000000Z
addDays('2018-03-15T00:00:00Z', -5)          // 2018-03-10T00:00:00.0000000Z
addDays(utcNow(), -1, 'yyyy-MM-dd')          // yesterday
addHours(utcNow(), 2)                        // two hours from now
addMinutes(triggerBody()?['Start'], 30)      // half an hour after the start`)
    ),
    section(
      "months",
      "Months and years",
      p("Months have different lengths, so there's no addMonths. Use [addToTime](/expressions/addtotime-subtractfromtime) with a unit:"),
      code(`addToTime(utcNow(), 1, 'Month', 'yyyy-MM-dd')
addToTime(triggerBody()?['StartDate'], 1, 'Year')`)
    ),
    section(
      "filters",
      "In a filter query",
      p("Find SharePoint items due in the next 7 days:"),
      code(`DueDate ge '@{utcNow('yyyy-MM-dd')}' and DueDate le '@{addDays(utcNow(), 7, 'yyyy-MM-dd')}'`),
      p("See [filtering by date](/guides/power-automate-filter-query-by-date) for the Dataverse version and time zone traps.")
    ),
    section(
      "excel",
      "Excel serial dates",
      p("Excel sends dates as a number of days, such as 46358. Add them to Excel's starting point:"),
      code(`addDays('1899-12-30', int(item()?['Date']), 'yyyy-MM-dd')`),
      p("The [Excel serial number pattern](/patterns/excel-date-serial-number-power-automate) covers decimals for times, too.")
    )
  ],
  faqs: [
    { question: "How do I subtract days from a date in Power Automate?", answer: "Use addDays with a negative number: addDays(utcNow(), -7) is a week ago. subtractFromTime(date, 7, 'Day') does the same." },
    { question: "Is there an addMonths function in Power Automate?", answer: "No. Use addToTime(date, 1, 'Month'), changing the 1 for more months." },
    { question: "How do I get yesterday's date?", answer: "addDays(utcNow(), -1, 'yyyy-MM-dd'). Convert with convertFromUtc first if yesterday must be in your own time zone." }
  ],
  relatedExpressions: ["addtotime-subtractfromtime", "getfuturetime-getpasttime", "utcnow", "formatdatetime", "startofday-startofmonth"],
  relatedGuides: ["power-automate-filter-query-by-date", "power-automate-time-zones-convert-format-dates"],
  relatedErrors: ["datetime-string-must-match-iso-8601-format"],
  relatedPatterns: ["power-automate-reminder-before-due-date", "excel-date-serial-number-power-automate"],
  relatedTools: ["power-automate-expression-builder"],
  sources: [
    wdlRef("addDays", "addDays() in the workflow expression reference"),
    wdlRef("addHours", "addHours() in the workflow expression reference"),
    wdlRef("addMinutes", "addMinutes() in the workflow expression reference"),
    wdlRef("addSeconds", "addSeconds() in the workflow expression reference")
  ]
};

export const addToTimeExpression: ExpressionPage = {
  slug: "addtotime-subtractfromtime",
  name: "addToTime and subtractFromTime",
  category: "Dates and times",
  title: "addToTime and subtractFromTime in Power Automate: add months and years",
  description: "How addToTime and subtractFromTime add or take away seconds, minutes, hours, days, weeks, months or years from a date in Power Automate, including how month ends are handled.",
  keywords: ["Power Automate addToTime", "subtractFromTime", "add months Power Automate", "add year Power Automate", "Power Automate add weeks"],
  published,
  updated: published,
  quickAnswer: "addToTime(date, 1, 'Month') returns the date one month later, and subtractFromTime(date, 1, 'Year') the date a year earlier. The unit is 'Second', 'Minute', 'Hour', 'Day', 'Week', 'Month' or 'Year'. Both take an optional format. They're the only way to add months and years, which have no add function of their own.",
  syntax: `addToTime('<timestamp>', <interval>, '<timeUnit>', '<format>'?)
subtractFromTime('<timestamp>', <interval>, '<timeUnit>', '<format>'?)`,
  parameters: [
    ["`timestamp`", "Required", "The starting date as text."],
    ["`interval`", "Required", "How many units, as a whole number."],
    ["`timeUnit`", "Required", "`'Second'`, `'Minute'`, `'Hour'`, `'Day'`, `'Week'`, `'Month'` or `'Year'`."],
    ["`format`", "Optional", "A .NET date format for the result."]
  ],
  returns: "A string.",
  watchOut: "Adding a month to 31 January can't give 31 February. Check the result for month-end dates, or work from the [start of the month](/expressions/startofday-startofmonth).",
  sections: [
    section(
      "examples",
      "Examples",
      code(`addToTime('2018-01-01T00:00:00Z', 1, 'Day')          // 2018-01-02T00:00:00.0000000Z
addToTime('2018-01-01T00:00:00Z', 1, 'Day', 'D')     // Tuesday, January 2, 2018
subtractFromTime('2018-01-02T00:00:00Z', 1, 'Day')   // 2018-01-01T00:00:00.0000000Z
addToTime(utcNow(), 3, 'Month', 'yyyy-MM-dd')        // three months from today`)
    ),
    section(
      "month-end",
      "Last day of the month",
      p("Go to the start of next month and step back a day:"),
      code(`addDays(startOfMonth(addToTime(utcNow(), 1, 'Month')), -1, 'yyyy-MM-dd')`)
    ),
    section(
      "renewal",
      "A renewal date a year out",
      code(`addToTime(triggerOutputs()?['body/StartDate'], 1, 'Year', 'yyyy-MM-dd')`)
    )
  ],
  faqs: [
    { question: "How do I add months to a date in Power Automate?", answer: "Use addToTime(date, numberOfMonths, 'Month'). There's no addMonths function." },
    { question: "How do I get the last day of the month in Power Automate?", answer: "Use addDays(startOfMonth(addToTime(date, 1, 'Month')), -1): the start of next month, less one day." }
  ],
  relatedExpressions: ["adddays-addhours", "startofday-startofmonth", "getfuturetime-getpasttime", "formatdatetime"],
  relatedGuides: ["power-automate-time-zones-convert-format-dates"],
  relatedErrors: [],
  relatedPatterns: ["power-automate-reminder-before-due-date"],
  relatedTools: ["power-automate-expression-builder"],
  sources: [wdlRef("addToTime", "addToTime() in the workflow expression reference"), wdlRef("subtractFromTime", "subtractFromTime() in the workflow expression reference")]
};

export const convertTimeZoneExpression: ExpressionPage = {
  slug: "converttimezone",
  name: "convertTimeZone, convertFromUtc and convertToUtc",
  category: "Dates and times",
  title: "convertTimeZone in Power Automate: convert UTC to local time",
  description: "How convertFromUtc, convertToUtc and convertTimeZone change a date between time zones in Power Automate, which time zone names to use, and why the result has no offset.",
  keywords: ["Power Automate convertTimeZone", "convertFromUtc", "convertToUtc", "UTC to local time Power Automate", "Power Automate time zone names"],
  published,
  updated: published,
  quickAnswer: "convertFromUtc(date, 'Pacific Standard Time') turns a UTC time into that zone's local time. convertToUtc(date, 'Pacific Standard Time') goes the other way, and convertTimeZone(date, from, to) converts between any two. Each takes an optional format, so you can convert and format in one step. Zone names are Windows names, such as 'GMT Standard Time', and they handle daylight saving for you.",
  syntax: `convertFromUtc('<timestamp>', '<destinationTimeZone>', '<format>'?)
convertToUtc('<timestamp>', '<sourceTimeZone>', '<format>'?)
convertTimeZone('<timestamp>', '<sourceTimeZone>', '<destinationTimeZone>', '<format>'?)`,
  parameters: [
    ["`timestamp`", "Required", "The date and time as text."],
    ["`sourceTimeZone`, `destinationTimeZone`", "Required", "Windows time zone names, such as `'UTC'`, `'Eastern Standard Time'` or `'W. Europe Standard Time'`."],
    ["`format`", "Optional", "A .NET date format for the result."]
  ],
  returns: "A string. convertFromUtc's result has no time zone offset on the end.",
  watchOut: "The converted time has no `Z` or offset, so a later step may read it as UTC again. Convert at the end, for display, not before you save or compare.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`convertFromUtc('2018-01-01T08:00:00.0000000Z', 'Pacific Standard Time')
// 2018-01-01T00:00:00.0000000

convertFromUtc(utcNow(), 'GMT Standard Time', 'dd/MM/yyyy HH:mm')

convertToUtc('01/01/2018 00:00:00', 'Pacific Standard Time')
// 2018-01-01T08:00:00.0000000Z`)
    ),
    section(
      "names",
      "Time zone names",
      table(
        ["Where", "Name"],
        ["UK and Ireland", "`GMT Standard Time`"],
        ["Central Europe (Berlin, Paris)", "`W. Europe Standard Time`"],
        ["US Eastern", "`Eastern Standard Time`"],
        ["US Central", "`Central Standard Time`"],
        ["US Pacific", "`Pacific Standard Time`"],
        ["India", "`India Standard Time`"],
        ["Sydney, Melbourne", "`AUS Eastern Standard Time`"]
      ),
      p("The names say Standard Time but follow daylight saving all year, so `GMT Standard Time` gives British Summer Time in July. Microsoft notes you may need to remove punctuation from some names in convertTimeZone.")
    ),
    section(
      "when",
      "Where SharePoint and Dataverse dates come from",
      ul(
        "**SharePoint and Dataverse** return date and time columns in UTC. Convert them before you put them in an email.",
        "**A Recurrence trigger** has its own time zone setting, but utcNow() inside the flow is still UTC.",
        "**Dates you save back** should usually go in as UTC. Use convertToUtc when the value came from a person typing a local time."
      ),
      p("The [time zones guide](/guides/power-automate-time-zones-convert-format-dates) walks through the whole round trip.")
    )
  ],
  faqs: [
    { question: "How do I convert UTC to local time in Power Automate?", answer: "Use convertFromUtc(date, 'Your Time Zone Name', 'format'), with a Windows time zone name such as 'Eastern Standard Time'." },
    { question: "Does convertFromUtc handle daylight saving?", answer: "Yes. The Windows time zone names follow daylight saving, even though most of them say Standard Time." },
    { question: "Where do I find the list of time zone names?", answer: "Microsoft's Default Time Zones page lists them. Use the name in the Time zone column, such as GMT Standard Time." }
  ],
  relatedExpressions: ["utcnow", "formatdatetime", "startofday-startofmonth", "parsedatetime"],
  relatedGuides: ["power-automate-time-zones-convert-format-dates", "power-automate-filter-query-by-date"],
  relatedErrors: ["datetime-string-must-match-iso-8601-format"],
  relatedPatterns: ["convert-time-zone-format-date-power-automate"],
  relatedTools: ["power-automate-expression-builder"],
  sources: [
    wdlRef("convertFromUtc", "convertFromUtc() in the workflow expression reference"),
    wdlRef("convertToUtc", "convertToUtc() in the workflow expression reference"),
    wdlRef("convertTimeZone", "convertTimeZone() in the workflow expression reference"),
    timeZoneNames
  ]
};

export const startOfExpression: ExpressionPage = {
  slug: "startofday-startofmonth",
  name: "startOfDay, startOfHour and startOfMonth",
  category: "Dates and times",
  title: "startOfDay and startOfMonth in Power Automate",
  description: "How startOfDay, startOfHour and startOfMonth round a date down to midnight, the top of the hour or the first of the month in Power Automate, for date ranges and filters.",
  keywords: ["Power Automate startOfDay", "startOfMonth Power Automate", "first day of month Power Automate", "midnight today Power Automate", "Power Automate date range"],
  published,
  updated: published,
  quickAnswer: "startOfDay(date) returns midnight at the start of that day, startOfHour(date) the top of the hour, and startOfMonth(date) midnight on the first of the month. Each takes an optional format. They build date ranges: everything from startOfDay(utcNow()) to addDays(startOfDay(utcNow()), 1) is today in UTC.",
  syntax: `startOfDay('<timestamp>', '<format>'?)
startOfHour('<timestamp>', '<format>'?)
startOfMonth('<timestamp>', '<format>'?)`,
  parameters: [
    ["`timestamp`", "Required", "A date as text."],
    ["`format`", "Optional", "A .NET date format for the result."]
  ],
  returns: "A string.",
  watchOut: "The start of the day is midnight UTC unless you convert first. For your own midnight, use startOfDay on a converted time, then convertToUtc for the filter.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`startOfDay('2018-03-15T13:30:30Z')                   // 2018-03-15T00:00:00.0000000Z
startOfHour('2018-03-15T13:30:30Z')                  // 2018-03-15T13:00:00.0000000Z
startOfMonth('2018-03-15T13:30:30Z', 'yyyy-MM-dd')   // 2018-03-01`)
    ),
    section(
      "ranges",
      "Common ranges",
      table(
        ["Range", "From", "To (not included)"],
        ["Today", "`startOfDay(utcNow())`", "`addDays(startOfDay(utcNow()), 1)`"],
        ["This month", "`startOfMonth(utcNow())`", "`addToTime(startOfMonth(utcNow()), 1, 'Month')`"],
        ["Last month", "`addToTime(startOfMonth(utcNow()), -1, 'Month')`", "`startOfMonth(utcNow())`"]
      ),
      p("Use `ge` for the start and `lt` for the end in a filter query, so midnight isn't counted twice.")
    ),
    section(
      "local",
      "Midnight in your own time zone",
      code(`convertToUtc(
  startOfDay(convertFromUtc(utcNow(), 'GMT Standard Time')),
  'GMT Standard Time'
)`),
      p("This gives the UTC time of your local midnight, which is what you compare against UTC columns in SharePoint and Dataverse.")
    )
  ],
  faqs: [
    { question: "How do I get the first day of the month in Power Automate?", answer: "startOfMonth(utcNow(), 'yyyy-MM-dd'). For another month, pass that month's date instead of utcNow()." },
    { question: "Is there a startOfWeek function?", answer: "No. Subtract the day of the week from today: addDays(startOfDay(utcNow()), mul(dayOfWeek(utcNow()), -1)) gives the Sunday that starts the week." }
  ],
  relatedExpressions: ["adddays-addhours", "addtotime-subtractfromtime", "converttimezone", "dayofweek", "utcnow"],
  relatedGuides: ["power-automate-filter-query-by-date", "power-automate-time-zones-convert-format-dates"],
  relatedErrors: [],
  relatedPatterns: [],
  relatedTools: ["power-automate-expression-builder"],
  sources: [
    wdlRef("startOfDay", "startOfDay() in the workflow expression reference"),
    wdlRef("startOfHour", "startOfHour() in the workflow expression reference"),
    wdlRef("startOfMonth", "startOfMonth() in the workflow expression reference")
  ]
};

export const dayOfWeekExpression: ExpressionPage = {
  slug: "dayofweek",
  name: "dayOfWeek, dayOfMonth and dayOfYear",
  category: "Dates and times",
  title: "dayOfWeek in Power Automate: weekdays, weekends and day numbers",
  description: "How dayOfWeek, dayOfMonth and dayOfYear return day numbers from a date in Power Automate, how to skip weekends, and how to get the day name instead of a number.",
  keywords: ["Power Automate dayOfWeek", "skip weekends Power Automate", "Power Automate weekday", "dayOfMonth Power Automate", "Power Automate day name"],
  published,
  updated: published,
  quickAnswer: "dayOfWeek(date) returns 0 for Sunday, 1 for Monday, up to 6 for Saturday. dayOfMonth(date) returns the day number, 1 to 31, and dayOfYear(date) 1 to 366. To skip weekends, check that dayOfWeek isn't 0 or 6. For the day's name, use formatDateTime(date, 'dddd').",
  syntax: `dayOfWeek('<timestamp>')
dayOfMonth('<timestamp>')
dayOfYear('<timestamp>')`,
  parameters: [["`timestamp`", "Required", "A date as text."]],
  returns: "An integer.",
  watchOut: "Sunday is 0, not 7, and the week starts on Sunday. Use the day in your time zone, or Monday morning in Sydney is still Sunday in UTC.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`dayOfWeek('2018-03-15T13:27:36Z')    // 4 (Thursday)
dayOfMonth('2018-03-15T13:27:36Z')   // 15
dayOfYear('2018-03-15T13:27:36Z')    // 74
formatDateTime('2018-03-15', 'dddd') // Thursday`)
    ),
    section(
      "weekdays",
      "Only run on weekdays",
      p("A Recurrence trigger can pick days of the week itself. When a flow starts another way, add a trigger condition or a condition at the start:"),
      code(`@not(contains(createArray(0, 6), dayOfWeek(convertFromUtc(utcNow(), 'GMT Standard Time'))))`)
    ),
    section(
      "next-workday",
      "Move a weekend date to Monday",
      code(`if(equals(dayOfWeek(variables('Due')), 6), addDays(variables('Due'), 2),
  if(equals(dayOfWeek(variables('Due')), 0), addDays(variables('Due'), 1),
    variables('Due')))`)
    )
  ],
  faqs: [
    { question: "What number is Monday in dayOfWeek?", answer: "1. Sunday is 0 and Saturday is 6." },
    { question: "How do I get the day name in Power Automate?", answer: "Use formatDateTime(date, 'dddd') for the full name or 'ddd' for the short one." }
  ],
  relatedExpressions: ["formatdatetime", "adddays-addhours", "converttimezone", "startofday-startofmonth"],
  relatedGuides: ["power-automate-schedule-flow-recurrence", "power-automate-trigger-conditions-guide"],
  relatedErrors: [],
  relatedPatterns: ["power-automate-reminder-before-due-date"],
  relatedTools: ["power-automate-expression-builder"],
  sources: [
    wdlRef("dayOfWeek", "dayOfWeek() in the workflow expression reference"),
    wdlRef("dayOfMonth", "dayOfMonth() in the workflow expression reference"),
    wdlRef("dayOfYear", "dayOfYear() in the workflow expression reference")
  ]
};

export const ticksExpression: ExpressionPage = {
  slug: "ticks",
  name: "ticks",
  category: "Dates and times",
  title: "ticks in Power Automate: days between two dates",
  description: "How the ticks expression turns a date into a number in Power Automate, and how to use it to count the days, hours or minutes between two dates and compare dates safely.",
  keywords: ["Power Automate ticks", "days between dates Power Automate", "date difference Power Automate", "hours between two dates Power Automate", "compare dates ticks"],
  published,
  updated: published,
  quickAnswer: "ticks(date) returns the number of 100-nanosecond intervals since 1 January 0001. Subtract two of them and divide to get the gap between dates: div(sub(ticks(end), ticks(start)), 864000000000) is the number of whole days. Ticks are also the safest way to compare two dates written in different formats.",
  syntax: "ticks('<timestamp>')",
  parameters: [["`timestamp`", "Required", "A date as text."]],
  returns: "An integer.",
  watchOut: "Ticks are huge numbers. Type the divisors exactly; one zero too few gives an answer ten times too big.",
  sections: [
    section(
      "units",
      "Ticks per unit",
      table(
        ["Unit", "Ticks"],
        ["Second", "10000000"],
        ["Minute", "600000000"],
        ["Hour", "36000000000"],
        ["Day", "864000000000"]
      )
    ),
    section(
      "days",
      "Days between two dates",
      code(`div(
  sub(ticks(triggerBody()?['EndDate']), ticks(triggerBody()?['StartDate'])),
  864000000000
)`),
      p("div with whole numbers drops the remainder, so this counts whole days. For days until a due date, use utcNow() as the start. A negative result means the date has passed."),
      note("Two dates with times can be 23 hours apart on different calendar days and still give 0. Run both through [startOfDay](/expressions/startofday-startofmonth) first when you want calendar days.")
    ),
    section(
      "hours",
      "Hours or minutes between times",
      code(`div(sub(ticks(variables('End')), ticks(variables('Start'))), 36000000000)   // hours
div(sub(ticks(variables('End')), ticks(variables('Start'))), 600000000)     // minutes`)
    )
  ],
  faqs: [
    { question: "How do I calculate the number of days between two dates in Power Automate?", answer: "Use div(sub(ticks(endDate), ticks(startDate)), 864000000000). It returns whole days." },
    { question: "Is there a DateDiff function in Power Automate?", answer: "There's dateDifference, which returns a time span as text such as 1268.00:00:00. Ticks give you a plain number, which is easier to use in conditions." }
  ],
  relatedExpressions: ["datedifference", "add-sub-mul-div", "startofday-startofmonth", "greater-less"],
  relatedGuides: ["power-automate-time-zones-convert-format-dates"],
  relatedErrors: [],
  relatedPatterns: ["power-automate-reminder-before-due-date"],
  relatedTools: ["power-automate-expression-builder"],
  sources: [wdlRef("ticks", "ticks() in the workflow expression reference"), { href: "https://learn.microsoft.com/en-us/dotnet/api/system.datetime.ticks", label: "DateTime.Ticks property (.NET)" }]
};

export const dateDifferenceExpression: ExpressionPage = {
  slug: "datedifference",
  name: "dateDifference and formatTimeSpan",
  category: "Dates and times",
  title: "dateDifference in Power Automate: the gap between two dates",
  description: "How dateDifference returns the time between two dates as a time span such as 1268.00:00:00 in Power Automate, how to read days and hours out of it, and when ticks is simpler.",
  keywords: ["Power Automate dateDifference", "dateDifference expression", "time between dates Power Automate", "formatTimeSpan", "Power Automate duration"],
  published,
  updated: published,
  quickAnswer: "dateDifference(start, end) subtracts start from end and returns the gap as a time span in text, in the form days.hours:minutes:seconds. dateDifference('2015-02-08', '2018-07-30') gives '1268.00:00:00'. If start is later than end, the result is negative. For a plain number of days to use in a condition, ticks is easier.",
  syntax: `dateDifference('<startDate>', '<endDate>')
formatTimeSpan('<timeSpan>', '<format>', '<locale>'?)`,
  parameters: [
    ["`startDate`", "Required", "The earlier date, as text."],
    ["`endDate`", "Required", "The later date, as text."],
    ["`timeSpan`, `format`", "Required (formatTimeSpan)", "A time span and a .NET time span format."]
  ],
  returns: "A string, such as `1268.00:00:00` or `05:30:00`.",
  watchOut: "Under a day, there's no days part: the result is just `05:30:00`. Splitting on the full stop to get the days then picks up the wrong piece.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`dateDifference('2015-02-08', '2018-07-30')     // "1268.00:00:00"
formatTimeSpan('4.20:00:00', '%d')             // "4"`)
    ),
    section(
      "days",
      "Reading the days",
      p("formatTimeSpan with the `%d` format reads the days part, including when there isn't one:"),
      code(`int(formatTimeSpan(dateDifference(variables('Start'), variables('End')), '%d'))`),
      p("To show a duration to a person, format it whole, such as `formatTimeSpan(span, 'g')`. For maths, [ticks](/expressions/ticks) gives a number you can divide however you like.")
    ),
    section(
      "which",
      "dateDifference or ticks?",
      table(
        ["You want", "Use"],
        ["A readable duration in an email", "dateDifference, with formatTimeSpan"],
        ["Days as a number for a condition", "ticks"],
        ["Hours or minutes as a number", "ticks"]
      )
    )
  ],
  faqs: [
    { question: "What does dateDifference return in Power Automate?", answer: "A time span as text, in the form days.hours:minutes:seconds, such as 1268.00:00:00. It's negative when the start date is later than the end date." },
    { question: "How do I get just the days from dateDifference?", answer: "Use int(formatTimeSpan(dateDifference(start, end), '%d')), or calculate with ticks instead." }
  ],
  relatedExpressions: ["ticks", "formatdatetime", "add-sub-mul-div", "startofday-startofmonth"],
  relatedGuides: ["power-automate-time-zones-convert-format-dates"],
  relatedErrors: [],
  relatedPatterns: [],
  relatedTools: ["power-automate-expression-builder"],
  sources: [
    wdlRef("dateDifference", "dateDifference() in the workflow expression reference"),
    wdlRef("formatTimeSpan", "formatTimeSpan() in the workflow expression reference")
  ]
};

export const getFutureTimeExpression: ExpressionPage = {
  slug: "getfuturetime-getpasttime",
  name: "getFutureTime and getPastTime",
  category: "Dates and times",
  title: "getFutureTime and getPastTime in Power Automate",
  description: "How getFutureTime and getPastTime return the current time plus or minus a number of days, hours, weeks or months in Power Automate, and how they compare with addDays(utcNow()).",
  keywords: ["Power Automate getFutureTime", "getPastTime", "7 days ago Power Automate", "Power Automate date in future", "Power Automate last 30 days"],
  published,
  updated: published,
  quickAnswer: "getFutureTime(5, 'Day') returns the time five days from now, and getPastTime(30, 'Day') the time thirty days ago, both in UTC. The unit can be 'Second', 'Minute', 'Hour', 'Day', 'Week', 'Month' or 'Year', and an optional format comes last. They're shorthand for addToTime(utcNow(), ...) and subtractFromTime(utcNow(), ...).",
  syntax: `getFutureTime(<interval>, '<timeUnit>', '<format>'?)
getPastTime(<interval>, '<timeUnit>', '<format>'?)`,
  parameters: [
    ["`interval`", "Required", "How many units, as a whole number."],
    ["`timeUnit`", "Required", "`'Second'`, `'Minute'`, `'Hour'`, `'Day'`, `'Week'`, `'Month'` or `'Year'`."],
    ["`format`", "Optional", "A .NET date format for the result."]
  ],
  returns: "A string.",
  watchOut: "Both start from now in UTC. For a range in your own time zone, start from a converted time with addToTime instead.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`getFutureTime(5, 'Day')                  // 5 days from now
getFutureTime(5, 'Day', 'D')             // e.g. Monday, December 7, 2026
getPastTime(1, 'Week', 'yyyy-MM-dd')     // a week ago
getPastTime(3, 'Month')                  // 3 months ago`)
    ),
    section(
      "filter",
      "Items changed in the last 7 days",
      code(`Modified ge '@{getPastTime(7, 'Day', 'yyyy-MM-ddTHH:mm:ssZ')}'`),
      p("Put this in the Filter Query of Get items. The same pattern works for Dataverse with `modifiedon`.")
    ),
    section(
      "compare",
      "Compared with addDays",
      table(
        ["This", "Is the same as"],
        ["`getFutureTime(7, 'Day')`", "`addDays(utcNow(), 7)`"],
        ["`getPastTime(7, 'Day')`", "`addDays(utcNow(), -7)`"],
        ["`getFutureTime(1, 'Month')`", "`addToTime(utcNow(), 1, 'Month')`"]
      )
    )
  ],
  faqs: [
    { question: "How do I get the date 30 days ago in Power Automate?", answer: "getPastTime(30, 'Day', 'yyyy-MM-dd'), or addDays(utcNow(), -30, 'yyyy-MM-dd')." },
    { question: "Can getFutureTime start from a date other than now?", answer: "No. It always starts from the current time. Use addToTime(yourDate, interval, unit) for any other starting date." }
  ],
  relatedExpressions: ["adddays-addhours", "addtotime-subtractfromtime", "utcnow", "formatdatetime"],
  relatedGuides: ["power-automate-filter-query-by-date"],
  relatedErrors: [],
  relatedPatterns: [],
  relatedTools: ["power-automate-expression-builder"],
  sources: [wdlRef("getFutureTime", "getFutureTime() in the workflow expression reference"), wdlRef("getPastTime", "getPastTime() in the workflow expression reference")]
};

export const parseDateTimeExpression: ExpressionPage = {
  slug: "parsedatetime",
  name: "parseDateTime",
  category: "Dates and times",
  title: "parseDateTime in Power Automate: read dates in any format",
  description: "How the parseDateTime expression reads UK-style, European and custom date text into a standard timestamp in Power Automate, using a locale and an optional format.",
  keywords: ["Power Automate parseDateTime", "convert dd/MM/yyyy to date Power Automate", "string to date Power Automate", "UK date format Power Automate", "parse date text"],
  published,
  updated: published,
  quickAnswer: "parseDateTime('20/10/2014', 'en-GB') reads date text written in the locale's style and returns a standard timestamp, 2014-10-20T00:00:00.0000000. Add a format for layouts no locale uses: parseDateTime('21052019', 'fr-fr', 'ddMMyyyy'). Use it before formatDateTime or addDays when dates come from forms, emails or files in a non-US layout.",
  syntax: "parseDateTime('<timestamp>', '<locale>'?, '<format>'?)",
  parameters: [
    ["`timestamp`", "Required", "The date as text."],
    ["`locale`", "Optional", "The culture the text is written in, such as `'en-GB'`. Defaults to `en-us`."],
    ["`format`", "Optional", "The exact layout of the text, such as `'ddMMyyyy'`."]
  ],
  returns: "A string in ISO 8601 format.",
  watchOut: "Without a locale, the text is read as US style, so `05/06/2026` becomes 6 May, not 5 June.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`parseDateTime('20/10/2014', 'fr-fr')               // 2014-10-20T00:00:00.0000000
parseDateTime('20 octobre 2010', 'fr-FR')          // 2010-10-20T00:00:00.0000000
parseDateTime('21052019', 'fr-fr', 'ddMMyyyy')     // 2019-05-21T00:00:00.0000000
parseDateTime('20190521', 'fr-fr', 'yyyyMMdd')     // 2019-05-21T00:00:00.0000000`)
    ),
    section(
      "save",
      "Save a typed UK date to SharePoint",
      code(`formatDateTime(parseDateTime(triggerBody()?['StartDate'], 'en-GB'), 'yyyy-MM-dd')`),
      p("SharePoint and Dataverse accept `yyyy-MM-dd`, so this avoids the [ISO 8601 format error](/errors/datetime-string-must-match-iso-8601-format).")
    )
  ],
  faqs: [
    { question: "How do I convert a dd/MM/yyyy string to a date in Power Automate?", answer: "Use parseDateTime(text, 'en-GB'), or give the layout exactly with parseDateTime(text, 'en-GB', 'dd/MM/yyyy')." },
    { question: "What does parseDateTime return?", answer: "A timestamp in ISO 8601 format, such as 2019-05-21T00:00:00.0000000, which every other date function can read." }
  ],
  relatedExpressions: ["formatdatetime", "converttimezone", "adddays-addhours"],
  relatedGuides: ["power-automate-time-zones-convert-format-dates"],
  relatedErrors: ["datetime-string-must-match-iso-8601-format"],
  relatedPatterns: ["power-automate-compose-date-formatting"],
  relatedTools: ["power-automate-expression-builder"],
  sources: [wdlRef("parseDateTime", "parseDateTime() in the workflow expression reference"), customFormats]
};

export const dateExpressions: ExpressionPage[] = [
  utcNowExpression,
  formatDateTimeExpression,
  addDaysExpression,
  addToTimeExpression,
  convertTimeZoneExpression,
  startOfExpression,
  dayOfWeekExpression,
  ticksExpression,
  dateDifferenceExpression,
  getFutureTimeExpression,
  parseDateTimeExpression
];
