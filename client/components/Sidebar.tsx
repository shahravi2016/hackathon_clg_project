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
  BarChart3,
  Settings,
  ClipboardList,
  Award,
  History,
  User,
  School,
  AlertCircle,
} from "lucide-react";
import { AppState, SidebarItem } from "./types";

interface SidebarComponentProps {
  state: AppState;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
  children: React.ReactNode;
}

export default function SidebarComponent({ state, setState, children }: SidebarComponentProps) {
  const sidebarItems: SidebarItem[] = [
    {
      title: "Dashboard",
      icon: BarChart3,
      view: "dashboard",
      isActive: state.currentView === "dashboard",
    },
    {
      title: "Setup Subjects",
      icon: Settings,
      view: "setup",
      isActive: state.currentView === "setup",
      badge:
        state.totalSubjects > 0 ? state.totalSubjects.toString() : undefined,
    },
    {
      title: "Assessments",
      icon: ClipboardList,
      view: "assessment",
      isActive: state.currentView === "assessment",
      disabled: state.subjects.length === 0,
    },
    {
      title: "Results",
      icon: Award,
      view: "results",
      isActive: state.currentView === "results",
      disabled: state.currentStep !== "completed",
    },
    {
      title: "History",
      icon: History,
      view: "history",
      isActive: state.currentView === "history",
      badge:
        state.history.length > 0 ? state.history.length.toString() : undefined,
    },
    {
      title: "Profile",
      icon: User,
      view: "profile",
      isActive: state.currentView === "profile",
    },
  ];

  return (
    <SidebarProvider>
      <div className="min-h-screen w-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black flex">
        <Sidebar>
          <SidebarHeader className="border-b border-gray-700">
            <div className="flex items-center gap-2 px-2 py-2">
              <School className="h-8 w-8 text-indigo-400" />
              <div>
                <h1 className="text-lg font-bold text-gray-100">GradeMate</h1>
                <p className="text-xs text-gray-400">
                  CGPA Calulator
                </p>
              </div>
            </div>
          </SidebarHeader>

          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel className="text-gray-400">Navigation</SidebarGroupLabel>
              <SidebarGroupContent className="flex flex-col gap-4">
                <SidebarMenu className="flex flex-col gap-4">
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
                          item.disabled ? "opacity-90 cursor-not-allowed rounded-full" : ""
                        }
                      >
                        <item.icon className="h-4 w-4" />
                        <span>{item.title}</span>
                        {item.badge && (
                          <span className="ml-auto bg-indigo-600 text-white text-xs px-2 py-1 rounded-full">
                            {item.badge}
                          </span>
                        )}
                        {item.disabled && (
                          <AlertCircle className="h-3 w-3 ml-auto text-yellow-400" />
                        )}
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>

          <SidebarFooter className="border-t border-gray-700">
            <div className="p-2 text-xs text-gray-400">
              <div className="flex items-center gap-2 mb-1">
                <User className="h-3 w-3" />
                <span className="truncate">
                  {state.profile.name || "Student"}
                </span>
              </div>
              {state.profile.rollNumber && (
                <div className="flex items-center gap-2">
                  <School className="h-3 w-3" />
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
          <header className="flex h-16 shrink-0 items-center gap-2 border-b border-gray-700 bg-gray-800 px-4">
            <SidebarTrigger className="-ml-1 h-15 w-15 text-gray-100" />
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-semibold text-gray-100">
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
            {children}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
