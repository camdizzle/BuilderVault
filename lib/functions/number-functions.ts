import { canvasDoc, code, note, p, section, table, ul } from "../guides/types";
import { fxRef, type FunctionPage } from "./types";

// Checked on 2026-12-02 against Microsoft's Power Fx reference pages for Value/Decimal/Float, IsNumeric,
// Round/RoundUp/RoundDown/Int/Trunc, Mod, Abs/Exp/Ln/Power/Log/Sqrt, Rand/RandBetween, Shuffle, the trig functions
// and Dec2Hex/Hex2Dec (including their "applies to" tables), and the canvas app delegation overview.

const published = "2026-12-02";
const category = "Numbers and maths" as const;
const delegationDoc = canvasDoc("delegation-overview", "Understand delegation in a canvas app");

export const valueFunction: FunctionPage = {
  slug: "value",
  name: "Value, Decimal and Float",
  category,
  title: "Value in Power Apps: convert text to a number",
  description: "How the Power Fx Value function turns text into a number, how the user's language changes commas and points, what it does with currency and percent signs, and how to handle text that isn't a number.",
  keywords: ["Power Apps Value function", "Power Apps convert text to number", "Power Apps string to number", "Power Apps Value returns error", "Power Apps decimal separator"],
  published,
  updated: published,
  quickAnswer: "Value(Text) converts text such as \"42\" or \"1,234.50\" to a number. It reads the text in the user's language, so a comma can be a thousands separator or a decimal point; pass a language tag such as \"en-US\" as the second argument to fix it. It ignores the local currency symbol, divides by 100 when the text ends in %, and accepts scientific notation such as \"12e3\". Text that isn't a number gives an error, so wrap it in IfError or check it with IsNumeric.",
  syntax: `Value( Text [, LanguageTag ] )
Float( Text [, LanguageTag ] )
Decimal( Text [, LanguageTag ] )`,
  arguments: [
    ["`Text`", "Required", "The text to convert. Also accepts a Boolean (true is 1), a date, or a Dynamic value from ParseJSON."],
    ["`LanguageTag`", "Optional", "The language to read the text in, such as `\"en-US\"` or `\"de-DE\"`. The user's language if you leave it out."]
  ],
  returns: "A number. In canvas apps, Value returns a Float. Microsoft lists Float for canvas apps and Decimal for other Power Fx hosts such as Dataverse formula columns.",
  usableIn: "Any formula",
  delegation: "Converting a column with Value isn't delegated. Convert the value you compare with, not the column.",
  sections: [
    section(
      "examples",
      "Examples (user language en-US)",
      code(`Value("123.456")            // 123.456
Value("123,456")            // 123456, comma is a thousands separator in en-US
Value("123,456", "es-ES")   // 123.456, comma is the decimal point in Spanish
Value("12.34%")             // 0.1234
Value("$ 12.34")            // 12.34, the local currency symbol is ignored
Value("24e3")               // 24000
Value(true)                 // 1
Value("abc")                // error`)
    ),
    section(
      "inputs",
      "Numbers from text inputs",
      p("A classic text input's `Text` is always text. Convert it before doing maths or saving it to a number column. Setting the input's Format to Number stops letters being typed but doesn't change the type."),
      code(`// Save a typed quantity, defaulting to 0 when the box is empty or wrong
Patch(
    Orders,
    Defaults(Orders),
    { Quantity: IfError(Value(txtQty.Text), 0) }
)

// Disable the save button until the input is a positive number
If(IsNumeric(txtQty.Text) && Value(txtQty.Text) > 0, DisplayMode.Edit, DisplayMode.Disabled)`),
      note("The modern Number input control returns a number in its `Value` property, so it needs no conversion.")
    ),
    section(
      "flows",
      "Numbers from flows and JSON",
      p("Flows often return everything as text. With ParseJSON, Value converts a JSON number or numeric text. Microsoft warns that language formats matter when exchanging data with other systems, so pass `\"en-US\"` when the text always uses a point as the decimal separator."),
      code(`Value(varFlowResult.total, "en-US")
Value(ParseJSON(varJson).amount)`)
    ),
    section(
      "mistakes",
      "Common mistakes",
      ul(
        "**Relying on the user's language for data from elsewhere.** \"1.500\" is one and a half in the US and fifteen hundred in Germany. Pass a language tag.",
        "**Forgetting empty inputs.** Decide what an empty box means. `If(IsBlank(txtQty.Text), 0, Value(txtQty.Text))` saves 0 instead of an empty value.",
        "**Wrapping a text column in Value inside Filter.** It isn't delegated. Store numbers in a number column."
      )
    )
  ],
  faqs: [
    { question: "How do I convert text to a number in Power Apps?", answer: "Use Value(Text). Pass a language tag as the second argument if the text uses a different decimal separator from the user's language." },
    { question: "Why does Value return an error?", answer: "The text isn't a valid number, for example it contains letters or two decimal points. Wrap it in IfError to give a fallback, or test it with IsNumeric first." },
    { question: "How do I convert a number to text in Power Apps?", answer: "Use Text(Number, Format), or join it to text with &, as in \"Total: \" & Amount." }
  ],
  relatedFunctions: ["isnumeric", "text", "round", "iferror", "coalesce"],
  relatedGuides: ["power-apps-form-validation", "power-apps-parsejson-dynamic-values"],
  relatedErrors: ["invalid-argument-type-expecting-text-value-power-apps", "incompatible-types-for-comparison-power-apps"],
  relatedPatterns: [],
  relatedTools: ["power-fx-formatter"],
  sources: [fxRef("function-value", "Decimal, Float and Value functions"), delegationDoc]
};

export const isNumericFunction: FunctionPage = {
  slug: "isnumeric",
  name: "IsNumeric",
  category,
  title: "IsNumeric in Power Apps: check that text is a number",
  description: "How the Power Fx IsNumeric function tests whether a value is a number, how to use it to validate text inputs, and where IsMatch is the better check.",
  keywords: ["Power Apps IsNumeric", "Power Apps check if number", "Power Apps validate number input", "Power Apps only numbers text input"],
  published,
  updated: published,
  quickAnswer: "IsNumeric(Value) returns true when the value is a number or text that can be read as one, such as \"42\" or \"3.5\", and false for text such as \"A\" or \"1+1\". Use it to check a text input before converting it with Value, so a typing mistake shows a message instead of an error. For stricter rules, such as whole numbers only or exactly six digits, use IsMatch.",
  syntax: `IsNumeric( Value )`,
  arguments: [
    ["`Value`", "Required", "The value to test."]
  ],
  returns: "A Boolean, true or false.",
  usableIn: "Any formula",
  delegation: "Use it on values in the app, not on columns inside Filter.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`IsNumeric(1)        // true
IsNumeric("1")      // true
IsNumeric("A")      // false
IsNumeric(1 + 1)    // true
IsNumeric("1+1")    // false`)
    ),
    section(
      "validate",
      "Validate a text input",
      code(`// Border colour of txtAmount
If(!IsBlank(txtAmount.Text) && !IsNumeric(txtAmount.Text), Color.Red, Color.Gray)

// Error label under the box
If(!IsBlank(txtAmount.Text) && !IsNumeric(txtAmount.Text), "Enter a number, such as 125.50", "")`)
    ),
    section(
      "ismatch",
      "When to use IsMatch instead",
      table(
        ["Rule", "Formula"],
        ["Any number", "`IsNumeric(txt.Text)`"],
        ["Whole number only", "`IsMatch(txt.Text, \"\\d+\")`"],
        ["Exactly six digits", "`IsMatch(txt.Text, \"\\d{6}\")`"],
        ["Up to two decimal places", "`IsMatch(txt.Text, \"\\d+(\\.\\d{1,2})?\")`"]
      ),
      p("IsMatch checks the whole text by default, so these patterns reject anything extra. Test patterns in the regex tester before using them.")
    ),
    section(
      "mistakes",
      "Common mistakes",
      ul(
        "**Treating blank as invalid.** Check for blank separately, so an empty optional field isn't flagged.",
        "**Assuming IsNumeric means \"safe for Value\" in every language.** Value reads separators in the user's language. If the text comes from another system, pass a language tag to Value too."
      )
    )
  ],
  faqs: [
    { question: "How do I check if a value is a number in Power Apps?", answer: "Use IsNumeric(Value). It returns true for numbers and for text that can be read as a number." },
    { question: "How do I allow only numbers in a Power Apps text input?", answer: "Set the classic text input's Format property to TextFormat.Number, and validate with IsNumeric or IsMatch before saving." }
  ],
  relatedFunctions: ["value", "ismatch", "isblank"],
  relatedGuides: ["power-apps-form-validation"],
  relatedErrors: [],
  relatedPatterns: ["validate-power-apps-form-with-ismatch"],
  relatedTools: ["power-fx-regex-tester", "power-fx-formatter"],
  sources: [fxRef("function-isnumeric", "IsNumeric function"), fxRef("function-ismatch", "IsMatch, Match and MatchAll functions")]
};

export const roundFunction: FunctionPage = {
  slug: "round",
  name: "Round, RoundUp, RoundDown, Int and Trunc",
  category,
  title: "Round, RoundUp and RoundDown in Power Apps: round numbers",
  description: "How the Power Fx Round, RoundUp, RoundDown, Int and Trunc functions round to decimal places or whole numbers, how they treat negative numbers, and when to round versus format.",
  keywords: ["Power Apps Round", "Power Apps RoundUp", "Power Apps RoundDown", "Power Apps two decimal places", "Power Apps Int function", "Power Apps Trunc"],
  published,
  updated: published,
  quickAnswer: "Round(Number, Places) rounds to that many decimal places, rounding a 5 away from zero. RoundUp always rounds away from zero and RoundDown always towards zero. A Places of 0 gives a whole number and a negative Places rounds to tens or hundreds. Int(Number) rounds down to the next lower whole number and Trunc(Number) just drops the decimals, which only differ for negative numbers: Int(-4.3) is -5 and Trunc(-4.3) is -4.",
  syntax: `Round( Number, DecimalPlaces )
RoundUp( Number, DecimalPlaces )
RoundDown( Number, DecimalPlaces )
Int( Number )
Trunc( Number )`,
  arguments: [
    ["`Number`", "Required", "The number to round. A single-column table of numbers returns a table."],
    ["`DecimalPlaces`", "Required (Round, RoundUp, RoundDown)", "Positive for decimal places, 0 for a whole number, negative for tens (-1), hundreds (-2) and so on."]
  ],
  returns: "A number, or a single-column table of numbers.",
  usableIn: "Any formula",
  delegation: "Not delegated on a column. Round values in the app, or store the rounded value.",
  sections: [
    section(
      "table",
      "How each one rounds",
      table(
        ["X", "Round(X, 0)", "RoundUp(X, 0)", "RoundDown(X, 0)", "Int(X)", "Trunc(X)"],
        ["7.9", "8", "8", "7", "7", "7"],
        ["7.5", "8", "8", "7", "7", "7"],
        ["7.1", "7", "8", "7", "7", "7"],
        ["-7.1", "-7", "-8", "-7", "-8", "-7"],
        ["-7.5", "-8", "-8", "-7", "-8", "-7"]
      )
    ),
    section(
      "examples",
      "Examples",
      code(`Round(430.125, 2)        // 430.13
RoundDown(430.128, 2)    // 430.12
Round(12.37, -1)         // 10
RoundUp(14, -1)          // 20, up to the next ten

// Hours from minutes, to one decimal place
Round(DateDiff(Start, End, TimeUnit.Minutes) / 60, 1)

// VAT at 20%, rounded to pence
Round(ThisItem.Net * 0.2, 2)`)
    ),
    section(
      "round-or-format",
      "Round or format?",
      p("Round changes the value. `Text(Value, \"0.00\")` only changes how it looks. Round when the rounded figure is what you save or add up, such as tax on each line. Format when only the display should be rounded, so totals are worked out from the exact numbers."),
      note("Adding up rounded line totals and rounding the exact total can differ by a penny. Decide which one your invoice uses, and do the same everywhere.")
    ),
    section(
      "mistakes",
      "Common mistakes",
      ul(
        "**Forgetting the second argument.** Round needs DecimalPlaces. `Round(2.5)` is an error; use `Round(2.5, 0)`.",
        "**Using Int on negative numbers expecting Trunc.** Int(-4.3) is -5.",
        "**Rounding text.** Convert text inputs with Value first."
      )
    )
  ],
  faqs: [
    { question: "How do I round to 2 decimal places in Power Apps?", answer: "Use Round(Number, 2). To only show two decimals without changing the value, use Text(Number, \"0.00\")." },
    { question: "How do I always round up in Power Apps?", answer: "Use RoundUp(Number, 0) for a whole number, or RoundUp(Number, Places) for decimals." },
    { question: "What is the difference between Int and Trunc?", answer: "They differ only for negative numbers. Int rounds down to the lower whole number (Int(-4.3) is -5); Trunc removes the decimals (Trunc(-4.3) is -4)." }
  ],
  relatedFunctions: ["text", "mod", "value", "sum"],
  relatedGuides: ["power-fx-text-function-format-dates-numbers-currency"],
  relatedErrors: ["invalid-number-of-arguments-power-apps"],
  relatedPatterns: ["calculate-totals-gallery-collection"],
  relatedTools: ["power-fx-formatter"],
  sources: [fxRef("function-round", "Int, Round, RoundDown, RoundUp and Trunc functions")]
};

export const modFunction: FunctionPage = {
  slug: "mod",
  name: "Mod",
  category,
  title: "Mod in Power Apps: the remainder after dividing",
  description: "How the Power Fx Mod function returns the remainder of a division, how it treats negative numbers, and everyday uses such as alternating row colours, hours and minutes, and even or odd checks.",
  keywords: ["Power Apps Mod", "Power Apps remainder", "Power Apps even or odd", "Power Apps alternate row color gallery", "Power Apps minutes to hours and minutes"],
  published,
  updated: published,
  quickAnswer: "Mod(Number, Divisor) returns what's left after dividing Number by Divisor, so Mod(25, 4) is 1. The result takes the sign of the divisor, so Mod(-25, 4) is 3. Use it to test for even numbers, split minutes into hours and minutes, and alternate colours in a gallery.",
  syntax: `Mod( Number, Divisor )`,
  arguments: [
    ["`Number`", "Required", "The number to divide."],
    ["`Divisor`", "Required", "The number to divide by."]
  ],
  returns: "A number with the same sign as the divisor.",
  usableIn: "Any formula",
  delegation: "Microsoft lists Mod among the functions that don't delegate.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`Mod(25, 4)       // 1
Mod(25, -4)      // -3
Mod(-25, -4)     // -1
Mod(-25, 4)      // 3
Mod(10, 2) = 0   // true, 10 is even`)
    ),
    section(
      "uses",
      "Everyday uses",
      code(`// 135 minutes as "2h 15m"
RoundDown(varMinutes / 60, 0) & "h " & Mod(varMinutes, 60) & "m"

// Alternate gallery row colours (TemplateFill)
// Galleries don't number rows, so number them first:
// Items: ForAll(Sequence(CountRows(colItems)), Patch(Index(colItems, Value), { RowNo: Value }))
If(Mod(ThisItem.RowNo, 2) = 0, RGBA(245, 245, 245, 1), Color.White)

// Every 10th record
Filter(colReadings, Mod(ReadingNo, 10) = 0)`)
    ),
    section(
      "mistakes",
      "Common mistakes",
      ul(
        "**Expecting the sign of the first number.** Power Fx, like Excel, gives the remainder the sign of the divisor.",
        "**Dividing by zero.** `Mod(5, 0)` returns an error. Check the divisor first.",
        "**Using Mod on a column inside Filter on a large list.** It isn't delegated."
      )
    )
  ],
  faqs: [
    { question: "How do I check if a number is even in Power Apps?", answer: "Mod(Number, 2) = 0 is true for even numbers." },
    { question: "How do I convert minutes to hours and minutes in Power Apps?", answer: "Hours are RoundDown(Minutes / 60, 0) and the remaining minutes are Mod(Minutes, 60)." }
  ],
  relatedFunctions: ["round", "sequence", "dateadd-datediff"],
  relatedGuides: [],
  relatedErrors: [],
  relatedPatterns: ["power-apps-gallery-pagination-next-previous"],
  relatedTools: ["power-fx-formatter"],
  sources: [fxRef("function-mod", "Mod function"), delegationDoc]
};

export const mathFunction: FunctionPage = {
  slug: "abs-sqrt-power-log",
  name: "Abs, Sqrt, Power, Exp, Ln and Log",
  category,
  title: "Abs, Sqrt, Power and Log in Power Apps: maths functions",
  description: "How the Power Fx Abs, Sqrt, Power, Exp, Ln and Log functions work, with examples for differences, compound growth and distances, and what they return for impossible inputs.",
  keywords: ["Power Apps Abs", "Power Apps Sqrt", "Power Apps Power function", "Power Apps exponent", "Power Apps Log", "Power Apps absolute value"],
  published,
  updated: published,
  quickAnswer: "Abs(Number) drops the minus sign. Sqrt(Number) is the square root. Power(Base, Exponent) raises a number to a power, the same as the ^ operator. Exp(Number) is e to that power, Ln(Number) the natural logarithm, and Log(Number, Base) the logarithm in any base, 10 if you leave it out. A square root or logarithm of a negative number returns blank, not an error.",
  syntax: `Abs( Number )    Sqrt( Number )    Exp( Number )    Ln( Number )
Power( Base, Exponent )
Log( Number [, Base ] )`,
  arguments: [
    ["`Number`", "Required", "The number to work on. Abs, Sqrt, Exp and Ln also take a single-column table."],
    ["`Base`, `Exponent`", "Required (Power)", "The number to raise and the power to raise it to."],
    ["`Base`", "Optional (Log)", "The base of the logarithm. 10 if you leave it out."]
  ],
  returns: "A number. Blank when the answer isn't defined, such as `Sqrt(-1)`.",
  usableIn: "Any formula",
  delegation: "Not delegated on columns.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`Abs(-55)          // 55
Sqrt(9)           // 3
Power(5, 3)       // 125, same as 5 ^ 3
Exp(2)            // 7.389056...
Ln(100)           // 4.605170...
Log(100)          // 2
Log(64, 2)        // 6
Sqrt(-4)          // Blank`)
    ),
    section(
      "uses",
      "Everyday uses",
      code(`// How far off budget, ignoring direction
Abs(ThisItem.Actual - ThisItem.Budget)

// Compound growth: 5% a year for 3 years
ThisItem.Amount * Power(1.05, 3)

// Straight-line distance between two points on a screen
Sqrt(Power(x2 - x1, 2) + Power(y2 - y1, 2))`),
      p("For distances between map locations, the straight-line formula isn't accurate. Use the haversine formula with the trigonometry functions, or a mapping connector.")
    ),
    section(
      "mistakes",
      "Common mistakes",
      ul(
        "**Expecting an error for negative square roots.** You get blank. Check with `IsBlank` or make the input positive with Abs.",
        "**Using `**` for powers.** Power Fx uses `^` or Power.",
        "**Treating Log without a base as natural log.** Log defaults to base 10. Use Ln for base e."
      )
    )
  ],
  faqs: [
    { question: "How do I get an absolute value in Power Apps?", answer: "Use Abs(Number). Abs(-12) returns 12." },
    { question: "How do I raise a number to a power in Power Apps?", answer: "Use Power(Base, Exponent) or the ^ operator: Power(2, 8) and 2 ^ 8 both return 256." }
  ],
  relatedFunctions: ["round", "trig-functions", "sum"],
  relatedGuides: [],
  relatedErrors: [],
  relatedPatterns: [],
  relatedTools: ["power-fx-formatter"],
  sources: [fxRef("function-numericals", "Abs, Exp, Ln, Power, Log and Sqrt functions")]
};

export const randFunction: FunctionPage = {
  slug: "rand-randbetween-shuffle",
  name: "Rand, RandBetween and Shuffle",
  category,
  title: "Rand, RandBetween and Shuffle in Power Apps: random numbers and order",
  description: "How the Power Fx Rand and RandBetween functions make random numbers, how Shuffle puts a table in random order, and why a random number in a label doesn't change until something else does.",
  keywords: ["Power Apps random number", "Power Apps RandBetween", "Power Apps Rand", "Power Apps Shuffle", "Power Apps random record", "Power Apps random order gallery"],
  published,
  updated: published,
  quickAnswer: "Rand() returns a random number from 0 up to, but not including, 1. RandBetween(Bottom, Top) returns a random whole number from Bottom to Top, including both. Shuffle(Table) returns the same records in a random order, so First(Shuffle(Table)) picks a random record. In a label they're worked out once; in a button's OnSelect they run again each time.",
  syntax: `Rand()
RandBetween( Bottom, Top )
Shuffle( Table )`,
  arguments: [
    ["`Bottom`, `Top`", "Required (RandBetween)", "The smallest and largest whole numbers it can return. Top must be at least Bottom."],
    ["`Table`", "Required (Shuffle)", "The table to put in random order."]
  ],
  returns: "`Rand` returns a number from 0 to just under 1. `RandBetween` returns a whole number. `Shuffle` returns a table with the same columns and rows.",
  usableIn: "Any formula",
  delegation: "Microsoft lists Rand among the functions that don't delegate. Shuffle works on the rows in the app, up to the data row limit for a data source.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`Rand()                          // e.g. 0.874252
RandBetween(1, 6)               // a dice roll
Int(Rand() * 100)               // 0 to 99
First(Shuffle(colQuestions))    // one random question
FirstN(Shuffle(colQuestions), 5) // five different random questions`)
    ),
    section(
      "when-it-changes",
      "When the random value changes",
      p("Rand and RandBetween are volatile, but a formula only runs again when something it uses changes. A label set to `RandBetween(1, 6)` keeps the same number until the app reloads. Put the call in a button's OnSelect and store the result to roll again on each press."),
      code(`// btnRoll.OnSelect
Set(varRoll, RandBetween(1, 6))

// 20 random numbers in a collection
ClearCollect(colRandom, ForAll(Sequence(20), RandBetween(1, 100)))`)
    ),
    section(
      "quiz",
      "A random quiz without repeats",
      code(`// When the quiz starts
ClearCollect(colQuiz, FirstN(Shuffle(Questions), 10));
Set(varQ, 1)

// Question label
Index(colQuiz, varQ).Prompt`),
      note("Shuffle a collection rather than a large data source. On a data source, only the rows within the data row limit are shuffled, so some records can never be picked.")
    ),
    section(
      "mistakes",
      "Common mistakes",
      ul(
        "**Using Rand for anything security-related.** Microsoft describes these as pseudo-random. Don't use them for passwords or tokens. GUID() is better for unique IDs.",
        "**Expecting RandBetween to give decimals.** It returns whole numbers. Use `Rand() * (Top - Bottom) + Bottom` for decimals.",
        "**Calling RandBetween twice for \"different\" numbers.** Two calls can return the same value. Shuffle a Sequence to get distinct numbers: `FirstN(Shuffle(Sequence(50)), 5)`."
      )
    )
  ],
  faqs: [
    { question: "How do I generate a random number in Power Apps?", answer: "Use RandBetween(Bottom, Top) for a whole number in a range, or Rand() for a decimal from 0 to just under 1." },
    { question: "How do I pick a random record in Power Apps?", answer: "Use First(Shuffle(Table)). For several different records, use FirstN(Shuffle(Table), N)." },
    { question: "Why does my random number not change in Power Apps?", answer: "A formula only runs again when something it depends on changes. Set the value in a button's OnSelect with Set to get a new number on each press." }
  ],
  relatedFunctions: ["sequence", "first-last", "set", "forall"],
  relatedGuides: [],
  relatedErrors: [],
  relatedPatterns: ["sequence-function-generate-rows-power-apps"],
  relatedTools: ["power-fx-formatter"],
  sources: [fxRef("function-rand", "Rand and RandBetween functions"), fxRef("function-shuffle", "Shuffle function"), delegationDoc]
};

export const trigFunction: FunctionPage = {
  slug: "trig-functions",
  name: "Sin, Cos, Tan, Pi, Degrees, Radians and inverses",
  category,
  title: "Trigonometry in Power Apps: Sin, Cos, Tan, Pi, Degrees and Radians",
  description: "How the Power Fx trigonometry functions work in radians, how to convert with Degrees and Radians, and a worked example that calculates the distance between two GPS locations.",
  keywords: ["Power Apps Sin Cos", "Power Apps Pi", "Power Apps Radians Degrees", "Power Apps distance between two locations", "Power Apps haversine", "Power Apps Atan2"],
  published,
  updated: published,
  quickAnswer: "Sin, Cos, Tan and Cot take an angle in radians, and Asin, Acos, Atan, Acot and Atan2 return one. Convert with Radians(Degrees) and Degrees(Radians), and get π with Pi(). Inverse functions return blank when the input is out of range. The most common real use in apps is the distance between two GPS points, which needs Sin, Cos and Atan2.",
  syntax: `Sin( Radians )   Cos( Radians )   Tan( Radians )   Cot( Radians )
Asin( Number )   Acos( Number )   Atan( Number )   Acot( Number )
Atan2( X, Y )
Degrees( Radians )   Radians( Degrees )   Pi()`,
  arguments: [
    ["`Radians`", "Required", "An angle in radians. Most functions also take a single-column table."],
    ["`Number`", "Required (inverses)", "The value to find the angle of."],
    ["`X`, `Y`", "Required (Atan2)", "Coordinates. Note the order: X first, then Y, as in Excel."],
    ["`Degrees`", "Required (Radians)", "An angle in degrees."]
  ],
  returns: "A number, or blank when the result isn't defined.",
  usableIn: "Any formula",
  delegation: "Not delegated on columns.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`Pi()                     // 3.141592...
Radians(180)             // 3.141592...
Degrees(Pi() / 2)        // 90
Sin(Radians(30))         // 0.5
Tan(Radians(45))         // 1
Atan2(4, 4)              // 0.785398..., 45 degrees
Acos(2)                  // Blank, out of range`)
    ),
    section(
      "distance",
      "Distance between two GPS points",
      p("The haversine formula gives the distance along the earth's surface. This returns kilometres between the user's location and a site. Location needs the device's permission."),
      code(`With(
    {
        lat1: Radians(Location.Latitude),
        lat2: Radians(ThisItem.Latitude),
        dLat: Radians(ThisItem.Latitude - Location.Latitude),
        dLon: Radians(ThisItem.Longitude - Location.Longitude)
    },
    With(
        { a: Power(Sin(dLat / 2), 2) + Cos(lat1) * Cos(lat2) * Power(Sin(dLon / 2), 2) },
        6371 * 2 * Atan2(Sqrt(1 - a), Sqrt(a))
    )
)`),
      note("Power Fx's Atan2 takes X then Y, the reverse of many programming languages. That's why the arguments above are `Sqrt(1 - a), Sqrt(a)`.")
    ),
    section(
      "mistakes",
      "Common mistakes",
      ul(
        "**Passing degrees.** `Sin(30)` is the sine of 30 radians. Use `Sin(Radians(30))`.",
        "**Swapping Atan2's arguments.** X comes first in Power Fx.",
        "**Sorting a large list by distance.** The calculation can't be delegated. Filter to a rough area first, then sort the result."
      )
    )
  ],
  faqs: [
    { question: "Does Power Apps use degrees or radians?", answer: "Radians. Convert with Radians(Degrees) before calling Sin, Cos or Tan, and with Degrees(Radians) after an inverse function." },
    { question: "How do I calculate the distance between two locations in Power Apps?", answer: "Use the haversine formula with Sin, Cos, Atan2 and Sqrt, as in the example on this page. Multiply by 6371 for kilometres or 3959 for miles." }
  ],
  relatedFunctions: ["abs-sqrt-power-log", "with", "round"],
  relatedGuides: ["power-apps-map-location-address-input"],
  relatedErrors: [],
  relatedPatterns: [],
  relatedTools: ["power-fx-formatter"],
  sources: [fxRef("function-trig", "Trigonometry functions"), fxRef("signals", "Location, Acceleration, Compass and other signals")]
};

export const hexFunction: FunctionPage = {
  slug: "dec2hex-hex2dec",
  name: "Dec2Hex and Hex2Dec",
  category,
  title: "Dec2Hex and Hex2Dec in Power Apps: hexadecimal conversion",
  description: "How the Power Fx Dec2Hex and Hex2Dec functions convert between numbers and hexadecimal text, how to pad with leading zeros, and their range limits.",
  keywords: ["Power Apps Dec2Hex", "Power Apps Hex2Dec", "Power Apps hexadecimal", "Power Apps hex color to RGB"],
  published,
  updated: published,
  quickAnswer: "Dec2Hex(Number) turns a whole number into hexadecimal text using 0 to 9 and uppercase A to F, and Hex2Dec(Text) turns hexadecimal text back into a number. Dec2Hex(Number, Places) pads with leading zeros to that many characters. Both work with 40-bit numbers, so the range is -549755813888 to 549755813887, and out-of-range values or invalid characters give an error.",
  syntax: `Dec2Hex( Number [, Places ] )
Hex2Dec( HexText )`,
  arguments: [
    ["`Number`", "Required (Dec2Hex)", "The number to convert. Decimals are dropped, as Trunc would."],
    ["`Places`", "Optional (Dec2Hex)", "How many characters to return, padding with zeros. Ignored for negative numbers. An error if the result doesn't fit."],
    ["`HexText`", "Required (Hex2Dec)", "Up to 10 hexadecimal characters, upper or lower case."]
  ],
  returns: "`Dec2Hex` returns text. `Hex2Dec` returns a number. Both also take a single-column table.",
  usableIn: "Any formula",
  delegation: "Use on values, not columns inside Filter.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`Dec2Hex(165)          // "A5"
Dec2Hex(45780, 6)     // "00B2D4"
Dec2Hex(-1)           // "FFFFFFFFFF", two's complement
Hex2Dec("A5")         // 165
Hex2Dec("c8d")        // 3213, lower case is fine
Hex2Dec("43j")        // error, j isn't hexadecimal`)
    ),
    section(
      "colours",
      "Hex colour codes",
      p("To use a colour code such as #0F6CBD, ColorValue reads it directly, so you don't need Hex2Dec. Hex2Dec helps when you need the red, green and blue numbers themselves, for example to lighten a brand colour."),
      code(`ColorValue("#0F6CBD")

// Red, green and blue parts of a hex colour
With(
    { hex: Mid(varBrand, 2) },
    {
        R: Hex2Dec(Left(hex, 2)),
        G: Hex2Dec(Mid(hex, 3, 2)),
        B: Hex2Dec(Right(hex, 2))
    }
)

// Back to a hex code
"#" & Dec2Hex(r, 2) & Dec2Hex(g, 2) & Dec2Hex(b, 2)`)
    ),
    section(
      "mistakes",
      "Common mistakes",
      ul(
        "**Passing more than 10 characters to Hex2Dec.** It returns an error, so 32-character GUIDs can't be converted this way.",
        "**Expecting lowercase output.** Dec2Hex returns uppercase. Wrap it in Lower if you need lowercase."
      )
    )
  ],
  faqs: [
    { question: "How do I convert a number to hex in Power Apps?", answer: "Use Dec2Hex(Number). Add a second argument to pad with zeros, as in Dec2Hex(10, 2), which returns \"0A\"." },
    { question: "How do I use a hex colour in Power Apps?", answer: "Use ColorValue(\"#RRGGBB\"). Hex2Dec is only needed if you want the separate red, green and blue numbers." }
  ],
  relatedFunctions: ["text", "left-mid-right"],
  relatedGuides: [],
  relatedErrors: [],
  relatedPatterns: [],
  relatedTools: ["power-apps-color-token-generator"],
  sources: [fxRef("function-hexdec", "Dec2Hex and Hex2Dec functions"), fxRef("function-colors", "Color enumeration and ColorFade, ColorValue and RGBA functions")]
};

export const numberFunctions: FunctionPage[] = [
  valueFunction,
  isNumericFunction,
  roundFunction,
  modFunction,
  mathFunction,
  randFunction,
  trigFunction,
  hexFunction
];
