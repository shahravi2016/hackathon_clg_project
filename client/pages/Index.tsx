import { useState, useEffect } from "react";
import {
  Dashboard,
  Setup,
  Assessment,
  Results,
  History,
  Profile,
  SidebarComponent,
  AppState,
} from "@/components";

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
    history: any[],
  ): number => {
    for (let i = 1; i <= 8; i++) {
      const isCompleted = history.some(
        (h: any) => h.semester === `Semester ${i}`,
      );
      if (!isCompleted) {
        return i;
      }
    }
    return 9; // All semesters completed
  };

  // Save data to localStorage whenever state changes
  useEffect(() => {
  localStorage.setItem("semester-grade-system", JSON.stringify(state));
}, [state]);

  const renderCurrentView = () => {
    switch (state.currentView) {
      case "dashboard":
        return <Dashboard state={state} setState={setState} />;
      case "setup":
        return <Setup state={state} setState={setState} />;
      case "assessment":
        return <Assessment state={state} setState={setState} />;
      case "results":
        return <Results state={state} setState={setState} />;
      case "history":
        return <History state={state} setState={setState} />;
      case "profile":
        return <Profile state={state} setState={setState} />;
      default:
        return <Dashboard state={state} setState={setState} />;
    }
  };

                  return (
    <SidebarComponent state={state} setState={setState}>
      {renderCurrentView()}
    </SidebarComponent>
   );
 }
