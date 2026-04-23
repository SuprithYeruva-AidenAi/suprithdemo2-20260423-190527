import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import DashboardHome from './pages/DashboardHome';
import CreateAccount from './pages/CreateAccount';
import CreateAccountPassword from './pages/CreateAccountPassword';
import Login from './pages/Login';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import ProductList from './pages/ProductList';
import Policies from './pages/Policies';
import PolicyDetail from './pages/PolicyDetail';
import Claims from './pages/Claims';
import SubmitClaim from './pages/SubmitClaim';
import ClaimSuccess from './pages/ClaimSuccess';
import Rewards from './pages/Rewards';
import FAQ from './pages/FAQ';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/login" element={<Login />} />
        <Route path="/create-account" element={<CreateAccount />} />
        <Route path="/create-account-password" element={<CreateAccountPassword />} />
        <Route path="/singpass" element={<div className="min-h-screen flex items-center justify-center font-[Noto_Sans]"><p className="text-[20px] text-[#6e6e6e]">Singpass — coming soon</p></div>} />
        <Route path="/dashboard" element={<DashboardHome />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/product/:productCode" element={<ProductList />} />
        <Route path="/policies" element={<Policies />} />
        <Route path="/policy/:policyId" element={<PolicyDetail />} />
        <Route path="/claims" element={<Claims />} />
        <Route path="/claims/submit" element={<SubmitClaim />} />
        <Route path="/claims/success" element={<ClaimSuccess />} />
        <Route path="/rewards" element={<Rewards />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/help" element={<FAQ />} />
      </Routes>
    </BrowserRouter>
  );
}
