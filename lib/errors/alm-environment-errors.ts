import { code, learnDoc, note, ol, p, table, ul } from "../guides/types";
import type { ErrorPage } from "./types";

// Checked on 2026-12-25 against Microsoft's "Working with solutions" support articles in SupportArticles-docs
// (support/power-platform/dataverse/working-with-solutions):
// - environment-variable-key-vault-auth-error.md ("User is not authorized to read secrets" error, dated 2026-04-03)
// - solution-checker-enforcement-import-issues.md (solution checker enforcement in Managed Environments)
// - install-failure-priviledge-not-assigned.md (solution import or app install fails due to missing privileges)
// and the Learn pages "Use environment variables for Azure Key Vault secrets", "Solution checker enforcement in
// Managed Environments" and "Create users". Every message below is quoted as Microsoft publishes it.

const base = { product: "Solution import" as const, published: "2026-12-25", updated: "2026-12-25" };

const support = (page: string, label: string) => learnDoc(`troubleshoot/power-platform/dataverse/working-with-solutions/${page}`, label);

const keyVaultDoc = learnDoc("power-apps/maker/data-platform/environmentvariables-azure-key-vault-secrets", "Use environment variables for Azure Key Vault secrets");
const envVarsDoc = learnDoc("power-apps/maker/data-platform/environmentvariables", "Environment variables overview");
const checkerEnforcementDoc = learnDoc("power-platform/admin/managed-environment-solution-checker", "Solution checker enforcement in Managed Environments");
const checkerDoc = learnDoc("power-apps/maker/data-platform/use-powerapps-checker", "Use solution checker to validate your solutions");
const pacSolutionDoc = learnDoc("power-platform/developer/cli/reference/solution", "pac solution reference");
const createUsersDoc = learnDoc("power-platform/admin/create-users", "Create users");
const assignRolesDoc = learnDoc("power-platform/admin/assign-security-roles", "Assign a security role to a user");

const envVarsGuide = { href: "/guides/power-platform-connection-references-environment-variables", label: "Connection references and environment variables" };
const managedEnvGuide = { href: "/guides/power-platform-managed-environments", label: "Managed Environments" };
const pipelinesGuide = { href: "/guides/power-platform-pipelines-guide", label: "Power Platform pipelines" };
const solutionsGuide = { href: "/guides/power-platform-solutions-explained", label: "Power Platform solutions explained" };
const appUsersGuide = { href: "/guides/dataverse-application-users-service-principals", label: "Application users and service principals" };

const keyVaultSecrets: ErrorPage = {
  ...base,
  slug: "user-is-not-authorized-to-read-secrets-environment-variable-key-vault",
  message: "This variable didn't save properly. User is not authorized to read secrets from '/subscriptions/<SubscriptionId>/resourceGroups/<ResourceGroup>/providers/Microsoft.KeyVault/vaults/<VaultName>/secrets/<SecretName>' resource.",
  title: "Fix \"User is not authorized to read secrets\" on a Key Vault environment variable",
  shortTitle: "User is not authorized to read secrets (Key Vault)",
  description: "Why a secret environment variable that points at Azure Key Vault won't save or import, and the six things Microsoft says to check: two role assignments, the vault's permission model, the resource provider, the tenant and the network.",
  keywords: [
    "User is not authorized to read secrets",
    "This variable didn't save properly",
    "environment variable Azure Key Vault error",
    "Key Vault Secrets User Dataverse",
    "secret environment variable import fails",
    "Caller is not authorized to perform action getSecret"
  ],
  quickAnswer: "Power Platform couldn't read the Key Vault secret the environment variable points at. Give the Key Vault Secrets User role on the vault to both the Dataverse service principal and the person saving or importing the variable, switch the vault to Azure role-based access control, register the Microsoft.PowerPlatform resource provider on the subscription, and make sure the vault is in the same tenant and reachable through its firewall or private endpoint.",
  variants: [
    "Azure.RequestFailedException: Caller is not authorized to perform action ... on resource ... (Status: 403 Forbidden)"
  ],
  meaning: [
    p("An environment variable of type **Secret** with **Azure Key Vault** as the secret store holds a reference to a secret, not the secret itself. When you create the variable, change its reference or import a solution that contains it, Dataverse checks it can read that secret. If Azure says no, the save or import stops with this message. The longer version, with the 403 status, appears in the diagnostic logs."),
    p("Microsoft lists three situations where you see it: creating a new secret variable, updating the Key Vault reference on an existing one, and importing a solution that contains one.")
  ],
  causes: [
    ol(
      "The Dataverse service principal doesn't have the **Key Vault Secrets User** role on the vault. Microsoft notes that **Key Vault Reader** on its own isn't enough.",
      "The person creating, updating or importing the variable doesn't have **Key Vault Secrets User** on the vault.",
      "The vault still uses the legacy **Vault access policy** permission model. Power Platform checks permissions with Azure role-based access control (RBAC), so the check can fail even when the access policies look right.",
      "The `Microsoft.PowerPlatform` resource provider isn't registered on the Azure subscription.",
      "The vault is in a different Microsoft Entra tenant from the environment. Cross-tenant Key Vault access isn't supported.",
      "Network rules block the request: the vault firewall doesn't allow Power Platform's IP ranges, or, with Private Link and virtual network support, the private endpoint is in a different region from the environment."
    )
  ],
  fixes: [
    p("Work through these in the Azure portal, on the key vault named in the message."),
    ol(
      "Go to **Access control (IAM)** > **Add** > **Add role assignment**. Choose **Key Vault Secrets User**, then on **Members** search for **Dataverse** and select the Dataverse application identity. If more than one appears, select each one. Finish with **Review + assign**.",
      "Repeat the same role assignment for the user who saves or imports the variable. If a pipeline or service principal runs the import, assign the role to that identity too.",
      "Go to **Settings** > **Access configuration** and, under **Permission model**, select **Azure role-based access control**, then **Save**. After switching, check both role assignments are still there.",
      "Open the subscription and go to **Resource providers**. Search for `Microsoft.PowerPlatform` and, if it shows **NotRegistered**, select it and choose **Register**.",
      "Confirm the vault and the Power Platform environment are in the same Entra tenant. If they aren't, move the vault or create a new one in the right tenant and migrate the secrets.",
      "If the vault has a firewall, go to **Settings** > **Networking** and add the Power Platform IP ranges Microsoft publishes. Microsoft warns that **Allow trusted Microsoft services to bypass this firewall** doesn't include Power Platform.",
      "If you use Private Link, create the private endpoint in the same region as the environment, on the subnet delegated to Power Platform, with private DNS integration turned on. Virtual network support needs the environment to be a Managed Environment.",
      "Save the environment variable again, or rerun the import."
    )
  ],
  prevention: [
    ul(
      "Set up each vault the same way before the first deployment: RBAC permission model, Key Vault Secrets User for the Dataverse service principal and for the deployment identity, and the resource provider registered.",
      "Use one vault per environment (development, test, production) and record which vault each environment's variable should point at, for example in a [deployment settings file](/patterns/deployment-settings-file-pac-cli).",
      "Include a secret variable in your first test deployment so a permission gap shows up in test, not production."
    )
  ],
  faqs: [
    { question: "Is Key Vault Reader enough for Dataverse?", answer: "No. Microsoft says Key Vault Reader on its own isn't sufficient. Dataverse needs Key Vault Secrets User on the vault, and so does the person saving or importing the variable." },
    { question: "Can the key vault be in another tenant?", answer: "No. Microsoft says cross-tenant Key Vault access isn't supported. The vault must be in the same Microsoft Entra tenant as the Power Platform environment." },
    { question: "Does allowing trusted Microsoft services through the firewall cover Power Platform?", answer: "No. Microsoft says that option doesn't include Power Platform, so you have to add the Power Platform IP address ranges to the vault firewall yourself." },
    { question: "Is this the same as the Wrap for Power Apps Key Vault errors?", answer: "No. Wrap has its own Key Vault errors and setup. This page is about Dataverse environment variables in solutions." }
  ],
  relatedTools: ["deployment-settings-generator"],
  relatedPatterns: ["environment-variable-secrets-azure-key-vault", "deployment-settings-file-pac-cli", "service-principal-application-user-deployments"],
  relatedLinks: [envVarsGuide, pipelinesGuide, managedEnvGuide],
  relatedErrors: ["wrap-key-vault-environment-variable-1000130-1000132", "import-failed-due-to-missing-dependencies"],
  sources: [
    support("environment-variable-key-vault-auth-error", "\"User is not authorized to read secrets\" error when saving environment variables"),
    keyVaultDoc,
    envVarsDoc
  ]
};

const checkerBlocked: ErrorPage = {
  ...base,
  slug: "solution-blocked-from-importing-due-to-critical-violations",
  message: "Error: Solution is blocked from importing due to critical violations. Fix these violations, then retry the import.",
  title: "Fix \"Solution is blocked from importing due to critical violations\"",
  shortTitle: "Solution is blocked from importing due to critical violations",
  description: "Why solution checker enforcement in a Managed Environment blocks or warns on a solution import, how to see which rules failed, and how to run the checker the way enforcement expects.",
  keywords: [
    "Solution is blocked from importing due to critical violations",
    "There are critical violations in this solution",
    "solution checker enforcement",
    "Managed Environments solution checker block",
    "solution import blocked solution checker",
    "pac solution check"
  ],
  quickAnswer: "The target is a Managed Environment with solution checker enforcement set to Block, and the solution has critical solution checker violations. Open the results link in the message, or run solution checker yourself with the Solution Checker ruleset, fix every critical issue in development, export a new version and import it again. In Warn mode the same problem only shows a warning and the import goes ahead.",
  variants: [
    "Warning: There are critical violations in this solution. You can block solutions with critical violations by enabling Solution Checker enforcement in Managed Environments settings page."
  ],
  meaning: [
    p("Managed Environments let an admin require valid solution checker results before a solution is imported. The setting has two active modes, and this page covers both messages."),
    table(
      ["Mode", "What you see", "Does the import finish?"],
      ["Block", "Error: Solution is blocked from importing due to critical violations", "No"],
      ["Warn", "Warning: There are critical violations in this solution", "Yes, with the warning"]
    ),
    p("Only **critical** violations trigger it. High, medium and low findings don't block an import.")
  ],
  causes: [
    ol(
      "The solution contains a component that breaks a critical solution checker rule, often in a plug-in, a web resource or a canvas app.",
      "The checker was run with a different ruleset, or with exclusions or rule overrides, so the results the team relied on don't match what enforcement checks.",
      "Someone turned on enforcement in the target environment after the solution was last checked."
    )
  ],
  fixes: [
    ol(
      "If the message has a results link, use it to download the SARIF file. It lists each rule that failed and where.",
      "If there's no link, run solution checker yourself in development: in Power Apps, open the solution and run **Solution checker**, or run `pac solution check`, which uses the Solution Checker ruleset by default.",
      "Look up each critical rule in Microsoft's solution checker rules list, which links to how to fix it.",
      "Fix the components in the development environment, increase the solution version, export and import again."
    ),
    code(`pac solution check --path ./MySolution_managed.zip --outputDirectory ./checker-results`, "Run the checker the way enforcement does"),
    note("Microsoft says enforcement uses the Solution Checker ruleset. If you pass a ruleset ID explicitly, use the one Microsoft gives for that ruleset, and don't pass file exclusions or rule overrides: enforcement doesn't honour them, so your local results would look cleaner than the real check.")
  ],
  prevention: [
    ul(
      "Run solution checker on every build, before export. See [solution checker as a quality gate](/patterns/solution-checker-quality-gate-pac-cli).",
      "Ask your admin to turn enforcement on in Warn mode in test first, so the team sees findings before production switches to Block.",
      "Treat critical findings as build failures in your pipeline rather than fixing them at release time."
    )
  ],
  faqs: [
    { question: "Can I skip solution checker enforcement for one import?", answer: "Microsoft's guidance is to fix the critical violations before importing. The enforcement mode is set per Managed Environment by an admin; ask them if you think the setting itself is wrong." },
    { question: "Why does my own checker run show no critical issues?", answer: "Usually because it used a different ruleset or had exclusions or rule overrides. Run it with the Solution Checker ruleset and no exclusions, which is what pac solution check does by default." },
    { question: "Does the warning stop the import?", answer: "No. In Warn mode the import goes ahead and you see the warning. Only Block mode stops it." }
  ],
  relatedTools: ["solution-layering-checklist-generator"],
  relatedPatterns: ["solution-checker-quality-gate-pac-cli", "managed-environments-sharing-limits-weekly-digest", "power-platform-pipelines-dev-test-prod"],
  relatedLinks: [managedEnvGuide, pipelinesGuide, solutionsGuide],
  relatedErrors: ["import-failed-due-to-missing-dependencies", "plug-in-assembly-does-not-contain-the-required-types-8004418b"],
  sources: [
    support("solution-checker-enforcement-import-issues", "Solution checker enforcement in Managed Environments blocks or warns on import"),
    checkerEnforcementDoc,
    checkerDoc,
    pacSolutionDoc
  ]
};

const missingPrivilege: ErrorPage = {
  ...base,
  slug: "solution-import-missing-privilege-unlicensed-administrative-access-mode",
  message: "Microsoft.Crm.CrmSecurityException: Principal user (Id=… accessMode=1... (Setup/Stub unlicensed user with filtered privileges from associated roles. Consider assigning License.)), is missing <Component type> privilege ...",
  title: "Fix \"Principal user is missing privilege\" when importing a solution or installing an app",
  shortTitle: "Solution import fails: unlicensed user is missing privilege",
  description: "Why a solution import or app install in the Power Platform admin center fails with a CrmSecurityException that mentions accessMode=1 and an unlicensed user, and the two fixes Microsoft gives: a read-write licensed user, or the right security role.",
  keywords: [
    "Setup/Stub unlicensed user with filtered privileges",
    "Consider assigning License",
    "CrmSecurityException solution import",
    "accessMode=1 solution import",
    "Principal user is missing privilege solution import",
    "install app Power Platform admin center fails privilege"
  ],
  quickAnswer: "The account running the import or install is in Administrative access mode, usually because it has no Power Platform licence, so it only gets filtered privileges. Or its security roles don't cover every table in the solution. Switch the user to Read-Write access mode and assign a valid licence, or give them a role with Create and Update on all the tables involved, such as System Administrator, System Customizer or Environment Maker.",
  variants: [
    "is missing <Component type> privilege",
    "Setup/Stub unlicensed user with filtered privileges from associated roles. Consider assigning License."
  ],
  meaning: [
    p("Every Dataverse user has an access mode. **Read-Write** is a normal licensed user. **Administrative** lets someone configure the environment without a licence, but the platform then filters the privileges they get from their roles. `accessMode=1` in the message is the Administrative mode, and the text in brackets tells you the platform treated the account as an unlicensed setup user."),
    p("Importing a solution creates and updates many kinds of component. If any of them needs a privilege the filtered account doesn't have, the import or app install stops and names the component type it couldn't handle.")
  ],
  causes: [
    ol(
      "The user running the import or install is in **Administrative** access mode. Microsoft notes that users without a valid Power Platform licence default to Administrative.",
      "The user's security roles don't include **Create** and **Update** on every table used by the components in the solution."
    )
  ],
  fixes: [
    ol(
      "In the Power Platform admin center, open the environment, go to its users and open the account that ran the import. Check its access mode.",
      "If it's **Administrative**, change it to **Read-Write** and assign the user a valid licence in the Microsoft 365 admin center.",
      "Check the user's security roles. Microsoft says **System Administrator**, **System Customizer** and **Environment Maker** have the privileges imports need. Assign one of them, or a custom role with Create and Update on every table the solution touches.",
      "Run the import or install again."
    ),
    note("For automated deployments, run imports as an application user (service principal) with the System Administrator role instead of a person's account. Application users don't consume a licence. See [application users and service principals](/guides/dataverse-application-users-service-principals).")
  ],
  prevention: [
    ul(
      "Use a dedicated, licensed deployment account or an application user for every import into test and production.",
      "Don't hand out Administrative access mode to people who deploy solutions.",
      "When a solution gains a new table, check the deployment identity's role still covers it."
    )
  ],
  faqs: [
    { question: "What does accessMode=1 mean?", answer: "It's the Administrative access mode. The account can manage settings without a licence, but its privileges are filtered, which is why the import fails." },
    { question: "Why does a System Administrator still get this error?", answer: "If the account has no licence and is in Administrative mode, the platform filters the privileges from its roles. Make it a Read-Write user with a licence, or deploy with an application user." },
    { question: "Is this the same as the missing privilege error in a running app or flow?", answer: "It's the same family of security error, but this one is about importing or installing. For a user hitting it at run time, see the Dataverse missing privilege error page." }
  ],
  relatedTools: [],
  relatedPatterns: ["service-principal-application-user-deployments", "power-platform-admin-roles-least-privilege"],
  relatedLinks: [appUsersGuide, solutionsGuide, pipelinesGuide],
  relatedErrors: ["principal-user-is-missing-privilege-dataverse", "import-failed-due-to-missing-dependencies"],
  sources: [
    support("install-failure-priviledge-not-assigned", "Solution import or application installation failure due to missing privileges"),
    createUsersDoc,
    assignRolesDoc
  ]
};

export const almEnvironmentErrors: ErrorPage[] = [keyVaultSecrets, checkerBlocked, missingPrivilege];
