import { code, note, p, powerFxDoc, table, tool, ul } from "../guides/types";
import type { ErrorPage } from "./types";

// Messages are the Power Fx engine's own wording (microsoft/Power-Fx, PowerFxResources.en-US.resx),
// and the rules are from "Regular expressions in Power Fx" and the IsMatch reference, read 2026-11-29.

const base = { product: "Power Apps" as const, published: "2026-11-29", updated: "2026-11-29" };

const regexDoc = powerFxDoc("regular-expressions", "Regular expressions in Power Fx");
const isMatchDoc = powerFxDoc("reference/function-ismatch", "IsMatch, Match and MatchAll functions");

const invalidRegex: ErrorPage = {
  ...base,
  slug: "invalid-regular-expression-power-apps",
  message: "Invalid regular expression.",
  title: "Fix \"Invalid regular expression\" in Power Apps IsMatch, Match and MatchAll",
  shortTitle: "Invalid regular expression",
  description: "Why Power Apps rejects a regular expression that works in other tools, what each \"Invalid regular expression:\" message means, and the change that fixes it.",
  keywords: [
    "Invalid regular expression Power Apps",
    "IsMatch invalid regular expression",
    "Literal hyphen in character class must be escaped",
    "Power Fx regex error",
    "Power Apps regex not working"
  ],
  quickAnswer: "Power Fx only accepts the parts of regular expressions that behave the same in .NET and JavaScript, and it checks the pattern while you write the formula. A pattern copied from another tool can fail on a detail such as an unescaped hyphen inside [ ], a possessive quantifier, an octal code or an inline option that isn't at the start. The message after the colon names the rule. Fix that part of the pattern, or paste it into a regex tester that applies the Power Fx rules.",
  variants: [
    "Invalid regular expression: Literal hyphen in character class must be escaped with backslash, escape with \"\\-\", found at the end of \"...\".",
    "Invalid regular expression: Literal character needs to be escaped with a backslash when used in a character class, found at the end of \"...\".",
    "Invalid regular expression: Literal curly braces must be escaped with a backslash, found \"...\".",
    "Invalid regular expression: Possessive quantifiers are not supported, found \"...\".",
    "Invalid regular expression: Inline options must appear at the beginning of the regular expression, found \"...\" later.",
    "Invalid regular expression: Octal \\0 character codes are not supported, use hexadecimal \\x or Unicode \\u instead, found \"...\".",
    "Invalid regular expression: Unclosed groups, too few closing parenthesis.",
    "Invalid regular expression: Named sub match defined more than once, found at the beginning of \"...\".",
    "Invalid regular expression: Use named captures with \"(?<name>...)\" and \"\\k<name>\" or enable MatchOptions.NumberedSubMatches, found \"...\".",
    "Invalid regular expression: Unlimited quantifiers are not supported in look behinds, found at the end of \"...\".",
    "Invalid regular expression: MatchOptions.DotAll and MatchOptions.FreeSpacing are only available with Power Fx V1, found \"...\".",
    "Invalid regular expression, found \"...\"."
  ],
  meaning: [
    p("Every language has its own flavour of regular expressions. Power Fx runs on both .NET and JavaScript, so it only allows the features that give the same result in both, and it blocks anything that might not. Because the check happens while you write the formula, the pattern has to be written in the formula itself."),
    p("The part after the colon says which rule the pattern broke, and the quoted text shows where. The pattern may be perfectly valid in regex101, JavaScript or Excel."),
    note("Power Apps is moving to the stricter rules that come with Power Fx 1.0. A pattern that works in an app today can start showing one of these messages after the app switches, so it's worth fixing patterns that rely on the looser rules now.")
  ],
  causes: [
    table(
      ["Message mentions", "Pattern that fails", "Write it as"],
      ["Literal hyphen in character class", "`[0-9 -]`", "`[0-9 \\-]`"],
      ["Literal character in a character class", "`[a^]` or `[[a]`", "`[a\\^]` or `[\\[a]`"],
      ["Literal curly braces", "`{id}`", "`\\{id\\}`"],
      ["Possessive quantifiers", "`[0-9]++`", "`[0-9]+`"],
      ["Inline options must appear at the beginning", "`abc(?i)def`", "`(?i)abcdef`, or `MatchOptions.IgnoreCase`"],
      ["Octal character codes", "`\\044`", "`\\x24`"],
      ["Unclosed groups", "`(abc`", "`(abc)`"],
      ["Named sub match defined more than once", "`(?<id>[0-9]+)|(?<id>[A-Z]+)`", "`(?<id>[0-9]+|[A-Z]+)`"],
      ["Use named captures", "`(a)\\1`", "`(?<x>a)\\k<x>`"],
      ["Unlimited quantifiers in look behinds", "`(?<=REF-.*)[0-9]+`", "`(?<=REF-)[0-9]+`, or a named submatch"],
      ["DotAll and FreeSpacing", "`MatchOptions.DotAll`", "`[\\s\\S]` where you meant any character including a new line"]
    ),
    p("`\\v` for a vertical tab is also refused. Use `\\x0b`.")
  ],
  fixes: [
    p("Read the quoted text in the message. It points at the part of the pattern that broke the rule. Then:"),
    ul(
      "**Escape literal characters inside [ ].** A hyphen, `[`, `{`, `}` and a `^` that isn't first all need a backslash. This is the most common cause in validation patterns copied from elsewhere.",
      "**Use named submatches.** Write `(?<name>...)` and refer back with `\\k<name>`. Plain `(...)` groups don't capture by default under the new rules, so `\\1` has nothing to refer to.",
      "**Move inline options to the start**, or use the third argument, such as `MatchOptions.IgnoreCase`.",
      "**Type each backslash once.** Power Fx text has no escape characters, so `\\d` is typed as it is, not as `\\\\d`."
    ),
    code(`// Fails: unescaped hyphen in [ ]
IsMatch(txtPhone.Text, "[0-9 -]{7,15}")

// Works
IsMatch(txtPhone.Text, "[0-9 \\-]{7,15}")`, "The usual fix"),
    tool("power-fx-regex-tester", "Paste the pattern and sample text. The tester warns about the Power Fx rules, including the hyphen, possessive quantifier, octal code and inline option ones, before you paste it into the app.")
  ],
  prevention: [
    ul(
      "Test new patterns in a tester that knows the Power Fx rules, not only a general one.",
      "Keep patterns short and use the `Match` enum, such as `Match.Email`, where one fits.",
      "Write patterns that also follow the Power Fx 1.0 rules, so turning the setting on later doesn't break them."
    )
  ],
  faqs: [
    {
      question: "Why does my regex work in regex101 but not in Power Apps?",
      answer: "Power Fx only allows the parts of regular expressions that work the same on .NET and JavaScript. A common difference is that a hyphen, a square bracket or a curly brace inside [ ] must be escaped with a backslash. The message after the colon names the rule that was broken."
    },
    {
      question: "How do I fix \"Literal hyphen in character class must be escaped\"?",
      answer: "Put a backslash before the hyphen inside the square brackets: write [0-9 \\-] instead of [0-9 -]. A hyphen between two characters, as in 0-9, is a range and stays as it is."
    },
    {
      question: "Can I use \\1 back references in Power Apps?",
      answer: "Under the newer Power Fx rules, use a named submatch instead: (?<x>a)\\k<x>. Numbered groups only capture when MatchOptions.NumberedSubMatches is on, and named and numbered submatches can't be mixed."
    }
  ],
  relatedTools: ["power-fx-regex-tester"],
  relatedPatterns: ["validate-power-apps-form-with-ismatch", "extract-text-with-match-matchall-power-apps"],
  relatedLinks: [
    { href: "/functions/ismatch", label: "IsMatch, Match and MatchAll reference" },
    { href: "/cheat-sheets/power-fx-regex-cheat-sheet", label: "Power Fx regex cheat sheet" }
  ],
  relatedErrors: ["regular-expression-must-be-a-constant-value-power-apps"],
  sources: [regexDoc, isMatchDoc]
};

const regexMustBeConstant: ErrorPage = {
  ...base,
  slug: "regular-expression-must-be-a-constant-value-power-apps",
  message: "Regular expression must be a constant value.",
  title: "Fix \"Regular expression must be a constant value\" in Power Apps",
  shortTitle: "Regular expression must be a constant value",
  description: "Why IsMatch, Match and MatchAll refuse a pattern held in a variable, a column or a text input, what you can join together instead, and how to check different formats.",
  keywords: [
    "Regular expression must be a constant value",
    "IsMatch variable pattern",
    "Power Apps dynamic regex",
    "MatchOptions must be a constant value",
    "IsMatch pattern from SharePoint column"
  ],
  quickAnswer: "Power Fx checks the pattern while you write the formula, so the pattern has to be written in the formula. It can't come from a variable, a collection, a data source column or a control. Text in quotes, Match enum values, & and string interpolation with constant parts are all allowed. When the format depends on another value, use Switch over a few fixed IsMatch calls.",
  variants: ["MatchOptions must be a constant value."],
  meaning: [
    p("IsMatch, Match and MatchAll need to know the pattern while you write the formula, both to check that it is a valid Power Fx regular expression and, for Match and MatchAll, to know which named submatch columns the result has. A pattern that is only known when the app runs can't be checked, so it is refused."),
    p("The third argument, the MatchOptions, has the same rule and gives the variant message.")
  ],
  causes: [
    ul(
      "The pattern is in a variable, such as `IsMatch(txtCode.Text, varPattern)`.",
      "The pattern is read from a SharePoint or Dataverse column, so admins can change it without editing the app.",
      "The pattern comes from a text input or a dropdown.",
      "The pattern is built with a function that isn't allowed, such as `Lower` or `If`, even on constant text."
    )
  ],
  fixes: [
    p("Write the pattern in the formula. These are all constant and allowed:"),
    code(`IsMatch(txtCode.Text, "CC-[0-9]{4}")
IsMatch(txtCode.Text, "CC-" & Match.MultipleDigits)
IsMatch(txtCode.Text, Concatenate("CC-", "[0-9]{4}"))`, "Allowed patterns"),
    p("If records need different formats, keep one fixed IsMatch per format and choose between them with Switch:"),
    code(`Switch(
    drpCountry.Selected.Value,
    "UK", IsMatch(txtPostcode.Text, "[A-Za-z]{1,2}[0-9][A-Za-z0-9]? ?[0-9][A-Za-z]{2}"),
    "US", IsMatch(txtPostcode.Text, "[0-9]{5}(-[0-9]{4})?"),
    true
)`, "A fixed pattern for each case"),
    p("If the formats really must be data that admins can edit, check the value in a flow instead. Power Automate expressions don't have a regex function, but a flow can call an Office Script or an Azure Function that does.")
  ],
  prevention: [
    ul(
      "Keep validation patterns in the formula, close to the control they check.",
      "Use named formulas for a pattern you use in more than one place, such as `IsCostCentre = IsMatch(txtCode.Text, \"CC-[0-9]{4}\");`, rather than a variable that holds the pattern text."
    )
  ],
  faqs: [
    {
      question: "Can I store a regex pattern in SharePoint and use it in IsMatch?",
      answer: "No. IsMatch, Match and MatchAll need the pattern written in the formula, so a pattern read from a column gives \"Regular expression must be a constant value\". Use Switch over a few fixed IsMatch calls instead."
    },
    {
      question: "Can I join text to build an IsMatch pattern?",
      answer: "Yes, as long as every part is constant: text in quotes, Match enum values, the & operator, Concatenate, and string interpolation with constant parts are allowed. Variables and columns are not."
    }
  ],
  relatedTools: ["power-fx-regex-tester"],
  relatedPatterns: ["validate-power-apps-form-with-ismatch"],
  relatedLinks: [
    { href: "/functions/ismatch", label: "IsMatch, Match and MatchAll reference" },
    { href: "/cheat-sheets/power-fx-regex-cheat-sheet", label: "Power Fx regex cheat sheet" }
  ],
  relatedErrors: ["invalid-regular-expression-power-apps"],
  sources: [regexDoc, isMatchDoc]
};

export const regexErrors: ErrorPage[] = [invalidRegex, regexMustBeConstant];
