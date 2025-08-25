import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Trash2, Plus, Calculator, RotateCcw, GraduationCap } from "lucide-react";

interface Subject {
  id: string;
  name: string;
  credits: number;
  grade: string;
  gradePoints: number;
}

const gradeMap: Record<string, number> = {
  "A+": 4.0,
  "A": 4.0,
  "A-": 3.7,
  "B+": 3.3,
  "B": 3.0,
  "B-": 2.7,
  "C+": 2.3,
  "C": 2.0,
  "C-": 1.7,
  "D+": 1.3,
  "D": 1.0,
  "F": 0.0,
};

export default function Index() {
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [currentSubject, setCurrentSubject] = useState({
    name: "",
    credits: "",
    grade: "",
  });

  const addSubject = () => {
    if (currentSubject.name.trim() && currentSubject.credits && currentSubject.grade) {
      const newSubject: Subject = {
        id: Date.now().toString(),
        name: currentSubject.name.trim(),
        credits: parseFloat(currentSubject.credits),
        grade: currentSubject.grade,
        gradePoints: gradeMap[currentSubject.grade],
      };
      setSubjects([...subjects, newSubject]);
      setCurrentSubject({ name: "", credits: "", grade: "" });
    }
  };

  const removeSubject = (id: string) => {
    setSubjects(subjects.filter(subject => subject.id !== id));
  };

  const calculateCGPA = (): number => {
    if (subjects.length === 0) return 0;
    
    const totalQualityPoints = subjects.reduce((sum, subject) => 
      sum + (subject.gradePoints * subject.credits), 0
    );
    const totalCredits = subjects.reduce((sum, subject) => sum + subject.credits, 0);
    
    return totalCredits > 0 ? totalQualityPoints / totalCredits : 0;
  };

  const resetCalculator = () => {
    setSubjects([]);
    setCurrentSubject({ name: "", credits: "", grade: "" });
  };

  const cgpa = calculateCGPA();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-4">
      <div className="container mx-auto max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8 pt-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <GraduationCap className="h-12 w-12 text-indigo-600" />
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              CGPA Calculator
            </h1>
          </div>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Calculate your Cumulative Grade Point Average with precision. Add your subjects, credits, and grades to get instant CGPA calculation.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {/* Input Form */}
          <div className="md:col-span-1">
            <Card className="shadow-lg border-0 bg-white/70 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Plus className="h-5 w-5" />
                  Add Subject
                </CardTitle>
                <CardDescription>
                  Enter subject details to add to your CGPA calculation
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="subject-name">Subject Name</Label>
                  <Input
                    id="subject-name"
                    placeholder="e.g., Mathematics"
                    value={currentSubject.name}
                    onChange={(e) => setCurrentSubject({ ...currentSubject, name: e.target.value })}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="credits">Credits</Label>
                  <Input
                    id="credits"
                    type="number"
                    placeholder="e.g., 3"
                    min="0.5"
                    step="0.5"
                    value={currentSubject.credits}
                    onChange={(e) => setCurrentSubject({ ...currentSubject, credits: e.target.value })}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="grade">Grade</Label>
                  <Select 
                    value={currentSubject.grade} 
                    onValueChange={(value) => setCurrentSubject({ ...currentSubject, grade: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select grade" />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(gradeMap).map(([grade, points]) => (
                        <SelectItem key={grade} value={grade}>
                          {grade} ({points.toFixed(1)})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <Button 
                  onClick={addSubject} 
                  className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700"
                  disabled={!currentSubject.name.trim() || !currentSubject.credits || !currentSubject.grade}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Subject
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Results and Subject List */}
          <div className="md:col-span-2 space-y-6">
            {/* CGPA Display */}
            <Card className="shadow-lg border-0 bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
              <CardContent className="p-6">
                <div className="text-center">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <Calculator className="h-6 w-6" />
                    <h2 className="text-xl font-semibold">Your CGPA</h2>
                  </div>
                  <div className="text-4xl md:text-5xl font-bold mb-2">
                    {cgpa.toFixed(2)}
                  </div>
                  <p className="text-indigo-100">
                    Based on {subjects.length} subject{subjects.length !== 1 ? 's' : ''} 
                    {subjects.length > 0 && ` • ${subjects.reduce((sum, s) => sum + s.credits, 0)} total credits`}
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Subjects Table */}
            <Card className="shadow-lg border-0 bg-white/70 backdrop-blur-sm">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Subjects</CardTitle>
                  <CardDescription>
                    {subjects.length === 0 ? "No subjects added yet" : `${subjects.length} subject${subjects.length !== 1 ? 's' : ''} added`}
                  </CardDescription>
                </div>
                {subjects.length > 0 && (
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={resetCalculator}
                    className="text-red-600 hover:text-red-700"
                  >
                    <RotateCcw className="h-4 w-4 mr-2" />
                    Reset
                  </Button>
                )}
              </CardHeader>
              {subjects.length > 0 && (
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Subject</TableHead>
                        <TableHead className="text-center">Credits</TableHead>
                        <TableHead className="text-center">Grade</TableHead>
                        <TableHead className="text-center">Quality Points</TableHead>
                        <TableHead className="text-center">Action</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {subjects.map((subject) => (
                        <TableRow key={subject.id}>
                          <TableCell className="font-medium">{subject.name}</TableCell>
                          <TableCell className="text-center">{subject.credits}</TableCell>
                          <TableCell className="text-center">
                            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
                              {subject.grade}
                            </span>
                          </TableCell>
                          <TableCell className="text-center">
                            {(subject.gradePoints * subject.credits).toFixed(2)}
                          </TableCell>
                          <TableCell className="text-center">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => removeSubject(subject.id)}
                              className="text-red-600 hover:text-red-700 hover:bg-red-50"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              )}
            </Card>

            {/* Help Card */}
            {subjects.length === 0 && (
              <Card className="shadow-lg border-0 bg-white/70 backdrop-blur-sm border-l-4 border-l-indigo-500">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-slate-900 mb-2">Getting Started</h3>
                  <ul className="text-sm text-slate-600 space-y-1">
                    <li>• Enter your subject name, credits, and grade</li>
                    <li>• Click "Add Subject" to include it in your CGPA calculation</li>
                    <li>• Your CGPA will be calculated automatically with 2 decimal precision</li>
                    <li>• Use "Reset" to clear all data and start over</li>
                  </ul>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
