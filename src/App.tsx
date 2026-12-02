import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";
import { AuthProvider } from "@/hooks/useAuth";
import { TeamProvider } from "@/contexts/TeamContext";
import { PageLoader } from "@/components/PageLoader";
import Landing from "./pages/Landing";

const Auth = lazy(() => import("./pages/Auth"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const CreateClub = lazy(() => import("./pages/CreateClub"));
const CreateTeam = lazy(() => import("./pages/CreateTeam"));
const Payments = lazy(() => import("./pages/Payments"));
const Trips = lazy(() => import("./pages/Trips"));
const Schedule = lazy(() => import("./pages/Schedule"));
const Roster = lazy(() => import("./pages/Roster"));
const Stats = lazy(() => import("./pages/Stats"));
const Resources = lazy(() => import("./pages/Resources"));
const Attendance = lazy(() => import("./pages/Attendance"));
const Recruiting = lazy(() => import("./pages/Recruiting"));
const Expenses = lazy(() => import("./pages/Expenses"));
const Profile = lazy(() => import("./pages/Profile"));
const NotFound = lazy(() => import("./pages/NotFound"));
const Docs = lazy(() => import("./pages/Docs"));

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <AuthProvider>
        <TeamProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Suspense fallback={<PageLoader label="Loading Champions..." />}>
              <Routes>
                <Route path="/" element={<Landing />} />
                <Route path="/auth" element={<Auth />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/clubs/create" element={<CreateClub />} />
                <Route path="/teams/create" element={<CreateTeam />} />
                <Route path="/payments" element={<Payments />} />
                <Route path="/trips" element={<Trips />} />
                <Route path="/schedule" element={<Schedule />} />
                <Route path="/roster" element={<Roster />} />
                <Route path="/stats" element={<Stats />} />
                <Route path="/resources" element={<Resources />} />
                <Route path="/attendance" element={<Attendance />} />
                <Route path="/recruiting" element={<Recruiting />} />
                <Route path="/expenses" element={<Expenses />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/docs" element={<Docs />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </BrowserRouter>
        </TeamProvider>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
