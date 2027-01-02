/**
 * Site Configuration
 * 
 * Customize this file to match your brand identity.
 * All site-wide settings are defined here for easy updates.
 */

export const siteConfig = {
  // Basic Information
  name: "Translyx",
  companyName: "Translyx Limited",
  companyTagline: "Technology for trusted AI, diagnostics and clinical transformation",
  companyDescription:
    "Translyx Limited is a New Zealand-based technology company working across privacy-first enterprise AI, clinical decision support, digital pathology, diagnostic innovation and healthcare technology. Translyx builds Privexa, the control boundary for the AI era, and CerviGrade, governed cervical screening decision support.",
  tagline: "Technology for trusted AI, diagnostics and clinical transformation",
  description:
    "Based in New Zealand, Translyx works in healthcare and private AI. We build software for private AI and clinical decisions, bring partner technology for digital pathology to New Zealand, and work towards new diagnostic tests.",

  // Domain & URLs
  // www.translyx.co.nz is the canonical public origin. The legacy .co domain
  // is intentionally not redirected by this app. `url` drives all canonicals,
  // Open Graph metadata, and the sitemap; `domain` is shown in the UI.
  domain: "www.translyx.co.nz",
  url: "https://www.translyx.co.nz",

  // Company Details
  company: {
    name: "Translyx Limited",
    location: "Auckland, New Zealand",
    email: "info@translyx.co.nz",
    address: "Auckland, New Zealand",
  },

  // Team Contact Information
  team: {
    ehsan: {
      name: "Dr Ehsan Ullah",
      role: "Clinical & Technology Liaison",
      phone: "+64220141390",
      email: "ehsan.ullah@translyx.co.nz",
    },
  },
  
  // SEO Defaults
  seo: {
    defaultTitle: "Translyx | Technology for Trusted AI, Diagnostics and Clinical Transformation",
    defaultDescription:
      "Based in New Zealand, Translyx works in private AI, clinical decision support, digital pathology and new diagnostics.",
    keywords: [
      "Translyx",
      "Privexa",
      "CerviGrade",
      "enterprise AI privacy",
      "privacy-preserving AI",
      "secure AI gateway",
      "AI governance",
      "digital pathology privacy",
      "WSI privacy",
      "healthcare AI privacy",
      "digital pathology AI",
      "Aiforia New Zealand",
      "Algoscope New Zealand",
      "diagnostic innovation New Zealand",
    ],
    author: "Translyx Limited",
    // Static card, so previews are reliable on WhatsApp, LinkedIn and email.
    ogImage: "/og-translyx.png",
  },
};
