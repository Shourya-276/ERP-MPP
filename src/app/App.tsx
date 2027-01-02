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
import RoleRoute from "@/components/common/RoleRoute";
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
import TlDashboardPage from "@/pages/tl/Dashboard";
import TlPlaceholderPage from "@/pages/tl/PlaceholderPage";
import TlProjectDashboardPage from "@/pages/tl/ProjectDashboard";
import TlProjectsLeadsPage from "@/pages/tl/ProjectsLeads";
import TlProjectsSiteVisitPage from "@/pages/tl/ProjectsSiteVisit";
import TlProjectsRevisitPage from "@/pages/tl/ProjectsRevisit";
import TlProjectsInventoryPage from "@/pages/tl/ProjectsInventory";
import TlProjectsMarketValuePage from "@/pages/tl/ProjectsMarketValue";
import TlProjectsSalesReportPage from "@/pages/tl/ProjectsSalesReport";
import TlProjectsPaymentPage from "@/pages/tl/ProjectsPayment";
import TlProjectsCancellationPage from "@/pages/tl/ProjectsCancellation";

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
            <Route path="/dashboard" element={<RoleRoute allowedRoles={['SALES_EXECUTIVE', 'ADMIN']}><SalesDashboard /></RoleRoute>} />
            <Route path="/sales" element={<RoleRoute allowedRoles={['SALES_EXECUTIVE', 'ADMIN']}><SalesDashboard /></RoleRoute>} />
            <Route path="/sales/leads/edit/:id?" element={<RoleRoute allowedRoles={['SALES_EXECUTIVE', 'ADMIN']}><EditLeadPage basePath="/sales" /></RoleRoute>} />
            <Route path="/sales/leads/:id/overview" element={<RoleRoute allowedRoles={['SALES_EXECUTIVE', 'ADMIN']}><LeadExpandedPage basePath="/sales" section="overview" /></RoleRoute>} />
            <Route path="/sales/leads/:id/enquiry" element={<RoleRoute allowedRoles={['SALES_EXECUTIVE', 'ADMIN']}><LeadExpandedPage basePath="/sales" section="enquiry" /></RoleRoute>} />
            <Route path="/sales/leads/:id/visit" element={<RoleRoute allowedRoles={['SALES_EXECUTIVE', 'ADMIN']}><LeadExpandedPage basePath="/sales" section="visit" /></RoleRoute>} />
            <Route path="/sales/leads/:id/revisit" element={<RoleRoute allowedRoles={['SALES_EXECUTIVE', 'ADMIN']}><LeadExpandedPage basePath="/sales" section="revisit" /></RoleRoute>} />
            <Route path="/sales/leads/:id/booking" element={<RoleRoute allowedRoles={['SALES_EXECUTIVE', 'ADMIN']}><LeadExpandedPage basePath="/sales" section="booking" /></RoleRoute>} />
            <Route path="/sales/leads/:id/payment" element={<RoleRoute allowedRoles={['SALES_EXECUTIVE', 'ADMIN']}><LeadExpandedPage basePath="/sales" section="payment" /></RoleRoute>} />
            <Route path="/sales/leads/:id/registration" element={<RoleRoute allowedRoles={['SALES_EXECUTIVE', 'ADMIN']}><LeadExpandedPage basePath="/sales" section="registration" /></RoleRoute>} />
            <Route path="/sales/leads/:id/cancellation" element={<RoleRoute allowedRoles={['SALES_EXECUTIVE', 'ADMIN']}><LeadExpandedPage basePath="/sales" section="cancellation" /></RoleRoute>} />
            <Route path="/sales/leads" element={<RoleRoute allowedRoles={['SALES_EXECUTIVE', 'ADMIN']}><SalesLeadsPage /></RoleRoute>} />
            <Route path="/sales/site-visit" element={<RoleRoute allowedRoles={['SALES_EXECUTIVE', 'ADMIN']}><SiteVisitPage /></RoleRoute>} />
            <Route path="/sales/revisit" element={<RoleRoute allowedRoles={['SALES_EXECUTIVE', 'ADMIN']}><RevisitPage /></RoleRoute>} />
            <Route path="/sales/report" element={<RoleRoute allowedRoles={['SALES_EXECUTIVE', 'ADMIN']}><SalesReportPage /></RoleRoute>} />
            <Route path="/sales/payment" element={<RoleRoute allowedRoles={['SALES_EXECUTIVE', 'ADMIN']}><PaymentPage /></RoleRoute>} />
            <Route path="/sales/cancellation" element={<RoleRoute allowedRoles={['SALES_EXECUTIVE', 'ADMIN']}><CancellationPage /></RoleRoute>} />
            <Route path="/sales/registration" element={<RoleRoute allowedRoles={['SALES_EXECUTIVE', 'ADMIN']}><RegistrationPage /></RoleRoute>} />
            <Route path="/sales/incentive" element={<RoleRoute allowedRoles={['SALES_EXECUTIVE', 'ADMIN']}><IncentivePage /></RoleRoute>} />
            <Route path="/projects/dashboard" element={<RoleRoute allowedRoles={['SALES_EXECUTIVE', 'ADMIN']}><ProjectDashboard /></RoleRoute>} />
            <Route path="/projects/market-value" element={<RoleRoute allowedRoles={['SALES_EXECUTIVE', 'ADMIN']}><MarketValuePage /></RoleRoute>} />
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
            <Route path="/presales" element={<RoleRoute allowedRoles={['PRESALES', 'ADMIN']}><PreSalesDashboard /></RoleRoute>} />
            <Route path="/presales/dashboard" element={<RoleRoute allowedRoles={['PRESALES', 'ADMIN']}><PreSalesDashboard /></RoleRoute>} />
            <Route path="/presales/leads" element={<RoleRoute allowedRoles={['PRESALES', 'ADMIN']}><PreSalesLeadsPage /></RoleRoute>} />
            <Route path="/presales/leads/edit/:id?" element={<RoleRoute allowedRoles={['PRESALES', 'ADMIN']}><EditLeadPage basePath="/presales" /></RoleRoute>} />
            <Route path="/presales/leads/:id/:section?" element={<RoleRoute allowedRoles={['PRESALES', 'ADMIN']}><LeadExpandedPage basePath="/presales" /></RoleRoute>} />
            <Route path="/presales/site-visit" element={<RoleRoute allowedRoles={['PRESALES', 'ADMIN']}><PreSalesSiteVisitPage /></RoleRoute>} />
            <Route path="/presales/reports" element={<RoleRoute allowedRoles={['PRESALES', 'ADMIN']}><PreSalesReportsPage /></RoleRoute>} />
            <Route path="/tl" element={<RoleRoute allowedRoles={['TEAM_LEADER', 'ADMIN']}><TlDashboardPage /></RoleRoute>} />
            <Route path="/tl/dashboard" element={<RoleRoute allowedRoles={['TEAM_LEADER', 'ADMIN']}><TlDashboardPage /></RoleRoute>} />
            <Route path="/tl/projects" element={<RoleRoute allowedRoles={['TEAM_LEADER', 'ADMIN']}><TlProjectDashboardPage /></RoleRoute>} />
            <Route path="/tl/projects/leads" element={<RoleRoute allowedRoles={['TEAM_LEADER', 'ADMIN']}><TlProjectsLeadsPage /></RoleRoute>} />
            <Route path="/tl/projects/site-visit" element={<RoleRoute allowedRoles={['TEAM_LEADER', 'ADMIN']}><TlProjectsSiteVisitPage /></RoleRoute>} />
            <Route path="/tl/projects/revisit" element={<RoleRoute allowedRoles={['TEAM_LEADER', 'ADMIN']}><TlProjectsRevisitPage /></RoleRoute>} />
            <Route path="/tl/projects/inventory" element={<RoleRoute allowedRoles={['TEAM_LEADER', 'ADMIN']}><TlProjectsInventoryPage /></RoleRoute>} />
            <Route path="/tl/projects/market-value" element={<RoleRoute allowedRoles={['TEAM_LEADER', 'ADMIN']}><TlProjectsMarketValuePage /></RoleRoute>} />
            <Route path="/tl/projects/sales-report" element={<RoleRoute allowedRoles={['TEAM_LEADER', 'ADMIN']}><TlProjectsSalesReportPage /></RoleRoute>} />
            <Route path="/tl/projects/payment" element={<RoleRoute allowedRoles={['TEAM_LEADER', 'ADMIN']}><TlProjectsPaymentPage /></RoleRoute>} />
            <Route path="/tl/projects/cancellation" element={<RoleRoute allowedRoles={['TEAM_LEADER', 'ADMIN']}><TlProjectsCancellationPage /></RoleRoute>} />
            <Route path="/tl/projects/leads/edit/:id?" element={<RoleRoute allowedRoles={['TEAM_LEADER', 'ADMIN']}><EditLeadPage basePath="/tl/projects" /></RoleRoute>} />
            <Route path="/tl/projects/leads/:id/:section?" element={<RoleRoute allowedRoles={['TEAM_LEADER', 'ADMIN']}><LeadExpandedPage basePath="/tl/projects" /></RoleRoute>} />
            <Route path="/tl/projects/:subpage" element={<RoleRoute allowedRoles={['TEAM_LEADER', 'ADMIN']}><TlPlaceholderPage activeNav="projects" title="Project Module" description="Selected Team Leader project module view will appear here." /></RoleRoute>} />
            <Route path="/tl/team" element={<RoleRoute allowedRoles={['TEAM_LEADER', 'ADMIN']}><TlPlaceholderPage activeNav="team" title="Team Management" description="Team Leader executive roster and assignments will appear here." /></RoleRoute>} />
            <Route path="/tl/rights" element={<RoleRoute allowedRoles={['TEAM_LEADER', 'ADMIN']}><TlPlaceholderPage activeNav="rights" title="Rights & Permissions" description="Team Leader executive access controls will appear here." /></RoleRoute>} />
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
