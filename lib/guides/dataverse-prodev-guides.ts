import { code, learnDoc, note, ol, p, section, table, ul, type Guide } from "./types";

// Dataverse pro-dev guides (batch 5).
// Checked on 2026-12-02 against the Power Apps docs (MicrosoftDocs/powerapps-docs): FetchXML overview and paging,
// SDK for .NET console quick start, Authenticate with OAuth, register an app with Microsoft Entra ID, Link to
// Microsoft Fabric, long term data retention overview, Dataverse MCP server (overview, configure, FAQ); and the
// Power Platform ALM docs (Git integration overview, connect to Git, Azure DevOps and GitHub, solution layers).
// The solution layers guide was expanded on 2026-12-05 from "View solution layers" (maker/data-platform/solution-layers.md)
// and the support article "Remove an active unmanaged layer of the ribbon in Power Apps".

const published = "2026-12-02";
const eyebrow = "Dataverse how-to";
const devDoc = (page: string, label: string) => learnDoc(`power-apps/developer/data-platform/${page}`, label);
const makerDoc = (page: string, label: string) => learnDoc(`power-apps/maker/data-platform/${page}`, label);
const almDoc = (page: string, label: string) => learnDoc(`power-platform/alm/${page}`, label);

const appUsersLink = { href: "/guides/dataverse-application-users-service-principals", label: "Application users" };
const managedEnvLink = { href: "/guides/power-platform-managed-environments", label: "Managed Environments" };
const requestLimitsLink = { href: "/guides/power-platform-request-limits", label: "Request limits" };

export const fetchXmlGuide: Guide = {
  slug: "dataverse-fetchxml-queries",
  title: "FetchXML in Dataverse: filters, joins, aggregates and paging",
  shortTitle: "FetchXML queries",
  description: "Write FetchXML queries for Dataverse: the shape of a query, filters and conditions, joining related tables with link-entity, counts and sums, the 5,000-row limit and paging, and where you can run FetchXML from.",
  eyebrow,
  keywords: ["FetchXML", "FetchXML link-entity", "FetchXML aggregate", "FetchXML paging cookie", "Dataverse FetchXML Power Automate", "FetchXML filter condition"],
  published,
  updated: published,
  quickAnswer: "A FetchXML query starts with <fetch>, names one table in <entity>, lists columns with <attribute>, filters with <filter> and <condition>, and joins related tables with <link-entity>. Without top, Dataverse returns up to 5,000 rows from a standard table (500 from an elastic table), so page through bigger results. Add aggregate='true' for counts, sums and group by. You can run FetchXML from the Web API, the SDK, Power Automate's List rows action, Power Pages Liquid and model-driven views.",
  sections: [
    section(
      "shape",
      "The shape of a query",
      code(`<fetch top="50">
  <entity name="incident">
    <attribute name="title" />
    <attribute name="createdon" />
    <filter type="and">
      <condition attribute="statecode" operator="eq" value="0" />
      <condition attribute="prioritycode" operator="in">
        <value>1</value>
        <value>2</value>
      </condition>
    </filter>
    <order attribute="createdon" descending="true" />
    <link-entity name="account" from="accountid" to="customerid" alias="acct" link-type="inner">
      <attribute name="name" />
    </link-entity>
  </entity>
</fetch>`, "Active high-priority cases with the account name"),
      ul(
        "Use logical names: lower case, with your publisher prefix for custom columns.",
        "Choices take their number in conditions, not the label.",
        "`link-type=\"outer\"` keeps rows with no match, like a left join.",
        "Joined columns come back prefixed with the alias, such as `acct.name`."
      )
    ),
    section(
      "aggregate",
      "Counts, sums and group by",
      code(`<fetch aggregate="true">
  <entity name="opportunity">
    <attribute name="estimatedvalue" alias="total" aggregate="sum" />
    <attribute name="opportunityid" alias="count" aggregate="count" />
    <attribute name="ownerid" alias="owner" groupby="true" />
  </entity>
</fetch>`, "Pipeline by owner"),
      p("Aggregate queries are limited to 50,000 rows by default. The [FetchXML aggregate pattern](/patterns/dataverse-fetchxml-aggregate-power-automate) shows the same query in a flow.")
    ),
    section(
      "paging",
      "More than 5,000 rows",
      ol(
        "Leave out `top`; you can't use it with paging.",
        "Set `count` (page size) and `page` on `<fetch>`.",
        "Read the paging cookie and the more-records flag from each response.",
        "Send the next request with `page` plus one and the paging cookie until there are no more records.",
        "Always include an `<order>` so pages are stable."
      ),
      note("If you use distinct, you must add at least one order element for paging to be consistent.")
    ),
    section(
      "where",
      "Where to run it",
      table(
        ["Place", "How"],
        ["Power Automate", "**List rows** > **Fetch Xml Query**"],
        ["Web API", "`GET /api/data/v9.2/incidents?fetchXml=` with the query URL-encoded"],
        ["SDK for .NET", "`service.RetrieveMultiple(new FetchExpression(xml))`"],
        ["Power Pages", "`{% fetchxml %}` in Liquid"],
        ["Tools", "XrmToolBox's FetchXML Builder builds and tests queries"]
      )
    )
  ],
  faqs: [
    { question: "FetchXML or OData?", answer: "OData $filter is simpler for one table. FetchXML is better for joins with filters on the related table, aggregates and queries you'll reuse in views." },
    { question: "Why do I only get 5,000 rows?", answer: "That's the default maximum per request for standard tables. Page through the rest with the paging cookie, or narrow the filter." },
    { question: "Can FetchXML query across environments?", answer: "No. A query runs against one environment's Dataverse." }
  ],
  relatedTools: ["odata-filter-query-builder"],
  relatedPatterns: ["dataverse-fetchxml-aggregate-power-automate", "power-pages-liquid-fetchxml-list", "dataverse-filter-rows-odata-power-automate"],
  relatedLinks: [{ href: "/guides/dataverse-list-rows-filter-rows", label: "List rows and filter rows" }, { href: "/guides/dataverse-sdk-dotnet-serviceclient", label: "SDK for .NET" }],
  sources: [devDoc("fetchxml/overview", "Query data by using FetchXML"), devDoc("fetchxml/page-results", "Page results using FetchXML"), devDoc("fetchxml/aggregate-data", "Aggregate data using FetchXML")]
};

export const sdkDotNetGuide: Guide = {
  slug: "dataverse-sdk-dotnet-serviceclient",
  title: "Dataverse SDK for .NET: connect with ServiceClient and do CRUD",
  shortTitle: "Dataverse SDK for .NET",
  description: "Connect a .NET app or service to Dataverse with the Microsoft.PowerPlatform.Dataverse.Client package, choose an authentication type, create, read, update and delete rows, query with QueryExpression or FetchXML, and batch requests.",
  eyebrow,
  keywords: ["Dataverse SDK for .NET", "ServiceClient Dataverse", "Microsoft.PowerPlatform.Dataverse.Client", "IOrganizationService", "Dataverse connection string ClientSecret", "QueryExpression"],
  published,
  updated: published,
  quickAnswer: "Install the Microsoft.PowerPlatform.Dataverse.Client NuGet package and create a ServiceClient from a connection string. For services use AuthType=ClientSecret or Certificate with an app registration that's an application user in the environment; for tools run by a person use OAuth with interactive sign-in. ServiceClient implements IOrganizationService, so Create, Retrieve, RetrieveMultiple, Update, Delete and Execute work as in plug-ins. It replaces the older CrmServiceClient, which only runs on .NET Framework.",
  sections: [
    section(
      "connect",
      "Connect",
      code(`using Microsoft.PowerPlatform.Dataverse.Client;
using Microsoft.Xrm.Sdk;

var connectionString =
    "AuthType=ClientSecret;" +
    "Url=https://contoso.crm.dynamics.com;" +
    "ClientId=<app id>;" +
    "ClientSecret=<from Key Vault>";

using var service = new ServiceClient(connectionString);
if (!service.IsReady) throw new Exception(service.LastError);`, "A service that runs unattended"),
      note("Don't put secrets in source. Load the secret from Azure Key Vault or your host's secret store, and prefer certificates or managed identity where you can.")
    ),
    section(
      "crud",
      "Create, read, update, delete",
      code(`var account = new Entity("account") { ["name"] = "Contoso" };
Guid id = service.Create(account);

var row = service.Retrieve("account", id, new ColumnSet("name", "revenue"));

var update = new Entity("account", id) { ["revenue"] = new Money(500000m) };
service.Update(update);

service.Delete("account", id);`),
      p("Choices are `OptionSetValue`, lookups are `EntityReference`, and currency is `Money`.")
    ),
    section(
      "query",
      "Query",
      code(`var query = new QueryExpression("contact")
{
    ColumnSet = new ColumnSet("fullname", "emailaddress1"),
    Criteria = { Conditions = { new ConditionExpression("statecode", ConditionOperator.Equal, 0) } },
    TopCount = 50
};
EntityCollection results = service.RetrieveMultiple(query);`, "QueryExpression"),
      p("Or pass `new FetchExpression(fetchXml)`. The [FetchXML guide](/guides/dataverse-fetchxml-queries) covers paging past 5,000 rows.")
    ),
    section(
      "bulk",
      "Many rows at once",
      ul(
        "`ExecuteMultipleRequest` sends up to 1,000 requests in one call.",
        "`CreateMultipleRequest` and `UpdateMultipleRequest` are faster still for one table.",
        "Respect service protection limits: on a 429, wait for the Retry-After time. ServiceClient retries some throttling for you.",
        "Run parallel requests carefully; too many at once triggers throttling."
      )
    )
  ],
  faqs: [
    { question: "ServiceClient or CrmServiceClient?", answer: "ServiceClient. It supports .NET Core and modern .NET as well as .NET Framework. CrmServiceClient is the older Framework-only client." },
    { question: "Can I use the SDK from a web browser?", answer: "No. Use the Web API from JavaScript. The SDK is for .NET code." },
    { question: "What licence does my integration need?", answer: "An application user doesn't need a user licence, but its requests count toward the tenant's request limits." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [{ href: "/guides/dataverse-web-api-app-registration-oauth", label: "Web API from outside apps" }, appUsersLink, requestLimitsLink],
  sources: [devDoc("org-service/quick-start-org-service-console-app", "Quickstart: SDK for .NET console app"), devDoc("xrm-tooling/use-connection-strings-xrm-tooling-connect", "Connection strings"), devDoc("authenticate-oauth", "Authenticate with OAuth")]
};

export const webApiOAuthGuide: Guide = {
  slug: "dataverse-web-api-app-registration-oauth",
  title: "Call the Dataverse Web API from outside Power Platform: app registration and OAuth",
  shortTitle: "Web API from outside apps",
  description: "Let an external app, script or service call the Dataverse Web API: register an app in Microsoft Entra ID, choose delegated or application permissions, add an application user, get a token with MSAL and make your first request.",
  eyebrow,
  keywords: ["Dataverse Web API app registration", "Dataverse OAuth MSAL", "Dataverse client credentials", "Dataverse .default scope", "call Dataverse API from Postman", "user_impersonation Dataverse"],
  published,
  updated: published,
  quickAnswer: "Register an app in Microsoft Entra ID. For a script a person runs, add the Dynamics CRM user_impersonation delegated permission and request the user_impersonation scope on your environment URL; the call runs as that person. For a background service, create a client secret or certificate, add the app as an application user with a security role in the environment, and request the .default scope on the environment URL with the client credentials flow. Send the token as a Bearer header to the environment's Web API endpoint, ending in /api/data/v9.2/.",
  sections: [
    section(
      "choose",
      "Delegated or application?",
      table(
        ["", "Delegated (as a user)", "Application (as itself)"],
        ["Who runs it", "A person signs in", "A service, unattended"],
        ["Scope", "`<env-url>/user_impersonation`", "`<env-url>/.default`"],
        ["Access comes from", "The signed-in user's roles", "The application user's roles"],
        ["Typical use", "Admin scripts, desktop tools, Postman", "Integrations, Azure Functions, nightly jobs"]
      )
    ),
    section(
      "register",
      "Register the app",
      ol(
        "In the Microsoft Entra admin center, go to **App registrations** > **New registration**.",
        "For delegated access, under **API permissions** add **Dynamics CRM** > **user_impersonation**, and add a redirect URI for your client type.",
        "For application access, add a certificate or client secret under **Certificates & secrets**.",
        "In the Power Platform admin center, open the environment, go to **Settings** > **Users + permissions** > **Application users**, add the app and give it a security role.",
        "Note the tenant ID, client ID and environment URL."
      ),
      p("The [application users guide](/guides/dataverse-application-users-service-principals) covers step 4 in detail.")
    ),
    section(
      "call",
      "Get a token and call the API",
      code(`from msal import ConfidentialClientApplication
import requests

env = "https://contoso.crm.dynamics.com"
app = ConfidentialClientApplication(client_id, authority=f"https://login.microsoftonline.com/{tenant_id}", client_credential=secret)
token = app.acquire_token_for_client(scopes=[f"{env}/.default"])["access_token"]

r = requests.get(f"{env}/api/data/v9.2/accounts?$select=name&$top=5",
                 headers={"Authorization": f"Bearer {token}", "Accept": "application/json",
                          "OData-MaxVersion": "4.0", "OData-Version": "4.0"})
print(r.json()["value"])`, "Python with MSAL, client credentials"),
      note("Use MSAL. The older ADAL library is no longer supported.")
    ),
    section(
      "errors",
      "Common errors",
      table(
        ["Error", "Cause"],
        ["401 Unauthorized", "Wrong scope or audience; the token must be for the environment URL"],
        ["403 or a principal-not-found message", "The app isn't an application user in this environment, or has no role"],
        ["AADSTS700016", "Client ID or tenant is wrong"],
        ["429 Too Many Requests", "Service protection limits; wait for Retry-After"]
      )
    )
  ],
  faqs: [
    { question: "Can one app registration work with several environments?", answer: "Yes. Add it as an application user in each environment and request a token for each environment's URL." },
    { question: "Does an application user need a licence?", answer: "No user licence is needed, but its calls count toward request limits." },
    { question: "Can I call the Web API from a single-page app?", answer: "Yes, with a public client registration, the SPA redirect type and CORS support. The token is the signed-in user's." }
  ],
  relatedTools: [],
  relatedPatterns: ["http-oauth-client-credentials-graph-power-automate"],
  relatedLinks: [appUsersLink, { href: "/guides/dataverse-sdk-dotnet-serviceclient", label: "SDK for .NET" }, requestLimitsLink],
  sources: [devDoc("authenticate-oauth", "Use OAuth authentication with Dataverse"), devDoc("walkthrough-register-app-azure-active-directory", "Register an app with Microsoft Entra ID"), devDoc("webapi/quick-start-console-app-csharp", "Web API quick start")]
};

export const fabricLinkGuide: Guide = {
  slug: "dataverse-link-to-microsoft-fabric",
  title: "Link Dataverse to Microsoft Fabric for analytics",
  shortTitle: "Dataverse Link to Fabric",
  description: "Make Dataverse tables available in Microsoft Fabric without building pipelines: what you need, the four-step wizard, how fresh the data is, and when to use Fabric link instead of Synapse Link or a Power BI connection.",
  eyebrow,
  keywords: ["Dataverse Link to Fabric", "Dataverse Microsoft Fabric", "Dataverse OneLake", "Dataverse lakehouse", "Synapse Link vs Fabric link", "Analyze in Fabric"],
  published,
  updated: published,
  quickAnswer: "In Power Apps, go to Tables > Analyze > Analyze in Fabric (or Link data > New link > Link data via Fabric). Pick a Fabric workspace on Fabric or Power BI Premium capacity, create the connection, choose tables and finish. Fabric gets a lakehouse with shortcuts to your Dataverse data in Delta Parquet, ready for SQL, notebooks and Power BI Direct Lake. Updates can take up to an hour to appear. You need System Administrator in the environment and admin rights on the workspace.",
  sections: [
    section(
      "need",
      "What you need",
      ul(
        "System Administrator role in the environment.",
        "Admin of the Power BI or Fabric workspace, on Fabric capacity, Power BI Premium or a Fabric trial.",
        "Capacity Contributor or capacity admin rights on that capacity.",
        "Tenant settings in the Fabric admin portal that let you create Fabric items."
      ),
      p("The Fabric capacity can be in a different region or geography from the environment.")
    ),
    section(
      "steps",
      "Create the link",
      ol(
        "In [Power Apps](https://make.powerapps.com), select the environment and open **Link data** > **New link** > **Link data via Fabric**, or **Tables** > **Analyze** > **Analyze in Fabric**.",
        "**Getting started**: the wizard checks prerequisites and capacity.",
        "**Setup configuration**: choose the workspace and create the connection, for example with a workspace identity added as an application user.",
        "**Select tables**: pick the tables to sync.",
        "**Review and create**: the wizard builds the lakehouse, shortcuts and first sync."
      ),
      note("The first load of big tables takes a while. After that, changes flow continuously but can take up to 60 minutes to show, longer at peak times.")
    ),
    section(
      "which",
      "Fabric link, Synapse Link or Power BI?",
      table(
        ["Option", "Good for"],
        ["Power BI Dataverse connector", "A few reports on modest data, Import or DirectQuery"],
        ["Link to Fabric", "Analytics across many tables, joining with other data, Direct Lake reports"],
        ["Azure Synapse Link", "Exporting to your own Azure Data Lake, for existing Synapse investments"]
      ),
      p("For the Power BI connector, see [Power BI reports on Dataverse](/guides/power-bi-dataverse-connector-reports).")
    )
  ],
  faqs: [
    { question: "Does Fabric link copy my data?", answer: "Fabric sees the data through shortcuts in a lakehouse, kept in Delta Parquet format. You don't build or schedule pipelines." },
    { question: "Can I write back to Dataverse from Fabric?", answer: "No. The link is for reading and analysis. Write back through the Web API, a flow or a dataflow." },
    { question: "Should I unlink and relink to fix a problem?", answer: "Avoid it. Unlinking removes the lakehouse and shortcuts, and relinking does a full initial sync again." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [{ href: "/guides/power-bi-dataverse-connector-reports", label: "Power BI reports on Dataverse" }, appUsersLink],
  sources: [makerDoc("fabric-link-to-data-platform", "Link to Microsoft Fabric"), makerDoc("azure-synapse-link-view-in-fabric", "View Synapse Link data in Fabric")]
};

export const retentionGuide: Guide = {
  slug: "dataverse-long-term-data-retention",
  title: "Dataverse long-term data retention: archive old rows and reduce database use",
  shortTitle: "Dataverse long-term retention",
  description: "Move inactive Dataverse rows into long-term retention with policies: what it does to capacity, which tables qualify, how users still read retained data, and the Managed Environment requirement.",
  eyebrow,
  keywords: ["Dataverse long term retention", "Dataverse archive data", "Dataverse retention policy", "reduce Dataverse database capacity", "Dataverse inactive data"],
  published,
  updated: published,
  quickAnswer: "A maker enables long-term retention on a table, then an admin creates a policy with criteria, such as closed cases older than three years, and a schedule. Matching rows, with their child rows and attachments, move to read-only long-term retention inside Dataverse, which reduces database capacity used. Users can still read them through Advanced find, cloud flows and the OData API. Retained rows can't be moved back. The environment must be a Managed Environment, or policies are disabled.",
  sections: [
    section(
      "how",
      "How it works",
      ol(
        "A maker turns on long-term retention for the table in its settings. Turning it on for a parent table includes its child tables.",
        "An admin creates a retention policy: the table, a view that selects the rows, and a schedule.",
        "When the policy runs, matching rows move to long-term retention, read-only.",
        "Database capacity reports drop by the share of rows retained."
      ),
      note("Policy runs make API requests that count toward your request allocation.")
    ),
    section(
      "scope",
      "What can be retained",
      ul(
        "Standard (non-system) and custom tables, with attachments and images.",
        "Not audit tables or elastic tables.",
        "Rows can't return to the live database once retained, so test criteria on a copy first."
      )
    ),
    section(
      "access",
      "Reading retained data",
      table(
        ["Where", "How"],
        ["Model-driven apps", "Advanced find, switched to retained data"],
        ["Power Automate", "List rows against retained data"],
        ["Custom code", "The Dataverse OData API"]
      ),
      p("Security still applies: users only see retained rows their roles allow.")
    )
  ],
  faqs: [
    { question: "Is retained data deleted?", answer: "No. It stays in Dataverse, read-only. Delete it later with a separate policy when your retention period ends." },
    { question: "Does it free storage?", answer: "It reduces database capacity consumed, in proportion to the rows retained. Check capacity reports after a run." },
    { question: "Do plug-ins run when rows are retained?", answer: "Retention isn't a normal delete. Check Microsoft's notes on existing delete plug-ins before turning on policies for tables with custom delete logic." }
  ],
  relatedTools: [],
  relatedPatterns: ["dataverse-storage-capacity-reduce", "dataverse-bulk-delete-jobs"],
  relatedLinks: [{ href: "/guides/dataverse-capacity-storage-overage", label: "Dataverse storage capacity" }, managedEnvLink],
  sources: [makerDoc("data-retention-overview", "Dataverse long term data retention overview"), makerDoc("data-retention-set", "Set a data retention policy")]
};

export const dataverseMcpGuide: Guide = {
  slug: "dataverse-mcp-server",
  title: "Dataverse MCP server: let agents read and write Dataverse",
  shortTitle: "Dataverse MCP server",
  description: "What the Dataverse Model Context Protocol server is, its URL and tools, how admins allow clients such as Copilot Studio, GitHub Copilot or Claude, what it costs, and how to keep agents safe with roles and instructions.",
  eyebrow,
  keywords: ["Dataverse MCP server", "Dataverse Model Context Protocol", "Dataverse MCP Copilot Studio", "Dataverse MCP Claude", "Dataverse MCP GitHub Copilot", "api/mcp Dataverse"],
  published,
  updated: published,
  quickAnswer: "Every Dataverse environment can act as an MCP server at https://<org>.crm.dynamics.com/api/mcp. Agents get tools to search data and schema, run read-only SQL queries, create, update and delete rows, manage tables and call custom APIs, all as the signed-in user. Copilot Studio is allowed by default; an admin turns on other clients, such as GitHub Copilot or Claude, in the environment's Dataverse Model Context Protocol settings. Since December 15, 2025, calls from agents outside Copilot Studio are charged in Copilot Credits.",
  sections: [
    section(
      "tools",
      "What agents can do",
      table(
        ["Tool", "Does"],
        ["search_data, search", "Search records, or table schemas and skills"],
        ["describe", "Details for tables, records and schemas"],
        ["read_query", "Run a read-only Dataverse SQL SELECT"],
        ["create_record, update_record, delete_record", "Change rows; deletes need explicit approval"],
        ["create_table, update_table, delete_table", "Change schema"],
        ["invoke_api", "Call a Dataverse custom API"]
      ),
      p("Older tools such as list_tables, describe_table and fetch were replaced by describe and search.")
    ),
    section(
      "enable",
      "Turn on a client",
      ol(
        "In the Power Platform admin center, open the environment, then **Settings** > **Product** > **Features**.",
        "Find **Dataverse Model Context Protocol** and make sure MCP clients are allowed.",
        "Select **Advanced Settings**, open the client, such as Microsoft GitHub Copilot, set **Is Enabled** to **Yes** and save."
      ),
      p("To govern the MCP server with advanced connector policies, the environment must be a [Managed Environment](/guides/power-platform-managed-environments).")
    ),
    section(
      "safe",
      "Keep it safe",
      ul(
        "The agent acts as the signed-in user, so security roles decide what it can touch. Test with a least-privilege user.",
        "Turn on only the clients you use.",
        "Write agent instructions that say which tables to use and when to ask before changing data.",
        "Start in a development environment; schema tools can create and delete tables."
      ),
      note("Turning off the MCP server stops every agent and tool that relies on it.")
    ),
    section(
      "cost",
      "What it costs",
      p("Agents built in Copilot Studio use the Copilot Studio billing model. Since December 15, 2025, agents built outside Copilot Studio are charged when they use Dataverse MCP tools: search_data by usage, the others at the basic text and generative AI rate per 10 responses. Microsoft says qualifying Dynamics 365 Premium and Microsoft 365 Copilot licences aren't charged for Dynamics 365 data.")
    )
  ],
  faqs: [
    { question: "Can one agent use several environments?", answer: "Each environment has its own MCP URL. Configure a connection per environment." },
    { question: "Does MCP bypass Dataverse security?", answer: "No. Tools run as the authenticated user and respect their security roles." },
    { question: "Is this the same as an MCP server in Copilot Studio?", answer: "Copilot Studio can connect to any MCP server as a tool. The Dataverse MCP server is one such server, built into Dataverse." }
  ],
  relatedTools: [],
  relatedPatterns: [],
  relatedLinks: [{ href: "/guides/copilot-studio-mcp-server-tools", label: "MCP servers as Copilot Studio tools" }, { href: "/guides/copilot-studio-licensing-copilot-credits", label: "Copilot Credits" }, managedEnvLink],
  sources: [makerDoc("data-platform-mcp", "Connect to Dataverse with Model Context Protocol"), makerDoc("data-platform-mcp-disable", "Configure the Dataverse MCP server"), makerDoc("data-platform-mcp-faq", "Dataverse MCP FAQ")]
};

export const gitIntegrationGuide: Guide = {
  slug: "dataverse-git-integration",
  title: "Dataverse Git integration: put solutions in source control from the maker portal",
  shortTitle: "Dataverse Git integration",
  description: "Connect a Dataverse environment or solution to an Azure DevOps or GitHub repository from the Solutions area, choose environment or solution binding, commit and pull changes, and know the Managed Environment and licence requirements.",
  eyebrow,
  keywords: ["Dataverse Git integration", "Power Platform source control", "Connect to Git solution", "environment binding solution binding", "Power Apps Azure DevOps Git", "Dataverse GitHub integration"],
  published,
  updated: published,
  quickAnswer: "Git integration lets makers commit unmanaged solution changes to a Git repo and pull changes from others, straight from Solutions > Source control. It needs Managed Environments on development and target environments and System Administrator. Azure DevOps is supported; GitHub is in preview and uses a GitHub app with its key in Azure Key Vault. Start with environment binding, which syncs every unmanaged solution in the environment to one folder; use solution binding to put solutions in separate folders or branches.",
  sections: [
    section(
      "need",
      "What you need",
      ul(
        "Development and target environments set as Managed Environments.",
        "System Administrator in the environment.",
        "For Azure DevOps: a project and repo, and licences and Contributor permissions for people who commit.",
        "For GitHub (preview): a GitHub app, its private key in Azure Key Vault in the same tenant, and a Power Platform GitHub connection.",
        "An unmanaged solution to work in."
      )
    ),
    section(
      "binding",
      "Environment or solution binding",
      table(
        ["", "Environment binding", "Solution binding"],
        ["What's synced", "Every unmanaged solution in the environment", "Solutions you connect one by one"],
        ["Folders", "One repo folder", "A folder or branch per solution"],
        ["New solutions", "Synced automatically", "Must be connected"],
        ["Recommended for", "Getting started", "Teams that need separate folders"]
      )
    ),
    section(
      "work",
      "Day-to-day",
      ol(
        "In **Solutions**, select **Connect to Git** and choose the provider, repo, branch and folder.",
        "Make changes in the solution as usual.",
        "Open **Source control** in the solution to see changes, then commit and push.",
        "Pull to bring in teammates' changes. Resolve conflicts by choosing which version to keep.",
        "Build managed solutions from the repo, or use [pipelines](/guides/power-platform-pipelines-guide) to deploy."
      ),
      note("Code components such as plug-ins are stored as built files when deployed straight into the environment. Microsoft recommends building them in your own pipeline and importing the result so source and binaries stay together.")
    )
  ],
  faqs: [
    { question: "Does Git integration deploy to production?", answer: "No. It's source control for development. Deploy with pipelines or your own CI/CD." },
    { question: "Can I use the same repo as PAC CLI exports?", answer: "Git integration uses its own file format for solution objects. Keep it in its own folder rather than mixing with solution packager output." },
    { question: "Does it work for Power Pages?", answer: "Yes, for sites on the enhanced data model." }
  ],
  relatedTools: ["solution-layering-checklist-generator"],
  relatedPatterns: ["azure-devops-pipeline-power-platform-build-tools", "github-actions-power-platform-deploy"],
  relatedLinks: [managedEnvLink, { href: "/guides/power-platform-pipelines-guide", label: "Power Platform pipelines" }, { href: "/guides/dataverse-solution-layers", label: "Solution layers" }],
  sources: [almDoc("git-integration/overview", "Overview of Git integration"), almDoc("git-integration/connecting-to-git", "Connect to Git"), almDoc("git-integration/connecting-to-azure-devops", "Connect to Azure DevOps"), almDoc("git-integration/connecting-to-github", "Connect to GitHub (preview)")]
};

export const solutionLayersGuide: Guide = {
  slug: "dataverse-solution-layers",
  title: "Dataverse solution layers: why your change didn't show up",
  shortTitle: "Solution layers",
  description: "How managed and unmanaged layers stack in Dataverse, why a change you imported doesn't show up, the top-wins rule and the merge exceptions for apps, forms and site maps, how to read the layers view, and how to remove an unmanaged layer safely, including on command bar buttons.",
  eyebrow,
  keywords: ["Dataverse solution layers", "unmanaged layer", "remove active customizations", "top wins solution", "managed solution not updating", "see solution layers", "change not showing after import", "remove unmanaged layer ribbon"],
  published,
  updated: "2026-12-05",
  quickAnswer: "Each component can have several layers: the system layer, one per managed solution in install order, and a single unmanaged layer on top. For most components the top layer wins, so an unmanaged change made directly in test or production hides what your next managed import brings. Model-driven apps, forms and site maps merge layers instead. Open the component's Solution layers view to see the stack. Removing the unmanaged layer with Remove active customizations fixes it, but Microsoft warns it can't be undone and data tied to that customization can be lost, so check the layer first.",
  sections: [
    section(
      "stack",
      "The stack",
      table(
        ["Layer", "Where it comes from"],
        ["Unmanaged (top)", "Edits in the environment and imported unmanaged solutions, all sharing one layer"],
        ["Managed solutions", "Each imported managed solution, the latest on top"],
        ["System", "The base Dataverse definitions"]
      ),
      p("Within a managed solution there can be a base, patches and a pending upgrade. The top of those defines the component at runtime. Microsoft doesn't recommend patches.")
    ),
    section(
      "rules",
      "Top wins, with exceptions",
      ul(
        "Most components, such as columns, views and flows: the top layer decides behaviour at runtime.",
        "Model-driven apps, forms and site maps: layers merge, so a change can come from several solutions.",
        "A staged upgrade sits on top until you select **Apply upgrade**, which flattens it and its patches into a new base layer."
      ),
      note("The classic surprise: someone fixes a view directly in production. The fix is an unmanaged layer, and your next managed release doesn't change what users see until you remove it.")
    ),
    section(
      "not-showing",
      "Why didn't my change show up?",
      table(
        ["What you see", "Likely layer cause", "What to check"],
        ["A column, view or flow change from your managed import doesn't appear", "An unmanaged layer sits above your solution", "Solution layers: is **Unmanaged layer** at the top?"],
        ["The change appears in one environment but not another", "Someone customized that environment directly", "Compare the layers for the component in both environments"],
        ["Another vendor's or team's managed solution overrides yours", "Their solution was installed after yours, so it's higher", "Solution layers: which managed solution is on top?"],
        ["Your upgrade's change isn't there yet", "The upgrade was staged and not applied", "In **Solutions**, look for the solution ending in _Upgrade and apply it"],
        ["A form shows a mix of old and new changes", "Forms merge layers rather than top wins", "Compare the form's layers to see what each one adds"],
        ["A command bar button still runs old logic", "The ribbon command has its own unmanaged layer", "Command checker's solution layers for the button (below)"]
      ),
      p("Also rule out the simple things first: the solution was published after import, and the browser isn't showing a cached page.")
    ),
    section(
      "read",
      "Read the layers view",
      ol(
        "In Power Apps, open **Solutions**, open a solution, select the component and choose **Advanced** > **See solution layers**. You can also select **...** next to the component and **See solution layers**.",
        "The most recent layer is at the top. It is usually labelled **Active**, and it decides runtime behaviour.",
        "Select a layer. The **Updated** tab shows only the properties that layer changed. **All Properties** shows every property in that layer.",
        "Some components have extra tabs, such as **Localized Labels** for translated text, **RolePrivileges** for security roles, and the choice values of a choice column."
      ),
      p("Compare the **Updated** tab of the top layer with the layer you expected to win. That tells you exactly which property is being overridden.")
    ),
    section(
      "remove",
      "Remove an unmanaged layer safely",
      note("Microsoft warns that removing active unmanaged customizations can't be reversed or undone, and that data associated with the unmanaged customization can be lost."),
      ol(
        "Open **See solution layers** for the component and select the **Updated** tab on the unmanaged layer. Write down or screenshot what it changes.",
        "If any of those changes should stay, add them to your solution in development first, so they come back with the next managed release.",
        "Select the unmanaged layer, then **Remove active customizations** on the command bar.",
        "Check the component now behaves as your managed solution defines it."
      ),
      p("If the unmanaged layer is the only layer, it is the component's base, and **Remove active customizations** isn't available. Microsoft says to delete the unmanaged component instead."),
      p("Development environments are expected to have unmanaged layers. Remove them in test and production, where managed solutions should decide behaviour.")
    ),
    section(
      "command-bar",
      "Command bar buttons have layers too",
      p("Classic command bar (ribbon) commands, buttons and rules are layered like other components. Microsoft's tool for seeing and removing those layers is Command checker:"),
      ol(
        "Add `&ribbondebug=true` to the app's address and reload. A **Command checker** button appears on the command bar.",
        "Select Command checker, then the button, then **View button solution layers** (or **View command definition solution layers** on the **Command Properties** tab).",
        "Select two layers and **Compare** to see what changed.",
        "To drop an unmanaged ribbon customization, select **Remove active customization** next to the unmanaged layer, then regenerate the ribbon metadata."
      ),
      p("If the unmanaged customization doesn't appear in Command checker, Microsoft describes a manual route: export an unmanaged solution with the table or application ribbon, remove the node from `RibbonDiffXml` in customizations.xml, import it, and publish all customizations. A button that errors because of a bad customization is covered in [Invalid JavaScript Action Library](/errors/invalid-javascript-action-library-command-bar).")
    ),
    section(
      "prevent",
      "Stop it happening again",
      ul(
        "Make every change in development and ship it as a managed solution.",
        "Limit who can customize test and production, and use Managed Environments or pipelines so changes go through one route.",
        "Check the layers of the components you changed after each import, especially forms and views.",
        "Use the [solution layering checklist generator](/tools/solution-layering-checklist-generator) to plan a release."
      )
    )
  ],
  faqs: [
    { question: "Can I remove a managed layer?", answer: "Uninstall the managed solution, or import an update that removes the component. You can't delete one managed layer from the middle." },
    { question: "Why did my form change come from a different solution?", answer: "Forms merge layers, so changes from several managed solutions and the unmanaged layer combine." },
    { question: "Does removing active customizations lose data?", answer: "It can. Microsoft warns that removing an unmanaged layer can't be undone and that data associated with the unmanaged customization can be lost. Check what the layer changes first, and copy anything you need into your solution in development." },
    { question: "Why can't I select Remove active customizations?", answer: "If the unmanaged layer is the only layer, it is the component's base. Microsoft says to delete the unmanaged component instead." },
    { question: "How do I see the layers of a command bar button?", answer: "Use Command checker. Add &ribbondebug=true to the app's address, select Command checker and the button, then View button solution layers." }
  ],
  relatedTools: ["solution-layering-checklist-generator"],
  relatedPatterns: [],
  relatedLinks: [
    { href: "/guides/power-platform-managed-vs-unmanaged-solutions", label: "Managed vs unmanaged solutions" },
    { href: "/guides/dataverse-git-integration", label: "Dataverse Git integration" },
    { href: "/guides/power-platform-pipelines-guide", label: "Power Platform pipelines" }
  ],
  sources: [
    almDoc("solution-layers-alm", "Solution layers"),
    makerDoc("solution-layers", "View solution layers"),
    learnDoc("troubleshoot/power-platform/power-apps/create-and-use-apps/remove-an-unmanaged-layer-for-ribbon", "Remove an active unmanaged layer of the ribbon")
  ]
};

export const dataverseProDevGuides: Guide[] = [
  fetchXmlGuide,
  sdkDotNetGuide,
  webApiOAuthGuide,
  fabricLinkGuide,
  retentionGuide,
  dataverseMcpGuide,
  gitIntegrationGuide,
  solutionLayersGuide
];
