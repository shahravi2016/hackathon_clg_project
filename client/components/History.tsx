import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Award,
  Trophy,
  TrendingDown,
  BarChart3,
  FileText,
  Calendar,
  CheckCircle,
  BookOpen,
  Trash2,
} from "lucide-react";
import { AppState } from "./types";

interface HistoryProps {
  state: AppState;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
}

export default function History({ state, setState }: HistoryProps) {
  const getBestCGPA = (): number => {
    if (state.history.length === 0) return 0;
    return Math.max(...state.history.map((entry) => entry.cgpa));
  };

  const getWorstCGPA = (): number => {
    if (state.history.length === 0) return 0;
    return Math.min(...state.history.map((entry) => entry.cgpa));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-100">Academic History</h2>
          <p className="text-gray-400">
            Your semester records and progress tracking
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="bg-yellow-600/20 p-2 rounded-lg border border-yellow-500/30">
            <Award className="h-5 w-5 text-yellow-400" />
          </div>
          <span className="text-sm text-gray-300">
            {state.history.length} semester
            {state.history.length !== 1 ? "s" : ""} recorded
          </span>
        </div>
      </div>

      {/* Performance Overview */}
      {state.history.length > 0 && (
        <div className="grid gap-4 md:grid-cols-3">
          <Card className="neo-card bg-green-600/20 border-2 border-green-500/30 shadow-xl">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="bg-green-600/20 p-2 rounded-lg border border-green-500/30">
                  <Trophy className="h-6 w-6 text-green-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-300">Best CGPA</p>
                  <p className="text-2xl font-bold text-green-400">
                    {getBestCGPA().toFixed(2)}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="neo-card bg-red-600/20 border-2 border-red-500/30 shadow-xl">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="bg-red-600/20 p-2 rounded-lg border border-red-500/30">
                  <TrendingDown className="h-6 w-6 text-red-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-300">Lowest CGPA</p>
                  <p className="text-2xl font-bold text-red-400">
                    {getWorstCGPA().toFixed(2)}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="neo-card bg-blue-600/20 border-2 border-blue-500/30 shadow-xl">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="bg-blue-600/20 p-2 rounded-lg border border-blue-500/30">
                  <BarChart3 className="h-6 w-6 text-blue-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-300">Average CGPA</p>
                  <p className="text-2xl font-bold text-blue-400">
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
        <Card className="neo-card text-center p-8 shadow-xl">
          <div className="bg-gray-600/20 p-4 rounded-full border border-gray-500/30 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
            <FileText className="h-8 w-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-semibold mb-2 text-gray-100">No History Yet</h3>
          <p className="text-gray-400">
            Complete semester assessments and save results to build your
            academic history
          </p>
        </Card>
      ) : (
        <div className="space-y-6">
          {/* Semester Timeline */}
          <Card className="neo-card shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-gray-100">
                <div className="bg-indigo-600/20 p-2 rounded-lg border border-indigo-500/30">
                  <Calendar className="h-5 w-5 text-indigo-400" />
                </div>
                Academic Timeline
              </CardTitle>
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
                          ? "neo-card bg-green-600/20 border-green-500/30 shadow-lg"
                          : "bg-gray-800/50 border-gray-600 border-dashed"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span
                          className={`text-sm font-medium ${
                            semesterData ? "text-green-400" : "text-gray-400"
                          }`}
                        >
                          Semester {semesterNum}
                        </span>
                        {semesterData ? (
                          <CheckCircle className="h-4 w-4 text-green-400" />
                        ) : (
                          <div className="h-4 w-4 rounded-full border-2 border-gray-500"></div>
                        )}
                      </div>
                      {semesterData ? (
                        <div className="space-y-1">
                          <p className="text-lg font-bold text-green-400">
                            {semesterData.cgpa.toFixed(2)}
                          </p>
                          <p className="text-sm text-green-300">
                            {semesterData.percentage.toFixed(1)}%
                          </p>
                          <p className="text-xs text-gray-400">
                            {semesterData.totalCredits} credits
                          </p>
                        </div>
                      ) : (
                        <div className="space-y-1">
                          <p className="text-sm text-gray-400">Not completed</p>
                          <Button
                            size="sm"
                            variant="outline"
                            className="text-xs h-6 w-full border-gray-600 text-gray-300 hover:bg-gray-700"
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
                <Card key={entry.id} className="neo-card shadow-xl">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="bg-indigo-600/20 p-2 rounded-lg border border-indigo-500/30">
                          <Calendar className="h-5 w-5 text-indigo-400" />
                        </div>
                        <div>
                          <h3 className="font-semibold flex items-center gap-2 text-gray-100">
                            {entry.semester}
                            <span className="text-xs bg-indigo-600/20 text-indigo-400 px-2 py-1 rounded-full border border-indigo-500/30">
                              #{index + 1}
                            </span>
                          </h3>
                          <p className="text-sm text-gray-400">
                            Completed on {entry.date}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <p className="text-2xl font-bold text-indigo-400">
                            {entry.cgpa.toFixed(2)} CGPA
                          </p>
                          <p className="text-sm text-gray-400">
                            {entry.totalCredits} credits •{" "}
                            {entry.percentage.toFixed(1)}%
                          </p>
                        </div>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() =>
                            setState((prev) => ({
                              ...prev,
                              history: prev.history.filter(
                                (h) => h.id !== entry.id,
                              ),
                            }))
                          }
                          className="border-red-600/30 text-red-400 hover:bg-red-600/20"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>

                    {/* Subject breakdown */}
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <div className="bg-gray-600/20 p-1 rounded border border-gray-500/30">
                          <BookOpen className="h-4 w-4 text-gray-400" />
                        </div>
                        <span className="text-sm font-medium text-gray-300">
                          Subject Performance:
                        </span>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                        {entry.subjects.map((subject, idx) => (
                          <div
                            key={idx}
                            className="flex items-center justify-between p-2 bg-gray-800/50 rounded text-sm border border-gray-700"
                          >
                            <span className="truncate text-gray-300">{subject.name}</span>
                            <div className="flex items-center gap-1 ml-2">
                              <span
                                className={`px-1.5 py-0.5 rounded text-xs font-medium ${
                                  subject.grade === "A+" ||
                                  subject.grade === "A"
                                    ? "bg-green-600/20 text-green-400 border border-green-500/30"
                                    : subject.grade === "B+" ||
                                        subject.grade === "B"
                                      ? "bg-blue-600/20 text-blue-400 border border-blue-500/30"
                                      : subject.grade === "C+" ||
                                          subject.grade === "C"
                                        ? "bg-yellow-600/20 text-yellow-400 border border-yellow-500/30"
                                        : "bg-red-600/20 text-red-400 border border-red-500/30"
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
}
