import { code, learnDoc, note, ol, p, table, ul } from "../guides/types";
import type { ErrorPage } from "./types";

// Checked on 2026-12-15 against Microsoft's "Working with solutions" support articles in SupportArticles-docs
// (support/power-platform/dataverse/working-with-solutions). Only errors with exact on-screen or log text in those
// articles get a page. The two patch version codes (80048539 and 8004F042) share one cause, so they share one page.

const base = { product: "Solution import" as const, published: "2026-12-15", updated: "2026-12-15" };

const support = (page: string, label: string) => learnDoc(`troubleshoot/power-platform/dataverse/working-with-solutions/${page}`, label);
const importDoc = learnDoc("power-apps/maker/data-platform/import-update-export-solutions", "Import solutions");
const patchDoc = learnDoc("power-platform/alm/create-patches-simplify-solution-updates", "Create patches to simplify solution updates");
const removeDependenciesDoc = learnDoc("power-platform/alm/removing-dependencies", "Removing dependencies overview");

const solutionsGuide = { href: "/guides/power-platform-solutions-explained", label: "Power Platform solutions explained" };
const managedGuide = { href: "/guides/power-platform-managed-vs-unmanaged-solutions", label: "Managed vs unmanaged solutions" };
const layersGuide = { href: "/guides/dataverse-solution-layers", label: "Dataverse solution layers" };
const bpfGuide = { href: "/guides/dataverse-business-process-flows", label: "Business process flows" };

const downloadLog = "On the failed import, select **Download Log File** and open it in Excel. The **Components** sheet names the component that failed and gives the full message, which is usually more useful than the dialog.";

const entityKey: ErrorPage = {
  ...base,
  slug: "entitykey-with-selected-attributes-already-exists-solution-import",
  message: "An entitykey [key name] with the selected attributes [GUID] already exists on entity with id [GUID] and name [table name]",
  title: "Fix \"An entitykey with the selected attributes already exists\" when importing a solution",
  shortTitle: "An entitykey with the selected attributes already exists",
  description: "Why a solution import fails because an alternate key on the same columns already exists in the target environment, and the two ways Microsoft gives to get past it.",
  keywords: ["An entitykey with the selected attributes already exists", "solution import alternate key already exists", "entitykey already exists Dataverse", "alternate key solution import error"],
  quickAnswer: "The target environment already has an alternate key (an entity key) on the same table and columns as one in your solution, under a different key. Either delete that key in the target environment and import again, or remove the key from the solution before you import.",
  variants: ["An entitykey with the selected attributes already exists"],
  meaning: [
    p("An alternate key, called an entitykey in the platform, makes a column or set of columns unique on a table. Dataverse allows only one key per set of columns. When the solution tries to create a key on columns that already have one in the target environment, the import stops.")
  ],
  causes: [
    ol(
      "Someone created the same key by hand in the target environment, often while fixing an urgent data problem.",
      "Two solutions each define a key on the same columns.",
      "The key was recreated in development with a new name, so it no longer matches the one already deployed."
    )
  ],
  fixes: [
    ol(
      "Open the table named in the error in the target environment and go to its **Keys**.",
      "If the key there isn't needed, delete it and import the solution again.",
      "If the key belongs to a managed solution, Microsoft notes you need to upgrade the solutions layered above the one that holds the deleted key.",
      "If the target key must stay, remove the key from your solution in the development environment, export again and import."
    ),
    note("Deleting a key doesn't delete data, but anything relying on it, such as upserts or integrations that match on the key, stops working until a key exists again.")
  ],
  prevention: [
    ul(
      "Create alternate keys only in development and deploy them in a solution, never by hand in test or production.",
      "Give each key one owning solution."
    )
  ],
  faqs: [
    { question: "Is an entitykey the same as an alternate key?", answer: "Yes. Entity key is the platform name for what makers see as a table's alternate key." },
    { question: "Can I have two keys on the same columns?", answer: "No. That's why the import fails when the target already has a key on those columns." }
  ],
  relatedTools: [],
  relatedPatterns: ["solution-missing-dependencies-fix"],
  relatedLinks: [solutionsGuide, managedGuide],
  relatedErrors: ["import-failed-due-to-missing-dependencies"],
  sources: [support("entitykey-selected-attributes-already-exists", "An entitykey with the selected attributes already exists error"), importDoc]
};

const circular: ErrorPage = {
  ...base,
  slug: "failed-deleting-solution-dependencies-exist-cannot-uninstall",
  message: "Failed deleting solution [solution name]. Solution dependencies exist, cannot uninstall.",
  title: "Fix \"Failed deleting solution. Solution dependencies exist, cannot uninstall\"",
  shortTitle: "Failed deleting solution: dependencies exist (circular)",
  description: "Why you can't delete either of two solutions because each depends on the other, how to find the components involved, and the two ways to break the circle.",
  keywords: ["Failed deleting solution", "Solution dependencies exist, cannot uninstall", "circular dependency between solutions", "cannot uninstall solution Power Platform", "delete managed solution dependencies"],
  quickAnswer: "Each solution has a component that depends on a component in the other, so neither can be removed first. Select View dependencies to find the components, then remove one side of the dependency: either fix it in the source environment and upgrade that solution, or edit the component in the target environment's active layer. Then delete the solutions in order.",
  variants: ["Solution dependencies exist, cannot uninstall."],
  meaning: [
    p("A solution can't be deleted while another solution's components depend on it. If solution A depends on solution B and B also depends on A, you get the same error whichever you try first. Microsoft calls this a circular dependency."),
    table(
      ["Solution", "Has", "Depends on"],
      ["A", "Components 1 and 2", "Component 3, from B"],
      ["B", "Components 3 and 4", "Component 1, from A"]
    )
  ],
  causes: [
    ol(
      "Two solutions were developed in the same environment, so a component in one picked up a reference to a component in the other.",
      "A shared table or column was customized in both solutions."
    )
  ],
  fixes: [
    ol(
      "In the error notification, select **View dependencies**. Select each component, then **See solution layers** to see which solution it comes from.",
      "Pick one side to break. Upgrade route: in the source environment, edit the component in A so it no longer uses the component from B, export A as a new version and upgrade it in the target. B can then be deleted.",
      "Active change route: in the target environment, edit the component to remove the dependency in its active layer. Then delete the solution it no longer depends on, then the other.",
      "Delete the solutions in the order the dependencies now allow."
    )
  ],
  prevention: [
    ul(
      "Develop separate solutions in separate environments, as Microsoft recommends, especially when they touch the same tables.",
      "Put shared components in one base solution that other solutions depend on, rather than in each of them."
    )
  ],
  faqs: [
    { question: "Why does deleting the other solution give the same error?", answer: "Because each solution depends on the other. Neither can go first until one dependency is removed." },
    { question: "Will removing the dependency in the active layer change my managed solution?", answer: "It adds an unmanaged change on top of the managed layer in that environment. The upgrade route keeps the fix in source and is cleaner for future releases." }
  ],
  relatedTools: [],
  relatedPatterns: ["solution-segmentation-base-and-app-solutions"],
  relatedLinks: [layersGuide, managedGuide],
  relatedErrors: ["solution-cannot-be-deleted-due-to-dependencies"],
  sources: [support("circular-dependencies-between-solutions", "Failed deleting solution error due to circular dependencies"), removeDependenciesDoc]
};

const formXml: ErrorPage = {
  ...base,
  slug: "full-formxml-is-expected-to-create-a-form-solution-import",
  message: "Microsoft.Crm.CrmInvalidOperationException: full formXml is expected to create a form [form ID].",
  title: "Fix \"full formXml is expected to create a form\" when importing a solution",
  shortTitle: "Full formXml is expected to create a form",
  description: "Why a solution import fails when a form arrives as a list of changes instead of the whole form, how to confirm it in customizations.xml, and how to get the full form.",
  keywords: ["full formXml is expected to create a form", "CrmInvalidOperationException formXml", "solution import form error", "solutionaction formxml"],
  quickAnswer: "The form doesn't exist yet in the target environment, but the solution only contains changes to it rather than the whole form. Get the full form XML from the environment where the form was first created as an unmanaged form, and import a solution that contains the complete form.",
  variants: ["full formXml is expected to create a form"],
  meaning: [
    p("When a form already exists in the target, a solution can carry only the differences. When it doesn't exist, the import needs the whole form to create it. This error means the solution has only the differences.")
  ],
  causes: [
    ol(
      "The form was originally created in another solution or environment, and your solution only customizes it.",
      "The solution that first creates the form hasn't been imported into this target yet."
    )
  ],
  fixes: [
    ol(
      "Unzip the solution, open customizations.xml and search for the form ID from the error.",
      "If its FormXml has an attribute named solutionaction, the solution holds only changes.",
      "Import the solution that originally created the form first, or export a solution from the environment where the form was created as an unmanaged form, so it contains the full FormXml.",
      "Import your solution again."
    )
  ],
  prevention: [
    ul("Deploy base solutions that create tables and forms before solutions that customize them.")
  ],
  faqs: [
    { question: "How do I know if a form is a diff?", answer: "Its FormXml node in customizations.xml has a solutionaction attribute. A full form doesn't." },
    { question: "Can I just remove the solutionaction attributes?", answer: "Microsoft's workaround is to get the full FormXml from the environment where the form was created, not to edit the diff by hand." }
  ],
  relatedTools: [],
  relatedPatterns: ["solution-segmentation-base-and-app-solutions"],
  relatedLinks: [solutionsGuide],
  relatedErrors: ["there-was-an-error-calculating-dependencies-8004f036-solution-import"],
  sources: [support("full-formxml-expected-to-create-form-error", "Full formXml is expected to create a form error")]
};

const primaryName: ErrorPage = {
  ...base,
  slug: "primaryname-attribute-not-found-for-entity-solution-import",
  message: "PrimaryName attribute not found for Entity",
  title: "Fix \"PrimaryName attribute not found for Entity\" when importing a solution",
  shortTitle: "PrimaryName attribute not found for Entity",
  description: "Why a solution import says a table's primary name column is missing, and how to re-add the table so its metadata is complete.",
  keywords: ["PrimaryName attribute not found for Entity", "primary name column missing solution import", "Dataverse solution import primary name"],
  quickAnswer: "The solution includes a table but not its primary name column in the solution's metadata. In the source environment, remove the table from the solution, add it back with all its assets, export again and import.",
  variants: [],
  meaning: [
    p("Every Dataverse table has one primary name column, the text column shown in lookups. When a solution includes a table, its metadata must describe that column. This error means it doesn't.")
  ],
  causes: [
    ol("The table was added to the solution without all its components, so the primary name column was left out.")
  ],
  fixes: [
    ol(
      "In the source environment, remove the table from the solution.",
      "Add the table back, choosing to include all its assets so the metadata is complete.",
      "Export the solution and import it into the target again."
    )
  ],
  prevention: [
    ul("When a new table goes into a solution for the first time, include all its assets.")
  ],
  faqs: [
    { question: "Will removing the table from the solution delete it?", answer: "No. Removing a component from an unmanaged solution in the source environment only takes it out of the solution, not out of the environment." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [solutionsGuide],
  relatedErrors: ["import-failed-due-to-missing-dependencies"],
  sources: [support("primaryname-attribute-not-found", "PrimaryName attribute not found for entity error")]
};

const invalidArgument: ErrorPage = {
  ...base,
  slug: "error-code-80040203-invalid-argument-solution-import-bpf",
  message: "The import of solution: [solution name] failed. Error Code 80040203.",
  title: "Fix error 80040203 (Invalid Argument) when importing a solution with a business process flow",
  shortTitle: "Error 80040203: Invalid Argument (business process flow)",
  description: "Why a solution import fails with 80040203 and an orphaned bpf_ relationship left behind by a business process flow change, and the two fixes Microsoft gives.",
  keywords: ["80040203", "0x80040203 solution import", "Invalid argument solution import", "bpf relationship import error", "Attribute Display Name for id objectcolumn DisplayName"],
  quickAnswer: "A business process flow (BPF) left an old relationship in the schema after a table was swapped out of one of its stages while the flow was active. The solution exports that relationship and the import can't create it. Delete the bpf_ relationship in the source and export again, or remove it from customizations.xml in the solution file.",
  variants: [
    "ErrorText: Attribute Display Name for id: [GUID], objectcolumn: DisplayName and labelTypeCode: Attribute not specified",
    "Type: Relationship. Name: bpf_[table]_[publisher]_[BPF name]"
  ],
  meaning: [
    p("80040203 is the generic InvalidArgument code. In this case the error dialog or log points at an entity relationship whose name starts with bpf_ and joins a table to a business process flow.")
  ],
  causes: [
    ol("A table was removed from a BPF stage and replaced with another table, and the BPF was updated while it was still activated. The old relationship stayed in the schema and goes out with every export.")
  ],
  fixes: [
    p("Long-term fix, in the source environment:"),
    ol(
      "Open the classic solution explorer: **Settings** > **Customizations** > **Customize the System**.",
      "Open the table in the relationship name and expand **1:N Relationships**.",
      "Find and delete the bpf_ relationship named in the error.",
      "Publish all customizations, export the solution and import it."
    ),
    p("If you can't re-create the package, Microsoft's workaround is to edit the solution file:"),
    ol(
      "Unzip the solution and open customizations.xml.",
      "Find the EntityRelationship element whose Name is the bpf_ relationship from the error and delete the whole element.",
      "Save, zip all the files again and import."
    ),
    code(`<EntityRelationship Name="bpf_<table>_<publisher>_<BPF name>">
  ...
</EntityRelationship>`, "The element to remove from customizations.xml")
  ],
  prevention: [
    ul("Deactivate a business process flow before changing which tables its stages use.")
  ],
  faqs: [
    { question: "Does 80040203 always mean a business process flow problem?", answer: "No. 80040203 is the general Invalid Argument code. This page covers the case Microsoft documents, where the log names a bpf_ relationship." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [bpfGuide, solutionsGuide],
  relatedErrors: ["import-failed-due-to-missing-dependencies"],
  sources: [support("error-code-80040203-invalid-argument-error", "Error code 80040203 (Invalid Argument) when importing a solution")]
};

const patchVersion: ErrorPage = {
  ...base,
  slug: "solution-patch-import-error-80048539-8004f042-patch-version",
  message: "Solution manifest import: FAILURE: Patch version 1.0.1.0 is invalid for parent version 1.1.0.0",
  title: "Fix solution patch import errors 80048539 and 8004F042: patch version invalid or already exists",
  shortTitle: "Patch version is invalid or already exists (80048539, 8004F042)",
  description: "Why importing a solution patch fails with 80048539 (the patch version is lower than the installed solution) or 8004F042 (the same patch version is already installed), and how to number patches so it doesn't happen.",
  keywords: ["80048539", "8004F042", "Patch version is invalid for parent version", "Solution patch with version already exists", "Updating patch is not supported", "solution patch import failed"],
  quickAnswer: "The patch's version number is wrong for the target. 80048539 means the patch's version is lower than the installed parent solution. 8004F042 means a patch with the same version is already installed, and patches can't be updated in place. Give the patch a version higher than what's installed and import again.",
  variants: [
    "Solution manifest import: FAILURE: Solution patch with version [version] already exists. Updating patch is not supported.",
    "The import of solution: [patch name] failed. Error code 80048539.",
    "The import of solution: [patch name] failed. Error code 8004F042."
  ],
  meaning: [
    table(
      ["Code", "Log message", "Meaning"],
      ["80048539", "Patch version 1.0.1.0 is invalid for parent version 1.1.0.0", "The patch is older than the solution already installed"],
      ["8004F042", "Solution patch with version [version] already exists. Updating patch is not supported.", "This exact patch version is already installed"]
    )
  ],
  causes: [
    ol(
      "The parent solution was upgraded in the target after the patch was created, so the patch is now behind.",
      "The same patch was exported again after more changes without raising its version.",
      "The patch was imported twice."
    )
  ],
  fixes: [
    ol(
      downloadLog,
      "Check the version of the solution installed in the target environment.",
      "For 80048539, create the patch from a parent whose version matches the target, so the patch version is higher than the installed solution.",
      "For 8004F042, raise the patch's version number and export it again.",
      "Import again."
    ),
    note("For 80048539 with an unmanaged update in Power Apps, Microsoft lists a workaround: expand Advanced settings and select Update (not recommended).")
  ],
  prevention: [
    ul(
      "Raise the version number on every export.",
      "Once a solution has been upgraded, stop issuing patches against the old version. Clone a new patch from the current version."
    )
  ],
  faqs: [
    { question: "Can I update a patch that's already installed?", answer: "No. Microsoft says updating a patch isn't supported. Import a patch with a higher version." },
    { question: "Should I use patches at all?", answer: "Patches suit small hotfixes. Many teams ship full solution upgrades with a higher version instead, which avoids these errors." }
  ],
  relatedTools: [],
  relatedPatterns: ["solution-upgrade-update-patch-difference", "solution-version-numbering-scheme"],
  relatedLinks: [managedGuide],
  relatedErrors: ["holding-solution-upgrade-exists-cannot-update-solution"],
  sources: [support("error-code-80048539-when-importing-solution-patch", "Error code 80048539 when importing a solution patch"), support("error-code-8004f042-occurs", "Error code 8004F042 when importing a solution patch"), patchDoc]
};

const rowSize: ErrorPage = {
  ...base,
  slug: "exceeds-maximum-allowable-table-row-size-8060-bytes-solution-import",
  message: "Creating or altering table [table name] failed because the minimum row size would be 8070, including 1287 bytes of internal overhead. This exceeds the maximum allowable table row size of 8060 bytes.",
  title: "Fix \"exceeds the maximum allowable table row size of 8060 bytes\" when importing a solution",
  shortTitle: "Exceeds the maximum table row size of 8060 bytes",
  description: "Why a solution import that adds columns fails on the 8,060-byte SQL row limit, how much space each column type uses, and how to get under the limit.",
  keywords: ["maximum allowable table row size of 8060 bytes", "Maximum row size exceeds solution import", "Dataverse too many columns", "Creating or altering table failed because the minimum row size"],
  quickAnswer: "The table would go over SQL Server's limit of 8,060 bytes per row if the import added the new columns. The limit can't be raised, so remove columns from the import, or remove unused columns from the table first.",
  variants: ["Maximum row size exceeds the allowed maximum"],
  meaning: [
    p("Dataverse stores each table in SQL, and SQL limits each row to 8,060 bytes. Every column takes some of that space, even when it's empty. When the solution adds columns the target table doesn't have yet, the new total can go over."),
    table(
      ["Column type", "Approximate space"],
      ["Choice", "4 bytes"],
      ["Date and time", "8 bytes"],
      ["ID", "20 bytes or more"],
      ["Lookup", "Two to three columns, 16 bytes or more"],
      ["Multiline text", "Up to 24 bytes"],
      ["Currency", "Two to four columns, depending on decimal conversion"],
      ["Image and file", "Varies with pointer size; image uses two columns"]
    )
  ],
  causes: [
    ol(
      "A wide table with hundreds of columns, often grown over years.",
      "Many lookups and currency columns, which each add several hidden columns."
    )
  ],
  fixes: [
    ol(
      "Find which new columns the solution adds to the table named in the error.",
      "Remove columns you don't need from the solution, or delete unused columns from the table in the target first.",
      "Import again."
    ),
    note("Deleting a column deletes its data. Check reports, flows and integrations before removing any column.")
  ],
  prevention: [
    ul(
      "Split very wide tables into related tables.",
      "Review a table's column count before adding more lookups and currency columns."
    )
  ],
  faqs: [
    { question: "Can Microsoft raise the 8,060-byte limit?", answer: "No. Microsoft says the row limit can't be extended." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [{ href: "/guides/dataverse-column-data-types", label: "Dataverse column data types" }],
  relatedErrors: ["import-failed-due-to-missing-dependencies"],
  sources: [support("maximum-row-size-exceeds", "Maximum row size exceeds the allowed maximum during solution import")]
};

const tooLarge: ErrorPage = {
  ...base,
  slug: "the-import-file-is-too-large-to-upload-80040375",
  message: "The import file is too large to upload. Error code 80040375",
  title: "Fix \"The import file is too large to upload\" (80040375) when importing a solution",
  shortTitle: "The import file is too large to upload (80040375)",
  description: "Why a solution import says the file is too large when the real cause is often a duplicate column name, and how to find it in the import log.",
  keywords: ["The import file is too large to upload", "80040375", "solution import too large", "Column names in each table must be unique solution import"],
  quickAnswer: "Despite the message, the file size often isn't the problem. Download the log file: Microsoft's example shows a SQL error because the target table already has a column with the same schema name, sometimes differing only in letter case. Delete or rename the clashing column in the target if it isn't needed, then import again.",
  variants: ["Column names in each table must be unique. Column name '[column]' in table '[table]' is specified more than once."],
  meaning: [
    p("80040375 can mean the solution is over the maximum import size, but Microsoft notes another issue, such as a SQL error, may be behind it. The log file tells you which.")
  ],
  causes: [
    ol(
      "The target table already has a column with the same schema name as one in the solution, for example new_Field1 in the target and new_field1 in the solution.",
      "The solution really is larger than the import limit."
    )
  ],
  fixes: [
    ol(
      downloadLog,
      "If it says column names must be unique, open that table in the target and find the clashing column.",
      "If that column isn't needed, delete it and import again. If it is, rename the column in your source so the schema names differ.",
      "If the log points at size, split the solution or remove large components such as unneeded web resources."
    )
  ],
  prevention: [
    ul("Never create columns by hand in test or production with the same names you use in development.")
  ],
  faqs: [
    { question: "Why does a duplicate column show up as \"too large to upload\"?", answer: "The dialog shows a generic message. The log file has the SQL error with the real cause." }
  ],
  relatedTools: [],
  relatedPatterns: ["solution-publisher-prefix-naming-standard"],
  relatedLinks: [solutionsGuide],
  relatedErrors: ["the-solution-file-is-invalid-80048060"],
  sources: [support("the-import-file-is-too-large-upload", "The import file is too large to upload error")]
};

const invalidFile: ErrorPage = {
  ...base,
  slug: "the-solution-file-is-invalid-80048060",
  message: "The solution file is invalid. The compressed file must contain the following files at its root: solution.xml, customizations.xml, and [Content_Types].xml. Customization files exported from previous versions of Microsoft Dynamics 365 are not supported. Error code 80048060.",
  title: "Fix \"The solution file is invalid\" (80048060) when importing a solution",
  shortTitle: "The solution file is invalid (80048060)",
  description: "Why Power Apps rejects a solution .zip as invalid, which three files must be at its root, and how to re-zip a solution you edited by hand.",
  keywords: ["The solution file is invalid", "80048060", "solution.xml customizations.xml Content_Types.xml", "solution zip invalid import"],
  quickAnswer: "The .zip doesn't have solution.xml, customizations.xml and [Content_Types].xml at its root. This usually happens after unzipping a solution to edit it and re-zipping only one file or the parent folder. Select all the files inside the extracted folder and zip those, then import.",
  variants: ["Error code 80048060"],
  meaning: [
    p("A solution file is a .zip with three required files at its top level. If any is missing, or they sit inside a subfolder, the import rejects the file before reading it.")
  ],
  causes: [
    ol(
      "You edited customizations.xml and zipped only that file.",
      "You zipped the folder rather than its contents, so the files are one level down.",
      "The file isn't a solution export at all, such as a package from another tool."
    )
  ],
  fixes: [
    ol(
      "Open the .zip and check the three files are at the top level, not inside a folder.",
      "If not, open the extracted folder, select all the files and folders inside it, and compress them into a new .zip.",
      "Import the new file."
    )
  ],
  prevention: [
    ul("Use the Power Platform CLI to unpack and pack solutions instead of zipping by hand.")
  ],
  faqs: [
    { question: "Which files must a solution zip contain?", answer: "solution.xml, customizations.xml and [Content_Types].xml, all at the root of the .zip." }
  ],
  relatedTools: [],
  relatedPatterns: ["unpack-solution-source-control-git", "export-import-managed-solution-pac-cli"],
  relatedLinks: [solutionsGuide],
  relatedErrors: ["the-import-file-is-too-large-to-upload-80040375"],
  sources: [support("the-solution-file-is-invalid", "The solution file is invalid error")]
};

const calcDependencies: ErrorPage = {
  ...base,
  slug: "there-was-an-error-calculating-dependencies-8004f036-solution-import",
  message: "There was an error calculating dependencies for this component. Missing component id [GUID]",
  title: "Fix \"There was an error calculating dependencies for this component\" (8004F036)",
  shortTitle: "Error calculating dependencies: missing component id (8004F036)",
  description: "Why a solution import fails because a component refers to another that is neither in the solution nor in the target, and how to find the missing one in solution.xml.",
  keywords: ["There was an error calculating dependencies for this component", "Missing component id", "8004F036", "The dependent component SystemForm does not exist", "Missing dependency lookup type = PrimaryKeyLookup"],
  quickAnswer: "A component in your solution, often a form, refers to another component, such as a quick view form or view, that isn't in the solution and doesn't exist in the target. Search solution.xml for the GUID in the error to find it, then add it to the solution, import it first, or remove the reference in the source.",
  variants: [
    "The dependent component SystemForm (Id=[GUID]) does not exist. Failure trying to associate it with SystemForm (Id=[GUID]) as a dependency. Missing dependency lookup type = PrimaryKeyLookup.",
    "Error code 8004F036"
  ],
  meaning: [
    p("The import builds a map of which components depend on which. If a required component can't be found in either the solution or the target environment, the map can't be built and the import stops.")
  ],
  causes: [
    ol(
      "A form uses a quick view form, view or other form from another table that wasn't added to the solution.",
      "A template was built in a language that isn't enabled in the target environment."
    )
  ],
  fixes: [
    ol(
      downloadLog,
      "Unzip the solution, open solution.xml and search for the first GUID from the error.",
      "Read the MissingDependency element: Required is the missing component, Dependent is the one that needs it.",
      "Then either import a solution that contains the missing component first, add it to your solution, or remove the reference from the dependent component in the source and export again.",
      "If the missing component is a template, enable its language in the target environment."
    ),
    code(`<MissingDependency>
  <Required type="60" displayName="Example Dependency" parentDisplayName="Parent" id="{GUID 1}" />
  <Dependent type="60" displayName="Information" parentDisplayName="Child" id="{GUID 2}" />
</MissingDependency>`, "What to look for in solution.xml")
  ],
  prevention: [
    ul("After adding forms to a solution, select Add required components so referenced forms and views come too.")
  ],
  faqs: [
    { question: "What does type 60 mean in MissingDependency?", answer: "It's the component type number. In Microsoft's example both components are system forms." }
  ],
  relatedTools: [],
  relatedPatterns: ["solution-missing-dependencies-fix"],
  relatedLinks: [solutionsGuide],
  relatedErrors: ["import-failed-due-to-missing-dependencies", "full-formxml-is-expected-to-create-a-form-solution-import"],
  sources: [support("an-error-calculating-dependencies", "There was an error calculating dependencies for this component")]
};

const schemaType: ErrorPage = {
  ...base,
  slug: "solution-exported-from-environment-with-more-components-schema-type",
  message: "This solution was exported from a [source schema type] environment, which has more components than the current [target schema type] environment. When you import, some components might be missing.",
  title: "Solution import warning: \"exported from an environment which has more components\"",
  shortTitle: "Exported from an environment with more components (schema type)",
  description: "What the schema type mismatch warning means when you import a solution, whether you can carry on, and how to line up environments so it stops.",
  keywords: ["This solution was exported from a", "which has more components than the current", "schema type mismatch solution import", "Full Standard Core schema type"],
  quickAnswer: "It's a warning, not an error. The source environment has a higher schema type (Full, then Standard, then Core) than the target, so it may include components the target lacks. You can continue if there are no other errors. To stop it, develop in an environment whose schema type is the same as or lower than your targets.",
  variants: [],
  meaning: [
    p("Environments have a schema type that decides which system components they include. Full has more than Standard, and Standard more than Core. A solution built in a richer environment might depend on something a leaner one doesn't have.")
  ],
  causes: [
    ol("The development environment has a higher schema type than test or production, for example because it was created with different apps.")
  ],
  fixes: [
    ol(
      "If the import shows no other errors, continue and test the result.",
      "If components are missing afterwards, compare the environments and line them up.",
      "For future work, make the source environment's schema type the same as or lower than the target's."
    )
  ],
  prevention: [
    ul("Create development, test and production environments the same way, with the same apps.")
  ],
  faqs: [
    { question: "Does the warning mean something will break?", answer: "Not necessarily. Microsoft says it doesn't mean dependencies are missing; it's a best-practice prompt to line up environments." }
  ],
  relatedTools: [],
  relatedPatterns: ["power-platform-pipelines-dev-test-prod"],
  relatedLinks: [solutionsGuide],
  relatedErrors: ["import-failed-due-to-missing-dependencies"],
  sources: [support("schemaType-mismatch-on-solution-import", "Environment schema type mismatch warning during solution import")]
};

export const solutionErrorsTwo: ErrorPage[] = [
  entityKey,
  circular,
  formXml,
  primaryName,
  invalidArgument,
  patchVersion,
  rowSize,
  tooLarge,
  invalidFile,
  calcDependencies,
  schemaType
];
