export const studentPillars = [
  { title: "Pillar 1. Financial, Banking & Consumer Situations", subPillars: ["1.1 Financial & Banking Situations", "1.2 Consumer Rights & Marketplace Situations"] },
  { title: "Pillar 2. Legal & Rights-Related Situations", subPillars: ["2.1 Legal Rights, Law Enforcement & Statutory Obligations Situations", "2.2 Contracts, Notices, Disputes & Legal Procedure Situations"] },
  { title: "Pillar 3. Digital, Technology, AI & Online Conduct Situations", subPillars: ["3.1 Digital, Technology, Gadget & AI Usage Situations", "3.2 Cybersecurity, Digital Safety & Fraud Situations", "3.3 Digital Conduct, Social Media Behaviour & Online Etiquette Situations"] },
  { title: "Pillar 4. Health & Medical Emergency Situations", subPillars: ["4.1 Medical Emergencies, Illness & First Response Situations", "4.2 Healthcare Decisions, Prescriptions & Health Insurance Situations", "4.3 Nutrition, Alternative Medical Systems & Self-Medication Situations"] },
  { title: "Pillar 5. Personal Safety, Security & Emergency Situations", subPillars: ["5.1 Interpersonal Threats, Harassment & Personal Protection Situations", "5.2 Accidents, Man-Made Hazards & Natural Disaster Situations"] },
  { title: "Pillar 6. Cultural, Social & Interpersonal Situations", subPillars: ["6.1 Cultural & Religious Sensitivity Situations", "6.2 Social & Interpersonal Situations"] },
  { title: "Pillar 7. Mental Health, Personal Behaviour & Life-Management Situations", subPillars: ["7.1 Mental Health, Psychological Distress & Help-Seeking Situations", "7.2 Addictions, Behavioural and Emotional Regulation, Stigma & Crisis Coping Situations"] },
  { title: "Pillar 8. Government, Public Services & Institutional Situations", subPillars: ["8.1 Government, Public Service Systems & Grievance Redressal Situations", "8.2 Private Organisations, Institutional Processes & Escalation Situations"] },
  { title: "Pillar 9. Everyday Living & Mobility Situations", subPillars: ["9.1 Home, Property, Household & Everyday Living Situations", "9.2 Travel, Transport & Mobility Situations"] },
  { title: "Pillar 10. Personality Development, Self-Awareness & Self-Presentation Situations", subPillars: ["10.1 Self-Awareness, Self-Esteem, Personality Traits & Habit Formation Situations", "10.2 Communication, Public Speaking & Self-Presentation Situations", "10.3 Peer Influence, Self-Doubt, Inferiority Complex Situations"] },
  { title: "Pillar 11. Academics, Student-Life & Career Readiness Situations", subPillars: ["11.1 Academic Navigation, Skill Development, Academic-Extracurricular Balance & Career Readiness Situations", "11.2 Student-Life Challenges, Developmental Transitions & Value Conflict Situations"] },
  { title: "Pillar 12. Family Life & Dynamics Situations", subPillars: ["12.1 Family and Extended Family Relationships & Roles Situations", "12.2 Marriage, Partner & In-Law Situations", "12.3 Family Dynamics, Responsibilities, Decisions, Family Finance, Property & Succession Situations", "12.4 Family Conflict, Communication & Reconciliation Situations", "12.5 Family Transitions, Caregiving, Ageing, Illness & Bereavement Situations"] },
];

const professionalPillar = {
  title: "Pillar 11. Employment, Workplace & Professional Situations",
  subPillars: [
    {
      title: "11.1 Workplace Relationships, Interactions & Professional Conduct Situations",
    },
    {
      title: "11.2 Professional Performance, Career & Professional Transitions Situations",
    },
    {
      title: "11.3 Workplace Ethics, Value Conflicts & Professional Dilemmas Situations",
    },
  ],
};

export const professionalFrameworkPillars = studentPillars.map((pillar, index) =>
  index === 10
    ? professionalPillar
    : { title: pillar.title, subPillars: pillar.subPillars.map((title) => ({ title })) },
);

export const pillarFrameworks = [
  {
    slug: "student-framework",
    label: "Student Framework",
    pillars: studentPillars.map((pillar) => ({
      title: pillar.title,
      subPillars: pillar.subPillars.map((title) => ({ title })),
    })),
  },
  {
    slug: "teacher-professional-adult-framework",
    label: "Teacher, Professional and Adult Framework",
    pillars: professionalFrameworkPillars,
  },
];

