import {
  Card,
  CardContent,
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
import { User, BarChart3 } from "lucide-react";
import { AppState, initialState } from "./types";

interface ProfileProps {
  state: AppState;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
}

export default function Profile({ state, setState }: ProfileProps) {
  const getBestCGPA = (): number => {
    if (state.history.length === 0) return 0;
    return Math.max(...state.history.map((entry) => entry.cgpa));
  };

  // Comprehensive course options for LinkedIn-style filtering
  const courseOptions = [
    // B.Tech Programs
    { value:"None", label: "Select Course" },
    { value: "B.Tech Computer Science", label: "B.Tech Computer Science" },
    { value: "B.Tech Computer Engineering", label: "B.Tech Computer Engineering" },
    { value: "B.Tech Information Technology", label: "B.Tech Information Technology" },
    { value: "B.Tech Electronics & Communication", label: "B.Tech Electronics & Communication" },
    { value: "B.Tech Mechanical Engineering", label: "B.Tech Mechanical Engineering" },
    { value: "B.Tech Civil Engineering", label: "B.Tech Civil Engineering" },
    { value: "B.Tech Electrical Engineering", label: "B.Tech Electrical Engineering" },
    { value: "B.Tech Chemical Engineering", label: "B.Tech Chemical Engineering" },
    { value: "B.Tech Aerospace Engineering", label: "B.Tech Aerospace Engineering" },
    { value: "B.Tech Software Engineering", label: "B.Tech Software Engineering" },
    { value: "B.Tech Biotechnology", label: "B.Tech Biotechnology" },
    { value: "B.Tech Data Science", label: "B.Tech Data Science" },
    { value: "B.Tech Artificial Intelligence", label: "B.Tech Artificial Intelligence" },
    { value: "B.Tech Cyber Security", label: "B.Tech Cyber Security" },
    
    // B.Sc Programs
    { value: "B.Sc Computer Science", label: "B.Sc Computer Science" },
    { value: "B.Sc Computer Engineering", label: "B.Sc Computer Engineering" },
    { value: "B.Sc Information Technology", label: "B.Sc Information Technology" },
    { value: "B.Sc Mathematics", label: "B.Sc Mathematics" },
    { value: "B.Sc Physics", label: "B.Sc Physics" },
    { value: "B.Sc Chemistry", label: "B.Sc Chemistry" },
    { value: "B.Sc Biology", label: "B.Sc Biology" },
    { value: "B.Sc Statistics", label: "B.Sc Statistics" },
    { value: "B.Sc Data Science", label: "B.Sc Data Science" },
    
    // Commerce Programs
    { value: "B.Com General", label: "B.Com General" },
    { value: "B.Com Honours", label: "B.Com Honours" },
    { value: "B.Com Accounting", label: "B.Com Accounting" },
    { value: "B.Com Finance", label: "B.Com Finance" },
    { value: "B.Com Marketing", label: "B.Com Marketing" },
    
    // Business Programs
    { value: "BBA", label: "BBA (Bachelor of Business Administration)" },
    { value: "BBA Finance", label: "BBA Finance" },
    { value: "BBA Marketing", label: "BBA Marketing" },
    { value: "BBA Human Resources", label: "BBA Human Resources" },
    { value: "BBA International Business", label: "BBA International Business" },
    
    // Computer Applications
    { value: "BCA", label: "BCA (Bachelor of Computer Applications)" },
    { value: "BCA Data Science", label: "BCA Data Science" },
    { value: "BCA Cloud Computing", label: "BCA Cloud Computing" },
    
    // Arts Programs
    { value: "BA English", label: "BA English" },
    { value: "BA Economics", label: "BA Economics" },
    { value: "BA Psychology", label: "BA Psychology" },
    { value: "BA Sociology", label: "BA Sociology" },
    { value: "BA Political Science", label: "BA Political Science" },
    
    // Medical Programs
    { value: "MBBS", label: "MBBS (Bachelor of Medicine and Surgery)" },
    { value: "BDS", label: "BDS (Bachelor of Dental Surgery)" },
    { value: "BAMS", label: "BAMS (Bachelor of Ayurvedic Medicine)" },
    { value: "BHMS", label: "BHMS (Bachelor of Homeopathic Medicine)" },
    
    // Other Programs
    { value: "B.Arch", label: "B.Arch (Bachelor of Architecture)" },
    { value: "B.Des", label: "B.Des (Bachelor of Design)" },
    { value: "BFA", label: "BFA (Bachelor of Fine Arts)" },
    { value: "BHM", label: "BHM (Bachelor of Hotel Management)" },
    { value: "B.Pharma", label: "B.Pharma (Bachelor of Pharmacy)" },
    { value: "LLB", label: "LLB (Bachelor of Laws)" },
  ];

  const handleDeleteAll = () => {
  // Clear local storage
  localStorage.clear();

  // Reset state to fallback values
  // setState(initialState);
};

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-100">Student Profile</h2>
        <p className="text-gray-400">
          Manage your academic information and settings
        </p>
      </div>

      <Card className="neo-card shadow-xl">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-gray-100">
            <div className="bg-indigo-600/20 p-2 rounded-lg border border-indigo-500/30">
              <User className="h-5 w-5 text-indigo-400" />
            </div>
            Personal Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="student-name" className="text-gray-300 font-medium">Full Name</Label>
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
                className="bg-gray-800 border-gray-600 text-gray-100 placeholder:text-gray-500 focus:border-indigo-500 focus:ring-indigo-500"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="roll-number" className="text-gray-300 font-medium">Roll Number</Label>
              <Input
                id="roll-number"
                placeholder="Enter roll number"
                maxLength={20}
                value={state.profile.rollNumber}
                onChange={(e) =>
                  setState((prev) => ({
                    ...prev,
                    profile: { ...prev.profile, rollNumber: e.target.value },
                  }))
                }
                className="bg-gray-800 border-gray-600 text-gray-100 placeholder:text-gray-500 focus:border-indigo-500 focus:ring-indigo-500"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="enrollment" className="text-gray-300 font-medium">Enrollment Number</Label>
              <Input
                id="enrollment"
                placeholder="Enter enrollment number"
                maxLength={14}
                value={state.profile.enrollment}
                onChange={(e) =>
                  setState((prev) => ({
                    ...prev,
                    profile: { ...prev.profile, enrollment: e.target.value },
                  }))
                }
                className="bg-gray-800 border-gray-600 text-gray-500 placeholder:text-gray-500 focus:border-indigo-500 focus:ring-indigo-500"
              />
            </div>

                         <div className="space-y-2">
               <Label htmlFor="class" className="text-gray-300 font-medium">Class/Course</Label>
               <Select
                 value={state.profile.class}
                 defaultValue="None"
                 onValueChange={(value) =>
                   setState((prev) => ({
                     ...prev,
                     profile: { ...prev.profile, class: value ||'None' },
                   }))
                 }
               >
                 <SelectTrigger className="bg-gray-800 border-gray-600 text-gray-100 focus:border-indigo-500 focus:ring-indigo-500">
                   <SelectValue placeholder="Select your course" />
                 </SelectTrigger>
                 <SelectContent className="bg-gray-800 border-gray-600">
                   {courseOptions.map((course) => (
                     <SelectItem
                       key={course.value}
                       value={course.value}
                       className="text-gray-100 hover:bg-gray-700 focus:bg-gray-700"
                     >
                       {course.label}
                     </SelectItem>
                   ))}
                 </SelectContent>
               </Select>
             </div>

            <div className="space-y-2">
              <Label htmlFor="semester" className="text-gray-300 font-medium">Current Semester</Label>
              <Select
                value={
                  state.profile.semester ||
                  `Semester ${state.currentSemesterNumber}` ||
                  ""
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
                  <SelectItem 
                    value="None"
                    defaultValue={'None'}
                    className="text-gray-100 hover:bg-gray-700 focus:bg-gray-700"
                  >
                    None
                  </SelectItem>
                </SelectContent>
              </Select>
              <p className="text-xs text-gray-500">
                This reflects the semester you're currently working on or
                planning to start next.
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="session" className="text-gray-300 font-medium">Academic Session</Label>
                             <Input
                 id="session"
                 placeholder="e.g., June 2024 – May 2025"
                 value={state.profile.session}
                 onChange={(e) =>
                   setState((prev) => ({
                     ...prev,
                     profile: { ...prev.profile, session: e.target.value },
                   }))
                 }
                 className="bg-gray-800 border-gray-600 text-gray-100 placeholder:text-gray-500 focus:border-indigo-500 focus:ring-indigo-500"
               />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Academic Statistics */}
      <Card className="neo-card shadow-xl">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-gray-100">
            <div className="bg-indigo-600/20 p-2 rounded-lg border border-indigo-500/30">
              <BarChart3 className="h-5 w-5 text-indigo-400" />
            </div>
            Academic Overview
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-4">
            <div className="text-center p-4 bg-indigo-600/20 rounded-lg border border-indigo-500/30">
              <p className="text-2xl font-bold text-indigo-400">
                {state.history.length}
              </p>
              <p className="text-sm text-gray-300">Completed Semesters</p>
            </div>
            <div className="text-center p-4 bg-green-600/20 rounded-lg border border-green-500/30">
              <p className="text-2xl font-bold text-green-400">
                {getBestCGPA().toFixed(2)}
              </p>
              <p className="text-sm text-gray-300">Best CGPA</p>
            </div>
            <div className="text-center p-4 bg-blue-600/20 rounded-lg border border-blue-500/30">
              <p className="text-2xl font-bold text-blue-400">
                {state.history.length > 0
                  ? (
                      state.history.reduce(
                        (sum, h) => sum + h.totalCredits,
                        0,
                      ) / state.history.length
                    ).toFixed(1)
                  : "0"}
              </p>
              <p className="text-sm text-gray-300">Avg Credits/Semester</p>
            </div>
            <div className="text-center p-4 bg-purple-600/20 rounded-lg border border-purple-500/30">
              <p className="text-2xl font-bold text-purple-400">
                {state.history.reduce((sum, h) => sum + h.totalCredits, 0)}
              </p>
              <p className="text-sm text-gray-300">Total Credits Completed</p>
            </div>
          </div>
        </CardContent>
      </Card>
       {/* <button
        onClick={handleDeleteAll}
        className="mt-4 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
      >
        Delete All Data
      </button> */}
    </div>
  );
}
