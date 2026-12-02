import { canvasDoc, code, note, p, section, table, ul } from "../guides/types";
import { fxRef, type FunctionPage } from "./types";

// Checked on 2026-12-02 against Microsoft's Power Fx reference pages for Left/Mid/Right, Len, Lower/Upper/Proper,
// Trim/TrimEnds, Replace/Substitute, Find, StartsWith/EndsWith, Char/UniChar and EncodeHTML/EncodeUrl/PlainText,
// the canvas app delegation overview, and the SharePoint and Dataverse connector delegation tables.

const published = "2026-12-02";
const category = "Text" as const;
const delegationDoc = canvasDoc("delegation-overview", "Understand delegation in a canvas app");

export const leftMidRightFunction: FunctionPage = {
  slug: "left-mid-right",
  name: "Left, Mid and Right",
  category,
  title: "Left, Mid and Right in Power Apps: take part of a text string",
  description: "How the Power Fx Left, Mid and Right functions take characters from the start, middle or end of text, how to combine them with Find to cut text at a character, and what they do with blanks and short strings.",
  keywords: ["Power Apps Left function", "Power Apps Mid function", "Power Apps Right function", "Power Apps substring", "Power Apps get text before character", "Power Apps first characters of text"],
  published,
  updated: published,
  quickAnswer: "Left(Text, N) returns the first N characters, Right(Text, N) the last N, and Mid(Text, Start, N) returns N characters starting at position Start, where the first character is position 1. Leave out N in Mid to take everything from Start to the end. Ask for more characters than the text has and you get as many as there are, not an error. To cut at a character such as @ or a space, find its position with Find first.",
  syntax: `Left( Text, NumberOfCharacters )
Mid( Text, StartingPosition [, NumberOfCharacters ] )
Right( Text, NumberOfCharacters )`,
  arguments: [
    ["`Text`", "Required", "The text to take characters from. A single-column table of text also works, and returns a table."],
    ["`StartingPosition`", "Required (Mid)", "Where to start. The first character is 1, not 0."],
    ["`NumberOfCharacters`", "Required (Left, Right), optional (Mid)", "How many characters to return. In Mid, leave it out to take the rest of the text."]
  ],
  returns: "Text. If you pass a single-column table, a single-column table with a `Value` column.",
  usableIn: "Any formula",
  delegation: "Not in Microsoft's general list of delegable functions. The Dataverse connector page says Dataverse can delegate Left, Mid and Right on text columns. SharePoint can't, so use `StartsWith` there. Check for the warning in your own app.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`Left("INV-2026-0042", 3)        // "INV"
Right("INV-2026-0042", 4)       // "0042"
Mid("INV-2026-0042", 5, 4)      // "2026"
Mid("INV-2026-0042", 10)        // "0042", from position 10 to the end
Left("Hi", 10)                  // "Hi", no error when the text is shorter`),
      p("Each function also takes a single-column table and works on every row. `Left(ShowColumns(Requests, Title), 20)` returns the first 20 characters of every title as a table with a `Value` column.")
    ),
    section(
      "cut-at-character",
      "Cut text at a character",
      p("Most real uses need the position of a character, such as the @ in an email address or the first space in a name. Find gives that position. Wrap the result so text without the character doesn't cause an error."),
      code(`// The part of an email address before the @
With(
    { at: Find("@", User().Email) },
    If(IsBlank(at), User().Email, Left(User().Email, at - 1))
)

// The first word of a name
Left(txtName.Text, Coalesce(Find(" ", txtName.Text), Len(txtName.Text) + 1) - 1)

// Everything after the first hyphen
Mid("INV-2026-0042", Find("-", "INV-2026-0042") + 1)   // "2026-0042"`),
      p("For text after the **last** delimiter, such as a file name at the end of a path, splitting is simpler than counting positions: `Last(Split(ThisItem.Path, \"/\")).Value`. For text that follows a pattern, `Match` with a regular expression is clearer still.")
    ),
    section(
      "padding",
      "Pad a number with leading zeros",
      p("`Right` is the usual way to pad. Put zeros in front, then keep as many characters as you need. `Text` with a format code does the same for numbers."),
      code(`Right("00000" & 42, 5)     // "00042"
Text(42, "00000")          // "00042"`)
    ),
    section(
      "mistakes",
      "Common mistakes",
      ul(
        "**Counting from 0.** The first character is position 1. `Mid(\"ABC\", 0, 1)` doesn't return \"A\".",
        "**Using Find's result without checking it.** Find returns blank when the character isn't there, and `Left(Text, Blank() - 1)` asks for -1 characters. Check with `IsBlank` or give a fallback with `Coalesce`.",
        "**Mid's third argument is a length, not an end position.** `Mid(Text, 5, 8)` returns 8 characters starting at 5, not characters 5 to 8.",
        "**Using Left inside Filter on SharePoint.** It isn't delegated, so only the first 500 rows (or your data row limit) are checked. Use `StartsWith(Title, \"INV\")` instead, which SharePoint can delegate."
      )
    )
  ],
  faqs: [
    { question: "How do I get the first few characters of text in Power Apps?", answer: "Use Left(Text, N). For example, Left(ThisItem.Title, 3) returns the first three characters. If the text is shorter than N, you get the whole text." },
    { question: "How do I get the text before a character in Power Apps?", answer: "Find the character's position with Find, then take the characters before it with Left: Left(Text, Find(\"@\", Text) - 1). Check that Find didn't return blank first, because the character might not be there." },
    { question: "Does Power Apps have a Substring function?", answer: "Mid is the substring function. Mid(Text, Start, Length) returns Length characters starting at position Start, counting from 1." }
  ],
  relatedFunctions: ["find", "len", "split", "ismatch", "replace-substitute"],
  relatedGuides: ["power-apps-split-concat-substitute-text"],
  relatedErrors: ["invalid-argument-type-expecting-text-value-power-apps"],
  relatedPatterns: ["extract-text-with-match-matchall-power-apps"],
  relatedTools: ["power-fx-formatter"],
  sources: [fxRef("function-left-mid-right", "Left, Mid and Right functions"), delegationDoc]
};

export const lenFunction: FunctionPage = {
  slug: "len",
  name: "Len",
  category,
  title: "Len in Power Apps: count the characters in text",
  description: "How the Power Fx Len function counts characters, how to use it for character limits and validation, what it returns for blanks, and why it can't filter large data sources.",
  keywords: ["Power Apps Len function", "Power Apps length of text", "Power Apps character count", "Power Apps character limit text input", "Power Apps check text is empty"],
  published,
  updated: published,
  quickAnswer: "Len(Text) returns the number of characters in the text, including spaces. Len of a blank value or an empty string is 0. Use it to show a character count, to stop people saving text that is too long, and to work out positions for Left, Mid and Right. Len isn't delegated, so don't use it inside Filter on a large SharePoint or Dataverse table.",
  syntax: `Len( Text )`,
  arguments: [
    ["`Text`", "Required", "The text to measure. A single-column table of text returns a table of lengths."]
  ],
  returns: "A whole number. For a single-column table, a single-column table of numbers in a `Value` column.",
  usableIn: "Any formula",
  delegation: "Not delegated to SharePoint or Dataverse. Inside Filter it only checks the rows already downloaded, up to your data row limit.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`Len("Hello world")       // 11, the space counts
Len("")                  // 0
Len(Blank())             // 0
Len("  padded  ")        // 10, spaces at the ends count too
Len(Trim("  padded  "))  // 6`)
    ),
    section(
      "character-limit",
      "Show a character count and enforce a limit",
      p("A text input's `MaxLength` property stops people typing past a limit. Len lets you show how much room is left and disable the save button when a field is too short or too long."),
      code(`// Label under the text input
Len(txtSummary.Text) & " / 250"

// Turn the counter red near the limit
If(Len(txtSummary.Text) > 230, Color.Red, Color.Gray)

// Save button DisplayMode
If(
    Len(Trim(txtSummary.Text)) >= 10 && Len(txtSummary.Text) <= 250,
    DisplayMode.Edit,
    DisplayMode.Disabled
)`),
      note("Match the limit to the column. A SharePoint single line of text holds 255 characters, so a longer value fails when you save it. A multiple lines of text column is the usual home for longer text.")
    ),
    section(
      "empty-check",
      "Len or IsBlank for empty text",
      p("`Len(Trim(txtName.Text)) = 0` treats text that is only spaces as empty, which `IsBlank(txtName.Text)` does not. It's a good test for required fields typed by people. For data from a data source, `IsBlank` is usually what you want, because it also catches blank values that aren't text.")
    ),
    section(
      "mistakes",
      "Common mistakes",
      ul(
        "**Filtering a big list by length.** `Filter(Requests, Len(Notes) > 0)` isn't delegated. For SharePoint, `Notes <> Blank()` is closer to what you want, though SharePoint doesn't delegate `<>` on text either. A Yes/No column set when the item is saved is often the reliable answer.",
        "**Forgetting that spaces count.** Trim the text first when checking that someone actually typed something.",
        "**Expecting Len to count words.** Count words with `CountRows(Split(Trim(Text), \" \"))`, and check for empty text first so a blank field isn't counted as one word."
      )
    )
  ],
  faqs: [
    { question: "How do I get the length of a string in Power Apps?", answer: "Use Len(Text). It returns the number of characters, including spaces. Len of a blank value is 0." },
    { question: "How do I limit the number of characters in a Power Apps text input?", answer: "Set the text input's MaxLength property to the limit. To show a counter, put Len(TextInput1.Text) in a label." },
    { question: "Is Len delegable in Power Apps?", answer: "No. Len isn't delegated to SharePoint or Dataverse, so inside Filter it only checks the rows the app has downloaded." }
  ],
  relatedFunctions: ["left-mid-right", "trim", "isblank", "find"],
  relatedGuides: ["power-apps-form-validation", "power-apps-split-concat-substitute-text"],
  relatedErrors: ["delegation-warning-might-not-work-correctly-on-large-data-sets"],
  relatedPatterns: ["validate-power-apps-form-with-ismatch"],
  relatedTools: ["power-fx-formatter", "power-apps-delegation-checker"],
  sources: [fxRef("function-len", "Len function"), canvasDoc("connections/connection-common-data-service", "Dataverse connector: delegable functions")]
};

export const lowerUpperProperFunction: FunctionPage = {
  slug: "lower-upper-proper",
  name: "Lower, Upper and Proper",
  category,
  title: "Lower, Upper and Proper in Power Apps: change the case of text",
  description: "How the Power Fx Lower, Upper and Proper functions convert text to lowercase, uppercase or title case, how to compare text without worrying about case, and where these functions stop delegation.",
  keywords: ["Power Apps Upper function", "Power Apps Lower function", "Power Apps Proper function", "Power Apps title case", "Power Apps case insensitive compare", "Power Apps capitalize first letter"],
  published,
  updated: published,
  quickAnswer: "Lower(Text) makes every letter lowercase, Upper(Text) makes every letter uppercase, and Proper(Text) capitalises the first letter of each word and lowercases the rest. Characters that aren't letters stay as they are. They're most often used to tidy what people type before saving it, and to compare text regardless of case. Proper lowercases letters inside words, so McDonald becomes Mcdonald.",
  syntax: `Lower( Text )
Upper( Text )
Proper( Text )`,
  arguments: [
    ["`Text`", "Required", "The text to convert. A single-column table of text returns a table."]
  ],
  returns: "Text, or a single-column table of text with a `Value` column.",
  usableIn: "Any formula",
  delegation: "The Dataverse connector page lists Upper and Lower as delegable on text columns. Microsoft's general list and SharePoint don't, so on SharePoint, convert the value you compare with rather than the column.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`Lower("Jane.Doe@Contoso.com")   // "jane.doe@contoso.com"
Upper("inv-0042")               // "INV-0042"
Proper("JANE DOE")              // "Jane Doe"
Proper("McDonald")              // "Mcdonald"`)
    ),
    section(
      "tidy-input",
      "Tidy text before you save it",
      p("Changing case on the way in keeps data consistent, which makes later filtering and grouping easier. Email addresses are a common case: store them in lowercase so the same person isn't counted twice."),
      code(`Patch(
    Contacts,
    Defaults(Contacts),
    {
        Email: Lower(Trim(txtEmail.Text)),
        'Full Name': Proper(Trim(txtName.Text)),
        'Reference Code': Upper(txtCode.Text)
    }
)`),
      note("Be careful with Proper on names. It turns McDonald into Mcdonald and van der Berg into Van Der Berg. If people type their own names, saving them as typed is often kinder than \"fixing\" them.")
    ),
    section(
      "compare",
      "Compare text without worrying about case",
      p("Lowering both sides of a comparison is the simplest way to match regardless of case in the app. The `in` operator and `StartsWith` already ignore case, so you don't need Lower with those."),
      code(`// In the app, after the data is loaded
If(Lower(txtAnswer.Text) = Lower(varExpected), "Correct", "Try again")

// Inside a Filter: change the value, not the column
Filter(Contacts, Email = Lower(txtSearch.Text))`),
      p("The second formula works because the emails were saved in lowercase. Wrapping the column, as in `Lower(Email) = ...`, stops delegation on SharePoint.")
    ),
    section(
      "mistakes",
      "Common mistakes",
      ul(
        "**Wrapping a column in Lower inside Filter on SharePoint.** Only the downloaded rows are searched. Store the value in one case, or use `StartsWith` or `in`, which ignore case already.",
        "**Using Proper on codes and acronyms.** `Proper(\"NHS trust\")` gives \"Nhs Trust\".",
        "**Expecting Upper to change the display only.** It changes the value. To show text in capitals without changing it, convert it in the label's Text property, not in the saved record."
      )
    )
  ],
  faqs: [
    { question: "How do I make text uppercase in Power Apps?", answer: "Use Upper(Text). For example, Upper(TextInput1.Text) returns the typed text in capitals." },
    { question: "How do I capitalize the first letter of each word in Power Apps?", answer: "Use Proper(Text). It capitalises the first letter of each word and lowercases the rest, so \"jANE dOE\" becomes \"Jane Doe\"." },
    { question: "How do I capitalize only the first letter of a sentence?", answer: "Combine Upper and Lower: Upper(Left(Text, 1)) & Lower(Mid(Text, 2)). Proper would capitalise every word." },
    { question: "How do I do a case-insensitive comparison in Power Apps?", answer: "Lower both sides, as in Lower(A) = Lower(B). The in operator and StartsWith are already case-insensitive." }
  ],
  relatedFunctions: ["trim", "left-mid-right", "search", "startswith-endswith"],
  relatedGuides: ["power-apps-split-concat-substitute-text"],
  relatedErrors: ["delegation-warning-might-not-work-correctly-on-large-data-sets"],
  relatedPatterns: ["power-apps-search-with-multiple-fields"],
  relatedTools: ["power-fx-formatter", "power-apps-delegation-checker"],
  sources: [fxRef("function-lower-upper-proper", "Lower, Upper and Proper functions"), canvasDoc("connections/connection-common-data-service", "Dataverse connector: delegable functions")]
};

export const trimFunction: FunctionPage = {
  slug: "trim",
  name: "Trim and TrimEnds",
  category,
  title: "Trim and TrimEnds in Power Apps: remove extra spaces",
  description: "How the Power Fx Trim and TrimEnds functions remove spaces from text, the difference between them, why TrimEnds can be delegated when Trim can't, and how to remove line breaks too.",
  keywords: ["Power Apps Trim", "Power Apps TrimEnds", "Power Apps remove spaces", "Power Apps remove leading and trailing spaces", "Power Apps remove line breaks"],
  published,
  updated: published,
  quickAnswer: "Trim(Text) removes spaces from the start and end and turns runs of spaces between words into single spaces, the same as Trim in Excel. TrimEnds(Text) only removes spaces from the start and end, and leaves the spaces between words alone. Trim text that people type before you save or compare it. Neither removes line breaks or tabs; use Substitute for those.",
  syntax: `Trim( Text )
TrimEnds( Text )`,
  arguments: [
    ["`Text`", "Required", "The text to clean. A single-column table of text returns a table."]
  ],
  returns: "Text, or a single-column table of text with a `Value` column.",
  usableIn: "Any formula",
  delegation: "TrimEnds is in Microsoft's list of functions that can be delegated inside Filter, but the Dataverse connector page says Dataverse doesn't support it. Trim isn't delegated. Trim the value you compare with, not the column.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`Trim("   Hello     World   ")       // "Hello World"
TrimEnds("   Hello     World   ")   // "Hello     World"
Trim("")                            // ""
Len(Trim("   "))                    // 0`)
    ),
    section(
      "which",
      "Which one to use",
      table(
        ["Function", "Start and end", "Between words", "Use it for"],
        ["`Trim`", "Removed", "Reduced to one space", "Names, titles and anything people type"],
        ["`TrimEnds`", "Removed", "Left as they are", "Text where the spacing matters, such as fixed-width codes or formatted notes"]
      )
    ),
    section(
      "before-save",
      "Clean input before saving and comparing",
      p("A stray space at the end of a typed value is invisible but breaks lookups, duplicate checks and filters later. Trimming when you save prevents that."),
      code(`// Save
Patch(Suppliers, Defaults(Suppliers), { Title: Trim(txtSupplier.Text) })

// Check for a duplicate before saving
If(
    !IsBlank(LookUp(Suppliers, Title = Trim(txtSupplier.Text))),
    Notify("That supplier already exists.", NotificationType.Warning),
    Patch(Suppliers, Defaults(Suppliers), { Title: Trim(txtSupplier.Text) })
)`)
    ),
    section(
      "line-breaks",
      "Remove line breaks and tabs",
      p("Trim only removes the space character. Text pasted from email or Excel can also carry line breaks and tabs, which you remove with Substitute and the Char function."),
      code(`// Replace line breaks and tabs with spaces, then trim
Trim(
    Substitute(
        Substitute(Substitute(txtNotes.Text, Char(13), ""), Char(10), " "),
        Char(9), " "
    )
)`)
    ),
    section(
      "mistakes",
      "Common mistakes",
      ul(
        "**Trimming the column in a Filter.** `Filter(Suppliers, Trim(Title) = ...)` isn't delegated. Trim when you save, then compare as normal.",
        "**Expecting Trim to remove non-breaking spaces.** Text copied from web pages can contain `Char(160)`. Replace it with `Substitute(Text, Char(160), \" \")` before trimming.",
        "**Checking a collection in the Collections view.** The Collections view hides extra spaces, so text can look trimmed when it isn't. Check with `Len`."
      )
    )
  ],
  faqs: [
    { question: "What is the difference between Trim and TrimEnds in Power Apps?", answer: "Trim removes spaces at the start and end and reduces spaces between words to one. TrimEnds only removes spaces at the start and end." },
    { question: "How do I remove all spaces from text in Power Apps?", answer: "Use Substitute(Text, \" \", \"\"). Trim keeps single spaces between words." },
    { question: "Does Trim remove line breaks in Power Apps?", answer: "No. Replace them with Substitute, using Char(10) for a line feed and Char(13) for a carriage return." }
  ],
  relatedFunctions: ["replace-substitute", "len", "lower-upper-proper", "char-unichar"],
  relatedGuides: ["power-apps-split-concat-substitute-text", "power-apps-form-validation"],
  relatedErrors: [],
  relatedPatterns: ["power-apps-search-with-multiple-fields"],
  relatedTools: ["power-fx-formatter"],
  sources: [fxRef("function-trim", "Trim and TrimEnds functions"), delegationDoc, canvasDoc("connections/connection-common-data-service", "Dataverse connector: delegable functions")]
};

export const replaceSubstituteFunction: FunctionPage = {
  slug: "replace-substitute",
  name: "Replace and Substitute",
  category,
  title: "Replace and Substitute in Power Apps: swap part of a text string",
  description: "How the Power Fx Substitute function replaces matching text and Replace replaces text by position, how to replace only one occurrence, remove characters, and replace several things at once.",
  keywords: ["Power Apps Substitute", "Power Apps Replace function", "Power Apps replace text", "Power Apps remove characters from text", "Power Apps replace multiple characters"],
  published,
  updated: published,
  quickAnswer: "Substitute(Text, Old, New) finds Old in the text and swaps it for New, every time it appears unless you give a fourth argument saying which occurrence. Replace(Text, Start, Count, New) ignores what the text says and swaps Count characters starting at position Start. Use Substitute when you know what to replace and Replace when you know where. To remove characters, substitute them with an empty string.",
  syntax: `Substitute( Text, OldText, NewText [, InstanceNumber ] )
Replace( Text, StartingPosition, NumberOfCharacters, NewText )`,
  arguments: [
    ["`Text`", "Required", "The text to change. A single-column table of text returns a table."],
    ["`OldText`", "Required (Substitute)", "The text to look for. The match is case-sensitive."],
    ["`NewText`", "Required", "What to put in its place. It can be a different length, or `\"\"` to remove."],
    ["`InstanceNumber`", "Optional (Substitute)", "Which occurrence to replace, counting from 1. Leave it out to replace all of them."],
    ["`StartingPosition`", "Required (Replace)", "Where to start, counting from 1."],
    ["`NumberOfCharacters`", "Required (Replace)", "How many characters to take out before inserting `NewText`."]
  ],
  returns: "Text, or a single-column table of text with a `Value` column.",
  usableIn: "Any formula",
  delegation: "The Dataverse connector page lists Replace and Substitute as delegable on text columns. Other sources don't delegate them, so on SharePoint use them on values, not on columns inside Filter.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`Substitute("Sales Data", "Sales", "Cost")        // "Cost Data"
Substitute("Quarter 1, 2011", "1", "2")          // "Quarter 2, 2022", every match
Substitute("Quarter 1, 2011", "1", "2", 1)       // "Quarter 2, 2011", first match only
Substitute("(555) 123-4567", "-", "")            // "(555) 1234567"
Replace("abcdefghijk", 6, 5, "*")                // "abcde*k"
Replace("2019", 3, 2, "20")                      // "2020"`)
    ),
    section(
      "several",
      "Replace or remove several things at once",
      p("Nest Substitute calls, one for each thing to change. Format the formula so each level is on its own line, or it gets hard to read quickly."),
      code(`// Keep only the digits of a phone number
Substitute(
    Substitute(
        Substitute(
            Substitute(txtPhone.Text, " ", ""),
            "-", ""
        ),
        "(", ""
    ),
    ")", ""
)`),
      p("For anything longer, a regular expression is shorter: `Concat(MatchAll(txtPhone.Text, \"\\d\"), FullMatch)` keeps every digit and drops everything else.")
    ),
    section(
      "html-email",
      "Line breaks in emails and HTML",
      p("A multi-line text input uses line breaks, but an HTML email ignores them. Substitute them with `<br>` before sending."),
      code(`Office365Outlook.SendEmailV2(
    varManager.Mail,
    "New request: " & txtTitle.Text,
    Substitute(EncodeHTML(txtDetails.Text), Char(10), "<br>")
)`),
      note("EncodeHTML first, then add the `<br>` tags. Doing it the other way round would encode your tags as text.")
    ),
    section(
      "mistakes",
      "Common mistakes",
      ul(
        "**Expecting Substitute to ignore case.** `Substitute(\"Hello\", \"hello\", \"Hi\")` changes nothing. Lower the text first if case doesn't matter, or use a regular expression.",
        "**Using Replace when the position can move.** Replace counts characters, so if the text before the part you want changes length, it replaces the wrong characters. Substitute or Find plus Replace is safer.",
        "**Writing an Excel-style SUBSTITUTE with a cell range.** In Power Fx the first argument is text or a single-column table, not a column of a multi-column table. Use ForAll or AddColumns to change a column in every row."
      )
    )
  ],
  faqs: [
    { question: "What is the difference between Replace and Substitute in Power Apps?", answer: "Substitute replaces text that matches what you give it. Replace replaces a number of characters at a position, whatever they are." },
    { question: "How do I remove a character from text in Power Apps?", answer: "Substitute it with an empty string: Substitute(Text, \"-\", \"\")." },
    { question: "How do I replace only the first occurrence in Power Apps?", answer: "Give Substitute a fourth argument of 1: Substitute(Text, Old, New, 1). Use 2 for the second occurrence, and so on." }
  ],
  relatedFunctions: ["find", "trim", "split", "ismatch", "char-unichar"],
  relatedGuides: ["power-apps-split-concat-substitute-text", "power-apps-send-email-office-365-outlook"],
  relatedErrors: [],
  relatedPatterns: ["extract-text-with-match-matchall-power-apps"],
  relatedTools: ["power-fx-formatter", "power-fx-regex-tester"],
  sources: [fxRef("function-replace-substitute", "Replace and Substitute functions"), fxRef("function-encode-decode", "EncodeHTML, EncodeUrl and PlainText functions")]
};

export const findFunction: FunctionPage = {
  slug: "find",
  name: "Find",
  category,
  title: "Find in Power Apps: get the position of text inside other text",
  description: "How the Power Fx Find function returns where one piece of text starts inside another, why it's case-sensitive, what it returns when there's no match, and how to use it to test whether text contains something.",
  keywords: ["Power Apps Find function", "Power Apps position of character", "Power Apps contains text", "Power Apps indexOf", "Power Apps find text in string"],
  published,
  updated: published,
  quickAnswer: "Find(FindText, WithinText) returns the position where FindText first appears in WithinText, counting from 1, or blank when it isn't there. It's case-sensitive. A third argument sets where to start looking, which is how you find the second occurrence. To test whether text contains something regardless of case, the in operator is simpler: \"world\" in \"Hello World\" is true.",
  syntax: `Find( FindText, WithinText [, StartingPosition ] )`,
  arguments: [
    ["`FindText`", "Required", "The text to look for."],
    ["`WithinText`", "Required", "The text to search in."],
    ["`StartingPosition`", "Optional", "The position to start searching from. 1 if you leave it out."]
  ],
  returns: "A whole number, the position of the first match. Blank if there's no match.",
  usableIn: "Any formula",
  delegation: "Not delegated. To search a column in a data source, use `StartsWith`, the `in` operator or `Search`, depending on what your source can delegate.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`Find("World", "Hello World")                  // 7
Find("world", "Hello World")                  // Blank, the match is case-sensitive
Find("World", "Hello World, Hello World", 10) // 20, starts looking at position 10
Find("Mars", "Hello World")                   // Blank`)
    ),
    section(
      "contains",
      "Does the text contain something?",
      table(
        ["You want", "Use", "Case"],
        ["True or false", "`\"urgent\" in Lower(ThisItem.Title)` or `\"urgent\" in ThisItem.Title`", "`in` ignores case"],
        ["True or false, matching case", "`\"URGENT\" exactin ThisItem.Title`", "Case-sensitive"],
        ["The position", "`Find(\"URGENT\", ThisItem.Title)`", "Case-sensitive"],
        ["True or false, with a pattern", "`IsMatch(ThisItem.Title, \"urgent\", MatchOptions.Contains & MatchOptions.IgnoreCase)`", "Your choice"]
      ),
      p("`!IsBlank(Find(...))` works as a contains test too, but `in` reads better and ignores case.")
    ),
    section(
      "second",
      "Find the second occurrence",
      p("Start the second search one character after the first match."),
      code(`With(
    { first: Find("-", "INV-2026-0042") },
    Find("-", "INV-2026-0042", first + 1)
)   // 9`)
    ),
    section(
      "mistakes",
      "Common mistakes",
      ul(
        "**Treating a missing match as 0.** Find returns blank, not 0 or -1, so `Find(...) > 0` is false for no match but arithmetic on the result can give odd values. Test with `IsBlank`.",
        "**Forgetting it's case-sensitive.** Lower both arguments, or use `in`, if case shouldn't matter.",
        "**Using Find in a Filter on a large list.** It runs on the downloaded rows only. `Search` or `in` delegate on some sources; check the delegation warning."
      )
    )
  ],
  faqs: [
    { question: "How do I check if text contains a word in Power Apps?", answer: "Use the in operator: \"word\" in TextValue returns true or false and ignores case. Use exactin to match case." },
    { question: "What does Find return if the text isn't found?", answer: "Blank. Check the result with IsBlank before using it in arithmetic or with Left and Mid." },
    { question: "Is Find case-sensitive in Power Apps?", answer: "Yes. Wrap both arguments in Lower to ignore case." }
  ],
  relatedFunctions: ["left-mid-right", "replace-substitute", "search", "ismatch", "startswith-endswith"],
  relatedGuides: ["power-apps-split-concat-substitute-text", "power-fx-lookup-vs-filter-vs-search"],
  relatedErrors: [],
  relatedPatterns: ["extract-text-with-match-matchall-power-apps"],
  relatedTools: ["power-fx-formatter", "power-fx-regex-tester"],
  sources: [fxRef("function-find", "Find function"), fxRef("operators", "Operators: in and exactin")]
};

export const startsWithFunction: FunctionPage = {
  slug: "startswith-endswith",
  name: "StartsWith and EndsWith",
  category,
  title: "StartsWith and EndsWith in Power Apps: delegable text search",
  description: "How the Power Fx StartsWith and EndsWith functions test the start or end of text, why StartsWith is the search to use on large SharePoint lists, and how they compare with Search and the in operator.",
  keywords: ["Power Apps StartsWith", "Power Apps EndsWith", "Power Apps delegable search SharePoint", "Power Apps search gallery large list", "StartsWith delegation"],
  published,
  updated: published,
  quickAnswer: "StartsWith(Text, Start) is true when the text begins with Start, and EndsWith(Text, End) is true when it ends with End. Both ignore case on sources that do by default, such as SharePoint, Dataverse, SQL Server and collections. An empty second argument returns true, so an empty search box shows every record. StartsWith is the one search that SharePoint delegates, which makes it the usual choice for searching large lists.",
  syntax: `StartsWith( Text, StartText )
EndsWith( Text, EndText )`,
  arguments: [
    ["`Text`", "Required", "The text to test, usually a column inside Filter."],
    ["`StartText`, `EndText`", "Required", "The text to look for at the start or end. An empty string returns true."]
  ],
  returns: "A Boolean, true or false.",
  usableIn: "Any formula",
  delegation: "StartsWith is delegated by SharePoint, Dataverse and SQL Server. EndsWith is in Microsoft's general list, but isn't in the SharePoint or Dataverse delegation tables, so check for the warning.",
  sections: [
    section(
      "examples",
      "Examples",
      code(`StartsWith("Hello World", "hello")   // true, case is ignored
EndsWith("Hello World", "world")     // true
StartsWith("Good bye", "bye")        // false
StartsWith("Anything", "")           // true`)
    ),
    section(
      "search-box",
      "Search a large list from a text box",
      p("Put StartsWith in a gallery's Items property. Because the empty string returns true, the gallery shows everything until someone types."),
      code(`// Delegable on SharePoint and Dataverse
Filter(
    Requests,
    StartsWith(Title, txtSearch.Text) || StartsWith('Requester Email', txtSearch.Text)
)`),
      note("SharePoint doesn't delegate StartsWith on the sub-fields of choice or lookup columns, such as `Status.Value`. Filter those with `=` instead.")
    ),
    section(
      "compare",
      "StartsWith, Search or in",
      table(
        ["Option", "Matches", "SharePoint", "Dataverse"],
        ["`StartsWith(Title, txt)`", "The start of the text", "Delegated", "Delegated"],
        ["`txt in Title`", "Anywhere in the text", "Not delegated", "Delegated"],
        ["`Search(Table, txt, Title)`", "Anywhere, in one or more columns", "Not delegated", "Delegated on text columns"]
      ),
      p("On SharePoint, StartsWith is the trade-off: people have to type the start of the word, but the search covers the whole list. On Dataverse, `in` or Search finds text anywhere and still delegates.")
    ),
    section(
      "mistakes",
      "Common mistakes",
      ul(
        "**Expecting StartsWith to match a word in the middle.** \"Smith\" won't find \"Jane Smith\". Search on separate first and last name columns, or use Dataverse with `in`.",
        "**Wrapping the column in Lower or Trim.** That stops delegation, and StartsWith already ignores case.",
        "**Searching a number column.** StartsWith needs text. Filter numbers with `=` or a range."
      )
    )
  ],
  faqs: [
    { question: "Is StartsWith delegable in SharePoint?", answer: "Yes, on text columns. It isn't delegated on the sub-fields of choice and lookup columns." },
    { question: "Is StartsWith case-sensitive in Power Apps?", answer: "No, on sources that ignore case by default, which include SharePoint, Dataverse, SQL Server and collections." },
    { question: "How do I search for text anywhere in a SharePoint column?", answer: "Search and the in operator aren't delegated to SharePoint, so they only check the downloaded rows. StartsWith is delegated but only matches the beginning. For large lists, consider a search column of keywords, or Dataverse." }
  ],
  relatedFunctions: ["search", "filter", "find", "lower-upper-proper"],
  relatedGuides: ["power-apps-searchable-filterable-gallery-sharepoint", "power-apps-delegation-sharepoint", "power-fx-lookup-vs-filter-vs-search"],
  relatedErrors: ["delegation-warning-might-not-work-correctly-on-large-data-sets"],
  relatedPatterns: ["avoid-delegation-warnings-sharepoint-filters", "power-apps-search-with-multiple-fields"],
  relatedTools: ["gallery-search-filter-builder", "power-apps-delegation-checker"],
  sources: [fxRef("function-startswith", "EndsWith and StartsWith functions"), canvasDoc("connections/connection-sharepoint-online", "SharePoint connector: delegable functions"), canvasDoc("connections/connection-common-data-service", "Dataverse connector: delegable functions")]
};

export const charFunction: FunctionPage = {
  slug: "char-unichar",
  name: "Char and UniChar",
  category,
  title: "Char and UniChar in Power Apps: line breaks, quotes and symbols",
  description: "How the Power Fx Char and UniChar functions turn character codes into text, the codes makers use most (line break, tab, quote), and how to put symbols and emoji in labels.",
  keywords: ["Power Apps Char function", "Power Apps new line", "Power Apps line break in text", "Power Apps Char(10)", "Power Apps UniChar", "Power Apps double quote in string"],
  published,
  updated: published,
  quickAnswer: "Char(Code) returns the ASCII character for a code, and UniChar(Code) returns the Unicode character. The common ones are Char(10) for a line break, Char(9) for a tab, and Char(34) for a double quote. UniChar gives you symbols such as UniChar(10003) for a tick. In a label, a line break shows when the label's text wraps, so Char(10) is the usual way to put text on separate lines.",
  syntax: `Char( CharacterCode )
UniChar( UnicodeCode )`,
  arguments: [
    ["`CharacterCode`", "Required (Char)", "An ASCII code. A single-column table of codes returns a table."],
    ["`UnicodeCode`", "Required (UniChar)", "A Unicode code point, written in decimal. A single-column table returns a table."]
  ],
  returns: "Text, or a single-column table of text.",
  usableIn: "Any formula",
  delegation: "Doesn't depend on a data source. The result is a constant, so it doesn't stop delegation.",
  sections: [
    section(
      "codes",
      "Codes you'll use",
      table(
        ["Formula", "Gives", "Typical use"],
        ["`Char(10)`", "Line feed (new line)", "Line breaks in labels and multi-line text"],
        ["`Char(13)`", "Carriage return", "Removing Windows line breaks with Substitute"],
        ["`Char(9)`", "Tab", "Splitting text pasted from Excel"],
        ["`Char(34)`", "Double quote \"", "Building JSON or CSV by hand"],
        ["`Char(160)`", "Non-breaking space", "Cleaning text copied from web pages"],
        ["`UniChar(10003)`", "✓", "Tick in a status label"],
        ["`UniChar(9888)`", "⚠", "Warning symbol"],
        ["`UniChar(8226)`", "•", "Bullet before list items"]
      )
    ),
    section(
      "line-breaks",
      "Put text on separate lines",
      code(`// A label with three lines
"Requested by: " & ThisItem.Requester.DisplayName & Char(10) &
"Due: " & Text(ThisItem.DueDate, "dd mmm yyyy") & Char(10) &
"Status: " & ThisItem.Status.Value

// A bulleted list from a table
Concat(colTasks, UniChar(8226) & " " & Title, Char(10))`)
    ),
    section(
      "quotes",
      "Quotes inside text",
      p("Inside a Power Fx string, write a double quote as two double quotes. `Char(34)` does the same thing and is easier to read when you build JSON or CSV."),
      code(`"She said ""yes"""                      // She said "yes"
Char(34) & ThisItem.Title & Char(34)     // "Title in quotes"`),
      note("To build JSON from a record or table, use the JSON function instead of joining quotes yourself. It escapes everything correctly.")
    ),
    section(
      "mistakes",
      "Common mistakes",
      ul(
        "**Using `\\n` for a new line.** Power Fx doesn't support escape sequences. Use Char(10).",
        "**Splitting pasted lines on Char(10) only.** Text from Windows often has Char(13) & Char(10). Remove Char(13) first or you get a hidden character at the end of each line.",
        "**Using Char for codes above 255.** Char is for ASCII. Use UniChar for symbols and emoji."
      )
    )
  ],
  faqs: [
    { question: "How do I add a new line in Power Apps text?", answer: "Join Char(10) between the parts: \"Line one\" & Char(10) & \"Line two\". The label needs to be tall enough, with wrapping on, to show both lines." },
    { question: "How do I put a double quote in a Power Apps string?", answer: "Write two double quotes inside the string, as in \"Say \"\"hi\"\"\", or join Char(34)." },
    { question: "What is the difference between Char and UniChar?", answer: "Char takes an ASCII code and UniChar takes a Unicode code point. Use UniChar for symbols and characters outside basic ASCII." }
  ],
  relatedFunctions: ["concat", "replace-substitute", "split", "trim"],
  relatedGuides: ["power-apps-split-concat-substitute-text"],
  relatedErrors: [],
  relatedPatterns: ["power-apps-accessible-status-text"],
  relatedTools: ["power-fx-formatter"],
  sources: [fxRef("function-char", "Char and UniChar functions")]
};

export const encodeFunction: FunctionPage = {
  slug: "encodeurl-encodehtml-plaintext",
  name: "EncodeUrl, EncodeHTML and PlainText",
  category,
  title: "EncodeUrl, EncodeHTML and PlainText in Power Apps",
  description: "How the Power Fx EncodeUrl function makes text safe for links, EncodeHTML makes it safe inside HTML, and PlainText strips tags from rich text, with examples for Launch, HTML emails and SharePoint rich text columns.",
  keywords: ["Power Apps EncodeUrl", "Power Apps EncodeHTML", "Power Apps PlainText", "Power Apps strip HTML tags", "Power Apps Launch URL parameters", "Power Apps rich text to plain text"],
  published,
  updated: published,
  quickAnswer: "EncodeUrl(Text) replaces characters that would break a web address, such as spaces, & and #, with % codes, so you can put text in a link. EncodeHTML(Text) replaces <, > and & so text shows as text inside HTML instead of being read as tags. PlainText(Text) does the opposite: it removes HTML tags from rich text, such as a SharePoint enhanced rich text column, so it can go in a label or a plain email.",
  syntax: `EncodeUrl( Text )
EncodeHTML( Text )
PlainText( Text )`,
  arguments: [
    ["`Text`", "Required", "The text to encode, or the HTML to strip."]
  ],
  returns: "Text.",
  usableIn: "Any formula",
  delegation: "Use these on values, not on columns inside Filter.",
  sections: [
    section(
      "url",
      "EncodeUrl: build links with parameters",
      p("Any text you put into a URL, such as a search term or a subject line, needs encoding. Without it, a space or an & cuts the link short."),
      code(`// Open a search in a browser tab
Launch("https://www.bing.com/search?q=" & EncodeUrl(txtSearch.Text))

// Open a new email with a subject and body filled in
Launch(
    "mailto:" & ThisItem.Owner.Email &
    "?subject=" & EncodeUrl("Question about " & ThisItem.Title) &
    "&body=" & EncodeUrl("Hi," & Char(10) & Char(10))
)

// Open this app on a record (the app reads it with Param("id"))
"https://apps.powerapps.com/play/e/" & varEnvironmentId & "/a/" & varAppId &
"?id=" & EncodeUrl(Text(ThisItem.ID))`),
      note("Encode each value, not the whole address. Encoding the whole thing also encodes the `?`, `=` and `&` that the link needs.")
    ),
    section(
      "html",
      "EncodeHTML: put typed text into HTML safely",
      p("When you build an HTML email or set an HTML text control from what people typed, encode the typed text. Otherwise a `<` in someone's comment can break the layout, and HTML they paste is treated as markup."),
      code(`"<p><b>Comment:</b> " & EncodeHTML(txtComment.Text) & "</p>"`)
    ),
    section(
      "plaintext",
      "PlainText: show rich text without the tags",
      p("SharePoint enhanced rich text columns and Outlook email bodies arrive as HTML. In a normal label, the tags show up as text. PlainText removes them and converts entities such as `&nbsp;` and `&quot;`."),
      code(`// Gallery label showing a short preview of a rich text column
Left(PlainText(ThisItem.Description), 120) & "…"`),
      p("Microsoft notes that PlainText doesn't remove every HTML and XML tag. To display the formatting instead of removing it, use an HTML text control and set its HtmlText property to the column.")
    ),
    section(
      "mistakes",
      "Common mistakes",
      ul(
        "**Encoding the whole URL.** Only encode the values you insert into it.",
        "**Encoding twice.** A value that's already encoded gets its % signs encoded again, giving %2520 instead of %20.",
        "**Using PlainText to make HTML safe.** PlainText is for display. To include typed text in HTML, use EncodeHTML."
      )
    )
  ],
  faqs: [
    { question: "How do I pass a parameter in a Power Apps Launch URL?", answer: "Join it to the address after a ? and wrap the value in EncodeUrl, as in Launch(\"https://example.com/page?name=\" & EncodeUrl(txtName.Text))." },
    { question: "How do I remove HTML tags from text in Power Apps?", answer: "Use PlainText(Text). It removes tags and converts common entities, which makes it the usual way to show a SharePoint rich text column in a label." },
    { question: "When should I use EncodeHTML?", answer: "When you put text that people typed inside HTML, such as an HTML email or an HTML text control, so their text shows as text and can't break the markup." }
  ],
  relatedFunctions: ["replace-substitute", "char-unichar", "navigate"],
  relatedGuides: ["power-apps-send-email-office-365-outlook"],
  relatedErrors: [],
  relatedPatterns: ["power-apps-deep-link-open-record-param", "power-apps-launch-email-phone-maps-links"],
  relatedTools: ["power-fx-formatter"],
  sources: [fxRef("function-encode-decode", "EncodeHTML, EncodeUrl and PlainText functions")]
};

export const textFunctionsTwo: FunctionPage[] = [
  leftMidRightFunction,
  lenFunction,
  lowerUpperProperFunction,
  trimFunction,
  replaceSubstituteFunction,
  findFunction,
  startsWithFunction,
  charFunction,
  encodeFunction
];
