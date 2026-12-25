import { canvasDoc, code, note, ol, p, section, ul } from "../guides/types";
import { type ControlPage } from "./types";

// Checked on 2026-12-25 against Microsoft Learn's modern control pages for Persona (modern-control-persona, preview,
// updated 2026-10-06), Stream (new-stream-video-control, preview, updated 2025-05-21) and Attachments
// (modern-control-attachments, preview, updated 2026-11-11), and the modern controls reference, which lists all three
// as preview. Re-check them in the monthly content review and drop "preview" when Microsoft does.

const published = "2026-12-25";

const modern = (page: string, label: string) => canvasDoc(`controls/modern-controls/${page}`, label);
const modernOverview = modern("overview-modern-controls", "Overview of modern controls and themes in canvas apps");
const modernReference = modern("modern-controls-reference", "Modern controls and properties in canvas apps");

export const personaControl: ControlPage = {
  slug: "persona",
  name: "Persona (modern, preview)",
  category: "Display",
  title: "Persona modern control in Power Apps (preview): show a person with photo, name and presence",
  description: "How the preview Persona control shows one person with an avatar, up to three lines of text and a presence badge, which properties set the text, picture and layout, and why it doesn't read live presence from Teams.",
  keywords: ["Power Apps persona control", "modern persona Power Apps", "Power Apps show user photo and name", "PresenceBadge Power Apps", "Persona TextPosition", "Power Apps people card"],
  published,
  updated: published,
  quickAnswer: "Persona shows one person: an avatar, a name, a caption and a details line, with an optional presence badge. By default it shows the signed-in user, with Name set to User().FullName, Caption to User().Email and Image to User().Image. When Image is blank it shows initials from Name. Presence takes a PresenceBadge value, but you set it yourself: the control doesn't read live presence from Teams. It's in preview.",
  insert: "Turn on modern controls in **Settings** > **Updates**, then search the **Insert** pane for **Persona**.",
  versions: "Modern, in preview. It's a new control with no classic version and no upgrade action. For just a picture with initials, use [Avatar](/controls/avatar-badge).",
  watchOut: "The presence badge only shows what your formula says. If you want real Teams presence, you have to get it from somewhere else, such as a flow, and pass it in.",
  properties: [
    ["`Name`", "The main line, and the source of the initials. Default `User().FullName`."],
    ["`Caption`", "The second line. Default `User().Email`."],
    ["`Details`", "An optional third line. Blank by default."],
    ["`Image`", "The avatar picture. Default `User().Image`. Blank shows initials."],
    ["`Presence`", "`PresenceBadge.Available`, `Away`, `Busy`, `'Do not disturb'`, `Offline`, `'Out of office'`, `Blocked`, `Unknown` or `None` (default, no badge)."],
    ["`OutOfOffice`", "Shows the out-of-office style. No effect when Presence is None."],
    ["`TextPosition`", "`PersonaTextPosition.After` (default), `Before` or `Below` the avatar."],
    ["`TextAlignment`", "`PersonaTextAlignment.Start` (default) or `Center`."],
    ["`Appearance`, `Shape`", "Avatar colour from `AvatarColor` (Brand by default) and `AvatarShape.Circular` or `Square`."],
    ["`NameSize`, `CaptionSize`, `DetailsSize`", "Text sizes. Defaults 16, 14 and 12."],
    ["`OnSelect`", "When it has a formula, the control acts as a button and responds to Enter and Space. Blank means display only."],
    ["`AccessibleLabel`", "What screen readers say. Blank builds a label from the text and presence."]
  ],
  sections: [
    section(
      "assignee",
      "Show who a request is assigned to",
      code(`// psnAssignee.Name
ThisItem.'Assigned To'.DisplayName

// psnAssignee.Caption
ThisItem.'Assigned To'.JobTitle

// psnAssignee.Details
"Assigned " & Text(ThisItem.Modified, "dd mmm yyyy")

// psnAssignee.Image
Office365Users.UserPhotoV2(ThisItem.'Assigned To'.Email)

// psnAssignee.OnSelect
Launch("mailto:" & ThisItem.'Assigned To'.Email)`),
      note("Calling Office365Users.UserPhotoV2 for every row of a long gallery is slow. For big lists, leave Image blank so the control shows initials. The [people search guide](/guides/office-365-users-search-people-power-apps-power-automate) covers the Office 365 Users connector.")
    ),
    section(
      "presence",
      "Set the presence badge from your own data",
      code(`// psnAgent.Presence
Switch(
    ThisItem.Status.Value,
    "Online", PresenceBadge.Available,
    "On a call", PresenceBadge.Busy,
    "Away", PresenceBadge.Away,
    PresenceBadge.None
)`),
      p("Presence changes aren't announced to screen readers, so if the status matters, show it as text in Details as well.")
    ),
    section(
      "limits",
      "Limits to know",
      ul(
        "It shows one person. For several people, put it in a gallery, or use the Avatar Group control.",
        "There's no output property for the selected person. Use OnSelect to set a variable or navigate.",
        "Presence and OutOfOffice are just values you set. Nothing is read from Teams or Microsoft Graph.",
        "Microsoft marks it as preview, and preview features aren't meant for production use."
      )
    )
  ],
  faqs: [
    { question: "Does the Persona control show Teams presence?", answer: "No. Presence and OutOfOffice are set by your formulas. The control doesn't read live presence from Teams or Microsoft Graph." },
    { question: "What's the difference between Persona and Avatar?", answer: "Avatar shows only the picture or initials with an optional badge. Persona adds up to three lines of text next to, before or below the avatar." },
    { question: "Why does Persona show my name when I add it?", answer: "Its defaults are User().FullName, User().Email and User().Image, so it shows the signed-in user until you change Name, Caption and Image." },
    { question: "Is the Persona control ready for production?", answer: "Not yet. Microsoft lists it as preview, and preview features aren't meant for production use." }
  ],
  relatedControls: ["avatar-badge", "gallery", "label"],
  relatedFunctions: ["user", "switch", "launch-param"],
  relatedGuides: ["office-365-users-search-people-power-apps-power-automate", "power-apps-modern-controls-themes", "power-apps-accessible-canvas-apps"],
  relatedErrors: [],
  relatedPatterns: [],
  relatedTools: [],
  sources: [modern("modern-control-persona", "Persona modern control in canvas apps (preview)"), modernReference, modernOverview]
};

export const streamControl: ControlPage = {
  slug: "stream",
  name: "Stream (preview)",
  category: "Media and devices",
  title: "Stream control in Power Apps (preview): play Microsoft Stream videos from SharePoint",
  description: "How the preview Stream control embeds a Microsoft Stream video stored in SharePoint or OneDrive, how to get the right embed URL, why it says the URL is invalid, and its limits on phones and in galleries.",
  keywords: ["Power Apps Stream control", "Microsoft Stream video Power Apps", "embed Stream video canvas app", "Stream on SharePoint Power Apps", "Power Apps Stream invalid URL", "play SharePoint video Power Apps"],
  published,
  updated: published,
  quickAnswer: "Insert > Media > Stream (preview), then paste the video's embed URL into Stream URL. Get it from the video in Stream with Share > Embed code, and copy only from https:// to the end of the UniqueId value. Only sharepoint.com addresses work, and any extra parameters make the URL invalid. Keep it to four videos a screen. It's in preview.",
  insert: "On the command bar, select **Insert** > **Media** > **Stream (preview)**, then set **Stream URL** in the Stream pane.",
  versions: "Preview. It plays Stream videos stored in SharePoint and OneDrive. For video files from other places, use the [Audio and Video](/controls/audio-video) controls.",
  watchOut: "Copy the URL only up to the end of the UniqueId value. Anything after it, such as a start time or embed options, makes the control show an invalid URL error.",
  properties: [
    ["`Stream URL`", "Required. The video's embed URL, ending with its UniqueId."],
    ["`X`, `Y`, `Width`, `Height`", "Position and size."]
  ],
  sections: [
    section(
      "url",
      "Get the embed URL",
      ol(
        "Open the video in Stream.",
        "Select **Share** > **Embed code**.",
        "From the code, copy the address from `https://` up to and including the `UniqueId=` value.",
        "In Power Apps, select the Stream control and paste it into **Stream URL**."
      ),
      p("A good URL starts with your organisation's `sharepoint.com` address and ends with the video's ID. Remove anything after the ID.")
    ),
    section(
      "gallery",
      "Show a different video for each record",
      code(`// strTraining.Stream URL (inside a gallery)
ThisItem.VideoEmbedUrl`),
      p("Store the embed URL in a text column, such as VideoEmbedUrl in a SharePoint list, and set the control's URL from it."),
      note("Inside a gallery the control doesn't remember where each video was paused. Keep the gallery short: Microsoft says more than four videos on one screen can cause performance problems.")
    ),
    section(
      "limits",
      "Limits to know",
      ul(
        "Only sharepoint.com URLs are supported. Other addresses show an invalid URL error.",
        "Auto start, autoplay and start from a set time aren't available yet; Microsoft lists them as coming.",
        "It works in the Power Apps mobile app. On iPhone and iPad, users need **Settings** > **Power Apps** > **Allow Cross-Website Tracking** turned on.",
        "People still need permission to the video in SharePoint or OneDrive. The app doesn't share it for you."
      )
    )
  ],
  faqs: [
    { question: "Why does the Stream control say the URL is invalid?", answer: "The URL isn't on sharepoint.com, or it has extra parameters after the UniqueId value. Copy the embed URL again from Share > Embed code and stop at the end of the ID." },
    { question: "Why won't the Stream video play on iPhone?", answer: "On iOS, turn on Settings > Power Apps > Allow Cross-Website Tracking. Also check the user has access to the video in SharePoint." },
    { question: "Can the Stream control autoplay a video?", answer: "Not yet. Microsoft lists autoplay, auto start and start from as coming soon." },
    { question: "Can I play a YouTube video with it?", answer: "No. It only takes Stream videos on sharepoint.com. Use the Video control for other sources." }
  ],
  relatedControls: ["audio-video", "gallery", "html-text"],
  relatedFunctions: ["launch-param"],
  relatedGuides: ["power-apps-modern-controls-themes"],
  relatedErrors: [],
  relatedPatterns: [],
  relatedTools: [],
  sources: [modern("new-stream-video-control", "Stream control (based on SharePoint) in Power Apps (preview)"), modernReference]
};

export const modernAttachmentsControl: ControlPage = {
  slug: "attachments-modern",
  name: "Attachments (modern, preview)",
  category: "Media and devices",
  title: "Modern Attachments control in Power Apps (preview): upload files outside a form",
  description: "How the preview modern Attachments control stages files that you save with Patch or SubmitForm, limits count, size and file types, works with SharePoint attachments and Dataverse file columns, and reports add errors.",
  keywords: ["Power Apps modern attachments", "attachments outside form Power Apps", "Power Apps upload file Patch", "AcceptedFileTypes Power Apps", "Dataverse file column Power Apps Patch", "DropZoneVisibility"],
  published,
  updated: published,
  quickAnswer: "The modern Attachments control works inside or outside a form. Adding a file only stages it: save with SubmitForm in a form, or Patch the Attachments output to SharePoint or Dataverse. MaxAttachments limits the count, MaxAttachmentSize the size of each new file in MB, and AcceptedFileTypes the extensions, such as [\".pdf\", \".docx\"]. OnError runs when a file can't be added. It's in preview.",
  insert: "Turn on modern controls in **Settings** > **Updates**, then search the **Insert** pane for **Attachments**. In a form, select the modern Attachments control in the attachments data card.",
  versions: "Modern, in preview. The classic [Attachments](/controls/attachments) control only saves through a form.",
  watchOut: "Files aren't saved when they're added, and a removed file isn't deleted until you save. IsUploading only means the file is still being staged, not that it's stored.",
  properties: [
    ["`Items`", "The files to show, such as a SharePoint item's Attachments. `Blank()` for a Dataverse file column."],
    ["`MaxAttachments`", "The most files allowed."],
    ["`MaxAttachmentSize`", "The largest new file, in MB. The data source's own limit still applies."],
    ["`AcceptedFileTypes`", "A one-column table of extensions, such as `[\".pdf\", \".docx\"]`. Files already saved aren't affected."],
    ["`DropZoneVisibility`", "`DropZoneVisibility.Auto` (default), `Visible`, `Hover` or `Hidden`."],
    ["`ShowFooter`", "Shows the count, unsaved count and Attach file button. Default true."],
    ["`DisplayMode`", "Edit adds and removes, View only lets people open files, Disabled turns it off."],
    ["`Attachments`", "Output. The files to save, for Patch or SubmitForm."],
    ["`AttachmentsCount`", "Output. Files not marked for removal."],
    ["`IsUploading`", "Output. true while files are being staged."],
    ["`OnAddFile`, `OnRemoveFile`", "Run once for each file added or removed."],
    ["`OnError`", "Runs when a file can't be added, for example when it's over a limit."]
  ],
  sections: [
    section(
      "sharepoint",
      "Save attachments to a SharePoint list item",
      code(`// attFiles.Items
galRequests.Selected.Attachments

// btnSave.OnSelect
Patch(
    Requests,
    galRequests.Selected,
    {Attachments: attFiles.Attachments}
)`),
      p("No form is needed. The Patch writes the whole set, so files the user removed are deleted and new ones are added.")
    ),
    section(
      "dataverse",
      "Save one file to a Dataverse file column",
      code(`// attDocument.Items
Blank()

// attDocument.MaxAttachments
1

// btnUpload.OnSelect
IfError(
    Patch(
        Projects,
        galProjects.Selected,
        {'Document File': {
            FileName: First(attDocument.Attachments).Name,
            Value: First(attDocument.Attachments).Value
        }}
    );
    Reset(attDocument),
    Notify("Upload failed: " & FirstError.Message, NotificationType.Error)
)`),
      note("A Dataverse file column holds one file a record, so set MaxAttachments to 1.")
    ),
    section(
      "errors",
      "Tell people why a file was refused",
      code(`// attFiles.OnError
Notify(Self.LastError.Message, NotificationType.Error)`),
      p("OnError covers adding, such as a file over MaxAttachmentSize or of the wrong type. Problems when saving come from Patch or SubmitForm, so handle those there, as in the example above.")
    ),
    section(
      "limits",
      "Limits to know",
      ul(
        "Drag and drop works in a web browser. On phones people pick files with the device's file picker.",
        "Downloads and file-size details vary by device on mobile.",
        "A file with the same name as one already added gets a suffix.",
        "The control's limits don't override the data source's size and file type rules.",
        "Microsoft marks it as preview, and preview features aren't meant for production use."
      )
    )
  ],
  faqs: [
    { question: "How do I save the modern Attachments control without a form?", answer: "Patch its Attachments output to the record, for example Patch(Requests, galRequests.Selected, {Attachments: attFiles.Attachments}) for a SharePoint list." },
    { question: "Why did my uploaded file disappear?", answer: "Adding a file only stages it. Nothing is stored until you run Patch or SubmitForm." },
    { question: "How do I allow only PDF files?", answer: "Set AcceptedFileTypes to [\".pdf\"]. The data source can still have its own rules." },
    { question: "Can I use it with a Dataverse file column?", answer: "Yes. Set Items to Blank(), MaxAttachments to 1, and Patch a record with FileName and Value from First(control.Attachments)." }
  ],
  relatedControls: ["attachments", "edit-form-display-form", "add-picture"],
  relatedFunctions: ["patch", "submitform", "iferror", "reset", "first-last", "notify"],
  relatedGuides: ["power-apps-save-photos-attachments-sharepoint", "power-apps-modern-controls-themes"],
  relatedErrors: [],
  relatedPatterns: ["power-apps-attachment-control-guidance"],
  relatedTools: [],
  sources: [modern("modern-control-attachments", "Attachments modern control in canvas apps (preview)"), modernReference, modernOverview]
};

export const modernControlsThree: ControlPage[] = [personaControl, streamControl, modernAttachmentsControl];
