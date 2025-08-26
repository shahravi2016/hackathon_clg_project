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
import { BookOpen, RotateCcw, CheckCircle } from "lucide-react";
import { AppState, Subject } from "./types";

interface SetupProps {
  state: AppState;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
}

export default function Setup({ state, setState }: SetupProps) {
  const initializeSubjects = (count: number, semesterNumber: number) => {
    const subjects: Subject[] = Array.from({ length: count }, (_, index) => ({
      id: `subject-${index + 1}`,
      name: "",
      credits: 3,
      assessment: {
        unitTest1: 0,
        unitTest2: 0,
        practicalTest:0,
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

  const resetForm = () => {
    setState((prev) => ({
      ...prev,
      totalSubjects: 0,
      subjects: [],
      currentStep: "subjects",
    }));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-100">Setup Semester</h2>
          <p className="text-gray-400">
            Configure your subjects and credits
          </p>
        </div>
        <Button variant="outline" onClick={resetForm} className="border-gray-600 text-gray-300 hover:bg-gray-700">
          <RotateCcw className="h-4 w-4 mr-2" />
          Reset
        </Button>
      </div>

      {state.totalSubjects === 0 ? (
        <Card className="neo-card shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-gray-100">
              <div className="bg-indigo-600/20 p-2 rounded-lg border border-indigo-500/30">
                <BookOpen className="h-5 w-5 text-indigo-400" />
              </div>
              Setup New Semester
            </CardTitle>
            <CardDescription className="text-gray-400">
              Select which semester and enter the number of subjects
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="semester" className="text-gray-300 font-medium">Semester</Label>
                <Select
                  value={`Semester ${state.currentSemesterNumber}`}
                  onValueChange={(value) => {
                    const semesterNum = parseInt(value.split(" ")[1]);
                    setState((prev) => ({
                      ...prev,
                      currentSemesterNumber: semesterNum,
                    }));
                  }}
                >
                  <SelectTrigger className="bg-gray-800 border-gray-600 text-gray-100 focus:border-indigo-500 focus:ring-indigo-500">
                    <SelectValue placeholder="Select semester" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-800 border-gray-600">
                    {Array.from({ length: 8 }, (_, i) => {
                      const semesterNum = i + 1;
                      const isCompleted = state.history.some(
                        (h) => h.semester === `Semester ${semesterNum}`,
                      );
                      return (
                        <SelectItem
                          key={semesterNum}
                          value={`Semester ${semesterNum}`}
                          className="text-gray-100 hover:bg-gray-700 focus:bg-gray-700"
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
                <Label htmlFor="subject-count" className="text-gray-300 font-medium">Number of Subjects</Label>
                <Input
                  id="subject-count"
                  type="number"
                  min="1"
                  max="10"
                  placeholder="Enter number of subjects"
                  className="bg-gray-800 border-gray-600 text-gray-100 placeholder:text-gray-500 focus:border-indigo-500 focus:ring-indigo-500"
                />
              </div>
            </div>

            <Button
              variant="neo"
              className="w-full"
              onClick={() => {
                const input = document.getElementById("subject-count") as HTMLInputElement;
                const count = parseInt(input?.value || "0");
                if (count > 0 && count <= 10) {
                  initializeSubjects(count, state.currentSemesterNumber);
                }
              }}
            >
              <CheckCircle className="h-4 w-4 mr-2" />
              Initialize Subjects
            </Button>
          </CardContent>
        </Card>
      ) : (
        <Card className="neo-card shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-gray-100">
              <div className="bg-indigo-600/20 p-2 rounded-lg border border-indigo-500/30">
                <BookOpen className="h-5 w-5 text-indigo-400" />
              </div>
              Configure Subjects - Semester {state.currentSemesterNumber}
            </CardTitle>
            <CardDescription className="text-gray-400">
              Enter subject names and credit values
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {state.subjects.map((subject, index) => (
              <div
                key={subject.id}
                className="p-4 neo-card bg-gray-800 border-2 border-gray-700 shadow-lg"
              >
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor={`subject-${index}`} className="text-gray-300 font-medium">
                      Subject {index + 1} Name
                    </Label>
                    <Input
                      id={`subject-${index}`}
                      placeholder={`Enter subject ${index + 1} name`}
                      value={subject.name}
                      onChange={(e) =>
                        updateSubject(index, "name", e.target.value)
                      }
                      className="bg-gray-800 border-gray-600 text-gray-100 placeholder:text-gray-500 focus:border-indigo-500 focus:ring-indigo-500"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor={`credits-${index}`} className="text-gray-300 font-medium">Credits</Label>
                    <Select
                      value={subject.credits.toString()}
                      onValueChange={(value) =>
                        updateSubject(index, "credits", parseInt(value))
                      }
                    >
                      <SelectTrigger className="bg-gray-800 border-gray-600 text-gray-100 focus:border-indigo-500 focus:ring-indigo-500">
                        <SelectValue placeholder="Select credits" />
                      </SelectTrigger>
                      <SelectContent className="bg-gray-800 border-gray-600">
                        {[1, 2, 3, 4, 5, 6].map((credit) => (
                          <SelectItem
                            key={credit}
                            value={credit.toString()}
                            className="text-gray-100 hover:bg-gray-700 focus:bg-gray-700"
                          >
                            {credit} Credit{credit > 1 ? "s" : ""}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            ))}

            <div className="flex gap-4">
              <Button
                variant="outline"
                onClick={() =>
                  setState((prev) => ({
                    ...prev,
                    currentView: "dashboard",
                  }))
                }
                className="border-gray-600 text-gray-300 hover:bg-gray-700"
              >
                Cancel
              </Button>
              <Button
                variant="neo"
                onClick={() =>
                  setState((prev) => ({
                    ...prev,
                    currentView: "assessment",
                  }))
                }
                disabled={state.subjects.some((s) => !s.name.trim())}
              >
                <CheckCircle className="h-4 w-4 mr-2" />
                Continue to Assessment Entry
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
