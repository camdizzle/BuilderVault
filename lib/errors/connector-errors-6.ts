import { code, learnDoc, ol, p, ul } from "../guides/types";
import type { ErrorPage } from "./types";

// Checked on 2026-12-03 against the known issues and common errors sections of the connector reference pages for
// Salesforce, Jira, ServiceNow, Microsoft Bookings, SFTP - SSH, Azure Blob Storage and Azure DevOps. The quoted
// error messages are copied from those pages.

const flow = { product: "Power Automate" as const, published: "2026-12-03", updated: "2026-12-03" };
const conn = { product: "Connections and sign-in" as const, published: "2026-12-03", updated: "2026-12-03" };
const ref = (id: string, label: string) => learnDoc(`connectors/${id}/`, label);

const salesforceDoc = ref("salesforce", "Salesforce connector reference");
const jiraDoc = ref("jira", "Jira connector reference");
const serviceNowDoc = ref("service-now", "ServiceNow connector reference");
const bookingsDoc = ref("microsoftbookings", "Microsoft Bookings connector reference");
const sftpDoc = ref("sftpwithssh", "SFTP - SSH connector reference");
const blobDoc = ref("azureblob", "Azure Blob Storage connector reference");
const devOpsDoc = ref("visualstudioteamservices", "Azure DevOps connector reference");

const salesforceLink = { href: "/guides/power-automate-salesforce-quick-start", label: "Salesforce quick start" };
const jiraLink = { href: "/guides/power-automate-jira-quick-start", label: "Jira quick start" };
const serviceNowLink = { href: "/guides/power-automate-servicenow-quick-start", label: "ServiceNow quick start" };
const bookingsLink = { href: "/guides/power-automate-microsoft-bookings-quick-start", label: "Bookings quick start" };
const sftpLink = { href: "/guides/power-automate-sftp-ssh-quick-start", label: "SFTP quick start" };

const salesforceTooManyFields: ErrorPage = {
  ...flow,
  slug: "salesforce-query-selecting-too-many-fields",
  message: "Query is either selecting too many fields or the filter conditions are too complicated.",
  title: "Fix \"Query is either selecting too many fields\" in the Salesforce connector",
  shortTitle: "Salesforce: too many fields",
  description: "Why Salesforce Get records fails with \"Query is either selecting too many fields or the filter conditions are too complicated\" on objects with many columns, and how to fix it with Select Query.",
  keywords: ["Salesforce selecting too many fields", "Salesforce Get records error Power Automate", "Salesforce Select Query", "Salesforce filter conditions are too complicated"],
  quickAnswer: "Salesforce limits how many fields one query can return, and Get records asks for every field by default. On objects with many custom fields that goes over the limit. Open the action's advanced options and fill in Select Query with only the fields the flow needs, separated by commas.",
  variants: ["filter conditions are too complicated"],
  meaning: [p("The Salesforce connector builds a query for the object you pick. With no field list, it selects all fields, and wide objects such as Account or Opportunity in a customized org can go over Salesforce's limit on query size.")],
  causes: [ol("**No Select Query**, so every field is requested.", "**A long Filter Query** with many conditions.", "**An object with many custom fields** added over the years.")],
  fixes: [
    ol(
      "Open **Get records** and select **Show all** (or advanced parameters).",
      "In **Select Query**, list only the fields you need.",
      "Simplify the **Filter Query** if it has many OR conditions.",
      "Save and run again."
    ),
    code(`Id,Name,Phone,OwnerId,LastModifiedDate`, "Select Query")
  ],
  prevention: [ul("Always set Select Query on Get records.", "For complex reads, use Execute a SOQL query with an explicit field list.")],
  faqs: [
    { question: "Does Execute a SOQL query have the same problem?", answer: "Only if you select too many fields. A SOQL query lists its fields explicitly, so keep the list short." },
    { question: "Why did this start suddenly?", answer: "Someone added fields to the object, which pushed the select-all query over the limit." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [salesforceLink],
  relatedErrors: ["salesforce-bad-oauth-token-session-expired"],
  sources: [salesforceDoc]
};

const salesforceBadToken: ErrorPage = {
  ...conn,
  slug: "salesforce-bad-oauth-token-session-expired",
  message: "Bad_OAuth_Token/Session expired or invalid.",
  title: "Fix \"Bad_OAuth_Token/Session expired or invalid\" in the Salesforce connector",
  shortTitle: "Salesforce: Bad_OAuth_Token",
  description: "Why a Salesforce flow or app fails with Bad_OAuth_Token/Session expired or invalid after a quiet spell, and why you should create a new connection rather than only signing in again.",
  keywords: ["Bad_OAuth_Token Salesforce", "Session expired or invalid Power Automate", "Salesforce connection expired", "Salesforce connector token expired"],
  quickAnswer: "The Salesforce sign-in behind the connection expired because it wasn't used for a while, or Salesforce ended the session. Sign in to Salesforce again, then create a new Salesforce connection and point the flow or app at it. Microsoft notes the old connection may keep failing even after you sign in again.",
  variants: ["Session expired or invalid", "INVALID_SESSION_ID"],
  meaning: [p("The connection stores a Salesforce token. When the token is unused for longer than your Salesforce org allows, or the session is ended by an admin or a policy, every call returns this error.")],
  causes: [
    ol(
      "**The connection sat unused** past the org's session timeout.",
      "**The session is locked to an IP address.** Salesforce's \"Lock sessions to the IP address from which they originated\" setting blocks calls from Microsoft's servers.",
      "**The user's password or permissions changed** in Salesforce."
    )
  ],
  fixes: [
    ol(
      "Sign in to Salesforce in a browser with the connection's account.",
      "In Power Automate or Power Apps, go to **Connections** and add a new Salesforce connection.",
      "Update the flow or app to use the new connection, then delete the old one.",
      "Ask the Salesforce admin to turn off **Lock sessions to the IP address from which they originated** if it's on."
    )
  ],
  prevention: [ul("Use a dedicated integration user for flows.", "Make sure that user's profile has API Enabled.")],
  faqs: [
    { question: "Why doesn't fixing the existing connection work?", answer: "Microsoft notes that after signing in again, the old connection may still fail. Creating a new connection is the reliable fix." },
    { question: "Will this keep happening?", answer: "It can, if the connection goes unused for long periods. Flows that run regularly keep the token fresh." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [salesforceLink],
  relatedErrors: ["salesforce-query-selecting-too-many-fields"],
  sources: [salesforceDoc]
};

const jiraFieldNotSupported: ErrorPage = {
  ...flow,
  slug: "jira-field-of-type-is-not-supported",
  message: "Field '{key}' of type '{type}' is not supported.",
  title: "Fix \"Field of type is not supported\" when creating a Jira issue",
  shortTitle: "Jira: field type not supported",
  description: "Why Jira's Create a new issue action fails with \"Field '{key}' of type '{type}' is not supported\" for a required field, and the ways around it.",
  keywords: ["Jira field of type is not supported", "Jira Create a new issue error Power Automate", "Jira required field Power Automate", "Jira complex field connector"],
  quickAnswer: "Create a new issue (V2 and V3) only fills simple field types. If the project makes a complex field, such as a multi-select or a cascading list, required, the action can't fill it and fails with this message. Make that field optional in the Jira project's configuration, or create the issue with a direct call to the Jira REST API.",
  variants: ["Field of type is not supported"],
  meaning: [p("The connector reads the project's required fields and tries to show them as inputs. Fields with complex types aren't supported, so the action stops with the field key and its type in the message.")],
  causes: [ol("**A required custom field with a complex type** on the issue type's create screen.", "**A new required field** added to the project after the flow was built.")],
  fixes: [
    ol(
      "Read the field key in the message, for example a customfield number.",
      "In Jira, open the project's field configuration and make that field **optional**, or set a default value.",
      "Run the flow again. If the field must be set, update the issue afterwards in Jira, or create it with an HTTP request to the Jira REST API."
    )
  ],
  prevention: [ul("Keep the create screen's required fields simple for issue types that flows create.", "Test the flow after changing a project's field configuration.")],
  faqs: [
    { question: "Can I fill a multi-select field from a flow?", answer: "Not with Create a new issue. Use a REST API call to Jira for complex field types." },
    { question: "Which action should I use?", answer: "Create a new issue (V3). Older versions are deprecated." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [jiraLink],
  relatedErrors: ["jira-400-bad-request-jql-trigger"],
  sources: [jiraDoc]
};

const jira400: ErrorPage = {
  ...flow,
  slug: "jira-400-bad-request-jql-trigger",
  message: "400 Bad Request",
  title: "Fix \"400 Bad Request\" from the Jira connector",
  shortTitle: "Jira: 400 Bad Request",
  description: "Why Jira triggers and actions return 400 Bad Request, from an unbounded JQL query to an expired API token, and how to fix each one.",
  keywords: ["Jira 400 Bad Request Power Automate", "Jira JQL trigger 400", "Jira API token expired Power Automate", "When a new issue is returned by a JQL query error"],
  quickAnswer: "There are two usual causes. In a JQL trigger, an unbounded query returns 400, so limit it with a project and a date. If a flow that used to work now fails with 400 on every Jira step, the API token has probably expired; create a new token in Atlassian and a new connection with it.",
  variants: ["BadRequest", "Status code 400 Jira"],
  meaning: [p("Jira rejected the request. For triggers, the query was too broad. For any action, an invalid or expired API token can also come back as a 400 rather than a 401.")],
  causes: [
    ol(
      "**Unbounded JQL** in When a new issue is returned by a JQL query, such as `order by created`.",
      "**An expired or revoked API token** on the connection.",
      "**A username instead of an email** on a Jira Cloud connection."
    )
  ],
  fixes: [
    ol(
      "Bound the JQL with a project and a time window.",
      "If every step fails, create a new API token at Atlassian, then a new Jira connection with your email, the token and your Jira URL.",
      "Point the flow at the new connection."
    ),
    code(`project = APP AND created >= -7d ORDER BY created DESC`, "Bounded JQL")
  ],
  prevention: [ul("Set a reminder before the API token expires.", "Always include a project in trigger JQL.")],
  faqs: [
    { question: "Why does an expired token give 400 and not 401?", answer: "That's how the connector reports it. Microsoft's guidance is to re-create the connection with a new API key." },
    { question: "Can I use my Atlassian password?", answer: "No. Use an API token or OAuth." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [jiraLink],
  relatedErrors: ["jira-field-of-type-is-not-supported"],
  sources: [jiraDoc]
};

const serviceNowInvalidTable: ErrorPage = {
  ...flow,
  product: "Power Apps",
  slug: "servicenow-invalid-table-power-apps",
  message: "Invalid Table",
  title: "Fix \"Invalid Table\" from ServiceNow in Power Apps",
  shortTitle: "ServiceNow: Invalid Table",
  description: "Why the ServiceNow connector's Get Records returns Invalid Table in a canvas app, and how to read the records through a flow instead.",
  keywords: ["ServiceNow Invalid Table Power Apps", "ServiceNow Get Records Power Apps", "ServiceNow canvas app error"],
  quickAnswer: "This is a known issue when Get Records is called directly from Power Apps. Microsoft's workaround is to call Get Records from a Power Automate flow and return the results to the app, for example with Respond to a PowerApp or flow, then show them in a gallery.",
  variants: ["ServiceNow.GetRecords Invalid Table"],
  meaning: [p("The ServiceNow connector works from flows, but Get Records can fail from a canvas app even for a table that exists and that the account can read.")],
  causes: [ol("**The known issue** with Get Records in Power Apps.", "**A real table name problem**, such as a label instead of the table name (incident, not Incident).")],
  fixes: [
    ol(
      "Create an instant flow with the Power Apps (V2) trigger and a text input for the query.",
      "Add ServiceNow **List Records** for the table.",
      "Add **Respond to a PowerApp or flow** and return the records as JSON text.",
      "In the app, call the flow, parse the result with ParseJSON and show it in a gallery."
    ),
    code(`ClearCollect(
    colTickets,
    ForAll(
        Table(ParseJSON(GetTickets.Run("active=true").records)),
        { Number: Text(ThisRecord.Value.number), Summary: Text(ThisRecord.Value.short_description) }
    )
)`, "Power Fx")
  ],
  prevention: [ul("Read ServiceNow data through flows in canvas apps.")],
  faqs: [{ question: "Does Create Record work from Power Apps?", answer: "The known issue is listed for Get Records. Test other actions, and use a flow if they fail too." }],
  relatedTools: ["power-fx-formatter"],
  relatedPatterns: [],
  relatedLinks: [serviceNowLink],
  relatedErrors: ["servicenow-invalid-redirect-uri"],
  sources: [serviceNowDoc]
};

const serviceNowRedirect: ErrorPage = {
  ...conn,
  slug: "servicenow-invalid-redirect-uri",
  message: "Invalid redirect_uri",
  title: "Fix \"Invalid redirect_uri\" when connecting to ServiceNow",
  shortTitle: "ServiceNow: Invalid redirect_uri",
  description: "Why the ServiceNow OAuth sign-in popup shows Invalid redirect_uri, and how to copy the right redirect URL into the ServiceNow OAuth application registry.",
  keywords: ["ServiceNow Invalid redirect_uri", "ServiceNow OAuth Power Automate", "ServiceNow connection redirect URL"],
  quickAnswer: "The redirect URL registered in ServiceNow's OAuth application doesn't match the one Power Platform sends. Copy the full URL from the error popup, decode the redirect_uri value in it (%3a becomes : and %2f becomes /), paste it as the Redirect URL in the ServiceNow OAuth application registry, then create the connection again.",
  variants: ["redirect_uri mismatch"],
  meaning: [p("ServiceNow only completes OAuth sign-in for redirect URLs listed on the OAuth application. Power Platform's redirect URL can differ by region or connector, so the one registered may be out of date.")],
  causes: [ol("**The OAuth app was set up with a different redirect URL**, for example one copied from an old guide.", "**The connection is in a different region** from the one the app was registered for.")],
  fixes: [
    ol(
      "When the popup shows the error, copy its full URL.",
      "Find the `redirect_uri=` part and decode it: `%3a` to `:` and `%2f` to `/`.",
      "In ServiceNow, open **System OAuth** > **Application Registry**, open your app and paste the decoded URL into **Redirect URL**.",
      "Back in Power Automate, add the ServiceNow connection again."
    )
  ],
  prevention: [ul("Document the redirect URL for each environment region you use.")],
  faqs: [{ question: "Is there a way to avoid OAuth?", answer: "The connector also supports Basic Authentication and Microsoft Entra ID sign-in. Choose what your ServiceNow admin allows." }],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [serviceNowLink],
  relatedErrors: ["servicenow-invalid-table-power-apps"],
  sources: [serviceNowDoc]
};

const bookingsAdmins: ErrorPage = {
  ...flow,
  slug: "only-bookings-administrators-can-create-appointment-flows",
  message: "Only Bookings Administrators can create appointment flows.",
  title: "Fix \"Only Bookings Administrators can create appointment flows\"",
  shortTitle: "Bookings: only administrators",
  description: "Why saving a Microsoft Bookings trigger fails with HTTP 403 Only Bookings Administrators can create appointment flows, even for a tenant admin, and who can create it.",
  keywords: ["Only Bookings Administrators can create appointment flows", "Bookings 403 Power Automate", "Bookings trigger permission", "Bookings admin Power Automate"],
  quickAnswer: "The account in the Bookings connection must be an administrator of that booking business in Bookings itself. Being a Microsoft 365 or tenant admin isn't enough. Add the account as an Administrator on the booking page's Staff tab, or ask a Bookings administrator to create the flow.",
  variants: ["403 Only Bookings Administrators can create appointment flows"],
  meaning: [p("Bookings triggers register a subscription on the booking business. Only that business's Bookings administrators are allowed to do it, so the save fails with 403.")],
  causes: [ol("**The account is staff, viewer or guest** in the booking business, not an administrator.", "**The account is a tenant admin** but not listed on the booking business.")],
  fixes: [ol("Open Bookings and pick the booking business.", "On **Staff**, add the connection's account with the **Administrator** role.", "Save the flow again.")],
  prevention: [ul("Build Bookings flows with a service account that's a Bookings administrator.")],
  faqs: [{ question: "Why doesn't my Global Administrator role work?", answer: "Microsoft says only Bookings administrators, not tenant administrators, can create appointment triggers." }],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [bookingsLink],
  relatedErrors: ["bookings-more-than-expected-number-of-appointment-flows", "bookings-staff-not-part-of-bookings-business"],
  sources: [bookingsDoc]
};

const bookingsTooMany: ErrorPage = {
  ...flow,
  slug: "bookings-more-than-expected-number-of-appointment-flows",
  message: "More than expected number of appointment flows created for a business.",
  title: "Fix \"More than expected number of appointment flows created for a business\"",
  shortTitle: "Bookings: too many flows",
  description: "Why a new Microsoft Bookings flow fails with HTTP 429 More than expected number of appointment flows, the five-flow limit per Bookings mailbox, and how to combine flows.",
  keywords: ["More than expected number of appointment flows", "Bookings 429 Power Automate", "Bookings five flows limit", "Bookings flow limit"],
  quickAnswer: "Each Bookings mailbox allows at most five appointment flows. The sixth fails with 429. Delete flows you no longer use, or add the new steps to an existing flow for the same trigger instead of creating another one.",
  variants: ["429 More than expected number of appointment flows created for a business"],
  meaning: [p("Every flow with a Bookings trigger counts toward a limit of five per Bookings mailbox, across everyone who builds them.")],
  causes: [ol("**Five flows already exist** for this booking business, including old or turned-off ones.", "**Copies of a flow** made while testing.")],
  fixes: [
    ol(
      "Find the existing flows that use Bookings triggers on this mailbox, including other makers' flows.",
      "Delete the ones you no longer need.",
      "Add new steps to an existing flow with the same trigger, using conditions or parallel branches."
    )
  ],
  prevention: [ul("Use one flow per trigger type and branch inside it.", "Delete test copies when you finish.")],
  faqs: [{ question: "Can the limit be raised?", answer: "Microsoft documents it as a limit of five flows per Bookings mailbox and suggests adding actions to an existing flow." }],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [bookingsLink],
  relatedErrors: ["only-bookings-administrators-can-create-appointment-flows"],
  sources: [bookingsDoc]
};

const bookingsStaff: ErrorPage = {
  ...flow,
  slug: "bookings-staff-not-part-of-bookings-business",
  message: "Staff not part of Bookings Business",
  title: "Fix \"Staff not part of Bookings Business\" or \"Invalid authority\" in a Bookings flow",
  shortTitle: "Bookings: staff not part of business",
  description: "Why creating a Microsoft Bookings flow fails with Staff not part of Bookings Business or Invalid authority, and how to check the account's place on the booking page.",
  keywords: ["Staff not part of Bookings Business", "Bookings Invalid authority", "Bookings flow error", "Bookings connector staff"],
  quickAnswer: "The account in the Bookings connection isn't on the booking business's staff list, or isn't an administrator there. Open the booking business in Bookings, check the Staff tab, and add the account as an Administrator. Then create the flow again with that connection.",
  variants: ["Invalid authority"],
  meaning: [p("The trigger is created on behalf of the connection's account inside one booking business. If that account isn't part of the business, Bookings rejects it.")],
  causes: [ol("**The account isn't listed on Staff** for the booking business.", "**The wrong booking business** is selected in the trigger.", "**The connection uses a different account** from the one you expect.")],
  fixes: [ol("Check which account the Bookings connection uses.", "In Bookings, open the business and the **Staff** tab.", "Add that account as **Administrator**, then save the flow again.")],
  prevention: [ul("Use List Booking Businesses where user is an admin to see which businesses the account can automate.")],
  faqs: [{ question: "What does Invalid authority mean here?", answer: "Microsoft lists it with Staff not part of Bookings Business. Both mean the account isn't an admin of that booking business." }],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [bookingsLink],
  relatedErrors: ["only-bookings-administrators-can-create-appointment-flows"],
  sources: [bookingsDoc]
};

const sftpTimeout: ErrorPage = {
  ...flow,
  slug: "sftp-connection-attempt-failed-504",
  message: "A connection attempt failed because the connected party did not properly respond after a period of time, or established connection failed because connected host has failed to respond.",
  title: "Fix SFTP - SSH 504 \"A connection attempt failed\" timeouts",
  shortTitle: "SFTP: connection attempt failed",
  description: "Why SFTP - SSH actions fail with 504 connection timeouts, including \"Request to the SFTP server has taken more than '00:00:30' seconds\", and the server, firewall and retry settings that fix them.",
  keywords: ["SFTP connection attempt failed Power Automate", "SFTP 504 Power Automate", "Request to the SFTP server has taken more than 00:00:30 seconds", "SFTP SSH timeout"],
  quickAnswer: "The SFTP server didn't answer in time. Check that the server isn't overloaded, that its firewall allows the Power Platform outbound IP addresses for your region, and that it allows enough connections per IP. Raise the action's retry count above the default four, and on the server raise ClientAliveInterval to about an hour.",
  variants: ["Request to the SFTP server has taken more than '00:00:30' seconds.", "504 GatewayTimeout"],
  meaning: [p("The connector opened, or tried to open, a connection, and the server didn't respond within its timeout. The connector shares a pool of connections per source IP, so a server that limits connections per IP can make this worse.")],
  causes: [
    ol(
      "**A firewall** that doesn't allow the connector's outbound IP addresses, or inspects traffic slowly.",
      "**A busy server** that answers slowly.",
      "**A per-IP connection limit** lower than the connector's pool.",
      "**An idle timeout on the server** that drops the connection."
    )
  ],
  fixes: [
    ol(
      "Allow the Power Platform outbound IP addresses for your region on the server's firewall.",
      "Check the server's load and its maximum connections per IP.",
      "In the action's **Settings**, set a retry policy with more than four retries.",
      "On the server, set `ClientAliveInterval` to about 3600 seconds."
    )
  ],
  prevention: [ul("Process files in smaller batches, and avoid many parallel SFTP actions against one server.")],
  faqs: [{ question: "Is this a Power Automate outage?", answer: "Usually not. The server didn't respond in time, so start with the server's firewall and load." }],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [sftpLink],
  relatedErrors: ["sftp-reference-to-file-or-folder-which-does-not-exist"],
  sources: [sftpDoc]
};

const sftpNotFound: ErrorPage = {
  ...flow,
  slug: "sftp-reference-to-file-or-folder-which-does-not-exist",
  message: "A reference was made to a file or folder which does not exist",
  title: "Fix SFTP - SSH \"A reference was made to a file or folder which does not exist\"",
  shortTitle: "SFTP: file or folder does not exist",
  description: "Why SFTP - SSH Create file fails with 404 A reference was made to a file or folder which does not exist even though the upload worked, and the Get all file metadata setting that fixes it.",
  keywords: ["SFTP A reference was made to a file or folder which does not exist", "SFTP Create file 404", "Get all file metadata SFTP", "SFTP file moved after upload"],
  quickAnswer: "After Create file uploads the file, it reads the file's metadata. If the server moves the file straight away, for example to a processing folder, that read fails with 404. Set Get all file metadata to No on Create file, and use Get file metadata later only if you need it.",
  variants: ["404 Not Found SFTP"],
  meaning: [p("The upload itself worked. The failure is the second step, when the connector looks for the file it just created and it's already gone.")],
  causes: [ol("**The server moves new files** into another folder as soon as they arrive.", "**Another process deletes or renames** the file right after upload.")],
  fixes: [ol("Open **Create file** and its advanced parameters.", "Set **Get all file metadata** to **No**.", "If you need metadata, add **Get file metadata** later, using the file's new path.")],
  prevention: [ul("Upload to a different folder from the one the server processes or moves files from.")],
  faqs: [{ question: "Was my file uploaded?", answer: "Usually yes. Check the server's destination folder before uploading it again." }],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [sftpLink],
  relatedErrors: ["sftp-connection-attempt-failed-504"],
  sources: [sftpDoc]
};

const blob404: ErrorPage = {
  ...flow,
  slug: "azure-blob-404-after-copy-blob",
  message: "404 Not Found",
  title: "Fix Azure Blob Storage 404 after Copy blob or a new blob",
  shortTitle: "Azure Blob: 404 after copy",
  description: "Why deleting or renaming a blob right after Copy blob or Create blob returns 404 in Power Automate, and the delay that fixes it.",
  keywords: ["Azure Blob Storage 404 Power Automate", "Copy blob 404", "Delete blob 404 after copy", "Azure Blob blob not found flow"],
  quickAnswer: "Microsoft says the connector can return 404 by design when you delete or rename a blob straight after it was copied or created, because the new blob isn't ready yet. Add a Delay of one minute between Copy blob (V2) and the delete or rename. Also check the path has no URL-encoded characters, which the connector doesn't support.",
  variants: ["BlobNotFound", "The specified blob does not exist."],
  meaning: [p("A copy can finish in the background after the action returns. Deleting or renaming the source or the new blob too soon finds nothing to act on.")],
  causes: [ol("**No wait** between Copy blob and Delete blob, for a move.", "**URL-encoded characters** such as %20 in the blob name or path.", "**The wrong container path**, such as a missing leading /container.")],
  fixes: [
    ol(
      "Add a **Delay** of 1 minute after **Copy blob (V2)**.",
      "Then run **Delete blob (V2)** on the source.",
      "Use plain names in paths, without URL encoding."
    )
  ],
  prevention: [ul("For moves, copy, wait, then delete.", "Use V2 actions throughout.")],
  faqs: [{ question: "Is there a Move blob action?", answer: "No. Copy the blob, wait, then delete the original." }],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [{ href: "/guides/power-automate-azure-blob-storage-quick-start", label: "Azure Blob Storage quick start" }],
  relatedErrors: [],
  sources: [blobDoc]
};

const devOpsFederated: ErrorPage = {
  ...conn,
  slug: "aadsts700212-azure-devops-federated-credential",
  message: "AADSTS700212",
  title: "Fix AADSTS700212 when connecting to Azure DevOps with a federated credential",
  shortTitle: "Azure DevOps: AADSTS700212",
  description: "Why an Azure DevOps connection that uses a Federated Identity Credential fails with AADSTS700212, and how to add the matching federated credential to the app registration.",
  keywords: ["AADSTS700212 Azure DevOps", "Azure DevOps federated identity credential Power Automate", "Azure DevOps connector federated credential", "AADSTS700212 Power Platform"],
  quickAnswer: "The app registration has no federated credential that matches the subject Power Platform sends. Copy the expected subject from the error, then add a federated credential to the app with issuer https://login.microsoftonline.com/<tenant-id>/v2.0, audience api://AzureADTokenExchange and that subject. Test the same connection again; don't delete and recreate it, because the subject is tied to it.",
  variants: ["AADSTS700212 federated identity credential"],
  meaning: [p("With a Federated Identity Credential connection, Power Platform exchanges its own token for one from your app registration. Entra ID only allows it when a federated credential with the same issuer, subject and audience exists on the app.")],
  causes: [ol("**No federated credential** on the app registration yet.", "**A subject that doesn't match**, often because the connection was recreated and got a new subject.")],
  fixes: [
    ol(
      "Copy the subject value shown in the error message.",
      "In Microsoft Entra ID, open the app registration > **Certificates & secrets** > **Federated credentials** > **Add credential**.",
      "Choose a custom issuer and enter the issuer, the subject and the audience below.",
      "Save, then test the same Azure DevOps connection again."
    ),
    code(`Issuer:   https://login.microsoftonline.com/<tenant-id>/v2.0
Audience: api://AzureADTokenExchange
Subject:  <copied from the error>`, "Federated credential")
  ],
  prevention: [ul("Don't recreate the connection after adding the credential: a new connection has a new subject.")],
  faqs: [{ question: "Can I use a personal access token instead?", answer: "No. The Azure DevOps connector doesn't support personal access tokens. Use Entra ID sign-in, a service principal, a certificate or a federated credential." }],
  relatedTools: [],
  relatedPatterns: ["azure-devops-pipeline-power-platform-build-tools"],
  relatedLinks: [{ href: "/guides/power-automate-azure-devops-quick-start", label: "Azure DevOps quick start" }],
  relatedErrors: ["aadsts50076-multi-factor-authentication-power-automate"],
  sources: [devOpsDoc]
};

export const connectorErrorsSix: ErrorPage[] = [
  salesforceTooManyFields,
  salesforceBadToken,
  jiraFieldNotSupported,
  jira400,
  serviceNowInvalidTable,
  serviceNowRedirect,
  bookingsAdmins,
  bookingsTooMany,
  bookingsStaff,
  sftpTimeout,
  sftpNotFound,
  blob404,
  devOpsFederated
];
