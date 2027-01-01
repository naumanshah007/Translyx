import type { LiveIconName } from "@/components/ui/LiveIcon";

/** Diagnostic areas Translyx is working to bring to New Zealand. */
export interface PipelineCategory {
  slug: string;
  title: string;
  icon: LiveIconName;
  /** One line for cards and search results. */
  excerpt: string;
  /** Opening line on the detail page. */
  headline: string;
  why: string;
  /** What better testing in this area could help with. */
  helps: { title: string; body: string }[];
  settings: string[];
}

export const pipelineCategories: PipelineCategory[] = [
  {
    slug: "antibacterial-resistance",
    title: "Antibacterial Resistance",
    icon: "resistance",
    excerpt: "Tests that identify resistant infections sooner, so the right antibiotic can be chosen earlier.",
    headline: "Find resistant infections sooner.",
    why: "Resistance has been lower in New Zealand than in many countries, but resistant bacteria are being found more often, in hospitals and in the community. Knowing what a patient has, and what will treat it, matters early.",
    helps: [
      { title: "Choose the right antibiotic", body: "Identify the bacteria and its key resistance markers earlier in care." },
      { title: "Use fewer antibiotics", body: "Avoid treatment that is not needed or will not work." },
      { title: "Track what is spreading", body: "Give primary care and hospitals a clearer view of resistance." },
    ],
    settings: ["Hospital laboratories", "Community laboratories", "Infection prevention teams"],
  },
  {
    slug: "sepsis",
    title: "Sepsis",
    icon: "sepsis",
    excerpt: "Fast tests that help clinicians recognise sepsis and judge how severe it is.",
    headline: "Recognise sepsis while there is time to act.",
    why: "Sepsis is a life-threatening response to infection, and it can worsen quickly. Many cases start in the community, before a person reaches hospital. Early recognition gives clinicians more time to treat it.",
    helps: [
      { title: "Spot it earlier", body: "Support clinical judgement with quick, usable results." },
      { title: "Judge severity", body: "Help teams decide who needs urgent care first." },
      { title: "Treat consistently", body: "Reduce variation in care between sites." },
    ],
    settings: ["Emergency departments", "Acute wards", "Point-of-care settings"],
  },
  {
    slug: "oncology-biomarkers",
    title: "Oncology Biomarkers",
    icon: "cancer",
    excerpt: "Molecular and protein tests that help match cancer treatment to the person.",
    headline: "Match cancer treatment to the person.",
    why: "Biomarkers show how a tumour behaves. They inform diagnosis, outlook, treatment choice and follow-up. As treatment becomes more targeted, timely access to these tests matters more.",
    helps: [
      { title: "Understand the tumour", body: "Add molecular and protein detail to what the microscope shows." },
      { title: "Choose a treatment", body: "Help identify who may benefit from a targeted therapy." },
      { title: "Follow progress", body: "Support decisions to continue or change treatment." },
    ],
    settings: ["Pathology laboratories", "Oncology services", "Clinical research"],
  },
  {
    slug: "cardiac-biomarkers",
    title: "Cardiac Biomarkers",
    icon: "heart",
    excerpt: "Sensitive heart tests, such as troponin and NT-proBNP, with faster results.",
    headline: "Get heart answers faster.",
    why: "Cardiovascular disease is one of the leading causes of death in New Zealand, and Māori and Pacific peoples are affected more. Markers such as high-sensitivity troponin and NT-proBNP help diagnose heart attacks and assess heart failure.",
    helps: [
      { title: "Act on chest pain", body: "Help emergency teams identify heart muscle injury sooner." },
      { title: "Assess risk", body: "Support cardiology teams in deciding who needs closer care." },
      { title: "Find heart failure early", body: "Give primary care another way to pick up early signs." },
    ],
    settings: ["Emergency departments", "Cardiology services", "Primary care"],
  },
  {
    slug: "endocrine-biomarkers",
    title: "Endocrine Biomarkers",
    icon: "hormone",
    excerpt: "Hormone and metabolic tests for diabetes, thyroid disease and related conditions.",
    headline: "Keep diabetes and hormone conditions in view.",
    why: "Diabetes and thyroid disease are common long-term conditions, and diabetes affects Māori and Pacific peoples more. Accurate, regular testing guides diagnosis and day-to-day treatment.",
    helps: [
      { title: "Diagnose earlier", body: "Tests such as HbA1c, fasting glucose, insulin, TSH and cortisol." },
      { title: "Monitor treatment", body: "See whether a treatment is working, and adjust it." },
      { title: "Reach more people", body: "Improve access in areas with fewer services." },
    ],
    settings: ["Hospital laboratories", "Outpatient clinics", "Primary care"],
  },
  {
    slug: "point-of-care-testing",
    title: "Point of Care Testing",
    icon: "bedside",
    excerpt: "Reliable tests beside the patient, for clinics, emergency care and rural health.",
    headline: "Bring the test to the patient.",
    why: "When a result is ready beside the patient, a decision can be made in the same visit. That matters most in emergency care, and where the nearest laboratory is far away.",
    helps: [
      { title: "Decide on the spot", body: "Give results without waiting for a central laboratory." },
      { title: "Serve rural communities", body: "Reduce travel and repeat visits." },
      { title: "Fit existing systems", body: "Work with current care pathways and health records." },
    ],
    settings: ["Rural clinics", "Emergency departments", "Primary care"],
  },
];
