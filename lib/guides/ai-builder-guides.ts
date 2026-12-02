import { code, learnDoc, note, ol, p, section, table, ul, type Guide } from "./types";

// AI Builder guides (batch 5).
// Checked on 2026-12-02 against Microsoft's AI Builder docs (MicrosoftDocs/ai-builder): overview of licensing,
// end of AI Builder credits, prebuilt model articles (sentiment, key phrase, language detection, entity extraction,
// category classification, text recognition, text translation, ID reader, business card), the prediction,
// category classification, entity extraction and object detection custom model articles, AI Builder in Power Apps
// overview and "Use AI Builder models in Power Apps" (Power Fx). Prices aren't quoted because they change.

const published = "2026-12-02";
const eyebrow = "AI Builder how-to";
const aiDoc = (page: string, label: string) => learnDoc(`ai-builder/${page}`, label);

const creditsGuideLink = { href: "/guides/ai-builder-credits-copilot-credits", label: "AI Builder credits and Copilot Credits" };
const powerFxGuideLink = { href: "/guides/ai-builder-power-apps-power-fx", label: "AI Builder in Power Apps" };
const invoicesGuideLink = { href: "/guides/power-automate-ai-builder-invoices-receipts-text", label: "Invoices, receipts and text in flows" };
const docModelGuideLink = { href: "/guides/ai-builder-custom-document-processing-model", label: "Custom document processing model" };

export const aiBuilderCreditsGuide: Guide = {
  slug: "ai-builder-credits-copilot-credits",
  title: "AI Builder licensing: AI Builder credits, Copilot Credits and what changed in November 2026",
  shortTitle: "AI Builder credits and Copilot Credits",
  description: "How AI Builder is paid for now: AI Builder credits versus Copilot Credits, the end of seeded and add-on AI Builder credits, which one an app, flow or agent uses, what happens when you run out, and the premium licence a flow needs.",
  eyebrow,
  keywords: ["AI Builder credits", "AI Builder Copilot Credits", "end of AI Builder credits", "AI Builder licensing 2026", "AI Builder capacity add-on", "AI Builder premium connector"],
  published,
  updated: published,
  quickAnswer: "AI Builder is paid for by capacity. Building and testing models is free; running them uses credits. Agents and agent flows always use Copilot Credits. Apps and cloud flows use AI Builder credits first and fall back to Copilot Credits. Since November 1, 2026, new or renewed licences no longer include seeded AI Builder credits and add-ons are at end of life, so new usage needs Copilot Credits. When both run out in an environment, AI Builder runs are blocked until more capacity is assigned.",
  sections: [
    section(
      "two-currencies",
      "Two currencies",
      table(
        ["", "AI Builder credits", "Copilot Credits"],
        ["Where they come from", "AI Builder capacity add-ons, and credits seeded in some premium licences", "Pay-as-you-go, prepurchase plans and Copilot Credit packs"],
        ["Used by", "AI Builder in Power Apps and Power Automate", "AI Builder everywhere, including Copilot Studio agents and agent flows"],
        ["Status", "Being phased out", "The currency going forward"]
      ),
      p("Both reset on the first of each month and unused credits don't roll over. Both can be assigned to a specific environment in the Power Platform admin center or left at tenant level.")
    ),
    section(
      "calendar",
      "What changed and when",
      table(
        ["Date", "Change"],
        ["November 1, 2025", "AI Builder capacity add-ons stopped being sold to new customers, and AI Builder trials were discontinued"],
        ["November 1, 2026", "Add-ons reached end of life, and new or renewed Power Platform and Dynamics 365 licences no longer include seeded AI Builder credits"],
        ["After that", "Credits you already have stay usable until your contract term ends"]
      ),
      p("There's no automatic conversion from AI Builder credits to Copilot Credits. Microsoft's own advice is to buy Copilot Credits to replace AI Builder credits as they run out."),
      note("If you still have AI Builder add-ons, Microsoft says to turn off auto-renew in the Microsoft 365 admin center or Partner Center.")
    ),
    section(
      "order",
      "Which credits get used",
      ol(
        "An app or cloud flow runs an AI Builder action.",
        "If the environment has AI Builder credits left this month, those are used.",
        "If not, Copilot Credits are used.",
        "If neither is available, the action fails until someone assigns more capacity."
      ),
      p("AI Builder works out consumption roughly daily, but it can lag by five days or more. That lag can let an environment run past its AI Builder credits before the fallback or the block kicks in.")
    ),
    section(
      "rates",
      "How much things cost in credits",
      p("Microsoft publishes a rate per action. A few examples, in Copilot Credits:"),
      table(
        ["Capability", "Unit", "Copilot Credits"],
        ["Sentiment, language detection, key phrases", "1,000 characters", "0.1"],
        ["Text recognition (OCR)", "1 page", "0.1"],
        ["Category classification, entity extraction, translation", "1,000 characters", "1.5"],
        ["Invoice, receipt, ID document, custom document processing, object detection", "1 page or image", "8"],
        ["Business card reader, prediction", "", "Free"]
      ),
      p("Prompts are charged per 1,000 tokens, at a rate that depends on the model tier you pick. Check the [licensing overview](https://learn.microsoft.com/en-us/ai-builder/administer-licensing) for current numbers before you estimate a budget.")
    ),
    section(
      "premium",
      "Flows that use AI Builder are premium",
      p("Every AI Builder action is a premium connector, including the free business card reader. A cloud flow that uses one needs Power Automate premium licensing, separately from the credits. Under pay-as-you-go, each run also goes through the cloud flow run meter."),
      p("See the [Power Automate licensing guide](/guides/power-automate-licensing-premium-process) and the [Copilot Credits guide](/guides/copilot-studio-licensing-copilot-credits) for the wider picture.")
    )
  ],
  faqs: [
    { question: "Do I need credits to build and test a model?", answer: "No. Building, training and testing custom models and prompts doesn't use credits. Running them in apps, flows, agents or agent flows does." },
    { question: "Can I still buy AI Builder capacity add-ons?", answer: "Not as a new customer. Sales to new customers ended on November 1, 2025, and the add-ons reached end of life on November 1, 2026. Existing add-ons keep working until their contracts end." },
    { question: "What happens when an environment runs out?", answer: "AI Builder actions in apps and flows fall back to Copilot Credits. If those are also used up, the actions fail until an admin assigns more capacity to the environment or the month resets." },
    { question: "Is there an AI Builder trial?", answer: "No. Microsoft discontinued AI Builder trials. Use Copilot Credits, for example pay-as-you-go, to try features." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/copilot-studio-licensing-copilot-credits", label: "Copilot Studio licensing and Copilot Credits" },
    { href: "/guides/power-platform-pay-as-you-go", label: "Power Platform pay-as-you-go" },
    powerFxGuideLink
  ],
  sources: [
    aiDoc("administer-licensing", "Overview of AI Builder licensing"),
    aiDoc("endofaibcredits", "End of AI Builder credits"),
    aiDoc("message-management", "Licensing and Copilot Credits")
  ]
};

export const aiBuilderPowerFxGuide: Guide = {
  slug: "ai-builder-power-apps-power-fx",
  title: "Use AI Builder models in Power Apps with Predict() and the AI components",
  shortTitle: "AI Builder in Power Apps",
  description: "The two ways to use AI Builder in a canvas app: calling a model from a formula with Predict(), and dropping in an AI component such as the text recognizer or business card reader. Includes the syntax and outputs for the common models and how to keep credit use down.",
  eyebrow,
  keywords: ["AI Builder Power Apps", "AI Builder Predict Power Fx", "Power Apps sentiment analysis formula", "AI Builder component canvas app", "Language detection Predict", "Power Apps text recognizer"],
  published,
  updated: published,
  quickAnswer: "Add the model as a data source (Data > Add data > AI models), then call its Predict function in a formula, for example on a text input's value, and read the result fields such as the top sentiment. The formula route works for prebuilt and custom models. For receipts, business cards, text in images, custom document processing and object detection there are also ready-made components on the Insert tab. Call models from a button and store the result in a variable, rather than on every keystroke, because every call uses credits.",
  sections: [
    section(
      "two-ways",
      "Formula or component",
      table(
        ["Route", "Best for", "Models"],
        ["Predict() in a formula", "Text analysis and any custom model, with full control over when it runs", "Prebuilt and custom models, plus Azure Machine Learning models you bring"],
        ["AI components", "Scanning photos with the camera or a file picker", "Business card reader, receipt processor, text recognizer, form processor, object detector"]
      ),
      note("Microsoft still labels the Power Fx route as preview. Test it in your environment before a production rollout.")
    ),
    section(
      "add",
      "Add a model and call it",
      ol(
        "Open the app in Power Apps Studio.",
        "Select **Data** > **Add data** > **AI models**, and pick the model. If a custom model is missing, you probably don't have permission to it.",
        "Call it from a button's OnSelect and keep the result in a variable."
      ),
      code(`// Button OnSelect
Set(
    gblSentiment,
    'Sentiment analysis'.Predict(txtFeedback.Text).Document.TopSentiment
);

// Label Text
gblSentiment.Name & " (" & Text(gblSentiment.Confidence, "0%") & ")"`, "Sentiment from a text input"),
      note("The model isn't carried with the app when you move it to another environment this way. Add it again in the target environment, or move models in a solution.")
    ),
    section(
      "syntax",
      "Syntax for common models",
      table(
        ["Model", "Call", "Main output"],
        ["Sentiment analysis", "`'Sentiment analysis'.Predict(Text)`", "Document.TopSentiment.Name and .Confidence"],
        ["Language detection", "`'Language detection'.Predict(Text)`", "Language, Confidence"],
        ["Key phrase extraction", "`'Key phrase extraction'.Predict(Text)`", "Phrases, a table of text"],
        ["Entity extraction", "`'Entity extraction'.Predict(Text)`", "Entities, each with Type and Value"],
        ["Text translation", "`'Text translation'.Predict(Text, TranslateTo)`", "Text"],
        ["Text recognition", "`'Text recognition'.Predict(Image)`", "Pages, each with Lines of Text"],
        ["Custom category classification", "`'Your model'.Predict(Text)`", "TopClass.Name and .Confidence"],
        ["Custom object detection", "`'Your model'.Predict(Image)`", "Objects, each with Name and Confidence"]
      ),
      p("Prebuilt model names appear in your environment's language, so the names above are the English ones.")
    ),
    section(
      "components",
      "Components on the Insert tab",
      ul(
        "**Business card reader**: fills name, company, email and phone fields from a photo.",
        "**Receipt processor**: merchant, date, totals and line items.",
        "**Text recognizer**: every line of text in a photo, with its position.",
        "**Form processor**: runs your custom document processing model.",
        "**Object detector**: runs your custom object detection model and counts what it finds."
      ),
      p("Each component has its own outputs, for example `TextRecognizer1.Results` or `ObjectDetector1.GroupedResults`. Bind a gallery to them and Patch what you need.")
    ),
    section(
      "credits",
      "Keep credit use down",
      ul(
        "Call models from OnSelect, not OnChange, so a call doesn't run on every keystroke.",
        "Store results in a variable or collection and reuse them.",
        "Skip the call when the input is blank.",
        "For bulk work, run the model in a scheduled flow instead of in the app."
      ),
      p("Every call uses AI Builder credits or Copilot Credits; the [credits guide](/guides/ai-builder-credits-copilot-credits) explains which.")
    )
  ],
  faqs: [
    { question: "Why don't I see my custom model under AI models?", answer: "It isn't published, it's in another environment, or it isn't shared with you. Publish it and share it, or ask the owner to." },
    { question: "Can I run AI Builder from a model-driven app?", answer: "Yes, for some models. The business card reader has a model-driven component. For others, run a flow from the app or use a canvas page." },
    { question: "Does Predict() work offline?", answer: "No. Every prediction is a call to the AI Builder service, so the device has to be online." }
  ],
  relatedTools: ["power-fx-formatter"],
  relatedPatterns: [],
  relatedLinks: [creditsGuideLink, invoicesGuideLink, docModelGuideLink],
  sources: [
    aiDoc("use-in-powerapps-overview", "AI Builder in Power Apps overview"),
    aiDoc("powerfx-in-powerapps", "Use AI Builder models in Power Apps"),
    aiDoc("prebuilt-text-recognizer-component-in-powerapps", "Text recognizer component")
  ]
};

export const aiBuilderTextAnalysisGuide: Guide = {
  slug: "ai-builder-sentiment-key-phrases-language-detection",
  title: "AI Builder sentiment analysis, key phrases, language detection and translation",
  shortTitle: "AI Builder text analysis",
  description: "Use AI Builder's prebuilt text models in flows and apps: score sentiment on emails or feedback, pull key phrases, detect a language and translate text, with the limits on text length and calls per minute.",
  eyebrow,
  keywords: ["AI Builder sentiment analysis", "Power Automate sentiment analysis", "AI Builder key phrase extraction", "AI Builder language detection", "AI Builder text translation", "Analyze positive or negative sentiment"],
  published,
  updated: published,
  quickAnswer: "These are prebuilt models: nothing to train. In a flow, use the AI Builder actions such as Analyze positive or negative sentiment in text, which returns Positive, Negative, Neutral or Mixed plus a confidence score for the whole text and each sentence. Sentiment, key phrases and language detection accept up to 5,120 characters per call, translation up to 10,000. Sentiment, key phrase and language detection share a limit of 400 calls per environment per minute.",
  sections: [
    section(
      "models",
      "The models",
      table(
        ["Model", "Returns", "Text limit"],
        ["Sentiment analysis", "Positive, Negative, Neutral or Mixed, with confidence, for the text and each sentence", "5,120 characters"],
        ["Key phrase extraction", "A list of the main words and phrases", "5,120 characters"],
        ["Language detection", "A language code such as en or fr, with confidence", "5,120 characters"],
        ["Text translation", "Translated text, and the detected source language if you didn't give one", "10,000 characters"]
      ),
      p("Try each one in Power Apps or Power Automate under **More** > **AI hub** > **AI models**: pick the model, paste some text and select **Analyze text**.")
    ),
    section(
      "flow",
      "Score feedback in a flow",
      ol(
        "Trigger on the new item, for example **When a new response is submitted** in Microsoft Forms, then **Get response details**.",
        "Add the AI Builder action **Analyze positive or negative sentiment in text**, set the language and pass the comment.",
        "Add a **Condition** on the overall sentiment output equal to Negative.",
        "In the yes branch, post to Teams or create a follow-up task."
      ),
      note("Truncate long text before the call. A comment longer than the limit makes the action fail. `substring()` with `min()` on the length keeps it safe.")
    ),
    section(
      "language",
      "Detect the language, then translate",
      p("A common pattern for a shared inbox: run language detection on the email body. If it isn't your working language, call the translation action with the detected language as the source, then save both texts to the ticket. Translation can also detect the language itself if you leave the source empty."),
      code(`// Power Fx: translate a comment into English
'Text translation'.Predict(txtComment.Text, "en").Text`, "In a canvas app")
    ),
    section(
      "limits",
      "Limits and costs",
      ul(
        "Sentiment, key phrase and language detection share 400 calls per environment every 60 seconds.",
        "Sentiment supports 15 languages, including English, French, German, Spanish, Japanese and Chinese.",
        "Sentiment, key phrases and language detection are billed in the basic text tier; translation is in the standard tier, which costs more per 1,000 characters."
      ),
      p("For heavy volumes, process items in a scheduled batch with a delay between calls, and turn on retry policies.")
    )
  ],
  faqs: [
    { question: "What does Mixed sentiment mean?", answer: "The text has clearly positive and clearly negative parts. It only appears at document level. Look at the sentence results to see which part is which." },
    { question: "Do I need to train these models?", answer: "No. They're prebuilt. If you need your own categories, use a custom category classification model instead." },
    { question: "Can I use this from a canvas app?", answer: "Yes. Add the model from Data > Add data > AI models and call it with Predict()." }
  ],
  relatedTools: ["power-automate-expression-builder"],
  relatedPatterns: [],
  relatedLinks: [powerFxGuideLink, creditsGuideLink, { href: "/guides/ai-builder-category-classification", label: "Category classification" }],
  sources: [
    aiDoc("prebuilt-sentiment-analysis", "Sentiment analysis prebuilt model"),
    aiDoc("prebuilt-key-phrase", "Key phrase extraction prebuilt model"),
    aiDoc("prebuilt-language-detection", "Language detection prebuilt model"),
    aiDoc("prebuilt-text-translation", "Text translation prebuilt model")
  ]
};

export const aiBuilderEntityExtractionGuide: Guide = {
  slug: "ai-builder-entity-extraction",
  title: "AI Builder entity extraction: pull names, dates, amounts and your own terms out of text",
  shortTitle: "AI Builder entity extraction",
  description: "Use the prebuilt entity extraction model to find people, places, dates, money and more in text, and when to train a custom model for your own entity types, with the limits and the flow actions for each.",
  eyebrow,
  keywords: ["AI Builder entity extraction", "Extract entities from text with the standard model", "custom entity extraction model", "Power Automate extract data from email", "AI Builder named entity recognition"],
  published,
  updated: published,
  quickAnswer: "Prebuilt entity extraction recognises about 25 standard types, such as Person name, City, Date and time, Money, Email, Phone number and Organization, in text of up to 5,000 characters, in seven languages. In a flow use Extract entities from text with the standard model. When you need your own types, such as product codes or contract terms, build a custom entity extraction model and call it with Extract entities from text with one of your custom models.",
  sections: [
    section(
      "prebuilt",
      "What the prebuilt model finds",
      table(
        ["Group", "Entity types"],
        ["People and organisations", "Person name, Organization, Email, Phone number, URL"],
        ["Places", "City, State, Country or region, Continent, Street address, Zip code"],
        ["Numbers", "Number, Ordinal, Percentage, Money, Age, Temperature, Speed, Weight"],
        ["Time", "Date and time, Duration"],
        ["Other", "Boolean, Color, Event, Language"]
      ),
      p("Supported languages are English, Chinese Simplified, French, German, Portuguese, Italian and Spanish. Phone numbers, states, street addresses and zip codes follow US formats.")
    ),
    section(
      "flow",
      "Use it in a flow",
      ol(
        "Add **Extract entities from text with the standard model** and pass the text, for example an email body converted with **Html to text**.",
        "Loop over the entities output with **Apply to each**.",
        "Use a **Switch** on the entity type to route values, for example Money to an amount column and Date and time to a due date.",
        "Write the values to Dataverse or SharePoint."
      ),
      note("Dates come back as strings, often relative like \"next Friday\". Treat them as a hint for a person to confirm, not as a value to save blindly.")
    ),
    section(
      "custom",
      "When to train a custom model",
      p("Train a custom model when the things you care about aren't standard types: part numbers, policy clauses, product names. You tag examples of each entity in sample text, train, then publish. Microsoft still marks the custom model as preview."),
      ul(
        "Same 5,000-character limit and the same seven languages as the prebuilt model.",
        "You can extend prebuilt types in a custom model, for example to recognise extra city names.",
        "Call it from a flow with **Extract entities from text with one of your custom models**, or from a canvas app with Predict()."
      )
    )
  ],
  faqs: [
    { question: "How long can the text be?", answer: "5,000 characters per call, for both the prebuilt and custom models. Split longer text into chunks." },
    { question: "Is the custom entity extraction model generally available?", answer: "Microsoft still labels it preview. Check the model article before you rely on it for production." },
    { question: "Should I use a prompt instead?", answer: "A prompt can pull structured fields out of messy text with less setup and returns JSON. The entity models are cheaper per call and more predictable for the standard types." }
  ],
  relatedTools: ["parse-json-schema-generator"],
  relatedPatterns: [],
  relatedLinks: [powerFxGuideLink, { href: "/guides/copilot-studio-ai-builder-prompts-reusable", label: "Reusable prompts" }, creditsGuideLink],
  sources: [
    aiDoc("prebuilt-entity-extraction", "Entity extraction prebuilt model"),
    aiDoc("entity-extraction-overview", "Entity extraction custom model overview"),
    aiDoc("entity-extraction-requirements", "Entity extraction requirements and limitations")
  ]
};

export const aiBuilderCategoryClassificationGuide: Guide = {
  slug: "ai-builder-category-classification",
  title: "AI Builder category classification: tag feedback, emails and tickets automatically",
  shortTitle: "AI Builder category classification",
  description: "Train a custom category classification model on your own tagged text in Dataverse, or use the prebuilt customer feedback model, then classify new text in flows and apps. Covers the training data rules that make or break a model.",
  eyebrow,
  keywords: ["AI Builder category classification", "AI Builder text classification", "Classify text into categories with one of your custom models", "Power Automate classify email", "AI Builder training data tags"],
  published,
  updated: published,
  quickAnswer: "The custom model learns your tags from rows in a Dataverse table that has a text column and a tags column. Each tag needs at least 10 example rows, and at least 10 rows where it isn't used. You need at least two tags, can have up to 200, and each text must be under 5,000 characters. Once published, call it with Classify text into categories with one of your custom models in a flow. A prebuilt preview model classifies customer feedback into Issues, Compliment, Customer Service and similar categories.",
  sections: [
    section(
      "data",
      "Prepare the training data",
      ul(
        "Put the text and the tags in two columns of the same Dataverse table. Every row needs text.",
        "Separate several tags in one row with commas, semicolons or tabs. A row can have no tag.",
        "Give each tag at least 10 distinct examples. Tags with fewer are ignored.",
        "For each tag, include at least 10 rows where it isn't used, or training fails.",
        "Supported languages are English, French, German, Italian, Spanish and Portuguese."
      ),
      p("You need read access to the table and a role such as System Customizer to create tables. Data from outside Dataverse can't be used directly, so import it first, for example with a [dataflow](/guides/dataverse-dataflows-import-and-sync-data).")
    ),
    section(
      "train",
      "Build, train and publish",
      ol(
        "In **AI hub** > **AI models**, create a **Category classification** custom model.",
        "Choose the table, the text column and the tags column, and the separator.",
        "Train. Check the performance score and the per-tag results.",
        "Fix weak tags by adding examples, then retrain.",
        "Publish. Only published models can be used in flows and apps."
      )
    ),
    section(
      "use",
      "Classify new text",
      p("In a flow, add **Classify text into categories with one of your custom models**, pick the model and pass the text. The output lists each predicted tag with a confidence. Act only on tags above a threshold you trust, such as 0.7, and send the rest to a person."),
      code(`// Canvas app
With(
    { result: 'Ticket classifier'.Predict(txtDescription.Text) },
    If(result.TopClass.Confidence >= 0.7, result.TopClass.Name, "Needs review")
)`, "Only trust confident results")
    ),
    section(
      "prebuilt",
      "The prebuilt feedback model",
      p("For customer feedback there's a prebuilt category classification model, still in preview. It sorts text into categories such as Issues, Compliment and Customer Service without training. Try it under **AI hub** > **AI models** with your own samples to see whether its categories fit before you train your own.")
    )
  ],
  faqs: [
    { question: "Why did training fail?", answer: "Usually too few examples. Each tag needs at least 10 rows with it and 10 without it, and the table needs at least two tags." },
    { question: "Can one text get several tags?", answer: "Yes. Train with several tags per row, and the model returns every tag it predicts with a confidence for each." },
    { question: "How do I keep the model accurate?", answer: "Store the predicted tag and the tag a person corrected it to, then retrain periodically on the corrected data." }
  ],
  relatedTools: ["dataverse-table-naming-helper"],
  relatedPatterns: [],
  relatedLinks: [{ href: "/guides/ai-builder-sentiment-key-phrases-language-detection", label: "AI Builder text analysis" }, powerFxGuideLink, creditsGuideLink],
  sources: [
    aiDoc("text-classification-overview", "Category classification custom model overview"),
    aiDoc("before-you-build-text-classification-model", "Before you build a category classification model"),
    aiDoc("prebuilt-category-classification", "Category classification prebuilt model")
  ]
};

export const aiBuilderTextRecognitionGuide: Guide = {
  slug: "ai-builder-text-recognition-ocr",
  title: "AI Builder text recognition: OCR for photos, scans and PDFs",
  shortTitle: "AI Builder text recognition (OCR)",
  description: "Read printed and handwritten text from images and PDFs with AI Builder's text recognition model, in a flow or with the text recognizer component in a canvas app, plus the file limits and how to join the lines back together.",
  eyebrow,
  keywords: ["AI Builder text recognition", "AI Builder OCR", "Recognize text in an image or a PDF document", "Power Apps text recognizer", "Power Automate OCR PDF", "AI Builder handwriting"],
  published,
  updated: published,
  quickAnswer: "Use Recognize text in an image or a PDF document in a flow, or the text recognizer component in a canvas app. It reads printed text in many languages and handwriting in nine, from JPG, PNG, BMP or PDF files up to 20 MB, and processes the first 2,000 pages of a PDF. The output is a list of lines, each with its text and position, so join the lines yourself to get a block of text.",
  sections: [
    section(
      "limits",
      "What it accepts",
      table(
        ["", "Limit"],
        ["Formats", "JPG, PNG, BMP, PDF"],
        ["File size", "20 MB"],
        ["PDF pages", "First 2,000 pages"],
        ["Handwriting", "English, Chinese Simplified, French, German, Italian, Japanese, Korean, Portuguese, Spanish"],
        ["Calls", "480 per environment every 60 seconds"]
      )
    ),
    section(
      "flow",
      "OCR a file in a flow",
      ol(
        "Trigger on the file, for example **When a file is created** in OneDrive or SharePoint, or an email attachment.",
        "Add **Recognize text in an image or a PDF document** and pass the file content.",
        "Use **Select** on the lines output to take just the text, then **Join** it with a new line.",
        "Save the text, or pass it to a prompt or entity extraction to pull out fields."
      ),
      code(`join(body('Select_line_text'), decodeUriComponent('%0A'))`, "Join the lines with line breaks")
    ),
    section(
      "app",
      "In a canvas app",
      p("Insert the **Text recognizer** component. Users take or choose a photo, and the component draws boxes around each line. `TextRecognizer1.Results` is a table of lines with `Text`, and `TextRecognizer1.Selected.Text` is the line a user tapped. For more control, call `'Text recognition'.Predict(Image)` from a button instead.")
    ),
    section(
      "which",
      "When to use something else",
      ul(
        "Invoices and receipts: use the prebuilt invoice or receipt models, which return named fields. See [invoices, receipts and text in flows](/guides/power-automate-ai-builder-invoices-receipts-text).",
        "Your own forms: train a [custom document processing model](/guides/ai-builder-custom-document-processing-model).",
        "Passports and driver licences: use the [ID reader](/guides/ai-builder-id-reader-business-card-reader).",
        "Plain text out of a digital PDF: a PDF connector or conversion action may be cheaper, because the text is already there."
      )
    )
  ],
  faqs: [
    { question: "Does it keep the layout?", answer: "No. You get lines with their positions. Sort by the position values if you need to rebuild columns." },
    { question: "Why is handwriting missing?", answer: "Handwriting only works in nine languages, and poor photos lower accuracy. Use good light and a flat page." },
    { question: "Is it expensive?", answer: "No. It's in the basic tier, 0.1 Copilot Credits per page at the time of writing." }
  ],
  relatedTools: ["power-automate-expression-builder"],
  relatedPatterns: [],
  relatedLinks: [invoicesGuideLink, docModelGuideLink, powerFxGuideLink],
  sources: [
    aiDoc("prebuilt-text-recognition", "Text recognition prebuilt model"),
    aiDoc("flow-text-recognition", "Use the text recognition model in Power Automate"),
    aiDoc("prebuilt-text-recognizer-component-in-powerapps", "Text recognizer component in Power Apps")
  ]
};

export const aiBuilderIdReaderGuide: Guide = {
  slug: "ai-builder-id-reader-business-card-reader",
  title: "AI Builder ID reader and business card reader",
  shortTitle: "ID reader and business card reader",
  description: "Extract fields from passports, US driver licences and green cards with the identity document reader, and from business cards with the business card reader, in flows and apps, with the limits and privacy points to know.",
  eyebrow,
  keywords: ["AI Builder ID reader", "Extract information from identity documents", "AI Builder passport", "AI Builder business card reader", "Read business card information", "Power Apps business card reader"],
  published,
  updated: published,
  quickAnswer: "The identity document reader extracts names, date of birth, document number, issue and expiry dates and more from passports, US driver licences, US social security cards and US green cards. It reads Latin characters only, from JPG, PNG or PDF files up to 20 MB, with a low limit of 24 calls per environment per minute. The business card reader returns name, job title, company, email, phone and address from English or Japanese cards and doesn't use credits.",
  sections: [
    section(
      "id",
      "Identity document reader",
      table(
        ["Field", "Notes"],
        ["First name, last name, gender, date of birth, place of birth", "All documents"],
        ["Identity document number, date of issue, expiration date", "All documents"],
        ["Street address, country", "Where printed"],
        ["Region", "US driver licences only"],
        ["Nationality", "Passports only"],
        ["Category code", "US green cards only"]
      ),
      p("In a flow use **Extract information from identity documents**. In a canvas app, call `'Identity document reader'.Predict(image)`. Users need the Basic User role.")
    ),
    section(
      "privacy",
      "Handle ID data carefully",
      ul(
        "Microsoft deletes the image after the model processes it, but your flow may still store it. Decide where copies go.",
        "Only save the fields you need, and restrict the table with column security.",
        "Have a person check the result. Microsoft warns that formats vary and fields can be wrong or missing.",
        "Plan for the limit of 24 calls a minute: queue large batches."
      )
    ),
    section(
      "card",
      "Business card reader",
      p("The business card reader works in English and Japanese, takes JPG, PNG, BMP or PDF up to 50 MB, and returns contact fields. Use the **Business card reader** component in a canvas or model-driven app to scan a card straight into a contact form, or **Read business card information** in a flow."),
      note("The business card reader doesn't use AI Builder or Copilot Credits, but a flow that calls it still needs a premium licence, like every AI Builder action.")
    )
  ],
  faqs: [
    { question: "Which countries' ID documents work?", answer: "Passports in general, plus US driver licences, social security cards and green cards. Only Latin characters are extracted." },
    { question: "Can I scan business cards into Dataverse contacts?", answer: "Yes. Put the business card reader component on a model-driven form or canvas app and map its outputs to the contact columns." },
    { question: "Why is the ID reader timing out on a batch?", answer: "It's limited to 24 calls per environment per minute. Add a delay or concurrency limit in the loop." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [{ href: "/guides/ai-builder-text-recognition-ocr", label: "AI Builder text recognition" }, invoicesGuideLink, creditsGuideLink],
  sources: [
    aiDoc("prebuilt-id-reader", "ID reader prebuilt model"),
    aiDoc("id-reader", "Use the ID reader in Power Automate"),
    aiDoc("prebuilt-business-card", "Business card prebuilt model")
  ]
};

export const aiBuilderPredictionGuide: Guide = {
  slug: "ai-builder-prediction-model",
  title: "AI Builder prediction model: forecast outcomes from your Dataverse history",
  shortTitle: "AI Builder prediction model",
  description: "Build an AI Builder prediction model on Dataverse data to answer yes/no, multiple-choice or number questions such as late payment or churn, with the data you need, scheduled runs and real-time prediction in flows.",
  eyebrow,
  keywords: ["AI Builder prediction model", "AI Builder binary prediction", "Power Automate predict action", "AI Builder churn prediction", "AI Builder schedule retrain"],
  published,
  updated: published,
  quickAnswer: "A prediction model learns from historical rows in Dataverse and predicts an outcome column for new rows: two options (will this invoice be paid late?), several outcomes (early, on time, late) or a number (days to deliver). You need at least 50 rows, 10 per outcome, and ideally 1,000 or more. After training, schedule it to write predictions back to the table, or call it in real time from a flow with the Predict action. Prediction runs don't use credits.",
  sections: [
    section(
      "types",
      "Three kinds of question",
      table(
        ["Kind", "Example"],
        ["Binary", "Will this customer renew? Yes or no"],
        ["Multiple outcome", "Will this shipment be early, on time, late or very late?"],
        ["Numerical", "How many days until this order arrives?"]
      )
    ),
    section(
      "data",
      "Data you need",
      ul(
        "Historical data in Dataverse, with a column holding the known outcome.",
        "At least 10 rows for each outcome value, and at least 50 rows in total. Microsoft recommends 1,000 or more.",
        "Read access to the table.",
        "Columns that would be known before the outcome. Leave out anything that's only filled in afterwards, or the model learns to cheat."
      )
    ),
    section(
      "use",
      "Use the predictions",
      ol(
        "Train and check the performance grade and the most influential columns.",
        "Publish. AI Builder can add prediction columns to the table and fill them on a schedule.",
        "Under **Schedule**, set daily, weekly or monthly runs and retraining, or **Never**.",
        "For real-time scoring, call the model from a flow with the **Predict** action when a row is created."
      ),
      note("AI Builder creates a flow to run the retrain schedule. Don't edit that flow; change the schedule in AI Builder instead.")
    )
  ],
  faqs: [
    { question: "Does prediction use AI Builder credits?", answer: "No. Prediction and the business card reader are listed as free in Microsoft's rate table. A flow that calls Predict still needs a premium licence." },
    { question: "Can I use data from SharePoint or Excel?", answer: "Not directly. The training data must be in Dataverse, so import it first." },
    { question: "Why is my model's grade low?", answer: "Too little data, unbalanced outcomes, or columns that don't relate to the outcome. Add history, balance the classes and remove noisy columns." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [creditsGuideLink, { href: "/guides/dataverse-dataflows-import-and-sync-data", label: "Import data with dataflows" }],
  sources: [
    aiDoc("prediction-overview", "Overview of the prediction model"),
    aiDoc("prediction-prereq", "Prediction model prerequisites"),
    aiDoc("prediction-use", "Use your prediction model")
  ]
};

export const aiBuilderObjectDetectionGuide: Guide = {
  slug: "ai-builder-object-detection",
  title: "AI Builder object detection: find and count your own objects in photos",
  shortTitle: "AI Builder object detection",
  description: "Train an AI Builder object detection model to recognise your products, parts or equipment in images, then count them in a canvas app or a flow. Covers how many images you need and how to avoid a model that learns the background.",
  eyebrow,
  keywords: ["AI Builder object detection", "Power Apps object detector", "Detect and count objects in images", "AI Builder image recognition", "AI Builder training images"],
  published,
  updated: published,
  quickAnswer: "Collect at least 15 images per object, in JPG, PNG or BMP, at least 256 by 256 pixels and under 6 MB each. Tag the objects, train and publish. Then use the object detector component in a canvas app to count items from the camera, or Detect and count objects in images in a flow. Vary backgrounds, light, angles and object sizes, or the model may learn the setting instead of the object.",
  sections: [
    section(
      "images",
      "Collect good images",
      ul(
        "At least 15 images per object to start; more improves accuracy.",
        "Keep objects balanced: no more than about two to one between the most and least common.",
        "Photograph objects in real settings, not just on a plain background.",
        "Vary lighting, angle, distance and size, and include groups as well as single items.",
        "Formats JPG, PNG or BMP, at least 256 by 256 pixels, and up to 6 MB for training."
      ),
      note("If all your apples are on hands and all your oranges are on plates, the model learns hands versus plates. Mix the settings across objects.")
    ),
    section(
      "build",
      "Build the model",
      ol(
        "Create an **Object detection** custom model in **AI hub** > **AI models**.",
        "Choose the domain: common objects, objects on retail shelves, or brand logos.",
        "Name the objects, upload images and draw a box around every instance.",
        "Train, review the performance, then publish."
      )
    ),
    section(
      "use",
      "Use it",
      p("In a canvas app, insert the **Object detector** component and point it at your model. `ObjectDetector1.GroupedResults` gives each object's `TagName` and `ObjectCount`, ready for a stock count screen. In a flow, **Detect and count objects in images** returns each detected object with a name and confidence."),
      code(`Sum(ObjectDetector1.GroupedResults, ObjectCount)`, "Total items found")
    )
  ],
  faqs: [
    { question: "How many images do I need?", answer: "Start with at least 15 per object and add more where the model makes mistakes. Accuracy usually improves with more varied images." },
    { question: "Does it cost credits?", answer: "Yes, each image analysed is charged in the content processing tier." },
    { question: "Can it read text or barcodes?", answer: "No. Use text recognition for text, and the barcode reader control for barcodes." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [powerFxGuideLink, creditsGuideLink],
  sources: [
    aiDoc("object-detection-overview", "Overview of the object detection model"),
    aiDoc("collect-images", "Collect images"),
    aiDoc("object-detector-component-in-powerapps", "Object detector component in Power Apps")
  ]
};

export const aiBuilderGuides: Guide[] = [
  aiBuilderCreditsGuide,
  aiBuilderPowerFxGuide,
  aiBuilderTextAnalysisGuide,
  aiBuilderEntityExtractionGuide,
  aiBuilderCategoryClassificationGuide,
  aiBuilderTextRecognitionGuide,
  aiBuilderIdReaderGuide,
  aiBuilderPredictionGuide,
  aiBuilderObjectDetectionGuide
];
