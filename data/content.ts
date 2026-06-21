// I keep all the copy and the data I pulled from the thesis in this one file.
// Source: "Rancang Bangun Sistem Pembelajaran SEKAPAI", Muhammad Ayyas, UPI 2025.

export const meta = {
  title: "SEKAPAI",
  subtitle: "Scaffolding with AI",
  tagline:
    "An AI tutor that refuses to give you the answer — and teaches you more because of it.",
  author: "Muhammad Ayyas",
  institution: "Pendidikan Sistem dan Teknologi Informasi · UPI Kampus Purwakarta",
  year: "2025",
  advisor: "Rizki Hikmawan, S.Pd., M.Pd.",
};

export const sections = [
  { id: "hook", label: "Opening" },
  { id: "trap", label: "The Trap" },
  { id: "evidence", label: "The Evidence" },
  { id: "zpd", label: "The Old Idea" },
  { id: "bridge", label: "The Bridge" },
  { id: "birth", label: "SEKAPAI" },
  { id: "architecture", label: "The Machine" },
  { id: "modules", label: "Three Tutors" },
  { id: "sauce", label: "The Method" },
  { id: "build", label: "The Build" },
  { id: "verdict", label: "The Verdict" },
];

// S2 — cognitive steps that over-reliance skips
export const thinkingSteps = [
  "Trial & error",
  "Analyze the mistake",
  "Build understanding",
  "Reach the solution",
];

// S4 — ZPD zones
export const zpdZones = [
  {
    key: "independent",
    title: "Can do alone",
    desc: "Tasks the learner already masters. No help needed.",
  },
  {
    key: "zpd",
    title: "Zone of Proximal Development",
    desc: "Just out of reach — achievable only with guided support. Scaffolding lives here.",
  },
  {
    key: "beyond",
    title: "Cannot do yet",
    desc: "Too far ahead. Even with help, not reachable today.",
  },
];

export const scaffoldTypes = [
  {
    key: "conceptual",
    title: "Conceptual",
    q: "Understanding the 'why'",
    desc: "Deepens grasp of core principles, ideas and the relationships between them.",
  },
  {
    key: "procedural",
    title: "Procedural",
    q: "Understanding the 'how'",
    desc: "Helps with the technical steps — what to do, in what order, with which tools.",
  },
];

// S5 — ITS classic model -> LLM swap
export const itsLayers = [
  { key: "domain", title: "Domain Model", desc: "What is being taught — facts, concepts, procedures." },
  { key: "student", title: "Student Model", desc: "Tracks the learner's understanding, progress and misconceptions." },
  { key: "tutoring", title: "Tutoring Model", desc: "The pedagogical brain — decides when to hint, give feedback, or push." },
];

// S6 — research questions
export const researchQuestions = [
  "How does the design of the SEKAPAI system turn out?",
  "How does the prototype perform under functional testing?",
];

export const modulesPreview = [
  { tag: "SA", name: "Solution Assessment", blurb: "Critiques your logic before you write a line of code." },
  { tag: "CA", name: "Code Assessment", blurb: "Reads your code for bugs, logic errors and cleaner paths." },
  { tag: "FI", name: "Free Interaction", blurb: "An open conversation to deepen any concept." },
];

// S7 — architecture nodes + tech stack
export const archNodes = [
  { key: "client", title: "Client / UI", desc: "Browser. Login, modules, history — everything the learner sees.", tech: "Next.js · React" },
  { key: "backend", title: "Backend", desc: "The brain. Auth, business logic, prompt engineering per module.", tech: "Next.js API Routes · Node.js" },
  { key: "openai", title: "OpenAI API", desc: "The generative engine. Receives engineered prompts, returns scaffolding.", tech: "GPT" },
  { key: "db", title: "Database", desc: "Persists accounts and full interaction history.", tech: "PostgreSQL · NeonDB" },
];

export const techStack = [
  "Next.js (full-stack)", "React", "Node.js", "Auth.js", "PostgreSQL", "NeonDB", "OpenAI API", "Postman", "Vercel", "AWS",
];

// S8 — the actual black-box test dialogues from the thesis
export const moduleTests = {
  SA: {
    name: "Solution Assessment",
    role: "Conceptual scaffolding — critiques your reasoning, never hands over the answer.",
    cases: [
      {
        id: "SA-01",
        user: "I'll make a form with an email and password input. If correct, go straight to the dashboard.",
        ai: "Your login flow is a good start. But for security, it's very important not to store passwords directly. Better to 'hash' the password first before saving it to the database. Want to dig into what hashing is?",
      },
      {
        id: "SA-02",
        user: "I'll fetch all product data from the database, then filter it one by one inside the app by selected category.",
        ai: "Your approach can work. But fetching everything at once gets slow when there are many products. Have you considered only pulling the already-filtered data from the database? Let's break down the benefits.",
      },
      {
        id: "SA-04",
        user: "I'll make a button — when clicked, the product goes into the cart.",
        ai: "Good, that's the main step. Next: how will you store the products already in the cart? Just temporarily in the browser, or permanently on the user's account? That choice changes how we build the feature.",
      },
    ],
  },
  CA: {
    name: "Code Assessment",
    role: "Reads code for syntax errors, logic errors and cleaner alternatives — with the why.",
    cases: [
      {
        id: "CA-01",
        user: "function greet(name) {\n  return 'Hi ' + name;\n// missing closing brace",
        ai: "Looks like a syntax error. You're missing one closing brace } at the end of the function. Here's the fixed code. The closing brace matters — it marks the end of the function block.",
      },
      {
        id: "CA-04",
        user: "let total = \"100\" + \"50\";",
        ai: "Careful — this produces '10050', not 150. You're adding two strings. To do real math, convert them to numbers first with parseInt() or Number(). Example: let total = parseInt(\"100\") + parseInt(\"50\");",
      },
      {
        id: "CA-02",
        user: "for (let i = 0; i < arr.length; i++) {\n  out.push(arr[i] * 2);\n}",
        ai: "Your code works fine for iterating. As an alternative, .map() is more modern and often more readable. Like this: arr.map(x => x * 2). Same output, cleaner intent.",
      },
    ],
  },
  FI: {
    name: "Free Interaction",
    role: "Open Q&A to deepen broader concepts — explained simply.",
    cases: [
      {
        id: "FI-01",
        user: "What's the difference between let, const and var in JavaScript?",
        ai: "var has function scope; let and const have block scope. const can't be reassigned after initialization. Here are some examples to make it concrete...",
      },
      {
        id: "FI-03",
        user: "I keep getting a 'CORS' error connecting frontend and backend. What is it really?",
        ai: "CORS (Cross-Origin Resource Sharing) is like a browser security rule. Imagine your server only lets in 'guests' from the same address... To fix it, you tell the server to allow requests from your frontend's address — usually via the Access-Control-Allow-Origin header.",
      },
      {
        id: "FI-04",
        user: "What's the fundamental difference between a REST API and GraphQL?",
        ai: "The main difference is how you request data. With REST you usually have many endpoints (/users, /products). With GraphQL you have a single endpoint and ask for exactly the fields you need — so less over-fetching, more efficient.",
      },
    ],
  },
};

// S9 — the prompt-engineering contrast
export const promptContrast = {
  rawInput: "I'll make a form with email and password. If correct, go to the dashboard.",
  answerMachine:
    "Here's the full login code: create a form, POST to /api/login, compare the password, set a session cookie, redirect to /dashboard. [full snippet]",
  guided: {
    label: "SEKAPAI prompt wrapper",
    steps: [
      "Appreciate what's already right",
      "Identify the missing weakness (e.g. password hashing)",
      "Ask a guiding question instead of answering",
    ],
  },
};

// S10 — process
export const fourD = [
  { key: "define", title: "Define", desc: "Map the problem: over-reliance on AI, the need for guided support. Specify requirements." },
  { key: "design", title: "Design", desc: "Blueprint: architecture, use-case & sequence diagrams, wireframes, the chat interface." },
  { key: "develop", title: "Develop", desc: "Build it. Three Agile iterations: foundation → AI integration → SA/CA prompt logic." },
  { key: "test", title: "Test", desc: "Black-box testing of every module against interaction scenarios." },
];

export const agileIterations = [
  { n: "01", title: "Foundation", desc: "Auth (register/login) + base UI layout." },
  { n: "02", title: "AI Integration", desc: "OpenAI API wired up; Free Interaction module proves the pipe." },
  { n: "03", title: "Scaffolding Logic", desc: "Prompt engineering + feedback logic for SA and CA modules." },
];

// S11 — results, swot, contributions
export const testSummary = [
  { tag: "SA", total: 4, label: "Solution Assessment" },
  { tag: "CA", total: 4, label: "Code Assessment" },
  { tag: "FI", total: 4, label: "Free Interaction" },
];

export const swot = {
  Strengths: [
    "Reliable core: auth + all three modules functional.",
    "Genuine conceptual scaffolding, not just answers.",
    "Accurate technical feedback — caught real syntax & logic errors.",
  ],
  Weaknesses: [
    "Limited at complex logical reasoning (pattern > semantics).",
    "Error handling still generic, especially on API failure.",
  ],
  Opportunities: [
    "Integrate into programming curricula as a guided study tool.",
    "Learning-analytics dashboards for teachers.",
  ],
  Threats: [
    "Students may still treat it as an answer machine.",
    "Heavy dependence on a single API provider (OpenAI).",
  ],
};

export const contributions = [
  "Bridges pedagogical scaffolding theory with generative AI in one structured system.",
  "A reference architecture & UI for LLM-powered Intelligent Tutoring Systems.",
  "Demonstrates prompt design — not raw AI power — as the key to sustainable learning tools.",
];

export const futureDirections = [
  "Controlled experiments & longitudinal studies (pre/post-test).",
  "Replicate across math, physics, language learning.",
  "Integrate metacognitive & problem-based learning strategies.",
  "Multimodal input + mobile / offline access.",
  "Learning-analytics dashboards for educators.",
  "Adaptive question banks from interaction data.",
];
