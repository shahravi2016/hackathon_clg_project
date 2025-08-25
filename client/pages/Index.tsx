import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Combobox, ComboboxOption } from "@/components/ui/combobox";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import {
  Trash2,
  Plus,
  Calculator,
  RotateCcw,
  GraduationCap,
  User,
  BookOpen,
  History,
  Trophy,
  TrendingDown,
  Save,
  FileText,
  Calendar,
  Target,
  Award,
  BarChart3,
  Download,
  Edit,
  Settings,
  Users,
  School,
  ClipboardList,
  CheckCircle,
  AlertCircle,
  BookMarked,
} from "lucide-react";

interface Assessment {
  unitTest1: number;
  unitTest2: number;
  finalExam: number;
}

interface Subject {
  id: string;
  name: string;
  credits: number;
  assessment: Assessment;
  totalMarks: number;
  percentage: number;
  grade: string;
  gradePoints: number;
}

interface StudentProfile {
  name: string;
  rollNumber: string;
  enrollment: string;
  class: string;
  semester: string;
  session: string;
}

interface SemesterData {
  id: string;
  date: string;
  semester: string;
  subjects: Subject[];
  totalCredits: number;
  cgpa: number;
  percentage: number;
}

interface AppState {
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

// Assessment weightage: Unit Test 1 (20%), Unit Test 2 (20%), Final Exam (60%)
const assessmentWeights = {
  unitTest1: 0.2,
  unitTest2: 0.2,
  finalExam: 0.6,
};

// Grade mapping based on percentage
const getGradeFromPercentage = (
  percentage: number,
): { grade: string; points: number } => {
  if (percentage >= 90) return { grade: "A+", points: 4.0 };
  if (percentage >= 80) return { grade: "A", points: 4.0 };
  if (percentage >= 70) return { grade: "B+", points: 3.3 };
  if (percentage >= 60) return { grade: "B", points: 3.0 };
  if (percentage >= 50) return { grade: "C+", points: 2.3 };
  if (percentage >= 40) return { grade: "C", points: 2.0 };
  if (percentage >= 35) return { grade: "D", points: 1.0 };
  return { grade: "F", points: 0.0 };
};

export default function Index() {
  const [state, setState] = useState<AppState>({
    currentView: "dashboard",
    profile: {
      name: "",
      rollNumber: "", 
      enrollment: "",
      class: "",
      semester: "",
      session: "",
    },
    totalSubjects: 0,
    subjects: [],
    currentStep: "subjects",
    currentSemesterNumber: 1,
    history: [],
    calculationProgress: 0,
    isCalculating: false,
    showNextSemesterSuggestion: false,
    lastCompletedSemester: null,
  });

  // Load data from localStorage on mount
  useEffect(() => {
    const savedData = localStorage.getItem("semester-grade-system");
    if (savedData) {
      try {
        const parsed = JSON.parse(savedData);

        // If no profile semester is set, set it to the next available semester
        if (!parsed.profile?.semester && parsed.history) {
          const nextSemester = getNextAvailableSemesterFromHistory(
            parsed.history,
          );
          parsed.profile = {
            ...parsed.profile,
            semester:
              nextSemester > 8
                ? "Completed All Semesters"
                : `Semester ${nextSemester}`,
          };
          parsed.currentSemesterNumber = nextSemester > 8 ? 8 : nextSemester;
        }

        setState((prev) => ({ ...prev, ...parsed }));
      } catch (error) {
        console.error("Error loading saved data:", error);
      }
    }
  }, []);

  // Helper function to find next available semester from history
  const getNextAvailableSemesterFromHistory = (
    history: SemesterData[],
  ): number => {
    for (let i = 1; i <= 8; i++) {
      const isCompleted = history.some(
        (h: SemesterData) => h.semester === `Semester ${i}`,
      );
      if (!isCompleted) {
        return i;
      }
    }
    return 9; // All semesters completed
  };

  // Save data to localStorage whenever state changes
  useEffect(() => {
    localStorage.setItem(
      "semester-grade-system",
      JSON.stringify({
        profile: state.profile,
        history: state.history,
      }),
    );
  }, [state.profile, state.history]);

  const initializeSubjects = (count: number, semesterNumber: number) => {
    const subjects: Subject[] = Array.from({ length: count }, (_, index) => ({
      id: `subject-${index + 1}`,
      name: "",
      credits: 3,
      assessment: {
        unitTest1: 0,
        unitTest2: 0,
        finalExam: 0,
      },
      totalMarks: 0,
      percentage: 0,
      grade: "",
      gradePoints: 0,
    }));

    setState((prev) => ({
      ...prev,
      totalSubjects: count,
      subjects,
      currentSemesterNumber: semesterNumber,
      currentView: "setup",
      currentStep: "subjects",
    }));
  };

  const updateSubject = (index: number, field: string, value: any) => {
    setState((prev) => ({
      ...prev,
      subjects: prev.subjects.map((subject, i) =>
        i === index ? { ...subject, [field]: value } : subject,
      ),
    }));
  };

  const updateAssessment = (
    index: number,
    assessmentType: keyof Assessment,
    value: number,
  ) => {
    setState((prev) => ({
      ...prev,
      subjects: prev.subjects.map((subject, i) => {
        if (i === index) {
          const newAssessment = {
            ...subject.assessment,
            [assessmentType]: value,
          };
          const totalMarks =
            newAssessment.unitTest1 * assessmentWeights.unitTest1 +
            newAssessment.unitTest2 * assessmentWeights.unitTest2 +
            newAssessment.finalExam * assessmentWeights.finalExam;
          const percentage = totalMarks;
          const gradeInfo = getGradeFromPercentage(percentage);

          return {
            ...subject,
            assessment: newAssessment,
            totalMarks,
            percentage,
            grade: gradeInfo.grade,
            gradePoints: gradeInfo.points,
          };
        }
        return subject;
      }),
    }));
  };

  const calculateSemesterResults = () => {
    setState((prev) => ({
      ...prev,
      isCalculating: true,
      calculationProgress: 0,
    }));

    // Animate progress bar
    const interval = setInterval(() => {
      setState((prev) => {
        if (prev.calculationProgress >= 100) {
          clearInterval(interval);
          return {
            ...prev,
            isCalculating: false,
            currentView: "results",
            currentStep: "completed",
          };
        }
        return { ...prev, calculationProgress: prev.calculationProgress + 10 };
      });
    }, 200);
  };

  const getSemesterStats = () => {
    const totalCredits = state.subjects.reduce(
      (sum, subject) => sum + subject.credits,
      0,
    );
    const totalQualityPoints = state.subjects.reduce(
      (sum, subject) => sum + subject.gradePoints * subject.credits,
      0,
    );
    const cgpa = totalCredits > 0 ? totalQualityPoints / totalCredits : 0;
    const averagePercentage =
      state.subjects.length > 0
        ? state.subjects.reduce((sum, subject) => sum + subject.percentage, 0) /
          state.subjects.length
        : 0;

    return { totalCredits, cgpa, averagePercentage };
  };

  const saveToHistory = () => {
    const stats = getSemesterStats();
    const semesterData: SemesterData = {
      id: Date.now().toString(),
      date: new Date().toLocaleDateString(),
      semester: `Semester ${state.currentSemesterNumber}`,
      subjects: [...state.subjects],
      totalCredits: stats.totalCredits,
      cgpa: stats.cgpa,
      percentage: stats.averagePercentage,
    };

    const updatedHistory = [semesterData, ...state.history].sort((a, b) => {
      // Sort by semester number for better organization
      const semA = parseInt(a.semester.split(" ")[1]) || 0;
      const semB = parseInt(b.semester.split(" ")[1]) || 0;
      return semA - semB;
    });

    // Find the next available semester after adding this one to history
    let nextAvailableSemester = state.currentSemesterNumber + 1;
    for (let i = nextAvailableSemester; i <= 8; i++) {
      const isAlreadyCompleted = updatedHistory.some(
        (h) => h.semester === `Semester ${i}`,
      );
      if (!isAlreadyCompleted) {
        nextAvailableSemester = i;
        break;
      }
    }

    const isLastSemester = nextAvailableSemester > 8;

    setState((prev) => ({
      ...prev,
      history: updatedHistory,
      // Auto-increment to next semester if not the last one
      currentSemesterNumber: isLastSemester ? 8 : nextAvailableSemester,
      // Update profile to reflect the next semester
      profile: {
        ...prev.profile,
        semester: isLastSemester
          ? "Completed All Semesters"
          : `Semester ${nextAvailableSemester}`,
      },
      // Reset subjects for new semester setup
      subjects: [],
      totalSubjects: 0,
      currentStep: "subjects",
    }));
  };

  const exportReportCard = () => {
    const stats = getSemesterStats();
    const reportData = {
      studentInfo: state.profile,
      semesterData: {
        subjects: state.subjects,
        ...stats,
        generatedOn: new Date().toLocaleDateString(),
      },
    };

    const dataStr = JSON.stringify(reportData, null, 2);
    const dataBlob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${state.profile.name || "Student"}_Report_Card_${state.profile.semester || "Semester"}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const resetSystem = () => {
    setState((prev) => ({
      ...prev,
      totalSubjects: 0,
      subjects: [],
      currentStep: "subjects",
      currentView: "dashboard",
      currentSemesterNumber: 1,
      calculationProgress: 0,
      isCalculating: false,
    }));
  };

  const getBestCGPA = (): number => {
    if (state.history.length === 0) return 0;
    return Math.max(...state.history.map((entry) => entry.cgpa));
  };

  const getWorstCGPA = (): number => {
    if (state.history.length === 0) return 0;
    return Math.min(...state.history.map((entry) => entry.cgpa));
  };

  const getNextAvailableSemester = (): number => {
    // Find the next semester that hasn't been completed yet
    for (let i = 1; i <= 8; i++) {
      const isCompleted = state.history.some(
        (h) => h.semester === `Semester ${i}`,
      );
      if (!isCompleted) {
        return i;
      }
    }
    return 8; // If all semesters are completed, stay at 8
  };

  const stats = getSemesterStats();

  const sidebarItems = [
    {
      title: "Dashboard",
      icon: BarChart3,
      view: "dashboard" as const,
      isActive: state.currentView === "dashboard",
    },
    {
      title: "Setup Subjects",
      icon: Settings,
      view: "setup" as const,
      isActive: state.currentView === "setup",
      badge:
        state.totalSubjects > 0 ? state.totalSubjects.toString() : undefined,
    },
    {
      title: "Assessments",
      icon: ClipboardList,
      view: "assessment" as const,
      isActive: state.currentView === "assessment",
      disabled: state.subjects.length === 0,
    },
    {
      title: "Results",
      icon: Award,
      view: "results" as const,
      isActive: state.currentView === "results",
      disabled: state.currentStep !== "completed",
    },
    {
      title: "History",
      icon: History,
      view: "history" as const,
      isActive: state.currentView === "history",
      badge:
        state.history.length > 0 ? state.history.length.toString() : undefined,
    },
    {
      title: "Profile",
      icon: User,
      view: "profile" as const,
      isActive: state.currentView === "profile",
    },
  ];

  const renderDashboard = () => (
    <div className="space-y-6">
      {/* Student Info Header */}
      <Card className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-xl">
        <CardContent className="p-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="bg-white/20 p-3 rounded-full">
                <GraduationCap className="h-8 w-8" />
              </div>
              <div>
                <h1 className="text-2xl lg:text-3xl font-bold">
                  {state.profile.name || "Student Name"}
                </h1>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-1 mt-2 text-sm opacity-90">
                  <div>
                    <span className="font-medium">Roll:</span>{" "}
                    {state.profile.rollNumber || "Not Set"}
                  </div>
                  <div>
                    <span className="font-medium">Class:</span>{" "}
                    {state.profile.class || "Not Set"}
                  </div>
                  <div>
                    <span className="font-medium">Semester:</span>{" "}
                    {state.profile.semester || "Not Set"}
                  </div>
                  <div>
                    <span className="font-medium">Session:</span>{" "}
                    {state.profile.session || "Not Set"}
                  </div>
                </div>
              </div>
            </div>
            <Button
              variant="secondary"
              onClick={() =>
                setState((prev) => ({ ...prev, currentView: "profile" }))
              }
              className="self-start lg:self-center"
            >
              <Edit className="h-4 w-4 mr-2" />
              Edit Profile
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <BookOpen className="h-8 w-8 opacity-80" />
              <div>
                <p className="text-sm opacity-90">Total Subjects</p>
                <p className="text-2xl font-bold">{state.subjects.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Trophy className="h-8 w-8 opacity-80" />
              <div>
                <p className="text-sm opacity-90">Current CGPA</p>
                <p className="text-2xl font-bold">{stats.cgpa.toFixed(2)}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <BarChart3 className="h-8 w-8 opacity-80" />
              <div>
                <p className="text-sm opacity-90">Avg Percentage</p>
                <p className="text-2xl font-bold">
                  {stats.averagePercentage.toFixed(1)}%
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-500 to-orange-600 text-white">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Users className="h-8 w-8 opacity-80" />
              <div>
                <p className="text-sm opacity-90">Total Credits</p>
                <p className="text-2xl font-bold">{stats.totalCredits}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5" />
            Quick Actions
          </CardTitle>
          <CardDescription>
            Manage your semesters and academic data
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {/* Main Actions */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Button
                className="h-auto p-4 flex flex-col items-center gap-2"
                onClick={() =>
                  setState((prev) => ({ ...prev, currentView: "setup" }))
                }
              >
                <Plus className="h-6 w-6" />
                <div className="text-center">
                  <div className="font-medium">Setup New Semester</div>
                  <div className="text-xs opacity-80">
                    Configure subjects and assessments
                  </div>
                </div>
              </Button>

              <Button
                variant="outline"
                className="h-auto p-4 flex flex-col items-center gap-2"
                onClick={() =>
                  setState((prev) => ({ ...prev, currentView: "assessment" }))
                }
                disabled={state.subjects.length === 0}
              >
                <ClipboardList className="h-6 w-6" />
                <div className="text-center">
                  <div className="font-medium">Enter Marks</div>
                  <div className="text-xs opacity-80">
                    Input assessment scores
                  </div>
                </div>
              </Button>

              <Button
                variant="outline"
                className="h-auto p-4 flex flex-col items-center gap-2"
                onClick={() =>
                  setState((prev) => ({ ...prev, currentView: "history" }))
                }
              >
                <History className="h-6 w-6" />
                <div className="text-center">
                  <div className="font-medium">View History</div>
                  <div className="text-xs opacity-80">
                    Past semester records
                  </div>
                </div>
              </Button>
            </div>

            {/* Semester Quick Setup */}
            <div>
              <h4 className="font-medium mb-3 text-sm text-muted-foreground">
                Quick Semester Setup
              </h4>
              <div className="flex gap-2">
                {Array.from({ length: 8 }, (_, i) => {
                  const semesterNum = i + 1;
                  const isCompleted = state.history.some(
                    (h) => h.semester === `Semester ${semesterNum}`,
                  );

                  return (
                    <Button
                      key={semesterNum}
                      variant={isCompleted ? "secondary" : "outline"}
                      size="sm"
                      className="relative"
                      onClick={() => {
                        setState((prev) => ({
                          ...prev,
                          currentSemesterNumber: semesterNum,
                          currentView: "setup",
                        }));
                      }}
                      disabled={isCompleted}
                    >
                      {isCompleted && <CheckCircle className="h-3 w-3 mr-1" />}
                      Sem {semesterNum}
                      {isCompleted && (
                        <span className="absolute -top-1 -right-1 h-2 w-2 bg-green-500 rounded-full"></span>
                      )}
                    </Button>
                  );
                })}
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                Click on any semester to set up subjects and marks. Completed
                semesters are marked with ✓
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Semester Progress Overview */}
      {state.history.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              Semester Progress Overview
            </CardTitle>
            <CardDescription>
              Your academic progress across all completed semesters
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4">
              {/* Semester breakdown */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {Array.from({ length: 8 }, (_, i) => {
                  const semesterNum = i + 1;
                  const semesterData = state.history.find(
                    (h) => h.semester === `Semester ${semesterNum}`,
                  );

                  if (!semesterData) {
                    return (
                      <div
                        key={semesterNum}
                        className="p-4 border-2 border-dashed border-gray-200 rounded-lg text-center"
                      >
                        <div className="text-gray-400 mb-2">
                          <BookOpen className="h-6 w-6 mx-auto" />
                        </div>
                        <p className="text-sm font-medium text-gray-500">
                          Semester {semesterNum}
                        </p>
                        <p className="text-xs text-gray-400">Not started</p>
                      </div>
                    );
                  }

                  return (
                    <div
                      key={semesterNum}
                      className="p-4 bg-gradient-to-br from-indigo-50 to-purple-50 border border-indigo-200 rounded-lg"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-indigo-700">
                          Semester {semesterNum}
                        </span>
                        <CheckCircle className="h-4 w-4 text-green-500" />
                      </div>
                      <div className="space-y-1">
                        <p className="text-lg font-bold text-indigo-900">
                          {semesterData.cgpa.toFixed(2)} CGPA
                        </p>
                        <p className="text-sm text-indigo-600">
                          {semesterData.percentage.toFixed(1)}%
                        </p>
                        <p className="text-xs text-indigo-500">
                          {semesterData.subjects.length} subjects •{" "}
                          {semesterData.totalCredits} credits
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Overall progression */}
              <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                <h4 className="font-medium mb-3">Academic Progression</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-green-600">
                      {state.history.length > 0
                        ? (
                            state.history.reduce((sum, h) => sum + h.cgpa, 0) /
                            state.history.length
                          ).toFixed(2)
                        : "0.00"}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Overall CGPA
                    </p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-blue-600">
                      {state.history.length}/8
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Semesters Completed
                    </p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-purple-600">
                      {state.history.reduce(
                        (sum, h) => sum + h.totalCredits,
                        0,
                      )}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Total Credits Earned
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Recent Activity */}
      {state.history.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Recent Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {state.history.slice(0, 3).map((entry) => (
                <div
                  key={entry.id}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    <div className="bg-indigo-100 p-2 rounded-lg">
                      <BookMarked className="h-4 w-4 text-indigo-600" />
                    </div>
                    <div>
                      <p className="font-medium">{entry.semester}</p>
                      <p className="text-sm text-muted-foreground">
                        {entry.date}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-indigo-600">
                      {entry.cgpa.toFixed(2)} CGPA
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {entry.subjects.length} subjects
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );

  const renderSetup = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Setup Semester</h2>
          <p className="text-muted-foreground">
            Configure your subjects and credits
          </p>
        </div>
        <Button variant="outline" onClick={resetSystem}>
          <RotateCcw className="h-4 w-4 mr-2" />
          Reset
        </Button>
      </div>

      {state.totalSubjects === 0 ? (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5" />
              Setup New Semester
            </CardTitle>
            <CardDescription>
              Select which semester and enter the number of subjects
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="semester-select">Semester Number</Label>
                <Select
                  value={state.currentSemesterNumber.toString()}
                  onValueChange={(value) =>
                    setState((prev) => ({
                      ...prev,
                      currentSemesterNumber: parseInt(value),
                    }))
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select semester" />
                  </SelectTrigger>
                  <SelectContent>
                    {Array.from({ length: 8 }, (_, i) => {
                      const semesterNum = i + 1;
                      const isCompleted = state.history.some(
                        (h) => h.semester === `Semester ${semesterNum}`,
                      );
                      return (
                        <SelectItem
                          key={semesterNum}
                          value={semesterNum.toString()}
                        >
                          Semester {semesterNum}{" "}
                          {isCompleted ? "(✓ Completed)" : ""}
                        </SelectItem>
                      );
                    })}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="subject-count">Number of Subjects</Label>
                <Input
                  id="subject-count"
                  type="number"
                  min="1"
                  max="10"
                  placeholder="e.g., 5"
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      const count = parseInt(
                        (e.target as HTMLInputElement).value,
                      );
                      if (count > 0 && count <= 10) {
                        initializeSubjects(count, state.currentSemesterNumber);
                      }
                    }
                  }}
                />
              </div>
            </div>
            <Button
              onClick={() => {
                const input = document.getElementById(
                  "subject-count",
                ) as HTMLInputElement;
                const count = parseInt(input.value);
                if (count > 0 && count <= 10) {
                  initializeSubjects(count, state.currentSemesterNumber);
                }
              }}
              className="w-full"
            >
              Setup Semester {state.currentSemesterNumber} (
              {(document.getElementById("subject-count") as HTMLInputElement | null)?.value || "0"} subjects)
            </Button>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardHeader>
            <CardTitle>
              Semester {state.currentSemesterNumber} - Subject Configuration (
              {state.totalSubjects} subjects)
            </CardTitle>
            <CardDescription>
              Enter subject names and credit hours for Semester{" "}
              {state.currentSemesterNumber}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {state.subjects.map((subject, index) => (
                <div
                  key={subject.id}
                  className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 border rounded-lg"
                >
                  <div className="md:col-span-2">
                    <Label htmlFor={`subject-name-${index}`}>
                      Subject {index + 1} Name
                    </Label>
                    <Input
                      id={`subject-name-${index}`}
                      placeholder="e.g., Data Structures"
                      value={subject.name}
                      onChange={(e) =>
                        updateSubject(index, "name", e.target.value)
                      }
                    />
                  </div>
                  <div>
                    <Label htmlFor={`credits-${index}`}>Credits</Label>
                    <Select
                      value={subject.credits.toString()}
                      onValueChange={(value) =>
                        updateSubject(index, "credits", parseInt(value))
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {[1, 2, 3, 4, 5, 6].map((credit) => (
                          <SelectItem key={credit} value={credit.toString()}>
                            {credit} Credit{credit > 1 ? "s" : ""}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              ))}

              <div className="flex gap-4 pt-4">
                <Button
                  onClick={() =>
                    setState((prev) => ({
                      ...prev,
                      currentView: "assessment",
                      currentStep: "assessments",
                    }))
                  }
                  disabled={state.subjects.some((s) => !s.name.trim())}
                  className="flex-1"
                >
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Proceed to Assessments
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );

  const renderAssessment = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">
            Semester {state.currentSemesterNumber} - Assessment Marks
          </h2>
          <p className="text-muted-foreground">
            Enter marks for Unit Tests and Final Exam
          </p>
        </div>
        <Button
          onClick={calculateSemesterResults}
          disabled={state.subjects.some(
            (s) =>
              s.assessment.unitTest1 === 0 ||
              s.assessment.unitTest2 === 0 ||
              s.assessment.finalExam === 0,
          )}
        >
          <Calculator className="h-4 w-4 mr-2" />
          Calculate Results
        </Button>
      </div>

      {/* Progress Bar */}
      {state.isCalculating && (
        <Card className="border-indigo-200 bg-gradient-to-r from-indigo-50 to-purple-50">
          <CardContent className="p-4">
            <div className="flex items-center gap-3 mb-2">
              <Target className="h-5 w-5 text-indigo-600" />
              <span className="font-medium text-indigo-900">
                Processing Assessments...
              </span>
            </div>
            <Progress value={state.calculationProgress} className="h-2" />
            <p className="text-sm text-indigo-600 mt-2">
              {state.calculationProgress < 100
                ? `${state.calculationProgress}%`
                : "Complete!"}
            </p>
          </CardContent>
        </Card>
      )}

      {/* Assessment Tables */}
      <div className="grid gap-6">
        {state.subjects.map((subject, index) => (
          <Card key={subject.id}>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>
                  {subject.name} ({subject.credits} credits)
                </span>
                <div className="text-sm text-muted-foreground">
                  Grade:{" "}
                  <span className="font-bold text-indigo-600">
                    {subject.grade || "Not Calculated"}
                  </span>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Assessment Type</TableHead>
                    <TableHead className="text-center">Max Marks</TableHead>
                    <TableHead className="text-center">
                      Obtained Marks
                    </TableHead>
                    <TableHead className="text-center">Weightage</TableHead>
                    <TableHead className="text-center">
                      Weighted Score
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-medium">Unit Test 1</TableCell>
                    <TableCell className="text-center">100</TableCell>
                    <TableCell className="text-center">
                      <Input
                        type="number"
                        min="0"
                        max="100"
                        value={subject.assessment.unitTest1}
                        onChange={(e) =>
                          updateAssessment(
                            index,
                            "unitTest1",
                            parseFloat(e.target.value) || 0,
                          )
                        }
                        className="w-20 text-center"
                      />
                    </TableCell>
                    <TableCell className="text-center">20%</TableCell>
                    <TableCell className="text-center">
                      {(
                        subject.assessment.unitTest1 *
                        assessmentWeights.unitTest1
                      ).toFixed(1)}
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Unit Test 2</TableCell>
                    <TableCell className="text-center">100</TableCell>
                    <TableCell className="text-center">
                      <Input
                        type="number"
                        min="0"
                        max="100"
                        value={subject.assessment.unitTest2}
                        onChange={(e) =>
                          updateAssessment(
                            index,
                            "unitTest2",
                            parseFloat(e.target.value) || 0,
                          )
                        }
                        className="w-20 text-center"
                      />
                    </TableCell>
                    <TableCell className="text-center">20%</TableCell>
                    <TableCell className="text-center">
                      {(
                        subject.assessment.unitTest2 *
                        assessmentWeights.unitTest2
                      ).toFixed(1)}
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">
                      Final Exam (Semester)
                    </TableCell>
                    <TableCell className="text-center">100</TableCell>
                    <TableCell className="text-center">
                      <Input
                        type="number"
                        min="0"
                        max="100"
                        value={subject.assessment.finalExam}
                        onChange={(e) =>
                          updateAssessment(
                            index,
                            "finalExam",
                            parseFloat(e.target.value) || 0,
                          )
                        }
                        className="w-20 text-center"
                      />
                    </TableCell>
                    <TableCell className="text-center">60%</TableCell>
                    <TableCell className="text-center">
                      {(
                        subject.assessment.finalExam *
                        assessmentWeights.finalExam
                      ).toFixed(1)}
                    </TableCell>
                  </TableRow>
                  <TableRow className="border-t-2 border-gray-200 bg-gray-50">
                    <TableCell className="font-bold">Total</TableCell>
                    <TableCell className="text-center font-bold">100</TableCell>
                    <TableCell className="text-center font-bold">-</TableCell>
                    <TableCell className="text-center font-bold">
                      100%
                    </TableCell>
                    <TableCell className="text-center font-bold text-indigo-600">
                      {subject.totalMarks.toFixed(1)}%
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );

  const renderResults = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">
            Semester {state.currentSemesterNumber} Results
          </h2>
          <p className="text-muted-foreground">
            Complete grade report and CGPA calculation
          </p>
        </div>
        <div className="flex gap-2">
          <Button onClick={exportReportCard} variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
          <Button onClick={saveToHistory}>
            <Save className="h-4 w-4 mr-2" />
            Save to History
          </Button>
        </div>
      </div>

      {/* Overall Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
          <CardContent className="p-6 text-center">
            <Trophy className="h-12 w-12 mx-auto mb-2 opacity-80" />
            <h3 className="text-lg font-semibold mb-1">Semester CGPA</h3>
            <p className="text-4xl font-bold">{stats.cgpa.toFixed(2)}</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <CardContent className="p-6 text-center">
            <BarChart3 className="h-12 w-12 mx-auto mb-2 opacity-80" />
            <h3 className="text-lg font-semibold mb-1">Average %</h3>
            <p className="text-4xl font-bold">
              {stats.averagePercentage.toFixed(1)}%
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white">
          <CardContent className="p-6 text-center">
            <BookOpen className="h-12 w-12 mx-auto mb-2 opacity-80" />
            <h3 className="text-lg font-semibold mb-1">Total Credits</h3>
            <p className="text-4xl font-bold">{stats.totalCredits}</p>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Grade Table */}
      <Card>
        <CardHeader>
          <CardTitle>Detailed Grade Report</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Subject</TableHead>
                <TableHead className="text-center">Credits</TableHead>
                <TableHead className="text-center">UT1 (20%)</TableHead>
                <TableHead className="text-center">UT2 (20%)</TableHead>
                <TableHead className="text-center">Final (60%)</TableHead>
                <TableHead className="text-center">Total %</TableHead>
                <TableHead className="text-center">Grade</TableHead>
                <TableHead className="text-center">Grade Points</TableHead>
                <TableHead className="text-center">Quality Points</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {state.subjects.map((subject) => (
                <TableRow key={subject.id}>
                  <TableCell className="font-medium">{subject.name}</TableCell>
                  <TableCell className="text-center">
                    {subject.credits}
                  </TableCell>
                  <TableCell className="text-center">
                    {subject.assessment.unitTest1}
                  </TableCell>
                  <TableCell className="text-center">
                    {subject.assessment.unitTest2}
                  </TableCell>
                  <TableCell className="text-center">
                    {subject.assessment.finalExam}
                  </TableCell>
                  <TableCell className="text-center font-bold">
                    {subject.percentage.toFixed(1)}%
                  </TableCell>
                  <TableCell className="text-center">
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
                      {subject.grade}
                    </span>
                  </TableCell>
                  <TableCell className="text-center">
                    {subject.gradePoints.toFixed(1)}
                  </TableCell>
                  <TableCell className="text-center">
                    {(subject.gradePoints * subject.credits).toFixed(2)}
                  </TableCell>
                </TableRow>
              ))}
              <TableRow className="border-t-2 border-gray-200 bg-gray-50">
                <TableCell className="font-bold">TOTAL</TableCell>
                <TableCell className="text-center font-bold">
                  {stats.totalCredits}
                </TableCell>
                <TableCell className="text-center">-</TableCell>
                <TableCell className="text-center">-</TableCell>
                <TableCell className="text-center">-</TableCell>
                <TableCell className="text-center font-bold">
                  {stats.averagePercentage.toFixed(1)}%
                </TableCell>
                <TableCell className="text-center">-</TableCell>
                <TableCell className="text-center font-bold text-green-600">
                  {stats.cgpa.toFixed(2)}
                </TableCell>
                <TableCell className="text-center font-bold">
                  {state.subjects
                    .reduce((sum, s) => sum + s.gradePoints * s.credits, 0)
                    .toFixed(2)}
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );

  const renderHistory = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Academic History</h2>
          <p className="text-muted-foreground">
            Your semester records and progress tracking
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Award className="h-5 w-5 text-yellow-500" />
          <span className="text-sm">
            {state.history.length} semester
            {state.history.length !== 1 ? "s" : ""} recorded
          </span>
        </div>
      </div>

      {/* Performance Overview */}
      {state.history.length > 0 && (
        <div className="grid gap-4 md:grid-cols-3">
          <Card className="bg-gradient-to-br from-green-500 to-emerald-600 text-white">
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <Trophy className="h-6 w-6" />
                <div>
                  <p className="text-sm opacity-90">Best CGPA</p>
                  <p className="text-2xl font-bold">
                    {getBestCGPA().toFixed(2)}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-500 to-red-500 text-white">
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <TrendingDown className="h-6 w-6" />
                <div>
                  <p className="text-sm opacity-90">Lowest CGPA</p>
                  <p className="text-2xl font-bold">
                    {getWorstCGPA().toFixed(2)}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-blue-500 to-indigo-600 text-white">
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <BarChart3 className="h-6 w-6" />
                <div>
                  <p className="text-sm opacity-90">Average CGPA</p>
                  <p className="text-2xl font-bold">
                    {(
                      state.history.reduce((sum, h) => sum + h.cgpa, 0) /
                      state.history.length
                    ).toFixed(2)}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {state.history.length === 0 ? (
        <Card className="text-center p-8">
          <FileText className="h-12 w-12 mx-auto text-gray-400 mb-4" />
          <h3 className="text-lg font-semibold mb-2">No History Yet</h3>
          <p className="text-muted-foreground">
            Complete semester assessments and save results to build your
            academic history
          </p>
        </Card>
      ) : (
        <div className="space-y-6">
          {/* Semester Timeline */}
          <Card>
            <CardHeader>
              <CardTitle>Academic Timeline</CardTitle>
              <CardDescription>
                Your semester progression at a glance
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {Array.from({ length: 8 }, (_, i) => {
                  const semesterNum = i + 1;
                  const semesterData = state.history.find(
                    (h) => h.semester === `Semester ${semesterNum}`,
                  );

                  return (
                    <div
                      key={semesterNum}
                      className={`p-4 rounded-lg border-2 ${
                        semesterData
                          ? "bg-gradient-to-br from-green-50 to-emerald-50 border-green-200"
                          : "bg-gray-50 border-gray-200 border-dashed"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span
                          className={`text-sm font-medium ${
                            semesterData ? "text-green-700" : "text-gray-400"
                          }`}
                        >
                          Semester {semesterNum}
                        </span>
                        {semesterData ? (
                          <CheckCircle className="h-4 w-4 text-green-500" />
                        ) : (
                          <div className="h-4 w-4 rounded-full border-2 border-gray-300"></div>
                        )}
                      </div>
                      {semesterData ? (
                        <div className="space-y-1">
                          <p className="text-lg font-bold text-green-900">
                            {semesterData.cgpa.toFixed(2)}
                          </p>
                          <p className="text-sm text-green-600">
                            {semesterData.percentage.toFixed(1)}%
                          </p>
                          <p className="text-xs text-green-500">
                            {semesterData.totalCredits} credits
                          </p>
                        </div>
                      ) : (
                        <div className="space-y-1">
                          <p className="text-sm text-gray-400">Not completed</p>
                          <Button
                            size="sm"
                            variant="ghost"
                            className="text-xs h-6 w-full"
                            onClick={() =>
                              setState((prev) => ({
                                ...prev,
                                currentSemesterNumber: semesterNum,
                                currentView: "setup",
                              }))
                            }
                          >
                            Setup
                          </Button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Detailed Semester Records */}
          <div className="grid gap-4">
            {state.history
              .sort((a, b) => {
                const semA = parseInt(a.semester.split(" ")[1]) || 0;
                const semB = parseInt(b.semester.split(" ")[1]) || 0;
                return semA - semB;
              })
              .map((entry, index) => (
                <Card key={entry.id} className="shadow-lg">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="bg-indigo-100 p-2 rounded-lg">
                          <Calendar className="h-5 w-5 text-indigo-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold flex items-center gap-2">
                            {entry.semester}
                            <span className="text-xs bg-indigo-100 text-indigo-800 px-2 py-1 rounded-full">
                              #{index + 1}
                            </span>
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            Completed on {entry.date}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <p className="text-2xl font-bold text-indigo-600">
                            {entry.cgpa.toFixed(2)} CGPA
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {entry.totalCredits} credits •{" "}
                            {entry.percentage.toFixed(1)}%
                          </p>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() =>
                            setState((prev) => ({
                              ...prev,
                              history: prev.history.filter(
                                (h) => h.id !== entry.id,
                              ),
                            }))
                          }
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>

                    {/* Subject breakdown */}
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <BookOpen className="h-4 w-4 text-gray-500" />
                        <span className="text-sm font-medium">
                          Subject Performance:
                        </span>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                        {entry.subjects.map((subject, idx) => (
                          <div
                            key={idx}
                            className="flex items-center justify-between p-2 bg-gray-50 rounded text-sm"
                          >
                            <span className="truncate">{subject.name}</span>
                            <div className="flex items-center gap-1 ml-2">
                              <span
                                className={`px-1.5 py-0.5 rounded text-xs font-medium ${
                                  subject.grade === "A+" ||
                                  subject.grade === "A"
                                    ? "bg-green-100 text-green-800"
                                    : subject.grade === "B+" ||
                                        subject.grade === "B"
                                      ? "bg-blue-100 text-blue-800"
                                      : subject.grade === "C+" ||
                                          subject.grade === "C"
                                        ? "bg-yellow-100 text-yellow-800"
                                        : "bg-red-100 text-red-800"
                                }`}
                              >
                                {subject.grade}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
          </div>
        </div>
      )}
    </div>
  );

  // Course options for the combobox
  const courseOptions: ComboboxOption[] = [
    {
      value: "B.Tech Computer Engineering",
      label: "B.Tech Computer Engineering",
    },
    { value: "B.Tech Computer Science", label: "B.Tech Computer Science" },
    {
      value: "B.Tech Information Technology",
      label: "B.Tech Information Technology",
    },
    {
      value: "B.Tech Electronics & Communication",
      label: "B.Tech Electronics & Communication",
    },
    {
      value: "B.Tech Mechanical Engineering",
      label: "B.Tech Mechanical Engineering",
    },
    { value: "B.Tech Civil Engineering", label: "B.Tech Civil Engineering" },
    {
      value: "B.Tech Electrical Engineering",
      label: "B.Tech Electrical Engineering",
    },
    {
      value: "B.Tech Chemical Engineering",
      label: "B.Tech Chemical Engineering",
    },
    {
      value: "B.Tech Aerospace Engineering",
      label: "B.Tech Aerospace Engineering",
    },
    {
      value: "B.Tech Software Engineering",
      label: "B.Tech Software Engineering",
    },
    { value: "B.Sc Computer Science", label: "B.Sc Computer Science" },
    { value: "B.Sc Computer Engineering", label: "B.Sc Computer Engineering" },
    {
      value: "B.Sc Information Technology",
      label: "B.Sc Information Technology",
    },
    { value: "B.Sc Mathematics", label: "B.Sc Mathematics" },
    { value: "B.Sc Physics", label: "B.Sc Physics" },
    { value: "B.Sc Chemistry", label: "B.Sc Chemistry" },
    { value: "B.Com General", label: "B.Com General" },
    { value: "B.Com Honours", label: "B.Com Honours" },
    { value: "BBA", label: "BBA (Bachelor of Business Administration)" },
    { value: "BCA", label: "BCA (Bachelor of Computer Applications)" },
    {
      value: "M.Tech Computer Engineering",
      label: "M.Tech Computer Engineering",
    },
    { value: "M.Tech Computer Science", label: "M.Tech Computer Science" },
    {
      value: "M.Tech Information Technology",
      label: "M.Tech Information Technology",
    },
    { value: "MBA", label: "MBA (Master of Business Administration)" },
    { value: "MCA", label: "MCA (Master of Computer Applications)" },
    { value: "M.Sc Computer Science", label: "M.Sc Computer Science" },
    { value: "M.Sc Computer Engineering", label: "M.Sc Computer Engineering" },
    { value: "Other", label: "Other" },
  ];

  const renderProfile = () => (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Student Profile</h2>
        <p className="text-muted-foreground">
          Manage your academic information and settings
        </p>
      </div>

      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="h-5 w-5" />
            Personal Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="student-name">Full Name</Label>
              <Input
                id="student-name"
                placeholder="Enter your full name"
                value={state.profile.name}
                onChange={(e) =>
                  setState((prev) => ({
                    ...prev,
                    profile: { ...prev.profile, name: e.target.value },
                  }))
                }
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="roll-number">Roll Number</Label>
              <Input
                id="roll-number"
                placeholder="Enter roll number"
                value={state.profile.rollNumber}
                onChange={(e) =>
                  setState((prev) => ({
                    ...prev,
                    profile: { ...prev.profile, rollNumber: e.target.value },
                  }))
                }
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="enrollment">Enrollment Number</Label>
              <Input
                id="enrollment"
                placeholder="Enter enrollment number"
                value={state.profile.enrollment}
                onChange={(e) =>
                  setState((prev) => ({
                    ...prev,
                    profile: { ...prev.profile, enrollment: e.target.value },
                  }))
                }
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="class">Class/Course</Label>
              <Combobox
                options={courseOptions}
                value={state.profile.class}
                onValueChange={(value) =>
                  setState((prev) => ({
                    ...prev,
                    profile: { ...prev.profile, class: value },
                  }))
                }
                placeholder="Select your course"
                searchPlaceholder="Search courses (e.g., 'computer')..."
                emptyText="No course found."
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="semester">Current Semester</Label>
              <Select
                value={
                  state.profile.semester ||
                  `Semester ${state.currentSemesterNumber}`
                }
                onValueChange={(value) => {
                  const semesterNum = parseInt(value.split(" ")[1]);
                  setState((prev) => ({
                    ...prev,
                    profile: { ...prev.profile, semester: value },
                    currentSemesterNumber: isNaN(semesterNum)
                      ? prev.currentSemesterNumber
                      : semesterNum,
                  }));
                }}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select semester" />
                </SelectTrigger>
                <SelectContent>
                  {Array.from({ length: 8 }, (_, i) => {
                    const semesterNum = i + 1;
                    const isCompleted = state.history.some(
                      (h) => h.semester === `Semester ${semesterNum}`,
                    );
                    return (
                      <SelectItem
                        key={semesterNum}
                        value={`Semester ${semesterNum}`}
                      >
                        Semester {semesterNum}{" "}
                        {isCompleted ? "(✓ Completed)" : ""}
                      </SelectItem>
                    );
                  })}
                  <SelectItem value="Completed All Semesters">
                    Completed All Semesters
                  </SelectItem>
                </SelectContent>
              </Select>
              <p className="text-xs text-muted-foreground">
                This reflects the semester you're currently working on or
                planning to start next.
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="session">Academic Session</Label>
              <Input
                id="session"
                placeholder="e.g., 2023-2024"
                value={state.profile.session}
                onChange={(e) =>
                  setState((prev) => ({
                    ...prev,
                    profile: { ...prev.profile, session: e.target.value },
                  }))
                }
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Academic Statistics */}
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5" />
            Academic Overview
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-4">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <p className="text-2xl font-bold text-blue-600">
                {state.history.length}
              </p>
              <p className="text-sm text-blue-800">Completed Semesters</p>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <p className="text-2xl font-bold text-green-600">
                {getBestCGPA().toFixed(2)}
              </p>
              <p className="text-sm text-green-800">Best CGPA</p>
            </div>
            <div className="text-center p-4 bg-orange-50 rounded-lg">
              <p className="text-2xl font-bold text-orange-600">
                {state.history.length > 0
                  ? (
                      state.history.reduce(
                        (sum, h) => sum + h.totalCredits,
                        0,
                      ) / state.history.length
                    ).toFixed(1)
                  : "0"}
              </p>
              <p className="text-sm text-orange-800">Avg Credits/Semester</p>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <p className="text-2xl font-bold text-purple-600">
                {state.history.reduce((sum, h) => sum + h.totalCredits, 0)}
              </p>
              <p className="text-sm text-purple-800">Total Credits Completed</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <SidebarProvider>
      <div className="min-h-screen w-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex">
         <Sidebar>
           <SidebarHeader className="border-b border-sidebar-border">
             <div className="flex items-center gap-2 px-2 py-2">
               <School className="h-8 w-8 text-indigo-600" />
               <div>
                 <h1 className="text-lg font-bold">Grade Pro</h1>
                 <p className="text-xs text-muted-foreground">
                   Semester Grade System
                 </p>
               </div>
             </div>
           </SidebarHeader>
 
           <SidebarContent>
             <SidebarGroup>
               <SidebarGroupLabel>Navigation</SidebarGroupLabel>
               <SidebarGroupContent>
                 <SidebarMenu>
                   {sidebarItems.map((item) => (
                     <SidebarMenuItem key={item.view}>
                       <SidebarMenuButton
                         isActive={item.isActive}
                         onClick={() =>
                           !item.disabled &&
                           setState((prev) => ({
                             ...prev,
                             currentView: item.view,
                           }))
                         }
                         className={
                           item.disabled ? "opacity-50 cursor-not-allowed" : ""
                         }
                       >
                         <item.icon className="h-4 w-4" />
                         <span>{item.title}</span>
                         {item.badge && (
                           <span className="ml-auto bg-indigo-100 text-indigo-800 text-xs px-2 py-1 rounded-full">
                             {item.badge}
                           </span>
                         )}
                         {item.disabled && (
                           <AlertCircle className="h-3 w-3 ml-auto text-yellow-500" />
                         )}
                       </SidebarMenuButton>
                     </SidebarMenuItem>
                   ))}
                 </SidebarMenu>
               </SidebarGroupContent>
             </SidebarGroup>
           </SidebarContent>
 
           <SidebarFooter className="border-t border-sidebar-border">
             <div className="p-2 text-xs text-muted-foreground">
               <div className="flex items-center gap-2 mb-1">
                 <User className="h-3 w-3" />
                 <span className="truncate">
                   {state.profile.name || "Student"}
                 </span>
               </div>
               {state.profile.rollNumber && (
                 <div className="flex items-center gap-2">
                   <BookOpen className="h-3 w-3" />
                   <span className="truncate">
                     Roll: {state.profile.rollNumber}
                   </span>
                 </div>
               )}
             </div>
           </SidebarFooter>
           <SidebarRail />
         </Sidebar>
 
        <div className="flex-1 min-w-0 w-full flex flex-col min-h-screen">
           <header className="flex h-16 shrink-0 items-center gap-2 border-b bg-white/80 backdrop-blur-sm px-4">
             <SidebarTrigger className="-ml-1" />
             <div className="flex items-center gap-2">
               <h1 className="text-xl font-semibold">
                 {state.currentView === "dashboard" && "Academic Dashboard"}
                 {state.currentView === "setup" && "Subject Setup"}
                 {state.currentView === "assessment" && "Assessment Entry"}
                 {state.currentView === "results" && "Semester Results"}
                 {state.currentView === "history" && "Academic History"}
                 {state.currentView === "profile" && "Student Profile"}
               </h1>
             </div>
           </header>
 
          <main className="flex-1 min-w-0 w-full p-6 lg:p-8 overflow-auto">
             {state.currentView === "dashboard" && renderDashboard()}
             {state.currentView === "setup" && renderSetup()}
             {state.currentView === "assessment" && renderAssessment()}
             {state.currentView === "results" && renderResults()}
             {state.currentView === "history" && renderHistory()}
             {state.currentView === "profile" && renderProfile()}
           </main>
         </div>
       </div>
     </SidebarProvider>
   );
 }
