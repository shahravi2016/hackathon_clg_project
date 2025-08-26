export interface Assessment {
  unitTest1: number;
  unitTest2: number;
  finalExam: number;
}

export interface Subject {
  id: string;
  name: string;
  credits: number;
  assessment: Assessment;
  totalMarks: number;
  percentage: number;
  grade: string;
  gradePoints: number;
}

export interface StudentProfile {
  name: string;
  rollNumber: string;
  enrollment: string;
  class: string;
  semester: string;
  session: string;
}

export interface SemesterData {
  id: string;
  date: string;
  semester: string;
  subjects: Subject[];
  totalCredits: number;
  cgpa: number;
  percentage: number;
}

export interface AppState {
  currentView:
    | "dashboard"
    | "setup"
    | "assessment"
    | "results"
    | "history"
    | "profile";
  profile: StudentProfile;
  totalSubjects: number;
  subjects: Subject[];
  currentStep: "subjects" | "assessments" | "completed";
  currentSemesterNumber: number;
  history: SemesterData[];
  calculationProgress: number;
  isCalculating: boolean;
  showNextSemesterSuggestion: boolean;
  lastCompletedSemester: number | null;
}

export const initialState = {
  profile: {
    name: "",
    rollNumber: "",
    enrollment: "",
    class: '',
    semester: "",
    session: "",
  },
  subjects: [],      // Subject[]  (current semester subjects)
  history: [],       // completed semester records
  currentSemesterNumber: 1,
  currentView: "dashboard",
  totalSubjects: 0,
  // add any other fields your AppState expects, or extend this object
} as AppState;


export interface SidebarItem {
  title: string;
  icon: any;
  view: "dashboard" | "setup" | "assessment" | "results" | "history" | "profile";
  isActive: boolean;
  badge?: string;
  disabled?: boolean;
}



// Assessment weightage: Unit Test 1 (20%), Unit Test 2 (20%), Final Exam (60%)
export const assessmentWeights = {
  unitTest1: 0.2,
  unitTest2: 0.2,
  finalExam: 0.6,
};

// Grade mapping based on percentage
export const getGradeFromPercentage = (
  percentage: number,
): { grade: string; points: number } => {
  if (percentage >= 90) return { grade: "A+", points: 4.0 };
  if (percentage >= 80) return { grade: "A", points: 4.0 };
  if (percentage >= 70) return { grade: "B+", points: 3.3 };
  if (percentage >= 60) return { grade: "B", points: 3.0 };
  if (percentage >= 50) return { grade: "C+", points: 2.3 };
  if (percentage >= 40) return { grade: "C", points: 2.0 };
  if (percentage >= 35) return { grade: "D", points: 1.0 };
  if (percentage < 35 || percentage==0) return { grade: "F", points: 0.0 };
};
