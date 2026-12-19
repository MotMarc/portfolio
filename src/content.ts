export const profile = {
  name: "Marc-Adrian Mot",
  email: "mot.marcadrian@gmail.com",
  github: "https://github.com/MotMarc",
  linkedin: "https://www.linkedin.com/in/marc-adrian-mo%C8%9B-4b2251304/",
  cv: "/documents/Marc_Adrian_Mot_CV.pdf",
};

export interface Qualification {
  institution?: string;
  level: string;
  degree: string;
  classification: string;
  date?: string;
}

export const education: Qualification[] = [
  {
    institution: "King’s College London",
    level: "Integrated master’s",
    degree: "MSci Computer Science",
    classification: "On track for First-Class Honours",
    date: "Expected June 2027",
  },
  {
    institution: "King’s College London",
    level: "Undergraduate study",
    degree: "BSc Computer Science with Management",
    classification: "First-Class Honours (92.7%)",
    date: "Completed 2026",
  },
];
