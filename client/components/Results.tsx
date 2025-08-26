import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Trophy, BarChart3, BookOpen, Download, Save } from "lucide-react";
import { AppState, SemesterData } from "./types";

interface ResultsProps {
  state: AppState;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
}

export default function Results({ state, setState }: ResultsProps) {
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

  const stats = getSemesterStats();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-100">
            Semester {state.currentSemesterNumber} Results
          </h2>
          <p className="text-gray-400">
            Complete grade report and CGPA calculation
          </p>
        </div>
        <div className="flex gap-2">
          <Button onClick={exportReportCard} variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-700">
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
          <Button onClick={saveToHistory} variant="neo">
            <Save className="h-4 w-4 mr-2" />
            Save to History
          </Button>
        </div>
      </div>

      {/* Overall Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="neo-card bg-green-600/20 border-2 border-green-500/30 shadow-xl">
          <CardContent className="p-6 text-center">
            <div className="bg-green-600/20 p-3 rounded-full border border-green-500/30 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
              <Trophy className="h-8 w-8 text-green-400" />
            </div>
            <h3 className="text-lg font-semibold mb-1 text-gray-100">Semester CGPA</h3>
            <p className="text-4xl font-bold text-green-400">{stats.cgpa.toFixed(2)}</p>
          </CardContent>
        </Card>

        <Card className="neo-card bg-blue-600/20 border-2 border-blue-500/30 shadow-xl">
          <CardContent className="p-6 text-center">
            <div className="bg-blue-600/20 p-3 rounded-full border border-blue-500/30 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
              <BarChart3 className="h-8 w-8 text-blue-400" />
            </div>
            <h3 className="text-lg font-semibold mb-1 text-gray-100">Average %</h3>
            <p className="text-4xl font-bold text-blue-400">
              {stats.averagePercentage.toFixed(1)}%
            </p>
          </CardContent>
        </Card>

        <Card className="neo-card bg-purple-600/20 border-2 border-purple-500/30 shadow-xl">
          <CardContent className="p-6 text-center">
            <div className="bg-purple-600/20 p-3 rounded-full border border-purple-500/30 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
              <BookOpen className="h-8 w-8 text-purple-400" />
            </div>
            <h3 className="text-lg font-semibold mb-1 text-gray-100">Total Credits</h3>
            <p className="text-4xl font-bold text-purple-400">{stats.totalCredits}</p>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Grade Table */}
      <Card className="neo-card shadow-xl">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-gray-100">
            <div className="bg-indigo-600/20 p-2 rounded-lg border border-indigo-500/30">
              <BookOpen className="h-5 w-5 text-indigo-400" />
            </div>
            Detailed Grade Report
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table className="w-full">
              <TableHeader>
                <TableRow className="border-gray-700">
                  <TableHead className="text-gray-300 font-medium">Subject</TableHead>
                  <TableHead className="text-center text-gray-300 font-medium">Credits</TableHead>
                  <TableHead className="text-center text-gray-300 font-medium">UT1 (20%)</TableHead>
                  <TableHead className="text-center text-gray-300 font-medium">UT2 (20%)</TableHead>
                  <TableHead className="text-center text-gray-300 font-medium">Final (60%)</TableHead>
                  <TableHead className="text-center text-gray-300 font-medium">Total %</TableHead>
                  <TableHead className="text-center text-gray-300 font-medium">Grade</TableHead>
                  <TableHead className="text-center text-gray-300 font-medium">Grade Points</TableHead>
                  <TableHead className="text-center text-gray-300 font-medium">Quality Points</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {state.subjects.map((subject) => (
                  <TableRow key={subject.id} className="border-gray-700 hover:bg-gray-700/50">
                    <TableCell className="font-medium text-gray-100">{subject.name}</TableCell>
                    <TableCell className="text-center text-gray-300">
                      {subject.credits}
                    </TableCell>
                    <TableCell className="text-center text-gray-300">
                      {subject.assessment.unitTest1}
                    </TableCell>
                    <TableCell className="text-center text-gray-300">
                      {subject.assessment.unitTest2}
                    </TableCell>
                    <TableCell className="text-center text-gray-300">
                      {subject.assessment.finalExam}
                    </TableCell>
                    <TableCell className="text-center font-bold text-indigo-400">
                      {subject.percentage.toFixed(1)}%
                    </TableCell>
                    <TableCell className="text-center">
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-indigo-600/20 text-indigo-400 border border-indigo-500/30">
                        {subject.grade}
                      </span>
                    </TableCell>
                    <TableCell className="text-center text-gray-300">
                      {subject.gradePoints.toFixed(1)}
                    </TableCell>
                    <TableCell className="text-center text-gray-300">
                      {(subject.gradePoints * subject.credits).toFixed(2)}
                    </TableCell>
                  </TableRow>
                ))}
                <TableRow className="border-t-2 border-indigo-500/30 bg-indigo-600/10">
                  <TableCell className="font-bold text-gray-100">TOTAL</TableCell>
                  <TableCell className="text-center font-bold text-gray-300">
                    {stats.totalCredits}
                  </TableCell>
                  <TableCell className="text-center text-gray-400">-</TableCell>
                  <TableCell className="text-center text-gray-400">-</TableCell>
                  <TableCell className="text-center text-gray-400">-</TableCell>
                  <TableCell className="text-center font-bold text-indigo-400">
                    {stats.averagePercentage.toFixed(1)}%
                  </TableCell>
                  <TableCell className="text-center text-gray-400">-</TableCell>
                  <TableCell className="text-center font-bold text-green-400">
                    {stats.cgpa.toFixed(2)}
                  </TableCell>
                  <TableCell className="text-center font-bold text-gray-300">
                    {state.subjects
                      .reduce((sum, s) => sum + s.gradePoints * s.credits, 0)
                      .toFixed(2)}
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
