import { code, learnDoc, note, ol, p, section, table, ul, type Guide } from "./types";

// Checked on 2026-12-11 against Microsoft Learn: "Create a single response test set" (updated 2026-10-06), "Create a
// conversational test set" (2026-11-25), "Change the details of a test set" (2026-10-06) and "Design a testing strategy
// for your agents" (2026-01-20). Method names follow the two newest pages (Capability use, Classification). The edit
// page still calls them Tool use and Custom, so the guide says the names can differ.

const published = "2026-12-11";
const mcs = (page: string, label: string) => learnDoc(`microsoft-copilot-studio/${page}`, label);

export const agentTestSetsGuide: Guide = {
  slug: "copilot-studio-agent-evaluation-test-sets",
  title: "Test a Copilot Studio agent with test sets: check answers before every publish",
  shortTitle: "Copilot Studio test sets",
  description: "Use agent evaluation in Copilot Studio to check answer quality before you publish: create single response and conversation test sets, import questions from a CSV file, pick test methods such as General quality and Compare meaning, and run them as the right user.",
  eyebrow: "Copilot Studio how-to",
  keywords: [
    "Copilot Studio test set",
    "Copilot Studio agent evaluation",
    "Copilot Studio evaluation tab",
    "test Copilot Studio agent answers",
    "Copilot Studio test methods",
    "Copilot Studio regression testing",
    "Copilot Studio CSV test questions"
  ],
  published,
  updated: published,
  quickAnswer: "Open the agent's Evaluation tab, select New evaluation and choose Single responses or Conversation. Let Copilot Studio generate questions from the agent, its knowledge or its topics, reuse your last test chat, or import a CSV with Question and Expected response columns (up to 100 questions). Pick test methods such as General quality, which needs no expected answers, or Compare meaning, which compares with your expected answer. Run it, fix what fails, and run the same set again after every change. Tests run as you, the signed-in maker, and results are kept for 89 days.",
  sections: [
    section(
      "why",
      "Why test sets, not just the test pane",
      p("Chatting in the test pane tells you one answer looks right today. A test set asks the same questions every time and scores the answers, so you can see whether a new knowledge source, an instruction change or a different model made things better or worse."),
      table(
        ["Test pane", "Test set"],
        ["One question at a time, by hand", "Up to 100 questions in one run"],
        ["You judge each answer", "Each answer is scored or marked pass or fail"],
        ["Nothing is kept", "Results are kept for 89 days and can be exported"],
        ["Good for building", "Good for checking nothing broke before you publish"]
      )
    ),
    section(
      "types",
      "Single response or conversation",
      table(
        ["", "Single responses", "Conversation"],
        ["Tests", "Separate questions, one at a time", "A back-and-forth where context carries between turns"],
        ["Test cases per set", "Up to 100", "Up to 20"],
        ["Length", "One question and answer", "Up to 12 messages (6 questions and answers)"],
        ["Best for", "Knowledge answers and topic routing", "Slot filling, follow-up questions and multi-step tasks"]
      ),
      p("Start with a single response set of the questions users ask most. Add a conversation set for any task where the agent has to ask follow-up questions.")
    ),
    section(
      "create",
      "Create a test set",
      ol(
        "Open the agent and select the **Evaluation** tab.",
        "Select **New evaluation**, then **Single responses** or **Conversation**.",
        "Choose how to fill it, from the options below.",
        "Review the questions, edit or delete any that don't reflect real use, and add expected responses where a method needs them.",
        "Select **Save** to keep it, or **Run** (for a conversation set, **Evaluate**) to run it now."
      ),
      table(
        ["Option", "What you get"],
        ["Quick question set", "10 questions generated from the agent's description, instructions and capabilities"],
        ["Full question set", "Questions generated from knowledge sources (best for generative orchestration) or topics (best for classic), with a slider for how many"],
        ["Use your test chat conversation", "The questions from your latest test chat"],
        ["Import", "A CSV file of your own questions"],
        ["Write some questions yourself", "An empty set you fill in by hand"],
        ["From a theme (preview)", "On the Monitor page, hover over a theme and select **Evaluate**"]
      ),
      note("Generating from knowledge works with text, Word, Excel, PDF and individual SharePoint files up to 5 MB, not SharePoint folders. Generation fails if a generated question breaks the agent's content moderation settings.")
    ),
    section(
      "csv",
      "Import questions from a CSV",
      p("Real questions from users make the best tests. Collect them from transcripts or the support mailbox, and save them as a .csv or .txt file with these two headings in the first row:"),
      code(`Question,Expected response
How many days of annual leave do I get?,Full-time staff get 25 days of annual leave a year plus public holidays.
Can I carry leave over to next year?,You can carry over up to 5 days with your manager's approval.
Who do I ask about a payslip error?,Contact payroll through the HR portal.`, "Test set CSV"),
      ul(
        "Up to 100 questions per file, each up to 1,000 characters.",
        "Expected response is optional, but Compare meaning, Text similarity and Exact match need it.",
        "Download Microsoft's template from **Or upload a file** if you want a starting point.",
        "Put any answer containing a comma in double quotes, as in any CSV."
      )
    ),
    section(
      "methods",
      "Choose test methods",
      p("Microsoft also calls test methods graders. You can use several on one set."),
      table(
        ["Method", "Checks", "Needs", "Result"],
        ["General quality", "Overall quality: relevance, groundedness, completeness and whether it declined when it should", "Nothing", "Score out of 100%"],
        ["Compare meaning", "Whether the answer means the same as your expected answer", "Expected answer, pass score", "Score out of 100%"],
        ["Text similarity", "How close the wording is to your expected answer", "Expected answer, pass score", "Score out of 100%"],
        ["Exact match", "Whether the answer is exactly your expected answer", "Expected answer", "Pass or fail"],
        ["Keyword match", "Whether the answer uses all or any of your keywords", "Keywords or phrases", "Pass or fail"],
        ["Capability use", "Whether the expected topics, tools or knowledge were used", "Expected capabilities", "Pass or fail"],
        ["Content safety", "Harmful content such as hate, violence or self-harm", "Permitted level", "Pass or fail"],
        ["Classification", "Whether the answer meets criteria you describe", "Instructions and labels", "Pass or fail"]
      ),
      ul(
        "Generated answers are worded differently each time, so prefer **Compare meaning** over **Exact match** for knowledge answers.",
        "Use **Capability use** to catch routing problems, such as a question that should call your order lookup tool but went to knowledge instead.",
        "Use **Keyword match** for facts that must appear, such as a phone number or a policy name.",
        "Conversation sets support General quality, Keyword match, Capability use and Classification only."
      ),
      note("Some methods have been renamed. Older Microsoft pages call Capability use \"Tool use\" and Classification \"Custom\", so the names in your tenant may differ.")
    ),
    section(
      "run",
      "Run it as the right user",
      p("Tests run with the signed-in maker's identity and connections. Under **Additional configuration**, select **Manage** (or **User profile** for conversation sets) to check the connections, and fix any warning with **Reconnect** or **Create new connection**."),
      ul(
        "To test what another user sees, such as someone without access to a SharePoint site, sign out and sign in as that user. You can't pick another user while signed in.",
        "A test of a SharePoint knowledge source passes for you if you can open the files, even when your users can't. Test with a typical user's account before launch.",
        "User-authenticated evaluations use the Microsoft Copilot Studio connector. If an admin has blocked it, the evaluation tool can't run.",
        "Generated questions and answers can contain data your account can read, and any maker with access to the agent can see the test sets. Keep sensitive content out."
      )
    ),
    section(
      "routine",
      "Make it a routine",
      ol(
        "Keep one regression set of the 30 to 50 questions that matter most, with expected answers.",
        "Run it before every publish, and after changing instructions, knowledge sources, tools or the model.",
        "Compare the score with the last run. A drop on questions you didn't touch usually means an instruction or description change had side effects.",
        "When a real user reports a wrong answer, add that question to the set so it can't quietly break again.",
        "Export results to CSV if you need to keep them longer than 89 days."
      ),
      p("Microsoft's testing guidance also recommends adversarial tests, such as questions the agent should refuse or can't answer, and checking that a production agent points at production knowledge sources, not the ones used in development.")
    )
  ],
  faqs: [
    {
      question: "Where are test sets in Copilot Studio?",
      answer: "On the agent's Evaluation tab. Select New evaluation, then Single responses or Conversation, to create one."
    },
    {
      question: "What format does a Copilot Studio test set CSV use?",
      answer: "A .csv or .txt file with the headings Question and Expected response in the first row. A file can hold up to 100 questions, each up to 1,000 characters. Expected response is optional unless a method compares against it."
    },
    {
      question: "Which user do test sets run as?",
      answer: "The signed-in maker. To test as someone else, sign out and sign in as that user, then run the test set."
    },
    {
      question: "How long are evaluation results kept?",
      answer: "89 days in Copilot Studio. Export them to CSV to keep them longer."
    },
    {
      question: "Which test method should I use for knowledge answers?",
      answer: "General quality needs no expected answers. If you have them, Compare meaning is a better fit than Exact match, because generated answers are worded differently each time."
    }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/copilot-studio-test-debug-agent", label: "Test and debug a Copilot Studio agent" },
    { href: "/guides/copilot-studio-agent-not-answering", label: "Why isn't my Copilot Studio agent answering?" },
    { href: "/guides/copilot-studio-agent-alm-solutions", label: "Move agents between environments" }
  ],
  sources: [
    mcs("analytics-agent-evaluation-create", "Create a single response test set"),
    mcs("analytics-agent-evaluation-multi-turn", "Create a conversational test set"),
    mcs("analytics-agent-evaluation-edit", "Change the details of a test set"),
    mcs("guidance/sec-gov-phase4", "Design a testing strategy for your agents")
  ]
};
