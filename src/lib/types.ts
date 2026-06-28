export type Timeline = "urgent" | "standard" | "relaxed" | "custom";
export type Currency = "USD" | "INR";

export interface Proposal {
  id: string;
  title: string;
  description: string;
  projectSize: "small" | "medium" | "large" | "enterprise";
  projectType: "software" | "hardware" | "both";
  timeline: Timeline;
  customWeeks?: number;
  techStack: string[];
  budgetUSD: number;
  budgetINR: number;
  generatedScope: string;
  generatedPricing: string;
  generatedClauses: string;
  generatedOutOfScope: string;
  createdAt: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export const USD_TO_INR = 83.5;

export const TECH_STACKS: Record<string, { url: string; info: string }> = {
  "React": { url: "https://react.dev", info: "A JavaScript library for building user interfaces with component-based architecture." },
  "Next.js": { url: "https://nextjs.org", info: "A React framework for production with server-side rendering and static generation." },
  "Node.js": { url: "https://nodejs.org", info: "A JavaScript runtime built on Chrome's V8 engine for server-side development." },
  "Python": { url: "https://python.org", info: "A versatile programming language great for web, data science, and automation." },
  "Django": { url: "https://djangoproject.com", info: "A high-level Python web framework for rapid, clean development." },
  "Flutter": { url: "https://flutter.dev", info: "Google's UI toolkit for building natively compiled mobile, web, and desktop apps." },
  "React Native": { url: "https://reactnative.dev", info: "Build mobile apps using React and JavaScript for iOS and Android." },
  "PostgreSQL": { url: "https://postgresql.org", info: "A powerful, open-source relational database system." },
  "MongoDB": { url: "https://mongodb.com", info: "A NoSQL document database for modern applications." },
  "AWS": { url: "https://aws.amazon.com", info: "Amazon's cloud computing platform with 200+ services." },
  "Docker": { url: "https://docker.com", info: "A platform for developing, shipping, and running applications in containers." },
  "TypeScript": { url: "https://typescriptlang.org", info: "JavaScript with syntax for types, catching errors early." },
  "Tailwind CSS": { url: "https://tailwindcss.com", info: "A utility-first CSS framework for rapid UI development." },
  "Firebase": { url: "https://firebase.google.com", info: "Google's platform for building mobile and web apps with backend services." },
  "Arduino": { url: "https://arduino.cc", info: "An open-source electronics platform for hardware prototyping." },
  "Raspberry Pi": { url: "https://raspberrypi.org", info: "A small, affordable computer for learning and IoT projects." },
  "IoT": { url: "https://azure.microsoft.com/en-us/solutions/iot", info: "Internet of Things — connecting physical devices to the internet." },
  "Embedded C": { url: "https://en.wikipedia.org/wiki/Embedded_C", info: "A set of C extensions for programming embedded systems and microcontrollers." },
};

export const DEFAULT_FAQS: FAQItem[] = [
  { question: "How long does it take to generate a proposal?", answer: "Proposals are generated instantly using AI. You'll have a professional scope document, pricing estimate, and contract clauses within seconds." },
  { question: "Can I edit the generated proposal?", answer: "Yes! After generation, you can review and modify any section of the proposal before exporting it as a PDF." },
  { question: "What payment terms are included?", answer: "All proposals include standard freelancer payment terms: 50% upfront before work begins, and the remaining 50% upon project completion and delivery." },
  { question: "How accurate is the budget estimation?", answer: "The AI analyzes your project scope, tech stack, and timeline to provide a realistic budget range. It may adjust your initial budget based on market rates and project complexity." },
  { question: "Are budgets shown in multiple currencies?", answer: "Yes! All pricing is displayed in both USD ($) and INR (₹) so clients across regions can easily understand the costs." },
  { question: "Is my proposal data secure?", answer: "All proposals are stored locally in your browser. Your data never leaves your device unless you explicitly export it." },
];
