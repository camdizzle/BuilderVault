import { code, note, p, powerFxDoc, section, table, tool, ul, type Guide } from "./types";

// Checked against Microsoft's Split, Concat and Concatenate, Replace and Substitute, Trim and
// TrimEnds, Left, Mid and Right, Find, Len and Lower, Upper and Proper reference pages on 2026-11-29.

const published = "2026-11-29";

export const textFunctionsGuide: Guide = {
  slug: "power-apps-split-concat-substitute-text",
  title: "Clean, split and join text in Power Apps: Split, Concat, Substitute and Trim",
  shortTitle: "Split, Concat, Substitute and Trim",
  description: "Which Power Fx text function to use for each job: tidy what people type, split a list into rows, join rows back into one line, replace characters, and take part of a value. With the mistakes that give blank or odd results.",
  eyebrow: "Power Fx how-to",
  keywords: [
    "Power Apps Split",
    "Power Apps Concat",
    "Power Apps Substitute",
    "Power Apps Trim",
    "Power Apps join table into text",
    "Power Apps text functions",
    "Power Apps remove spaces",
    "Power Apps line break in text"
  ],
  published,
  updated: published,
  quickAnswer: "Use Trim, Lower and Proper to tidy what people type, Substitute to replace characters, Split to turn a delimited list into a table, and Concat to join a table back into one line with a separator. Split returns a one-column table named Value, so trim the parts with TrimEnds and drop empty ones with Filter. Concat(Table, Column, \", \") puts the separator between rows only. For text that follows a shape rather than a fixed separator, use Match or MatchAll.",
  sections: [
    section(
      "which",
      "Which function for which job",
      table(
        ["You want to", "Use", "Example"],
        ["Remove extra spaces", "`Trim` or `TrimEnds`", "`Trim(\"  Sam   Lee \")` gives `Sam Lee`"],
        ["Change case", "`Lower`, `Upper`, `Proper`", "`Proper(\"sam lee\")` gives `Sam Lee`"],
        ["Replace characters", "`Substitute`", "`Substitute(\"01-23-45\", \"-\", \"\")` gives `012345`"],
        ["Turn a list into rows", "`Split`", "`Split(\"Red;Green;Blue\", \";\")` gives a table of 3 rows"],
        ["Join rows into one line", "`Concat`", "`Concat(colTags, Value, \", \")` gives `Red, Green, Blue`"],
        ["Take characters by position", "`Left`, `Mid`, `Right`", "`Left(\"CC-1234\", 2)` gives `CC`"],
        ["Find where something is", "`Find`", "`Find(\"-\", \"CC-1234\")` gives 3"],
        ["Count characters", "`Len`", "`Len(\"CC-1234\")` gives 7"],
        ["Pull out a value by its shape", "`Match`, `MatchAll`", "`Match(t, \"REQ-[0-9]{5}\").FullMatch`"]
      ),
      p("Most of these also take a one-column table and return a table, so `Trim(Split(t, \",\"))` trims every part at once.")
    ),
    section(
      "tidy",
      "Tidy what people type",
      p("Clean a value when you save it, not in every place you show it. Saving it clean also makes filters and lookups match."),
      code(`Patch(
    Contacts,
    Defaults(Contacts),
    {
        FullName: Proper(Trim(txtName.Text)),
        Email: Lower(Trim(txtEmail.Text)),
        Phone: Substitute(Substitute(Trim(txtPhone.Text), " ", ""), "-", "")
    }
)`, "Clean values as you save them"),
      ul(
        "**Trim** removes spaces at both ends and turns runs of spaces between words into one. **TrimEnds** only removes them at the ends, which is what you want for codes and text where inner spacing matters.",
        "**Proper** capitalises the first letter of every word, so `mcdonald` becomes `Mcdonald`, not `McDonald`. Use it for a quick tidy, not where names must be exact.",
        "**Substitute** replaces every match unless you give the fourth argument, which picks one, such as `Substitute(t, \"-\", \"\", 1)` for the first hyphen only. To replace several different characters, nest one Substitute inside another, as with the phone number above."
      ),
      note("Text pasted from a web page or an email can contain non-breaking spaces, `Char(160)`, which look like spaces but aren't treated as ordinary spaces between words. Replace them first: `Trim(Substitute(t, Char(160), \" \"))`.")
    ),
    section(
      "split",
      "Split a list into rows",
      p("Split breaks text at each separator and returns a one-column table named `Value`. The separators aren't included, and text with no separator comes back as one row."),
      code(`// "Red, Green, , Blue" gives Red, Green, Blue: trimmed, with the empty part removed
Filter(
    TrimEnds(Split(txtColours.Text, ",")),
    !IsBlank(Value)
)`, "Split, trim and drop empty parts"),
      ul(
        "Split only cuts at the separator, so `\"Red, Green\"` split on `,` gives `\" Green\"` with a space. Split on `\", \"` only works if every item has exactly one space after the comma, so trimming the parts is safer.",
        "Two separators in a row, or one at the end, give an empty row. Remove them with `Filter(..., !IsBlank(Value))`.",
        "Take one part with `First`, `Last` or `Index`: `Index(Split(\"2026-11-29\", \"-\"), 2).Value` gives `11`."
      ),
      p("If the parts don't have a fixed separator, such as request numbers mixed into a sentence, use `MatchAll` instead. See [Extract values from text with Match and MatchAll](/patterns/extract-text-with-match-matchall-power-apps).")
    ),
    section(
      "concat",
      "Join rows into one line",
      p("Concat runs a formula for each row of a table and joins the results. The third argument goes between rows, so there is no trailing separator to remove."),
      code(`// Names of the selected people: "Sam Lee, Alex Kim, Jo Park"
Concat(cmbPeople.SelectedItems, DisplayName, ", ")

// One line per overdue item in an email body
Concat(
    Filter(Requests, DueDate < Today()),
    Title & " (due " & Text(DueDate, "dd mmm") & ")",
    Char(10)
)`, "Concat with a separator"),
      ul(
        "`Char(10)` is a line break. A label shows it as a new line. A text input only does in multiline mode, and an HTML text control needs `<br>` instead.",
        "**Concatenate** and `&` join separate values, such as a first and last name. **Concat** joins the rows of a table. They are easy to mix up.",
        "Concat works on the rows the app has. On a large list, filter first with a delegable condition, or the result can be missing rows."
      ),
      tool("power-fx-formatter", "Paste a long Concat or nested Substitute formula to see each argument on its own line.")
    ),
    section(
      "round-trip",
      "Store a multi-select as text and read it back",
      p("A common use of both: save the choices from a multi-select combo box into one text column, then show them as selected again when the record is edited."),
      code(`// Save: "Laptop; Monitor; Headset"
Concat(cmbItems.SelectedItems, Value, "; ")

// Read back, in the combo box's DefaultSelectedItems
Split(ThisItem.ItemsRequested, "; ")`, "Text column to multi-select and back"),
      p("This works when the combo box's Items is a one-column table of text, so both sides use the `Value` column. Use a separator that can't appear inside a choice. If the column only ever needs set choices, a multi-select choice column is easier to filter later.")
    ),
    section(
      "position",
      "Take part of a value by position",
      p("Left, Mid and Right take characters by position, and Find tells you the position of something. Together they handle values with a fixed layout:"),
      code(`// The part before the @ in an email address
Left(txtEmail.Text, Find("@", txtEmail.Text) - 1)

// The 4 digits after "CC-"
Mid(txtCostCentre.Text, 4, 4)`, "Left, Mid and Find"),
      ul(
        "Find is case-sensitive, and returns blank when the text isn't there. On text without an @, the Left formula above has no position to work from, so check `IsBlank(Find(\"@\", t))` first and show something else.",
        "Positions start at 1, not 0.",
        "When the layout varies, a Match with a named submatch is usually shorter and safer than several Finds."
      )
    ),
    section(
      "mistakes",
      "Mistakes that give odd results",
      table(
        ["What you see", "Why", "Fix"],
        ["A label shows a table icon or an error", "Split and MatchAll return tables, not text", "Join them with `Concat`, or take one row with `First` or `Index`"],
        ["`.Result` isn't recognised after Split", "Older examples used a `Result` column. Split now returns `Value`", "Use `.Value`"],
        ["A comparison fails on text that looks the same", "A trailing space, a non-breaking space or different case", "Compare `Lower(Trim(a)) = Lower(Trim(b))`, or clean the value when it's saved"],
        ["Concat output ends with a stray comma", "The separator was added inside the formula instead of as the third argument", "Move it to the third argument: `Concat(t, Name, \", \")`"],
        ["Find gives blank instead of a number", "The text isn't there, or its case is different", "Use `Find(Lower(x), Lower(t))`, and handle blank"]
      )
    )
  ],
  faqs: [
    {
      question: "How do I join a table into one string in Power Apps?",
      answer: "Use Concat(Table, Column, Separator), such as Concat(cmbPeople.SelectedItems, DisplayName, \", \"). The separator goes between rows only, so there is nothing to trim from the end."
    },
    {
      question: "How do I split text by comma in Power Apps?",
      answer: "Use Split(Text, \",\"), which returns a one-column table named Value. Wrap it in TrimEnds to remove spaces after the commas, and in Filter(..., !IsBlank(Value)) to drop empty parts."
    },
    {
      question: "How do I replace text in Power Apps?",
      answer: "Use Substitute(Text, Old, New). It replaces every match unless you give a fourth argument for which one to replace. Nest Substitute calls to replace several different characters. Replace works by position instead."
    },
    {
      question: "How do I add a line break to text in Power Apps?",
      answer: "Join the parts with Char(10), such as \"Line one\" & Char(10) & \"Line two\", or use Char(10) as the separator in Concat. Labels show it as a new line. A text input needs to be in multiline mode."
    },
    {
      question: "What is the difference between Trim and TrimEnds?",
      answer: "Trim removes spaces at both ends and reduces spaces between words to one, as in Excel. TrimEnds only removes spaces at the start and end and leaves the inside alone."
    }
  ],
  relatedTools: ["power-fx-formatter", "power-fx-regex-tester"],
  relatedPatterns: ["extract-text-with-match-matchall-power-apps", "validate-power-apps-form-with-ismatch"],
  relatedLinks: [
    { href: "/functions/split", label: "Split function" },
    { href: "/functions/concat", label: "Concat function" },
    { href: "/functions/ismatch", label: "IsMatch, Match and MatchAll" },
    { href: "/functions/text", label: "Text function" }
  ],
  sources: [
    powerFxDoc("reference/function-split", "Split function"),
    powerFxDoc("reference/function-concatenate", "Concat and Concatenate functions"),
    powerFxDoc("reference/function-replace-substitute", "Replace and Substitute functions"),
    powerFxDoc("reference/function-trim", "Trim and TrimEnds functions"),
    powerFxDoc("reference/function-left-mid-right", "Left, Mid and Right functions"),
    powerFxDoc("reference/function-find", "Find function")
  ]
};
