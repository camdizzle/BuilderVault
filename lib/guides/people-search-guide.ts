import { automateDoc, code, learnDoc, note, ol, p, section, table, tool, type Guide } from "./types";

// Checked on 2026-12-01 against the Office 365 Users connector reference (SearchUserV2, UserProfile_V2, Manager_V2,
// DirectReports_V2, UserPhoto_V2, UserPhotoMetadata, deprecated V1 actions, known issues and the 1,000 calls per
// 60 seconds limit) and the Combo box control docs.

const published = "2026-12-01";

export const peopleSearchGuide: Guide = {
  slug: "office-365-users-search-people-power-apps-power-automate",
  title: "Search for people with Office 365 Users in Power Apps and Power Automate",
  shortTitle: "Search for people with Office 365 Users",
  description: "Find people in your organisation with Search for users (V2), then read their profile, manager, direct reports and photo. Covers the V2 actions to use, a people picker, empty search results, guests, and the errors you will meet.",
  eyebrow: "Power Apps how-to",
  keywords: [
    "Office365Users SearchUserV2",
    "Power Apps search users",
    "Power Apps people picker Office 365 Users",
    "Power Automate search for users V2",
    "Office 365 Users get manager V2",
    "Office 365 Users direct reports",
    "Office365Users UserPhotoV2"
  ],
  published,
  updated: published,
  quickAnswer: "Use Search for users (V2), which is SearchUserV2 in Power Apps, to find people by name, email or user principal name. Read the results from .value. Use the V2 actions for profiles, managers, direct reports and photos, because the V1 actions are deprecated. Set isSearchTermRequired to true so an empty search returns nobody instead of up to 1,000 people, and ask only for the fields you need with Select fields, because some tenants block the default field list.",
  sections: [
    section(
      "actions",
      "Which actions to use",
      table(
        ["Task", "Power Automate action", "Power Apps function"],
        ["Find people by name or email", "Search for users (V2)", "`Office365Users.SearchUserV2`"],
        ["Read one person's profile", "Get user profile (V2)", "`Office365Users.UserProfileV2`"],
        ["Read the signed-in user's profile", "Get my profile (V2)", "`Office365Users.MyProfileV2`"],
        ["Find someone's manager", "Get manager (V2)", "`Office365Users.ManagerV2`"],
        ["List someone's direct reports", "Get direct reports (V2)", "`Office365Users.DirectReportsV2`"],
        ["Get a photo", "Get user photo (V2)", "`Office365Users.UserPhotoV2`"],
        ["Check whether a photo exists", "Get user photo metadata", "`Office365Users.UserPhotoMetadata`"]
      ),
      note("Search for users, Get user profile (V1), Get manager (V1), Get direct reports (V1), Get my profile (V1) and Get user photo (V1) are deprecated. If an older app or flow uses them, move it to the V2 actions.")
    ),
    section(
      "search",
      "Search for users (V2)",
      p("The search term is matched against display name, first name, surname, email, mail nickname and user principal name. It takes three optional parameters:"),
      table(
        ["Parameter", "What it does"],
        ["searchTerm", "The text to look for"],
        ["top", "How many results to return. The default is 1,000"],
        ["isSearchTermRequired", "When true, an empty search returns nobody. When false, an empty search returns everyone, up to top"]
      ),
      p("Results come back in a `value` array. Each person has fields such as DisplayName, Mail, JobTitle, Department and UserPrincipalName."),
      code(`// A gallery or combo box that searches as the user types
Office365Users.SearchUserV2(
    {
        searchTerm: txtSearch.Text,
        top: 25,
        isSearchTermRequired: true
    }
).value`, "Power Apps"),
      p("In Power Automate, add **Search for users (V2)**, set **Search term**, **Top** and **Is search term required**, and loop over or `first()` the `value` output."),
      note("Always set top. Without it one search can return up to 1,000 people, which makes the screen that shows them slow to load.")
    ),
    section(
      "picker",
      "Build a people picker",
      p("A combo box makes a good people picker. Set its Items to the search, using the text the user has typed, and choose the **Person** layout to show a name, job title and picture."),
      code(`Office365Users.SearchUserV2(
    {
        searchTerm: cmbPeople.SearchText,
        top: 20,
        isSearchTermRequired: true
    }
).value`, "Combo box Items"),
      p("Show `DisplayName` as the primary text and `Mail` or `JobTitle` as the secondary text. To save the chosen person to a SharePoint person column, see [Patch a SharePoint people picker field](/patterns/patch-sharepoint-people-picker-power-apps). The [combo box guide](/guides/power-apps-combo-box-items-default-selected-items-save) covers defaults and saving in general.")
    ),
    section(
      "profile",
      "Profile, manager and direct reports",
      p("The profile, manager and direct reports actions take a user principal name or email. Each has a **Select fields** parameter. Use it: without it, a long default list of fields is requested, and Microsoft notes that tenants which block some of those fields return 403 Forbidden."),
      code(`// One person's details
Office365Users.UserProfileV2(varEmail, { '$select': "displayName,jobTitle,department,mail" })

// Their manager, allowing for people without one
IfError(
    Office365Users.ManagerV2(varEmail, { '$select': "displayName,mail" }),
    Blank()
)

// Their direct reports
Office365Users.DirectReportsV2(varEmail, { '$select': "displayName,mail,jobTitle", '$top': 50 }).value`, "Power Apps"),
      p("Get manager (V2) fails with `No manager found for the specified user` when nobody is set as the manager in Microsoft Entra ID, which is normal for the top of the organisation and for many guests and service accounts. Wrap it in `IfError` in an app, or use **Configure run after** in a flow."),
      p("Get direct reports (V2) returns every report by default. Set Top when you only need a few.")
    ),
    section(
      "photos",
      "Photos",
      p("`Office365Users.UserPhotoV2(email)` returns the image itself, which you can put straight into an Image control's Image property. Not everyone has a photo, and asking for one that doesn't exist returns an error, so check first in a large gallery:"),
      code(`If(
    Office365Users.UserPhotoMetadata(ThisItem.Mail).HasPhoto,
    Office365Users.UserPhotoV2(ThisItem.Mail)
)`, "Image property"),
      p("When the person has no photo the Image is blank, so place a label with their initials behind it."),
      note("Each photo is a separate call. In a gallery of 50 people that is 50 calls every time the gallery loads, so consider showing initials and loading the photo only on a details screen.")
    ),
    section(
      "errors",
      "Errors and how to fix them",
      table(
        ["Error", "Cause", "Fix"],
        ["`403 Insufficient privileges to complete the operation` on search", "The user is a guest. Microsoft says guests are limited by design", "Use a flow running under a member account, or search a list of people you maintain"],
        ["`403 Forbidden` on profile, manager or direct reports", "The tenant blocks some of the default fields", "Pass Select fields with only the fields you need"],
        ["`401 Unauthorized` on Get my profile (V2)", "The user is a guest", "Use `User()` for the name and email instead"],
        ["`No manager found for the specified user`", "No manager is set in Microsoft Entra ID", "Handle it with `IfError` or run after"],
        ["Blocked by Conditional Access", "A tenant policy blocks the connector", "Ask your administrator"]
      ),
      p("The connector allows 1,000 calls per connection every 60 seconds. Searching on every keystroke in a busy app can get close. Search when the user presses a button, or turn on DelayOutput on the search box so it only updates when typing pauses.")
    ),
    section(
      "flow",
      "In a flow: look up a person and their manager",
      ol(
        "**Search for users (V2)** with the name or email from the trigger, **Top** set to 1 and **Is search term required** set to Yes.",
        "A **Condition** that checks the result isn't empty, using the expression below.",
        "**Get manager (V2)** with the person's Mail from `first()` of the results, and **Select fields** set to `displayName,mail`.",
        "Set the next action to run after Get manager succeeds or fails, and send the approval to a fallback address when no manager is found."
      ),
      code(`empty(outputs('Search_for_users_(V2)')?['body/value'])`, "Condition: is equal to false"),
      tool("power-automate-expression-builder", "Build and check the expressions that read the search results in the expression builder.")
    )
  ],
  faqs: [
    { question: "What is the difference between SearchUser and SearchUserV2?", answer: "SearchUser is deprecated. Use SearchUserV2, which returns the results in a value array and has a parameter that returns nobody when the search term is empty." },
    { question: "Why does Office365Users.SearchUserV2 return so many people?", answer: "An empty search term returns everyone up to the top limit, which defaults to 1,000. Set isSearchTermRequired to true and set top to a small number." },
    { question: "Why does Get manager (V2) fail?", answer: "The person has no manager set in Microsoft Entra ID, and the action returns No manager found for the specified user. Handle the error with IfError or a run-after setting." },
    { question: "Can guest users search for people with Office 365 Users?", answer: "Often not. Microsoft notes that Search for users (V2) can fail for guests with Insufficient privileges, and that guests are limited by design." }
  ],
  relatedTools: ["power-automate-expression-builder"],
  relatedPatterns: ["patch-sharepoint-people-picker-power-apps", "power-apps-current-user-profile-cache", "patch-sharepoint-multi-person-field"],
  relatedLinks: [
    { href: "/guides/power-apps-current-user-user-office365users-dataverse", label: "Get the current user in Power Apps" },
    { href: "/guides/power-apps-combo-box-items-default-selected-items-save", label: "Combo boxes in Power Apps" }
  ],
  sources: [
    learnDoc("connectors/office365users", "Office 365 Users connector reference"),
    learnDoc("power-apps/maker/canvas-apps/controls/control-combo-box", "Combo box control in Power Apps"),
    automateDoc("limits-and-config", "Limits and configuration in Power Automate")
  ]
};
