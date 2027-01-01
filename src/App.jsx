import React, { lazy, Suspense } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import { SiteConfigProvider } from "./contexts/SiteConfigContext";
import { SidebarProvider } from "./contexts/SidebarContext";
import { ThemeProvider } from "./components/layout/ThemeProvider";
import PublicLayout from "./components/layout/PublicLayout";
import DashboardLayout from "./components/layout/DashboardLayout";
import { Toaster } from "@/components/ui/toaster";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { TooltipProvider } from "@/components/ui/tooltip";
import LoadingScreen from "./components/common/LoadingScreen";
import ProtectedRoute from "./components/common/ProtectedRoute";
import { useI18n } from "./contexts/I18nContext";
import SeoManager from "./components/SeoManager";

const Home = lazy(() => import("./pages/Home"));
const LoginPage = lazy(() => import("./pages/LoginPage"));
const RegisterPage = lazy(() => import("./pages/RegisterPage"));
const ForgotPassword = lazy(() => import("./components/auth/ForgotPassword"));
const AboutPage = lazy(() => import("./pages/AboutPage"));
const ActualitesPage = lazy(() => import("./pages/ActualitesPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));
const NewsDetailPage = lazy(() => import("./pages/NewsDetailPage"));
const VerificationPage = lazy(() => import("./pages/VerificationPage"));
const DashboardPage = lazy(() => import("./pages/DashboardPage"));
const ProfilePage = lazy(() => import("./pages/ProfilePage"));
const TasksPage = lazy(() => import("./pages/TasksPage"));
const MediaTasksPage = lazy(() => import("./pages/MediaTasksPage"));
const EventsPage = lazy(() => import("./pages/EventsPage"));
const MembresPage = lazy(() => import("./pages/MembresPage"));
const MemberProfilePage = lazy(() => import("./pages/MemberProfilePage"));
const PublicationsPage = lazy(() => import("./pages/PublicationsPage"));
const DocumentsPage = lazy(() => import("./pages/DocumentsPage"));
const NewsManagementPage = lazy(() => import("./pages/NewsManagementPage"));
const CalendarPage = lazy(() => import("./pages/CalendarPage"));
const MediaCalendarPage = lazy(() => import("./pages/MediaCalendarPage"));
const PresidentCalendarPage = lazy(() => import("./pages/PresidentCalendarPage"));
const GeneralCalendarPage = lazy(() => import("./pages/GeneralCalendarPage"));
const PresidentMediaCalendarPage = lazy(() => import("./pages/PresidentMediaCalendarPage"));
const AdminDashboard = lazy(() => import("./pages/AdminDashboard"));
const MembreDashboard = lazy(() => import("./pages/MembreDashboard"));
const SGDashboard = lazy(() => import("./pages/SGDashboard"));
const PresidentValidations = lazy(() => import("./pages/PresidentValidations"));
const EntretiensPage = lazy(() => import("./pages/EntretiensPage"));
const PresidentContacts = lazy(() => import("./pages/PresidentContacts"));
const PresidentSiteConfig = lazy(() => import("./pages/PresidentSiteConfig"));
const PresidentLink = lazy(() => import("./pages/PresidentLink"));
const MemberLink = lazy(() => import("./pages/MemberLink"));
const TasksEventsPage = lazy(() => import("./pages/TasksEventsPage"));
const HomeContentManagement = lazy(() => import("./pages/HomeContentManagement"));
const RewardsPage = lazy(() => import("./pages/RewardsPage"));

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: false, refetchOnWindowFocus: false, staleTime: 30000 },
  },
});

function ProtectedLayout({ children }) {
  return (
    <DashboardLayout>
      {children}
    </DashboardLayout>
  );
}

function AppRoutes() {
  const { loading, isAuthenticated } = useAuth();
  const { t } = useI18n();
  if (loading) return <LoadingScreen text={t("common.chargement_app")} />;

  return (
    <Suspense fallback={<LoadingScreen text={t("common.chargement_app")} />}>
    <Routes>
      {/* Publiques (accessibles sans auth) */}
      <Route path="/" element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <PublicLayout><Home /></PublicLayout>} />
      <Route path="/home" element={<Navigate to="/" replace />} />
      <Route path="/login" element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <PublicLayout><LoginPage /></PublicLayout>} />
      <Route path="/register" element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <PublicLayout><RegisterPage /></PublicLayout>} />
      <Route path="/forgot-password" element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <PublicLayout><ForgotPassword /></PublicLayout>} />
      <Route path="/verify-email" element={<PublicLayout><VerificationPage /></PublicLayout>} />
      <Route path="/about" element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <PublicLayout><AboutPage /></PublicLayout>} />
      <Route path="/a-propos" element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <PublicLayout><AboutPage /></PublicLayout>} />
      <Route path="/contact" element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <PublicLayout><ContactPage /></PublicLayout>} />
      <Route path="/actualites" element={<PublicLayout><ActualitesPage /></PublicLayout>} />
      <Route path="/recompenses" element={<PublicLayout><RewardsPage /></PublicLayout>} />
      <Route path="/news/:id" element={<PublicLayout><NewsDetailPage /></PublicLayout>} />
      <Route path="/auth/president-link" element={<PresidentLink />} />
      <Route path="/auth/member-link" element={<MemberLink />} />

      {/* Protégées */}
      <Route path="/dashboard" element={<ProtectedRoute><ProtectedLayout><DashboardPage /></ProtectedLayout></ProtectedRoute>} />
      <Route path="/profile" element={<ProtectedRoute><ProtectedLayout><ProfilePage /></ProtectedLayout></ProtectedRoute>} />
      <Route path="/calendar" element={<ProtectedRoute excludeRoles={["Membre"]}><ProtectedLayout><CalendarPage /></ProtectedLayout></ProtectedRoute>} />
      <Route path="/members" element={<ProtectedRoute roles={["President", "VPFD"]}><ProtectedLayout><MembresPage /></ProtectedLayout></ProtectedRoute>} />
      <Route path="/members/:id" element={<ProtectedRoute roles={["President", "VPFD"]}><ProtectedLayout><MemberProfilePage /></ProtectedLayout></ProtectedRoute>} />
      <Route path="/tasks" element={<ProtectedRoute excludeRoles={["Membre"]}><ProtectedLayout><TasksPage /></ProtectedLayout></ProtectedRoute>} />
      <Route path="/tasks/normale" element={<ProtectedRoute excludeRoles={["Membre"]}><ProtectedLayout><TasksPage /></ProtectedLayout></ProtectedRoute>} />
      <Route path="/tasks/media" element={<ProtectedRoute roles={["ConseillerMedia", "President"]}><ProtectedLayout><MediaTasksPage /></ProtectedLayout></ProtectedRoute>} />
      <Route path="/events" element={<ProtectedRoute><ProtectedLayout><EventsPage /></ProtectedLayout></ProtectedRoute>} />
      <Route path="/tasks-events" element={<ProtectedRoute roles={["President"]}><ProtectedLayout><TasksEventsPage /></ProtectedLayout></ProtectedRoute>} />
      <Route path="/news" element={<ProtectedRoute roles={["ConseillerMedia", "President", "VPFD"]}><ProtectedLayout><NewsManagementPage /></ProtectedLayout></ProtectedRoute>} />
      <Route path="/news/create" element={<ProtectedRoute roles={["ConseillerMedia", "President", "VPFD"]}><ProtectedLayout><NewsManagementPage /></ProtectedLayout></ProtectedRoute>} />
      <Route path="/news/edit/:id" element={<ProtectedRoute roles={["ConseillerMedia", "President", "VPFD"]}><ProtectedLayout><NewsManagementPage /></ProtectedLayout></ProtectedRoute>} />
      <Route path="/publications" element={<ProtectedRoute roles={["ConseillerMedia", "President"]}><ProtectedLayout><PublicationsPage /></ProtectedLayout></ProtectedRoute>} />
      <Route path="/calendar/media" element={<ProtectedRoute roles={["ConseillerMedia", "President"]}><ProtectedLayout><MediaCalendarPage /></ProtectedLayout></ProtectedRoute>} />
      <Route path="/calendar/president" element={<ProtectedRoute roles={["President"]}><ProtectedLayout><PresidentCalendarPage /></ProtectedLayout></ProtectedRoute>} />
      <Route path="/documents" element={<ProtectedRoute roles={["SecretaireGeneral", "President"]}><ProtectedLayout><DocumentsPage /></ProtectedLayout></ProtectedRoute>} />
      <Route path="/dashboard/admin" element={<ProtectedRoute roles={["Admin", "President"]}><ProtectedLayout><AdminDashboard /></ProtectedLayout></ProtectedRoute>} />
      <Route path="/dashboard/sg" element={<ProtectedRoute roles={["SecretaireGeneral", "President"]}><ProtectedLayout><SGDashboard /></ProtectedLayout></ProtectedRoute>} />
      <Route path="/admin" element={<ProtectedRoute roles={["President"]}><Navigate to="/president/validations" replace /></ProtectedRoute>} />
      <Route path="/calendar/general" element={<ProtectedRoute roles={["President"]}><ProtectedLayout><GeneralCalendarPage /></ProtectedLayout></ProtectedRoute>} />
      <Route path="/calendar/president/media" element={<ProtectedRoute roles={["President"]}><ProtectedLayout><PresidentMediaCalendarPage /></ProtectedLayout></ProtectedRoute>} />
      <Route path="/president/validations" element={<ProtectedRoute roles={["President", "VPFD"]}><ProtectedLayout><PresidentValidations /></ProtectedLayout></ProtectedRoute>} />
      <Route path="/president/home-content" element={<ProtectedRoute roles={["President"]}><ProtectedLayout><HomeContentManagement /></ProtectedLayout></ProtectedRoute>} />
      <Route path="/president/entretiens" element={<ProtectedRoute roles={["President", "VPFD"]}><ProtectedLayout><EntretiensPage /></ProtectedLayout></ProtectedRoute>} />
      <Route path="/president/contacts" element={<ProtectedRoute roles={["President"]}><ProtectedLayout><PresidentContacts /></ProtectedLayout></ProtectedRoute>} />
      <Route path="/president/config" element={<ProtectedRoute roles={["President"]}><ProtectedLayout><PresidentSiteConfig /></ProtectedLayout></ProtectedRoute>} />
      <Route path="/dashboard/membre" element={<ProtectedRoute roles={["Membre", "PP", "Past President", "Past President Immédiat", "PPI", "Sénateur"]}><ProtectedLayout><MembreDashboard /></ProtectedLayout></ProtectedRoute>} />
      <Route path="/dashboard/past-president" element={<ProtectedRoute roles={["PP", "Past President"]}><ProtectedLayout><MembreDashboard /></ProtectedLayout></ProtectedRoute>} />
      <Route path="/dashboard/senateur" element={<ProtectedRoute roles={["Sénateur"]}><ProtectedLayout><MembreDashboard /></ProtectedLayout></ProtectedRoute>} />
      <Route path="/dashboard/ppi" element={<ProtectedRoute roles={["Past President Immédiat", "PPI"]}><ProtectedLayout><MembreDashboard /></ProtectedLayout></ProtectedRoute>} />
    </Routes>
    </Suspense>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <SiteConfigProvider>
          <SidebarProvider>
            <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
              <TooltipProvider>
                <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
                  <SeoManager />
                  <AppRoutes />
                  <Toaster />
                </Router>
              </TooltipProvider>
            </ThemeProvider>
          </SidebarProvider>
        </SiteConfigProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
