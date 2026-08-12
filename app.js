const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

const palette = {
  app: "#4cd7ff",
  aspnet: "#5b8cff",
  architecture: "#9aa9ff",
  data: "#5ee5ad",
  runtime: "#f7c762",
  infrastructure: "#ff7b9c",
  deployment: "#b69cff",
  ai: "#56f0d2",
  csharp: "#7fe8ff"
};

const concepts = [
  c("web-app", "Web Application", "Application", "app", -8, 5.4, 1.6, "User-facing .NET app that renders pages or screens.", "A storefront where people enter and use your system.", "A web application serves HTML, assets, and interactive UI through the .NET platform.", "public class HomeController : Controller { }", "The app receives requests, calls application code, and returns UI or data.", "Putting business rules directly in the page layer.", "How is a web app different from a Web API?"),
  c("api", "API", "Application", "app", -4, 5.4, -1.5, "A doorway other programs use to talk to your app.", "A service counter that accepts requests and returns answers.", "An API exposes endpoints over HTTP so clients can read or change data.", "app.MapGet(\"/users\", () => users);", "A route maps the request to code, which returns a response.", "Returning database entities directly from public endpoints.", "What makes an endpoint RESTful?"),
  c("worker", "Worker Service", "Application", "app", 0, 5.4, 1.5, "A background process that performs ongoing work.", "A night shift that handles jobs while nobody watches.", "A worker service runs long-lived background tasks through the generic host.", "public class Worker : BackgroundService { }", "The host starts the worker and keeps it alive until shutdown.", "Doing endless work without cancellation support.", "When would you choose a worker service?"),
  c("console", "Console Application", "Application", "app", 4, 5.4, -1.3, "A small command-line .NET program.", "A focused tool you run from a terminal.", "Console apps are executable entry points commonly used for tools, scripts, and jobs.", "Console.WriteLine(\"Hello .NET\");", "Main starts, code runs, and the process exits unless work remains.", "Hiding errors instead of returning useful exit codes.", "What does top-level statement code compile into?"),
  c("desktop", "Desktop Application", "Application", "app", 8, 5.4, 1.4, "A .NET app installed and used on a computer.", "A workshop on the user's machine.", "Desktop .NET apps can be built with WPF, WinForms, or MAUI.", "public partial class MainWindow : Window { }", "UI events call managed code inside the running process.", "Blocking the UI thread with long work.", "Why does UI work usually need the UI thread?"),

  c("kestrel", "Kestrel", "ASP.NET Core", "aspnet", -7, 3.4, -1.4, "The web server built into ASP.NET Core.", "The front door that receives HTTP traffic.", "Kestrel is a cross-platform web server for ASP.NET Core applications.", "builder.WebHost.UseKestrel();", "It accepts connections and creates HTTP request objects.", "Assuming Kestrel replaces every reverse proxy concern.", "What is Kestrel responsible for?"),
  c("middleware", "Middleware", "ASP.NET Core", "aspnet", -5, 3.4, 1.5, "Checkpoints a request passes through.", "Security gates in a building hallway.", "Middleware components form a pipeline that can inspect, modify, short-circuit, or pass requests onward.", "app.UseAuthentication();\napp.UseAuthorization();", "Each component receives context and calls the next component when ready.", "Putting middleware in the wrong order.", "Why does middleware order matter?"),
  c("routing", "Routing", "ASP.NET Core", "aspnet", -2.6, 3.4, -1.4, "Finds which code should handle a URL.", "A receptionist sending a visitor to the right room.", "Routing matches request paths and HTTP methods to endpoints.", "app.MapGet(\"/orders/{id}\", GetOrder);", "The route table is matched against the incoming request.", "Creating ambiguous routes.", "What does endpoint routing do?"),
  c("controllers", "Controllers", "ASP.NET Core", "aspnet", 0, 3.4, 1.5, "Classes that group related API actions.", "A department desk that handles a category of requests.", "Controllers organize request handlers and model responses in MVC and Web API apps.", "[ApiController]\npublic class OrdersController : ControllerBase { }", "Model binding supplies action parameters, then the action returns a result.", "Putting all logic inside controllers.", "What belongs in a controller?"),
  c("minimal-api", "Minimal APIs", "ASP.NET Core", "aspnet", 2.6, 3.4, -1.4, "A lightweight way to create endpoints.", "A direct service window without a full office.", "Minimal APIs define HTTP endpoints with concise route handlers.", "app.MapPost(\"/orders\", CreateOrder);", "The endpoint delegate is invoked after routing and middleware.", "Letting many route handlers become unorganized.", "When are Minimal APIs a good fit?"),
  c("model-binding", "Model Binding", "ASP.NET Core", "aspnet", 5, 3.4, 1.5, "Turns request data into C# values.", "A translator that fills a form for your code.", "Model binding maps route, query, header, and body values into action parameters or models.", "Task<IActionResult> Post(CreateUser input)", "Binders read the request and create typed objects.", "Trusting input before validation.", "Where can model binding read values from?"),
  c("validation", "Validation", "ASP.NET Core", "aspnet", 7, 3.4, -1.3, "Checks whether input is acceptable.", "A quality check before work begins.", "Validation enforces rules on incoming data before business logic uses it.", "[Required]\npublic string Email { get; set; }", "Attributes or validators add model state errors.", "Only validating in the browser.", "Why validate on the server?"),

  c("services", "Services", "Application Architecture", "architecture", -5.8, 1.4, 1.2, "Reusable classes that do application work.", "Specialist workers called by the front desk.", "Services hold use-case logic and coordinate dependencies.", "public class OrderService : IOrderService { }", "Controllers call services, and services call lower layers.", "Making services a dumping ground for unrelated code.", "What should a service contain?"),
  c("business", "Business Logic", "Application Architecture", "architecture", -3.3, 1.4, -1.2, "The rules that make the app useful.", "The policy book of the business.", "Business logic encodes domain rules, workflows, and decisions.", "if (order.Total > limit) throw new InvalidOperationException();", "Rules are evaluated before data is saved or returned.", "Duplicating rules in several layers.", "Why keep business logic out of controllers?"),
  c("interfaces", "Interfaces", "Application Architecture", "architecture", -0.7, 1.4, 1.2, "Contracts that say what a class can do.", "A socket shape that many plugs can fit.", "Interfaces define members a type must implement, enabling abstraction and testability.", "public interface IEmailSender { Task SendAsync(); }", "The runtime calls the concrete object through the interface reference.", "Creating interfaces for every class with no reason.", "How do interfaces help testing?"),
  c("repositories", "Repositories", "Application Architecture", "architecture", 2, 1.4, -1.2, "A data access wrapper for a collection of things.", "A librarian that knows how to fetch records.", "Repositories encapsulate data access patterns and persistence details.", "Task<User?> GetByIdAsync(int id);", "The service asks the repository for data instead of knowing the database details.", "Adding repositories over EF Core without clear value.", "What problem can a repository solve?"),
  c("di", "Dependency Injection", "Application Architecture", "architecture", 4.9, 1.4, 1.2, "A supply system that gives classes what they need.", "A restaurant chef receives ingredients instead of shopping during service.", "Dependency Injection provides dependencies from a container, commonly through constructors.", "builder.Services.AddScoped<IOrderService, OrderService>();", "The container creates objects and fills constructor parameters.", "Registering the wrong lifetime for stateful services.", "What is the difference between scoped and singleton?"),

  c("efcore", "EF Core", "Data", "data", -7, -0.8, -1.2, "A .NET library that works with databases using C# objects.", "A translator between your objects and storage.", "Entity Framework Core is an object-relational mapper for .NET.", "db.Users.Add(user);\nawait db.SaveChangesAsync();", "EF tracks objects, builds SQL, and updates the database.", "Loading too much data accidentally.", "What is an ORM?"),
  c("dbcontext", "DbContext", "Data", "data", -4.8, -0.8, 1.1, "The object your code uses to talk to the database.", "A session with the data storage room.", "DbContext represents a unit of work and manages entity tracking and database operations.", "public class AppDbContext : DbContext { }", "It tracks entity changes until SaveChanges commits them.", "Sharing one DbContext across unrelated requests.", "What is a DbContext lifetime in web apps?"),
  c("linq", "LINQ", "Data", "data", -2.4, -0.8, -1.2, "C# query syntax for filtering and shaping data.", "A smart filter that describes the records you want.", "LINQ provides query operators over collections and data providers.", "users.Where(x => x.IsActive)", "With EF Core, the expression tree can be translated into SQL.", "Confusing IEnumerable and IQueryable.", "When does an IQueryable execute?"),
  c("sql", "SQL", "Data", "data", 0, -0.8, 1.1, "The language many databases understand.", "The database's native instruction language.", "SQL is used to query and modify relational data.", "SELECT * FROM Users WHERE IsActive = 1;", "The database engine parses the query and returns rows.", "Building SQL by string concatenation.", "How do parameters help security?"),
  c("sqlserver", "SQL Server", "Data", "data", 2.4, -0.8, -1.2, "A relational database used by many .NET apps.", "A structured vault with tables and relationships.", "SQL Server stores relational data and executes SQL queries.", "UseSqlServer(connectionString)", "Indexes, transactions, and query plans shape performance.", "Ignoring indexes until production slows down.", "What is a primary key?"),
  c("mongodb", "MongoDB", "Data", "data", 4.8, -0.8, 1.1, "A document database for flexible JSON-like data.", "A cabinet of flexible folders.", "MongoDB stores document-oriented data instead of relational rows.", "collection.Find(x => x.IsActive)", "Documents are queried by fields and returned to the application.", "Using it to avoid thinking about data shape.", "When might a document database fit?"),
  c("redis", "Redis", "Data", "data", 7, -0.8, -1.1, "Fast in-memory storage often used for caching.", "A quick-access shelf beside the main storage.", "Redis is commonly used for cache, distributed locks, queues, and session-like data.", "cache.SetString(\"user:1\", json);", "The app checks Redis before doing slower work.", "Caching data without expiration strategy.", "Why is cache invalidation hard?"),

  c("clr", "CLR", ".NET Runtime", "runtime", -6.8, -3, 1.4, "The engine that runs your .NET application.", "The brain that manages execution.", "The Common Language Runtime provides execution services including memory management, type safety, exceptions, and runtime services.", "dotnet MyApp.dll", "Managed code runs inside the CLR, which coordinates memory and execution.", "Thinking CLR and .NET are the same thing.", "What is the difference between CLR and .NET?"),
  c("jit", "JIT", ".NET Runtime", "runtime", -4.5, -3, -1.2, "Turns .NET instructions into machine code while the app runs.", "A live translator for the CPU.", "The Just-In-Time compiler converts IL into native machine code for the current platform.", "Method runs -> JIT compiles -> CPU executes", "Methods are compiled as needed, then reused.", "Assuming C# source runs directly on the CPU.", "Why does .NET use IL?"),
  c("gc", "Garbage Collector", ".NET Runtime", "runtime", -2.2, -3, 1.4, "Cleans up objects your app no longer uses.", "A cleanup system that reclaims abandoned memory.", "The garbage collector automatically frees memory for unreachable managed objects.", "user = null;\nGC.Collect();", "It finds reachable objects and reclaims unreachable ones.", "Calling GC.Collect in normal application code.", "Where does the garbage collector operate?"),
  c("heap", "Managed Heap", ".NET Runtime", "runtime", 0, -3, -1.2, "Where most objects live.", "A managed storage area for created objects.", "The managed heap stores reference type instances allocated by the runtime.", "var user = new User();", "The stack holds a reference; the object lives on the heap.", "Assuming every variable is on the heap.", "What usually lives on the managed heap?"),
  c("stack", "Stack", ".NET Runtime", "runtime", 2.2, -3, 1.4, "A fast area for method calls and local values.", "A stack of work cards for active methods.", "The stack stores call frames, local values, and references for executing methods.", "void Save(User user) { var id = user.Id; }", "Each method call pushes a frame and returns by popping it.", "Returning references to disposed or invalid state.", "How is stack memory different from heap memory?"),
  c("threadpool", "ThreadPool", ".NET Runtime", "runtime", 4.5, -3, -1.2, "A managed group of worker threads.", "A shared crew that handles background work.", "The ThreadPool schedules work items and async continuations efficiently.", "await Task.Run(DoWork);", "Work is queued and executed by available worker threads.", "Blocking ThreadPool threads with sync-over-async.", "Why can blocking hurt scalability?"),
  c("bcl", "Base Class Library", ".NET Runtime", "runtime", 6.8, -3, 1.4, "The built-in toolbox of .NET types.", "A standard kit every .NET developer receives.", "The BCL provides core APIs such as collections, IO, networking, dates, and text.", "var list = new List<string>();", "Your code calls reusable framework types compiled into assemblies.", "Recreating framework features poorly.", "What is included in the BCL?"),

  c("http", "HTTP", "Infrastructure", "infrastructure", -6.5, -5.1, -1.1, "The message format web clients and servers use.", "The delivery envelope for web requests.", "HTTP defines request and response semantics for web communication.", "GET /api/orders HTTP/1.1", "Headers, methods, routes, and bodies carry data through the pipeline.", "Using GET for state-changing operations.", "What is the difference between GET and POST?"),
  c("authn", "Authentication", "Infrastructure", "infrastructure", -4.2, -5.1, 1.2, "Figures out who the user is.", "An identity checkpoint.", "Authentication validates credentials and creates an identity for the request.", "builder.Services.AddAuthentication();", "Tokens or cookies are validated and a ClaimsPrincipal is created.", "Confusing authentication with authorization.", "What does authentication prove?"),
  c("authz", "Authorization", "Infrastructure", "infrastructure", -1.8, -5.1, -1.1, "Checks what the user is allowed to do.", "Access control after identity is known.", "Authorization evaluates policies, roles, claims, or requirements for a resource.", "[Authorize(Roles = \"Admin\")]", "The system compares user claims with the endpoint's access rules.", "Checking permissions only in the UI.", "How is authorization different from authentication?"),
  c("logging", "Logging", "Infrastructure", "infrastructure", 0.6, -5.1, 1.2, "Records what the app is doing.", "A flight recorder for your system.", "Logging captures diagnostic events, errors, and operational information.", "logger.LogInformation(\"Order saved\");", "Providers route log events to console, files, or observability systems.", "Logging secrets or personal data.", "What makes a log useful?"),
  c("configuration", "Configuration", "Infrastructure", "infrastructure", 3, -5.1, -1.1, "Settings your app reads at startup or runtime.", "The control panel for environment-specific values.", "Configuration combines sources such as JSON, environment variables, command-line values, and secret stores.", "builder.Configuration[\"ConnectionStrings:Default\"]", "Providers are layered, and later values can override earlier ones.", "Hardcoding environment settings.", "Why separate config from code?"),
  c("queues", "Message Queues", "Infrastructure", "infrastructure", 5.5, -5.1, 1.2, "A way for systems to pass work reliably.", "A task conveyor between services.", "Queues decouple producers from consumers and help absorb spikes or retries.", "await bus.Publish(new OrderPlaced());", "Messages wait until a consumer processes them.", "Assuming queues make failures disappear.", "Why use a queue instead of direct calls?"),

  c("docker", "Docker", "Deployment", "deployment", -4.8, -7.2, 1.1, "Packages your app with what it needs to run.", "A sealed shipping container for software.", "Docker builds container images that run consistently across environments.", "FROM mcr.microsoft.com/dotnet/aspnet:8.0", "The app runs inside an isolated container process.", "Putting secrets into images.", "What problem do containers solve?"),
  c("cicd", "CI/CD", "Deployment", "deployment", -2.4, -7.2, -1.1, "Automates build, test, and release steps.", "An assembly line for software changes.", "CI/CD pipelines validate and deploy changes through repeatable workflows.", "dotnet test\naz webapp deploy", "Commits trigger jobs that build artifacts and deploy them.", "Skipping tests in the pipeline.", "What should CI do before deployment?"),
  c("azure", "Azure", "Deployment", "deployment", 0, -7.2, 1.1, "Microsoft's cloud platform for hosting .NET systems.", "A managed data center you rent by capability.", "Azure offers compute, databases, identity, monitoring, and deployment services.", "az webapp up", "Your app runs on cloud infrastructure with managed services around it.", "Choosing cloud services before knowing the workload.", "Which Azure services commonly host APIs?"),
  c("kubernetes", "Kubernetes", "Deployment", "deployment", 2.4, -7.2, -1.1, "Manages containers across machines.", "A traffic controller for many containers.", "Kubernetes orchestrates container deployment, scaling, networking, and recovery.", "kubectl apply -f deployment.yaml", "Pods run containers and services route traffic to them.", "Using Kubernetes for a tiny app with no need.", "What is a pod?"),
  c("monitoring", "Monitoring", "Deployment", "deployment", 4.8, -7.2, 1.1, "Shows whether your app is healthy in production.", "Vital signs for software.", "Monitoring tracks metrics, traces, logs, uptime, and alerts.", "app.MapHealthChecks(\"/health\");", "Telemetry is collected and visualized so teams can react.", "Only checking health after users complain.", "What should you monitor for an API?"),

  c("extensions-ai", "Microsoft.Extensions.AI", "AI Integration", "ai", -7.6, -9.2, -1.1, "A common .NET way to talk to chat models, embeddings, and AI services.", "A universal adapter that lets your app swap AI engines more easily.", "Microsoft.Extensions.AI provides shared abstractions such as chat clients and embedding generators so .NET apps and libraries can integrate with AI providers through consistent interfaces.", "IChatClient chatClient = serviceProvider.GetRequiredService<IChatClient>();\nvar response = await chatClient.GetResponseAsync(\"Summarize this order.\");", "Your application code calls a provider-neutral interface, while the configured implementation talks to the selected model service.", "Binding every feature directly to one provider SDK too early.", "Why use Microsoft.Extensions.AI instead of calling one model SDK everywhere?"),
  c("semantic-kernel", "Semantic Kernel", "AI Integration", "ai", -5.1, -9.2, 1.2, "A .NET-friendly framework for building AI workflows, agents, plugins, and tool use.", "An orchestration brain that connects prompts, tools, and application services.", "Semantic Kernel coordinates AI services, prompts, plugins, functions, memory, and agent-style workflows around a central kernel.", "var builder = Kernel.CreateBuilder();\nbuilder.Plugins.AddFromType<OrderPlugin>();\nKernel kernel = builder.Build();", "The kernel resolves services and plugins, then lets AI workflows call approved functions when needed.", "Letting an agent call powerful tools without boundaries or review.", "What is the kernel responsible for in Semantic Kernel?"),
  c("rag", "RAG", "AI Integration", "ai", -2.6, -9.2, -1.1, "Retrieval-Augmented Generation lets an AI answer using your own trusted data.", "An expert who checks the company library before answering.", "RAG retrieves relevant content from your data sources and includes that context with the model prompt to improve grounded answers.", "var matches = await vectorStore.SearchAsync(question);\nvar answer = await chat.GetResponseAsync(BuildPrompt(question, matches));", "The app searches indexed knowledge, injects relevant chunks into the prompt, and asks the model to answer from that context.", "Dumping huge documents into prompts without chunking, ranking, or citations.", "How does RAG reduce hallucination risk?"),
  c("embeddings", "Embeddings", "AI Integration", "ai", 0, -9.2, 1.2, "Embeddings turn text into numbers that preserve meaning for search and matching.", "A fingerprint of meaning rather than exact words.", "Embeddings represent semantic meaning as vectors so applications can compare similarity between queries and stored content.", "IEmbeddingGenerator<string, Embedding<float>> generator = services.GetRequiredService<IEmbeddingGenerator<string, Embedding<float>>>();\nvar vector = await generator.GenerateAsync(\"refund policy\");", "Text is transformed into a vector, then compared with other vectors in a vector database or index.", "Using embeddings without planning refresh, privacy, or source ownership.", "Why are embeddings useful for semantic search?"),
  c("vector-db", "Vector Database", "AI Integration", "ai", 2.7, -9.2, -1.1, "A storage system optimized for finding meaning-similar content.", "A map that finds nearby ideas instead of exact addresses.", "Vector databases or vector indexes store embeddings and retrieve nearest matches for semantic search and RAG.", "var results = await collection.VectorizedSearchAsync(queryVector);", "The query embedding is compared against stored vectors and the closest chunks are returned.", "Treating vector search as a replacement for permissions and data modeling.", "What does nearest-neighbor search return?"),
  c("ai-agents", "AI Agents", "AI Integration", "ai", 5.2, -9.2, 1.2, "AI agents can plan steps and call tools to complete controlled tasks.", "A junior assistant with approved tools and a supervisor.", "Agents combine model reasoning, instructions, tools, memory, and orchestration to perform multi-step workflows.", "[KernelFunction]\npublic Task<OrderStatus> CheckOrderAsync(string id) => ...;", "The model decides when to invoke a tool, the host executes approved code, and the result returns to the conversation.", "Giving agents unrestricted database, file, or production access.", "What guardrails does an AI agent need?"),
  c("ai-observability", "AI Observability", "AI Integration", "ai", 7.7, -9.2, -1.1, "Logging, tracing, evaluation, and monitoring for AI behavior.", "Flight recording for prompts, tools, cost, latency, and quality.", "AI observability tracks prompts, responses, tool calls, retrieval quality, latency, token usage, safety outcomes, and regressions.", "logger.LogInformation(\"AI request {TraceId} used {Tokens} tokens\", traceId, usage.TotalTokens);", "Each AI interaction emits telemetry so teams can debug quality, performance, cost, and safety.", "Shipping AI features without evaluation or production feedback loops.", "What should you monitor in an AI feature?")
];

const csharpConcepts = [
  "Variables", "Types", "Classes", "Objects", "Interfaces", "Inheritance", "Polymorphism", "Encapsulation", "Abstraction", "Structs",
  "Records", "Enums", "Generics", "Collections", "LINQ", "Delegates", "Events", "Exceptions", "async / await", "Memory"
].map((name, index) => ({
  ...c(`cs-${name.toLowerCase().replaceAll(" ", "-").replaceAll("/", "")}`, name, "C#", "csharp", 0, 0, 0, csharpBeginner(name), csharpAnalogy(name), `${name} is a core C# concept used to express program structure, behavior, or data.`, csharpCode(name), csharpInside(name), csharpMistake(name), `Explain ${name} with a tiny C# example.`),
  order: index
}));

const allConcepts = [...concepts, ...csharpConcepts];
const edges = [
  ["web-app", "kestrel"], ["api", "kestrel"], ["kestrel", "middleware"], ["middleware", "routing"], ["routing", "controllers"],
  ["routing", "minimal-api"], ["controllers", "model-binding"], ["model-binding", "validation"], ["controllers", "services"],
  ["services", "business"], ["services", "di"], ["di", "interfaces"], ["services", "repositories"], ["repositories", "dbcontext"],
  ["dbcontext", "efcore"], ["efcore", "linq"], ["linq", "sql"], ["sql", "sqlserver"], ["efcore", "redis"], ["services", "queues"],
  ["controllers", "authn"], ["authn", "authz"], ["middleware", "logging"], ["configuration", "services"], ["clr", "jit"],
  ["clr", "gc"], ["clr", "threadpool"], ["heap", "gc"], ["stack", "jit"], ["bcl", "clr"], ["api", "docker"],
  ["docker", "cicd"], ["cicd", "azure"], ["docker", "kubernetes"], ["monitoring", "azure"], ["http", "kestrel"],
  ["api", "extensions-ai"], ["services", "semantic-kernel"], ["semantic-kernel", "ai-agents"], ["extensions-ai", "embeddings"],
  ["embeddings", "vector-db"], ["vector-db", "rag"], ["rag", "semantic-kernel"], ["ai-agents", "queues"],
  ["ai-observability", "monitoring"], ["semantic-kernel", "configuration"], ["extensions-ai", "azure"]
];
const requestPath = ["web-app", "http", "kestrel", "middleware", "routing", "authn", "controllers", "di", "services", "efcore", "sqlserver", "efcore", "services", "controllers", "http", "web-app"];

const state = {
  view: "ecosystem",
  selected: concepts.find((item) => item.id === "clr"),
  hover: null,
  beginner: true,
  exploded: false,
  layers: true,
  isolated: false,
  rotX: -0.28,
  rotY: 0.32,
  zoom: 52,
  panX: 0,
  panY: 0,
  dragging: false,
  dragMode: "rotate",
  lastX: 0,
  lastY: 0,
  time: 0,
  trace: { active: false, playing: false, progress: 0, speed: 1 }
};

let canvas;
let ctx;
let heroCanvas;
let heroCtx;
let hitTargets = [];
let currentNodes = concepts;

init();

function c(id, name, layer, category, x, y, z, beginner, analogy, technical, code, inside, mistake, interview) {
  return { id, name, layer, category, x, y, z, beginner, analogy, technical, code, inside, mistake, interview, why: whyNeedIt(name) };
}

function init() {
  canvas = $("#scene-canvas");
  ctx = canvas.getContext("2d");
  heroCanvas = $("#hero-canvas");
  heroCtx = heroCanvas.getContext("2d");
  bind();
  renderPanel(state.selected);
  renderModePanel("ecosystem");
  requestAnimationFrame(loop);
}

function bind() {
  $("#enter-app").addEventListener("click", () => showApp(false));
  $("#start-beginner").addEventListener("click", () => showApp(true));
  $("#nav-beginner").addEventListener("click", () => showApp(true));
  $("#home-button").addEventListener("click", () => {
    $("#app").classList.add("is-hidden");
    $("#landing").classList.remove("is-hidden");
  });
  $("#beginner-toggle").addEventListener("change", (event) => {
    state.beginner = event.target.checked;
    renderPanel(state.selected);
    renderModePanel(state.view);
  });
  $("#reset-view").addEventListener("click", resetView);
  $("#toggle-layers").addEventListener("click", () => state.layers = !state.layers);
  $("#explode-view").addEventListener("click", () => state.exploded = !state.exploded);
  $("#trace-request").addEventListener("click", startTrace);
  $("#isolate-selected").addEventListener("click", () => state.isolated = !state.isolated);
  $("#trace-play").addEventListener("click", () => state.trace.playing = true);
  $("#trace-pause").addEventListener("click", () => state.trace.playing = false);
  $("#trace-replay").addEventListener("click", replayTrace);
  $("#trace-speed").addEventListener("input", (event) => state.trace.speed = Number(event.target.value));
  $("#search-input").addEventListener("input", renderSearch);

  $$(".nav-item").forEach((button) => {
    button.addEventListener("click", () => setView(button.dataset.view));
  });

  canvas.addEventListener("pointerdown", pointerDown);
  canvas.addEventListener("pointermove", pointerMove);
  canvas.addEventListener("pointerup", pointerUp);
  canvas.addEventListener("pointerleave", pointerLeave);
  canvas.addEventListener("wheel", zoomWheel, { passive: false });
  canvas.addEventListener("click", clickCanvas);

  document.addEventListener("click", (event) => {
    if (!event.target.closest(".search-wrap")) $("#search-results").classList.remove("show");
  });
}

function showApp(beginner) {
  state.beginner = beginner || state.beginner;
  $("#beginner-toggle").checked = state.beginner;
  $("#landing").classList.add("is-hidden");
  $("#app").classList.remove("is-hidden");
  resizeCanvas();
}

function loop(now) {
  state.time = now / 1000;
  drawHero();
  drawScene();
  requestAnimationFrame(loop);
}

function resizeCanvas() {
  [canvas, heroCanvas].forEach((target) => {
    const rect = target.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.max(1, Math.floor(rect.width * dpr));
    const height = Math.max(1, Math.floor(rect.height * dpr));
    if (target.width !== width || target.height !== height) {
      target.width = width;
      target.height = height;
      target.getContext("2d").setTransform(dpr, 0, 0, dpr, 0, 0);
    }
  });
}

function drawHero() {
  resizeCanvas();
  const w = heroCanvas.clientWidth;
  const h = heroCanvas.clientHeight;
  heroCtx.clearRect(0, 0, w, h);
  const cx = w * 0.68;
  const cy = h * 0.48;
  heroCtx.save();
  heroCtx.globalCompositeOperation = "lighter";
  for (let i = 0; i < 120; i++) {
    const a = i * 0.82 + state.time * 0.18;
    const r = 80 + (i % 9) * 34;
    const x = cx + Math.cos(a) * r * 1.15;
    const y = cy + Math.sin(a * 1.2) * r * 0.42;
    heroCtx.fillStyle = i % 3 === 0 ? "rgba(94,229,173,.3)" : "rgba(76,215,255,.22)";
    heroCtx.beginPath();
    heroCtx.arc(x, y, 1.5 + (i % 4) * 0.5, 0, Math.PI * 2);
    heroCtx.fill();
  }
  for (let i = 0; i < 8; i++) {
    heroCtx.strokeStyle = i % 2 ? "rgba(94,229,173,.28)" : "rgba(76,215,255,.25)";
    heroCtx.lineWidth = 1;
    heroCtx.beginPath();
    heroCtx.ellipse(cx, cy, 130 + i * 34, 45 + i * 15, state.time * 0.15 + i * 0.28, 0, Math.PI * 2);
    heroCtx.stroke();
  }
  const grad = heroCtx.createRadialGradient(cx, cy, 10, cx, cy, 170);
  grad.addColorStop(0, "rgba(76,215,255,.85)");
  grad.addColorStop(0.45, "rgba(91,140,255,.35)");
  grad.addColorStop(1, "rgba(76,215,255,0)");
  heroCtx.fillStyle = grad;
  heroCtx.beginPath();
  heroCtx.arc(cx, cy, 170, 0, Math.PI * 2);
  heroCtx.fill();
  heroCtx.fillStyle = "#dff8ff";
  heroCtx.beginPath();
  heroCtx.arc(cx, cy, 34 + Math.sin(state.time * 2) * 3, 0, Math.PI * 2);
  heroCtx.fill();
  heroCtx.restore();
}

function drawScene() {
  resizeCanvas();
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = "#05070b";
  ctx.fillRect(0, 0, w, h);
  drawBackdrop(w, h);
  hitTargets = [];

  const nodes = getNodes();
  const projected = nodes.map((node) => ({ node, p: project(nodePosition(node)) })).sort((a, b) => a.p.depth - b.p.depth);

  if (state.layers) drawLayers(projected);
  drawEdges(projected);
  drawTrace(projected);
  projected.forEach(({ node, p }) => drawNode(node, p));
}

function drawBackdrop(w, h) {
  const gridY = h * 0.72;
  ctx.strokeStyle = "rgba(76,215,255,.08)";
  ctx.lineWidth = 1;
  for (let i = -20; i <= 20; i++) {
    ctx.beginPath();
    ctx.moveTo(w / 2 + i * 34 + state.panX, gridY - 160);
    ctx.lineTo(w / 2 + i * 62 + state.panX, h + 80);
    ctx.stroke();
  }
  for (let i = 0; i < 14; i++) {
    ctx.beginPath();
    ctx.moveTo(0, gridY + i * 26);
    ctx.lineTo(w, gridY + i * 42);
    ctx.stroke();
  }
}

function getNodes() {
  if (state.view === "csharp") return layoutCsharpNodes();
  return concepts;
}

function layoutCsharpNodes() {
  const root = c("cs-root", "C#", "C#", "csharp", 0, 1.4, 0, "The language used to create .NET applications.", "The DNA of the application.", "C# is a modern, type-safe programming language for .NET.", "Console.WriteLine(\"Hello\");", "The compiler turns C# into IL.", "Memorizing syntax without understanding types.", "Why is C# called type-safe?");
  const items = csharpConcepts.map((item, index) => {
    const angle = (index / csharpConcepts.length) * Math.PI * 2;
    const radius = 5.8 + (index % 2) * 1.2;
    return { ...item, x: Math.cos(angle) * radius, y: Math.sin(index * 0.75) * 1.2 - 1.1, z: Math.sin(angle) * radius };
  });
  return [root, ...items];
}

function nodePosition(node) {
  const layerOffset = state.exploded ? layerIndex(node.layer) * 0.46 - 1.3 : 0;
  return { x: node.x, y: node.y + layerOffset, z: node.z + (state.exploded ? Math.sign(node.z || 1) * 1.2 : 0) };
}

function project(pos) {
  const cosY = Math.cos(state.rotY);
  const sinY = Math.sin(state.rotY);
  const cosX = Math.cos(state.rotX);
  const sinX = Math.sin(state.rotX);
  const x1 = pos.x * cosY - pos.z * sinY;
  const z1 = pos.x * sinY + pos.z * cosY;
  const y1 = pos.y * cosX - z1 * sinX;
  const z2 = pos.y * sinX + z1 * cosX;
  const depthScale = 1 / (1 + (z2 + 10) * 0.035);
  return {
    x: canvas.clientWidth / 2 + state.panX + x1 * state.zoom * depthScale,
    y: canvas.clientHeight / 2 + state.panY - y1 * state.zoom * depthScale,
    depth: z2,
    scale: Math.max(0.48, depthScale)
  };
}

function drawLayers(projected) {
  const byLayer = new Map();
  projected.forEach(({ node, p }) => {
    if (!byLayer.has(node.layer)) byLayer.set(node.layer, []);
    byLayer.get(node.layer).push(p);
  });
  byLayer.forEach((points, layer) => {
    const xs = points.map((p) => p.x);
    const ys = points.map((p) => p.y);
    const left = Math.min(...xs) - 46;
    const right = Math.max(...xs) + 46;
    const top = Math.min(...ys) - 34;
    const bottom = Math.max(...ys) + 34;
    const category = concepts.find((item) => item.layer === layer)?.category || "csharp";
    ctx.strokeStyle = alpha(palette[category], 0.22);
    ctx.fillStyle = alpha(palette[category], 0.035);
    ctx.beginPath();
    roundRect(ctx, left, top, right - left, bottom - top, 14);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = alpha(palette[category], 0.72);
    ctx.font = "700 12px Segoe UI, sans-serif";
    ctx.fillText(layer, left + 12, top + 19);
  });
}

function drawEdges(projected) {
  const lookup = new Map(projected.map((item) => [item.node.id, item.p]));
  const activeEdges = state.view === "csharp"
    ? csharpConcepts.map((item) => ["cs-root", item.id])
    : edges;
  activeEdges.forEach(([a, b]) => {
    const pa = lookup.get(a);
    const pb = lookup.get(b);
    if (!pa || !pb) return;
    ctx.strokeStyle = alpha("#7fe8ff", state.isolated ? 0.05 : 0.18);
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(pa.x, pa.y);
    ctx.lineTo(pb.x, pb.y);
    ctx.stroke();
  });
}

function drawNode(node, p) {
  const selected = state.selected?.id === node.id;
  const hovered = state.hover?.id === node.id;
  const dim = state.isolated && !selected && !hovered;
  const radius = (node.category === "runtime" ? 14 : 12) * p.scale * (selected ? 1.28 : 1);
  const pulse = Math.sin(state.time * 3 + node.id.length) * 1.6;
  const color = palette[node.category] || palette.csharp;

  ctx.globalAlpha = dim ? 0.14 : 1;
  ctx.shadowColor = color;
  ctx.shadowBlur = selected || hovered ? 22 : 9;
  ctx.fillStyle = alpha(color, 0.22);
  ctx.beginPath();
  ctx.arc(p.x, p.y, radius + 9 + pulse, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;
  const grad = ctx.createRadialGradient(p.x - radius * 0.3, p.y - radius * 0.4, 2, p.x, p.y, radius);
  grad.addColorStop(0, "#ffffff");
  grad.addColorStop(0.18, color);
  grad.addColorStop(1, "#07111b");
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = selected || hovered ? "#ffffff" : alpha(color, 0.7);
  ctx.lineWidth = selected || hovered ? 2 : 1;
  ctx.stroke();

  ctx.font = `${selected ? 800 : 700} ${Math.max(11, 12 * p.scale)}px Segoe UI, sans-serif`;
  const textWidth = ctx.measureText(node.name).width + 16;
  const labelX = p.x - textWidth / 2;
  const labelY = p.y + radius + 9;
  ctx.fillStyle = "rgba(5,8,13,.72)";
  ctx.strokeStyle = alpha(color, 0.32);
  ctx.beginPath();
  roundRect(ctx, labelX, labelY, textWidth, 25, 7);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = dim ? alpha("#f4f8ff", 0.5) : "#f4f8ff";
  ctx.textAlign = "center";
  ctx.fillText(node.name, p.x, labelY + 17);
  ctx.textAlign = "left";
  ctx.globalAlpha = 1;

  hitTargets.push({ node, x: p.x, y: p.y, r: Math.max(22, radius + 14) });
}

function drawTrace(projected) {
  if (!state.trace.active) return;
  if (state.trace.playing) state.trace.progress += 0.012 * state.trace.speed;
  const max = requestPath.length - 1;
  if (state.trace.progress >= max) {
    state.trace.progress = max;
    state.trace.playing = false;
  }
  const lookup = new Map(projected.map((item) => [item.node.id, item.p]));
  const index = Math.min(Math.floor(state.trace.progress), max - 1);
  const t = state.trace.progress - index;
  const pa = lookup.get(requestPath[index]);
  const pb = lookup.get(requestPath[index + 1]);
  if (!pa || !pb) return;
  const x = pa.x + (pb.x - pa.x) * t;
  const y = pa.y + (pb.y - pa.y) * t;
  const stage = findConcept(requestPath[index + 1]);
  if (stage && state.selected?.id !== stage.id && Math.abs(t) < 0.04) {
    state.selected = stage;
    renderPanel(stage);
  }
  ctx.strokeStyle = "rgba(255,255,255,.22)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(pa.x, pa.y);
  ctx.lineTo(pb.x, pb.y);
  ctx.stroke();
  ctx.shadowColor = "#4cd7ff";
  ctx.shadowBlur = 24;
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(x, y, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;
}

function pointerDown(event) {
  state.dragging = true;
  state.dragMode = event.shiftKey || event.button === 1 ? "pan" : "rotate";
  state.lastX = event.clientX;
  state.lastY = event.clientY;
  canvas.setPointerCapture(event.pointerId);
}

function pointerMove(event) {
  const rect = canvas.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;
  if (state.dragging) {
    const dx = event.clientX - state.lastX;
    const dy = event.clientY - state.lastY;
    if (state.dragMode === "pan") {
      state.panX += dx;
      state.panY += dy;
    } else {
      state.rotY += dx * 0.008;
      state.rotX = clamp(state.rotX + dy * 0.006, -1.15, 1.15);
    }
    state.lastX = event.clientX;
    state.lastY = event.clientY;
    return;
  }
  const hit = hitAt(x, y);
  state.hover = hit?.node || null;
  if (state.hover) showHover(x, y, state.hover);
  else $("#hover-card").classList.add("is-hidden");
}

function pointerUp(event) {
  state.dragging = false;
  try {
    canvas.releasePointerCapture(event.pointerId);
  } catch {
    // Pointer capture may already be released by the browser.
  }
}

function pointerLeave() {
  state.dragging = false;
  state.hover = null;
  $("#hover-card").classList.add("is-hidden");
}

function zoomWheel(event) {
  event.preventDefault();
  state.zoom = clamp(state.zoom - event.deltaY * 0.035, 28, 90);
}

function clickCanvas(event) {
  if (Math.abs(event.clientX - state.lastX) > 3 || Math.abs(event.clientY - state.lastY) > 3) return;
  const rect = canvas.getBoundingClientRect();
  const hit = hitAt(event.clientX - rect.left, event.clientY - rect.top);
  if (hit) selectConcept(hit.node);
}

function hitAt(x, y) {
  return hitTargets
    .map((target) => ({ ...target, distance: Math.hypot(target.x - x, target.y - y) }))
    .filter((target) => target.distance <= target.r)
    .sort((a, b) => a.distance - b.distance)[0];
}

function showHover(x, y, node) {
  const card = $("#hover-card");
  card.innerHTML = `<b>${node.name}</b><span>${node.beginner}</span>`;
  card.style.left = `${x + 18}px`;
  card.style.top = `${y + 18}px`;
  card.classList.remove("is-hidden");
}

function selectConcept(item) {
  state.selected = item;
  state.isolated = true;
  state.panX = clamp(-item.x * state.zoom * 0.18, -160, 160);
  state.panY = clamp(item.y * state.zoom * 0.16, -140, 140);
  renderPanel(item);
}

function setView(view) {
  state.view = view;
  state.isolated = false;
  state.trace.active = false;
  $$(".nav-item").forEach((button) => button.classList.toggle("active", button.dataset.view === view));
  renderModePanel(view);
  const defaults = { ecosystem: "clr", csharp: "cs-variables", runtime: "clr", memory: "heap", aspnet: "middleware", efcore: "efcore", architecture: "di", path: "web-app", "ai-upgrade": "extensions-ai", project: "api" };
  const next = findConcept(defaults[view]);
  if (next) {
    state.selected = next;
    renderPanel(next);
  }
}

function renderPanel(item) {
  if (!item) return;
  $("#component-panel").innerHTML = `
    <article class="component">
      <h2>${item.name}</h2>
      <div class="meta-row">
        <span class="pill">${item.layer}</span>
        <span class="pill">${anatomyName(item.name)}</span>
      </div>
      <section class="info-block"><h3>What is it?</h3><p>${state.beginner ? item.beginner : item.technical}</p></section>
      <section class="info-block"><h3>Think of it as</h3><p>${item.analogy}</p></section>
      <section class="info-block"><h3>Why do I need it?</h3><p>${item.why}</p></section>
      <button class="tech-toggle" id="technical-toggle">Want the technical explanation?</button>
      <section class="info-block tech-content" id="technical-content"><h3>Technical</h3><p>${item.technical}</p></section>
      <section class="info-block"><h3>How do I use it?</h3><pre><code>${escapeHtml(item.code)}</code></pre></section>
      <section class="info-block"><h3>What happens inside?</h3><p>${item.inside}</p></section>
      <section class="info-block"><h3>Common mistake</h3><p>${item.mistake}</p></section>
      <section class="info-block"><h3>Interview</h3><p>${item.interview}</p></section>
      ${renderQuiz(item)}
    </article>
  `;
  $("#technical-toggle").addEventListener("click", () => $("#technical-content").classList.toggle("open"));
  $$(".quiz-option").forEach((button) => button.addEventListener("click", () => answerQuiz(button, item)));
}

function renderQuiz(item) {
  const options = item.id === "gc"
    ? ["Database", "CLR", "Controller", "Browser"]
    : ["It connects to a related part of the .NET model", "It replaces every other layer", "It only exists in the browser", "It is never used in APIs"];
  return `
    <section class="info-block quiz">
      <h3>Quiz</h3>
      <p>${item.id === "gc" ? "Where does the Garbage Collector operate?" : `What is true about ${item.name}?`}</p>
      ${options.map((option, index) => `<button class="quiz-option" data-correct="${item.id === "gc" ? option === "CLR" : index === 0}">${option}</button>`).join("")}
      <p id="quiz-feedback"></p>
    </section>
  `;
}

function answerQuiz(button, item) {
  const correct = button.dataset.correct === "true";
  $$(".quiz-option").forEach((option) => option.classList.remove("correct", "wrong"));
  button.classList.add(correct ? "correct" : "wrong");
  $("#quiz-feedback").textContent = correct
    ? `${item.name} belongs in ${item.layer}, and the model highlights how it connects.`
    : `Close, but ${item.name} belongs with ${item.layer}.`;
  if (item.id === "gc") state.selected = findConcept("clr");
}

function renderModePanel(view) {
  $("#scene-title").textContent = titleForView(view);
  $("#scene-subtitle").textContent = subtitleForView(view);
  const panel = $("#mode-panel");
  if (view === "ecosystem") {
    panel.innerHTML = "";
    return;
  }
  if (view === "csharp") panel.innerHTML = renderCsharpPanel();
  if (view === "runtime") panel.innerHTML = renderFlowPanel("What happens after Run?", ["C# Source Code", "Compiler", "IL", "Assembly", "CLR", "JIT", "Machine Code", "CPU"]);
  if (view === "memory") panel.innerHTML = renderMemoryPanel();
  if (view === "aspnet") panel.innerHTML = renderFlowPanel("ASP.NET Core Pipeline", ["HTTP Request", "Kestrel", "Middleware Pipeline", "Routing", "Controller", "Model Binding", "Validation", "Service", "Database"]);
  if (view === "efcore") panel.innerHTML = renderEfPanel();
  if (view === "architecture") panel.innerHTML = renderArchitecturePanel();
  if (view === "path") panel.innerHTML = renderLearningPath();
  if (view === "ai-upgrade") panel.innerHTML = renderAiUpgradePanel();
  if (view === "project") panel.innerHTML = renderProjectPanel();
  bindModePanel();
}

function renderCsharpPanel() {
  return `
    <h2>C# Anatomy</h2>
    <div class="grid-list">
      ${csharpConcepts.map((item) => `<button class="concept-action" data-concept="${item.id}"><b>${item.name}</b><span>${item.beginner}</span></button>`).join("")}
    </div>
  `;
}

function renderFlowPanel(title, stages) {
  return `<h2>${title}</h2><div class="flow">${stages.map((stage, index) => `<button class="flow-node" data-label="${stage}">${index + 1}. ${stage}</button>`).join("")}</div>`;
}

function renderMemoryPanel() {
  return `
    <h2>Memory Anatomy</h2>
    <div class="memory-lab">
      <div class="memory-zone"><b>Stack</b><pre><code>var user = new User();</code></pre><div id="stack-ref" class="memory-object">user -> Heap Object A</div></div>
      <div class="memory-zone"><b>Managed Heap</b><div id="heap-object" class="memory-object">Object A: User { Name = "Ada" }</div></div>
    </div>
    <div class="meta-row">
      <button class="challenge-btn" data-memory="create">Create</button>
      <button class="challenge-btn" data-memory="remove">Remove Reference</button>
      <button class="challenge-btn" data-memory="gc">Run GC</button>
    </div>
  `;
}

function renderEfPanel() {
  return `
    <h2>EF Core Translation</h2>
    <div class="flow">${["C# Object", "DbContext", "EF Core", "LINQ", "SQL", "Database"].map((stage) => `<button class="flow-node" data-label="${stage}">${stage}</button>`).join("")}</div>
    <section class="info-block"><h3>LINQ</h3><pre><code>users.Where(x => x.IsActive)</code></pre></section>
    <section class="info-block"><h3>Conceptual SQL</h3><pre><code>SELECT *
FROM Users
WHERE IsActive = 1</code></pre></section>
  `;
}

function renderArchitecturePanel() {
  return `
    <h2>Architecture Builder</h2>
    <div class="grid-list">
      ${["Simple API", "Layered Architecture", "Clean Architecture", "CQRS", "Microservices"].map((name) => `<button class="concept-action" data-architecture="${name}"><b>${name}</b><span>${architectureCopy(name)}</span></button>`).join("")}
    </div>
  `;
}

function renderLearningPath() {
  const levels = ["What is .NET?", "Learn C#", "Understand the Runtime", "Build an API", "Understand Databases", "Learn EF Core", "Authentication", "Architecture", "Microservices", "Deployment"];
  return `<h2>Start Here</h2><div class="flow">${levels.map((level, index) => `<button class="flow-node" data-label="${level}">${index + 1}. ${level}</button>`).join("")}</div>`;
}

function renderAiUpgradePanel() {
  const skills = [
    ["Modernize API", "Move from controller-only thinking to service boundaries, async flows, telemetry, and cloud-ready configuration.", "api"],
    ["Unified AI Client", "Use Microsoft.Extensions.AI so chat and embeddings can sit behind clean .NET abstractions.", "extensions-ai"],
    ["Semantic Kernel", "Orchestrate prompts, plugins, function calls, and controlled agent workflows.", "semantic-kernel"],
    ["RAG Systems", "Connect app data to model answers through ingestion, chunking, embeddings, retrieval, and citations.", "rag"],
    ["Vector Search", "Store and query embeddings for semantic search over documentation, tickets, products, and policies.", "vector-db"],
    ["Agent Tools", "Expose selected C# methods as safe tools with authentication, authorization, validation, and audit logs.", "ai-agents"],
    ["Production AI", "Measure latency, token cost, retrieval quality, prompt failures, tool calls, and user feedback.", "ai-observability"],
    ["Deploy with Confidence", "Package AI-enabled services with configuration, secrets, monitoring, queues, cloud resources, and CI/CD.", "azure"]
  ];
  return `
    <h2>Experienced Developer: AI Upgrade</h2>
    <div class="info-block">
      <h3>Goal</h3>
      <p>Upgrade from traditional .NET application development to production AI integration: model access, RAG, agents, tools, observability, security, and deployment.</p>
    </div>
    <div class="grid-list">
      ${skills.map(([name, copy, id]) => `
        <button class="concept-action" data-concept="${id}">
          <b>${name}</b>
          <span>${copy}</span>
        </button>
      `).join("")}
    </div>
    <section class="info-block">
      <h3>Reference Architecture</h3>
      <pre><code>ASP.NET Core API
  -> Application Service
  -> Microsoft.Extensions.AI IChatClient
  -> Semantic Kernel Agent + Plugins
  -> Retrieval Service
  -> Embeddings + Vector Database
  -> Azure OpenAI / AI Provider
  -> Monitoring + Evaluation</code></pre>
    </section>
  `;
}

function renderProjectPanel() {
  return `<h2>Build a Real .NET App</h2><div class="flow">${["User", "Login", "JWT", "Controller", "Service", "EF Core", "SQL Server", "Redis Cache", "Response"].map((stage) => `<button class="flow-node" data-label="${stage}">${stage}</button>`).join("")}</div>`;
}

function bindModePanel() {
  $$(".concept-action[data-concept]").forEach((button) => button.addEventListener("click", () => selectConcept(findConcept(button.dataset.concept))));
  $$(".flow-node").forEach((button) => {
    button.addEventListener("click", () => {
      button.parentElement.querySelectorAll(".flow-node").forEach((node) => node.classList.remove("active"));
      button.classList.add("active");
      const label = button.dataset.label.toLowerCase();
      const found = allConcepts.find((item) => item.name.toLowerCase().includes(label) || label.includes(item.name.toLowerCase()));
      if (found) selectConcept(found);
    });
  });
  $$(".challenge-btn[data-memory]").forEach((button) => button.addEventListener("click", () => updateMemory(button.dataset.memory)));
  $$(".concept-action[data-architecture]").forEach((button) => {
    button.addEventListener("click", () => {
      $("#scene-subtitle").textContent = `${button.dataset.architecture}: ${architectureCopy(button.dataset.architecture)}`;
      selectConcept(findConcept(button.dataset.architecture === "Microservices" ? "queues" : "services"));
    });
  });
}

function updateMemory(action) {
  const stack = $("#stack-ref");
  const heap = $("#heap-object");
  if (action === "create") {
    stack.textContent = "user -> Heap Object A";
    heap.textContent = "Object A: User { Name = \"Ada\" }";
    heap.classList.remove("unreachable", "is-hidden");
    stack.classList.remove("is-hidden");
  }
  if (action === "remove") {
    stack.textContent = "user = null";
    heap.textContent = "Object A: unreachable, eligible for GC";
    heap.classList.add("unreachable");
  }
  if (action === "gc") {
    heap.textContent = "Memory reclaimed";
    heap.classList.add("is-hidden");
  }
}

function renderSearch() {
  const query = $("#search-input").value.trim().toLowerCase();
  const box = $("#search-results");
  if (!query) {
    box.classList.remove("show");
    box.innerHTML = "";
    return;
  }
  const results = allConcepts
    .filter((item) => [item.name, item.layer, item.beginner, item.technical].join(" ").toLowerCase().includes(query))
    .slice(0, 9);
  box.innerHTML = results.map((item) => `<button class="search-result" data-concept="${item.id}"><b>${item.name}</b><span>${item.layer}: ${item.beginner}</span></button>`).join("");
  box.classList.toggle("show", results.length > 0);
  $$(".search-result").forEach((button) => {
    button.addEventListener("click", () => {
      const item = findConcept(button.dataset.concept);
      if (item.category === "csharp") setView("csharp");
      selectConcept(item);
      $("#search-input").value = "";
      box.classList.remove("show");
    });
  });
}

function resetView() {
  state.rotX = -0.28;
  state.rotY = 0.32;
  state.zoom = 52;
  state.panX = 0;
  state.panY = 0;
  state.isolated = false;
  state.exploded = false;
  state.trace.active = false;
  state.trace.playing = false;
}

function startTrace() {
  state.view = "ecosystem";
  state.trace = { active: true, playing: true, progress: 0, speed: Number($("#trace-speed").value) };
  state.isolated = false;
  $("#scene-title").textContent = "Trace a Request";
  $("#scene-subtitle").textContent = "Follow a request from browser to database and back as each component lights up.";
}

function replayTrace() {
  state.trace.active = true;
  state.trace.playing = true;
  state.trace.progress = 0;
}

function findConcept(id) {
  return allConcepts.find((item) => item.id === id);
}

function layerIndex(layer) {
  return [...new Set(concepts.map((item) => item.layer))].indexOf(layer);
}

function titleForView(view) {
  return {
    ecosystem: "Complete .NET Application",
    csharp: "C# Concept Tree",
    runtime: "Runtime Anatomy",
    memory: "Memory Anatomy",
    aspnet: "ASP.NET Core Anatomy",
    efcore: "Entity Framework Core",
    architecture: "Architecture Builder",
    path: "Freshers Learning Journey",
    "ai-upgrade": "AI Integration Upgrade",
    project: "E-Commerce API Walkthrough"
  }[view];
}

function subtitleForView(view) {
  return {
    ecosystem: "Connected layers from application entry points to deployment.",
    csharp: "Zoom into the language concepts that form the application DNA.",
    runtime: "See source code become IL, native code, and CPU work.",
    memory: "Create an object, remove the reference, and reclaim heap memory.",
    aspnet: "Follow the request through server, middleware, routing, and application code.",
    efcore: "Watch C# object queries become database instructions.",
    architecture: "Compare structures for simple APIs, layered systems, CQRS, and services.",
    path: "A 10-level map from zero .NET knowledge to deployment.",
    project: "Connect authentication, controllers, services, EF Core, SQL Server, and Redis.",
    "ai-upgrade": "A skill path for experienced .NET developers adding AI, RAG, agents, and production guardrails."
  }[view];
}

function anatomyName(name) {
  return {
    "C#": "DNA",
    CLR: "Brain",
    "Garbage Collector": "Cleanup system",
    "Dependency Injection": "Supply system",
    Middleware: "Checkpoint gates",
    "SQL Server": "Memory/storage",
    Authentication: "Identity system",
    Authorization: "Access control"
  }[name] || "Connected organ";
}

function whyNeedIt(name) {
  const lower = name.toLowerCase();
  if (lower.includes("authentication")) return "Without it, the app cannot safely know who is making a request.";
  if (lower.includes("authorization")) return "Without it, authenticated users could do things they should not be allowed to do.";
  if (lower.includes("garbage")) return "It lets most .NET code avoid manual memory cleanup while still reclaiming unused objects.";
  if (lower.includes("dependency")) return "It keeps components replaceable, testable, and easier to wire together.";
  if (lower.includes("ai") || lower.includes("semantic") || lower.includes("rag") || lower.includes("embedding") || lower.includes("vector") || lower.includes("agent")) return "It helps experienced .NET developers add model-powered features without losing architecture, security, observability, or maintainability.";
  if (lower.includes("ef") || lower.includes("dbcontext")) return "It lets application code work with data without hand-writing every database operation.";
  if (lower.includes("middleware")) return "It gives every request a predictable path for logging, security, routing, and cross-cutting behavior.";
  return "It gives the .NET application a focused responsibility that connects to the rest of the system.";
}

function architectureCopy(name) {
  return {
    "Simple API": "Endpoints call services and return data with minimal ceremony.",
    "Layered Architecture": "Presentation, business logic, and data access are separated.",
    "Clean Architecture": "The domain sits in the center and infrastructure depends inward.",
    CQRS: "Commands change state while queries read state through separate paths.",
    Microservices: "Independent services communicate through APIs and messages."
  }[name];
}

function csharpBeginner(name) {
  return {
    Variables: "Named boxes that hold values while code runs.",
    Types: "Rules that tell C# what kind of value something is.",
    Classes: "Blueprints for creating objects.",
    Objects: "Created instances that hold data and behavior.",
    Interfaces: "Contracts that describe what something can do.",
    Inheritance: "A way for one type to reuse and specialize another type.",
    Polymorphism: "Different objects responding to the same call in their own way.",
    Encapsulation: "Keeping data and behavior together with controlled access.",
    Abstraction: "Showing the useful idea while hiding details.",
    Structs: "Small value-focused types.",
    Records: "Types designed for data and value-like equality.",
    Enums: "Named choices for a fixed set of values.",
    Generics: "Reusable code that works with different types safely.",
    Collections: "Containers for groups of values.",
    LINQ: "Readable C# queries over data.",
    Delegates: "Variables that can point to methods.",
    Events: "Notifications that something happened.",
    Exceptions: "Signals that code hit a problem it cannot handle normally.",
    "async / await": "A way to wait for work without blocking the current thread.",
    Memory: "Where values, references, and objects live while code runs."
  }[name] || "A C# building block.";
}

function csharpAnalogy(name) {
  return {
    Variables: "Labeled jars on a workbench.",
    Types: "The shape printed on each jar.",
    Classes: "A recipe for making a thing.",
    Objects: "The actual thing made from the recipe.",
    Interfaces: "A promise written on a label.",
    Inheritance: "A base model with specialized versions.",
    Polymorphism: "One remote button controlling different devices.",
    Encapsulation: "A machine with buttons instead of exposed wires.",
    Abstraction: "A steering wheel hiding engine mechanics.",
    Structs: "A compact value card.",
    Records: "A data passport with identity by contents.",
    Enums: "A small menu of legal choices.",
    Generics: "A reusable container that knows what it contains.",
    Collections: "Shelves, queues, and lists.",
    LINQ: "A search filter written in C#.",
    Delegates: "A callback phone number.",
    Events: "A doorbell signal.",
    Exceptions: "An emergency flare from code.",
    "async / await": "Ordering food and doing other work while it cooks.",
    Memory: "A desk stack plus a storage room."
  }[name] || "A familiar mental model.";
}

function csharpCode(name) {
  return {
    Variables: "int count = 3;",
    Types: "string name = \"Ada\";",
    Classes: "public class User { public string Name { get; set; } }",
    Objects: "var user = new User();",
    Interfaces: "public interface IClock { DateTime Now { get; } }",
    Inheritance: "public class AdminUser : User { }",
    Polymorphism: "IShape shape = new Circle();\nshape.Draw();",
    Encapsulation: "public decimal Balance { get; private set; }",
    Abstraction: "public abstract class PaymentMethod { }",
    Structs: "public struct Point { public int X; public int Y; }",
    Records: "public record UserDto(string Name);",
    Enums: "enum OrderStatus { Draft, Paid, Shipped }",
    Generics: "List<string> names = new();",
    Collections: "var ids = new HashSet<int>();",
    LINQ: "users.Where(u => u.IsActive).ToList();",
    Delegates: "Func<int, int> square = x => x * x;",
    Events: "public event EventHandler Saved;",
    Exceptions: "throw new InvalidOperationException();",
    "async / await": "var user = await repository.GetAsync(id);",
    Memory: "var user = new User();"
  }[name] || "Console.WriteLine(\"C#\");";
}

function csharpInside(name) {
  if (name === "async / await") return "The compiler builds a state machine so the method can resume when awaited work completes.";
  if (name === "LINQ") return "LINQ chains operators; with IQueryable, providers can translate expression trees.";
  if (name === "Objects" || name === "Memory") return "A reference is stored in a variable while the object usually lives on the managed heap.";
  if (name === "Generics") return "The compiler preserves type information so reusable code remains type-safe.";
  return `${name} is checked by the compiler and represented in IL before the CLR executes it.`;
}

function csharpMistake(name) {
  if (name === "async / await") return "Blocking async work with .Result or .Wait().";
  if (name === "LINQ") return "Forgetting that some queries run only when enumerated.";
  if (name === "Interfaces") return "Creating abstractions that do not simplify testing or substitution.";
  return `Using ${name} by memorizing syntax without understanding the responsibility.`;
}

function alpha(hex, opacity) {
  const value = hex.replace("#", "");
  const r = parseInt(value.slice(0, 2), 16);
  const g = parseInt(value.slice(2, 4), 16);
  const b = parseInt(value.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${opacity})`;
}

function roundRect(context, x, y, width, height, radius) {
  const r = Math.min(radius, width / 2, height / 2);
  context.moveTo(x + r, y);
  context.arcTo(x + width, y, x + width, y + height, r);
  context.arcTo(x + width, y + height, x, y + height, r);
  context.arcTo(x, y + height, x, y, r);
  context.arcTo(x, y, x + width, y, r);
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
