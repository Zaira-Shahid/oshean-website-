// Page copy, taken from the OSHEAN company and website development brief.
export type Entry = {
  slug: string;
  title: string;
  summary: string;
  intro: string;
  points: string[];
  note?: string;
};

const partnerNote =
  "Accredited or independent third-party certification is delivered through an appropriate accredited body or recognised certification partner. Training approval and certification-body accreditation are separate matters.";

const entry = (slug: string, title: string, summary: string, intro: string, points: string[], note?: string): Entry => ({ slug, title, summary, intro, points, note });

export const services: Entry[] = [
  entry("fire-safety", "Fire safety", "From the extinguisher on the wall to the plan on the day.", "Fire safety support for workplaces: checking what is in place, putting right what is missing and preparing people to respond.", ["Fire safety inspection", "Installation support", "Fire safety and fire warden training", "Emergency plans and evacuation drills"]),
  entry("environment", "Environment & sustainability", "Meet environmental rules today and plan for tomorrow.", "Environmental management and protection, and responsible operations and performance.", ["Environmental compliance reviews", "Waste management", "Carbon footprint", "ISO 14001 implementation support"]),
  entry("testing", "Testing", "Laboratory, material, environmental and industrial testing.", "Testing arranged within defined competence and authorisation, with clear scope and reporting.", ["Laboratory testing", "Material testing", "Environmental testing", "Industrial testing"]),
  entry("inspection", "Inspection", "Workplace, equipment, machinery and safety inspections.", "Workplace and technical inspection services within defined competence and authorisation.", ["Workplace inspections", "Equipment and machinery inspections", "Supplier and site assessments", "Technical inspection services"]),
  entry("audit", "Audit & assessment", "QHSE, ISO, compliance and supplier audits.", "Assurance work that shows where you stand and what needs to change.", ["Internal audits", "Compliance reviews", "Supplier and site assessments", "Gap assessments"], partnerNote),
  entry("consulting", "Consultancy & compliance", "ISO 9001, 14001 and 45001 systems, policies and readiness.", "Hands-on help to build, run and continually improve your management system.", ["Gap assessments and risk assessments", "Management-system development", "Legal-register support and procedures", "Implementation and continual-improvement support"]),
  entry("manpower", "Manpower & professional services", "Qualified HSE personnel, trainers, auditors and specialists.", "We source or deploy qualified people against your verified requirements and the applicable employment rules.", ["HSE and QHSSE personnel", "Trainers", "Auditors", "Technical specialists"]),
  entry("equipment", "HSE equipment supply", "PPE, fire equipment and safety signage.", "Supply of the basic equipment a safe site depends on.", ["Personal protective equipment", "Fire equipment", "Safety signage"]),
  entry("digital", "Digital solutions", "Online learning, client dashboards and document workflows.", "Technology that supports service delivery, always with human oversight. These are being introduced in phases.", ["Online learning", "Client dashboards and document workflows", "Certificate verification", "Automated enquiries and reporting"]),
];

type Course = Entry & { level: string; duration: string };
const course = (level: "Awareness" | "Professional", slug: string, title: string, summary: string, points: string[], note?: string): Course => ({
  level,
  duration: level === "Awareness" ? "1 day" : "4–7 days",
  ...entry(slug, title, summary, level === "Awareness" ? "A one-day awareness course for every worker and supervisor." : "A professional course for supervisors and safety officers.", points, note),
});

export const courses: Course[] = [
  course("Awareness", "fire-safety-awareness", "Fire safety", "Fire risks, extinguishers and evacuation.", ["How fires start and spread", "Choosing and using an extinguisher", "Raising the alarm and evacuating"]),
  course("Awareness", "first-aid", "First aid", "Immediate care until help arrives.", ["Assessing a casualty safely", "CPR practice on a manikin", "Bleeding, burns and shock"]),
  course("Awareness", "work-at-height", "Work at height", "Harness, ladder and scaffold safety.", ["Planning work at height", "Harness checks and use", "Ladders and scaffolds"]),
  course("Awareness", "manual-handling", "Manual handling", "Lift and move loads without injury.", ["Assessing a load", "Safe lifting technique", "Using handling aids"]),
  course("Professional", "fire-emergency-response", "Fire safety & emergency response", "Lead fire and emergency arrangements.", ["Fire risk assessment", "Emergency planning", "Running drills and reviewing them"]),
  course("Professional", "health-and-safety", "Introduction to health & safety", "The foundations for safety officers.", ["Hazards and risk assessment", "Hierarchy of controls", "Incident reporting and investigation"]),
  course("Professional", "iso-9001", "ISO 9001", "Quality management: implementation and lead auditor learning.", ["Requirements of the standard", "Implementing the system", "Planning and conducting audits"], partnerNote),
  course("Professional", "iso-14001", "ISO 14001", "Environmental management: implementation and lead auditor learning.", ["Requirements of the standard", "Environmental aspects and impacts", "Planning and conducting audits"], partnerNote),
  course("Professional", "iso-45001", "ISO 45001", "Health and safety management: implementation and lead auditor learning.", ["Requirements of the standard", "Hazard identification and risk", "Planning and conducting audits"], partnerNote),
  { level: "Competency", duration: "Job-based", ...entry("competency-programmes", "Competency programmes", "Site roles for job seekers and crews.", "Competency-based programmes for in-demand site roles.", ["Fire watcher", "Hole watcher", "Authorised gas tester", "Forklift operator", "Banksman / slinger"]) },
  { level: "Diploma", duration: "6 months – 2 years", ...entry("diplomas", "Diplomas", "For people starting an HSE career.", "Longer study for people building a career in HSE.", ["Diploma in HSE", "Diploma in environmental management", "Diploma in fire safety"]) },
];

const industry = (slug: string, title: string, points: string[]) =>
  entry(slug, title, points.slice(0, 2).join(" · "), `Training, inspection and HSE support planned around the risks of ${title.toLowerCase()} work.`, points);

export const industryPages: Entry[] = [
  industry("oil-and-gas", "Oil & gas", ["Process safety training", "Confined space and gas testing", "Fire and emergency response", "Lifting equipment inspection"]),
  industry("construction", "Construction", ["Work at height training", "Scaffolding and lifting inspection", "Site HSE audits", "HSE officers and fire watchers"]),
  industry("textile", "Textile", ["Fire safety and evacuation", "Machine guarding inspection", "Chemical handling training", "Compliance audits"]),
  industry("manufacturing", "Manufacturing", ["ISO 45001 and 9001 support", "Machinery inspection", "Manual handling and ergonomics", "Noise and air testing"]),
  industry("logistics", "Logistics", ["Forklift operator training", "Manual handling", "Warehouse fire safety", "Site inspections"]),
  industry("chemical-and-pharmaceutical", "Chemical & pharmaceutical", ["Chemical safety training", "Environmental testing", "Process safety audits", "Emergency response plans"]),
  industry("energy-and-power", "Energy & power", ["Electrical safety and LOTO", "Asset inspection", "Environmental compliance", "Permit-to-work training"]),
  industry("food-and-beverage", "Food & beverage", ["Food safety and hygiene awareness", "ISO 22000 readiness", "Workplace inspections", "Waste management"]),
  industry("healthcare", "Healthcare", ["Fire and evacuation drills", "Healthcare waste handling", "First aid training", "Safety audits"]),
  industry("education", "Education", ["Fire safety for schools", "Emergency plans and drills", "Staff first aid", "Student safety awareness"]),
  industry("corporate-and-hospitality", "Corporate, facilities & hospitality", ["Fire warden training", "Office ergonomics", "Emergency planning", "Supplier audits"]),
];
