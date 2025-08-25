import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { 
  Trash2, Plus, Calculator, RotateCcw, GraduationCap, User, BookOpen, 
  History, Trophy, TrendingDown, Save, FileText, Calendar, Target,
  Award, BarChart3
} from "lucide-react";

interface Subject {
  id: string;
  name: string;
  credits: number;
  grade: string;
  gradePoints: number;
}

interface UserProfile {
  name: string;
  enrollment: string;
  semester: string;
}

interface CGPAHistory {
  id: string;
  date: string;
  semester: string;
  subjects: Subject[];
  cgpa: number;
  totalCredits: number;
}

interface AppState {
  currentView: 'calculator' | 'history' | 'profile';
  profile: UserProfile;
  subjects: Subject[];
  currentSubject: {
    name: string;
    credits: string;
    grade: string;
  };
  history: CGPAHistory[];
  calculationProgress: number;
  isCalculating: boolean;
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
  const [state, setState] = useState<AppState>({
    currentView: 'calculator',
    profile: {
      name: '',
      enrollment: '',
      semester: '',
    },
    subjects: [],
    currentSubject: {
      name: '',
      credits: '',
      grade: '',
    },
    history: [],
    calculationProgress: 0,
    isCalculating: false,
  });

  // Load data from localStorage on mount
  useEffect(() => {
    const savedData = localStorage.getItem('cgpa-calculator-data');
    if (savedData) {
      try {
        const parsed = JSON.parse(savedData);
        setState(prev => ({ ...prev, ...parsed }));
      } catch (error) {
        console.error('Error loading saved data:', error);
      }
    }
  }, []);

  // Save data to localStorage whenever state changes
  useEffect(() => {
    localStorage.setItem('cgpa-calculator-data', JSON.stringify({
      profile: state.profile,
      history: state.history,
    }));
  }, [state.profile, state.history]);

  const addSubject = () => {
    if (state.currentSubject.name.trim() && state.currentSubject.credits && state.currentSubject.grade) {
      const newSubject: Subject = {
        id: Date.now().toString(),
        name: state.currentSubject.name.trim(),
        credits: parseFloat(state.currentSubject.credits),
        grade: state.currentSubject.grade,
        gradePoints: gradeMap[state.currentSubject.grade],
      };
      
      setState(prev => ({
        ...prev,
        subjects: [...prev.subjects, newSubject],
        currentSubject: { name: '', credits: '', grade: '' },
      }));
      
      // Trigger calculation animation
      triggerCalculationAnimation();
    }
  };

  const triggerCalculationAnimation = () => {
    setState(prev => ({ ...prev, isCalculating: true, calculationProgress: 0 }));
    
    // Animate progress bar
    const interval = setInterval(() => {
      setState(prev => {
        if (prev.calculationProgress >= 100) {
          clearInterval(interval);
          return { ...prev, isCalculating: false };
        }
        return { ...prev, calculationProgress: prev.calculationProgress + 10 };
      });
    }, 100);
  };

  const removeSubject = (id: string) => {
    setState(prev => ({
      ...prev,
      subjects: prev.subjects.filter(subject => subject.id !== id),
    }));
  };

  const calculateCGPA = (): number => {
    if (state.subjects.length === 0) return 0;
    
    const totalQualityPoints = state.subjects.reduce((sum, subject) => 
      sum + (subject.gradePoints * subject.credits), 0
    );
    const totalCredits = state.subjects.reduce((sum, subject) => sum + subject.credits, 0);
    
    return totalCredits > 0 ? totalQualityPoints / totalCredits : 0;
  };

  const resetCalculator = () => {
    setState(prev => ({
      ...prev,
      subjects: [],
      currentSubject: { name: '', credits: '', grade: '' },
      calculationProgress: 0,
      isCalculating: false,
    }));
  };

  const saveToHistory = () => {
    if (state.subjects.length === 0) return;
    
    const cgpa = calculateCGPA();
    const totalCredits = state.subjects.reduce((sum, subject) => sum + subject.credits, 0);
    
    const historyEntry: CGPAHistory = {
      id: Date.now().toString(),
      date: new Date().toLocaleDateString(),
      semester: state.profile.semester || 'Current',
      subjects: [...state.subjects],
      cgpa,
      totalCredits,
    };

    setState(prev => ({
      ...prev,
      history: [historyEntry, ...prev.history],
    }));
  };

  const removeFromHistory = (id: string) => {
    setState(prev => ({
      ...prev,
      history: prev.history.filter(entry => entry.id !== id),
    }));
  };

  const getBestCGPA = (): number => {
    if (state.history.length === 0) return 0;
    return Math.max(...state.history.map(entry => entry.cgpa));
  };

  const getWorstCGPA = (): number => {
    if (state.history.length === 0) return 0;
    return Math.min(...state.history.map(entry => entry.cgpa));
  };

  const cgpa = calculateCGPA();
  const totalCredits = state.subjects.reduce((sum, subject) => sum + subject.credits, 0);

  const sidebarItems = [
    {
      title: "Calculator",
      icon: Calculator,
      view: 'calculator' as const,
      isActive: state.currentView === 'calculator',
    },
    {
      title: "History",
      icon: History,
      view: 'history' as const,
      isActive: state.currentView === 'history',
      badge: state.history.length > 0 ? state.history.length.toString() : undefined,
    },
    {
      title: "Profile",
      icon: User,
      view: 'profile' as const,
      isActive: state.currentView === 'profile',
    },
  ];

  const renderCalculatorView = () => (
    <div className="space-y-6">
      {/* Progress Bar */}
      {state.isCalculating && (
        <Card className="border-indigo-200 bg-gradient-to-r from-indigo-50 to-purple-50">
          <CardContent className="p-4">
            <div className="flex items-center gap-3 mb-2">
              <Target className="h-5 w-5 text-indigo-600" />
              <span className="font-medium text-indigo-900">Calculating CGPA...</span>
            </div>
            <Progress value={state.calculationProgress} className="h-2" />
            <p className="text-sm text-indigo-600 mt-2">
              {state.calculationProgress < 100 ? `${state.calculationProgress}%` : 'Complete!'}
            </p>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Input Form */}
        <div className="lg:col-span-1">
          <Card className="shadow-lg border-0 bg-white/70 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Plus className="h-5 w-5" />
                Add Subject
              </CardTitle>
              <CardDescription>
                Enter subject details for {state.profile.semester || 'current semester'}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="subject-name">Subject Name</Label>
                <Input
                  id="subject-name"
                  placeholder="e.g., Data Structures"
                  value={state.currentSubject.name}
                  onChange={(e) => setState(prev => ({
                    ...prev,
                    currentSubject: { ...prev.currentSubject, name: e.target.value }
                  }))}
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
                  value={state.currentSubject.credits}
                  onChange={(e) => setState(prev => ({
                    ...prev,
                    currentSubject: { ...prev.currentSubject, credits: e.target.value }
                  }))}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="grade">Grade</Label>
                <Select 
                  value={state.currentSubject.grade} 
                  onValueChange={(value) => setState(prev => ({
                    ...prev,
                    currentSubject: { ...prev.currentSubject, grade: value }
                  }))}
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
                disabled={!state.currentSubject.name.trim() || !state.currentSubject.credits || !state.currentSubject.grade}
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Subject
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Results and Actions */}
        <div className="lg:col-span-2 space-y-6">
          {/* CGPA Display with Stats */}
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="shadow-lg border-0 bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
              <CardContent className="p-6">
                <div className="text-center">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <GraduationCap className="h-6 w-6" />
                    <h2 className="text-xl font-semibold">Current CGPA</h2>
                  </div>
                  <div className="text-4xl font-bold mb-2">
                    {state.isCalculating && state.calculationProgress === 100 ? cgpa.toFixed(2) : 
                     state.isCalculating ? '...' : cgpa.toFixed(2)}
                  </div>
                  <p className="text-indigo-100">
                    {state.subjects.length} subjects • {totalCredits} credits
                  </p>
                </div>
              </CardContent>
            </Card>

            <div className="grid gap-4">
              <Card className="shadow-lg border-0 bg-gradient-to-r from-green-500 to-emerald-600 text-white">
                <CardContent className="p-4">
                  <div className="flex items-center gap-2">
                    <Trophy className="h-5 w-5" />
                    <div>
                      <p className="text-sm opacity-90">Best CGPA</p>
                      <p className="text-2xl font-bold">{getBestCGPA().toFixed(2)}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-lg border-0 bg-gradient-to-r from-orange-500 to-red-500 text-white">
                <CardContent className="p-4">
                  <div className="flex items-center gap-2">
                    <TrendingDown className="h-5 w-5" />
                    <div>
                      <p className="text-sm opacity-90">Worst CGPA</p>
                      <p className="text-2xl font-bold">{getWorstCGPA().toFixed(2)}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <Button 
              onClick={saveToHistory}
              disabled={state.subjects.length === 0}
              className="flex-1 bg-green-600 hover:bg-green-700"
            >
              <Save className="h-4 w-4 mr-2" />
              Save to History
            </Button>
            <Button 
              onClick={resetCalculator}
              variant="outline"
              disabled={state.subjects.length === 0}
              className="text-red-600 hover:text-red-700 border-red-200"
            >
              <RotateCcw className="h-4 w-4 mr-2" />
              Reset
            </Button>
          </div>

          {/* Subjects Table */}
          <Card className="shadow-lg border-0 bg-white/70 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>Current Subjects</CardTitle>
              <CardDescription>
                {state.subjects.length === 0 ? "No subjects added yet" : `${state.subjects.length} subject${state.subjects.length !== 1 ? 's' : ''} added`}
              </CardDescription>
            </CardHeader>
            {state.subjects.length > 0 && (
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
                    {state.subjects.map((subject) => (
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
        </div>
      </div>
    </div>
  );

  const renderHistoryView = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">CGPA History</h2>
          <p className="text-muted-foreground">Track your academic progress over time</p>
        </div>
        <div className="flex items-center gap-2">
          <Award className="h-5 w-5 text-yellow-500" />
          <span className="text-sm">
            {state.history.length} saved calculations
          </span>
        </div>
      </div>

      {state.history.length === 0 ? (
        <Card className="text-center p-8">
          <FileText className="h-12 w-12 mx-auto text-gray-400 mb-4" />
          <h3 className="text-lg font-semibold mb-2">No History Yet</h3>
          <p className="text-muted-foreground">
            Save your CGPA calculations to track your progress over time
          </p>
        </Card>
      ) : (
        <div className="grid gap-4">
          {state.history.map((entry) => (
            <Card key={entry.id} className="shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="bg-indigo-100 p-2 rounded-lg">
                      <Calendar className="h-5 w-5 text-indigo-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold">{entry.semester}</h3>
                      <p className="text-sm text-muted-foreground">{entry.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="text-2xl font-bold text-indigo-600">{entry.cgpa.toFixed(2)}</p>
                      <p className="text-sm text-muted-foreground">{entry.totalCredits} credits</p>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeFromHistory(entry.id)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div className="text-sm text-muted-foreground">
                  {entry.subjects.length} subjects: {entry.subjects.map(s => s.name).join(', ')}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );

  const renderProfileView = () => (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Student Profile</h2>
        <p className="text-muted-foreground">Manage your academic information</p>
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
                onChange={(e) => setState(prev => ({
                  ...prev,
                  profile: { ...prev.profile, name: e.target.value }
                }))}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="enrollment">Enrollment Number</Label>
              <Input
                id="enrollment"
                placeholder="Enter enrollment number"
                value={state.profile.enrollment}
                onChange={(e) => setState(prev => ({
                  ...prev,
                  profile: { ...prev.profile, enrollment: e.target.value }
                }))}
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="semester">Current Semester</Label>
            <Select
              value={state.profile.semester}
              onValueChange={(value) => setState(prev => ({
                ...prev,
                profile: { ...prev.profile, semester: value }
              }))}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select current semester" />
              </SelectTrigger>
              <SelectContent>
                {Array.from({ length: 8 }, (_, i) => (
                  <SelectItem key={i + 1} value={`Semester ${i + 1}`}>
                    Semester {i + 1}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Statistics */}
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5" />
            Academic Statistics
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <p className="text-2xl font-bold text-blue-600">{state.history.length}</p>
              <p className="text-sm text-blue-800">Saved Records</p>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <p className="text-2xl font-bold text-green-600">{getBestCGPA().toFixed(2)}</p>
              <p className="text-sm text-green-800">Best CGPA</p>
            </div>
            <div className="text-center p-4 bg-orange-50 rounded-lg">
              <p className="text-2xl font-bold text-orange-600">
                {state.history.length > 0 ? (state.history.reduce((sum, h) => sum + h.totalCredits, 0) / state.history.length).toFixed(1) : '0'}
              </p>
              <p className="text-sm text-orange-800">Avg Credits</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <SidebarProvider>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex">
        <Sidebar>
          <SidebarHeader className="border-b border-sidebar-border">
            <div className="flex items-center gap-2 px-2 py-2">
              <GraduationCap className="h-8 w-8 text-indigo-600" />
              <div>
                <h1 className="text-lg font-bold">CGPA Pro</h1>
                <p className="text-xs text-muted-foreground">Academic Calculator</p>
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
                        onClick={() => setState(prev => ({ ...prev, currentView: item.view }))}
                      >
                        <item.icon className="h-4 w-4" />
                        <span>{item.title}</span>
                        {item.badge && (
                          <span className="ml-auto bg-indigo-100 text-indigo-800 text-xs px-2 py-1 rounded-full">
                            {item.badge}
                          </span>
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
                <span className="truncate">{state.profile.name || 'Student'}</span>
              </div>
              {state.profile.enrollment && (
                <div className="flex items-center gap-2">
                  <BookOpen className="h-3 w-3" />
                  <span className="truncate">{state.profile.enrollment}</span>
                </div>
              )}
            </div>
          </SidebarFooter>
          <SidebarRail />
        </Sidebar>

        <div className="flex-1 flex flex-col min-h-screen">
          <header className="flex h-16 shrink-0 items-center gap-2 border-b bg-white/80 backdrop-blur-sm px-4">
            <SidebarTrigger className="-ml-1" />
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-semibold">
                {state.currentView === 'calculator' && 'CGPA Calculator'}
                {state.currentView === 'history' && 'Academic History'}
                {state.currentView === 'profile' && 'Student Profile'}
              </h1>
            </div>
          </header>

          <main className="flex-1 p-6 overflow-auto">
            {state.currentView === 'calculator' && renderCalculatorView()}
            {state.currentView === 'history' && renderHistoryView()}
            {state.currentView === 'profile' && renderProfileView()}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
