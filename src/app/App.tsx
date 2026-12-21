/**
 * @file App.tsx
 * @description Root application component configuring React Query, Auth/Network contexts,
 * toast notifications, and client-side routes for Auth, Sales, Receptionist, and Admin portals.
 */
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { NetworkStatusProvider } from "@/contexts/NetworkStatusContext";
import AuthPage from "@/pages/auth/Login";
import SalesDashboard from "@/pages/sales/Dashboard";
import SalesLeadsPage from "@/pages/sales/Leads";
import SiteVisitPage from "@/pages/sales/SiteVisit";
import RevisitPage from "@/pages/sales/Revisit";
import SalesReportPage from "@/pages/sales/SalesReport";
import PaymentPage from "@/pages/sales/Payment";
import CancellationPage from "@/pages/sales/Cancellation";
import RegistrationPage from "@/pages/sales/Registration";
import IncentivePage from "@/pages/sales/Incentive";
import ProjectDashboard from "@/pages/sales/ProjectDashboard";
import MarketValuePage from "@/pages/sales/MarketValue";
import EditLeadPage from "@/pages/sales/EditLead";
import LeadExpandedPage from "@/pages/sales/LeadExpandedPage";
import NotFound from "@/pages/NotFound";

import ReceptionistDashboard from "@/pages/receptionist/Dashboard";
import IpadView from "@/pages/receptionist/IpadView";
import NewLeadForm from "@/pages/receptionist/NewLeadForm";

import ForgotPassword from "@/pages/auth/ForgotPassword";
import AdminLogin from "@/pages/admin/Login";
import AdminDashboard from "@/pages/admin/Dashboard";
import OperationsDashboard from "@/pages/operations/Dashboard";
import DevelopersPage from "@/pages/operations/DevelopersPage";
import DeveloperProjectsPage from "@/pages/operations/DeveloperProjectsPage";
import AddDeveloperPage from "@/pages/operations/AddDeveloperPage";
import ProjectsPage from "@/pages/operations/ProjectsPage";
import AddProjectPage from "@/pages/operations/AddProjectPage";
import TeamsPage from "@/pages/operations/TeamsPage";
import MastersPage from "@/pages/operations/MastersPage";
import PreSalesDashboard from "@/pages/presales/Dashboard";
import PreSalesLeadsPage from "@/pages/presales/Leads";
import PreSalesSiteVisitPage from "@/pages/presales/SiteVisit";
import PreSalesReportsPage from "@/pages/presales/Reports";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <NetworkStatusProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<AuthPage />} />
            <Route path="/login" element={<AuthPage />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/dashboard" element={<SalesDashboard />} />
            <Route path="/sales" element={<SalesDashboard />} />
            <Route path="/sales/leads/edit/:id?" element={<EditLeadPage />} />
            <Route path="/sales/leads/:id/overview" element={<LeadExpandedPage section="overview" />} />
            <Route path="/sales/leads/:id/enquiry" element={<LeadExpandedPage section="enquiry" />} />
            <Route path="/sales/leads/:id/visit" element={<LeadExpandedPage section="visit" />} />
            <Route path="/sales/leads/:id/revisit" element={<LeadExpandedPage section="revisit" />} />
            <Route path="/sales/leads/:id/booking" element={<LeadExpandedPage section="booking" />} />
            <Route path="/sales/leads/:id/payment" element={<LeadExpandedPage section="payment" />} />
            <Route path="/sales/leads/:id/registration" element={<LeadExpandedPage section="registration" />} />
            <Route path="/sales/leads/:id/cancellation" element={<LeadExpandedPage section="cancellation" />} />
            <Route path="/sales/leads" element={<SalesLeadsPage />} />
            <Route path="/sales/site-visit" element={<SiteVisitPage />} />
            <Route path="/sales/revisit" element={<RevisitPage />} />
            <Route path="/sales/report" element={<SalesReportPage />} />
            <Route path="/sales/payment" element={<PaymentPage />} />
            <Route path="/sales/cancellation" element={<CancellationPage />} />
            <Route path="/sales/registration" element={<RegistrationPage />} />
            <Route path="/sales/incentive" element={<IncentivePage />} />
            <Route path="/projects/dashboard" element={<ProjectDashboard />} />
            <Route path="/projects/market-value" element={<MarketValuePage />} />
            <Route path="/receptionist" element={<ReceptionistDashboard />} />
            <Route path="/receptionist/ipad-view" element={<IpadView />} />
            <Route path="/receptionist/new-lead" element={<NewLeadForm />} />
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/operations/dashboard" element={<OperationsDashboard />} />
            <Route path="/operations/developers" element={<DevelopersPage />} />
            <Route path="/operations/developers/add" element={<AddDeveloperPage />} />
            <Route path="/operations/developers/:developerId/projects" element={<DeveloperProjectsPage />} />
            <Route path="/operations/projects" element={<ProjectsPage />} />
            <Route path="/operations/projects/add" element={<AddProjectPage />} />
            <Route path="/operations/teams/*" element={<TeamsPage />} />
            <Route path="/operations/masters" element={<MastersPage />} />
            <Route path="/presales" element={<PreSalesDashboard />} />
            <Route path="/presales/dashboard" element={<PreSalesDashboard />} />
            <Route path="/presales/leads" element={<PreSalesLeadsPage />} />
            <Route path="/presales/site-visit" element={<PreSalesSiteVisitPage />} />
            <Route path="/presales/reports" element={<PreSalesReportsPage />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>

      </TooltipProvider>
      </NetworkStatusProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
