import type { IconName } from "@/components/Icon";

export const levels = [
  { name: "Awareness courses", dur: "1 day", who: "every worker and supervisor", examples: ["Fire safety", "First aid", "Manual handling", "Work at height"] },
  { name: "Professional courses", dur: "4–7 days", who: "supervisors and safety officers", examples: ["Fire safety & emergency response", "Introduction to health & safety", "Environmental management & protection"] },
  { name: "Competency programmes", dur: "Job-based", who: "job seekers and site crews", examples: ["Fire watcher", "Hole watcher", "Authorised gas tester", "Forklift operator"] },
  { name: "Diplomas", dur: "6 months – 2 years", who: "people starting an HSE career", examples: ["Diploma in HSE", "Diploma in environmental management", "Diploma in fire safety"] },
  { name: "Masters", dur: "With a university partner", who: "senior professionals", examples: ["Programmes listed after university agreement"] },
];

export const industries = [
  { name: "Oil & gas", items: ["Process safety training", "Confined space and gas testing", "Fire and emergency response", "Lifting equipment inspection"] },
  { name: "Construction", items: ["Work at height training", "Scaffolding and lifting inspection", "Site HSE audits", "HSE officers and fire watchers"] },
  { name: "Textile", items: ["Fire safety and evacuation", "Machine guarding inspection", "Chemical handling training", "Compliance audits"] },
  { name: "Manufacturing", items: ["ISO 45001 and 9001 support", "Machinery inspection", "Manual handling and ergonomics", "Noise and air testing"] },
  { name: "Chemical & pharmaceutical", items: ["Chemical safety training", "Environmental testing", "Process safety audits", "Emergency response plans"] },
  { name: "Energy & power", items: ["Electrical safety and LOTO", "Asset inspection", "Environmental compliance", "Permit-to-work training"] },
  { name: "Food & beverage", items: ["Food safety and hygiene awareness", "ISO 22000 readiness", "Workplace inspections", "Waste management"] },
  { name: "Healthcare", items: ["Fire and evacuation drills", "Healthcare waste handling", "First aid training", "Safety audits"] },
  { name: "Education", items: ["Fire safety for schools", "Emergency plans and drills", "Staff first aid", "Student safety awareness"] },
  { name: "Corporate & hospitality", items: ["Fire warden training", "Office ergonomics", "Emergency planning", "Supplier audits"] },
];

export const hierarchy = [
  { step: "1 · Elimination", text: "Drones and robots replace entry into confined spaces and hazardous tasks", tag: "Most effective", tagBg: "#7cc4e8", inset: 0 },
  { step: "2 · Substitution", text: "VR simulations for skills; exoskeletons and cobots share heavy handling", inset: 6 },
  { step: "3 · Engineering", text: "Real-time sensors track gas, noise and heat; computer vision spots ergonomic risks", inset: 12 },
  { step: "4 · Administrative", text: "Digital permit-to-work; VR and AR training for hazard recognition", inset: 18 },
  { step: "5 · PPE", text: "Smart PPE and wearable gas detectors with instant alerts", tag: "Last resort", tagBg: "#c5d2de", inset: 24 },
];

export const featuredCourses = [
  { slug: "fire-safety-awareness", title: "Fire safety", level: "Awareness · 1 day", mode: "Classroom", brief: "Photo: fire extinguisher practical" },
  { slug: "first-aid", title: "First aid", level: "Awareness · 1 day", mode: "In-house", brief: "Photo: CPR practice on manikin" },
  { slug: "work-at-height", title: "Work at height", level: "Awareness · 1 day", mode: "Classroom", brief: "Photo: harness and scaffold" },
  { slug: "fire-emergency-response", title: "Fire safety & emergency response", level: "Professional · 5 days", mode: "Blended", brief: "Photo: safe lifting demo" },
];

export type ServiceTile = {
  title: string;
  text: string;
  href: string;
  icon: IconName;
  cta: string;
  color: string;
  tint: string;
  border: string;
  dark: string;
  iconColor?: string;
};

export const serviceTiles: ServiceTile[] = [
  { title: "Testing", text: "Laboratory, material, environmental and industrial testing.", href: "/services/testing", icon: "flask", cta: "Learn more →", color: "#3fa7d6", tint: "#eef8fd", border: "#c6e6f5", dark: "#0e5e86" },
  { title: "Inspection", text: "Workplace, equipment, machinery and safety inspections.", href: "/services/inspection", icon: "inspect", cta: "Learn more →", color: "#1f6fb2", tint: "#eef4fb", border: "#c9dcef", dark: "#164f80" },
  { title: "Audit & assessment", text: "QHSE, ISO, compliance and supplier audits; gap assessments.", href: "/services/audit", icon: "clipboard", cta: "Learn more →", color: "#0b2545", tint: "#eef1f6", border: "#cdd5e1", dark: "#0b2545" },
  { title: "Consulting", text: "ISO 9001, 14001 and 45001 systems, policies and readiness.", href: "/services/consulting", icon: "chat", cta: "Learn more →", color: "#ff6a13", tint: "#fff4ec", border: "#fbd3b9", dark: "#b4430a", iconColor: "#0b2545" },
  { title: "Manpower sourcing", text: "Trained HSE officers, fire watchers and site safety staff.", href: "/services/manpower", icon: "people", cta: "Learn more →", color: "#f2b705", tint: "#fffaeb", border: "#f5de95", dark: "#6b4e00", iconColor: "#0b2545" },
  { title: "HSE equipment supply", text: "PPE, fire equipment and safety signage.", href: "/services/equipment", icon: "helmet", cta: "Learn more →", color: "#5b6770", tint: "#f2f4f6", border: "#d5dbe0", dark: "#3d4a55" },
];

export const resources = [
  { kind: "Webinar", title: "[Webinar title]", brief: "Webinar thumbnail" },
  { kind: "Insight", title: "[Article title]", brief: "Article image" },
  { kind: "Event", title: "[Event title]", brief: "Event photo" },
];

export const footerColumns = [
  { title: "Training", links: [["Training areas", "/training#areas"], ["Training methods", "/training#methods"], ["Training calendar", "/training#calendar"], ["Training assessment", "/training#assessment"]] },
  { title: "Qualifications", links: [["Awards", "/qualifications#awards"], ["Certifications", "/qualifications#certifications"], ["Diplomas", "/qualifications#diplomas"], ["Masters", "/qualifications#masters"]] },
  { title: "Services", links: [["Testing & inspection", "/services#testing"], ["Auditing & consulting", "/services#auditing"], ["Assurance", "/services#assurance"], ["Industry solutions", "/industries"]] },
  { title: "OSHEAN", links: [["About", "/about"], ["Resources", "/resources"], ["Careers", "/careers"], ["Contact", "/contact"]] },
];
