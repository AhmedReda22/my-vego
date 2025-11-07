import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login/Login";
import Dashboard from "./pages/admin/Dashboard/Dashboard";
import Lockers from "./pages/admin/Lockers/Lockers";
import Admins from "./pages/admin/Admins/Admins";
import AddAdmin from "./pages/admin/AddAdmin/AddAdmin";
import Revenue from "./pages/admin/Revenue/Revenue";
import Maintenance from "./pages/admin/Maintenance/Maintenance";
import Notifications from "./pages/admin/Notifications/Notifications";
import Alerts from "./pages/admin/Alerts/Alerts";
import SystemSettings from "./pages/admin/SystemSettings/SystemSettings";
import Pricing from "./pages/admin/Pricing/Pricing";

// ✅ New setting pages
import WarrantyPolicy from "./pages/admin/WarrantyPolicy/WarrantyPolicy";
import TermsOfUse from "./pages/admin/TermsOfUse/TermsOfUse";
import AboutUsSettings from "./pages/admin/AboutUsSettings/AboutUsSettings";
import PrivacyPolicy from "./pages/admin/PrivacyPolicy/PrivacyPolicy";

// ✅ New page: User Management
import UserManagement from "./pages/admin/UserManagement/UserManagement";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/lockers" element={<Lockers />} />
        <Route path="/admins" element={<Admins />} />
        <Route path="/add-admin" element={<AddAdmin />} />
        <Route path="/revenue" element={<Revenue />} />
        <Route path="/maintenance" element={<Maintenance />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/alerts" element={<Alerts />} />

        {/* ⚙️ Settings Pages */}
        <Route path="/settings/system-settings" element={<SystemSettings />} />
        <Route path="/settings/pricing" element={<Pricing />} />
        <Route path="/settings/warranty-policy" element={<WarrantyPolicy />} />
        <Route path="/settings/terms-of-use" element={<TermsOfUse />} />
        <Route path="/settings/about-us" element={<AboutUsSettings />} />
        <Route path="/settings/privacy-policy" element={<PrivacyPolicy />} />

        {/* 👥 Users Page */}
        <Route path="/users" element={<UserManagement />} />
      </Routes>
    </Router>
  );
}

export default App;
