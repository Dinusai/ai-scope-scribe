import type { Proposal } from "./types";
import { USD_TO_INR } from "./types";

const SCOPE_INTROS: Record<string, string> = {
  small: "This is a focused, well-scoped project designed for quick turnaround with minimal complexity. It targets a single core feature or module with clear deliverables.",
  medium: "This is a mid-sized project that spans multiple features and requires structured planning across several development phases. It involves frontend and backend coordination, thorough testing, and iterative client feedback.",
  large: "This is a comprehensive, multi-module project involving cross-functional teams, complex system integrations, rigorous QA processes, and phased delivery milestones. It demands detailed architecture planning and robust documentation.",
  enterprise: "This is an enterprise-grade engagement requiring extensive architecture design, security hardening, compliance reviews, multi-environment deployment strategies, scalability planning, and executive-level reporting. Expect dedicated project management and formal change control processes.",
};

const RATE_MULTIPLIER: Record<string, number> = {
  small: 1,
  medium: 1.5,
  large: 2.2,
  enterprise: 3.5,
};

function autoCorrectTitle(title: string): string {
  const corrections: Record<string, string> = {
    "webiste": "website", "appliction": "application", "developement": "development",
    "managment": "management", "platfrom": "platform", "ecommrce": "ecommerce",
    "moble": "mobile", "andriod": "android", "databse": "database",
    "sofware": "software", "hardwre": "hardware", "desgin": "design",
    "buisness": "business", "anayltics": "analytics", "dashbord": "dashboard",
    "intergration": "integration", "autmation": "automation", "machne": "machine",
    "learninng": "learning", "artifical": "artificial", "intellgence": "intelligence",
  };
  let corrected = title.toLowerCase();
  for (const [wrong, right] of Object.entries(corrections)) {
    corrected = corrected.replace(new RegExp(wrong, "gi"), right);
  }
  return corrected.replace(/\b\w/g, c => c.toUpperCase());
}

function estimateBudget(inputBudget: number, projectSize: string, techStack: string[], projectType: string): number {
  const multiplier = RATE_MULTIPLIER[projectSize] || 1;
  const stackComplexity = Math.max(1, techStack.length * 0.15 + 0.7);
  const typeMultiplier = projectType === "both" ? 1.6 : projectType === "hardware" ? 1.3 : 1;
  const estimated = Math.round(inputBudget * multiplier * stackComplexity * typeMultiplier / 100) * 100;
  if (estimated < inputBudget * 0.8) return inputBudget;
  return estimated;
}

function generateOutOfScope(
  projectType: "software" | "hardware" | "both",
  projectSize: "small" | "medium" | "large" | "enterprise"
): string {
  let out = `🚫 OUT OF SCOPE:\n\nThe following items are explicitly excluded from this proposal. If any of these are needed, they must be discussed and quoted separately:\n`;
  out += `\n• Content creation — copywriting, stock images, video production, and graphic design assets are not included unless explicitly listed in the scope above`;
  out += `\n• Third-party costs — hosting fees, domain registration, API subscriptions, SSL certificates, and any recurring service charges are the client's responsibility`;
  out += `\n• Ongoing maintenance — bug fixes, feature updates, server monitoring, and support beyond the 30-day post-delivery warranty period`;
  out += `\n• SEO & marketing — search engine optimization, paid advertising campaigns, social media management, and analytics setup`;
  out += `\n• Training — user training sessions, documentation workshops, or onboarding beyond the initial walkthrough included at handover`;
  if (projectType === "software" || projectType === "both") {
    out += `\n• Legacy data migration — importing, cleaning, or transforming data from existing systems into the new platform`;
    out += `\n• Native mobile apps — iOS/Android native development is excluded unless explicitly specified in the scope`;
    out += `\n• Browser compatibility — testing and fixing for browsers with less than 2% global market share (e.g., IE11)`;
  }
  if (projectType === "hardware" || projectType === "both") {
    out += `\n• Mass manufacturing — production-line setup, bulk procurement, and factory coordination`;
    out += `\n• Regulatory certifications — CE, FCC, UL, RoHS compliance testing and certification processes`;
    out += `\n• Enclosure design — industrial/mechanical design of product housings or casings`;
  }
  if (projectSize === "large" || projectSize === "enterprise") {
    out += `\n• Multi-region deployment — geo-distributed infrastructure, CDN configuration, and data residency compliance`;
    out += `\n• Penetration testing — third-party security audits, vulnerability assessments, and compliance certifications`;
    out += `\n• Disaster recovery — backup strategies, failover mechanisms, and business continuity planning`;
  }
  out += `\n\n⚠️ CHANGE REQUEST POLICY: Any work requested outside the defined scope will be treated as a formal change request. It will be scoped, quoted, and must be approved in writing before work begins. Change requests are billed at the agreed-upon hourly rate.`;
  return out;
}

export function generateProposal(
  title: string,
  description: string,
  projectSize: "small" | "medium" | "large" | "enterprise",
  projectType: "software" | "hardware" | "both",
  techStack: string[],
  budgetUSD: number,
  timeline: "urgent" | "standard" | "relaxed" | "custom" = "standard",
  customWeeks?: number
): Proposal {
  const correctedTitle = autoCorrectTitle(title);
  const adjustedUSD = estimateBudget(budgetUSD, projectSize, techStack, projectType);
  const adjustedINR = Math.round(adjustedUSD * USD_TO_INR);
  const inputINR = Math.round(budgetUSD * USD_TO_INR);
  const scopeIntro = SCOPE_INTROS[projectSize];

  // Timeline logic
  const baseWeeks: Record<string, string> = { small: "2-4", medium: "6-10", large: "12-20", enterprise: "24-40" };
  let deliveryWeeks: string;
  let timelineLabel: string;
  if (timeline === "custom" && customWeeks) {
    deliveryWeeks = `${customWeeks}`;
    timelineLabel = `Custom (${customWeeks} weeks)`;
  } else if (timeline === "urgent") {
    const base = baseWeeks[projectSize].split("-").map(Number);
    deliveryWeeks = `${Math.ceil(base[0] * 0.6)}-${Math.ceil(base[1] * 0.6)}`;
    timelineLabel = `Urgent (${deliveryWeeks} weeks — rush delivery)`;
  } else if (timeline === "relaxed") {
    const base = baseWeeks[projectSize].split("-").map(Number);
    deliveryWeeks = `${Math.round(base[0] * 1.4)}-${Math.round(base[1] * 1.4)}`;
    timelineLabel = `Relaxed (${deliveryWeeks} weeks — flexible pace)`;
  } else {
    deliveryWeeks = baseWeeks[projectSize];
    timelineLabel = `Standard (${deliveryWeeks} weeks)`;
  }

  const revisionRounds = projectSize === "small" ? "2" : projectSize === "medium" ? "3" : projectSize === "large" ? "4" : "5";


  const swSection = projectType !== "hardware" ? `\n\n💻 SOFTWARE DELIVERABLES:
• Full-stack application development using ${techStack.join(", ") || "modern industry-standard frameworks"}
• Responsive, mobile-first UI/UX design with cross-browser compatibility
• RESTful API development, documentation, and third-party integrations
• Database architecture design, indexing, and query optimization
• Comprehensive testing — unit tests, integration tests, and end-to-end tests
• CI/CD pipeline configuration and production deployment
• Code documentation, inline comments, and developer handover guide` : "";

  // HARDWARE section
  const hwSection = projectType !== "software" ? `\n\n🔧 HARDWARE DELIVERABLES:
• Component research, selection, and procurement from verified suppliers
• Schematic design and PCB layout with design rule checks (DRC)
• Prototype fabrication, assembly, and bench testing
• Firmware/embedded software development with OTA update capability
• Hardware testing — functional verification, stress testing, and reliability analysis
• Bill of Materials (BOM) with supplier details and unit costs
• Assembly instructions and technical documentation` : "";

  const scope = `📋 PROJECT: ${correctedTitle}

${scopeIntro}

📝 PROJECT DESCRIPTION:
${description}

🎯 PROJECT PARAMETERS:
• Project Size: ${projectSize.charAt(0).toUpperCase() + projectSize.slice(1)}
• Project Type: ${projectType.charAt(0).toUpperCase() + projectType.slice(1)}
• Tech Stack: ${techStack.length > 0 ? techStack.join(", ") : "To be determined based on requirements"}
• Estimated Timeline: ${timelineLabel}
• Revision Rounds: ${revisionRounds} included

✅ IN SCOPE (What's Included):${swSection}${hwSection}

📅 PROJECT TIMELINE:
• Phase 1 — Discovery & Planning: Week 1-${projectSize === "small" ? "1" : "2"}
• Phase 2 — Design & Architecture: Week ${projectSize === "small" ? "1-2" : "2-4"}
• Phase 3 — Core Development: The bulk of the timeline
• Phase 4 — Testing & QA: Final 15% of timeline
• Phase 5 — Deployment & Handover: Final week with documentation

⚠️ PAYMENT TERMS: 50% of the total project cost ($${Math.round(adjustedUSD * 0.5).toLocaleString()} / ₹${Math.round(adjustedINR * 0.5).toLocaleString()}) must be paid upfront before any work begins. The final deliverables, source code, and deployment credentials will ONLY be released upon receipt of the remaining 50% payment. No exceptions.`;

  const outOfScope = generateOutOfScope(projectType, projectSize);

  const budgetAdjustedNote = adjustedUSD !== budgetUSD
    ? ` (adjusted from your initial budget of $${budgetUSD.toLocaleString()} / ₹${inputINR.toLocaleString()} based on project complexity, tech stack requirements, and market rates)`
    : "";

  const pricing = `💰 PRICING BREAKDOWN:

Total Estimated Cost: $${adjustedUSD.toLocaleString()} (USD) / ₹${adjustedINR.toLocaleString()} (INR)${budgetAdjustedNote}

📊 Phase-wise Cost Distribution:
• Phase 1 — Planning & Design (20%): $${Math.round(adjustedUSD * 0.2).toLocaleString()} / ₹${Math.round(adjustedINR * 0.2).toLocaleString()}
• Phase 2 — Development (50%): $${Math.round(adjustedUSD * 0.5).toLocaleString()} / ₹${Math.round(adjustedINR * 0.5).toLocaleString()}
• Phase 3 — Testing & QA (15%): $${Math.round(adjustedUSD * 0.15).toLocaleString()} / ₹${Math.round(adjustedINR * 0.15).toLocaleString()}
• Phase 4 — Deployment & Handover (15%): $${Math.round(adjustedUSD * 0.15).toLocaleString()} / ₹${Math.round(adjustedINR * 0.15).toLocaleString()}

🔒 Payment Schedule:
• 50% Upfront — $${Math.round(adjustedUSD * 0.5).toLocaleString()} / ₹${Math.round(adjustedINR * 0.5).toLocaleString()} — Due before project kickoff
• 50% On Completion — $${Math.round(adjustedUSD * 0.5).toLocaleString()} / ₹${Math.round(adjustedINR * 0.5).toLocaleString()} — Due upon final delivery and sign-off

💡 Note: Prices are exclusive of applicable taxes (GST/VAT). Third-party costs (hosting, domains, APIs) are billed separately at actual cost.`;

  const clauses = `📜 CONTRACT CLAUSES:

1. SCOPE OF WORK
The freelancer agrees to deliver the project as outlined in this proposal document. The scope is fixed and any changes beyond what is defined here will be treated as formal change requests, requiring written approval and separate billing.

2. PAYMENT TERMS
The client shall pay 50% of the total project cost upfront before work begins. The remaining 50% is due upon successful project completion and client sign-off. All project deliverables — including source code, documentation, and deployment credentials — will ONLY be handed over after full payment is received. Late payments beyond 7 days will incur a 2% monthly interest charge.

3. INTELLECTUAL PROPERTY
All intellectual property rights, including source code, designs, and documentation, transfer fully to the client upon receipt of complete payment. Until full payment, the freelancer retains all IP rights.

4. CONFIDENTIALITY
Both parties agree to maintain strict confidentiality of all project-related information, trade secrets, business logic, and proprietary data. This obligation survives the termination of the contract for a period of 2 years.

5. TIMELINE & DELIVERY
Estimated delivery is ${deliveryWeeks} weeks from the project kickoff date. Delays caused by client-side feedback cycles, delayed approvals, or scope changes are excluded from this timeline. The freelancer will provide weekly progress updates.

6. REVISIONS & CHANGES
Up to ${revisionRounds} rounds of revisions are included in this proposal at no additional cost. Each revision round allows 5 business days for client feedback. Additional revisions beyond the included rounds will be billed at the agreed-upon hourly rate.

7. TERMINATION
Either party may terminate this agreement with 14 days written notice. In case of termination, the client is obligated to pay for all work completed up to the termination date. No refunds will be issued for upfront payments on work already commenced.

8. WARRANTY
A 30-day bug-fix warranty is provided after final delivery at no additional cost. This covers functional bugs only — not feature enhancements, design changes, or issues caused by third-party services. Extended support can be arranged under a separate maintenance agreement.

9. DISPUTE RESOLUTION
Any disputes arising from this agreement shall first be attempted to be resolved through mutual negotiation. If unresolved within 30 days, the matter shall be referred to arbitration.`;

  return {
    id: crypto.randomUUID(),
    title: correctedTitle,
    description,
    projectSize,
    projectType,
    timeline,
    customWeeks,
    techStack,
    budgetUSD: adjustedUSD,
    budgetINR: adjustedINR,
    generatedScope: scope,
    generatedPricing: pricing,
    generatedClauses: clauses,
    generatedOutOfScope: outOfScope,
    createdAt: new Date().toISOString(),
  };
}
