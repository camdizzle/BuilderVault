import { code, learnDoc, note, ol, p, table, ul } from "../guides/types";
import type { ErrorPage } from "./types";

// Checked on 2026-12-15 against Microsoft's Power Apps support articles in SupportArticles-docs
// (support/power-platform/power-apps): manage-apps/something-went-wrong-error-codes.md (ms.date 08/04/2025),
// manage-apps/azure-key-vault-errors.md (08/04/2025), manage-apps/wrap-issues.md and
// mobile-apps/mobile-offline-troubleshooting.md. Key vault codes are grouped by fix: access, tags and the
// environment variable.

const base = { product: "Power Apps" as const, published: "2026-12-15", updated: "2026-12-15" };

const support = (page: string, label: string) => learnDoc(`troubleshoot/power-platform/power-apps/${page}`, label);
const wentWrongDoc = support("manage-apps/something-went-wrong-error-codes", "Something went wrong error when using the wrap feature");
const keyVaultDoc = support("manage-apps/azure-key-vault-errors", "Azure key vault errors in wrap for Power Apps");
const wrapIssuesDoc = support("manage-apps/wrap-issues", "Troubleshoot common issues when using the wrap feature");
const offlineDoc = support("mobile-apps/mobile-offline-troubleshooting", "Troubleshoot offline sync errors in the Power Apps mobile app");
const wrapHowTo = learnDoc("power-apps/maker/common/wrap/wrap-how-to", "Use the wrap wizard");
const keyVaultSetup = learnDoc("power-apps/maker/common/wrap/create-key-vault-for-code-signing", "Azure key vault for wrap");
const androidSign = learnDoc("power-apps/maker/common/wrap/code-sign-android", "Code sign for Android");
const offlineGuidelines = learnDoc("power-apps/mobile/mobile-offline-guidelines", "Mobile offline profile guidelines");

const offlineGuide = { href: "/guides/model-driven-app-mobile-offline", label: "Model-driven apps offline on mobile" };
const canvasOffline = { href: "/guides/power-apps-offline-savedata-loaddata", label: "Canvas apps offline with SaveData and LoadData" };

const wrapAppId = "4e1f8dc5-5a42-45ce-a096-700fa485ba20";
const servicePrincipal = code(`Connect-AzureAD -TenantId <your tenant ID>
New-AzureADServicePrincipal -AppId ${wrapAppId} -DisplayName "Wrap KeyVault Access App"`, "Add the wrap service principal (PowerShell, as an Entra admin)");

const signInHashUri: ErrorPage = {
  ...base,
  slug: "something-went-wrong-5objp-power-apps-wrap-sign-in",
  message: "Something went wrong. [5objp]",
  title: "Fix \"Something went wrong [5objp]\" when signing in to a wrapped Power Apps mobile app",
  shortTitle: "Something went wrong [5objp] in a wrapped app",
  description: "Why a wrapped Power Apps mobile app fails to sign in with 5objp, how to check the Android signature hash and redirect URI in Microsoft Entra, and how to avoid it next build.",
  keywords: ["Something went wrong 5objp", "5objp Power Apps wrap", "wrap app sign in error Android", "wrap signature hash mismatch", "wrap redirect URI mismatch"],
  quickAnswer: "The app's sign-in doesn't match its Microsoft Entra app registration. Either the Android build was signed with a different key than the signature hash registered, or the redirect URI the app uses doesn't match the registered one exactly, including letter case and encoding. Check the Android platform's hash and redirect URI under Authentication in the app registration.",
  variants: ["Something went wrong [5objp]"],
  meaning: [
    p("A wrapped app signs users in through its own Entra app registration. Entra only accepts the sign-in if the app's identity, its signature hash on Android and its redirect URI, matches what's registered. 5objp means it didn't, even though the build succeeded.")
  ],
  causes: [
    ol(
      "A different keystore was used to sign the APK than the one whose hash is registered.",
      "The hash was generated or copied wrongly, for example with extra spaces.",
      "The redirect URI or bundle ID differs in letter case, or encoded characters such as %2F don't match."
    )
  ],
  fixes: [
    ol(
      "Generate the signature hash from the keystore you actually signed the app with, following Microsoft's Android code signing steps.",
      "In the Microsoft Entra admin center, open **App registrations**, select the app, then **Authentication**.",
      "Under **Platform configurations**, check the **Android** entry lists that hash. Add or correct it and save.",
      "To see the redirect URI the app really uses, install the APK in an Android Studio emulator, try to sign in and read the URI on the error screen. Decode any %2F to / in the hash part.",
      "Compare that URI character by character with the registered one, and add it if it's missing."
    )
  ],
  prevention: [
    ul(
      "Copy the bundle ID and hash from the build output, never retype them.",
      "Keep one keystore per app and store it safely, so every build signs with the same key."
    )
  ],
  faqs: [
    { question: "The build succeeded. Why does sign-in fail?", answer: "Building and signing in are separate. The build can succeed with any key, but Entra only accepts sign-ins from the hash and redirect URI it has registered." },
    { question: "Are redirect URIs case-sensitive?", answer: "Yes. Microsoft notes a different letter case in the bundle ID or URI is enough to cause this error." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [],
  relatedErrors: ["something-went-wrong-2002-9n155-power-apps-wrap-multitenant", "wrap-azure-key-vault-access-errors-1000118-1000119-1000131"],
  sources: [wentWrongDoc, androidSign, wrapHowTo]
};

const multitenant: ErrorPage = {
  ...base,
  slug: "something-went-wrong-2002-9n155-power-apps-wrap-multitenant",
  message: "Something went wrong [2002]",
  title: "Fix \"Something went wrong [2002]\" and error code 9n155 in a wrapped Power Apps app",
  shortTitle: "Something went wrong [2002] (9n155) in a wrapped app",
  description: "Why a wrapped Power Apps mobile app can't authenticate with error 2002 or 9n155, and how to set the app registration's supported account types to multitenant.",
  keywords: ["Something went wrong 2002", "9n155", "Power Apps wrap 9n155", "wrap app registration multitenant", "wrap supported account types"],
  quickAnswer: "The wrapped app's Entra app registration is single-tenant. Wrap needs it to accept accounts in any organizational directory. In the app registration, set Supported account types to Accounts in any organizational directory (multitenant) and save.",
  variants: ["Error code 9n155"],
  meaning: [
    p("Microsoft says this happens when the app registration doesn't support multitenant accounts. The wrap wizard creates registrations as single-tenant by default, so it's common if nobody changed that setting afterwards.")
  ],
  causes: [
    ol(
      "The registration was created by the wrap wizard and left on its single-tenant default.",
      "Single tenant was picked when the registration was created by hand."
    )
  ],
  fixes: [
    ol(
      "In the Microsoft Entra admin center, open **App registrations** and select the app.",
      "In **Essentials**, check **Supported account types**. It should read **Multiple organizations**.",
      "If not, change it to **Accounts in any organizational directory (Any Microsoft Entra directory - Multitenant)** and save.",
      "Sign in to the app again."
    )
  ],
  prevention: [
    ul("Add the multitenant check to your wrap release checklist, next to the API permissions and redirect URIs.")
  ],
  faqs: [
    { question: "Does multitenant mean anyone can use my app?", answer: "The setting lets the registration accept work accounts from any directory. Who can open the app and its data is still controlled by app sharing, licences and Dataverse security." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [],
  relatedErrors: ["something-went-wrong-5objp-power-apps-wrap-sign-in"],
  sources: [wentWrongDoc, wrapIssuesDoc]
};

const keyVaultAccess: ErrorPage = {
  ...base,
  slug: "wrap-azure-key-vault-access-errors-1000118-1000119-1000131",
  message: "Key vault doesn't exist or is missing access privileges.",
  title: "Fix wrap key vault access errors 1000118, 1000119 and 1000131 in Power Apps",
  shortTitle: "Wrap key vault missing access (1000118, 1000119, 1000131)",
  description: "Why the Power Apps wrap wizard can't reach your Azure key vault for code signing, and how to add the wrap service principal, the Reader role and an access policy.",
  keywords: ["1000118", "1000119", "1000131", "Key vault doesn't exist or is missing access privileges", "Default subscription not found or missing access permissions", "Power Apps wrap key vault error"],
  quickAnswer: "Wrap can't see or read the key vault that holds your signing certificates. Put the key vault in the tenant's default subscription, add the wrap service principal to Entra, give it the Reader role on the key vault and, for vault access policy, an access policy. Then run the build again.",
  variants: [
    "Default subscription not found or missing access permissions.",
    "No tags or missing access permission for the specified Azure Key Vault."
  ],
  meaning: [
    table(
      ["Code", "Message"],
      ["1000118", "Default subscription not found or missing access permissions."],
      ["1000119", "Key vault doesn't exist or is missing access privileges."],
      ["1000131", "No tags or missing access permission for the specified Azure Key Vault."]
    ),
    p("All three come down to the wrap service not being able to read the key vault.")
  ],
  causes: [
    ol(
      "The key vault isn't in the tenant's default subscription.",
      "The wrap service principal hasn't been added to the tenant.",
      "The service principal has no Reader role, or no access policy, on the key vault.",
      "For 1000131, the environment variable points at the wrong key vault, or the vault has no tags for the bundle ID."
    )
  ],
  fixes: [
    ol(
      "Confirm the key vault is in the tenant's **Default subscription**, and that it uses **Vault access policy**.",
      "As an Entra admin, add the wrap service principal with PowerShell (below).",
      "In the Azure portal, open the key vault, then **Access control (IAM)** > **Add role assignment**. Pick **Reader**, then add the Wrap KeyVault Access App as a member.",
      "Add an access policy on the key vault for the same app.",
      "For 1000131, also check the key vault resource ID in the environment variable and that the vault has the tags for your bundle ID."
    ),
    servicePrincipal
  ],
  prevention: [
    ul("Set up one key vault for wrap with Microsoft's key vault steps before the first build, and record its resource ID.")
  ],
  faqs: [
    { question: "What is the wrap service principal's app ID?", answer: `Microsoft's steps add the app ID ${wrapAppId} with the display name Wrap KeyVault Access App.` }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [],
  relatedErrors: ["wrap-azure-key-vault-tag-errors-1000120-1000121-1000122-1000123", "wrap-key-vault-environment-variable-1000130-1000132"],
  sources: [keyVaultDoc, keyVaultSetup]
};

const keyVaultTags: ErrorPage = {
  ...base,
  slug: "wrap-azure-key-vault-tag-errors-1000120-1000121-1000122-1000123",
  message: "Android keystore isn't valid. Ensure that the tag {Bundle ID}.{keystore} is present and uses the correct case sensitivity.",
  title: "Fix wrap key vault tag errors 1000120 to 1000123 and 1000128 in Power Apps",
  shortTitle: "Wrap key vault tag missing (1000120 to 1000123, 1000128)",
  description: "Why the Power Apps wrap wizard says your keystore, iOS certificate, provisioning profile, organization ID or access key isn't valid, and which key vault tag each one needs.",
  keywords: ["1000120", "1000121", "1000122", "1000123", "1000128", "Android keystore isn't valid", "iOS certificate isn't valid. Missing Tag and/or Secret", "No organization ID tags found on key vault"],
  quickAnswer: "Wrap finds signing files in the key vault by tags. Each error names a missing or wrongly cased tag. Add the tag with the exact name and case: organization-id for the environment's organization ID, and your bundle ID as the tag name for the Android certificate, iOS certificate and iOS provisioning profile.",
  variants: [
    "No organization ID tags found on key vault. Ensure that the tag {Bundle ID}.{organization-id} is present and uses the correct case sensitivity.",
    "iOS certificate isn't valid. Missing Tag and/or Secret. Ensure that the tag {Bundle ID}.{cert} is present and uses the correct case sensitivity.",
    "iOS profile isn't valid. Ensure that the tag {Bundle ID}.{profile} is present and uses the correct case sensitivity.",
    "Missing access key required to access the Azure Blob Storage location. Ensure that the tag {Bundle ID}.{accessKey} is present and uses the correct case sensitivity."
  ],
  meaning: [
    table(
      ["Code", "What's missing", "Fix"],
      ["1000120", "Organization ID tag", "Tag named organization-id, value the environment's Organization ID from the Power Platform admin center"],
      ["1000121", "Android keystore", "Import the Android certificate, tag name = bundle ID, value = the certificate's name"],
      ["1000122", "iOS certificate", "Import the iOS certificate, tag name = bundle ID, value = the certificate's name"],
      ["1000123", "iOS provisioning profile", "Import the profile as a secret, tag name = bundle ID, value = the secret's name"],
      ["1000128", "Blob Storage access key", "Add the storage account's access key to the key vault"]
    )
  ],
  causes: [
    ol(
      "A certificate or profile was uploaded without a tag.",
      "The tag name doesn't match the bundle ID in the wrap project exactly, including case.",
      "The iOS provisioning profile was uploaded as a certificate instead of a secret."
    )
  ],
  fixes: [
    ol(
      "Copy the bundle ID from your wrap project.",
      "In the key vault, open the certificate or secret named in the error and add the tag from the table.",
      "For 1000120, copy the Organization ID from the environment in the Power Platform admin center and add it as the organization-id tag.",
      "Build again."
    ),
    note("Microsoft lists what a key vault needs: for Android one tag and one certificate; for iOS two tags, one certificate and one secret.")
  ],
  prevention: [
    ul("Keep a short checklist of the tags per platform and tick it off each time you renew a certificate.")
  ],
  faqs: [
    { question: "Are key vault tags case-sensitive for wrap?", answer: "Yes. Each message asks you to make sure the tag uses the correct case." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [],
  relatedErrors: ["wrap-azure-key-vault-access-errors-1000118-1000119-1000131", "wrap-key-vault-environment-variable-1000130-1000132"],
  sources: [keyVaultDoc, keyVaultSetup, wrapIssuesDoc]
};

const keyVaultEnvVar: ErrorPage = {
  ...base,
  slug: "wrap-key-vault-environment-variable-1000130-1000132",
  message: "Missing environment variable 'PA_Wrap_KV_ResourceID' for the targeted environment.",
  title: "Fix wrap errors 1000130 and 1000132: missing key vault environment variable",
  shortTitle: "Wrap: missing PA_Wrap_KV_ResourceID (1000130, 1000132)",
  description: "Why the Power Apps wrap wizard can't find which Azure key vault to use, and how to set the PA_Wrap_KV_ResourceID environment variable to the key vault's resource ID.",
  keywords: ["PA_Wrap_KV_ResourceID", "1000130", "1000132", "Missing default value: The required environment variable for setting up Azure Key Vault", "Power Apps wrap environment variable"],
  quickAnswer: "Wrap reads the key vault's resource ID from an environment variable named PA_Wrap_KV_ResourceID in the target environment. Create it if it's missing, check the name has no typos, and give it the resource ID of the key vault that holds your tagged certificates.",
  variants: ["Missing default value: The required environment variable for setting up Azure Key Vault in the wrap wizard isn't set."],
  meaning: [
    table(
      ["Code", "Message"],
      ["1000130", "Missing default value: The required environment variable for setting up Azure Key Vault in the wrap wizard isn't set."],
      ["1000132", "Missing environment variable 'PA_Wrap_KV_ResourceID' for the targeted environment."]
    )
  ],
  causes: [
    ol(
      "The environment variable doesn't exist in the target environment.",
      "It exists but has no value, or its name has a typo.",
      "It points at a key vault that doesn't have the tags for this bundle ID."
    )
  ],
  fixes: [
    ol(
      "In the target environment, look for the environment variable PA_Wrap_KV_ResourceID. Create it if it's missing, with exactly that name.",
      "Set its value to the key vault's resource ID, from the key vault's properties in the Azure portal.",
      "Confirm that key vault has all the tags for the bundle ID in your wrap project.",
      "Run the wrap build again."
    )
  ],
  prevention: [
    ul("Include the environment variable in the solution you deploy, with the value set per environment.")
  ],
  faqs: [
    { question: "Where do I find a key vault's resource ID?", answer: "In the Azure portal, open the key vault and look at its properties. It starts with /subscriptions/." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [{ href: "/guides/power-platform-connection-references-environment-variables", label: "Connection references and environment variables" }],
  relatedErrors: ["wrap-azure-key-vault-access-errors-1000118-1000119-1000131", "wrap-azure-key-vault-tag-errors-1000120-1000121-1000122-1000123"],
  sources: [keyVaultDoc, wrapHowTo]
};

const offlineProfile: ErrorPage = {
  ...base,
  slug: "we-are-unable-to-sync-offline-data-for-you-power-apps-mobile",
  message: "We are unable to sync offline data for you. No profile assigned to the user.",
  title: "Fix \"We are unable to sync offline data for you\" in the Power Apps mobile app",
  shortTitle: "We are unable to sync offline data for you",
  description: "Why the Power Apps mobile app can't sync offline data because of how the mobile offline profile is assigned to the user or the app, and how to fix each of the three variants.",
  keywords: ["We are unable to sync offline data for you", "No profile assigned to the user", "App module has no mobile offline profile assigned", "Power Apps mobile offline sync error", "mobile offline profile"],
  quickAnswer: "Offline sync needs exactly one mobile offline profile that covers both the app and the user. The message tells you which part is missing: the user isn't in a profile, the app has no profile, or role-based profile access is on and the app has more than one profile. Fix the assignment in the app designer or the profile, then sync again.",
  variants: [
    "We are unable to sync offline data for you. App module has no mobile offline profile assigned.",
    "We are unable to sync offline data for you. Role based profile access is enabled and app module has more than one mobile offline profile assigned."
  ],
  meaning: [
    table(
      ["Ending of the message", "Fix"],
      ["No profile assigned to the user.", "Add the user, or a team they're in, to the mobile offline profile"],
      ["App module has no mobile offline profile assigned.", "Assign a mobile offline profile to the app"],
      ["Role based profile access is enabled and app module has more than one mobile offline profile assigned.", "Select only one profile for the app in the model-driven app designer"]
    )
  ],
  causes: [
    ol(
      "Offline was turned on for the app but no profile was selected.",
      "The user is new and wasn't added to the profile, or isn't in the team that is.",
      "Several profiles were selected for the app while role-based profile access is on."
    )
  ],
  fixes: [
    ol(
      "Open the model-driven app in the app designer and check its offline settings. Make sure exactly one profile is selected if role-based access is on.",
      "Open the mobile offline profile and add the user, or a team they belong to.",
      "Save and publish the app, then on the device open the app and sync again.",
      "Make sure the user has the latest Power Apps mobile app from their app store."
    )
  ],
  prevention: [
    ul("Assign offline profiles to teams rather than individual users, so new starters are covered when they join the team.")
  ],
  faqs: [
    { question: "Who can fix this, the user or the maker?", answer: "The maker or an admin. Users can't add themselves to an offline profile." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [offlineGuide, canvasOffline],
  relatedErrors: ["number-of-records-exceeds-supported-limit-power-apps-mobile-offline"],
  sources: [offlineDoc, offlineGuidelines]
};

const offlineSize: ErrorPage = {
  ...base,
  slug: "number-of-records-exceeds-supported-limit-power-apps-mobile-offline",
  message: "The number of records being downloaded exceeds the supported limit. Contact your admin to reduce the record count.",
  title: "Fix offline sync errors: too many records or \"taking a while to calculate data to download\"",
  shortTitle: "Offline sync: too many records or download timed out",
  description: "Why Power Apps mobile offline sync downloads too many records or times out calculating them, and how to tighten the offline profile filters so sync finishes.",
  keywords: ["The number of records being downloaded exceeds the supported limit", "It's taking a while to calculate data to download", "Power Apps offline sync timeout", "mobile offline profile filter"],
  quickAnswer: "The mobile offline profile asks for more data than the device can sync. Make each table's filter in the profile narrower, such as only rows the user owns or rows changed recently, and simplify filters on related tables. Then sync again.",
  variants: [
    "It's taking a while to calculate data to download (entity with timeout: [table name])",
    "The operation timed out. This may be because of ongoing server updates. Please try again later.",
    "Failed to download because we cannot connect to the server."
  ],
  meaning: [
    table(
      ["Message", "What to do"],
      ["The number of records being downloaded exceeds the supported limit.", "Filter the profile to download fewer records"],
      ["It's taking a while to calculate data to download (entity with timeout: table)", "Simplify the filters on that table and its related tables"],
      ["The operation timed out. This may be because of ongoing server updates.", "Wait and try later; import solutions outside working hours"],
      ["Failed to download because we cannot connect to the server.", "Check the device has a strong connection and try again"]
    )
  ],
  causes: [
    ol(
      "A table in the profile is set to download all rows.",
      "Filters on related tables pull in large numbers of rows indirectly.",
      "Complex filters that take too long for the server to work out."
    )
  ],
  fixes: [
    ol(
      "Open the mobile offline profile and find the table named in the message, or the largest tables.",
      "Change its filter to download fewer rows, such as rows the user owns or rows modified in the last few weeks.",
      "Review related tables and remove relationships the offline app doesn't need.",
      "Publish and sync again on the device."
    )
  ],
  prevention: [
    ul(
      "Follow Microsoft's offline profile guidelines when you design the profile, not after users report errors.",
      "Test the first sync with a user who has the most data, not a test account with little."
    )
  ],
  faqs: [
    { question: "Can I raise the offline record limit?", answer: "Microsoft's recommended action is to change the profile filter so fewer records download." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [offlineGuide],
  relatedErrors: ["we-are-unable-to-sync-offline-data-for-you-power-apps-mobile"],
  sources: [offlineDoc, offlineGuidelines]
};

export const wrapOfflineErrors: ErrorPage[] = [signInHashUri, multitenant, keyVaultAccess, keyVaultTags, keyVaultEnvVar, offlineProfile, offlineSize];
