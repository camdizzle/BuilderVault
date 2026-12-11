import { learnDoc, note, ol, p, table, ul } from "../guides/types";
import type { ErrorPage } from "./types";

// Checked on 2026-12-11 against "Troubleshoot voice-enabled agents and diagnose runtime error codes"
// (SupportArticles-docs support/power-platform/copilot-studio/channels/voice-error-codes.md), "Configure basic voice
// agents" (Learn, updated 2026-10-02) and "Basic voice agents overview" (2026-08-19). The support article still calls
// the setting Optimize for voice; the product now labels it Enable voice under Settings > Voice, so both names appear.

const base = { product: "Copilot Studio" as const, published: "2026-12-11", updated: "2026-12-11" };

const voiceTroubleshootDoc = learnDoc("troubleshoot/power-platform/copilot-studio/channels/voice-error-codes", "Troubleshoot voice-enabled agents and diagnose runtime error codes");
const voiceConfigDoc = learnDoc("microsoft-copilot-studio/voice-configuration", "Configure basic voice agents");
const voiceOverviewDoc = learnDoc("microsoft-copilot-studio/voice-basic-overview", "Basic voice agents overview");

const voiceGuide = { href: "/guides/copilot-studio-voice-phone-agents", label: "Voice and phone agents in Copilot Studio" };
const handoffGuide = { href: "/guides/copilot-studio-hand-off-to-person", label: "Hand a conversation off to a person" };

const noMessageBack: ErrorPage = {
  ...base,
  slug: "copilotnotresponsewithmessageback-voice-agent-no-response",
  message: "The agent processed the user's message but didn't respond with a message. Error code: CopilotNotResponseWithMessageBack",
  title: "Fix CopilotNotResponseWithMessageBack in a Copilot Studio voice agent",
  shortTitle: "CopilotNotResponseWithMessageBack: no reply on a call",
  description: "Why a Copilot Studio voice agent reports that it processed the caller's message but didn't respond, and how to make every topic path end in a message, a transfer or a hang-up.",
  keywords: ["CopilotNotResponseWithMessageBack", "voice agent didn't respond with a message", "Copilot Studio voice agent silent", "Copilot Studio phone agent no response", "Copilot Studio telephony error"],
  quickAnswer: "A topic finished without saying anything to the caller. In chat a silent turn just looks odd, but on a phone call the caller is left listening to nothing. Find the topic path that ends without output and make sure it ends with a Message, an End conversation node, or a Transfer conversation node. Check every condition branch, including All other conditions.",
  variants: ["CopilotNotResponseWithMessageBack", "The agent processed the user's message but didn't respond with a message."],
  meaning: [p("On a voice call, every turn needs something for the caller to hear or a clear end to the call. Microsoft's fix is to make sure every topic sends a message, or ends the conversation, hangs up or transfers the call, at the end.")],
  causes: [
    ol(
      "A condition branch, often All other conditions, has no Message node under it.",
      "A topic only sets variables or calls a flow and then ends, expecting another topic to reply.",
      "A flow or tool returned nothing, so a message built only from its output was empty.",
      "A redirect goes to a topic that doesn't speak and doesn't return."
    )
  ],
  fixes: [
    ol(
      "Reproduce the call in the test pane with voice on, and note the last topic and node that ran.",
      "Open that topic and follow every branch to its end. Each one must finish with a **Message**, **End conversation** or **Transfer conversation** node.",
      "Where a message uses a flow's output, add a fallback with Coalesce or a condition, so the caller hears something even when the output is blank.",
      "Publish and test again on the phone channel."
    )
  ],
  prevention: [ul("Add a short spoken message to the end of every voice topic, even if it only asks whether there's anything else.", "Review the All other conditions branch whenever you add a condition.")],
  faqs: [
    { question: "Why does this only happen on phone calls?", answer: "Chat tolerates a turn with no reply, but a voice channel expects every turn to say something or end the call, so it reports the silent turn as an error." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [voiceGuide, { href: "/guides/copilot-studio-question-node-conditions", label: "Question nodes and conditions" }],
  relatedErrors: ["handoffinvalidsipheader-voice-agent-transfer-sip-header", "flowactionexception-no-output-received-from-flow-copilot-studio"],
  sources: [voiceTroubleshootDoc]
};

const invalidSipHeader: ErrorPage = {
  ...base,
  slug: "handoffinvalidsipheader-voice-agent-transfer-sip-header",
  message: "The SIP header in the transfer activity contains unsupported characters, check the documents. The invalid SIP header value is {sip header value}. Error code: HandoffInvalidSipHeader",
  title: "Fix HandoffInvalidSipHeader when a Copilot Studio voice agent transfers a call",
  shortTitle: "HandoffInvalidSipHeader: unsupported characters in the SIP header",
  description: "Why a Copilot Studio voice agent can't transfer a call because the SIP UUI header has unsupported characters, and the rules the header value has to follow.",
  keywords: ["HandoffInvalidSipHeader", "SIP header contains unsupported characters", "Copilot Studio SIP UUI header", "Copilot Studio call transfer fails", "Transfer conversation SIP header"],
  quickAnswer: "The SIP UUI header on the Transfer conversation node contains characters it doesn't allow. The value must be key=value pairs separated by semicolons, using only letters, numbers, equal signs and semicolons, with no spaces, braces, brackets or formulas. Only the first 256 characters are sent, and UUI headers only work with direct routing numbers, not PSTN numbers.",
  variants: ["HandoffInvalidSipHeader", "The SIP header in the transfer activity contains unsupported characters, check the documents."],
  meaning: [
    p("When a voice agent transfers a call to an external number, it can send context in a SIP UUI header, such as a case number for the person who picks up. The header has a strict format, and the transfer fails if it's broken."),
    table(
      ["Rule", "Detail"],
      ["Format", "key=value pairs separated by semicolons, such as caseId=48213;tier=2"],
      ["Allowed characters", "Letters, numbers, = and ; only"],
      ["Not allowed", "Spaces, braces, brackets and formulas"],
      ["Length", "Only the first 256 characters are sent"],
      ["Numbers", "Direct routing only. PSTN numbers don't support UUI"]
    )
  ],
  causes: [
    ol(
      "A space or a punctuation mark in the value, such as a hyphenated case number or a customer name.",
      "JSON or braces pasted into the header.",
      "A formula or variable in the header. Variables aren't supported for external phone number transfers."
    )
  ],
  fixes: [
    ol(
      "Open the topic, select the **Transfer conversation** node and open **Properties** > **Transfer conversation properties**.",
      "Rewrite the **SIP UUI header** as plain key=value pairs, such as caseId=48213;tier=2.",
      "Remove spaces, hyphens, braces and any formula, and keep it under 256 characters.",
      "Check the destination is a direct routing number, then publish and call again."
    ),
    note("Microsoft documents SIP X-headers separately, for passing more context on direct routing transfers. Use them if UUI is too restrictive for what you need to send.")
  ],
  prevention: [ul("Keep transfer context to IDs the receiving system can look up, not free text.", "Test transfers with real direct routing numbers before going live.")],
  faqs: [
    { question: "What characters can a Copilot Studio SIP UUI header contain?", answer: "Only letters, numbers, equal signs and semicolons, as key=value pairs. Spaces, braces, brackets and formulas aren't allowed, and only the first 256 characters are sent." },
    { question: "Can I put a variable in the SIP header?", answer: "Not for external phone number transfers. Microsoft says variables aren't supported there." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [voiceGuide, handoffGuide],
  relatedErrors: ["copilotnotresponsewithmessageback-voice-agent-no-response"],
  sources: [voiceTroubleshootDoc, voiceConfigDoc]
};

const cantEnableVoice: ErrorPage = {
  ...base,
  slug: "copilot-studio-cant-turn-on-voice-optimize-for-voice",
  message: "Enable voice (Optimize for voice) can't be turned on for this agent.",
  title: "Can't turn on voice for a Copilot Studio agent (Enable voice or Optimize for voice)",
  shortTitle: "Can't turn on voice for an agent",
  description: "Why the Enable voice setting, which Microsoft's troubleshooting article calls Optimize for voice, can't be turned on for a Copilot Studio agent, and the environment setting that blocks it.",
  keywords: ["Copilot Studio Optimize for voice can't turn on", "Copilot Studio Enable voice greyed out", "Copilot Studio voice early release environment", "Get new features early voice agent", "Copilot Studio voice not available"],
  quickAnswer: "Voice agents are only supported in standard environments, not early release cycle environments. If the environment that hosts the agent has Get new features early turned on, you can't turn on voice. Ask an admin to turn that setting off for the environment, or build the agent in a standard environment, then go to Settings > Voice and select Enable voice.",
  variants: ["Unable to turn on Optimize for voice", "Enable voice is unavailable"],
  meaning: [p("Microsoft's troubleshooting article calls the setting **Optimize for voice**. In the current product it's **Enable voice**, on the agent's **Settings** > **Voice** page. Either way, the setting is blocked in early release cycle environments.")],
  causes: [ol("The environment has **Get new features early** turned on, which makes it an early release cycle environment.", "The agent was built in an environment set up for testing preview features.")],
  fixes: [
    ol(
      "Ask a Power Platform admin to check the environment's early release setting in the Power Platform admin center.",
      "If **Get new features early** is on and the environment doesn't need it, have it turned off.",
      "Otherwise, move or rebuild the agent in a standard environment, using a solution if it's already large.",
      "Go to the agent's **Settings** > **Voice** and select **Enable voice**.",
      "Turn on the **Telephony** channel as well. Enabling voice on its own doesn't connect the agent to phone calls."
    )
  ],
  prevention: [ul("Create voice agents in a standard environment from the start.", "Keep early release environments for trying new features, not for agents you plan to put in front of callers.")],
  faqs: [
    { question: "Where is Optimize for voice in Copilot Studio?", answer: "It's now called Enable voice. Go to the agent's Settings, select Voice, then select Enable voice." },
    { question: "Does enabling voice put my agent on the phone?", answer: "No. You also need to turn on the Telephony channel and connect it, for example to Dynamics 365 Customer Service." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [voiceGuide, { href: "/guides/copilot-studio-agent-alm-solutions", label: "Move agents between environments" }],
  relatedErrors: ["voice-agent-callers-hear-hold-music-or-silence-copilot-studio"],
  sources: [voiceTroubleshootDoc, voiceConfigDoc, voiceOverviewDoc]
};

const holdMusic: ErrorPage = {
  ...base,
  slug: "voice-agent-callers-hear-hold-music-or-silence-copilot-studio",
  message: "Callers hear only hold music or silence and can't talk to the published agent.",
  title: "Callers hear hold music or silence from a Copilot Studio voice agent",
  shortTitle: "Callers hear hold music or silence",
  description: "Why callers only hear hold music or silence after you set up a phone number and workstream for a Copilot Studio voice agent in Dynamics 365 Customer Service, and the reconnect steps that fix it.",
  keywords: ["Copilot Studio voice agent hold music", "Copilot Studio phone agent silence", "voice agent callers can't engage", "Copilot Studio telephony not working", "Dynamics 365 Customer Service voice agent"],
  quickAnswer: "The connection between the Telephony channel and Dynamics 365 Customer Service needs resetting. In Copilot Studio, go to Channels > Telephony, select Turn off telephony, then Turn on telephony. Then go to Channels > Customer engagement hub > Dynamics 365 Customer Service, select Disconnect, then Connect. The order matters: the Telephony channel first, then Dynamics 365.",
  variants: ["Voice agent answers with hold music", "Phone agent is silent after publishing"],
  meaning: [p("A maker set up a phone number and workstream for the published agent in Dynamics 365 Customer Service, but the agent never picks up the conversation, so callers hear hold music or nothing. Microsoft's fix is to disconnect and reconnect both channels in a set order.")],
  causes: [ol("The Dynamics 365 Customer Service connection was made before the Telephony channel was turned on.", "One side of the channel connection is out of date after changes to the agent or the workstream.")],
  fixes: [
    ol(
      "In Copilot Studio, go to **Channels** > **Telephony** and select **Turn off telephony**. If an error appears, refresh the page; the channel should show as off.",
      "Select **Turn on telephony**.",
      "Go to **Channels** > **Customer engagement hub** > **Dynamics 365 Customer Service** and select **Disconnect**.",
      "Select **Connect**.",
      "Call the number again."
    ),
    note("If you can't publish the agent or the Telephony channel is disabled, a data policy may be blocking the channel. Ask your Power Platform admin to review the tenant's data policies.")
  ],
  prevention: [ul("When setting up a voice agent, turn on the Telephony channel before connecting Dynamics 365 Customer Service.", "Test with a real call after every change to the workstream or the agent's channels.")],
  faqs: [
    { question: "In what order should I connect a voice agent's channels?", answer: "Turn on the Telephony channel first, then connect Dynamics 365 Customer Service. Microsoft gives this order for reconnecting the channels." },
    { question: "Why can't I turn on the Telephony channel?", answer: "A data policy in your tenant may block it. A Power Platform admin can review and change the data policies in the admin center." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [voiceGuide, handoffGuide],
  relatedErrors: ["copilot-studio-cant-turn-on-voice-optimize-for-voice", "copilotnotresponsewithmessageback-voice-agent-no-response"],
  sources: [voiceTroubleshootDoc, voiceOverviewDoc]
};

export const copilotStudioVoiceErrors: ErrorPage[] = [noMessageBack, invalidSipHeader, cantEnableVoice, holdMusic];
