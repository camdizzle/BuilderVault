import { code, learnDoc, note, ol, p, section, table, ul, type Guide } from "./types";

// Checked on 2026-12-23 against Microsoft Learn's wrap pages: overview (updated 2025-06-16), prerequisites
// (2025-07-09), wrap-how-to (2026-06-12), code-sign-ios (2025-06-16), code-sign-android (2025-07-30) and the wrap
// FAQ (2026-10-13). Where pages disagree (minimum Android version, single-tenant app registrations), the guides follow
// the more specific page: prerequisites for device versions, wrap-how-to for the multitenant account type.

const published = "2026-12-23";

const wrapDoc = (page: string, label: string) => learnDoc(`power-apps/maker/common/wrap/${page}`, label);
const overviewDoc = wrapDoc("overview", "Overview of wrap");
const prereqDoc = wrapDoc("prerequisites", "System requirements and prerequisites for wrap");
const howToDoc = wrapDoc("wrap-how-to", "Wrap wizard: step-by-step guide to building your native mobile app");
const iosDoc = wrapDoc("code-sign-ios", "Manual code sign for iOS");
const androidDoc = wrapDoc("code-sign-android", "Code sign for Android");
const faqDoc = wrapDoc("faq", "Frequently asked questions for wrap");

const e = (slug: string, label: string) => `[${label}](/errors/${slug})`;

const wrapGuide: Guide = {
  slug: "power-apps-wrap-native-mobile-app",
  title: "Wrap a canvas app as a native iOS or Android app with Power Apps wrap",
  shortTitle: "Wrap an app as a native mobile app",
  description: "Use Power Apps wrap to turn one or more canvas apps into your own branded iOS and Android app. What you need, each step of the wrap wizard, the app registration and permissions, branding, where the builds go, how to distribute and update the app, and the limits.",
  eyebrow: "Power Apps how-to",
  keywords: ["Power Apps wrap", "wrap canvas app mobile app", "Power Apps native mobile app", "publish Power Apps to App Store", "Power Apps Google Play", "wrap wizard", "Power Apps branded mobile app", "Power Apps Intune app"],
  published,
  updated: published,
  quickAnswer: "Wrap packages one or more canvas apps into a branded mobile app that you sign and distribute yourself, through Microsoft Intune, Apple Business Manager, Google Play or direct install. Put the apps in a solution, then in Power Apps select Wrap, choose a primary app, enter a bundle ID, pick iOS and Android, choose where builds are stored, register the app in Microsoft Entra ID, add your branding and select Build. Users still need a Power Apps licence, but wrap itself doesn't need a premium licence. Changes you publish to the canvas apps reach the wrapped app without rewrapping.",
  sections: [
    section(
      "what",
      "What wrap gives you",
      ul(
        "Your own app, with your icon, splash screen, welcome screen and colours, instead of users opening apps inside Power Apps mobile.",
        "One **primary** app that opens first, and optional **secondary** apps that it opens with the Launch function.",
        "An iOS package (IPA), an Android package (APK), or an Android App Bundle (AAB) for Google Play.",
        "Distribution through Microsoft Intune, Apple Business Manager, Google Play or another mobile device management tool. Microsoft doesn't publish the app for you."
      ),
      table(
        ["Works", "Doesn't work"],
        ["Canvas apps", "Model-driven apps"],
        ["Several canvas apps from one environment", "Apps from different environments in one project"],
        ["Users with a Power Apps licence", "Users without one"],
        ["Microsoft Entra accounts, including guests set up by your admin", "Azure AD B2C sign-in"]
      ),
      note("Wrap doesn't support customer-managed keys or Customer Lockbox. Microsoft's FAQ says wrap uses Azure DevOps build pipelines and customer assets might be exposed to Microsoft service operators during the build.")
    ),
    section(
      "before",
      "What you need before you start",
      ul(
        "The canvas apps in a solution. Open the solution, select **Add existing** > **App** > **Canvas app**, and add them from the **Outside Dataverse** tab.",
        "Permission to create an app registration in Microsoft Entra ID, or an admin who can do it for you.",
        "An Azure subscription if you want automatic signing (Azure Key Vault) or builds stored in Azure Blob Storage.",
        "An Apple Developer Program account for iOS, and a Mac to sign iOS builds yourself. A Windows PC with Android Studio to sign Android builds yourself.",
        "Devices running iOS 14 or later, or Android 10 or later, to run the app."
      ),
      note("If your Conditional Access policies require multifactor authentication or approved client apps, check them with your admin first. A Require approved client app policy can block the wrapped app with a \"You can't get there from here\" message.")
    )
    ,
    section(
      "wizard",
      "Run the wrap wizard",
      ol(
        "Sign in to Power Apps, select **Wrap** in the left pane (it may be under **More**), choose the app, and select **Wrap**.",
        "**Select the apps**: pick the primary app and any secondary apps, then **Next**.",
        "**Choose the target platforms**: enter a bundle ID in reverse-domain form, such as com.contoso.fieldapp, and select iOS, Android or both. Turn on **Autosigning** if you want Azure Key Vault to sign the builds (see the [code signing guide](/guides/power-apps-wrap-code-signing-ios-android)).",
        "**Manage output**: choose Dataverse, which is recommended for testing and stores builds in a table in the environment, or Azure Blob Storage with a storage account, container and key vault.",
        "**Register your app**: pick an existing app registration you own or create one. For Android, enter the 28-character signature hash from your signing key.",
        "**Configure branding**: icons, splash and welcome images, background and button colours, and the status bar text theme.",
        "**Wrap up**: review and select **Build**. Open **View builds** to download the packages when they're ready."
      )
    ),
    section(
      "registration",
      "The app registration and permissions",
      p("Wrap needs a Microsoft Entra app registration with the **multitenant** account type: Accounts in any organizational directory. The wizard says single tenant isn't supported yet, and a single-tenant registration causes " + e("something-went-wrong-2002-9n155-power-apps-wrap-multitenant", "Something went wrong 2002") + "."),
      table(
        ["API", "Permission", "Why"],
        ["Dynamics CRM", "user_impersonation", "Calls Dataverse as the user"],
        ["Azure API Connections", "Runtime.All", "Calls connectors"],
        ["PowerApps Service", "User", "Runs the apps"],
        ["Power BI", "Power BI permissions", "Shows Power BI content in the apps"],
        ["Microsoft Mobile Application Management", "Access", "Power Apps uses the Intune SDK inside the app"]
      ),
      p("The wizard can fix the permissions in one step. If you're adding them by hand and two of the APIs don't appear, a tenant admin adds their service principals and allows the app as a third-party app:"),
      code(`Install-Module -Name Microsoft.Graph
Connect-MgGraph -TenantId <your tenant ID>
New-MgServicePrincipal -AppId fe053c5f-3692-4f14-aef2-ee34fc081cae -DisplayName "Azure API Connections"
New-MgServicePrincipal -AppId 475226c6-020e-4fb2-8a90-7a972cbfc1d4 -DisplayName "PowerApps Service"

# Then, in Windows PowerShell as an admin
Install-Module -Name Microsoft.PowerApps.Administration.PowerShell -AllowClobber -Force
Import-Module -Name Microsoft.PowerApps.Administration.PowerShell
Add-AdminAllowedThirdPartyApps   # enter the app registration's Application ID
Get-AdminAllowedThirdPartyApps`, "PowerShell"),
      p("Finally, under **Authentication** in the app registration, add an iOS platform with the bundle ID, and an Android platform with the bundle ID and signature hash. A mismatch here causes " + e("something-went-wrong-5objp-power-apps-wrap-sign-in", "Something went wrong 5objp") + " at sign-in.")
    ),
    section(
      "branding",
      "Branding rules",
      table(
        ["Item", "Rule"],
        ["iOS app icon", "PNG, 1024 x 1024 px or larger"],
        ["Android app icon", "PNG, 432 x 432 px or larger"],
        ["Splash and welcome screens", "PNG"],
        ["Background and button fill", "Hex colour codes"],
        ["Status bar text", "Light or Dark"]
      ),
      p("If you skip an image, wrap uses a default one.")
    ),
    section(
      "update",
      "Distribute and keep the app up to date",
      ul(
        "Sign the builds (see the [code signing guide](/guides/power-apps-wrap-code-signing-ios-android)), then distribute them through Intune, Apple Business Manager, Google Play or direct install.",
        "Publishing a change to a canvas app is enough. The wrapped app downloads it automatically.",
        "Rewrap and redistribute when you change the icon, colours or images, or add or remove an app.",
        "Microsoft recommends rewrapping at least monthly anyway, so the app picks up Power Apps mobile updates.",
        "Wrap projects can't be deleted. You can delete old build files from storage."
      )
    ),
    section(
      "errors",
      "If the build or sign-in fails",
      ul(
        e("wrap-azure-key-vault-access-errors-1000118-1000119-1000131", "Key vault access errors 1000118, 1000119 and 1000131"),
        e("wrap-azure-key-vault-tag-errors-1000120-1000121-1000122-1000123", "Key vault tag errors 1000120 to 1000123"),
        e("wrap-key-vault-environment-variable-1000130-1000132", "Key vault environment variable errors 1000130 and 1000132"),
        e("something-went-wrong-5objp-power-apps-wrap-sign-in", "Something went wrong 5objp at sign-in"),
        e("something-went-wrong-2002-9n155-power-apps-wrap-multitenant", "Something went wrong 2002 (single-tenant registration)")
      )
    )
  ],
  faqs: [
    { question: "Do I need a premium licence to use Power Apps wrap?", answer: "Microsoft's FAQ says you don't need a premium licence for wrap. Users of the wrapped app still need a Power Apps licence, and premium connectors in the apps need the licences they always need." },
    { question: "Can I wrap a model-driven app?", answer: "No. Wrap supports canvas apps only." },
    { question: "Do I have to rewrap every time I change the app?", answer: "No. Published changes to the canvas apps are downloaded by the wrapped app automatically. Rewrap when you change branding or the list of apps, and Microsoft recommends rewrapping at least monthly to pick up Power Apps mobile updates." },
    { question: "Does Microsoft publish my app to the App Store?", answer: "No. You sign the packages and distribute them yourself, through Intune, Apple Business Manager, Google Play or another device management tool." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/power-apps-wrap-code-signing-ios-android", label: "Sign wrapped apps for iOS and Android" },
    { href: "/guides/power-apps-offline-savedata-loaddata", label: "Canvas apps offline" },
    { href: "/guides/power-apps-guides-by-task", label: "Power Apps guides by task" }
  ],
  sources: [overviewDoc, prereqDoc, howToDoc, faqDoc]
};

const signingGuide: Guide = {
  slug: "power-apps-wrap-code-signing-ios-android",
  title: "Sign a wrapped Power Apps app for iOS and Android: Key Vault or manual",
  shortTitle: "Wrap code signing for iOS and Android",
  description: "How to sign the iOS and Android packages that Power Apps wrap builds: automatic signing with Azure Key Vault, or manual signing with keytool and apksigner on Windows and a provisioning profile and the signing script on a Mac. Includes the Android signature hash and Google Play builds.",
  eyebrow: "Power Apps how-to",
  keywords: ["Power Apps wrap code signing", "wrap Android signature hash", "wrap iOS provisioning profile", "wrap Azure Key Vault signing", "SignAndGenerateIPA", "apksigner Power Apps wrap", "wrap autosigning"],
  published,
  updated: published,
  quickAnswer: "Wrapped apps must be signed before devices will install them. Either turn on Autosigning in the wrap wizard, which signs with certificates you store and tag in Azure Key Vault, or sign yourself: on Windows, create a keystore with keytool and sign the APK with apksigner; on a Mac, create an App ID, a distribution certificate and a provisioning profile in your Apple Developer account and run the SignAndGenerateIPA.ps1 script that comes with the build. Google Play bundles (AAB) always need manual signing, and Xcode signing isn't supported.",
  sections: [
    section(
      "choose",
      "Automatic or manual signing",
      table(
        ["", "Automatic (Key Vault)", "Manual"],
        ["Where", "Wrap signs during the build", "You sign on your own PC or Mac"],
        ["Needs", "Azure Key Vault with tagged certificates and secrets, and an environment variable", "Android Studio and OpenSSL on Windows; a Mac with Xcode and PowerShell for iOS"],
        ["Android keystore file", ".pfx", ".jks"],
        ["Google Play AAB", "Not supported: sign manually", "Yes"],
        ["iOS enterprise distribution", "Not supported", "Yes"]
      ),
      p("Microsoft calls manual signing best for most scenarios. Automatic signing saves time once it's set up, and it's worth it when you rebuild often.")
    ),
    section(
      "android-hash",
      "Create the Android key and signature hash",
      p("You need the signature hash before you register the app, whichever way you sign. Install Android Studio and OpenSSL, and add the Android Studio jbr\\bin folder and the OpenSSL bin folder to your PATH. Then run:"),
      code(`keytool -genkey -alias powerappswrap -keyalg RSA -keystore powerappswrap.pfx -keysize 2048 -validity 10000
keytool -exportcert -alias powerappswrap -keystore powerappswrap.pfx | openssl sha1 -binary | openssl base64`, "Windows command prompt (use .jks instead of .pfx for manual signing)"),
      p("The first command asks for a keystore password and your name and organisation. The second prints the 28-character hash. Enter it in the wizard and on the Android platform of the app registration. Keep the keystore and password safe: every future build must be signed with the same key, or sign-in fails.")
    ),
    section(
      "android-manual",
      "Sign an Android APK manually",
      ol(
        "Download the APK from **View builds**.",
        "Find apksigner: in Android Studio, **Tools** > **SDK Manager** shows the SDK location; apksigner is in build-tools under a version folder.",
        "Sign and then verify the package:"
      ),
      code(`apksigner.bat sign --ks C:\\Keys\\powerappswrap.jks --ks-key-alias powerappswrap C:\\Builds\\MyApp.apk
apksigner.bat verify --verbose C:\\Builds\\MyApp.apk`, "Windows"),
      p("Distribute the signed APK through Intune or install it directly. For Google Play, sign the AAB build manually following Google's app signing steps.")
    ),
    section(
      "ios-manual",
      "Sign an iOS build manually on a Mac",
      ol(
        "Install Xcode and PowerShell for macOS, and enrol in the Apple Developer Program (the Enterprise program for in-house distribution).",
        "In your Apple Developer account, create an **App ID** with an explicit bundle ID matching the wrap project. Turn on Associated Domains, iCloud, NFC Tag Reading and Push Notifications.",
        "Create a certificate signing request in **Keychain Access**, then create a distribution certificate (App Store and Ad Hoc, or Enterprise Distribution), download it and double-click to install it.",
        "For testing on specific devices, register their UDIDs under **Devices**.",
        "Create a **provisioning profile** (Ad Hoc for testing, App Store for production) for the App ID, certificate and devices, download it and double-click it.",
        "Download and unzip iOS-Archive.zip from your build. For enterprise signing, set the method in the export options plist file to enterprise.",
        "In Terminal, go to the unzipped folder, run pwsh, then run the signing script:"
      ),
      code(`./SignAndGenerateIPA.ps1 -CodeSigningIdentity "iPhone Distribution: Contoso (TEAMID)" -ProvisioningProfilePath "/Users/me/Downloads/FieldApp.mobileprovision"`, "PowerShell on macOS"),
      p("The code signing identity is the certificate name shown in the provisioning profile's details. The script creates an .ipa you can install on registered devices with Finder or distribute through Intune or Apple Business Manager. If it fails, delete the folder, unzip the archive again and rerun it."),
      note("Signing with Xcode isn't supported for wrapped apps. Use the script.")
    ),
    section(
      "key-vault",
      "Set up automatic signing with Azure Key Vault",
      ol(
        "In the wizard's target platform step, turn on **Autosigning** and select **Configure**. Choose the subscription, resource group and key vault, or create one if you're an Azure admin.",
        "The wizard checks the wrap service principal, its Reader role, access policies and the environment variable. Fix anything it flags.",
        "Upload your certificates to the key vault and tag them so wrap can find them: for Android, the .pfx keystore; for iOS, the distribution certificate and the provisioning profile as a secret. The tag name is your bundle ID, and the vault also needs an organization-id tag with the environment's organization ID.",
        "Enter the certificate name in the wizard and select **Finish**."
      ),
      p("If you set it up outside the wizard, create an environment variable with the display name PA_Wrap_KV_ResourceID in a solution whose publisher prefix is new, and set its default value to the key vault's resource ID from **Properties** in the Azure portal."),
      p("Key vault errors and their fixes: " + [
        e("wrap-azure-key-vault-access-errors-1000118-1000119-1000131", "access errors"),
        e("wrap-azure-key-vault-tag-errors-1000120-1000121-1000122-1000123", "tag errors"),
        e("wrap-key-vault-environment-variable-1000130-1000132", "environment variable errors")
      ].join(", ") + ".")
    )
  ],
  faqs: [
    { question: "Where do I find the Android signature hash for wrap?", answer: "Run keytool -exportcert on your keystore and pipe it through openssl sha1 -binary and openssl base64. The result is a 28-character string you enter in the wizard and on the app registration's Android platform." },
    { question: "Can I sign a wrapped iOS app with Xcode?", answer: "No. Microsoft says Xcode signing isn't supported. Use the SignAndGenerateIPA.ps1 script that comes with the iOS archive." },
    { question: "Does automatic signing work for Google Play?", answer: "No. Android App Bundles for Google Play must be signed manually, whichever option you chose in the wizard." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/power-apps-wrap-native-mobile-app", label: "Wrap a canvas app as a native mobile app" },
    { href: "/guides/power-apps-guides-by-task", label: "Power Apps guides by task" }
  ],
  sources: [androidDoc, iosDoc, howToDoc, wrapDoc("create-key-vault-for-code-signing", "Create Azure Key Vault for wrap"), faqDoc]
};

export const wrapGuides: Guide[] = [wrapGuide, signingGuide];
