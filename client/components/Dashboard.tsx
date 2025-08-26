import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  GraduationCap,
  BookOpen,
  Trophy,
  BarChart3,
  Users,
  Target,
  Plus,
  ClipboardList,
  History,
  Calendar,
  CheckCircle,
  BookMarked,
  Edit,
} from "lucide-react";
import { AppState, Subject } from "./types";

interface DashboardProps {
  state: AppState;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
}

export default function Dashboard({ state, setState }: DashboardProps) {
  const getSemesterStats = () => {
    // Current semester stats
    const currentTotalCredits = state.subjects.reduce(
      (sum, subject) => sum + subject.credits,
      0,
    );
    const totalSubjects = state.subjects.length;
    const currentTotalQualityPoints = state.subjects.reduce(
      (sum, subject) => sum + subject.gradePoints * subject.credits,
      0,
    );
    const currentCgpa = currentTotalCredits > 0 ? currentTotalQualityPoints / currentTotalCredits : 0;
    const currentAveragePercentage =
      state.subjects.length > 0
        ? state.subjects.reduce((sum, subject) => sum + subject.percentage, 0) /
          state.subjects.length
        : 0;

    // Overall academic history stats
    const historyTotalCredits = state.history.reduce((sum, entry) => sum + entry.totalCredits, 0);
    const historyTotalQualityPoints = state.history.reduce((sum, entry) => sum + (entry.cgpa * entry.totalCredits), 0);
    const overallCgpa = historyTotalCredits > 0 ? historyTotalQualityPoints / historyTotalCredits : 0;
    const overallAveragePercentage = state.history.length > 0 
      ? state.history.reduce((sum, entry) => sum + entry.percentage, 0) / state.history.length 
      : 0;

    return { 
      currentTotalCredits, 
      currentCgpa, 
      currentAveragePercentage,
      historyTotalCredits,
      overallCgpa,
      overallAveragePercentage,
      totalSubjects
    };
  };

  const totalSubjectStats = state.history.reduce(
  (sum, h) => sum + h.subjects.length,
  0
) + state.subjects.length;

  const stats = getSemesterStats();

  return (
    <div className="space-y-6">
      {/* Student Info Header */}
      <Card className="neo-card bg-gray-800 border-2 border-gray-700 shadow-xl">
        <CardContent className="p-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="bg-indigo-600/20 p-4 rounded-full border border-indigo-500/30 shadow-lg">
                <GraduationCap className="h-8 w-8 text-indigo-400" />
              </div>
              <div className="flex-1">
                <h1 className="text-2xl lg:text-3xl font-bold text-gray-100">
                  {state.profile.name || "Student Name"}
                </h1>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-3 text-sm">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-indigo-400">Roll:</span>
                    <span className="text-gray-300">{state.profile.rollNumber || "Not Set"}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-indigo-400">Class:</span>
                    <span className="text-gray-300">{state.profile.class || "Not Set"}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-indigo-400">Semester:</span>
                    <span className="text-gray-300">{state.profile.semester || "Not Set"}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-indigo-400">Session:</span>
                    <span className="text-gray-300">{state.profile.session || "Not Set"}</span>
                  </div>
                </div>
              </div>
            </div>
            <Button
              variant="neo"
              onClick={() =>
                setState((prev) => ({ ...prev, currentView: "profile" }))
              }
              className="self-start lg:self-center min-w-[140px] whitespace-nowrap"
            >
              <Edit className="h-4 w-4 mr-2" />
              Edit Profile
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Overall Academic Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="neo-card bg-gray-800 border-2 border-gray-700 shadow-lg hover:shadow-xl transition-all duration-300">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="bg-indigo-600/20 p-2 rounded-lg border border-indigo-500/30">
                <BookOpen className="h-6 w-6 text-indigo-400" />
              </div>
              <div>
                <p className="text-sm text-gray-400 font-medium">Total Subjects</p>
                <p className="text-2xl font-bold text-gray-100">{totalSubjectStats}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="neo-card bg-gray-800 border-2 border-gray-700 shadow-lg hover:shadow-xl transition-all duration-300">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="bg-green-600/20 p-2 rounded-lg border border-green-500/30">
                <Trophy className="h-6 w-6 text-green-400" />
              </div>
              <div>
                <p className="text-sm text-gray-400 font-medium">Overall CGPA</p>
                <p className="text-2xl font-bold text-gray-100">{stats.overallCgpa.toFixed(2)}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="neo-card bg-gray-800 border-2 border-gray-700 shadow-lg hover:shadow-xl transition-all duration-300">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="bg-blue-600/20 p-2 rounded-lg border border-blue-500/30">
                <BarChart3 className="h-6 w-6 text-blue-400" />
              </div>
              <div>
                <p className="text-sm text-gray-400 font-medium">Overall Avg %</p>
                <p className="text-2xl font-bold text-gray-100">
                  {stats.overallAveragePercentage.toFixed(1)}%
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="neo-card bg-gray-800 border-2 border-gray-700 shadow-lg hover:shadow-xl transition-all duration-300">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="bg-purple-600/20 p-2 rounded-lg border border-purple-500/30">
                <Users className="h-6 w-6 text-purple-400" />
              </div>
              <div>
                <p className="text-sm text-gray-400 font-medium">Total Credits Earned</p>
                <p className="text-2xl font-bold text-gray-100">{stats.historyTotalCredits}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Current Semester Stats */}
      {state.subjects.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <Card className="neo-card bg-gray-800 border-2 border-gray-700 shadow-lg hover:shadow-xl transition-all duration-300">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="bg-yellow-600/20 p-2 rounded-lg border border-yellow-500/30">
                  <BookOpen className="h-6 w-6 text-yellow-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-400 font-medium">Current Subjects</p>
                  <p className="text-2xl font-bold text-gray-100">{state.subjects.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="neo-card bg-gray-800 border-2 border-gray-700 shadow-lg hover:shadow-xl transition-all duration-300">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="bg-orange-600/20 p-2 rounded-lg border border-orange-500/30">
                  <Trophy className="h-6 w-6 text-orange-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-400 font-medium">Current CGPA</p>
                  <p className="text-2xl font-bold text-gray-100">{stats.currentCgpa.toFixed(2)}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="neo-card bg-gray-800 border-2 border-gray-700 shadow-lg hover:shadow-xl transition-all duration-300">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="bg-pink-600/20 p-2 rounded-lg border border-pink-500/30">
                  <BarChart3 className="h-6 w-6 text-pink-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-400 font-medium">Current Avg %</p>
                  <p className="text-2xl font-bold text-gray-100">
                    {stats.currentAveragePercentage.toFixed(1)}%
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Quick Actions */}
      <Card className="neo-card border-2 border-gray-700 shadow-xl">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-gray-100">
            <div className="bg-indigo-600/20 p-2 rounded-lg border border-indigo-500/30">
              <Target className="h-5 w-5 text-indigo-400" />
            </div>
            Quick Actions
          </CardTitle>
          <CardDescription className="text-gray-400 font-medium">
            Manage your semesters and academic data
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {/* Main Actions */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Button
                variant="neo"
                className="h-auto p-6 flex flex-col items-center gap-3"
                onClick={() =>
                  setState((prev) => ({ ...prev, currentView: "setup" }))
                }
              >
                <div className="bg-indigo-500/20 p-3 rounded-full border border-indigo-400/30">
                  <Plus className="h-6 w-6 text-indigo-300" />
                </div>
                <div className="text-center">
                  <div className="font-bold text-white text-lg">Setup New Semester</div>
                  <div className="text-sm text-indigo-200 mt-1">
                    Configure subjects and assessments
                  </div>
                </div>
              </Button>

              <Button
                variant="outline"
                className="h-auto p-6 flex flex-col items-center gap-3"
                onClick={() =>
                  setState((prev) => ({ ...prev, currentView: "assessment" }))
                }
                disabled={state.subjects.length === 0}
              >
                <div className="bg-gray-600/20 p-3 rounded-full border border-gray-500/30">
                  <ClipboardList className="h-6 w-6 text-gray-300" />
                </div>
                <div className="text-center">
                  <div className="font-bold text-gray-100 text-lg">Enter Marks</div>
                  <div className="text-sm text-gray-400 mt-1">
                    Input assessment scores
                  </div>
                </div>
              </Button>

              <Button
                variant="outline"
                className="h-auto p-6 flex flex-col items-center gap-3"
                onClick={() =>
                  setState((prev) => ({ ...prev, currentView: "history" }))
                }
              >
                <div className="bg-gray-600/20 p-3 rounded-full border border-gray-500/30">
                  <History className="h-6 w-6 text-gray-300" />
                </div>
                <div className="text-center">
                  <div className="font-bold text-gray-100 text-lg">View History</div>
                  <div className="text-sm text-gray-400 mt-1">
                    Past semester records
                  </div>
                </div>
              </Button>
            </div>

            {/* Semester Quick Setup - Mobile Optimized */}
            <div>
              <h4 className="font-bold mb-4 text-lg text-gray-100 flex items-center gap-2">
                <div className="bg-indigo-600/20 p-1.5 rounded-lg border border-indigo-500/30">
                  <BookOpen className="h-4 w-4 text-indigo-400" />
                </div>
                Quick Semester Setup
              </h4>
              
              {/* Mobile Grid Layout */}
              <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-2">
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
                      className={`relative h-12 px-2 text-xs font-medium transition-all duration-300 ${
                        isCompleted 
                          ? "bg-green-600/20 border-green-500/30 text-green-400" 
                          : "border-gray-600 hover:bg-gray-700"
                      }`}
                      onClick={() => {
                        setState((prev) => ({
                          ...prev,
                          currentSemesterNumber: semesterNum,
                          currentView: "setup",
                        }));
                      }}
                      disabled={isCompleted}
                    >
                      <div className="flex flex-col items-center gap-1">
                        {isCompleted && (
                          <CheckCircle className="h-3 w-3 text-green-400" />
                        )}
                        <span className="text-xs">Sem {semesterNum}</span>
                        {isCompleted && (
                          <span className="absolute -top-1 -right-1 h-2 w-2 bg-green-400 rounded-full shadow-sm"></span>
                        )}
                      </div>
                    </Button>
                  );
                })}
              </div>
              
              <p className="text-sm text-gray-400 mt-3 text-center">
                Click on any semester to set up subjects and marks. Completed semesters are marked with ✓
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Semester Progress Overview */}
      {state.history.length > 0 && (
        <Card className="neo-card border-2 border-gray-700 shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-gray-100">
              <div className="bg-indigo-600/20 p-2 rounded-lg border border-indigo-500/30">
                <BarChart3 className="h-5 w-5 text-indigo-400" />
              </div>
              Semester Progress Overview
            </CardTitle>
            <CardDescription className="text-gray-400 font-medium">
              Your academic progress across all completed semesters
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4">
              {/* Semester breakdown */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {Array.from({ length: 8 }, (_, i) => {
                  const semesterNum = i + 1;
                  const semesterData = state.history.find(
                    (h) => h.semester === `Semester ${semesterNum}`,
                  );

                  if (!semesterData) {
                    return (
                      <div
                        key={semesterNum}
                        className="p-4 border-2 border-dashed border-gray-600 rounded-2xl text-center bg-gray-800/50"
                      >
                        <div className="text-gray-500 mb-2">
                          <BookOpen className="h-6 w-6 mx-auto" />
                        </div>
                        <p className="text-sm font-medium text-gray-400">
                          Semester {semesterNum}
                        </p>
                        <p className="text-xs text-gray-500">Not started</p>
                      </div>
                    );
                  }

                  return (
                    <div
                      key={semesterNum}
                      className="p-4 neo-card bg-gray-800 border-2 border-indigo-500/30 shadow-lg hover:shadow-xl transition-all duration-300"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-bold text-indigo-400">
                          Semester {semesterNum}
                        </span>
                        <CheckCircle className="h-4 w-4 text-green-400" />
                      </div>
                      <div className="space-y-1">
                        <p className="text-lg font-bold text-gray-100">
                          {semesterData.cgpa.toFixed(2)} CGPA
                        </p>
                        <p className="text-sm text-indigo-400">
                          {semesterData.percentage.toFixed(1)}%
                        </p>
                        <p className="text-xs text-gray-400">
                          {semesterData.subjects.length} subjects •{" "}
                          {semesterData.totalCredits} credits
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Overall progression */}
              <div className="mt-6 p-6 neo-card bg-gray-800 border-2 border-gray-700 shadow-xl">
                <h4 className="font-bold mb-4 text-gray-100 text-lg">Academic Progression</h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div className="text-center">
                    <p className="text-3xl font-bold text-green-400">
                      {state.history.length > 0
                        ? (
                            state.history.reduce((sum, h) => sum + h.cgpa, 0) /
                            state.history.length
                          ).toFixed(2)
                        : "0.00"}
                    </p>
                    <p className="text-sm text-gray-400 font-medium mt-1">
                      Overall CGPA
                    </p>
                  </div>
                  <div className="text-center">
                    <p className="text-3xl font-bold text-indigo-400">
                      {state.history.length}/8
                    </p>
                    <p className="text-sm text-gray-400 font-medium mt-1">
                      Semesters Completed
                    </p>
                  </div>
                  <div className="text-center">
                    <p className="text-3xl font-bold text-blue-400">
                      {state.history.reduce(
                        (sum, h) => sum + h.totalCredits,
                        0,
                      )}
                    </p>
                    <p className="text-sm text-gray-400 font-medium mt-1">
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
        <Card className="neo-card border-2 border-gray-700 shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-gray-100">
              <div className="bg-indigo-600/20 p-2 rounded-lg border border-indigo-500/30">
                <Calendar className="h-5 w-5 text-indigo-400" />
              </div>
              Recent Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {state.history.slice(0, 3).map((entry) => (
                <div
                  key={entry.id}
                  className="flex items-center justify-between p-4 neo-card bg-gray-800 border border-gray-700 shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <div className="flex items-center gap-3">
                    <div className="bg-indigo-600/20 p-2 rounded-lg border border-indigo-500/30">
                      <BookMarked className="h-4 w-4 text-indigo-400" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-100">{entry.semester}</p>
                      <p className="text-sm text-gray-400">
                        {entry.date}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-indigo-400 text-lg">
                      {entry.cgpa.toFixed(2)} CGPA
                    </p>
                    <p className="text-sm text-gray-400">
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
}
