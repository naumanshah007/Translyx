/**
 * Privexa — a Translyx platform.
 *
 * Single source of truth for Privexa product copy, module status and media.
 * Status values are deliberately conservative: change a status here only when
 * the underlying capability has genuinely reached that stage.
 */

export type CapabilityStatus = "available" | "pilot" | "technical" | "controlled" | "validation" | "research";

export const statusMeta: Record<CapabilityStatus, { label: string; description: string }> = {
  available: { label: "Available", description: "Built and ready for organisations to use, under a commercial agreement." },
  pilot: { label: "Pilot", description: "In use with selected organisations, with our supervision." },
  technical: { label: "Technical pilot", description: "Built and working with made-up data only. Not ready for real customer information." },
  controlled: { label: "Available on request", description: "Built and working. Access is granted one organisation at a time." },
  validation: { label: "Under validation", description: "Built, and now going through extended testing." },
  research: { label: "Research", description: "Early work. Not offered for everyday use." },
};

export const privexaTagline = "The Control Boundary for the AI Era";
export const privexaLine = "Minimum disclosure. Maximum AI utility.";
export const privexaHeroCopy =
  "Use powerful AI without exposing more sensitive information than the task requires.";

/** The current Privexa application (a Translyx-hosted product environment). Set to null to hide. */
export const privexaLoginUrl: string | null = "https://privexa.translyx.co.nz";

export const principles = [
  {
    title: "Minimum disclosure",
    body: "Information the downstream AI task does not genuinely require does not leave the boundary.",
  },
  {
    title: "Semantic utility",
    body: "Roles, relationships and context are preserved, so the AI stays genuinely useful.",
  },
  {
    title: "Organisation control",
    body: "Your organisation defines privacy and disclosure policy — not the AI provider.",
  },
];

export const howItWorks = [
  { step: "01", title: "Understand", body: "Identify sensitive and policy-defined information." },
  { step: "02", title: "Protect", body: "Transform what the policy requires." },
  { step: "03", title: "Authorise", body: "Route only the protected representation to an approved model or workflow." },
  { step: "04", title: "Reconstruct", body: "Restore authorised context inside the controlled boundary." },
  { step: "05", title: "Prove", body: "Record the privacy state, model and workflow evidence." },
];

export type ModalityKey = "text" | "documents" | "knowledge" | "images" | "large-images" | "wsi" | "audio";

export const modalities: {
  key: ModalityKey;
  title: string;
  body: string;
  status: CapabilityStatus;
}[] = [
  { key: "text", title: "Text", body: "Protected AI conversations with controlled reconstruction.", status: "controlled" },
  { key: "documents", title: "Documents", body: "Reports, PDFs, office documents and structured text.", status: "controlled" },
  { key: "knowledge", title: "Knowledge", body: "Protected retrieval and organisation knowledge workflows.", status: "controlled" },
  { key: "images", title: "Images", body: "Privacy detection, review and protected derivatives.", status: "controlled" },
  { key: "large-images", title: "Large images", body: "Durable tiled processing for very large raster images.", status: "controlled" },
  { key: "wsi", title: "Whole-slide pathology", body: "Privacy controls for gigapixel pathology slides.", status: "validation" },
  { key: "audio", title: "Audio", body: "Private, local transcription and protected downstream AI.", status: "pilot" },
];

export const modules: {
  id: string;
  name: string;
  summary: string;
  includes: string[];
  status: CapabilityStatus;
  href?: string;
}[] = [
  {
    id: "secure-ai",
    name: "Privexa Secure AI",
    summary: "Chat with approved AI models while private details stay protected.",
    includes: ["Secure Chat", "AI gateway", "Approved-model routing"],
    status: "controlled",
  },
  {
    id: "documents",
    name: "Privexa Documents & Knowledge",
    summary: "Ask questions of your files and knowledge without exposing who is in them.",
    includes: ["File Chat", "Document Intelligence", "Knowledge base / protected RAG"],
    status: "controlled",
  },
  {
    id: "image-privacy",
    name: "Privexa Image Privacy",
    summary: "Find, check and cover written details in a picture, such as names and ID numbers.",
    includes: ["Privacy detection", "Reviewer regions", "Protected derivatives"],
    status: "controlled",
  },
  {
    id: "large-images",
    name: "Privexa Large Image Processing",
    summary: "The same protection for very large images, handled in tiles.",
    includes: ["Tiled processing", "Reviewer regions", "Protected derivatives"],
    status: "controlled",
  },
  {
    id: "wsi",
    name: "Privexa WSI",
    summary: "Covers the label, previews and hidden details of pathology slides.",
    includes: ["Label, macro & thumbnail", "Identifying metadata", "Interactive slide review"],
    status: "validation",
    href: "/privexa/wsi",
  },
  {
    id: "cloud-shield",
    name: "Privexa Cloud Shield",
    summary: "Swaps private fields for stand-ins before data goes to a cloud platform.",
    includes: ["Column-by-column rules", "Cloud connectors", "Controlled restore"],
    status: "validation",
  },
  {
    id: "scribe",
    name: "Privexa Scribe",
    summary: "Turns speech into text locally, then protects it before any AI sees it.",
    includes: ["Local transcription", "Protected summarisation", "Human review"],
    status: "pilot",
  },
  {
    id: "governance",
    name: "Privexa Governance",
    summary: "Your rules, your approved models, and a record of every request.",
    includes: ["Audit trail", "Policy & provider controls", "Evaluation / benchmarks"],
    status: "controlled",
  },
  {
    id: "api",
    name: "Privexa API / Gateway",
    summary: "Put the same protection inside your own software.",
    includes: ["Protected programmatic AI", "Gateway access", "Integration support"],
    status: "controlled",
    href: "/privexa/platform",
  },
  {
    id: "microsoft-365",
    name: "Privexa Shield for Microsoft 365",
    summary: "Checks a draft privately before its masked version goes to an agent in Copilot or Teams.",
    includes: ["Private draft check", "Copilot and Teams agent", "Azure OpenAI delivery"],
    status: "technical",
    href: "/privexa/microsoft-365",
  },
];

/**
 * Privexa as separate products. Each has its own address and its own sign-in.
 * Checked against the privexa-chat, privexa-images, privexa-cloud and
 * privexa-scribe repositories and their live addresses on 2 January 2027.
 * Add a signIn address only when the site is really up: privexa-cloud and
 * privexa-scribe both returned "not found" on that date.
 */
export const separateProducts: {
  id: string;
  name: string;
  icon: "chat" | "image" | "cloud" | "audio";
  body: string;
  points: string[];
  status: CapabilityStatus;
  signIn?: string;
}[] = [
  {
    id: "chat",
    name: "Privexa Chat",
    icon: "chat",
    body: "Use approved AI models for everyday work, with private details kept in.",
    points: ["Chat with a protected copy of your message", "Ask questions of your documents", "Search your own knowledge base"],
    status: "controlled",
    signIn: "https://privexa-chat.translyx.co.nz/login/",
  },
  {
    id: "images",
    name: "Privexa Images",
    icon: "image",
    body: "Cover written details, such as names and ID numbers, in scans and images.",
    points: ["Compare the original and the covered copy side by side", "Anything uncertain waits for a reviewer to approve it", "Export the images that are ready in batches"],
    status: "controlled",
    signIn: "https://privexa-images.translyx.co.nz/login/",
  },
  {
    id: "cloud-shield",
    name: "Privexa Cloud Shield",
    icon: "cloud",
    body: "Swap private fields for stand-ins before business data goes to a cloud platform.",
    points: ["Choose, column by column, what to keep, replace or leave out", "Built to connect to AWS, Azure, Google Cloud, Snowflake and Oracle", "Only authorised people can restore the real values"],
    status: "validation",
  },
  {
    id: "scribe",
    name: "Privexa Scribe",
    icon: "audio",
    body: "Record a conversation with consent, and get a draft note to check.",
    points: ["Speech becomes text inside Privexa, not in an outside service", "Private details are protected before AI drafts the note", "A person reviews the result"],
    status: "pilot",
  },
];

/** Providers are shown as connection directions, not certifications. */
export const providers = ["OpenAI", "Anthropic Claude", "Google Gemini", "Private / self-hosted models"];

export const trustControls = [
  { title: "Kept separate", body: "Each organisation's data, rules and permissions are held apart from every other organisation's." },
  { title: "Rules enforced on the server", body: "Only approved AI models can be used. A person's browser cannot override that." },
  { title: "Versioned protection", body: "Every protected copy is tied to a version. Processing something again creates a new version." },
  { title: "Exact approval", body: "An approval covers one exact version. If anything changes, it needs a new approval." },
  { title: "Recorded requests", body: "You can see exactly which protected version was cleared to leave." },
  { title: "Stops when unsure", body: "If protection cannot be confirmed, the request stops. The original is not sent." },
  { title: "Controlled restore", body: "Real details are put back only for authorised people, inside your boundary." },
];

export const videos = [
  { id: "regVAYdK45s", title: "Privexa: an introduction" },
  { id: "p5hsBdF9XhA", title: "Use AI without losing control of sensitive data" },
  { id: "1IAJLIRcO1A", title: "Share less, and still get useful answers" },
];

export const industries = [
  {
    id: "healthcare",
    title: "Healthcare and pathology",
    body: "Clinical notes, reports, medical images and pathology slides.",
  },
  {
    id: "financial-services",
    title: "Financial services",
    body: "Customer details, transactions and case files.",
  },
  {
    id: "government",
    title: "Government and public sector",
    body: "Sensitive information and controlled staff access to AI.",
  },
  {
    id: "research",
    title: "Research and life sciences",
    body: "Documents, datasets and clinical studies.",
  },
  {
    id: "enterprise",
    title: "AI for the whole organisation",
    body: "One controlled way for everyone to use AI at work.",
  },
];

export const deploymentModels = [
  { title: "Hosted by us", body: "Translyx runs it for you. Subject to commercial availability." },
  { title: "Your private cloud", body: "Runs in a cloud environment that you control." },
  { title: "On your premises", body: "Runs on your own servers." },
  { title: "Restricted sites", body: "For isolated environments, where supported and agreed." },
];

export const demoInterests = [
  "Enterprise AI Privacy",
  "Healthcare / Clinical Data",
  "Digital Pathology / WSI",
  "Documents / Knowledge",
  "Microsoft 365 / Copilot",
  "Cloud Data",
  "Platform/API Integration",
];
