import { learnDoc, note, ol, p, section, table, ul, type Guide } from "./types";

// Checked on 2026-12-01 against "Use system topics" in the Copilot Studio docs (the system topics, their triggers,
// turning them off, the Teams behaviour of Conversation Start, On Error and Reset Conversation), topic authoring
// best practices, and the Copilot Studio agent error codes article.

const published = "2026-12-01";

export const systemTopicsGuide: Guide = {
  slug: "copilot-studio-system-topics",
  title: "Copilot Studio system topics: what each one does and when to change it",
  shortTitle: "Copilot Studio system topics",
  description: "The built-in topics every Copilot Studio agent has: Conversation Start, Fallback, Escalate, On Error, Multiple Topics Matched, Reset Conversation and the rest. What triggers each one, which to customize first, and the traps, such as Conversation Start running only once in Teams.",
  eyebrow: "Copilot Studio how-to",
  keywords: [
    "Copilot Studio system topics",
    "Copilot Studio Conversation Start topic",
    "Copilot Studio Fallback topic",
    "Copilot Studio Escalate topic",
    "Copilot Studio On Error topic",
    "Copilot Studio Reset Conversation",
    "Copilot Studio Multiple Topics Matched"
  ],
  published,
  updated: published,
  quickAnswer: "Every agent gets a set of system topics that handle the start of a conversation, messages it can't match, errors, escalation, sign-in and resets. You can't delete them, but you can edit them or turn off the ones you don't need. Change Conversation Start first so it explains what your agent can do, then Escalate so users know how to reach a person. In Teams, Conversation Start runs only once per user, so don't put anything there that must happen every session.",
  sections: [
    section(
      "list",
      "The system topics",
      table(
        ["Topic", "Triggers when", "What it does"],
        ["Conversation Start", "The agent first engages with a user", "Greets the user and introduces the agent"],
        ["Conversational boosting", "The agent can't find a topic for the message", "Creates a generative answer from the agent's knowledge sources"],
        ["Fallback", "The agent can't match the message to a topic", "Tells the user it didn't understand and asks them to try again"],
        ["Multiple Topics Matched", "A message closely matches several topics", "Asks which one the user meant, the did you mean prompt"],
        ["Escalate", "The user asks for a person, or the Escalate event is called", "Tells the user how to reach a human"],
        ["End of Conversation", "Another topic redirects to it", "Checks that the user's question was answered"],
        ["On Error", "An error happens during the conversation", "Shows an error code, the conversation ID and the time"],
        ["Reset Conversation", "Another topic redirects to it", "Clears variables and switches to the latest published version"],
        ["Sign in", "Sign-in is required, or a node uses authentication variables", "Asks the user to sign in"]
      ),
      p("System topics are added when you create the agent. You can't delete them, but you can turn off the ones you don't need, and edit the rest like any other topic."),
      note("Microsoft recommends getting comfortable building a full conversation before changing system topics, because a broken system topic affects every conversation.")
    ),
    section(
      "start",
      "Conversation Start: say what the agent is for",
      p("The default greeting is generic. Change the message to say in one or two lines what the agent can help with, and offer a few quick replies for the most common tasks."),
      p("**The Teams trap.** In Microsoft Teams, Conversation Start runs only once: the first time a user adds the agent, even if they remove it and add it back later. Teams uses the same conversation ID for every session. So don't rely on it to set variables or show notices each time someone chats. Set what you need in the topics that use it instead.")
    ),
    section(
      "fallback",
      "Fallback and conversational boosting",
      p("When nothing matches, **Conversational boosting** tries to answer from your knowledge sources first. If that can't answer either, the agent falls back to telling the user it didn't understand."),
      ul(
        "Add knowledge sources that cover common questions, so fewer messages end in the Fallback reply.",
        "Edit the Fallback message to suggest what the agent *can* do, rather than only asking the user to rephrase.",
        "Read analytics for unmatched messages, and turn frequent ones into topics or knowledge."
      )
    ),
    section(
      "escalate",
      "Escalate: give users a way out",
      p("Escalate runs when the user asks to talk to a person, or when a topic calls the Escalate event, for example after a question gets no valid answer. Out of the box it doesn't connect to anyone, so it needs your own next step."),
      ol(
        "Replace the message with what really happens: a Teams channel, a phone number, a form or opening a ticket.",
        "If you have a live agent service, follow Microsoft's hand-off steps so the conversation and context pass over.",
        "On question nodes that matter, set the node to escalate when the user can't give a valid answer."
      ),
      p("See [hand a conversation off to a person](/guides/copilot-studio-hand-off-to-person) for the full set-up.")
    ),
    section(
      "error",
      "On Error",
      p("On Error handles errors that happen during a conversation, such as a failing flow or connector. It shows an error code, the conversation ID and the time, which is what you need to find the failure. In the test pane you also see a detailed message."),
      p("Keep the code and conversation ID in the message, because users who report a problem can then give you exactly what you need. You can add a friendlier line above them, and log the error to a list or table with a flow."),
      p("The [Copilot Studio errors](/errors#copilot-studio) in our error library explain the common codes, such as FlowActionTimedOut and ConnectorRequestFailure.")
    ),
    section(
      "reset",
      "Reset Conversation and conversation history",
      p("Reset Conversation clears variable values and makes the agent use its latest published version. By default it **doesn't** clear the conversation history, and channels such as Teams keep a long history the agent can still see."),
      p("To clear the history too, add a **Clear variable values** node to the topic and choose **Conversation history for the current session**, in addition to the node already there.")
    ),
    section(
      "order",
      "What to change first",
      table(
        ["Priority", "Topic", "Why"],
        ["1", "Conversation Start", "Users decide in the first message whether the agent is useful"],
        ["2", "Escalate", "A dead end makes users give up on the agent"],
        ["3", "Fallback", "Points users to what the agent can do"],
        ["4", "On Error", "Keeps the error code while sounding friendlier"],
        ["Leave", "Sign in, Multiple Topics Matched", "The defaults work for most agents"]
      )
    )
  ],
  faqs: [
    { question: "Can I delete a system topic in Copilot Studio?", answer: "No. You can edit system topics or turn off the ones you don't need, but you can't delete them." },
    { question: "Why doesn't my Conversation Start message show in Teams?", answer: "In Teams it runs only the first time a user adds the agent, because Teams reuses the same conversation ID for every session." },
    { question: "Does Reset Conversation clear the chat history?", answer: "Not by default. It clears variables. Add a Clear variable values node set to clear the conversation history for the current session." },
    { question: "What does the On Error topic show users?", answer: "An error code, the conversation ID and the time of the error. The test pane also shows a detailed message." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/copilot-studio-first-agent-topics-teams", label: "Your first Copilot Studio agent" },
    { href: "/guides/copilot-studio-hand-off-to-person", label: "Hand a conversation off to a person" },
    { href: "/guides/copilot-studio-test-debug-agent", label: "Test and debug an agent" }
  ],
  sources: [
    learnDoc("microsoft-copilot-studio/authoring-system-topics", "Use system topics"),
    learnDoc("microsoft-copilot-studio/guidance/topic-authoring-best-practices", "Follow topic authoring best practices"),
    learnDoc("troubleshoot/power-platform/copilot-studio/authoring/error-codes", "Resolve Microsoft Copilot Studio agent error codes")
  ]
};
