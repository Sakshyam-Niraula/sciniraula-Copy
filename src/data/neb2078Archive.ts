export type ArchiveEntry = {
  id: string;
  grade: 11 | 12;
  stream: string;
  subject: string;
  title: string;
  year: "2078";
  kind: "PYQ" | "Model Set" | "School Final";
  verification: "source identified" | "permission required" | "school-level";
  sourceName: string;
  sourceUrl: string;
  note: string;
};

// Research catalogue only. Third-party PDFs are not copied or republished here.
// ReadersNepal's 2078/78 archive explicitly limits its PDFs to personal use.
export const NEB_2078_ARCHIVE: ArchiveEntry[] = [
  ...(["Physics", "Chemistry", "Biology"].map((subject) => ({
    id: "g12-2078-" + subject.toLowerCase(),
    grade: 12 as const, stream: "Science", subject,
    title: "NEB Grade 12 " + subject + " Board Paper 2078",
    year: "2078" as const, kind: "PYQ" as const,
    verification: "permission required" as const,
    sourceName: "Puspa Shrestha / Readers Nepal",
    sourceUrl: "https://puspas.com.np/class-12-board-exam-question-paper/class-12-board-exam-question-paper-2077-2078-all-subjects-pdf/",
    note: "The archive identifies this as a 2077/78 board paper, but its usage policy says personal use only. Do not mirror without permission."
  }))),
  ...(["English", "Nepali"].map((subject) => ({
    id: "g12-2078-" + subject.toLowerCase(),
    grade: 12 as const, stream: "General", subject,
    title: "NEB Grade 12 Compulsory " + subject + " Board Paper 2078",
    year: "2078" as const, kind: "PYQ" as const,
    verification: "permission required" as const,
    sourceName: "Puspa Shrestha / Readers Nepal",
    sourceUrl: "https://puspas.com.np/class-12-board-exam-question-paper/class-12-board-exam-question-paper-2077-2078-all-subjects-pdf/",
    note: "The archive identifies this as a 2077/78 board paper, but its usage policy says personal use only. Do not mirror without permission."
  }))),
  ...(["Accountancy", "Economics", "Computer Science", "Business Studies", "Business Mathematics", "Marketing"].map((subject) => ({
    id: "g12-2078-" + subject.toLowerCase().replaceAll(" ", "-"),
    grade: 12 as const, stream: "Management", subject,
    title: "NEB Grade 12 " + subject + " Board Paper 2078",
    year: "2078" as const, kind: "PYQ" as const,
    verification: "permission required" as const,
    sourceName: "Puspa Shrestha / Readers Nepal",
    sourceUrl: "https://puspas.com.np/class-12-board-exam-question-paper/class-12-board-exam-question-paper-2077-2078-all-subjects-pdf/",
    note: "The archive identifies this as a 2077/78 board paper, but its usage policy says personal use only. Do not mirror without permission."
  }))),
  {
    id: "g11-2078-science-model", grade: 11, stream: "Science",
    subject: "Physics, Chemistry, Biology, Mathematics and Computer Science",
    title: "Grade 11 Science Model Questions 2078", year: "2078",
    kind: "Model Set", verification: "source identified",
    sourceName: "Curriculum Development Centre collection (reported)",
    sourceUrl: "https://www.dhanraj.com.np/2021/08/NEB-Grade-11-XI-Exam-Model-Question-Papers-2078-2021-All-Subjects-Download-PDF.html",
    note: "These are model questions based on the new curriculum, not past board examination papers."
  },
  {
    id: "g11-2078-school-final", grade: 11, stream: "Management",
    subject: "Accountancy, Business Studies and Mathematics",
    title: "Grade 11 Management School Final Papers 2078", year: "2078",
    kind: "School Final", verification: "school-level",
    sourceName: "Your All Notes archive",
    sourceUrl: "https://yourallnotes.com/category/all/page/27/",
    note: "These are school-level final examination examples, not one national NEB board paper."
  }
];
