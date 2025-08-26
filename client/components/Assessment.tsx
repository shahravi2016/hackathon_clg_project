import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Calculator, Target } from "lucide-react";
import { AppState, assessmentWeights, getGradeFromPercentage } from "./types";
import type { Assessment } from "./types";

interface AssessmentProps {
  state: AppState;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
}

export default function Assessment({ state, setState }: AssessmentProps) {
  const updateAssessment = (
    index: number,
    assessmentType: keyof Assessment,
    value: number,
  ) => {
    // Validate input - ensure marks are between 0 and 100
    const validatedValue = Math.max(0, Math.min(100, value));
    
    setState((prev) => ({
      ...prev,
      subjects: prev.subjects.map((subject, i) => {
        if (i === index) {
          const newAssessment = {
            ...subject.assessment,
            [assessmentType]: validatedValue,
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

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-100">
            Semester {state.currentSemesterNumber} - Assessment Marks
          </h2>
          <p className="text-gray-400">
            Enter marks for Unit Tests and Final Exam
          </p>
        </div>
                 <Button
           variant="neo"
           onClick={calculateSemesterResults}
           disabled={state.subjects.length === 0}
         >
          <Calculator className="h-4 w-4 mr-2" />
          Calculate Results
        </Button>
      </div>

      {/* Progress Bar */}
      {state.isCalculating && (
        <Card className="neo-card bg-gray-800 border-2 border-indigo-500/30">
          <CardContent className="p-4">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-indigo-600/20 p-2 rounded-lg border border-indigo-500/30">
                <Target className="h-5 w-5 text-indigo-400" />
              </div>
              <span className="font-medium text-gray-100">
                Processing Assessments...
              </span>
            </div>
            <Progress value={state.calculationProgress} className="h-2 bg-gray-700" />
            <p className="text-sm text-indigo-400 mt-2">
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
          <Card key={subject.id} className="neo-card shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center justify-between text-gray-100">
                <span>
                  {subject.name} ({subject.credits} credits)
                </span>
                <div className="text-sm text-gray-400">
                  Grade:{" "}
                  <span className="font-bold text-indigo-400">
                    {subject.grade || "Not Calculated"}
                  </span>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table className="w-full">
                  <TableHeader>
                    <TableRow className="border-gray-700">
                      <TableHead className="text-gray-300 font-medium">Assessment Type</TableHead>
                      <TableHead className="text-center text-gray-300 font-medium">Max Marks</TableHead>
                      <TableHead className="text-center text-gray-300 font-medium">
                        Obtained Marks
                      </TableHead>
                      <TableHead className="text-center text-gray-300 font-medium">Weightage</TableHead>
                      <TableHead className="text-center text-gray-300 font-medium">
                        Weighted Score
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow className="border-gray-700 hover:bg-gray-700/50">
                      <TableCell className="font-medium text-gray-100">Unit Test 1</TableCell>
                      <TableCell className="text-center text-gray-300">100</TableCell>
                      <TableCell className="text-center p-2">
                        <div className="flex justify-center">
                          <Input
                            type="number"
                            min="0"
                            max="100"
                            value={subject.assessment.unitTest1}
                            onChange={(e) => {
                              const value = parseFloat(e.target.value) || 0;
                              updateAssessment(index, "unitTest1", value);
                            }}
                            onBlur={(e) => {
                              const value = parseFloat(e.target.value) || 0;
                              updateAssessment(index, "unitTest1", value);
                            }}
                            className="w-16 text-center bg-gray-800 border-gray-600 text-gray-100 focus:border-indigo-500 text-sm"
                          />
                        </div>
                      </TableCell>
                      <TableCell className="text-center text-gray-300">20%</TableCell>
                      <TableCell className="text-center text-indigo-400">
                        {(
                          subject.assessment.unitTest1 *
                          assessmentWeights.unitTest1
                        ).toFixed(1)}
                      </TableCell>
                    </TableRow>
                    <TableRow className="border-gray-700 hover:bg-gray-700/50">
                      <TableCell className="font-medium text-gray-100">Unit Test 2</TableCell>
                      <TableCell className="text-center text-gray-300">100</TableCell>
                      <TableCell className="text-center p-2">
                        <div className="flex justify-center">
                          <Input
                            type="number"
                            min="0"
                            max="100"
                            value={subject.assessment.unitTest2}
                            onChange={(e) => {
                              const value = parseFloat(e.target.value) || 0;
                              updateAssessment(index, "unitTest2", value);
                            }}
                            onBlur={(e) => {
                              const value = parseFloat(e.target.value) || 0;
                              updateAssessment(index, "unitTest2", value);
                            }}
                            className="w-16 text-center bg-gray-800 border-gray-600 text-gray-100 focus:border-indigo-500 text-sm"
                          />
                        </div>
                      </TableCell>
                      <TableCell className="text-center text-gray-300">20%</TableCell>
                      <TableCell className="text-center text-indigo-400">
                        {(
                          subject.assessment.unitTest2 *
                          assessmentWeights.unitTest2
                        ).toFixed(1)}
                      </TableCell>
                    </TableRow>
                    <TableRow className="border-gray-700 hover:bg-gray-700/50">
                      <TableCell className="font-medium text-gray-100">
                        Final Exam (Semester)
                      </TableCell>
                      <TableCell className="text-center text-gray-300">100</TableCell>
                      <TableCell className="text-center p-2">
                        <div className="flex justify-center">
                          <Input
                            type="number"
                            min="0"
                            max="100"
                            value={subject.assessment.finalExam}
                            onChange={(e) => {
                              const value = parseFloat(e.target.value) || 0;
                              updateAssessment(index, "finalExam", value);
                            }}
                            onBlur={(e) => {
                              const value = parseFloat(e.target.value) || 0;
                              updateAssessment(index, "finalExam", value);
                            }}
                            className="w-16 text-center bg-gray-800 border-gray-600 text-gray-100 focus:border-indigo-500 text-sm"
                          />
                        </div>
                      </TableCell>
                      <TableCell className="text-center text-gray-300">60%</TableCell>
                      <TableCell className="text-center text-indigo-400">
                        {(
                          subject.assessment.finalExam *
                          assessmentWeights.finalExam
                        ).toFixed(1)}
                      </TableCell>
                    </TableRow>
                    <TableRow className="border-t-2 border-indigo-500/30 bg-indigo-600/10">
                      <TableCell className="font-bold text-gray-100">Total</TableCell>
                      <TableCell className="text-center font-bold text-gray-300">300</TableCell>
                      <TableCell className="text-center font-bold text-gray-300">-</TableCell>
                      <TableCell className="text-center font-bold text-gray-300">
                        100%
                      </TableCell>
                      <TableCell className="text-center font-bold text-indigo-400">
                        {subject.totalMarks.toFixed(1)}%
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
