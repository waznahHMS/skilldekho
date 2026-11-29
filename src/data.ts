export type Skill = {
  name: string;
  demand: number; // 0-100
  salaryLift: number; // percentage
};

export type Major = {
  name: string;
  currentSkills: Skill[];
  marketSkills: Skill[];
};

export const DATA: Major[] = [
  {
    name: "Computer Science",
    currentSkills: [
      { name: "Java", demand: 42, salaryLift: 8 },
      { name: "Data Structures", demand: 61, salaryLift: 12 },
      { name: "SQL", demand: 55, salaryLift: 10 },
    ],
    marketSkills: [
      { name: "React / Next.js", demand: 92, salaryLift: 35 },
      { name: "Cloud (AWS/GCP)", demand: 88, salaryLift: 40 },
      { name: "System Design", demand: 85, salaryLift: 45 },
    ],
  },
  {
    name: "Business Administration",
    currentSkills: [
      { name: "Excel", demand: 50, salaryLift: 6 },
      { name: "Report Writing", demand: 45, salaryLift: 5 },
      { name: "Presentation", demand: 40, salaryLift: 4 },
    ],
    marketSkills: [
      { name: "Data Analysis (SQL + BI)", demand: 90, salaryLift: 38 },
      { name: "Digital Marketing", demand: 82, salaryLift: 22 },
      { name: "Freelance Management", demand: 78, salaryLift: 30 },
    ],
  },
  {
    name: "Electrical Engineering",
    currentSkills: [
      { name: "Circuit Theory", demand: 48, salaryLift: 7 },
      { name: "MATLAB", demand: 52, salaryLift: 9 },
      { name: "Power Systems", demand: 44, salaryLift: 6 },
    ],
    marketSkills: [
      { name: "IoT / Embedded", demand: 86, salaryLift: 32 },
      { name: "Solar / Renewable", demand: 89, salaryLift: 36 },
      { name: "PLC / Automation", demand: 81, salaryLift: 28 },
    ],
  },
  {
    name: "Medicine (MBBS)",
    currentSkills: [
      { name: "Anatomy", demand: 55, salaryLift: 5 },
      { name: "Clinical Rotations", demand: 60, salaryLift: 8 },
      { name: "Patient Communication", demand: 58, salaryLift: 7 },
    ],
    marketSkills: [
      { name: "Health Informatics", demand: 84, salaryLift: 34 },
      { name: "Telemedicine", demand: 80, salaryLift: 30 },
      { name: "Medical Research", demand: 76, salaryLift: 25 },
    ],
  },
  {
    name: "Commerce / Accounting",
    currentSkills: [
      { name: "Bookkeeping", demand: 46, salaryLift: 5 },
      { name: "Tax Basics", demand: 50, salaryLift: 8 },
      { name: "Audit Principles", demand: 48, salaryLift: 7 },
    ],
    marketSkills: [
      { name: "QuickBooks / Xero", demand: 88, salaryLift: 30 },
      { name: "Financial Modelling", demand: 85, salaryLift: 35 },
      { name: "Freelance Accounting", demand: 79, salaryLift: 28 },
    ],
  },
  {
    name: "Mass Communication",
    currentSkills: [
      { name: "News Writing", demand: 42, salaryLift: 4 },
      { name: "Public Speaking", demand: 50, salaryLift: 6 },
      { name: "Media Law", demand: 38, salaryLift: 4 },
    ],
    marketSkills: [
      { name: "Video Editing", demand: 90, salaryLift: 28 },
      { name: "Content Strategy", demand: 84, salaryLift: 25 },
      { name: "Social Media Ads", demand: 82, salaryLift: 24 },
    ],
  },
];
